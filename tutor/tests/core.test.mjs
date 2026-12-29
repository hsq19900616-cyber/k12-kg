// 核心引擎测试：node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { GLYPH, MEDIANS, HANZI_COUNT, buildBoardPlan, BoardPlayer } from '../src/core/board.js';
import {
  NODES, KNOWLEDGE_POINTS, QUESTIONS, PROBES, TEXTBOOK_CATALOG,
  parseRefs, prereqChain, validateKnowledge, KNOWLEDGE_STATS, getQuestion,
} from '../src/core/knowledge.js';
import { DeepDiveStack } from '../src/core/deepdive.js';
import { RootCauseSession, classifyError, ERROR_CATEGORIES } from '../src/core/rootcause.js';
import { ProfileStore, MemoryStorage } from '../src/core/profile.js';
import { MockTutorAdapter, RemoteAdapter, MOCK_SCRIPT, answerMatches } from '../src/core/model.js';
import {
  formatLicenseKey, validateLicenseKey, activateLocal, getActivation,
  deactivateLocal, verifyWithServer,
} from '../src/core/license.js';

// ---------- 板书计划 ----------
test('笔画数据：样品汉字齐全，常用讲题字成规模，GLYPH 覆盖数字字母符号', () => {
  for (const ch of '第秒到选米') assert.ok(MEDIANS[ch]?.length > 0, `缺 ${ch}`);
  assert.ok(HANZI_COUNT >= 300, `汉字数 ${HANZI_COUNT}`);
  for (const ch of '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ=+-/√π²✓') {
    assert.ok(GLYPH[ch]?.length > 0, `GLYPH 缺 ${ch}`);
  }
});

test('buildBoardPlan：文本逐笔、字段齐全、区域 unlockAfter 指向区域最后一笔', () => {
  const plan = buildBoardPlan([
    { type: 'text', text: '第2秒', x: 30, y: 18, size: 46, color: 'blue', regionId: 'second2' },
    { type: 'formula', text: 'h=½gt^2', x: 30, y: 196, size: 46, color: 'blue', regionId: 'formula' },
    { type: 'text', text: '选C✓', x: 30, y: 262, size: 46, color: 'red' },
  ]);
  assert.ok(plan.length > 20);
  for (const s of plan) {
    assert.match(s.d, /^M/);
    assert.ok(s.color.startsWith('#') && s.width > 0 && s.durMs >= 60 && s.durMs <= 650);
  }
  const second2 = plan.filter((s) => s.regionId === 'second2');
  const lastSecond2 = plan.lastIndexOf(second2[second2.length - 1]);
  assert.ok(second2.every((s) => s.unlockAfter === lastSecond2));
  assert.ok(plan.filter((s) => !s.regionId).every((s) => s.unlockAfter === null));
  assert.deepEqual(plan.regions.map((r) => r.regionId), ['second2', 'formula']);
  // 公式上标 2 被写出
  assert.ok(plan.some((s) => s.char === '2' && s.regionId === 'formula'));
});

test('buildBoardPlan：时间轴/圈注/箭头与生僻字兜底', () => {
  const plan = buildBoardPlan([
    { type: 'timeline', x: 60, y: 118, length: 380, size: 46,
      ticks: [{ at: 0, label: '0秒' }, { at: 0.5, label: '1秒' }, { at: 1, label: '2秒' }],
      segments: [{ from: 0, to: 0.5, color: 'green' }, { from: 0.5, to: 1, color: 'blue' }] },
    { type: 'circle', x: 320, y: 252, w: 170, h: 64, color: 'red' },
    { type: 'arrow', x1: 0, y1: 0, x2: 100, y2: 50, color: 'red' },
    { type: 'text', text: '龘', x: 0, y: 0, size: 46 },
  ]);
  assert.ok(plan.some((s) => s.kind === 'timeline'));
  assert.equal(plan.filter((s) => s.kind === 'segment').length, 2);
  assert.equal(plan.filter((s) => s.kind === 'tick').length, 3);
  assert.ok(plan.some((s) => s.kind === 'circle'));
  assert.equal(plan.filter((s) => s.kind === 'arrow').length, 3);
  assert.equal(plan.at(-1).fallbackChar, '龘');
  assert.throws(() => buildBoardPlan([{ type: 'nope' }]), /未知指令/);
});

