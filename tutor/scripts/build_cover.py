#!/usr/bin/env python3
"""深色金边封面 + 免费凭邀请码 + 改名 AI私教：注入正式版并同步三处（幂等）。

- 正式版 ~/workspace/your_files/AI私教_正式版.html 为基准（内部文件名保留），
  交付副本另存 ~/workspace/your_files/AI私教_正式版.html。
- 界面可见处去掉「U盘」二字，产品名统一「AI私教」。
- PAYMENT 模块换成免费版（无套餐/价格/收款），COVER 模块注入横幅图（base64 内嵌）。
- server/app.html、src/index.html、usb_layout/AI私教.html 同步时把典型题型
  数据拆到同目录 app-typical-data.js（window.__TYPICAL_DATA），避免单文件过大。
    python3 scripts/build_cover.py
"""
import base64
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXP = ROOT.parent / "your_files" / "AI私教_正式版.html"
DELIVER = ROOT.parent / "your_files" / "AI私教_正式版.html"
SERVER = ROOT / "server" / "app.html"
BANNER = ROOT / "scripts" / "cover-banner.webp"


def split_typical(html, script_src):
    """把内嵌典型题型 DATA 数组拆出，返回 (html, data_js)。"""
    i = html.find("var DATA=[")
    assert i > 0, "找不到典型题型 DATA"
    j = html.find("\nvar SUBJECTS=", i)
    assert j > i, "找不到典型题型 DATA 结尾"
    payload = html[i + len("var DATA="):j].rstrip()
    assert payload.endswith("];"), "典型题型 DATA 结尾不对"
    payload = payload[:-1]  # 去掉分号，留 JSON 数组
    data_js = "window.__TYPICAL_DATA=" + payload + ";\n"
    # DATA 在已有 <script> 内部：绝不能在此插入 </script>，会提前闭合外层脚本，
    # 其余 JS 全部以正文泄漏到页面（2027-01-02 线上 bug）。
    # 数据脚本须插到外层 <script> 开始标签之前先加载。
    s = html.rfind("<script", 0, i)
    assert s > 0 and "</script>" not in html[s:i], "典型题型不在 script 内"
    html = (html[:s] + f'<script src="{script_src}"></script>\n'
            + html[s:i] + "var DATA=window.__TYPICAL_DATA;" + html[j:])
    return html, data_js


def main():
    html = EXP.read_text(encoding="utf-8")
    assert "AI私教" in html or "AI私教" in html

    # 1) 改名：界面可见处去掉 U盘，统一 AI私教（含标题/分享/备份文件名）
    html = html.replace("AI私教", "AI私教")
    html = html.replace("AI私教", "AI私教")
    html = html.replace("本机/U盘", "本机")
    html = html.replace("桌面版由U盘内", "桌面版由本地")
    html = html.replace("U盘离线可用", "离线可用")
    html = html.replace("状态存本机/U盘", "状态存本机")
    assert "U盘" not in html, "仍有 U盘 字样残留"

    # 2) PAYMENT 模块换免费版
    payment = (ROOT / "scripts" / "payment-module.html").read_text(encoding="utf-8").strip()
    pat = re.compile(r"<!-- PAYMENT:START.*?<!-- PAYMENT:END -->", re.S)
    assert pat.search(html), "找不到 PAYMENT 模块"
    html = pat.sub(lambda _: payment, html, count=1)

    # 3) COVER 模块（横幅 base64 内嵌，随包走）
    cover = (ROOT / "scripts" / "cover-module.html").read_text(encoding="utf-8").strip()
    banner_uri = "data:image/webp;base64," + base64.b64encode(
        BANNER.read_bytes()).decode()
    assert "__COVER_BANNER__" in cover
    cover = cover.replace("__COVER_BANNER__", banner_uri)
    pat = re.compile(r"<!-- COVER:START.*?<!-- COVER:END -->\n?", re.S)
    html = pat.sub("", html, count=1)
    idx = html.rfind("</body>")
    assert idx > 0
    html = html[:idx] + cover + "\n" + html[idx:]

    # 校验
    for marker in ["全科开讲", "拍一道题", "免费使用", "一人一码", "coverRoot",
                   "cvShoot", "最近学了", "薄弱点", "检查作业", "bootFallback"]:
        assert marker in html, f"缺少标记: {marker}"
    assert html.count("<!-- COVER:START") == 1
    assert html.count("<!-- PAYMENT:START") == 1
    assert html.count("<!-- CHECK:START") == 1
    for bad in ["续费套餐", "价格待老师确认", "微信收款码", "支付宝收款码",
                "选这个套餐", "U盘"]:
        assert bad not in html, f"不应再出现: {bad}"

    EXP.write_text(html, encoding="utf-8")
    DELIVER.write_text(html, encoding="utf-8")
    print(f"正式版已更新 {EXP.stat().st_size} 字节，交付副本 {DELIVER.name}")

    # 4) 服务器页：拆典型数据
    server_html, data_js = split_typical(html, "/app-typical-data.js")
    SERVER.write_text(server_html, encoding="utf-8")
    (ROOT / "server" / "app-typical-data.js").write_text(data_js, encoding="utf-8")
    print(f"服务器页 {SERVER.stat().st_size} 字节 + app-typical-data.js "
          f"{len(data_js.encode())} 字节")

    # 5) 桌面版：sync 后拆典型数据
    subprocess.run([sys.executable, str(ROOT / "scripts" / "sync_experience.py")],
                   check=True)
    desktop = ROOT / "src" / "index.html"
    d_html, d_js = split_typical(desktop.read_text(encoding="utf-8"),
                                 "app-typical-data.js")
    desktop.write_text(d_html, encoding="utf-8")
    (ROOT / "src" / "app-typical-data.js").write_text(d_js, encoding="utf-8")
    print(f"桌面版 {desktop.stat().st_size} 字节 + app-typical-data.js")

    # 6) U盘模板：拆分版 + 典型数据随包
    usb_html, u_js = split_typical(html, "app-typical-data.js")
    (ROOT / "usb_layout" / "AI私教.html").write_text(usb_html, encoding="utf-8")
    (ROOT / "usb_layout" / "app-typical-data.js").write_text(u_js, encoding="utf-8")
    print("U盘模板已同步（app-typical-data.js 随包）")


if __name__ == "__main__":
    main()
