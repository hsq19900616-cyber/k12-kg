// 语音输入+朗读+板书同步测试：分段对齐 / 模拟降级 / 假原生接口 / 插话状态机
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { VoiceIO, SyncPlayer, segmentSync, splitSentences, pickChineseVoice } from '../src/core/voice.js';
import { buildBoardPlan, BoardPlayer } from '../src/core/board.js';
import { MOCK_SCRIPT } from '../src/core/model.js';

const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

// ---------- 分段对齐 ----------
test('segmentSync：两句两行板书一一对应，说到哪写到哪', () => {
  const cmds = [{ type: 'text', text: '甲' }, { type: 'text', text: '乙' }];
  const segs = segmentSync('先看时间轴。再算下落高度。', cmds);
  assert.equal(segs.length, 2);
  assert.deepEqual(segs.map((s) => s.text), ['先看时间轴。', '再算下落高度。']);
  assert.deepEqual(segs.map((s) => s.commandIndexes), [[0], [1]]);
});

test('segmentSync：不变量——文本拼接=say、指令拼接=原序不丢不重（含真实脚本）', () => {
  for (const step of MOCK_SCRIPT) {
    const segs = segmentSync(step.say, step.boardCommands);
    assert.equal(segs.map((s) => s.text).join(''), step.say, step.say);
    assert.deepEqual(segs.flatMap((s) => s.commands), step.boardCommands);
    assert.ok(segs.every((s) => s.text.length > 0));
  }
});

test('segmentSync：段多指令少时指令摊开，后段纯朗读；指令多段少时一段多行', () => {
  const spread = segmentSync('第一句话说完。第二句话说完。第三句话说完。第四句话说完。',
    [{ type: 'text', text: '甲' }, { type: 'text', text: '乙' }]);
  assert.deepEqual(spread.map((s) => s.commandIndexes), [[0], [], [1], []]);

  const packed = segmentSync('看这三行板书。',
    [{ type: 'text', text: '甲' }, { type: 'text', text: '乙' }, { type: 'text', text: '丙' }]);
  assert.equal(packed.length, 1);
  assert.deepEqual(packed[0].commandIndexes, [0, 1, 2]);
});

test('segmentSync：空 say/空板书/全空不崩；碎片合并（对。/记住：）', () => {
  assert.deepEqual(segmentSync('', []), []);
  assert.deepEqual(segmentSync(null, null), []);
  const onlyBoard = segmentSync('', [{ type: 'text', text: '甲' }]);
  assert.equal(onlyBoard.length, 1);
  assert.equal(onlyBoard[0].text, '');
  assert.equal(onlyBoard[0].commands.length, 1);
  const onlySay = segmentSync('只有讲解没有板书。', []);
  assert.equal(onlySay[0].commands.length, 0);
  assert.deepEqual(splitSentences('对。自由落体用哪个公式？'),
    ['对。自由落体用哪个公式？']);
  assert.ok(splitSentences('记住：第n秒内要相减。').every((s) => s.length >= 5));
});

// ---------- 模拟降级（Node 无语音接口） ----------
test('VoiceIO 模拟：注入假识别文本，onText/onEnd/Promise 一致', async () => {
  const voice = new VoiceIO({ env: {}, mockText: '这个公式不懂' });
  assert.equal(voice.mode, 'mock');
  assert.equal(voice.recognitionSupported, false);
  assert.equal(voice.ttsSupported, false);
  const seen = [];
  const text = await voice.startListen(
    (t, info) => seen.push([t, info]),
    (t, info) => seen.push(['end', t, info.mock]),
  );
  assert.equal(text, '这个公式不懂');
  assert.deepEqual(seen[0], ['这个公式不懂', { final: true, interim: '', mock: true }]);
  assert.deepEqual(seen[1], ['end', '这个公式不懂', true]);
  assert.equal(voice.listening, false);
});

