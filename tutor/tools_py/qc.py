"""题库质检：pydantic schema + 结构规则（答案/选项、每点 5 题 2 探针）。

输入为题库 JSON 导出（export_bank.mjs 产出，形状与 content-index.js 的
CONTENT_SUBJECTS 一致）：[{key, subject, stage, knowledgePoints[],
questions[], probes[], deepdiveNodes[]}]，也接受 {"subjects": [...]}。

检查项：
- schema：必填字段与类型（pydantic，extra 字段放行——各科字段不完全一致）
- 选择题：选项 ≥2、无重复、答案必须是选项之一（答案存选项原文）
- 填空等非选择题：答案非空
- 引用完整：题目/探针的 kpId、前置 prerequisites 必须存在
- 配额：每知识点恰好 5 题 + 2 探针（可调）
- id 全局唯一；答案位置分布（防蒙 B 占便宜，>40% 预警）
无 pydantic 时降级为手写等价检查，报告形状不变、标 degraded。
"""
from __future__ import annotations

import json
from collections import Counter, defaultdict

try:
    from pydantic import BaseModel, ConfigDict, Field, ValidationError

    class KnowledgePoint(BaseModel):
        model_config = ConfigDict(extra="allow")
        id: str
        name: str
        prerequisites: list[str] = Field(default_factory=list)

    class Question(BaseModel):
        model_config = ConfigDict(extra="allow")
        id: str
        kpId: str
        stem: str
        answer: str
        type: str = "choice"
        options: list[str] = Field(default_factory=list)
        difficulty: float | None = None

    class Probe(BaseModel):
        model_config = ConfigDict(extra="allow")
        id: str
        kpId: str
        stem: str
        answer: str
        options: list[str] = Field(default_factory=list)

    _HAS_PYDANTIC = True
except Exception:  # pragma: no cover
    _HAS_PYDANTIC = False

CHOICE_TYPES = {"choice", "single", "multiple"}
KNOWN_TYPES = CHOICE_TYPES | {"fill", "solve", "judge", "short", "calc",
                              "essay", "reading", "listening", "writing"}
MAX_STORED = 200


def load_bank(path: str) -> list[dict]:
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if isinstance(data, dict):
        data = data.get("subjects") or data.get("CONTENT_SUBJECTS") or []
    if not isinstance(data, list):
        raise ValueError("题库 JSON 应为科目数组或 {subjects:[...]}")
    return data


def _schema_errors(kind: str, item: dict, where: str) -> list[str]:
    if _HAS_PYDANTIC:
        model = {"kp": KnowledgePoint, "q": Question,
                 "probe": Probe}[kind]
        try:
            model.model_validate(item)
            return []
        except ValidationError as e:
            return [f"{where}: schema " + "; ".join(
                f"{'.'.join(map(str, err['loc']))}: {err['msg']}"
                for err in e.errors()[:3])]
    # 手写降级：必填 + 基本类型
    required = {"kp": ["id", "name"],
                "q": ["id", "kpId", "stem", "answer"],
                "probe": ["id", "kpId", "stem", "answer"]}[kind]
    errs = [f"{where}: 缺字段 {k}" for k in required
            if not str(item.get(k, "")).strip()]
    if "options" in item and not isinstance(item["options"], list):
        errs.append(f"{where}: options 应为数组")
    return errs


def _check_item(kind: str, item: dict, where: str,
                errors: list, warnings: list,
                answer_pos: Counter | None):
    stem = str(item.get("stem", "")).strip()
    answer = str(item.get("answer", "")).strip()
    options = [str(o) for o in (item.get("options") or [])]
    qtype = str(item.get("type", "choice" if kind == "probe" else ""))
    if not stem:
        errors.append(f"{where}: 题干为空")
    if not answer:
        errors.append(f"{where}: 答案为空")
    if kind == "q" and qtype and qtype not in KNOWN_TYPES:
        warnings.append(f"{where}: 未知题型 {qtype!r}")
    is_choice = qtype in CHOICE_TYPES or (kind == "probe" and options)
    if is_choice:
        if len(options) < 2:
            errors.append(f"{where}: 选择题选项不足 2 个（{len(options)}）")
        if len(set(options)) != len(options):
            errors.append(f"{where}: 选项有重复 {options}")
        if answer and options and answer not in options:
            errors.append(f"{where}: 答案不在选项中 answer={answer!r}")
        elif answer_pos is not None and answer in options:
            answer_pos[options.index(answer)] += 1
    diff = item.get("difficulty")
    if diff is not None:
        try:
            if not (1 <= float(diff) <= 5):
                warnings.append(f"{where}: 难度 {diff} 超出 1-5")
        except (TypeError, ValueError):
            warnings.append(f"{where}: 难度非数字 {diff!r}")
    if kind == "q" and not str(item.get("explanation", "")).strip():
        warnings.append(f"{where}: 缺讲解 explanation")
    # 探针诊断字段各科不一：diagnoses / explanation / rootCauseHint 任一即可
    if kind == "probe" and not any(
            str(item.get(k, "")).strip()
            for k in ("diagnoses", "explanation", "rootCauseHint")):
        warnings.append(f"{where}: 探针缺诊断（diagnoses/explanation/"
                        f"rootCauseHint 全空）")


