#!/usr/bin/env python3
"""把全设备适配模块注入正式版单文件（幂等）。

源：scripts/device-adapt.html（电脑/手机/平板/电视/投影仪自动检测+
大屏大字+遥控方向键焦点+手动切换）。注入到正式版 </body> 前，
已有 DEVICE-ADAPT 标记则整段替换。注入后跑 sync_experience.py 同步桌面版，
再跑 build_usb_layout.py 更新U盘模板。

    python3 scripts/inject_device_adapt.py [正式版路径]
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "device-adapt.html"
DST = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else (
    ROOT.parent / "your_files" / "AI私教_正式版.html")

snippet = SRC.read_text(encoding="utf-8").strip()
html = DST.read_text(encoding="utf-8")
assert "AI私教" in html and "</body>" in html, f"正式版文件不对: {DST}"

pattern = re.compile(r"<!-- DEVICE-ADAPT:START.*?<!-- DEVICE-ADAPT:END -->", re.S)
if pattern.search(html):
    html = pattern.sub(lambda _: snippet, html, count=1)
    action = "已更新"
else:
    html = html.replace("</body>", snippet + "\n</body>", 1)
    action = "已注入"
DST.write_text(html, encoding="utf-8")
print(f"{action}全设备适配 -> {DST}（{DST.stat().st_size} 字节）")
