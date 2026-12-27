// 全学科题库索引：汇总 23 个 content-*.js（小学3 + 初中9 + 高中9 + 奥数1 + 编程1）。
// 编程为跨学段一条主链（小学图形化16→初中Python18→高中算法与数据结构18），单独成组。
//
// 各科原文件结构统一为 {subject, stage, knowledgePoints, questions, probes,
// deepdiveNodes}，每知识点 5 题 + 2 探针。原文件 id 存在跨科冲突
// （高中化学与高中语文都用 sc01–sc24 及其 -q/-p 派生 id），本索引层给
// 所有实体 id 加科名前缀 `${key}:${原id}` 并同步改写全部引用
// （prerequisites / kpId / knowledgePointId / rootKnowledgePointId /
// relatedKpIds / refs / 正文 [[节点id|文字]] 深挖链接），原文件不改。
// 规范化后的对象保留 origId 可回溯原文件。
//
// 用法：
//   import { CONTENT_SUBJECTS, CONTENT_INDEX, CONTENT_TOTALS, validateContent }
//     from './content-index.js';
// 体验版单文件由 scripts/build_experience_content.mjs 把 CONTENT_SUBJECTS
// 压缩成元组嵌入 HTML；改题库后重跑该脚本再同步桌面版。

import { PRIMARY_CHINESE } from './content-primary-chinese.js';
import { PRIMARY_MATH } from './content-primary-math.js';
import { PRIMARY_ENGLISH } from './content-primary-english.js';
import { JUNIOR_CHINESE } from './content-junior-chinese.js';
import { MATH_JUNIOR } from './content-math-junior.js';
import { JUNIOR_ENGLISH } from './content-junior-english.js';
import { JUNIOR_PHYSICS } from './content-junior-physics.js';
import { JUNIOR_CHEMISTRY } from './content-junior-chemistry.js';
import { JUNIOR_BIOLOGY } from './content-junior-biology.js';
import { JUNIOR_POLITICS } from './content-junior-politics.js';
import { JUNIOR_HISTORY } from './content-junior-history.js';
import { JUNIOR_GEOGRAPHY } from './content-junior-geography.js';
import { SENIOR_CHINESE } from './content-senior-chinese.js';
import { SENIOR_MATH } from './content-senior-math.js';
import { SENIOR_ENGLISH } from './content-senior-english.js';
import { PHYSICS_SENIOR } from './content-physics-senior.js';
import { SENIOR_CHEMISTRY } from './content-senior-chemistry.js';
import { SENIOR_BIOLOGY } from './content-senior-biology.js';
import { SENIOR_POLITICS } from './content-senior-politics.js';
import { SENIOR_HISTORY } from './content-senior-history.js';
import { SENIOR_GEOGRAPHY } from './content-senior-geography.js';
import { OLYMPIAD } from './content-olympiad.js';
import { PROGRAMMING } from './content-programming.js';