def validate_bank(subjects: list[dict], expect_questions: int = 5,
                  expect_probes: int = 2) -> dict:
    errors: list[str] = []
    warnings: list[str] = []
    answer_pos: Counter = Counter()
    seen_ids: dict[str, str] = {}
    all_kp_ids: set[str] = set()
    per_subject = []
    totals = Counter()

    for s in subjects:
        kps = s.get("knowledgePoints") or []
        for kp in kps:
            if kp.get("id"):
                all_kp_ids.add(kp["id"])

    for s in subjects:
        key = s.get("key") or s.get("subject") or "?"
        kps = s.get("knowledgePoints") or []
        qs = s.get("questions") or []
        probes = s.get("probes") or []
        totals.update(subjects=1, knowledgePoints=len(kps),
                      questions=len(qs), probes=len(probes),
                      deepdiveNodes=len(s.get("deepdiveNodes") or []))
        per_subject.append({"key": key, "knowledgePoints": len(kps),
                            "questions": len(qs), "probes": len(probes)})
        kp_ids = {kp.get("id") for kp in kps}
        q_per_kp, p_per_kp = Counter(), Counter()

        for kind, items in (("kp", kps), ("q", qs), ("probe", probes)):
            for item in items:
                where = f"{key}/{item.get('id', '?')}"
                errors.extend(_schema_errors(kind, item, where))
                iid = item.get("id")
                if iid:
                    if iid in seen_ids:
                        errors.append(
                            f"{where}: id 与 {seen_ids[iid]} 重复")
                    seen_ids[iid] = where
                if kind == "kp":
                    for pre in item.get("prerequisites") or []:
                        if pre not in all_kp_ids:
                            errors.append(
                                f"{where}: 前置知识点不存在 {pre}")
                    if not str(item.get("name", "")).strip():
                        errors.append(f"{where}: 知识点名为空")
                else:
                    kp_id = item.get("kpId") or item.get("knowledgePointId")
                    if kp_id not in kp_ids and kp_id not in all_kp_ids:
                        errors.append(f"{where}: kpId 不存在 {kp_id}")
                    (q_per_kp if kind == "q" else p_per_kp)[kp_id] += 1
                    _check_item(kind, item, where, errors, warnings,
                                answer_pos)
        for kp in kps:
            nq, npb = q_per_kp[kp.get("id")], p_per_kp[kp.get("id")]
            if nq != expect_questions:
                errors.append(
                    f"{key}/{kp.get('id')}: 题目 {nq} 道，应为 "
                    f"{expect_questions} 道")
            if npb != expect_probes:
                errors.append(
                    f"{key}/{kp.get('id')}: 探针 {npb} 道，应为 "
                    f"{expect_probes} 道")

    total_choice = sum(answer_pos.values())
    pos_dist = {str(i): answer_pos[i] for i in sorted(answer_pos)}
    if total_choice >= 20:
        top_pos, top_n = answer_pos.most_common(1)[0]
        if top_n / total_choice > 0.40:
            warnings.append(
                f"答案位置失衡：位置 {top_pos} 占 "
                f"{top_n}/{total_choice}={top_n / total_choice:.0%}（>40%）")

    return {
        "ok": not errors,
        "backend": "pydantic" if _HAS_PYDANTIC else "manual-fallback",
        "degraded": not _HAS_PYDANTIC,
        "totals": dict(totals),
        "per_subject": per_subject,
        "answer_position_distribution": pos_dist,
        "error_count": len(errors), "warning_count": len(warnings),
        "errors": errors[:MAX_STORED],
        "warnings": warnings[:MAX_STORED],
    }
