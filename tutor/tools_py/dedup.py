"""近重复题检测：RapidFuzz 相似度（无则 difflib 降级）。

用途：题库扩题/质检时抓「换个数字/换个说法」的重复题与探针撞题。
scope 控制比对范围；数字可归一化（9+6 与 8+7 视为同模板）——
模板题多时关掉它看真重复。
"""
from __future__ import annotations

import re
from difflib import SequenceMatcher

try:
    from rapidfuzz import fuzz
except Exception:
    fuzz = None

_PUNCT = re.compile(
    r"[\s，。！？、；：「」『』（）()【】\[\]《》<>\"'“”‘’·…—\-_=+*/\\|~`@#$%^&]+")
_DIGITS = re.compile(r"\d+(?:\.\d+)?")


def normalize(text: str, *, digits_as_placeholder: bool = False) -> str:
    t = (text or "").strip().lower()
    if digits_as_placeholder:
        t = _DIGITS.sub("#", t)
    return _PUNCT.sub("", t)


def similarity(a: str, b: str) -> float:
    """0-100 相似度。"""
    if fuzz is not None:
        return float(fuzz.ratio(a, b))
    return SequenceMatcher(None, a, b).ratio() * 100.0


def find_near_duplicates(items: list[dict], *, threshold: float = 90.0,
                         text_key: str = "stem", id_key: str = "id",
                         group_key: str | None = "kpId",
                         scope: str = "all",
                         digits_as_placeholder: bool = False,
                         min_len: int = 4, limit: int = 500) -> dict:
    """两两比对找近重复对。

    scope: "all" 全比 / "same-group" 只比同 group_key（如同知识点内）。
    复杂度 O(n²)：全题库 2880 题约 414 万对，RapidFuzz 约数秒；
    difflib 降级时建议 scope="same-group"。
    """
    prepared = []
    for it in items:
        norm = normalize(str(it.get(text_key, "")),
                         digits_as_placeholder=digits_as_placeholder)
        if len(norm) >= min_len:
            prepared.append((it.get(id_key),
                             it.get(group_key) if group_key else None,
                             norm, str(it.get(text_key, ""))))
    pairs = []
    compared = 0
    for i in range(len(prepared)):
        id_a, grp_a, norm_a, raw_a = prepared[i]
        for j in range(i + 1, len(prepared)):
            id_b, grp_b, norm_b, raw_b = prepared[j]
            if scope == "same-group" and grp_a != grp_b:
                continue
            la, lb = len(norm_a), len(norm_b)
            if min(la, lb) / max(la, lb) < threshold / 100.0 * 0.9:
                continue
            compared += 1
            score = similarity(norm_a, norm_b)
            if score >= threshold:
                pairs.append({
                    "a": id_a, "b": id_b, "score": round(score, 1),
                    "same_group": grp_a == grp_b,
                    "a_text": raw_a[:80], "b_text": raw_b[:80]})
                if len(pairs) >= limit:
                    break
        if len(pairs) >= limit:
            break
    pairs.sort(key=lambda p: -p["score"])
    return {"pairs": pairs, "pair_count": len(pairs),
            "items": len(prepared), "compared": compared,
            "threshold": threshold, "scope": scope,
            "truncated": len(pairs) >= limit,
            "backend": "rapidfuzz" if fuzz is not None
            else "difflib-fallback",
            "degraded": fuzz is None}
