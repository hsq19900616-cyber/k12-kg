#!/usr/bin/env python3
"""把 scripts/check-module.html 注入正式版单文件，并同步服务器页与桌面版。

正式版 ~/workspace/your_files/U盘AI私教_正式版.html 是基准；
server/app.html 与正式版保持逐字节一致；src/index.html 由
scripts/sync_experience.py 从正式版生成。重复运行只替换 CHECK 标记段。
"""
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODULE = (ROOT / "scripts" / "check-module.html").read_text(encoding="utf-8")
EXP = ROOT.parent / "your_files" / "U盘AI私教_正式版.html"
SERVER = ROOT / "server" / "app.html"

html = EXP.read_text(encoding="utf-8")
assert "U盘AI私教" in html and "</body>" in html
pattern = re.compile(r"<!-- CHECK:START.*?<!-- CHECK:END -->\n?", re.S)
html = pattern.sub("", html, count=1)
# 必须插到最后一个 </body> 前：文件里有导出绘本等字符串含 </body>，不能误伤
idx = html.rfind("</body>")
assert idx > 0
html = html[:idx] + MODULE.rstrip() + "\n" + html[idx:]

for marker in ["检查作业", "逐题检查对错", "错题全部收进错题本", "讲这题",
               "待讲题盒", "作文思路", "英语跟读听写", "考试倒计时",
               "拍作业题", "bootFallback"]:
    assert marker in html, f"注入后缺少标记: {marker}"
assert html.count("<!-- CHECK:START") == 1, "CHECK 模块只能有一份"
assert html.count("<!-- NET:START") == 1, "断网模块被覆盖了"
assert html.count("<!-- COMPOSITION:START") == 1, "作文模块被覆盖了"
assert html.count("<!-- ENGLISH:START") == 1, "英语模块被覆盖了"
assert html.count("<!-- EXAMPLAN:START") == 1, "考试计划模块被覆盖了"
assert html.count("<!-- HABIT:START") == 1, "习惯优化模块被覆盖了"
assert html.count("<!-- STABILITY:START") == 1, "稳定性模块被覆盖了"

EXP.write_text(html, encoding="utf-8")
SERVER.write_text(html, encoding="utf-8")
print(f"已注入 {EXP}（{len(html.encode('utf-8'))} 字节），同步 {SERVER}")
subprocess.run([sys.executable, str(ROOT / "scripts" / "sync_experience.py")],
               check=True)
