import { test } from 'node:test';
import assert from 'node:assert';
import {
  normalizeBoardCommands, parseTutorJson, createRelayServer, buildTutorMessages,
  TUTOR_SYSTEM, TUTOR_IMAGE_INSTRUCTION, TUTOR_INTERRUPT_INSTRUCTION, TUTOR_DEEPDIVE_INSTRUCTION,
} from '../server/relay.mjs';
import { RemoteAdapter } from '../src/core/model.js';

const PNG_1PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=';

test('板书规范化：行距防重叠、颜色白名单', () => {
  const out = normalizeBoardCommands([
    { type: 'formula', text: 'h=½gt^2', x: 30, y: 18, size: 46, color: 'blue' },
    { type: 'text', text: '第2秒内', x: 30, y: 40, size: 36, color: 'pink' },
  ]);
  assert.equal(out.length, 2);
  assert.ok(out[1].y >= out[0].y + out[0].size + 14);
  assert.equal(out[1].color, 'blue');
});

test('解析模型JSON（含代码块包裹）', () => {
  const p = parseTutorJson('```json\n{"say":"想一想","boardCommands":[],"nodeRefs":[],"expectAnswer":true,"done":false}\n```');
  assert.equal(p.say, '想一想');
  assert.equal(p.expectAnswer, true);
});

test('中转服务：模拟上游跑通 /tutor', async () => {
  const fetchImpl = async () => ({
    ok: true,
    json: async () => ({
      choices: [{ message: { content: '{"say":"第2秒内是哪段？","boardCommands":[{"type":"text","text":"第2秒","x":30,"y":18,"size":46,"color":"blue"}],"nodeRefs":[],"expectAnswer":true,"done":false}' } }],
      usage: { total_tokens: 100 },
    }),
  });
  const srv = createRelayServer({ apiKey: 'test-only', fetchImpl });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const res = await fetch(`http://127.0.0.1:${port}/tutor`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: '自由落体第2秒内落多少' }),
  });
  const data = await res.json();
  srv.close();
  assert.equal(data.say, '第2秒内是哪段？');
  assert.equal(data.boardCommands[0].text, '第2秒');
});


// ---------- 讲题思路：不照本宣科（提示词结构断言） ----------
test('TUTOR_SYSTEM：首轮引入+场景+一问，后续承接推导，收尾口诀+迁移，板书/note 分工', () => {
  // 首轮：问题引入 + 生活例子/直观场景 + 只抛一个可答小问题，不念定义不堆公式
  for (const kw of ['【首轮】', '问题引入', '贴近学生生活的例子或直观场景',
    '只抛一个学生能答的小问题', '首轮不念定义、不堆公式、不给答案、不连环多问']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `首轮缺：${kw}`);
  }
  // 后续：先承接肯定/纠偏，再一步推导，讲清为什么与上一步关系
  for (const kw of ['【后续轮】', '先承接他的原话', '具体肯定对在哪',
    '用场景或反例指出偏在哪', '只往前推导一步', '为什么要走这一步',
    '和上一步得到的结果是什么关系', '结尾只留一个可答小问题']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `后续轮缺：${kw}`);
  }
  // 收尾：口诀/一句记住 + 迁移小问，答完迁移才 done
  for (const kw of ['【收尾】', '口诀或一句记住', '迁移小问',
    '等学生答完迁移小问', 'done=true']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `收尾缺：${kw}`);
  }
  // say 口语短句停顿提问、不照读板书/教材；板书只关键词/算式不抄 say；note 是推理理由
  for (const kw of ['口语短句', '用标点留停顿', '禁止照读板书', '禁止复述教材原句',
    '只写关键词、符号、算式', '不写完整句子，不整句抄 say', '每轮只写本步的1到3行',
    'note 的规矩', '一句话写清推理理由', '不许复述板书文字，也不许抄 say']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `say/板书/note 缺：${kw}`);
  }
  // 旧版照本宣科的要求必须消失
  assert.ok(!TUTOR_SYSTEM.includes('4到8行完整推导'));
  assert.ok(!TUTOR_SYSTEM.includes('逐个符号说明'));
  // JSON 格式兼容：字段齐全
  for (const field of ['"say"', '"boardCommands"', '"type"', '"text"', '"note"',
    '"x"', '"y"', '"size"', '"color"', '"regionId"', '"nodeRefs"', '"expectAnswer"', '"done"']) {
    assert.ok(TUTOR_SYSTEM.includes(field), `JSON 缺字段 ${field}`);
  }
});

