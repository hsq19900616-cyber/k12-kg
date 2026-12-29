// 里程碑2完整流程演示（全链路断言，不调用真实付费 API）：
//   看题（物理题图录制识别结果回放，经 RemoteAdapter.tutorTurnImage + 本地桩 fetch）
//   → 语音引导（VoiceIO 模拟识别学生回答 + 朗读队列）
//   → 逐笔板书（SyncPlayer 分段同步，断言说写对应、区域解锁）
//   → 公式点击深挖（DeepDiveStack 打开 formula 层层下钻，返回续写）
//   → 答错刨根问底（RootCauseSession 探针定位根源 → 变式 → 回原题 → 复测）
//   → 薄弱分析更新（ProfileStore 掌握度/排行/根源分布/落盘回读）
// 真模型与看屏此前已实测（见 README 里程碑2）；这里只用录制数据 + 本地模拟串流程，省额度。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { buildBoardPlan, BoardPlayer } from '../src/core/board.js';
import { getNode, getQuestion } from '../src/core/knowledge.js';
import { DeepDiveStack } from '../src/core/deepdive.js';
import { RootCauseSession } from '../src/core/rootcause.js';
import { ProfileStore, MemoryStorage } from '../src/core/profile.js';
import { MockTutorAdapter, RemoteAdapter, MOCK_SCRIPT, DEMO_RECORDED_IMAGE_TURN } from '../src/core/model.js';
import { VoiceIO, SyncPlayer, segmentSync } from '../src/core/voice.js';

const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
async function waitFor(cond, label, timeoutMs = 3000) {
  const t0 = Date.now();
  while (!cond()) {
    if (Date.now() - t0 > timeoutMs) throw new Error(`waitFor 超时：${label}`);
    await tick(5);
  }
}
// 板书瞬时定时器：笔画顺序/暂停续写逻辑照常走，只是不真等每笔时长
const instantTimers = {
  setTimeout: (fn) => { queueMicrotask(fn); return 0; },
  clearTimeout: () => {},
};

/** 录制回放「中转服务器」：按序回放录制响应，记录每次请求体供断言。绝不发真实网络请求。 */
function recordedRelay(responses) {
  const requests = [];
  let i = 0;
  const fetchImpl = async (url, opts) => {
    requests.push({ url, body: JSON.parse(opts.body) });
    const data = responses[Math.min(i++, responses.length - 1)];
    return { ok: true, status: 200, json: async () => data };
  };
  return { fetchImpl, requests };
}

