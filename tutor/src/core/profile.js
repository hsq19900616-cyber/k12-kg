// 单用户学习档案：掌握度（0–100，含衰减）、薄弱排行、根源分布、点击深挖记录、待补清单。
// storage 适配器注入（localStorage 兼容接口 getItem/setItem/removeItem）；
// 界面层可把 U盘 data/ 文件读写包装成同一接口注入，数据只存本地。
import { getKnowledgePoint } from './knowledge.js';
import { ERROR_CATEGORIES } from './rootcause.js';

export class MemoryStorage {
  constructor() { this._map = new Map(); }
  getItem(k) { return this._map.has(k) ? this._map.get(k) : null; }
  setItem(k, v) { this._map.set(k, String(v)); }
  removeItem(k) { this._map.delete(k); }
}

function defaultStorage() {
  try {
    const ls = globalThis.localStorage;
    if (ls) { const t = '__usb_tutor_probe__'; ls.setItem(t, '1'); ls.removeItem(t); return ls; }
  } catch { /* 无 localStorage（Node/受限环境）落内存 */ }
  return new MemoryStorage();
}

const clamp100 = (v) => Math.max(0, Math.min(100, v));
// 衰减：长时间不练，掌握度向地板值 20 回落，半衰期约 45 天
const DECAY_FLOOR = 20;
const DECAY_HALF_LIFE_DAYS = 45;

export class ProfileStore {
  /**
   * @param {object} [opts]
   * @param {{getItem,setItem,removeItem}} [opts.storage] 默认 localStorage（可用时）否则内存
   * @param {string} [opts.studentId] 多档案隔离，默认 'default'
   * @param {() => number} [opts.now] 时钟注入（测试用）
   */
  constructor(opts = {}) {
    this.storage = opts.storage || defaultStorage();
    this.studentId = opts.studentId || 'default';
    this._now = opts.now || (() => Date.now());
    this.key = `usb-ai-tutor:profile:${this.studentId}`;
    this.data = this._load();
  }

  _blank() {
    return {
      version: 1, studentId: this.studentId,
      mastery: {},      // kpId -> {score, attempts, correct, lastAt}
      rootCauses: [],   // RootCauseSession.rootChain() 记录
      deepDives: {},    // nodeId -> {count, totalMs, maxDepth, lastAt}
      pending: [],      // skip 待补清单
      wrongBook: [],    // {questionId, knowledgePointId, status, at}
    };
  }

  _load() {
    try {
      const raw = this.storage.getItem(this.key);
      if (raw) return { ...this._blank(), ...JSON.parse(raw) };
    } catch { /* 损坏数据按新档案处理，不卡启动 */ }
    return this._blank();
  }

  save() { this.storage.setItem(this.key, JSON.stringify(this.data)); return this; }
  reset() { this.data = this._blank(); return this.save(); }
  exportJSON() { return JSON.stringify(this.data, null, 2); }
  importJSON(json) { this.data = { ...this._blank(), ...JSON.parse(json) }; return this.save(); }

  // ---- 掌握度 ----
  /**
   * 记录一次作答并更新掌握度：答对向 100 靠拢、答错向 0 回落，近期表现权重高。
   * @returns {number} 更新后的掌握度（未衰减的存储值）
   */
  recordAnswer(knowledgePointId, correct, opts = {}) {
    const at = opts.at ?? this._now();
    const weight = opts.weight ?? (opts.difficulty === '冲刺' ? 1.4 : opts.difficulty === '提高' ? 1.2 : 1);
    const m = this.data.mastery[knowledgePointId] ??= { score: 50, attempts: 0, correct: 0, lastAt: null };
    // 先把旧分衰减到当前时刻再更新，久未练的知识点答对涨得更明显
    m.score = this._decayed(m, at);
    m.score = clamp100(m.score + (correct ? (100 - m.score) * 0.25 : -m.score * 0.3) * weight);
    m.attempts += 1;
    if (correct) m.correct += 1;
    m.lastAt = at;
    if (!correct && opts.questionId) {
      this.data.wrongBook.push({ questionId: opts.questionId, knowledgePointId, status: '根源待补齐', at });
    }
    this.save();
    return Math.round(m.score);
  }

  /** 测评得分直接校准掌握度（与历史分加权融合）。 */
  recordAssessment(knowledgePointId, score0to100, opts = {}) {
    const at = opts.at ?? this._now();
    const m = this.data.mastery[knowledgePointId] ??= { score: 50, attempts: 0, correct: 0, lastAt: null };
    m.score = clamp100(m.attempts === 0 ? score0to100 : this._decayed(m, at) * 0.4 + clamp100(score0to100) * 0.6);
    m.lastAt = at;
    this.save();
    return Math.round(m.score);
  }

