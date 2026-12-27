// 刨根问底状态机：答错不给答案，先分诊错因，探针逐层下钻定位终极原因，
// 根源讲解 → 变式验证 → 回原题重做 → 隔天复测，闭环才算攻克。随时可 skip 进待补清单。
import { getProbe, getKnowledgePoint } from './knowledge.js';

export const ERROR_CATEGORIES = {
  concept: '概念不懂',
  formula: '公式记错/不会用',
  prereq: '前置知识缺失',
  reading: '审题误读',
  calculation: '计算失误',
  method: '方法不会选',
  step: '步骤跳步',
};
// 计算失误、审题误读只提醒不深挖（防烦）
export const NON_DEEP_CATEGORIES = new Set(['calculation', 'reading']);

export const ROOTCAUSE_STATES = ['idle', 'probing', 'lesson', 'variant', 'redo', 'retest', 'done', 'skipped'];

/** 按所选干扰项推断错因分类（题库 distractorCategories），推不出用题的 defaultCategory。 */
export function classifyError(question, chosenIndex) {
  if (!question) return 'concept';
  if (chosenIndex === question.answerIndex) return null;
  return question.distractorCategories?.[chosenIndex] || question.defaultCategory || 'concept';
}

export class RootCauseSession {
  /**
   * @param {object} opts
   * @param {object} opts.question 题目（含 probeChain / knowledgePointId）
   * @param {string} [opts.category] 错因分类，缺省用 classifyError(question, chosenIndex)
   * @param {number} [opts.chosenIndex] 学生选的选项下标
   * @param {Array} [opts.probes] 自定义探针数组（缺省按 question.probeChain 查库）
   * @param {number} [opts.maxDepth] 下钻层数上限，默认 4（小学生可传 3）
   * @param {object} [opts.variant] 变式题（可选，仅记录）
   * @param {Array} [opts.pendingList] skip 时把待补项 push 进这个数组
   * @param {(ev:object)=>void} [opts.onEvent] 状态变化回调
   * @param {() => number} [opts.now] 时钟注入（测试用）
   */
  constructor(opts = {}) {
    if (!opts.question) throw new Error('RootCauseSession: 缺少 question');
    this.question = opts.question;
    this.category = opts.category || classifyError(opts.question, opts.chosenIndex) || 'concept';
    this.probes = opts.probes || (opts.question.probeChain || []).map(getProbe).filter(Boolean);
    this.maxDepth = Math.max(1, opts.maxDepth ?? 4);
    this.variant = opts.variant || null;
    this.pendingList = opts.pendingList || null;
    this.onEvent = opts.onEvent || null;
    this._now = opts.now || (() => Date.now());

    this.state = 'idle';
    this.probeIndex = 0;
    this.probeLog = [];        // [{probeId, knowledgePointId, correct, depth}]
    this.rootKnowledgePointId = null;
    this.rootCategory = null;
    this.needsAttention = false; // 到下钻上限还没定位，待老师/家长关注
    this.lessonCount = 0;
    this.variantAttempts = 0;
    this.redoAttempts = 0;
    this.retestDue = null;     // 隔天复测日期（ISO 日期串）
    this.startedAt = this._now();
    this.finishedAt = null;
  }

  _set(state) {
    this.state = state;
    this.onEvent?.({ state, session: this, chain: this.rootChain() });
  }

  /** 开始诊断：非深挖类直接进提醒讲解，其余进探针；无探针则以本题知识点为根源进讲解。 */
  start() {
    if (NON_DEEP_CATEGORIES.has(this.category) || this.probes.length === 0) {
      this.rootCategory = this.category;
      this.rootKnowledgePointId = this.question.knowledgePointId;
      this._set('lesson');
    } else {
      this.probeIndex = 0;
      this._set('probing');
    }
    return this.state;
  }

  currentProbe() { return this.state === 'probing' ? this.probes[this.probeIndex] || null : null; }
  get depth() { return this.probeLog.length; }

  /**
   * 回答当前探针。correct 可为 boolean，或选项下标（与探针 answerIndex 比较）。
   * 探针链由浅到深：答错往下钻一层；深层答对说明根源在上一层；全对说明是步骤跳步。
   */
  answerProbe(answer) {
    if (this.state !== 'probing') throw new Error(`answerProbe: 当前状态 ${this.state} 不是 probing`);
    const probe = this.probes[this.probeIndex];
    const correct = typeof answer === 'boolean' ? answer : answer === probe.answerIndex;
    this.probeLog.push({
      probeId: probe.id, knowledgePointId: probe.knowledgePointId,
      correct, depth: this.probeLog.length + 1,
    });
    const asked = this.probeLog.length;
    const hasNext = this.probeIndex + 1 < this.probes.length;
    const prev = this.probeLog[this.probeLog.length - 2];

    if (!correct) {
      if (probe.drillOnWrong && hasNext && asked < this.maxDepth) {
        // 这一层不会且有更深的前置可探：下钻一层
        this.probeIndex += 1;
        this._set('probing');
      } else {
        // 定位到这一层；若是撞到层数上限且链还没探完，标记待关注
        if (probe.drillOnWrong && hasNext && asked >= this.maxDepth) this.needsAttention = true;
        this._locate(probe.rootKnowledgePointId || probe.knowledgePointId, probe.category || this.category);
      }
    } else if (prev && !prev.correct) {
      // 上一层不会、这一层会：根源在上一层
      const prevProbe = this.probes[this.probeIndex - 1];
      this._locate(prevProbe.rootKnowledgePointId || prevProbe.knowledgePointId, prevProbe.category || this.category);
    } else if (hasNext && asked < this.maxDepth) {
      // 浅层会，继续探下一步
      this.probeIndex += 1;
      this._set('probing');
    } else {
      // 探针全对：知识都在，多半是步骤跳步/方法问题
      this._locate(this.question.knowledgePointId, this.category === 'concept' ? 'step' : this.category);
    }
    return this.state;
  }