test('完整流程：看题→语音引导→逐笔板书同步→公式深挖续写→刨根问底→薄弱分析', async () => {
  const profile = new ProfileStore({ storage: new MemoryStorage() });

  // ---------- 1. 看题：物理题图 → tutorTurnImage → 录制 recognizedQuestion ----------
  const png = readFileSync(new URL('../docs/question_physics_freefall.png', import.meta.url));
  assert.deepEqual([...png.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47], '题图是真 PNG');
  const imageDataUri = `data:image/png;base64,${png.toString('base64')}`;

  // 录制响应：第 1 轮带 recognizedQuestion，后续轮次为引导脚本（图片不重发，见 docs/cost.md）
  const recorded = MOCK_SCRIPT.map((s, idx) => ({
    ...(idx === 0 ? { recognizedQuestion: DEMO_RECORDED_IMAGE_TURN.recognizedQuestion } : {}),
    say: s.say, boardCommands: s.boardCommands, nodeRefs: s.nodeRefs,
    expectAnswer: s.expectAnswer, done: s.done,
  }));
  const relay = recordedRelay(recorded);
  const tutor = new RemoteAdapter({ endpoint: 'http://relay.invalid', fetchImpl: relay.fetchImpl });

  // ---------- 语音 + 同步板书装配（与 src/app.js 同接法） ----------
  let sync;
  const voice = new VoiceIO({
    env: {}, // Node 无原生语音接口 → 模拟模式，接口与真模式一致
    mockText: ['1秒到2秒', 'h等于二分之一gt的平方', '20米', '5米', '15米', '前3秒减前2秒'],
    onInterrupt: () => sync?.interrupt('listen'),
  });
  assert.equal(voice.mode, 'mock');

  const turnLog = { strokes: 0, unlocks: [], segStarts: [], onStrokeHook: null };
  const deep = new DeepDiveStack({
    onPause: () => sync.interrupt('deepdive'),
    onResume: () => sync.resume(),
  });
  sync = new SyncPlayer({
    voice,
    createBoardPlayer: (commands) => {
      const plan = buildBoardPlan(commands);
      return new BoardPlayer(plan, {
        ...instantTimers,
        onStroke: () => { turnLog.strokes += 1; turnLog.onStrokeHook?.(turnLog.strokes); },
        onRegionUnlock: (regionId) => turnLog.unlocks.push(regionId),
      });
    },
    onSegment: (seg, i) => turnLog.segStarts.push({ i, text: seg.text, strokesBefore: turnLog.strokes }),
  });

  // 播一轮并断言说写对应：段文本拼接=say、指令不丢不重、每段开始时上一段板书已写完、
  // 朗读队列与分段一一对应（深挖打断的那轮允许该段重说，单独断言）
  async function playTurn(turn, { expectRespeak = false } = {}) {
    turnLog.strokes = 0; turnLog.unlocks = []; turnLog.segStarts = [];
    const speakBefore = voice.speakQueue.length;
    const segs = segmentSync(turn.say, turn.boardCommands);
    assert.equal(segs.map((s) => s.text).join(''), turn.say, '分段拼接还原 say');
    assert.deepEqual(segs.flatMap((s) => s.commands), turn.boardCommands, '板书指令不丢不重');
    const planLens = segs.map((s) => buildBoardPlan(s.commands).length);
    const totalStrokes = planLens.reduce((a, b) => a + b, 0);

    const done = sync.play(turn.say, turn.boardCommands);
    return { segs, planLens, totalStrokes, speakBefore, done, expectRespeak,
      async finish() {
        const snap = await done;
        assert.equal(snap.state, 'done');
        assert.equal(turnLog.strokes, totalStrokes, '逐笔写完全部笔画');
        assert.deepEqual(turnLog.segStarts.map((s) => s.text), segs.map((s) => s.text), '字幕逐段推进');
        turnLog.segStarts.forEach((s, i) => {
          const expectBefore = planLens.slice(0, i).reduce((a, b) => a + b, 0);
          assert.equal(s.strokesBefore, expectBefore, `第${i}段开口时前段板书已写完（说写对应）`);
        });
        const spoken = voice.speakQueue.slice(speakBefore);
        if (!expectRespeak) {
          assert.deepEqual(spoken.map((r) => r.text), segs.map((s) => s.text), '朗读队列=分段文本');
          assert.ok(spoken.every((r) => r.status === 'done' && r.mock), '模拟朗读全部读完');
        }
        return spoken;
      } };
  }

  // 第 1 轮：看图开讲
  const turn1 = await tutor.tutorTurnImage(imageDataUri, { grade: '高一', subject: '物理' });
  assert.equal(relay.requests.length, 1);
  assert.equal(relay.requests[0].body.image, imageDataUri, '题图以 data URI 透传中转');
  for (const frag of ['自由落体', 'g = 10', '第 2 秒内', 'A. 5 m', 'C. 15 m', 'D. 20 m']) {
    assert.ok(turn1.recognizedQuestion.includes(frag), `识别结果含「${frag}」`);
  }
  assert.equal(turn1.expectAnswer, true);
  assert.deepEqual(turn1.nodeRefs, ['second2']);
  await (await playTurn(turn1)).finish();
  assert.deepEqual(turnLog.unlocks, ['second2'], '时间轴区域写完解锁可点');

  // ---------- 2. 语音引导：模拟识别学生回答，文本进下一轮请求（图片不重发） ----------
  const answer1 = await voice.startListen(() => {}, () => {});
  assert.equal(answer1, '1秒到2秒');
  const turn2 = await tutor.tutorTurn({ studentAnswer: answer1 });
  assert.equal(relay.requests[1].body.studentAnswer, '1秒到2秒', '语音识别文本送达讲解轮');
  assert.equal(relay.requests[1].body.image, undefined, '后续轮次不重发图片（成本控制）');
  assert.match(turn2.say, /时间的平方/); // 口语提问，不照读板书公式
  assert.deepEqual(turn2.nodeRefs, ['formula']);

  // ---------- 3+4. 逐笔板书同步中点公式深挖：停笔停说 → 层层下钻 → 返回续写 ----------
  let deepOpened = false;
  turnLog.onStrokeHook = (n) => {
    if (!deepOpened && n === 3) { // 公式写到第 3 笔时学生点开深挖
      deepOpened = true;
      profile.recordDeepDive('formula');
      deep.open('formula');
    }
  };
  const playing2 = await playTurn(turn2, { expectRespeak: true });
  await waitFor(() => sync.paused, '深挖打开后同步播放暂停');
  assert.equal(deep.current(), 'formula');
  assert.equal(getNode(deep.current()).title, '自由落体位移公式');
  const strokesAtPause = turnLog.strokes;
  assert.ok(strokesAtPause >= 3 && strokesAtPause < playing2.totalStrokes, '停在公式中间某一笔');
  await tick(30);
  assert.equal(turnLog.strokes, strokesAtPause, '深挖期间板书停笔不偷写');
  assert.equal(voice.speakQueue.at(-1).status, 'interrupted', '深挖期间朗读已停');

  // 沿解说卡引用层层深挖：formula → uniform（匀加速位移公式）→ avg（平均速度）
  deep.push('uniform');
  deep.push('avg');
  assert.deepEqual(deep.breadcrumbs().map((c) => c.title),
    ['主讲解', '自由落体位移公式', '匀加速位移公式', '平均速度']);
  assert.equal(deep.back(), 'uniform', '返回上一层');
  deep.home(); // 回到主讲解 → onResume → 板书从停的那笔续写、该段重说
  turnLog.onStrokeHook = null;
  const spoken2 = await playing2.finish();
  assert.deepEqual(turnLog.unlocks, ['formula'], '续写写完公式区域解锁');
  assert.equal(spoken2[0].status, 'interrupted', '被打断段先以 interrupted 收尾');
  assert.deepEqual(spoken2.slice(1).map((r) => r.text),
    playing2.segs.map((seg) => seg.text), '恢复后从被打断段重说，其余段顺序朗读');
  assert.ok(spoken2.slice(1).every((r) => r.status === 'done'));

  // 继续语音引导：一轮只推一步（前2秒→前1秒→相减→口诀迁移→收尾）
  const answer2 = await voice.startListen(() => {}, () => {});
  assert.match(answer2, /二分之一/);
  const turn3 = await tutor.tutorTurn({ studentAnswer: answer2 });
  assert.match(turn3.say, /前两秒一共/);
  await (await playTurn(turn3)).finish();

  const answer3 = await voice.startListen(() => {}, () => {});
  assert.equal(answer3, '20米');
  const turn4 = await tutor.tutorTurn({ studentAnswer: answer3 });
  assert.match(turn4.say, /前一秒落了多少/);
  await (await playTurn(turn4)).finish();

  const answer4 = await voice.startListen(() => {}, () => {});
  assert.equal(answer4, '5米');
  const turn5 = await tutor.tutorTurn({ studentAnswer: answer4 });
  assert.match(turn5.say, /二十减五/);
  await (await playTurn(turn5)).finish();

  const answer5 = await voice.startListen(() => {}, () => {});
  assert.equal(answer5, '15米');
  const turn6 = await tutor.tutorTurn({ studentAnswer: answer5 });
  assert.match(turn6.say, /十五米，选 C/);
  assert.match(turn6.say, /口诀/);
  assert.deepEqual([turn6.expectAnswer, turn6.done], [true, false], '结论后先迁移小问，不立刻结束');
  await (await playTurn(turn6)).finish();

  const answer6 = await voice.startListen(() => {}, () => {});
  assert.equal(answer6, '前3秒减前2秒');
  const turn7 = await tutor.tutorTurn({ studentAnswer: answer6 });
  assert.equal(turn7.done, true);
  assert.match(turn7.say, /记住/);
  await (await playTurn(turn7)).finish();
  assert.equal(relay.requests.length, 7, '全程只回放 7 轮录制响应，无真实 API 调用');
  profile.recordAnswer('p-free-fall', true);
  assert.ok(profile.getMastery('p-free-fall') > 50, '物理题答对，自由落体掌握度上升');

  // ---------- 5. 答错刨根问底：一元二次方程选错 → 探针下钻定位因式分解 ----------
  const question = getQuestion('q-math-quad-1');
  const chosen = 2; // x=−2 或 x=−3（符号错）
  const masteryBefore = profile.recordAnswer(question.knowledgePointId, false, { questionId: question.id });
  assert.ok(masteryBefore < 50, '答错掌握度回落');

  const session = new RootCauseSession({
    question, chosenIndex: chosen,
    now: () => new Date('2026-12-25T20:00:00').getTime(),
  });
  assert.equal(session.start(), 'probing', '答错不给答案，先探针分诊');
  assert.equal(session.currentProbe().id, 'pr-factor-1');
  session.answerProbe(2); // 分解成 (x+2)(x+3)：不会 → 下钻一层
  assert.equal(session.state, 'probing');
  assert.equal(session.currentProbe().id, 'pr-factor-2');
  session.answerProbe(2); // 两数选「2 和 3」：符号根源定位
  assert.equal(session.state, 'lesson');
  assert.equal(session.rootKnowledgePointId, 'm-factoring', '终极原因定位到前置知识因式分解');
  assert.match(session.lesson().text, /−2/);
  assert.equal(session.completeLesson(), 'variant', '根源讲解完做变式验证');
  assert.equal(session.answerVariant(true), 'redo', '变式过关回原题');
  assert.equal(session.answerRedo(true), 'retest', '原题重做通过排隔天复测');
  assert.equal(session.retestDue, '2026-12-26');
  assert.equal(session.completeRetest(true), 'done', '复测通过才算攻克');
  const chain = session.rootChain();
  assert.match(chain.summary, /终极原因：因式分解/);
  assert.equal(chain.probes.length, 2);
  profile.recordRootCause(chain);
  profile.recordAnswer(question.knowledgePointId, true); // 闭环后掌握度回升
  assert.ok(profile.getMastery(question.knowledgePointId) > masteryBefore, '攻克后掌握度回升');

  // ---------- 6. 薄弱分析更新 + 落盘回读（U盘 data/ 模拟） ----------
  const ranking = profile.weakRanking(6);
  assert.ok(ranking.some((r) => r.knowledgePointId === 'm-quadratic-eq'), '薄弱排行含一元二次方程');
  assert.ok(ranking.every((r, i) => i === 0 || ranking[i - 1].score <= r.score), '排行按掌握度升序');
  const dist = profile.rootCauseDistribution();
  assert.equal(dist.total, 1);
  assert.deepEqual(dist.byRootKnowledgePoint, [{ knowledgePointId: 'm-factoring', title: '因式分解', count: 1 }]);
  assert.equal(profile.deepDiveStats()[0].nodeId, 'formula', '最常点开的公式记为薄弱信号');
  assert.equal(profile.data.wrongBook[0].status, '已攻克', '错题本随闭环更新');

  const reloaded = new ProfileStore({ storage: profile.storage });
  assert.equal(reloaded.getMastery('p-free-fall'), profile.getMastery('p-free-fall'));
  assert.equal(reloaded.rootCauseDistribution().total, 1, '档案落盘后可回读');
});