test('VoiceIO 模拟：无注入文本时空结束不报错；injectText 正在听时当场交付', async () => {
  const voice = new VoiceIO({ env: {} });
  assert.equal(await voice.startListen(() => {}, () => {}), '');
  const p = voice.startListen(() => {}, () => {});
  voice.injectText('十五米');
  assert.equal(await p, '十五米');
});

test('VoiceIO 模拟朗读：记录队列、语速夹取、开关关时跳过', async () => {
  const voice = new VoiceIO({ env: {} });
  assert.equal(voice.setRate(9), 2);
  assert.equal(voice.setRate(0.1), 0.5);
  voice.setRate(1.2);
  const r = await voice.speak('先看时间轴。');
  assert.deepEqual([r.mock, r.interrupted, r.skipped], [true, false, false]);
  assert.equal(voice.speakQueue.length, 1);
  assert.equal(voice.speakQueue[0].status, 'done');
  assert.equal(voice.speakQueue[0].rate, 1.2);
  voice.setSpeakEnabled(false);
  const skipped = await voice.speak('这句不读。');
  assert.equal(skipped.skipped, true);
  assert.equal(voice.speakQueue[1].status, 'skipped');
});

test('VoiceIO 插话：开始说话停朗读并触发 onInterrupt，speak 以 interrupted 收尾', async () => {
  const reasons = [];
  const voice = new VoiceIO({ env: {}, mockSpeakMs: 200, onInterrupt: (r) => reasons.push(r) });
  const speaking = voice.speak('老师正在讲这一段。');
  assert.equal(voice.speaking, true);
  const heard = voice.startListen(() => {}, () => {});
  const r = await speaking;
  assert.equal(r.interrupted, true);
  assert.equal(voice.speaking, false);
  assert.deepEqual(reasons, ['listen']);
  assert.equal(voice.speakQueue[0].status, 'interrupted');
  voice.stopListen();
  assert.equal(await heard, '');
});

// ---------- 假原生接口 ----------
function fakeNativeEnv({ deny = false } = {}) {
  const env = { recs: [], utterances: [] };
  env.SpeechRecognition = class {
    constructor() { env.recs.push(this); }
    start() { this.started = true; }
    stop() { this.stopped = true; this.onend?.(); }
    emitResult(text, isFinal) {
      const result = [{ transcript: text }];
      result.isFinal = isFinal;
      this.onresult({ resultIndex: 0, results: [result] });
    }
    emitError(error) { this.onerror({ error }); }
  };
  env.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  env.speechSynthesis = {
    spoken: [],
    getVoices: () => [
      { name: 'English US', lang: 'en-US', localService: true },
      { name: 'Microsoft Xiaoxiao', lang: 'zh-CN', localService: false },
      { name: 'Cantonese', lang: 'zh-HK', localService: true },
    ],
    speak(u) { this.spoken.push(u); env.utterances.push(u); },
    cancel() { this.canceled = (this.canceled || 0) + 1; },
    addEventListener() {},
  };
  if (deny) env.deny = true;
  return env;
}

test('VoiceIO 原生识别：中文/continuous/interim 配置，中间结果与最终结果', async () => {
  const env = fakeNativeEnv();
  const voice = new VoiceIO({ env, continuous: true, interimResults: true });
  assert.equal(voice.mode, 'native');
  const seen = [];
  const p = voice.startListen((t, info) => seen.push([t, info.final]), () => {});
  const rec = env.recs[0];
  assert.equal(rec.lang, 'zh-CN');
  assert.equal(rec.continuous, true);
  assert.equal(rec.interimResults, true);
  rec.emitResult('十五', false);
  rec.emitResult('十五米', true);
  assert.deepEqual(seen, [['十五', false], ['十五米', true]]);
  voice.stopListen();
  assert.equal(await p, '十五米');
});