// ---------- 播放器（假时钟，确定性） ----------
function fakeClock() {
  let now = 0; let id = 0; const timers = new Map();
  const flush = async () => { for (let i = 0; i < 6; i++) await Promise.resolve(); };
  return {
    now: () => now,
    setTimeout: (fn, ms) => { const i = ++id; timers.set(i, { fn, at: now + ms }); return i; },
    clearTimeout: (i) => timers.delete(i),
    async advance(ms) {
      const target = now + ms;
      for (;;) {
        let next = null;
        for (const [i, t] of timers) if (t.at <= target && (!next || t.at < next.t.at)) next = { i, t };
        if (!next) break;
        now = next.t.at; timers.delete(next.i); next.t.fn(); await flush();
      }
      now = target; await flush();
    },
  };
}
function tinyPlan(n = 6) {
  const plan = Array.from({ length: n }, (_, i) => ({
    d: 'M0 0 L10 10', color: '#000', width: 3, durMs: 100,
    regionId: i < 3 ? 'r1' : null, unlockAfter: i < 3 ? 2 : null,
  }));
  plan.regions = [{ regionId: 'r1', unlockAfter: 2 }];
  return plan;
}

test('BoardPlayer：逐笔播放、区域写完才解锁、播完回调', async () => {
  const clock = fakeClock();
  const strokes = []; const unlocks = []; let done = false;
  const player = new BoardPlayer(tinyPlan(), {
    ...clock,
    onStroke: (s, i) => strokes.push(i),
    onRegionUnlock: (id, i) => unlocks.push([id, i, strokes.length]),
    onDone: () => { done = true; },
  });
  const p = player.play();
  await clock.advance(250);
  assert.deepEqual(strokes, [0, 1, 2]);
  assert.deepEqual(unlocks, []); // 第 3 笔还没写完，区域不可点
  await clock.advance(1000);
  await p;
  assert.deepEqual(strokes, [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(unlocks, [['r1', 2, 3]]);
  assert.ok(done && player.done);
});

test('BoardPlayer：暂停停在当前笔，续写不重写；速度夹在 0.4–2.4', async () => {
  const clock = fakeClock();
  const strokes = [];
  const player = new BoardPlayer(tinyPlan(), { ...clock, onStroke: (s, i) => strokes.push(i) });
  assert.equal(player.setSpeed(99), 2.4);
  assert.equal(player.setSpeed(0.01), 0.4);
  player.setSpeed(1);
  const p = player.play();
  await clock.advance(150); // 第 0 笔写完，第 1 笔写一半
  assert.deepEqual(strokes, [0, 1]);
  player.pause();
  await clock.advance(5000);
  assert.deepEqual(strokes, [0, 1]); // 暂停期间不推进
  player.resume();
  await clock.advance(5000);
  await p;
  assert.deepEqual(strokes, [0, 1, 2, 3, 4, 5]); // 从当前笔续写，无重复
});

test('BoardPlayer：finish 立即写完，reset 重新锁定区域', async () => {
  const unlocks = [];
  const player = new BoardPlayer(tinyPlan(4), { onRegionUnlock: (id) => unlocks.push(id) });
  player.finish();
  assert.ok(player.done);
  assert.deepEqual(unlocks, ['r1']);
  player.reset();
  assert.equal(player.index, 0);
  player.finish();
  assert.deepEqual(unlocks, ['r1', 'r1']);
});

// ---------- 知识库 ----------
test('知识库规模与自检：节点/知识点/题/探针达标，引用与前置无悬空无环', () => {
  assert.ok(KNOWLEDGE_STATS.nodes >= 15, JSON.stringify(KNOWLEDGE_STATS));
  assert.ok(KNOWLEDGE_STATS.mathPoints >= 8 && KNOWLEDGE_STATS.physicsPoints >= 8);
  assert.ok(KNOWLEDGE_STATS.questions >= 12 && KNOWLEDGE_STATS.probes >= 12);
  assert.deepEqual(validateKnowledge(), []);
  for (const n of Object.values(NODES)) {
    assert.ok(n.definition && n.why && n.example && n.misconception, n.id);
  }
  assert.deepEqual(parseRefs(NODES.formula.why).map((r) => r.id), ['uniform', 'v0', 'g']);
});

test('知识点前置链与教材目录结构（学段>年级>学期>单元>知识点）', () => {
  const chain = prereqChain('m-quadratic-fn');
  assert.ok(chain.indexOf('m-factoring') < chain.indexOf('m-quadratic-eq'));
  assert.ok(chain.indexOf('m-quadratic-eq') < chain.length);
  const units = [];
  for (const s of TEXTBOOK_CATALOG) for (const g of s.grades) for (const sem of g.semesters) {
    for (const u of sem.units) units.push({ stage: s.stage, grade: g.grade, ...u });
  }
  assert.ok(units.some((u) => u.stage === '高中' && u.knowledgePointIds.includes('p-free-fall')));
  assert.ok(units.some((u) => u.stage === '初中' && u.knowledgePointIds.includes('m-quadratic-fn')));
  for (const q of QUESTIONS) assert.ok(q.probeChain.length >= 1 && q.answer === q.options[q.answerIndex]);
  assert.ok(PROBES.every((p) => p.lesson && p.options.length >= 3));
  assert.ok(KNOWLEDGE_POINTS.every((k) => k.prereqs && k.grade && k.unit));
});

// ---------- 深挖栈 ----------
test('DeepDiveStack：层层深挖、点已有节点跳回不叠层、面包屑、暂停/续写回调', () => {
  let pauses = 0; let resumes = 0;
  const dd = new DeepDiveStack({ onPause: () => pauses++, onResume: () => resumes++ });
  dd.open('formula');
  dd.push('uniform');
  dd.push('avg');
  assert.equal(dd.depth, 3);
  assert.equal(pauses, 1); // 只在首次进入时暂停主讲解
  assert.deepEqual(dd.breadcrumbs().map((c) => c.title),
    ['主讲解', '自由落体位移公式', '匀加速位移公式', '平均速度']);
  dd.open('uniform'); // 已在路径中：跳回该层，不叠层
  assert.deepEqual(dd.stack, ['formula', 'uniform']);
  dd.back();
  assert.equal(dd.current(), 'formula');
  assert.equal(resumes, 0);
  dd.home();
  assert.equal(dd.depth, 0);
  assert.equal(resumes, 1); // 回主讲解续写
  dd.home(); // 已在主讲解不重复回调
  assert.equal(resumes, 1);
  assert.throws(() => dd.open('不存在的节点'), /未知节点/);
  dd.open('formula'); dd.push('g'); dd.jumpTo(0);
  assert.equal(dd.depth, 0);
  assert.equal(pauses, 2);
});

// ---------- 刨根问底 ----------
test('RootCauseSession 全路径：探针下钻→根源讲解→变式不过回炉→回原题→隔天复测→攻克', () => {
  const pending = [];
  const s = new RootCauseSession({
    question: getQuestion('q-math-quad-1'), chosenIndex: 0,
    pendingList: pending, now: () => new Date('2026-12-25T10:00:00').getTime(),
  });
  assert.equal(s.category, 'prereq');
  assert.equal(s.start(), 'probing');
  assert.equal(s.currentProbe().id, 'pr-factor-1');
  assert.equal(s.answerProbe(false), 'probing'); // 分解不会，下钻找数
  assert.equal(s.currentProbe().id, 'pr-factor-2');
  assert.equal(s.answerProbe(false), 'lesson'); // 找数也不会，定位根源
  assert.equal(s.rootKnowledgePointId, 'm-factoring');
  assert.match(s.lesson().text, /乘积/);
  assert.equal(s.completeLesson(), 'variant');
  assert.equal(s.answerVariant(false), 'lesson'); // 变式不过，回炉重讲
  assert.equal(s.completeLesson(), 'variant');
  assert.equal(s.answerVariant(true), 'redo');
  assert.equal(s.answerRedo(true), 'retest');
  assert.equal(s.retestDue, '2026-12-26'); // 隔天复测
  assert.equal(s.completeRetest(false), 'lesson'); // 复测不过重走闭环
  s.completeLesson(); s.answerVariant(true); s.answerRedo(true);
  assert.equal(s.completeRetest(true), 'done');
  const chain = s.rootChain();
  assert.equal(chain.rootTitle, '因式分解');
  assert.match(chain.summary, /已攻克/);
  assert.equal(pending.length, 0);
});

test('RootCauseSession：skip 进待补清单；计算失误不深挖；下钻上限 4 层标记待关注', () => {
  const pending = [];
  const s = new RootCauseSession({ question: getQuestion('q-math-quad-1'), chosenIndex: 2, pendingList: pending });
  s.start();
  s.answerProbe(false);
  const item = s.skip();
  assert.equal(s.state, 'skipped');
  assert.equal(pending.length, 1);
  assert.equal(item.depthReached, 1);
  assert.equal(item.status, 'pending');

  const calc = new RootCauseSession({ question: getQuestion('q-phys-velocity-1'), chosenIndex: 0 });
  assert.equal(calc.category, 'calculation');
  assert.equal(calc.start(), 'lesson'); // 只提醒验算，不探针深挖
  assert.equal(calc.lesson().reminderOnly, true);

  const deepProbes = Array.from({ length: 6 }, (_, i) => ({
    id: `p${i}`, knowledgePointId: 'm-factoring', rootKnowledgePointId: 'm-factoring',
    stem: '?', options: ['a', 'b'], answerIndex: 0, category: 'prereq', lesson: '补', drillOnWrong: true,
  }));
  const capped = new RootCauseSession({
    question: getQuestion('q-math-quad-1'), probes: deepProbes, maxDepth: 4,
  });
  capped.start();
  capped.answerProbe(false); capped.answerProbe(false); capped.answerProbe(false);
  assert.equal(capped.state, 'probing');
  capped.answerProbe(false); // 第 4 层仍错，撞上限
  assert.equal(capped.state, 'lesson');
  assert.equal(capped.probeLog.length, 4);
  assert.equal(capped.needsAttention, true);

  // 探针全对 → 步骤跳步；浅层错深层对 → 根源在浅层
  const step = new RootCauseSession({ question: getQuestion('q-math-quad-1'), chosenIndex: 3 });
  step.start(); step.answerProbe(true); step.answerProbe(true);
  assert.equal(step.answerProbe(true), 'lesson');
  assert.equal(step.rootCategory, 'step');
  assert.equal(classifyError(getQuestion('q-math-quad-1'), 1), null); // 答对无错因
  assert.ok(Object.keys(ERROR_CATEGORIES).length === 7);
});

// ---------- 档案 ----------
test('ProfileStore：掌握度升降与衰减、薄弱排行、根源分布、深挖记录、持久化', () => {
  const storage = new MemoryStorage();
  const t0 = new Date('2026-12-01T10:00:00').getTime();
  let now = t0;
  const store = new ProfileStore({ storage, studentId: 's1', now: () => now });

  store.recordAssessment('m-factoring', 30);
  store.recordAssessment('m-quadratic-fn', 50);
  store.recordAssessment('p-free-fall', 80);
  const before = store.getMastery('m-factoring');
  store.recordAnswer('m-factoring', true);
  assert.ok(store.getMastery('m-factoring') > before);
  const mid = store.getMastery('m-factoring');
  store.recordAnswer('m-factoring', false, { questionId: 'q-math-factor-1' });
  assert.ok(store.getMastery('m-factoring') < mid);
  for (let i = 0; i < 30; i++) store.recordAnswer('p-free-fall', true);
  assert.ok(store.getMastery('p-free-fall') <= 100);

  // 衰减：90 天不练明显回落但不低于地板
  now = t0 + 90 * 86400000;
  const decayed = store.getMastery('m-quadratic-fn');
  assert.ok(decayed < 50 && decayed >= 20, `decayed=${decayed}`);
  now = t0;

  const rank = store.weakRanking(3);
  assert.equal(rank[0].knowledgePointId, 'm-factoring');
  assert.ok(rank[0].score <= rank[1].score && rank[1].score <= rank[2].score);

  store.recordRootCause({ questionId: 'q1', category: 'prereq', rootCategory: 'prereq', rootKnowledgePointId: 'm-factoring', state: 'done' });
  store.recordRootCause({ questionId: 'q2', category: 'formula', rootCategory: 'prereq', rootKnowledgePointId: 'm-factoring', state: 'done' });
  store.recordRootCause({ questionId: 'q3', category: 'concept', rootCategory: 'concept', rootKnowledgePointId: 'p-free-fall', state: 'done' });
  const dist = store.rootCauseDistribution();
  assert.equal(dist.total, 3);
  assert.deepEqual(dist.byCategory[0], { category: 'prereq', label: '前置知识缺失', count: 2, percent: 67 });
  assert.equal(dist.byRootKnowledgePoint[0].knowledgePointId, 'm-factoring');
  assert.equal(dist.byRootKnowledgePoint[0].count, 2);

  store.recordDeepDive('formula', { durationMs: 5000, depth: 1 });
  store.recordDeepDive('formula', { durationMs: 3000, depth: 2 });
  store.recordDeepDive('g', { durationMs: 1000, depth: 3 });
  const dd = store.deepDiveStats();
  assert.equal(dd[0].nodeId, 'formula');
  assert.equal(dd[0].count, 2);
  assert.equal(dd[0].totalMs, 8000);

  store.addPending({ questionId: 'q9', status: 'pending' });
  assert.equal(store.pendingList().length, 1);
  store.resolvePending('q9');
  assert.equal(store.pendingList().length, 0);

  // 持久化：同 storage 新建实例读回
  const reloaded = new ProfileStore({ storage, studentId: 's1', now: () => now });
  assert.equal(reloaded.getMastery('m-factoring'), store.getMastery('m-factoring'));
  assert.equal(reloaded.rootCauseDistribution().total, 3);
});

// ---------- 模型适配器 ----------
test('MockTutorAdapter：老师思路一轮一步——首轮场景引入、承接推导、口诀迁移收尾', async () => {
  // 结构断言：首轮问题引入+生活场景+一个小问，不念定义不堆公式
  const [firstStep] = MOCK_SCRIPT;
  assert.match(firstStep.say, /橡皮.*秒表/); // 贴近生活的直观场景
  assert.match(firstStep.say, /第2秒内/);
  assert.ok(!firstStep.say.includes('h=½gt^2'), '首轮不堆公式');
  assert.ok(!/定义是|公式为/.test(firstStep.say), '首轮不念定义');
  for (const step of MOCK_SCRIPT) {
    const questions = (step.say.match(/？/g) ?? []).length;
    assert.equal(questions, step.done ? 0 : 1, `每轮只问一个问题：${step.say}`);
    if (step.hint) assert.equal((step.hint.match(/？/g) ?? []).length, 1, `提示只重问一个：${step.hint}`);
    for (const cmd of step.boardCommands.filter((c) => c.text)) {
      assert.ok(cmd.text.length <= 20, `板书只写关键词/算式：${cmd.text}`);
      assert.ok(!step.say.includes(cmd.text), `say 不照读板书：${cmd.text}`);
      assert.ok(cmd.note && cmd.note !== cmd.text, `note 是推理理由：${cmd.text}`);
      assert.ok(!step.say.includes(cmd.note), `note 不抄 say：${cmd.note}`);
    }
  }
  // 后续每轮先承接肯定，再推导；收尾先口诀+迁移小问（未 done），答完才结束
  assert.ok(MOCK_SCRIPT.slice(1).every((s) => s.say.startsWith('对')), '后续轮先承接肯定学生回答');
  const transfer = MOCK_SCRIPT.at(-2);
  assert.match(transfer.say, /口诀/);
  assert.match(transfer.say, /第3秒内/); // 迁移小问换情境
  assert.deepEqual([transfer.expectAnswer, transfer.done], [true, false]);
  const final = MOCK_SCRIPT.at(-1);
  assert.match(final.say, /记住/);
  assert.deepEqual([final.expectAnswer, final.done], [false, true]);
  // 纯数字答案独立匹配，不误命中
  assert.equal(answerMatches('15米', ['5']), false);
  assert.equal(answerMatches('5米', ['5']), true);
  assert.equal(answerMatches('15', ['1']), false);

  // 全程走一遍：答错给提示不推进，答对一步步推进到迁移收尾
  const mock = new MockTutorAdapter();
  const first = await mock.tutorTurn();
  assert.match(first.say, /第2秒内/);
  assert.ok(buildBoardPlan(first.boardCommands).regions.some((r) => r.regionId === 'second2'));
  const hint = await mock.tutorTurn({ studentAnswer: '不知道' });
  assert.equal(hint.hint, true);
  assert.match(hint.say, /不是前2秒整段/); // 纠偏但不报答案
  const second = await mock.tutorTurn({ studentAnswer: '1秒到2秒' });
  assert.ok(second.boardCommands.some((c) => c.regionId === 'formula'));
  const h2 = await mock.tutorTurn({ studentAnswer: 'h=½gt²' });
  assert.match(h2.say, /前两秒一共/);
  const h1 = await mock.tutorTurn({ studentAnswer: '20米' });
  assert.match(h1.say, /前一秒落了多少/);
  const wrongNum = await mock.tutorTurn({ studentAnswer: '15米' }); // 15 不误命中 5
  assert.equal(wrongNum.hint, true);
  const sub = await mock.tutorTurn({ studentAnswer: '5米' });
  assert.match(sub.say, /二十减五/);
  const mnemonic = await mock.tutorTurn({ studentAnswer: '15米' });
  assert.match(mnemonic.say, /十五米，选 C/);
  assert.equal(mnemonic.done, false); // 先迁移小问，不立刻结束
  const last = await mock.tutorTurn({ studentAnswer: '前3秒减前2秒' });
  assert.equal(last.done, true);
  assert.match(last.say, /记住/);
  const node = await mock.explainNode('formula');
  assert.equal(node.title, '自由落体位移公式');
});

test('RemoteAdapter 桩：只连自有中转、带激活令牌、本地节点不走网络', async () => {
  const calls = [];
  const remote = new RemoteAdapter({
    endpoint: 'https://relay.example.com/',
    getAuthToken: () => 'activation-token',
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      return { ok: true, json: async () => ({ say: '好', boardCommands: [], nodeRefs: [], expectAnswer: true, quota: 9 }) };
    },
  });
  const out = await remote.tutorTurn({ studentAnswer: '15' });
  assert.equal(out.say, '好');
  assert.equal(calls[0].url, 'https://relay.example.com/tutor');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer activation-token');
  const local = await remote.explainNode('g');
  assert.equal(local.title, '重力加速度 g');
  assert.equal(calls.length, 1); // 本地命中不发请求
});

// ---------- 激活码 ----------
test('激活码：格式+校验和、篡改检出、本地模拟激活存掩码、服务器校验桩', async () => {
  const key = formatLicenseKey('7K3M9QX24T8');
  assert.match(key, /^UAT1-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/);
  assert.equal(validateLicenseKey(key).valid, true);
  assert.equal(validateLicenseKey(key.toLowerCase()).valid, true);
  const tampered = key.slice(0, -1) + (key.endsWith('0') ? '1' : '0');
  assert.equal(validateLicenseKey(tampered).valid, false);
  assert.equal(validateLicenseKey('UAT1-IOU0-XXXX-XXXX').valid, false); // 易混字符
  assert.equal(validateLicenseKey('随便写的').valid, false);

  const storage = new MemoryStorage();
  assert.equal(activateLocal('bad', { storage }).ok, false);
  const res = activateLocal(key, { storage, deviceId: 'usb-001' });
  assert.equal(res.ok, true);
  assert.ok(!JSON.stringify(getActivation({ storage })).includes(key)); // 不存明文
  assert.equal(getActivation({ storage }).status, 'local-mock');
  deactivateLocal({ storage });
  assert.equal(getActivation({ storage }), null);

  const calls = [];
  const verified = await verifyWithServer(key, {
    endpoint: 'https://relay.example.com', deviceId: 'usb-001', storage,
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      return { ok: true, json: async () => ({ ok: true, quota: 10 }) };
    },
  });
  assert.equal(verified.ok, true);
  assert.equal(calls[0].url, 'https://relay.example.com/license/verify');
  assert.equal(getActivation({ storage }).status, 'server-verified');
});

import { MODEL_PROVIDERS, DEFAULT_PROVIDER_BY_EDITION, RemoteAdapter as RA2 } from '../src/core/model.js';
test('模型供应商：GPT与国产都保留，国内默认国产、海外默认GPT', async () => {
  for (const id of ['deepseek', 'qwen', 'doubao', 'kimi', 'gpt']) assert.ok(MODEL_PROVIDERS[id], id);
  assert.notEqual(DEFAULT_PROVIDER_BY_EDITION.cn, 'gpt');
  assert.equal(DEFAULT_PROVIDER_BY_EDITION.overseas, 'gpt');
  let sent = null;
  const cn = new RA2({ endpoint: 'https://relay.example.com', edition: 'cn',
    fetchImpl: async (url, opts) => { sent = JSON.parse(opts.body); return { ok: true, json: async () => ({ say: '好' }) }; } });
  await cn.tutorTurn({ studentAnswer: '15' });
  assert.equal(sent.edition, 'cn');
  assert.equal(sent.providerHint, DEFAULT_PROVIDER_BY_EDITION.cn);
  assert.throws(() => new RA2({ endpoint: 'https://x', provider: 'nope' }), /未知模型供应商/);
});