test('流程分支：语音答错给提示不推进；变式没过回炉；跳过进待补清单', async () => {
  // 本地模拟讲解（无服务器演示路径）：答错停在本步，答对才推进
  const tutor = new MockTutorAdapter();
  const voice = new VoiceIO({ env: {}, mockText: ['前2秒', '1秒到2秒'] });
  const first = await tutor.tutorTurn({});
  assert.match(first.say, /第2秒内/);
  const wrong = await voice.startListen(() => {}, () => {});
  const hint = await tutor.tutorTurn({ studentAnswer: wrong });
  assert.equal(hint.hint, true);
  assert.equal(hint.step, 0, '答错不推进');
  assert.match(hint.say, /不是前2秒整段/);
  const right = await voice.startListen(() => {}, () => {});
  const next = await tutor.tutorTurn({ studentAnswer: right });
  assert.equal(next.step, 1, '答对推进到公式步');
  assert.deepEqual(next.nodeRefs, ['formula']);

  // 刨根问底分支：变式答错回根源讲解再走一遍；另一题跳过进待补
  const question = getQuestion('q-math-quad-1');
  const s = new RootCauseSession({ question, chosenIndex: 0 }); // x=1 或 x=6，前置缺失
  s.start();
  s.answerProbe(0); // 分解选错 → 下钻
  s.answerProbe(1); // 两数选对 → 根源在上一层（分解方法）
  assert.equal(s.state, 'lesson');
  assert.equal(s.rootKnowledgePointId, 'm-factoring');
  s.completeLesson();
  assert.equal(s.answerVariant(false), 'lesson', '变式没过回炉重讲');
  s.completeLesson();
  assert.equal(s.answerVariant(true), 'redo');
  assert.equal(s.answerRedo(false), 'probing', '回原题又错，重新探针定位');

  const pending = [];
  const s2 = new RootCauseSession({ question, chosenIndex: 3, pendingList: pending });
  s2.start();
  const item = s2.skip();
  assert.equal(s2.state, 'skipped');
  assert.equal(pending.length, 1);
  assert.equal(item.status, 'pending');
});