test('IMAGE/INTERRUPT/DEEPDIVE 提示词：同理不照本宣科且组装进 system', () => {
  // 图片轮：识别原文只进字段，say 不复述题干，按首轮讲法
  for (const kw of ['recognizedQuestion', '只放进', 'say 不要复述整道题',
    '按首轮讲法', '问题引入', '贴近学生生活的例子或直观场景', '只抛一个可答小问题',
    '板书只写从题中提炼的关键词或算式', 'note 写推理理由']) {
    assert.ok(TUTOR_IMAGE_INSTRUCTION.includes(kw), `IMAGE 缺：${kw}`);
  }
  // 插话轮：先承接疑问、场景讲为什么、回主线、只留一个问题
  for (const kw of ['先承接他问的这一点', '不要一上来念定义、堆公式',
    '贴近学生生活的例子或直观场景', '和当前讲解步骤的关系', '引导回主线',
    '只留一个可答小问题', '板书只写解答这个疑问的1到2个关键词或算式', 'note 写推理理由']) {
    assert.ok(TUTOR_INTERRUPT_INSTRUCTION.includes(kw), `INTERRUPT 缺：${kw}`);
  }
  // 深挖轮：场景→为什么成立→定义→例子→误区→检查小问，定义不打头
  assert.ok(TUTOR_DEEPDIVE_INSTRUCTION.includes('不要一上来念定义'));
  const order = ['贴近学生生活的例子或直观场景引入', '为什么成立', '落到定义是什么',
    '一个具体例子', '常见误区', '只提一个检查理解的小问题'];
  const idx = order.map((kw) => TUTOR_DEEPDIVE_INSTRUCTION.indexOf(kw));
  assert.ok(idx.every((i) => i >= 0), JSON.stringify(idx));
  assert.deepEqual(idx, [...idx].sort((a, b) => a - b), '深挖顺序：场景在前、定义后落');
  for (const kw of ['逐行写关键词', '只写关键词或算式不写整句', 'note 写推理理由',
    'say 也不照读板书']) {
    assert.ok(TUTOR_DEEPDIVE_INSTRUCTION.includes(kw), `DEEPDIVE 缺：${kw}`);
  }
  // 组装：三种 mode 的 system 都以 TUTOR_SYSTEM 打头并带各自指令
  const img = buildTutorMessages({ image: PNG_1PX });
  assert.ok(img[0].content.startsWith(TUTOR_SYSTEM));
  assert.ok(img[0].content.includes(TUTOR_IMAGE_INSTRUCTION));
  const intr = buildTutorMessages({ mode: 'interrupt', question: '为什么？' });
  assert.ok(intr[0].content.includes(TUTOR_INTERRUPT_INSTRUCTION));
  const deep = buildTutorMessages({ mode: 'deepdive', question: 'h=½gt^2' });
  assert.ok(deep[0].content.includes(TUTOR_DEEPDIVE_INSTRUCTION));
});

// ---------- 看屏讲题（图片输入，mock 不耗额度） ----------
test('组装消息：无图走纯文本原路径，有图走多模态 image_url', () => {
  const text = buildTutorMessages({ question: '自由落体第2秒内落多少' });
  assert.equal(text[0].content, TUTOR_SYSTEM);
  assert.equal(typeof text[1].content, 'string');
  assert.match(text[1].content, /自由落体/);

  const img = buildTutorMessages({ image: PNG_1PX, grade: '高中', subject: '物理' });
  assert.match(img[0].content, /recognizedQuestion/);
  assert.equal(img[1].content[0].type, 'text');
  assert.match(img[1].content[0].text, /高中物理/);
  assert.deepEqual(img[1].content[1], { type: 'image_url', image_url: { url: PNG_1PX } });
});

test('组装消息：非法图片（外链/非图片/超大）抛400', () => {
  for (const bad of ['https://example.com/q.png', 'data:text/plain;base64,aGk=', 'data:image/png;base64,!!!', 123]) {
    assert.throws(() => buildTutorMessages({ image: bad }), (e) => e.statusCode === 400);
  }
  assert.throws(() => buildTutorMessages({ image: `data:image/png;base64,${'A'.repeat(10_000_001)}` }),
    (e) => e.statusCode === 400);
});

test('解析模型JSON：recognizedQuestion 透传、缺省为空串', () => {
  const p = parseTutorJson('{"recognizedQuestion":"2. 自由落体…","say":"想一想","boardCommands":[],"nodeRefs":[],"expectAnswer":true,"done":false}');
  assert.equal(p.recognizedQuestion, '2. 自由落体…');
  assert.equal(parseTutorJson('{"say":"好"}').recognizedQuestion, '');
});

