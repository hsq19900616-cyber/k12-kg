#!/usr/bin/env python3
"""实时教材：合并 scripts/textbook/*.json，注入体验版（幂等）。
目录对齐主流版本、讲解例题练习自编，不抄教材原文。
注入后跑 sync_experience.py 同步桌面、build_usb_layout.py 更新U盘。
    python3 scripts/textbook/build_textbook.py
"""
import json, pathlib, re
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
HERE = pathlib.Path(__file__).resolve().parent
EXP = ROOT.parent / "your_files" / "U盘AI私教_正式版.html"
FILES = ["primary.json", "junior_wen.json", "junior_li.json", "senior.json"]

data = []
for name in FILES:
    p = HERE / name
    assert p.exists(), f"缺数据 {p}"
    part = json.loads(p.read_text(encoding="utf-8"))
    assert isinstance(part, list) and part, f"{name} 应为非空数组"
    data.extend(part)

seen = set()
for d in data:
    key = (d["stage"], d["grade"], d["subject"], d["book"], d["chapter"])
    assert key not in seen, f"章重复 {key}"
    seen.add(key)
    assert len(d["points"]) >= 3, f"{key} 要点不足"
    assert d["example"].get("q") and d["example"].get("a"), f"{key} 缺例题"
    assert len(d["pitfalls"]) >= 2, f"{key} 易错不足"
    assert len(d["practice"]) >= 2, f"{key} 练习不足"
    for q in d["practice"]:
        assert len(q["options"]) == 4 and len(set(q["options"])) == 4, f"{key} 选项错"
        assert isinstance(q["a"], int) and 0 <= q["a"] <= 3, f"{key} 答案下标错"
        assert q.get("why"), f"{key} 缺解析"

stage_order = {"小学": 0, "初中": 1, "高中": 2}
grade_order = {g: i for i, g in enumerate(
    ["一年级","二年级","三年级","四年级","五年级","六年级",
     "七年级","八年级","九年级","高一","高二","高三"])}
subj_order = {s: i for i, s in enumerate(
    ["语文","数学","英语","物理","化学","生物","地理","历史","道德与法治","思想政治"])}
# 保持文件内章节顺序：只按学段/年级/科目稳定排序
data.sort(key=lambda d: (stage_order.get(d["stage"], 9),
                         grade_order.get(d["grade"], 99),
                         subj_order.get(d["subject"], 99)))

module = (HERE / "textbook-module.html").read_text(encoding="utf-8")
module = module.replace("__TEXTBOOK_DATA__",
                        json.dumps(data, ensure_ascii=False, separators=(",", ":")))

html = EXP.read_text(encoding="utf-8")
html = re.sub(r"<!-- TEXTBOOK:START.*?<!-- TEXTBOOK:END -->\n?", "", html, flags=re.S)
idx = html.rfind("</body>")
assert idx > 0
html = html[:idx] + module + html[idx:]
EXP.write_text(html, encoding="utf-8")

books = {(d["stage"], d["grade"], d["subject"], d["book"]) for d in data}
print("册数", len(books), "章数", len(data),
      "练习", sum(len(d["practice"]) for d in data))
print("学段", dict(Counter(d["stage"] for d in data)))
print("科目", dict(Counter(d["subject"] for d in data)))
print("正式版字节", EXP.stat().st_size)
