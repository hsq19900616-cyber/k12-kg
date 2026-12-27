"""小图处理：EXIF 旋转 / 裁白边 / 放大增强 / 清晰度评分。

用途：手机/手表扫码传来的题目小图，送 OCR/视觉模型前先修整；
清晰度太低或太小时给出 needs_retake，让前端走「低清核对可改、不硬讲」，
而不是拿糊图硬讲。

实现路径：
- 有 opencv：自适应/固定阈值找内容包围盒、Laplacian 方差清晰度、
  INTER_CUBIC 放大 + 非锐化掩模。
- 无 opencv（默认降级）：纯 Pillow 灰度阈值裁边、边缘图方差清晰度、
  LANCZOS 放大 + UnsharpMask。功能不缺，阈值精度略低。
- 无 Pillow：抛 ImagePrepUnavailable，说明装什么。
"""
from __future__ import annotations

import io
import os

try:
    from PIL import Image, ImageEnhance, ImageFilter, ImageOps, ImageStat
except Exception as exc:  # pragma: no cover
    Image = None
    _PIL_ERR = exc
else:
    _PIL_ERR = None

try:
    import cv2
    import numpy as np
except Exception:
    cv2 = None
    np = None

# 清晰度门槛（Laplacian 方差，经验值）：低于此建议重拍/人工核对。
# Pillow 边缘方差与 Laplacian 量纲不同，单独门槛，见 clarity_score。
BLUR_THRESHOLD_CV2 = 60.0
BLUR_THRESHOLD_PIL = 120.0
MIN_LONG_EDGE = 800      # 放大目标：长边至少到这个像素再送识别
MAX_LONG_EDGE = 2400     # 太大先缩，省流量/显存
TOO_SMALL_LONG_EDGE = 240  # 原图长边小于此：放大也救不回细节，标记重拍


class ImagePrepUnavailable(RuntimeError):
    pass


def _require_pil():
    if Image is None:
        raise ImagePrepUnavailable(
            f"Pillow 不可用（{_PIL_ERR}）；请 pip install Pillow 后重试")


def load_image(src) -> "Image.Image":
    """从路径/bytes/文件对象读图，并按 EXIF Orientation 转正。"""
    _require_pil()
    if isinstance(src, (bytes, bytearray)):
        img = Image.open(io.BytesIO(bytes(src)))
    else:
        img = Image.open(src)
    img.load()
    return ImageOps.exif_transpose(img)


def _content_bbox_pil(gray: "Image.Image", threshold: int = 242):
    """灰度图上找非白内容包围盒；全白返回 None。"""
    # 小于阈值的像素视为内容（字迹/图形），二值化后取包围盒
    mask = gray.point(lambda p: 255 if p < threshold else 0)
    return mask.getbbox()


def _content_bbox_cv2(gray_np):
    _, bw = cv2.threshold(gray_np, 242, 255, cv2.THRESH_BINARY_INV)
    # 去掉孤立噪点，避免一个灰尘点撑大包围盒
    bw = cv2.morphologyEx(bw, cv2.MORPH_OPEN,
                          cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3)))
    ys, xs = np.nonzero(bw)
    if len(xs) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def trim_white_border(img: "Image.Image", pad: int = 12,
                      threshold: int = 242) -> tuple["Image.Image", dict]:
    """裁掉四周白边（保留 pad 像素呼吸边）。返回 (图, 报告)。"""
    _require_pil()
    gray = img.convert("L")
    if cv2 is not None and np is not None:
        bbox = _content_bbox_cv2(np.asarray(gray))
        backend = "opencv"
    else:
        bbox = _content_bbox_pil(gray, threshold)
        backend = "pillow"
    if bbox is None:
        return img, {"trimmed": False, "reason": "blank", "backend": backend,
                     "bbox": None}
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad); y0 = max(0, y0 - pad)
    x1 = min(img.width, x1 + pad); y1 = min(img.height, y1 + pad)
    if (x0, y0, x1, y1) == (0, 0, img.width, img.height):
        return img, {"trimmed": False, "reason": "no-border",
                     "backend": backend, "bbox": [x0, y0, x1, y1]}
    return img.crop((x0, y0, x1, y1)), {
        "trimmed": True, "backend": backend, "bbox": [x0, y0, x1, y1]}


