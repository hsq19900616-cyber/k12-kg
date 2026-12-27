"""jieba 分词 + 知识点匹配。

用途：学生打字/语音转文字说题后，先在本地把题目文本匹配到最可能的
知识点（给模型讲解做上下文、给薄弱分析归类），不必每句都靠模型猜。

- 有 jieba：精确模式分词，知识点名注入自定义词典避免被切碎；
  关键词用 jieba.analyse TF-IDF（可用时）。
- 无 jieba：降级为中文二元组（bigram）+ 英文/数字词切分，
  匹配算法不变，精度略低，报告里标 degraded。
"""
from __future__ import annotations

import math
import re
from collections import Counter

try:
    import jieba
    import jieba.analyse as _analyse
    jieba.setLogLevel(60)  # 静默 jieba 的加载日志
except Exception:
    jieba = None
    _analyse = None

_STOP = (set("的了是在和与及或把被让给对从到中上下里个这那有没不也都就"
             "吗呢吧啊要先请")
         | {"一下", "怎么", "什么", "为什么", "如何", "求解", "计算",
            "已知", "请问"})
_TOKEN_RE = re.compile(r"[A-Za-z]+|\d+(?:\.\d+)?|[\u4e00-\u9fff]+")


def _bigram_tokens(text: str) -> list[str]:
    out = []
    for m in _TOKEN_RE.finditer(text or ""):
        seg = m.group(0)
        if re.fullmatch(r"[\u4e00-\u9fff]+", seg):
            if len(seg) == 1:
                out.append(seg)
            else:
                out.extend(seg[i:i + 2] for i in range(len(seg) - 1))
        else:
            out.append(seg.lower())
    return out


def tokenize(text: str, user_words: list[str] | None = None) -> dict:
    """分词。user_words（如知识点名）会注入 jieba 词典。"""
    text = (text or "").strip()
    if jieba is not None:
        for w in user_words or []:
            if w and len(w) >= 2:
                jieba.add_word(w)
        tokens = [t.strip() for t in jieba.cut(text) if t.strip()]
        backend = "jieba"
    else:
        tokens = _bigram_tokens(text)
        backend = "bigram-fallback"
    # 注意：中文单字 isalnum() 也为 True，不能靠它放行单字
    tokens = [t for t in tokens
              if t not in _STOP
              and (len(t) > 1 or (len(t) == 1 and t.isascii()
                                  and t.isalnum()))]
    return {"tokens": tokens, "backend": backend,
            "degraded": jieba is None}


def keywords(text: str, topk: int = 8) -> dict:
    """抽关键词：jieba TF-IDF 优先，降级为词频。"""
    if _analyse is not None and (text or "").strip():
        try:
            kws = _analyse.extract_tags(text, topK=topk)
            return {"keywords": kws, "backend": "jieba-tfidf",
                    "degraded": False}
        except Exception:
            pass
    freq = Counter(tokenize(text)["tokens"])
    return {"keywords": [w for w, _ in freq.most_common(topk)],
            "backend": "term-freq-fallback", "degraded": True}


def _kp_text(kp: dict) -> str:
    parts = [kp.get("name", ""), kp.get("unit", ""),
             kp.get("summary", ""), kp.get("formula", "")]
    return " ".join(p for p in parts if p)


def match_knowledge_points(text: str, knowledge_points: list[dict],
                           topk: int = 5) -> dict:
    """把题目文本匹配到知识点：词重叠（IDF 加权）+ 名称整串命中加分。

    knowledge_points 元素至少含 id/name，可带 unit/summary/formula
    （与题库导出格式一致）。返回按分降序的候选，分数为相对值。
    """
    names = [kp.get("name", "") for kp in knowledge_points]
    q = tokenize(text, user_words=names)
    q_tokens = Counter(q["tokens"])
    if not q_tokens or not knowledge_points:
        return {"matches": [], "tokens": q["tokens"],
                "backend": q["backend"], "degraded": q["degraded"]}

    docs = []
    df = Counter()
    for kp in knowledge_points:
        toks = Counter(tokenize(_kp_text(kp), user_words=names)["tokens"])
        docs.append(toks)
        df.update(toks.keys())
    n = len(knowledge_points)

    scored = []
    for kp, toks in zip(knowledge_points, docs):
        score = 0.0
        for tok, qf in q_tokens.items():
            if tok in toks:
                idf = math.log((n + 1) / (df[tok] + 1)) + 1.0
                score += qf * idf * (1.0 + math.log1p(toks[tok]))
        name = kp.get("name", "")
        if name and name in text:
            score += 10.0  # 名称整串命中是最强信号
        if score > 0:
            scored.append({"id": kp.get("id"), "name": name,
                           "score": round(score, 3)})
    scored.sort(key=lambda x: -x["score"])
    return {"matches": scored[:topk], "tokens": q["tokens"],
            "backend": q["backend"], "degraded": q["degraded"]}
