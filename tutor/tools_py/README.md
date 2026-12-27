# tools_py — U盘AI私教 Python 工具链

构建/质检机侧工具，不改题库 JS 与体验版。题库经 `export_bank.mjs`
只读导出 JSON 后喂给各模块。

| 模块 | 功能 | 主依赖 | 无依赖时降级 |
|---|---|---|---|
| `image_prep.py` | 小图 EXIF 转正、裁白边、放大增强、清晰度评分、`needs_retake` 门控 | Pillow（+可选 opencv） | 无 opencv 走纯 Pillow；无 Pillow 明确报错 |
| `segment.py` | jieba 分词、TF-IDF 关键词、题目文本匹配知识点 | jieba | 中文二元组切分，匹配算法不变 |
| `pinyin_fix.py` | 多音字按词定音（100+ 高频词表）、整句带调拼音、TTS 标注文本 | pypinyin | 只报词表命中的多音词，标 `degraded` |
| `qc.py` | 题库质检：pydantic schema、答案∈选项、引用完整、每点 5 题 2 探针、答案位置分布 | pydantic | 手写等价检查，报告形状不变 |
| `dedup.py` | 近重复题检测（默认题干+选项一起比） | RapidFuzz | difflib（建议同知识点内比） |
| `chain.py` | 知识链查环、悬空引用、拓扑序、最长链深度 | networkx | 纯 Python DFS+Kahn |

## 用法

```bash
cd usb_ai_tutor
pip install -r tools_py/requirements.txt        # 轻量包（宽松许可）
# 可选重依赖（只装构建机，别塞学生U盘）：pip install -r tools_py/requirements-optional.txt

node tools_py/export_bank.mjs /tmp/bank.json    # 导出真实题库（只读）
python -m tools_py doctor                       # 依赖与降级路径
python -m tools_py qc /tmp/bank.json            # 质检，不通过退出码 1
python -m tools_py chain /tmp/bank.json         # 查环（含 134 条跨科桥边）
python -m tools_py dedup /tmp/bank.json --threshold 92
python -m tools_py match "异分母分数加法为什么要先通分" --bank /tmp/bank.json --subject primary-math
python -m tools_py segment "一元二次方程的判别式怎么判断根的个数"
python -m tools_py pinyin "银行行长说长大后要去长城听音乐"
python -m tools_py image 小图.jpg -o 修整后.png
python -m unittest discover -s tests_py -v      # 自测（14 项）
```

也可作为库 import：`from tools_py.qc import validate_bank` 等，
每模块独立、缺依赖不崩（报告带 `backend`/`degraded` 字段）。

## 许可（避开 AGPL/GPL）

全部宽松许可、可商用随包分发（保留各自 LICENSE 声明）：
Pillow MIT-CMU、jieba MIT、pypinyin MIT、pydantic MIT、
RapidFuzz MIT、networkx BSD-3、numpy BSD-3 等、
opencv-python-headless Apache-2.0（可选）。
**明确不用**：PyMuPDF（AGPL-3.0）、ultralytics/YOLO（AGPL-3.0）、
gTTS（GPL-3.0）——避免传染售卖包。

## 体积（本机 venv 实测，site-packages 占用）

Pillow 7.1M、jieba 42M（大头是词典）、pypinyin 3.9M、
pydantic+pydantic_core 9.4M、RapidFuzz 11M、networkx 18M、
numpy 42M（可选加速，无则 Pillow 路径照常）。
轻量集约 91M（不含 numpy）/ 133M（含 numpy）；
opencv-python-headless 未装、wheel 约 90M 级，只建议构建机。
定位是构建/质检工具链；若将来要进学生 U 盘，需按需裁剪
（如只带 Pillow+pypinyin、jieba 换小词典），不要整包塞。

## 真实题库验证（2026-12-27）

- 导出：22 科 / 576 知识点 / 2880 题 / 1152 探针 / 325 深挖 / 134 桥边。
- 质检：0 错误；60 条警告（奥数 60 道探针诊断字段全空）；
  答案位置 733/730/724/604，无蒙位失衡。
- 查环：576 节点 708 边无环、无悬空、最长链深 22。
- 近重复（阈值 92，题干+选项）：12 对，含 3 对跨学段完全重复
  （初中/高中英语、历史各有撞题），清单见当次报告。
- 降级：系统 Python（仅 Pillow/numpy）下六模块全可跑，
  质检/查环结论与全依赖一致。