// group 为学习中心学段页签；奥数原 stage 为「小学+初中」，单独成组。
const RAW_SUBJECTS = [
  { key: 'primary-chinese', group: '小学', file: 'content-primary-chinese.js', data: PRIMARY_CHINESE },
  { key: 'primary-math', group: '小学', file: 'content-primary-math.js', data: PRIMARY_MATH },
  { key: 'primary-english', group: '小学', file: 'content-primary-english.js', data: PRIMARY_ENGLISH },
  { key: 'junior-chinese', group: '初中', file: 'content-junior-chinese.js', data: JUNIOR_CHINESE },
  { key: 'junior-math', group: '初中', file: 'content-math-junior.js', data: MATH_JUNIOR },
  { key: 'junior-english', group: '初中', file: 'content-junior-english.js', data: JUNIOR_ENGLISH },
  { key: 'junior-physics', group: '初中', file: 'content-junior-physics.js', data: JUNIOR_PHYSICS },
  { key: 'junior-chemistry', group: '初中', file: 'content-junior-chemistry.js', data: JUNIOR_CHEMISTRY },
  { key: 'junior-biology', group: '初中', file: 'content-junior-biology.js', data: JUNIOR_BIOLOGY },
  { key: 'junior-politics', group: '初中', file: 'content-junior-politics.js', data: JUNIOR_POLITICS },
  { key: 'junior-history', group: '初中', file: 'content-junior-history.js', data: JUNIOR_HISTORY },
  { key: 'junior-geography', group: '初中', file: 'content-junior-geography.js', data: JUNIOR_GEOGRAPHY },
  { key: 'senior-chinese', group: '高中', file: 'content-senior-chinese.js', data: SENIOR_CHINESE },
  { key: 'senior-math', group: '高中', file: 'content-senior-math.js', data: SENIOR_MATH },
  { key: 'senior-english', group: '高中', file: 'content-senior-english.js', data: SENIOR_ENGLISH },
  { key: 'senior-physics', group: '高中', file: 'content-physics-senior.js', data: PHYSICS_SENIOR },
  { key: 'senior-chemistry', group: '高中', file: 'content-senior-chemistry.js', data: SENIOR_CHEMISTRY },
  { key: 'senior-biology', group: '高中', file: 'content-senior-biology.js', data: SENIOR_BIOLOGY },
  { key: 'senior-politics', group: '高中', file: 'content-senior-politics.js', data: SENIOR_POLITICS },
  { key: 'senior-history', group: '高中', file: 'content-senior-history.js', data: SENIOR_HISTORY },
  { key: 'senior-geography', group: '高中', file: 'content-senior-geography.js', data: SENIOR_GEOGRAPHY },
  { key: 'olympiad', group: '奥数', file: 'content-olympiad.js', data: OLYMPIAD },
  { key: 'programming', group: '编程', file: 'content-programming.js', data: PROGRAMMING },
];

export const CONTENT_GROUPS = ['小学', '初中', '高中', '奥数', '编程'];

const GRADE_LABELS = { 1: '一年级', 2: '二年级', 3: '三年级', 4: '四年级', 5: '五年级', 6: '六年级' };
export function gradeLabel(grade) {
  return GRADE_LABELS[grade] || String(grade);
}
export function semesterLabel(semester) {
  if (semester === '上') return '上学期';
  if (semester === '下') return '下学期';
  return String(semester || '');
}

function prefixLinks(text, key) {
  if (typeof text !== 'string') return text;
  return text.replace(/\[\[([^\]|]+)(\|[^\]]*)?\]\]/g,
    (m, id, label) => `[[${key}:${id}${label || ''}]]`);
}

// 选择题选项位置打匀（2026-12-26 审计发现：多科答案 41% 落在 B 位，
// 蒙 B 就能占便宜）。按 id 哈希确定性排序后轮流分配答案位置，
// 干扰项顺序也按哈希打乱；答案内容不变。选项里带「A和B都对」
// 这类位置指代的题跳过，保持原序。
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function balanceOptions(items) {
  const byLen = new Map();
  for (const q of items) {
    if (!q.options || q.options.length < 2) continue;
    if (!q.options.includes(q.answer)) continue;
    if (q.options.some((o) => /[ABCD]和[ABCD]都对|以上.*(都对|都正确)/.test(o))) continue;
    const len = q.options.length;
    if (!byLen.has(len)) byLen.set(len, []);
    byLen.get(len).push(q);
  }
  for (const [len, group] of byLen) {
    group.sort((a, b) => hashStr(a.id) - hashStr(b.id));
    group.forEach((q, i) => {
      const target = i % len;
      const distractors = q.options.filter((o) => o !== q.answer)
        .sort((a, b) => hashStr(q.id + a) - hashStr(q.id + b));
      const opts = [];
      let d = 0;
      for (let p = 0; p < len; p++) opts.push(p === target ? q.answer : distractors[d++]);
      q.options = opts;
      if (q.answerIndex != null) q.answerIndex = target;
    });
  }
}

