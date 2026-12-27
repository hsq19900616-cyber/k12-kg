"""CLI 入口：python -m tools_py <子命令> ...

子命令：doctor / image / segment / match / pinyin / qc / dedup / chain
全部输出 JSON（中文不转义），质检/查环不通过时退出码 1。
题库 JSON 先导出：node tools_py/export_bank.mjs /tmp/bank.json
"""
from __future__ import annotations

import argparse
import json
import sys


def _emit(obj, code=0):
    print(json.dumps(obj, ensure_ascii=False, indent=2))
    return code


def _load_bank_with_bridges(path):
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if isinstance(data, dict):
        return (data.get("subjects") or []), (data.get("bridges") or [])
    return data, []


def main(argv=None) -> int:
    p = argparse.ArgumentParser(prog="tools_py",
                                description="U盘AI私教 Python 工具链")
    sub = p.add_subparsers(dest="cmd", required=True)

    sub.add_parser("doctor", help="依赖可用性与降级路径")

    pi = sub.add_parser("image", help="小图处理：EXIF/裁白边/放大增强/清晰度")
    pi.add_argument("src")
    pi.add_argument("-o", "--out", default=None, help="处理后图片保存路径")
    pi.add_argument("--min-long-edge", type=int, default=800)

    ps = sub.add_parser("segment", help="jieba 分词 + 关键词")
    ps.add_argument("text")

    pm = sub.add_parser("match", help="题目文本匹配知识点（需题库 JSON）")
    pm.add_argument("text")
    pm.add_argument("--bank", required=True)
    pm.add_argument("--subject", default=None, help="只在某科内匹配，如 primary-math")
    pm.add_argument("--topk", type=int, default=5)

    pp = sub.add_parser("pinyin", help="多音字读音纠正")
    pp.add_argument("text")

    pq = sub.add_parser("qc", help="题库质检（schema/答案选项/每点5题2探针）")
    pq.add_argument("bank")
    pq.add_argument("--expect-questions", type=int, default=5)
    pq.add_argument("--expect-probes", type=int, default=2)

    pd = sub.add_parser("dedup", help="近重复题检测")
    pd.add_argument("bank")
    pd.add_argument("--threshold", type=float, default=90.0)
    pd.add_argument("--scope", choices=["all", "same-group"], default="all")
    pd.add_argument("--include-probes", action="store_true")
    pd.add_argument("--digits-placeholder", action="store_true",
                    help="数字归一化（同模板题视为重复）")
    pd.add_argument("--limit", type=int, default=100)
    pd.add_argument("--stem-only", action="store_true",
                    help="只比题干（默认题干+选项一起比，避免通用题干误报）")

    pc = sub.add_parser("chain", help="知识链查环（含跨科桥边）")
    pc.add_argument("bank")

    args = p.parse_args(argv)

    if args.cmd == "doctor":
        from . import doctor
        return _emit(doctor())

    if args.cmd == "image":
        from .image_prep import process_image
        return _emit(process_image(args.src, args.out,
                                   min_long_edge=args.min_long_edge))

    if args.cmd == "segment":
        from .segment import keywords, tokenize
        return _emit({"tokenize": tokenize(args.text),
                      "keywords": keywords(args.text)})

    if args.cmd == "match":
        from .segment import match_knowledge_points
        subjects, _ = _load_bank_with_bridges(args.bank)
        kps = []
        for s in subjects:
            if args.subject and s.get("key") != args.subject:
                continue
            kps.extend(s.get("knowledgePoints") or [])
        return _emit(match_knowledge_points(args.text, kps, topk=args.topk))

    if args.cmd == "pinyin":
        from .pinyin_fix import pinyin_of
        return _emit(pinyin_of(args.text))

    if args.cmd == "qc":
        from .qc import load_bank, validate_bank
        report = validate_bank(load_bank(args.bank),
                               expect_questions=args.expect_questions,
                               expect_probes=args.expect_probes)
        return _emit(report, code=0 if report["ok"] else 1)

    if args.cmd == "dedup":
        from .dedup import find_near_duplicates
        subjects, _ = _load_bank_with_bridges(args.bank)
        items = []
        for s in subjects:
            pool = list(s.get("questions") or [])
            if args.include_probes:
                pool += list(s.get("probes") or [])
            for it in pool:
                if args.stem_only:
                    items.append(it)
                else:
                    opts = " ".join(sorted(it.get("options") or []))
                    items.append({**it, "stem":
                                  f"{it.get('stem', '')} {opts}"})
        return _emit(find_near_duplicates(
            items, threshold=args.threshold, scope=args.scope,
            digits_as_placeholder=args.digits_placeholder,
            limit=args.limit))

    if args.cmd == "chain":
        from .chain import analyze_chain
        subjects, bridges = _load_bank_with_bridges(args.bank)
        report = analyze_chain(subjects, bridges)
        return _emit(report, code=0 if report["ok"] else 1)

    return 2


if __name__ == "__main__":
    sys.exit(main())
