"""tools_py 自测：python -m unittest discover -s tests_py -v
（在 usb_ai_tutor/ 目录下运行；缺可选依赖时对应断言自动放宽为降级路径）
"""
import io
import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from tools_py import doctor  # noqa: E402
from tools_py import chain as chain_mod  # noqa: E402
from tools_py import dedup as dedup_mod  # noqa: E402
from tools_py import segment as seg_mod  # noqa: E402


def sample_bank():
    kps = [
        {"id": "pm:k01", "name": "20以内加减法", "unit": "进位加法",
         "prerequisites": [], "summary": "凑十法破十法", "formula": ""},
        {"id": "pm:k02", "name": "分数加减法", "unit": "分数",
         "prerequisites": ["pm:k01"], "summary": "异分母先通分再相加",
         "formula": "a/b+c/d"},
    ]
    questions, probes = [], []
    for kp in kps:
        for i in range(5):
            questions.append({
                "id": f"{kp['id']}-q{i}", "kpId": kp["id"], "type": "choice",
                "difficulty": 1, "stem": f"{kp['name']}练习题{i}：结果是（ ）",
                "options": ["1", "2", "3", "4"], "answer": str(i % 4 + 1),
                "explanation": "讲解"})
        for i in range(2):
            probes.append({
                "id": f"{kp['id']}-p{i}", "kpId": kp["id"],
                "stem": f"{kp['name']}探针{i}（ ）",
                "options": ["1", "2", "3", "4"], "answer": "2",
                "diagnoses": "诊断"})
    return [{"key": "primary-math", "subject": "数学", "stage": "小学",
             "knowledgePoints": kps, "questions": questions,
             "probes": probes, "deepdiveNodes": []}]


class TestDoctor(unittest.TestCase):
    def test_doctor_shape(self):
        d = doctor()
        self.assertIn("_paths", d)
        self.assertIn("Pillow", d)


class TestImage(unittest.TestCase):
    def _make_image(self):
        from PIL import Image, ImageDraw
        img = Image.new("RGB", (200, 160), "white")  # 大白边小图
        dr = ImageDraw.Draw(img)
        dr.rectangle([70, 60, 130, 100], outline="black", width=3)
        dr.text((78, 72), "9+6=?", fill="black")
        buf = io.BytesIO()
        img.save(buf, "PNG")
        return buf.getvalue()

    def test_process_small_image(self):
        from tools_py.image_prep import process_image
        r = process_image(self._make_image())
        self.assertEqual(r["orig_size"], [200, 160])
        self.assertTrue(r["trim"]["trimmed"])
        self.assertGreaterEqual(max(r["final_size"]), 800)  # 已放大
        self.assertTrue(r["too_small"])  # 原图长边 200 < 240
        self.assertTrue(r["needs_retake"])

    def test_exif_rotation(self):
        from PIL import Image
        from tools_py.image_prep import load_image
        img = Image.new("RGB", (120, 60), "white")
        exif = Image.Exif()
        exif[274] = 6  # Orientation: 需顺时针转 90°
        buf = io.BytesIO()
        img.save(buf, "JPEG", exif=exif)
        out = load_image(buf.getvalue())
        self.assertEqual((out.width, out.height), (60, 120))

    def test_clarity_sharp_vs_blurry(self):
        from PIL import Image, ImageDraw, ImageFilter
        from tools_py.image_prep import clarity_score
        img = Image.new("L", (300, 200), 255)
        dr = ImageDraw.Draw(img)
        for x in range(0, 300, 10):
            dr.line([(x, 0), (x, 200)], fill=0, width=2)
        sharp = clarity_score(img)["score"]
        blurry = clarity_score(img.filter(
            ImageFilter.GaussianBlur(4)))["score"]
        self.assertGreater(sharp, blurry)