test('VoiceIO 原生识别无权限：降级模拟不报错，之后不再走原生', async () => {
  const env = fakeNativeEnv();
  const voice = new VoiceIO({ env });
  const ends = [];
  const p = voice.startListen(() => {}, (t, info) => ends.push(info));
  env.recs[0].emitError('not-allowed');
  assert.equal(await p, '');
  assert.equal(ends[0].mock, true);
  assert.equal(ends[0].error, 'not-allowed');
  assert.equal(voice.recognitionSupported, false);
  assert.equal(voice.mode, 'partial'); // TTS 还在
  voice.queueMockText('模拟回答');
  assert.equal(await voice.startListen(() => {}, () => {}), '模拟回答');
  assert.equal(env.recs.length, 1); // 没再造原生识别器
});

test('VoiceIO 原生朗读：挑中文音色、语速/语言写入 utterance、stopSpeak 取消', async () => {
  const env = fakeNativeEnv();
  const voice = new VoiceIO({ env, rate: 1.1 });
  assert.equal(pickChineseVoice(env.speechSynthesis.getVoices()).name, 'Microsoft Xiaoxiao');
  assert.equal(pickChineseVoice([{ name: 'x', lang: 'en-US' }]), null);
  const p = voice.speak('自由落体。');
  const u = env.utterances[0];
  assert.equal(u.lang, 'zh-CN');
  assert.equal(u.rate, 1.1);
  assert.equal(u.voice.name, 'Microsoft Xiaoxiao');
  u.onend();
  assert.equal((await p).interrupted, false);

  const p2 = voice.speak('第二句还没读完。');
  voice.stopSpeak();
  assert.equal((await p2).interrupted, true);
  assert.ok(env.speechSynthesis.canceled >= 1);
});

// ---------- SyncPlayer 同步与插话状态机 ----------
function fakeBoardFactory(events) {
  return (commands, seg) => ({
    commands, paused: false, finished: false, stopped: false, _resolve: null,
    play() {
      events.push(`board:${seg.index}:${commands.map((c) => c.text).join('+')}`);
      return new Promise((r) => { this._resolve = r; });
    },
    pause() { this.paused = true; events.push(`pause:${seg.index}`); },
    resume() { this.paused = false; events.push(`resume:${seg.index}`); },
    finish() { this.finished = true; events.push(`finish:${seg.index}`); this._resolve?.(); },
    stop() { this.stopped = true; events.push(`stop:${seg.index}`); this._resolve?.(); },
    complete() { this._resolve?.(); },
  });
}

test('SyncPlayer：逐段朗读∥板书，两边都完才进下一段', async () => {
  const events = [];
  const voice = new VoiceIO({ env: {} });
  const boards = [];
  const sync = new SyncPlayer({
    voice,
    createBoardPlayer: (cmds, seg) => { const b = fakeBoardFactory(events)(cmds, seg); boards.push(b); return b; },
    onSegment: (seg) => events.push(`seg:${seg.index}`),
  });
  const done = sync.play('先看时间轴。再算高度。',
    [{ type: 'text', text: '甲' }, { type: 'text', text: '乙' }]);
  await tick(10); // 第0段朗读（模拟0ms）已完，板书未完 -> 不进下一段
  assert.deepEqual(events, ['seg:0', 'board:0:甲']);
  assert.equal(voice.speakQueue.map((s) => s.text).join('|'), '先看时间轴。');
  boards[0].complete();
  await tick(10);
  assert.deepEqual(events, ['seg:0', 'board:0:甲', 'seg:1', 'board:1:乙']);
  boards[1].complete();
  const snap = await done;
  assert.equal(snap.state, 'done');
  assert.deepEqual(voice.speakQueue.map((s) => s.text), ['先看时间轴。', '再算高度。']);
});