test('中转服务：/tutor 图片轮走多模态上游并回 recognizedQuestion；非法图片400不调上游', async () => {
  let upstream = null; let calls = 0;
  const fetchImpl = async (url, init) => {
    calls += 1; upstream = JSON.parse(init.body);
    return {
      ok: true,
      json: async () => ({
        choices: [{ message: { content: '{"recognizedQuestion":"2. 一物体由静止开始做自由落体运动","say":"第2秒内是哪段时间？","boardCommands":[{"type":"text","text":"第2秒内","x":30,"y":18,"size":46,"color":"pink"}],"nodeRefs":[],"expectAnswer":true,"done":false}' } }],
        usage: { total_tokens: 200 },
      }),
    };
  };
  const srv = createRelayServer({ apiKey: 'test-only', fetchImpl });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const post = (body) => fetch(`http://127.0.0.1:${port}/tutor`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const res = await post({ image: PNG_1PX });
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.match(data.recognizedQuestion, /自由落体/);
  assert.equal(data.boardCommands[0].color, 'blue'); // 规范化仍生效
  assert.equal(upstream.messages[1].content[1].type, 'image_url');
  assert.equal(upstream.max_tokens, 900);

  const bad = await post({ image: 'https://example.com/q.png' });
  assert.equal(bad.status, 400);
  assert.equal(calls, 1); // 非法图片没调上游、不耗额度
  srv.close();
});

test('RemoteAdapter.tutorTurnImage：透传 image、回 recognizedQuestion、非法图片本地拦截', async () => {
  let sent = null;
  const remote = new RemoteAdapter({
    endpoint: 'https://relay.example.com',
    fetchImpl: async (url, init) => {
      sent = JSON.parse(init.body);
      return { ok: true, json: async () => ({ recognizedQuestion: '5. x²−5x+6=0', say: '先想因式分解', boardCommands: [], nodeRefs: [], expectAnswer: true, done: false }) };
    },
  });
  const out = await remote.tutorTurnImage(PNG_1PX, { grade: '初中', subject: '数学' });
  assert.equal(sent.image, PNG_1PX);
  assert.equal(sent.grade, '初中');
  assert.equal(out.recognizedQuestion, '5. x²−5x+6=0');
  await assert.rejects(() => remote.tutorTurnImage('https://example.com/q.png'), /data URI/);
});

// ---------- Speechify TTS（听澜，mock 不耗额度） ----------
test('/tts：mock Speechify 返回 mp3，音色 tinglan/模型 simba-3.5', async () => {
  let seen = null;
  const speechifyFetchImpl = async (url, opts) => {
    seen = { url, body: JSON.parse(opts.body), auth: opts.headers.Authorization };
    return { ok: true, json: async () => ({
      audio_data: Buffer.from('fake-mp3').toString('base64'),
      billable_characters_count: 9 }) };
  };
  const srv = createRelayServer({ apiKey: 'test-only',
    fetchImpl: async () => { throw new Error('不应调模型'); },
    speechifyApiKey: 'test-only', speechifyFetchImpl });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const res = await fetch(`http://127.0.0.1:${port}/tts`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: '咱们先看这道题。' }) });
  const buf = Buffer.from(await res.arrayBuffer());
  srv.close();
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /audio\/mpeg/);
  assert.equal(buf.toString(), 'fake-mp3');
  assert.equal(seen.url, 'https://api.speechify.ai/v1/audio/speech');
  assert.equal(seen.body.voice_id, 'tinglan');
  assert.equal(seen.body.model, 'simba-3.5');
  assert.equal(seen.body.language, 'zh-CN');
});

test('/tts：未配置密钥明示回退本地语音（503 fallback=local）', async () => {
  const srv = createRelayServer({ apiKey: 'test-only',
    fetchImpl: async () => { throw new Error('不应调上游'); },
    speechifyApiKey: '' });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const res = await fetch(`http://127.0.0.1:${port}/tts`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: '你好' }) });
  const data = await res.json();
  srv.close();
  assert.equal(res.status, 503);
  assert.equal(data.fallback, 'local');
  assert.match(data.message, /回退本地语音/);
});

test('整卷拍题 paper 模式：只拆分不讲解，questions 规范化', async () => {
  const { TUTOR_PAPER_INSTRUCTION } = await import('../server/relay.mjs');
  const msgs = buildTutorMessages({ mode: 'paper', image: PNG_1PX });
  assert.ok(msgs[0].content.includes(TUTOR_PAPER_INSTRUCTION));
  assert.ok(!msgs[0].content.includes(TUTOR_IMAGE_INSTRUCTION), '整卷不走单题识别指令');
  for (const kw of ['不讲解', '不给答案', 'questions', '看不清']) {
    assert.ok(TUTOR_PAPER_INSTRUCTION.includes(kw), `PAPER 缺：${kw}`);
  }
  const p = parseTutorJson(JSON.stringify({
    questions: [
      { no: '1', type: '选择', text: '1+1=? A.1 B.2', unclear: false },
      { no: '2', type: '填空', text: '【看不清】=3', unclear: true },
      { no: '3', text: '' },
    ],
    say: '拆好了，一共2题', boardCommands: [], done: true,
  }));
  assert.equal(p.questions.length, 2);
  assert.equal(p.questions[1].unclear, true);
  assert.equal(parseTutorJson('{"say":"好"}').questions.length, 0);
});

test('教学法：提示阶梯/支架渐撤/纠错闭环/间隔复测进提示词', () => {
  for (const kw of ['提示阶梯', '支架逐步撤掉', '自我解释', '纠错闭环', '间隔复测', '思考停顿']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `教学法缺：${kw}`);
  }
});