  _locate(rootKnowledgePointId, rootCategory) {
    this.rootKnowledgePointId = rootKnowledgePointId;
    this.rootCategory = rootCategory;
    this._set('lesson');
  }

  /** 根源讲解内容（探针自带 lesson 或通用提示），UI 据此逐笔板书。 */
  lesson() {
    const probe = this.probes.find((p) => p.knowledgePointId === this.rootKnowledgePointId);
    const kp = getKnowledgePoint(this.rootKnowledgePointId);
    return {
      knowledgePointId: this.rootKnowledgePointId,
      title: kp?.title || this.rootKnowledgePointId,
      category: this.rootCategory,
      categoryLabel: ERROR_CATEGORIES[this.rootCategory] || this.rootCategory,
      text: probe?.lesson || `先把「${kp?.title || '根源知识点'}」补齐，再做变式验证。`,
      reminderOnly: NON_DEEP_CATEGORIES.has(this.rootCategory),
    };
  }

  /** 根源讲解完成 → 变式验证。 */
  completeLesson() {
    if (this.state !== 'lesson') throw new Error(`completeLesson: 当前状态 ${this.state} 不是 lesson`);
    this.lessonCount += 1;
    this._set('variant');
    return this.state;
  }

  /** 变式验证：答错回炉重讲（换讲法），答对回原题。 */
  answerVariant(correct) {
    if (this.state !== 'variant') throw new Error(`answerVariant: 当前状态 ${this.state} 不是 variant`);
    this.variantAttempts += 1;
    this._set(correct ? 'redo' : 'lesson');
    return this.state;
  }

  /** 回原题重做：答错重新进探针定位，答对排隔天复测。 */
  answerRedo(correct) {
    if (this.state !== 'redo') throw new Error(`answerRedo: 当前状态 ${this.state} 不是 redo`);
    this.redoAttempts += 1;
    if (correct) {
      const due = new Date(this._now());
      due.setDate(due.getDate() + 1);
      this.retestDue = due.toISOString().slice(0, 10);
      this._set('retest');
    } else if (this.probes.length && !NON_DEEP_CATEGORIES.has(this.category)) {
      this.probeIndex = 0;
      this._set('probing');
    } else {
      this._set('lesson');
    }
    return this.state;
  }

  /** 隔天复测：通过才算攻克（更新掌握度）；不过回根源讲解重走闭环。 */
  completeRetest(correct) {
    if (this.state !== 'retest') throw new Error(`completeRetest: 当前状态 ${this.state} 不是 retest`);
    if (correct) {
      this.finishedAt = this._now();
      this._set('done');
    } else {
      this._set('lesson');
    }
    return this.state;
  }

  /** 先跳过：连同已定位层级记入待补清单，不当场逼完。返回待补项。 */
  skip() {
    const item = {
      questionId: this.question.id,
      knowledgePointId: this.question.knowledgePointId,
      category: this.category,
      stateAtSkip: this.state,
      depthReached: this.probeLog.length,
      rootKnowledgePointId: this.rootKnowledgePointId,
      rootCategory: this.rootCategory,
      skippedAt: new Date(this._now()).toISOString(),
      status: 'pending',
    };
    this.pendingList?.push(item);
    this._set('skipped');
    return item;
  }

  /** 根源链：错题 → 表面错因 → 探针过程 → 终极原因 → 补练路径（报告用）。 */
  rootChain() {
    const rootKp = getKnowledgePoint(this.rootKnowledgePointId);
    return {
      questionId: this.question.id,
      knowledgePointId: this.question.knowledgePointId,
      category: this.category,
      categoryLabel: ERROR_CATEGORIES[this.category] || this.category,
      probes: [...this.probeLog],
      rootKnowledgePointId: this.rootKnowledgePointId,
      rootTitle: rootKp?.title || null,
      rootCategory: this.rootCategory,
      rootCategoryLabel: this.rootCategory ? (ERROR_CATEGORIES[this.rootCategory] || this.rootCategory) : null,
      needsAttention: this.needsAttention,
      state: this.state,
      lessonCount: this.lessonCount,
      variantAttempts: this.variantAttempts,
      redoAttempts: this.redoAttempts,
      retestDue: this.retestDue,
      summary: this._summary(rootKp),
    };
  }

  _summary(rootKp) {
    const parts = [`原题答错（${ERROR_CATEGORIES[this.category] || this.category}）`];
    if (this.probeLog.length) parts.push(`探针 ${this.probeLog.length} 层`);
    if (rootKp) parts.push(`终极原因：${rootKp.title}`);
    if (this.state === 'done') parts.push('根源讲解→变式验证→回原题→复测通过，已攻克');
    else if (this.state === 'retest') parts.push(`已排 ${this.retestDue} 复测`);
    else if (this.state === 'skipped') parts.push('已记入待补清单');
    if (this.needsAttention) parts.push('下钻到上限仍未完全定位，待老师/家长关注');
    return parts.join(' → ');
  }
}