// 规范化一科：id 加科名前缀、引用同步改写、补 gradeLabel/semesterLabel，
// 并统一 kpId（部分文件只有 knowledgePointId 或反之）。
function normalizeSubject({ key, group, file, data }) {
  const uid = (id) => (id == null ? id : `${key}:${id}`);
  const knowledgePoints = (data.knowledgePoints || []).map((k) => ({
    ...k,
    id: uid(k.id),
    origId: k.id,
    gradeLabel: gradeLabel(k.grade),
    semesterLabel: semesterLabel(k.semester),
    prerequisites: (k.prerequisites || k.prereqs || []).map(uid),
    prereqs: (k.prerequisites || k.prereqs || []).map(uid),
  }));
  const normQ = (q) => ({
    ...q,
    options: Array.isArray(q.options) ? q.options : [],
    id: uid(q.id),
    origId: q.id,
    kpId: uid(q.kpId || q.knowledgePointId),
    knowledgePointId: uid(q.kpId || q.knowledgePointId),
    ...(q.rootKnowledgePointId
      ? { rootKnowledgePointId: uid(q.rootKnowledgePointId) } : {}),
  });
  const questions = (data.questions || []).map(normQ);
  const probes = (data.probes || []).map(normQ);
  balanceOptions(questions);
  balanceOptions(probes);
  const deepdiveNodes = (data.deepdiveNodes || []).map((n) => {
    const out = { ...n, id: uid(n.id), origId: n.id };
    const kpRef = n.kpId || n.knowledgePointId;
    if (kpRef) { out.kpId = uid(kpRef); out.knowledgePointId = uid(kpRef); }
    if (Array.isArray(n.relatedKpIds)) out.relatedKpIds = n.relatedKpIds.map(uid);
    if (Array.isArray(n.refs)) out.refs = n.refs.map(uid);
    for (const f of ['title', 'formula', 'definition', 'why', 'example', 'misconception']) {
      if (typeof out[f] === 'string') out[f] = prefixLinks(out[f], key);
    }
    if (Array.isArray(n.secs)) {
      out.secs = n.secs.map(([label, text]) => [label, prefixLinks(text, key)]);
    }
    return out;
  });
  return {
    key, group, file,
    stage: data.stage,
    subject: data.subject,
    edition: data.edition || '',
    knowledgePoints, questions, probes, deepdiveNodes,
  };
}

export const CONTENT_SUBJECTS = RAW_SUBJECTS.map(normalizeSubject);
export const CONTENT_BY_KEY = Object.fromEntries(
  CONTENT_SUBJECTS.map((s) => [s.key, s]));

export const CONTENT_INDEX = CONTENT_SUBJECTS.map((s) => ({
  key: s.key,
  group: s.group,
  stage: s.stage,
  subject: s.subject,
  file: s.file,
  knowledgePoints: s.knowledgePoints.length,
  questions: s.questions.length,
  probes: s.probes.length,
  deepdiveNodes: s.deepdiveNodes.length,
  grades: [...new Set(s.knowledgePoints.map((k) => k.gradeLabel))],
  units: new Set(s.knowledgePoints.map((k) => k.unit)).size,
}));

export const CONTENT_TOTALS = {
  subjects: CONTENT_SUBJECTS.length,
  knowledgePoints: CONTENT_INDEX.reduce((a, s) => a + s.knowledgePoints, 0),
  questions: CONTENT_INDEX.reduce((a, s) => a + s.questions, 0),
  probes: CONTENT_INDEX.reduce((a, s) => a + s.probes, 0),
  deepdiveNodes: CONTENT_INDEX.reduce((a, s) => a + s.deepdiveNodes, 0),
};