test('SyncPlayer 插话：立即停笔停说，恢复后板书续写+该段重说，讲完收尾', async () => {
  const events = [];
  const voice = new VoiceIO({ env: {}, mockSpeakMs: 120 });
  const boards = [];
  const sync = new SyncPlayer({
    voice,
    createBoardPlayer: (cmds, seg) => { const b = fakeBoardFactory(events)(cmds, seg); boards.push(b); return b; },
    onSegment: (seg) => events.push(`seg:${seg.index}`),
  });
  // 开始说话自动插话（与 app 里 voice.onInterrupt -> sync.interrupt 同接法）
  voice.onInterrupt = () => sync.interrupt('listen');
  const done = sync.play('先看时间轴。再算高度。',
    [{ type: 'text', text: '甲' }, { type: 'text', text: '乙' }]);
  await tick(10);
  assert.equal(sync.state, 'playing');
  assert.equal(voice.speaking, true);

  const heard = voice.startListen(() => {}, () => {}); // 学生插话
  assert.equal(sync.state, 'paused');
  assert.equal(boards[0].paused, true);
  assert.equal(voice.speaking, false);
  assert.ok(events.includes('pause:0'));
  voice.stopListen();
  await heard;
  await tick(150); // 暂停期间不推进、不偷偷说完
  assert.equal(sync.segmentIndex, 0);
  assert.equal(voice.speakQueue.filter((s) => s.status === 'done').length, 0);

  sync.resume(); // 恢复：续写 + 重说第0段
  assert.equal(sync.state, 'playing');
  assert.equal(boards[0].paused, false);
  boards[0].complete();
  await tick(200); // 重说的第0段读完 -> 进第1段
  assert.equal(sync.segmentIndex, 1);
  boards[1].complete();
  const snap = await done;
  assert.equal(snap.state, 'done');
  assert.deepEqual(voice.speakQueue.map((s) => [s.text, s.status]), [
    ['先看时间轴。', 'interrupted'],
    ['先看时间轴。', 'done'],
    ['再算高度。', 'done'],
  ]);
});

test('SyncPlayer finish/stop：写完停朗读逐段写完；stop 作废整轮不挂死', async () => {
  const events = [];
  const voice = new VoiceIO({ env: {}, mockSpeakMs: 500 });
  const boards = [];
  const sync = new SyncPlayer({
    voice,
    createBoardPlayer: (cmds, seg) => { const b = fakeBoardFactory(events)(cmds, seg); boards.push(b); return b; },
  });
  const done = sync.play('第一段讲解。第二段讲解。',
    [{ type: 'text', text: '甲' }, { type: 'text', text: '乙' }]);
  await tick(10);
  sync.finish();
  const snap = await done;
  assert.equal(snap.state, 'done');
  assert.deepEqual(events.filter((e) => e.startsWith('finish')), ['finish:0', 'finish:1']);
  assert.equal(voice.speaking, false);
  assert.ok(voice.speakQueue.every((s) => s.status !== 'done')); // 没把讲解读完

  const done2 = sync.play('再讲一遍这一段。', [{ type: 'text', text: '丙' }]);
  await tick(10);
  sync.stop();
  assert.equal((await done2).state, 'stopped');
  assert.equal(voice.speaking, false);
});

test('SyncPlayer + 真 BoardPlayer：插话停在当前笔，恢复逐笔写完', async () => {
  const voice = new VoiceIO({ env: {}, mockSpeakMs: 30 });
  const strokes = [];
  let board = null;
  const sync = new SyncPlayer({
    voice,
    createBoardPlayer: (cmds) => {
      board = new BoardPlayer(buildBoardPlan(cmds), {
        speed: 2.4,
        onStroke: (s, i) => strokes.push(i),
      });
      return board;
    },
  });
  const done = sync.play('看这个公式。', [{ type: 'formula', text: 'h=½gt^2', x: 30, y: 20, size: 46 }]);
  await tick(80);
  sync.interrupt('voiceBtn');
  const atPause = strokes.length;
  assert.ok(atPause > 0 && board.paused);
  await tick(150);
  assert.equal(strokes.length, atPause, '暂停期间不应继续写笔');
  sync.resume();
  const snap = await done;
  assert.equal(snap.state, 'done');
  assert.equal(board.done, true);
  assert.equal(strokes.length, board.plan.length);
});
