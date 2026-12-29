#!/usr/bin/env python3
"""整张试卷拍题注入体验版（幂等）：scripts/paper-module.html -> 体验版，
并暴露 window.__addMistake 供整卷错题收集复用错题本。
注入后跑 sync_experience.py 同步桌面、build_usb_layout.py 更新U盘。
    python3 scripts/build_paper.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
EXP = ROOT.parent / "your_files" / "U盘AI私教_体验版.html"

html = EXP.read_text(encoding="utf-8")
if "window.__addMistake" not in html:
    anchor = " function renderMistakes(){"
    assert anchor in html, "找不到 renderMistakes 锚点"
    html = html.replace(anchor, " window.__addMistake=addMistake;\n" + anchor, 1)
    print("已暴露 __addMistake")
module = (HERE / "paper-module.html").read_text(encoding="utf-8").strip()
html = re.sub(r"<!-- PAPER:START.*?<!-- PAPER:END -->\n?", "", html, flags=re.S)
assert "</body>" in html
html = html.replace("</body>", module + "\n</body>", 1)
EXP.write_text(html, encoding="utf-8")
print(f"已注入整卷拍题 -> {EXP}（{EXP.stat().st_size} 字节）")