test('看屏录制数据完整性：数学题图回放识别结果，非法图片本地拦截不发请求', async () => {
  const png = readFileSync(new URL('../docs/question_math_quadratic.png', import.meta.url));
  assert.deepEqual([...png.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47]);
  const relay = recordedRelay([{
    recognizedQuestion: '5. 已知关于 x 的一元二次方程 x² − 5x + 6 = 0，求该方程的两个实数根。',
    say: '先想一想：能不能因式分解？找两个数，乘积是 6、相加是 −5。',
    boardCommands: [{ type: 'formula', text: 'x^2-5x+6=0', x: 30, y: 18, size: 46, color: 'blue', regionId: 'factoring' }],
    nodeRefs: ['factoring'], expectAnswer: true, done: false,
  }]);
  const tutor = new RemoteAdapter({ endpoint: 'http://relay.invalid', fetchImpl: relay.fetchImpl });
  const out = await tutor.tutorTurnImage(`data:image/png;base64,${png.toString('base64')}`,
    { grade: '初三', subject: '数学' });
  assert.match(out.recognizedQuestion, /x² − 5x \+ 6 = 0/);
  assert.deepEqual(out.nodeRefs, ['factoring']);
  assert.ok(getNode('factoring'), '识别轮给出的深挖节点在本地库可打开');
  await assert.rejects(() => tutor.tutorTurnImage('https://example.com/q.png'), /data URI/);
  assert.equal(relay.requests.length, 1, '非法图片本地拦截，没有发出请求');
});
