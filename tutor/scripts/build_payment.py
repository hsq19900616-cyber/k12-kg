#!/usr/bin/env python3
"""把支付/额度模块注入体验版，再同步桌面版与U盘版（幂等）。"""
import pathlib, re, shutil, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
EXP = ROOT.parent / "your_files" / "U盘AI私教_体验版.html"
USB = ROOT / "usb_layout" / "U盘AI私教.html"
mod = (ROOT / "scripts" / "payment-module.html").read_text(encoding="utf-8")
html = EXP.read_text(encoding="utf-8")
html = re.sub(r"<!-- PAYMENT:START.*?<!-- PAYMENT:END -->\n?", "", html, flags=re.S)
assert "</body>" in html
html = html.replace("</body>", mod + "</body>", 1)
EXP.write_text(html, encoding="utf-8")
subprocess.run([sys.executable, str(ROOT / "scripts" / "sync_experience.py")], check=True)
shutil.copyfile(EXP, USB)
print(f"支付/额度模块已注入并同步三处，体验版 {EXP.stat().st_size} 字节")