// 全量校验：原 id 跨科冲突清单、规范化 uid 全局唯一、引用完整、
// 选择题答案与选项一致、每知识点 5 题 2 探针。返回 {ok, errors, ...}。
export function validateContent() {
  const errors = [];
  const collisions = {};
  for (const kind of ['knowledgePoints', 'questions', 'probes', 'deepdiveNodes']) {
    const seen = new Map();
    for (const { key, data } of RAW_SUBJECTS) {
      for (const x of data[kind] || []) {
        if (!seen.has(x.id)) seen.set(x.id, []);
        seen.get(x.id).push(key);
      }
    }
    collisions[kind] = [...seen.entries()]
      .filter(([, keys]) => keys.length > 1)
      .map(([id, keys]) => ({ id, keys }));
  }

  const allUids = new Set();
  for (const s of CONTENT_SUBJECTS) {
    const kpIds = new Set(s.knowledgePoints.map((k) => k.id));
    const ddIds = new Set(s.deepdiveNodes.map((n) => n.id));
    for (const kind of ['knowledgePoints', 'questions', 'probes', 'deepdiveNodes']) {
      const ids = s[kind].map((x) => x.id);
      if (new Set(ids).size !== ids.length) errors.push(`${s.key} ${kind} 科内 id 重复`);
      for (const id of ids) {
        if (allUids.has(id)) errors.push(`规范化 id 仍冲突: ${id}`);
        allUids.add(id);
      }
    }
    for (const k of s.knowledgePoints) {
      if (!k.name || !k.summary) errors.push(`${s.key} 知识点 ${k.origId} 缺 name/summary`);
      for (const p of k.prerequisites) {
        if (!kpIds.has(p)) errors.push(`${s.key} 知识点 ${k.origId} 前置引用不存在: ${p}`);
      }
    }
    const checkItem = (x, kind) => {
      if (!kpIds.has(x.kpId)) errors.push(`${s.key} ${kind} ${x.origId} 知识点引用不存在: ${x.kpId}`);
      if (!x.stem || x.answer == null || x.answer === '') {
        errors.push(`${s.key} ${kind} ${x.origId} 题干/答案为空`);
      }
      if (x.type === 'choice' || kind === 'probe') {
        if (!Array.isArray(x.options) || x.options.length < 2) {
          errors.push(`${s.key} ${kind} ${x.origId} 选择题选项不足`);
        } else {
          const ai = x.answerIndex != null ? x.answerIndex : x.options.indexOf(x.answer);
          if (ai < 0 || ai >= x.options.length || x.options[ai] !== x.answer) {
            errors.push(`${s.key} ${kind} ${x.origId} 答案与选项不一致`);
          }
          if (new Set(x.options).size !== x.options.length) {
            errors.push(`${s.key} ${kind} ${x.origId} 选项重复`);
          }
        }
      }
      if (x.rootKnowledgePointId && !kpIds.has(x.rootKnowledgePointId)) {
        errors.push(`${s.key} ${kind} ${x.origId} 根源知识点引用不存在: ${x.rootKnowledgePointId}`);
      }
    };
    s.questions.forEach((q) => checkItem(q, 'question'));
    s.probes.forEach((p) => checkItem(p, 'probe'));

    const qPerKp = new Map(), pPerKp = new Map();
    for (const q of s.questions) qPerKp.set(q.kpId, (qPerKp.get(q.kpId) || 0) + 1);
    for (const p of s.probes) pPerKp.set(p.kpId, (pPerKp.get(p.kpId) || 0) + 1);
    for (const k of s.knowledgePoints) {
      if (qPerKp.get(k.id) !== 5) errors.push(`${s.key} 知识点 ${k.origId} 题数=${qPerKp.get(k.id) || 0}，应为 5`);
      if (pPerKp.get(k.id) !== 2) errors.push(`${s.key} 知识点 ${k.origId} 探针数=${pPerKp.get(k.id) || 0}，应为 2`);
    }

    for (const n of s.deepdiveNodes) {
      if (n.kpId && !kpIds.has(n.kpId)) errors.push(`${s.key} 深挖 ${n.origId} 知识点引用不存在: ${n.kpId}`);
      for (const r of n.relatedKpIds || []) {
        if (!kpIds.has(r)) errors.push(`${s.key} 深挖 ${n.origId} relatedKpIds 不存在: ${r}`);
      }
      for (const r of n.refs || []) {
        if (!ddIds.has(r)) errors.push(`${s.key} 深挖 ${n.origId} refs 不存在: ${r}`);
      }
      const text = [n.definition, n.why, n.example, n.misconception,
        ...(n.secs || []).map(([, t]) => t)].filter(Boolean).join('\n');
      for (const m of text.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) {
        if (!ddIds.has(m[1])) errors.push(`${s.key} 深挖 ${n.origId} 正文链接不存在: ${m[1]}`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    subjects: CONTENT_INDEX,
    totals: CONTENT_TOTALS,
    collisions,
    errors,
  };
}