def clarity_score(img: "Image.Image") -> dict:
    """清晰度评分：越高越清晰。附带后端与是否疑似糊图。"""
    _require_pil()
    gray = img.convert("L")
    if cv2 is not None and np is not None:
        score = float(cv2.Laplacian(np.asarray(gray), cv2.CV_64F).var())
        return {"score": round(score, 2), "backend": "opencv-laplacian",
                "threshold": BLUR_THRESHOLD_CV2,
                "blurry": score < BLUR_THRESHOLD_CV2}
    edges = gray.filter(ImageFilter.FIND_EDGES)
    score = float(ImageStat.Stat(edges).var[0])
    return {"score": round(score, 2), "backend": "pillow-edge-var",
            "threshold": BLUR_THRESHOLD_PIL,
            "blurry": score < BLUR_THRESHOLD_PIL}


def upscale_enhance(img: "Image.Image", min_long_edge: int = MIN_LONG_EDGE,
                    max_long_edge: int = MAX_LONG_EDGE) -> tuple["Image.Image", dict]:
    """长边放大到 min_long_edge（小图）或缩到 max_long_edge（大图），
    并做对比度/锐化增强。已在区间内则只增强不缩放。"""
    _require_pil()
    long_edge = max(img.width, img.height)
    scale = 1.0
    if long_edge < min_long_edge:
        scale = min_long_edge / long_edge
    elif long_edge > max_long_edge:
        scale = max_long_edge / long_edge
    out = img.convert("RGB")
    if scale != 1.0:
        size = (max(1, round(img.width * scale)),
                max(1, round(img.height * scale)))
        if cv2 is not None and np is not None and scale > 1:
            arr = cv2.resize(np.asarray(out), size,
                             interpolation=cv2.INTER_CUBIC)
            blur = cv2.GaussianBlur(arr, (0, 0), 2.0)
            arr = cv2.addWeighted(arr, 1.6, blur, -0.6, 0)  # 非锐化掩模
            out = Image.fromarray(arr)
            backend = "opencv-cubic+unsharp"
        else:
            out = out.resize(size, Image.LANCZOS)
            backend = "pillow-lanczos"
    else:
        backend = "none"
    out = ImageOps.autocontrast(out, cutoff=0.5)
    out = ImageEnhance.Sharpness(out).enhance(1.4)
    out = out.filter(ImageFilter.UnsharpMask(radius=2, percent=80,
                                              threshold=2))
    return out, {"scale": round(scale, 3), "backend": backend,
                 "size": [out.width, out.height]}


def process_image(src, dst: str | None = None, *,
                  min_long_edge: int = MIN_LONG_EDGE) -> dict:
    """完整流水线：EXIF 转正 → 裁白边 → 清晰度 → 放大增强 → (存盘)。

    返回报告 dict；dst 给定时把处理后图片写到 dst（格式按扩展名）。
    needs_retake=True 表示图太小或太糊，前端应提示重拍/人工核对，
    不要拿这张图硬讲。
    """
    _require_pil()
    img = load_image(src)
    orig_size = [img.width, img.height]
    img, trim = trim_white_border(img)
    clarity = clarity_score(img)
    too_small = max(orig_size) < TOO_SMALL_LONG_EDGE
    img, up = upscale_enhance(img, min_long_edge=min_long_edge)
    saved = None
    if dst:
        os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
        img.save(dst)
        saved = dst
    return {
        "orig_size": orig_size,
        "trim": trim,
        "clarity": clarity,
        "upscale": up,
        "final_size": [img.width, img.height],
        "too_small": too_small,
        "needs_retake": bool(too_small or clarity["blurry"]),
        "saved": saved,
        "backend": "opencv" if cv2 is not None else "pillow",
    }