class TestSegment(unittest.TestCase):
    def test_tokenize_and_match(self):
        bank = sample_bank()
        kps = bank[0]["knowledgePoints"]
        r = seg_mod.match_knowledge_points(
            "异分母分数加减法要先通分怎么做", kps)
        self.assertTrue(r["matches"])
        self.assertEqual(r["matches"][0]["id"], "pm:k02")

    def test_bigram_fallback(self):
        toks = seg_mod._bigram_tokens("分数加法 12+3")
        self.assertIn("分数", toks)


class TestPinyin(unittest.TestCase):
    def test_polyphones(self):
        from tools_py.pinyin_fix import pinyin_of
        r = pinyin_of("银行行长去长城，音乐让人快乐")
        words = {p["word"]: p["pinyin"] for p in r["polyphones"]}
        self.assertEqual(words["银行"], "yín háng")
        self.assertEqual(words["行长"], "háng zhǎng")
        self.assertEqual(words["长城"], "cháng chéng")
        self.assertEqual(words["音乐"], "yīn yuè")
        self.assertEqual(words["快乐"], "kuài lè")
        self.assertIn("银行[yín háng]", r["annotated"])


class TestQC(unittest.TestCase):
    def test_valid_bank_passes(self):
        from tools_py.qc import validate_bank
        r = validate_bank(sample_bank())
        self.assertTrue(r["ok"], r["errors"][:5])
        self.assertEqual(r["totals"]["questions"], 10)
        self.assertEqual(r["totals"]["probes"], 4)

    def test_bad_bank_fails(self):
        from tools_py.qc import validate_bank
        bank = sample_bank()
        bank[0]["questions"][0]["answer"] = "99"        # 答案不在选项
        bank[0]["questions"].pop()                       # 每点不足 5 题
        bank[0]["probes"][0]["kpId"] = "pm:nope"         # 悬空引用
        r = validate_bank(bank)
        self.assertFalse(r["ok"])
        joined = " ".join(r["errors"])
        self.assertIn("答案不在选项", joined)
        self.assertIn("题目 4 道", joined)
        self.assertIn("kpId 不存在", joined)


class TestDedup(unittest.TestCase):
    ITEMS = [
        {"id": "a", "kpId": "k1", "stem": "计算 9 + 6 的结果是多少？"},
        {"id": "b", "kpId": "k1", "stem": "计算9+6的结果是多少"},
        {"id": "c", "kpId": "k2", "stem": "三角形内角和是多少度？"},
    ]

    def test_near_duplicates(self):
        r = dedup_mod.find_near_duplicates(self.ITEMS, threshold=90)
        self.assertEqual(r["pair_count"], 1)
        self.assertEqual({r["pairs"][0]["a"], r["pairs"][0]["b"]},
                         {"a", "b"})

    def test_difflib_fallback(self):
        old = dedup_mod.fuzz
        dedup_mod.fuzz = None
        try:
            r = dedup_mod.find_near_duplicates(self.ITEMS, threshold=90)
            self.assertTrue(r["degraded"])
            self.assertEqual(r["pair_count"], 1)
        finally:
            dedup_mod.fuzz = old


class TestChain(unittest.TestCase):
    def test_acyclic(self):
        r = chain_mod.analyze_chain(sample_bank(),
                                    bridges=[["pm:k01", "pm:k02"]])
        self.assertTrue(r["ok"], r)
        self.assertEqual(r["nodes"], 2)
        self.assertEqual(r["topo_order_len"], 2)
        self.assertEqual(r["max_depth"], 1)

    def test_cycle_detected(self):
        bank = sample_bank()
        bank[0]["knowledgePoints"][0]["prerequisites"] = ["pm:k02"]
        r = chain_mod.analyze_chain(bank)
        self.assertFalse(r["ok"])
        self.assertTrue(r["cycles"])

    def test_pure_python_fallback(self):
        nodes, edges, dangling = chain_mod.build_edges(
            sample_bank(), bridges=[["pm:k02", "pm:k01"]])
        cycles = chain_mod._cycles_pure(nodes, edges)
        self.assertTrue(cycles)
        self.assertIsNone(chain_mod._topo_pure(nodes, edges))
        self.assertEqual(dangling, [])


if __name__ == "__main__":
    unittest.main()
