#!/usr/bin/env python3
"""题库大扩注入正式版（幂等）：
- 拼接 src/core/qe-helpers.js + qe-humanities.js + qe-science.js + question-engine.js
  （去掉 import/export）+ expand-module.html 注入 EXPAND 段
- 刷新 EXAM 段为 scripts/exam-module.html 最新版（历年卷轮转抽题）
注入后跑 sync 同步 server/app.html 与桌面 src/index.html。
    python3 scripts/expand/build_expand.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
EXP = ROOT.parent / "your_files" / "U盘AI私教_正式版.html"


def strip_module_syntax(text, name):
    # 去掉 import 行与 export 声明，保留声明本体
    text = re.sub(r"^import\s+[^;]*;\s*$", "", text, flags=re.M)
    text = re.sub(r"^export\s*\{[^}]*\};?\s*$", "", text, flags=re.M)
    text = re.sub(r"^export\s+(const|let|var|function|class)\s", r"\1 ", text, flags=re.M)
    assert "export " not in text, f"{name} 仍含 export"
    assert not re.search(r"^import\s", text, flags=re.M), f"{name} 仍含 import"
    assert "</script" not in text, f"{name} 含 </script"
    return text


parts = []
for fname in ["qe-helpers.js", "qe-humanities.js", "qe-science.js", "question-engine.js"]:
    src = (ROOT / "src/core" / fname).read_text(encoding="utf-8")
    parts.append(strip_module_syntax(src, fname))
engine = "\n".join(parts)

module = (ROOT / "scripts/expand/expand-module.html").read_text(encoding="utf-8").strip()
assert "/*__QUESTION_ENGINE__*/" in module
module = module.replace("/*__QUESTION_ENGINE__*/", engine)

html = EXP.read_text(encoding="utf-8")
assert "U盘AI私教" in html and "</body>" in html

exam = (ROOT / "scripts/exam-module.html").read_text(encoding="utf-8").strip()
pattern = re.compile(r"<!-- EXAM:START.*?<!-- EXAM:END -->", re.S)
assert pattern.search(html), "正式版缺 EXAM 段"
html = pattern.sub(lambda _: exam, html, count=1)
print("已刷新 EXAM 段")

pattern = re.compile(r"<!-- EXPAND:START.*?<!-- EXPAND:END -->\n?", re.S)
html, removed = pattern.subn("", html)
idx = html.rfind("</body>")
assert idx > 0
html = html[:idx] + module + "\n" + html[idx:]
action = "已更新" if removed else "已注入"
EXP.write_text(html, encoding="utf-8")
print(f"{action}题库大扩引擎 -> {EXP}（{EXP.stat().st_size} 字节）")
