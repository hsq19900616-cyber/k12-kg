"""U盘AI私教 Python 工具链：小图处理 / 分词匹配 / 读音纠正 / 题库质检 /
近重复检测 / 知识链查环。

设计原则：
- 每个模块可单独 import；重依赖（opencv）缺失时优雅降级到轻量实现，
  轻依赖缺失时给出明确的 degraded 标记而不是崩溃（image_prep 除外：
  没有 Pillow 就没有图像处理，直接报清楚的错）。
- 不改题库 JS / 体验版；题库以 JSON 导出（export_bank.mjs）为输入。
- 避开 AGPL/GPL 依赖（PyMuPDF / ultralytics / gTTS），见 requirements.txt。
"""

__version__ = "0.1.0"

__all__ = ["__version__", "doctor"]


def doctor() -> dict:
    """报告各依赖是否可用、版本与当前走哪条实现路径。"""
    import importlib
    import importlib.metadata as md

    pkgs = {
        "Pillow": "PIL",
        "opencv-python-headless": "cv2",
        "numpy": "numpy",
        "jieba": "jieba",
        "pypinyin": "pypinyin",
        "pydantic": "pydantic",
        "RapidFuzz": "rapidfuzz",
        "networkx": "networkx",
    }
    out = {}
    for dist, mod in pkgs.items():
        try:
            importlib.import_module(mod)
            try:
                ver = md.version(dist)
            except md.PackageNotFoundError:
                ver = "unknown"
            out[dist] = {"available": True, "version": ver}
        except Exception as exc:  # ImportError 或其依赖坏掉
            out[dist] = {"available": False, "error": type(exc).__name__}
    out["_paths"] = {
        "image": "opencv" if out["opencv-python-headless"]["available"]
        else ("pillow" if out["Pillow"]["available"] else "unavailable"),
        "segment": "jieba" if out["jieba"]["available"] else "bigram-fallback",
        "pinyin": "pypinyin" if out["pypinyin"]["available"] else "degraded",
        "qc": "pydantic" if out["pydantic"]["available"] else "manual-fallback",
        "dedup": "rapidfuzz" if out["RapidFuzz"]["available"] else "difflib-fallback",
        "chain": "networkx" if out["networkx"]["available"] else "pure-python-fallback",
    }
    return out
