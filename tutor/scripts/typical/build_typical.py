#!/usr/bin/env python3
"""典型题型：合并 scripts/typical/*.json 题库，生成模块并注入体验版（幂等）。

题库来源：中高考20年题型分类清单（330型，每型10题：原3题+扩7题，自编题）。
注入后跑 sync_experience.py 同步桌面、build_usb_layout.py 更新U盘。
    python3 scripts/typical/build_typical.py
"""
import json
import pathlib
import re
import sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
HERE = pathlib.Path(__file__).resolve().parent
EXP = ROOT.parent / "your_files" / "U盘AI私教_正式版.html"
FILES = ["yu_shu_ying.json", "wu_hua_sheng.json", "di_shi_dao.json", "math_app.json"]
EXTRA = [ROOT / "scripts" / "typical-extra-a.json", ROOT / "scripts" / "typical-extra-b.json"]
ADDITIONS = [ROOT / "scripts" / "expand" / "typical-add-humanities.json",
             ROOT / "scripts" / "expand" / "typical-add-math-physics.json",
             ROOT / "scripts" / "expand" / "typical-add-sci-geo.json"]

data = []
for name in FILES:
    p = HERE / name
    assert p.exists(), f"缺题库 {p}"
    part = json.loads(p.read_text(encoding="utf-8"))
    assert isinstance(part, list) and part, f"{name} 应为非空数组"
    for t in part:
        if t["subject"].startswith("道德与法治"):
            t["subject"] = "道德与法治"
    data.extend(part)
for pth in EXTRA:
    part = json.loads(pth.read_text(encoding="utf-8"))
    for t in part:
        if t["subject"].startswith("道德与法治"):
            t["subject"] = "道德与法治"
    data.extend(part)
# 合并扩题：每型新增7题 -> 每型10题
by_key = {(t["subject"], t["type"]): t for t in data}
for pth in ADDITIONS:
    assert pth.exists(), f"缺扩题文件 {pth}，先跑生成器"
    for add in json.loads(pth.read_text(encoding="utf-8")):
        subj = "道德与法治" if add["subject"].startswith("道德与法治") else add["subject"]
        key = (subj, add["type"])
        assert key in by_key, f"扩题题型不存在 {key}"
        by_key[key]["questions"].extend(add["questions"])

# 校验
seen = set()
for t in data:
    key = (t["subject"], t["type"])
    assert key not in seen, f"题型重复 {key}"
    seen.add(key)
    assert len(t["questions"]) == 10, f"{key} 不是10题（{len(t['questions'])}）"
    assert t.get("intro") and len(t.get("method", [])) >= 2, f"{key} 缺讲解"
    for q in t["questions"]:
        assert len(q["options"]) == 4, f"{key} 选项不是4个: {q['q'][:30]}"
        assert isinstance(q["a"], int) and 0 <= q["a"] <= 3, f"{key} 答案下标错"
        assert q.get("why") and len(q.get("board", [])) >= 2, f"{key} 缺解析/板书"
        assert len(set(q["options"])) == 4, f"{key} 选项重复: {q['q'][:30]}"

subjects = ["语文", "数学", "英语", "物理", "化学", "生物", "地理", "历史", "道德与法治"]
order = {s: i for i, s in enumerate(subjects)}
data.sort(key=lambda t: (order.get(t["subject"], 99), t["type"]))
counts = Counter(t["subject"] for t in data)
total_q = sum(len(t["questions"]) for t in data)
print(f"题型 {len(data)} 型 / {total_q} 题；各科 {dict(counts)}")

template = (HERE / "typical-module.html").read_text(encoding="utf-8")
assert "__TYPICAL_DATA__" in template
payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
snippet = template.replace("__TYPICAL_DATA__", payload).strip()

html = EXP.read_text(encoding="utf-8")
assert "U盘AI私教" in html and "</body>" in html
pattern = re.compile(r"<!-- TYPICAL:START.*?<!-- TYPICAL:END -->", re.S)
if pattern.search(html):
    html = pattern.sub(lambda _: snippet, html, count=1)
    action = "已更新"
else:
    _i = html.rfind("</body>"); html = html[:_i] + snippet + "\n" + html[_i:]
    action = "已注入"
EXP.write_text(html, encoding="utf-8")
print(f"{action}典型题型 -> {EXP}（{EXP.stat().st_size} 字节）")