  _decayed(m, at) {
    if (!m.lastAt) return m.score;
    const days = Math.max(0, (at - m.lastAt) / 86400000);
    return DECAY_FLOOR + (m.score - DECAY_FLOOR) * Math.pow(0.5, days / DECAY_HALF_LIFE_DAYS);
  }

  /** 当前有效掌握度（含衰减）；没练过返回 null。 */
  getMastery(knowledgePointId, at = this._now()) {
    const m = this.data.mastery[knowledgePointId];
    return m ? Math.round(clamp100(this._decayed(m, at))) : null;
  }

  masteryMap(at = this._now()) {
    const out = {};
    for (const id of Object.keys(this.data.mastery)) out[id] = this.getMastery(id, at);
    return out;
  }

  /** 薄弱排行：有效掌握度升序，附标题与原因标签（根源/深挖信号）。 */
  weakRanking(limit = 10, at = this._now()) {
    const rootCount = {};
    for (const r of this.data.rootCauses) {
      if (r.rootKnowledgePointId) rootCount[r.rootKnowledgePointId] = (rootCount[r.rootKnowledgePointId] || 0) + 1;
    }
    return Object.keys(this.data.mastery)
      .map((id) => {
        const m = this.data.mastery[id];
        const score = this.getMastery(id, at);
        const reasons = [];
        if (rootCount[id]) reasons.push(`根源薄弱×${rootCount[id]}`);
        if (m.attempts && m.correct / m.attempts < 0.5) reasons.push('答对率低');
        if (m.lastAt && at - m.lastAt > 14 * 86400000) reasons.push('久未复习');
        return {
          knowledgePointId: id,
          title: getKnowledgePoint(id)?.title || id,
          subject: getKnowledgePoint(id)?.subject || null,
          score, attempts: m.attempts, correct: m.correct, reasons,
        };
      })
      .sort((a, b) => a.score - b.score)
      .slice(0, limit);
  }

  // ---- 根源分布 ----
  recordRootCause(chain) {
    this.data.rootCauses.push({ ...chain, recordedAt: new Date(this._now()).toISOString() });
    if (chain.state === 'done') {
      for (const w of this.data.wrongBook) {
        if (w.questionId === chain.questionId && w.status === '根源待补齐') w.status = '已攻克';
      }
    }
    this.save();
    return this;
  }

  /** 根源分布：按错因分类占比 + 按根源知识点排行（补练计划按此排优先级）。 */
  rootCauseDistribution() {
    const byCategory = {};
    const byRoot = {};
    for (const r of this.data.rootCauses) {
      const cat = r.rootCategory || r.category;
      if (cat) byCategory[cat] = (byCategory[cat] || 0) + 1;
      if (r.rootKnowledgePointId) byRoot[r.rootKnowledgePointId] = (byRoot[r.rootKnowledgePointId] || 0) + 1;
    }
    const total = this.data.rootCauses.length;
    return {
      total,
      byCategory: Object.entries(byCategory)
        .map(([category, count]) => ({
          category, label: ERROR_CATEGORIES[category] || category, count,
          percent: total ? Math.round((count / total) * 100) : 0,
        }))
        .sort((a, b) => b.count - a.count),
      byRootKnowledgePoint: Object.entries(byRoot)
        .map(([knowledgePointId, count]) => ({
          knowledgePointId, title: getKnowledgePoint(knowledgePointId)?.title || knowledgePointId, count,
        }))
        .sort((a, b) => b.count - a.count),
    };
  }

  // ---- 点击深挖记录 ----
  recordDeepDive(nodeId, opts = {}) {
    const d = this.data.deepDives[nodeId] ??= { count: 0, totalMs: 0, maxDepth: 0, lastAt: null };
    d.count += 1;
    d.totalMs += opts.durationMs || 0;
    d.maxDepth = Math.max(d.maxDepth, opts.depth || 1);
    d.lastAt = opts.at ?? this._now();
    this.save();
    return { ...d };
  }

  /** 反复点的公式就是薄弱点，按次数降序。 */
  deepDiveStats() {
    return Object.entries(this.data.deepDives)
      .map(([nodeId, d]) => ({ nodeId, ...d }))
      .sort((a, b) => b.count - a.count);
  }

  // ---- 待补清单（skip） ----
  addPending(item) { this.data.pending.push(item); this.save(); return item; }
  pendingList() { return this.data.pending.filter((p) => p.status === 'pending'); }
  resolvePending(questionId) {
    for (const p of this.data.pending) {
      if (p.questionId === questionId && p.status === 'pending') p.status = 'resolved';
    }
    this.save();
  }
}
