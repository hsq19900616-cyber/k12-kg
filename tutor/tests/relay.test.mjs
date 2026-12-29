import { test } from 'node:test';
import assert from 'node:assert';
import {
  normalizeBoardCommands, parseTutorJson, createRelayServer, buildTutorMessages,
  MAX_BOARD_COMMANDS, MAX_BOARD_TEXT_CHARS, MAX_BOARD_NOTE_CHARS,
  TUTOR_SYSTEM, TUTOR_IMAGE_INSTRUCTION, TUTOR_INTERRUPT_INSTRUCTION, TUTOR_DEEPDIVE_INSTRUCTION,
  TUTOR_PAPER_INSTRUCTION,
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

test('板书上限放宽：双方法全步骤 24 行、text 40 字、note 300 字', () => {
  assert.equal(MAX_BOARD_COMMANDS, 24);
  assert.equal(MAX_BOARD_TEXT_CHARS, 40);
  assert.equal(MAX_BOARD_NOTE_CHARS, 300);
  const cmds = Array.from({ length: 30 }, (_, i) => ({
    type: 'formula', text: `第${i + 1}步:${'x'.repeat(50)}`,
    note: '讲'.repeat(400), x: 30, y: 18 + i * 50, size: 36, color: 'blue',
  }));
  const out = normalizeBoardCommands(cmds);
  assert.equal(out.length, 24, '超过 24 行才截断，旧 6 行上限已放宽');
  assert.equal(out[23].text.length, 40);
  assert.equal(out[0].note.length, 300);
  // 24 行以内的双方法全步骤不丢行：方法一 10 步 + 方法二 10 步 + 点题/标题/对比/答案
  const full = normalizeBoardCommands(cmds.slice(0, 24));
  assert.equal(full.length, 24);
});

test('解析模型JSON（含代码块包裹）', () => {
  const p = parseTutorJson('```json\n{"say":"想一想","boardCommands":[],"nodeRefs":[],"expectAnswer":true,"done":false}\n```');
  assert.equal(p.say, '想一想');
  assert.equal(p.expectAnswer, true);
});

test('中转服务：模拟上游跑通 /tutor，say 以 note 串联为准、max_tokens 放宽', async () => {
  let upstream = null;
  const fetchImpl = async (url, init) => {
    upstream = JSON.parse(init.body);
    return {
      ok: true,
      json: async () => ({
        // 模型 say 里混了界面话，解析层应以全部 note 串联覆盖，只读讲解
        choices: [{ message: { content: '{"say":"点下方按钮看板书。第2秒内是1到2秒。","boardCommands":[{"type":"text","text":"第2秒内=1~2s","note":"第2秒内指的是从1秒到2秒这一段。","x":30,"y":18,"size":36,"color":"blue"}],"nodeRefs":[],"unclear":false,"expectAnswer":false,"done":true}' } }],
        usage: { total_tokens: 100 },
      }),
    };
  };
  const srv = createRelayServer({ apiKey: 'test-only', fetchImpl });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const res = await fetch(`http://127.0.0.1:${port}/tutor`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: '自由落体第2秒内落多少' }),
  });
  const data = await res.json();
  srv.close();
  assert.equal(data.say, '第2秒内指的是从1秒到2秒这一段。');
  assert.equal(data.boardCommands[0].text, '第2秒内=1~2s');
  assert.equal(data.unclear, false);
  assert.equal(upstream.max_tokens, 4000, '双方法全步骤输出额度已提高');
});


// ---------- 讲题思路：点题直接双方法完整讲（提示词结构断言） ----------
test('TUTOR_SYSTEM：2种真不同方法、每种一步不跳、board/note/say 同步', () => {
  // 点题直接讲透：不卖关子、不只提问等答
  for (const kw of ['直接完整讲清', '不卖关子', '不只抛问题等学生答',
    '【双方法完整讲】', '必须讲2种真不同的方法和思路', '两种都完整讲到最终答案']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `双方法缺：${kw}`);
  }
  // 真不同：原理/入手点/路径不同，换顺序/符号/变形/数字不算第二种
  for (const kw of ['原理、入手点或解题路径不同', '方程法与算术逆推法',
    '只换计算顺序、换字母符号、同一公式换个变形、换一组数字，都不算第二种',
    '逆向验算', '不凑数编造', '两种方法算出的答案必须一致']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `真不同缺：${kw}`);
  }
  // 顺序：点题→方法一全部步骤→方法二全部步骤→对比→最终答案
  const order = ['先1行点题', '方法一标题行加它的全部步骤',
    '方法二标题行加它的全部步骤', '最后1行对比', '1行最终答案'];
  const idx = order.map((kw) => TUTOR_SYSTEM.indexOf(kw));
  assert.ok(idx.every((i) => i >= 0), JSON.stringify(idx));
  assert.deepEqual(idx, [...idx].sort((a, b) => a - b), '双方法顺序');
  // 每种一步不跳：每步为什么+算式+中间结果，不合并、不跳推导
  for (const kw of ['【每种一步不跳】', '每一步单独一行',
    '每步都要有为什么', '列式、代入、移项、化简、约分、单位换算各占一步',
    '中间结果', '不得把两步以上运算合并成一行', '不得只写公式就跳到结果',
    '不得省略中间结果', '总数不超过24行', '也不许跳步或砍掉第二种方法']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `一步不跳缺：${kw}`);
  }
  // boardCommands 每步一行：text=算式/关键词≤40字，note=语音讲解句
  for (const kw of ['【boardCommands 板书】每步一行',
    'text 只写这一步的算式、关键词、方法名或结论，不超过40字',
    'note 每行必填，是要朗读出来的完整讲解句',
    '为什么走这一步', '把 text 里的算式用中文读出来',
    '^2 读“的平方”', '½ 读“二分之一”', '这步的中间结果或结论']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `板书/note 缺：${kw}`);
  }
  // say=全部 note 原样串联，只读讲解不读界面，讲完 done
  for (const kw of ['say 必须等于全部 boardCommands 的 note 按顺序原样串联',
    '一字不多、一字不少', 'say 只读讲解本身', '禁止读界面和元信息',
    '不许提按钮、页面、下方、点选、板书',
    'say 不复述整道题干和全部选项', 'expectAnswer=false、done=true']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `say 缺：${kw}`);
  }
  // 看不清就停、不猜
  for (const kw of ['【看不清就停】', '不猜、不补全、不按猜测讲解',
    'unclear=true', 'boardCommands=[]', '请学生重拍或补清']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `看不清缺：${kw}`);
  }
  // 旧一问一答讲法必须消失
  for (const gone of ['只抛一个学生能答的小问题', '只往前推导一步',
    '每轮只写本步的1到3行', '不提前写后面步骤和最终答案', '提示阶梯']) {
    assert.ok(!TUTOR_SYSTEM.includes(gone), `旧讲法未清除：${gone}`);
  }
  // JSON 格式兼容并新增 unclear
  for (const field of ['"say"', '"boardCommands"', '"type"', '"text"', '"note"',
    '"x"', '"y"', '"size"', '"color"', '"regionId"', '"nodeRefs"',
    '"unclear"', '"expectAnswer"', '"done"']) {
    assert.ok(TUTOR_SYSTEM.includes(field), `JSON 缺字段 ${field}`);
  }
});

test('IMAGE/INTERRUPT/DEEPDIVE 提示词：识题不清停讲，其余与双方法/say 同步', () => {
  // 图片轮：识别原文只进字段；看不清标【看不清】unclear 不猜停讲；
  // 看得清按双方法完整讲，say=note 串联不复述题干
  for (const kw of ['recognizedQuestion', '只放进', '看不清就停',
    '原位置标【看不清】', 'unclear 设为 true', '不猜、不补全看不清的字',
    '停下不讲', 'boardCommands 设为 []', '请学生重拍或补清',
    '绝不按猜测的数字或条件讲解', '看得清才讲', '按双方法完整讲',
    '2种真不同的方法和思路', '每种一步不跳',
    'say 等于全部 note 按顺序原样串联', '只读讲解、不读界面、不复述整道题和选项']) {
    assert.ok(TUTOR_IMAGE_INSTRUCTION.includes(kw), `IMAGE 缺：${kw}`);
  }
  assert.ok(!TUTOR_IMAGE_INSTRUCTION.includes('只抛一个可答小问题'));
  // 插话轮：本模式优先不重讲双方法，先承接疑问、回主线、板书/say 同步
  for (const kw of ['本模式优先于双方法完整讲', '不要把原题两种方法重讲一遍',
    '先承接他问的这一点', '不要一上来念定义、堆公式',
    '贴近学生生活的例子或直观场景', '和当前讲解步骤的关系', '引导回主线',
    'boardCommands 每步一行', 'note 是该步语音讲解句',
    'say 必须等于全部 note 按顺序原样串联', '只读讲解本身，不读界面']) {
    assert.ok(TUTOR_INTERRUPT_INSTRUCTION.includes(kw), `INTERRUPT 缺：${kw}`);
  }
  // 深挖轮：场景→为什么成立→定义→例子一步不跳→误区→检查小问
  assert.ok(TUTOR_DEEPDIVE_INSTRUCTION.includes('不要一上来念定义'));
  const order = ['贴近学生生活的例子或直观场景引入', '为什么成立', '落到定义是什么',
    '一个具体例子一步不跳', '常见误区', '只提一个检查理解的小问题'];
  const idx = order.map((kw) => TUTOR_DEEPDIVE_INSTRUCTION.indexOf(kw));
  assert.ok(idx.every((i) => i >= 0), JSON.stringify(idx));
  assert.deepEqual(idx, [...idx].sort((a, b) => a - b), '深挖顺序：场景在前、定义后落');
  for (const kw of ['本模式优先于双方法完整讲', 'boardCommands 每步一行、总数不超过24行',
    'note 是该步语音讲解句', 'say 必须等于全部 note 按顺序原样串联',
    '只读讲解本身，不读界面']) {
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
  assert.equal(parseTutorJson('{"say":"好"}').unclear, false);
});

test('解析模型JSON：say=全部 note 串联；看不清 unclear 停讲不猜', () => {
  const notes = ['先看已知，要求的是总价。', '方法一用乘法，因为每件价钱相同。',
    '三乘五等于十五，所以总价十五元。'];
  const p = parseTutorJson(JSON.stringify({
    say: '点按钮看下方。' + notes.join('') + '讲完了点下一题。',
    boardCommands: notes.map((note, i) => ({
      type: 'text', text: `第${i + 1}步`, note, x: 30, y: 18 + i * 50, size: 36, color: 'blue',
    })),
    nodeRefs: [], unclear: false, expectAnswer: false, done: true,
  }));
  assert.equal(p.say, notes.join(''), 'say 只剩讲解串联，界面话被剔掉');
  assert.equal(p.boardCommands.length, 3);

  // 模型标 unclear 却仍给了猜测板书：解析层清空板书、等补清
  const u = parseTutorJson(JSON.stringify({
    recognizedQuestion: '3. 【看不清】×5=？', say: '图里有个数字看不清，请重拍补清。',
    boardCommands: [{ type: 'text', text: '4×5=20', note: '猜是四。', x: 30, y: 18, size: 36, color: 'blue' }],
    nodeRefs: [], unclear: true, expectAnswer: false, done: true,
  }));
  assert.equal(u.unclear, true);
  assert.deepEqual(u.boardCommands, []);
  assert.equal(u.expectAnswer, true);
  assert.equal(u.done, false);
  // 模型漏标 unclear、但识别原文含【看不清】：同样停讲
  const u2 = parseTutorJson('{"recognizedQuestion":"【看不清】=3","say":"请补清。","boardCommands":[{"type":"text","text":"x=3","note":"讲。"}],"done":true}');
  assert.equal(u2.unclear, true);
  assert.deepEqual(u2.boardCommands, []);
  assert.equal(u2.done, false);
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
  assert.equal(upstream.max_tokens, 4500, '图片轮双方法+识别原文输出额度已提高');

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

test('整卷拍题 paper 模式：每题完整拆分、看不清标 unclear 不猜', async () => {
  const msgs = buildTutorMessages({ mode: 'paper', image: PNG_1PX });
  assert.ok(msgs[0].content.includes(TUTOR_PAPER_INSTRUCTION));
  assert.ok(!msgs[0].content.includes(TUTOR_IMAGE_INSTRUCTION), '整卷不走单题识别指令');
  // 本轮只拆分；选中一题后再双方法完整讲
  for (const kw of ['只做识别拆分，不讲解、不给答案、不写板书',
    '再用2种方法完整讲那一题', '整卷每题完整', '一题一条，不漏题、不合并',
    '大题共同条件写进该大题下每道小题的 text 开头',
    '完整题干、全部选项和全部小问', '数字、单位、符号逐字照抄',
    '不省略、不截断、不用省略号代替',
    '看不清不猜', '原位置用【看不清】标出', 'unclear 设为 true',
    '不补全看不清的字', '其余看得清的题照常完整拆分',
    '共拆出几题、其中几题看不清']) {
    assert.ok(TUTOR_PAPER_INSTRUCTION.includes(kw), `PAPER 缺：${kw}`);
  }
  const longText = `共同条件：${'材'.repeat(2000)}（1）求甲（2）求乙 A.1 B.2 C.3 D.4`;
  const p = parseTutorJson(JSON.stringify({
    questions: [
      { no: '1', type: '选择', text: '1+1=? A.1 B.2', unclear: false },
      { no: '2', type: '填空', text: '【看不清】=3', unclear: false },
      { no: '三、1', type: '解答', text: longText, unclear: false },
      { no: '4', text: '' },
    ],
    say: '拆好了，一共3题，其中1题看不清', boardCommands: [], done: true,
  }));
  assert.equal(p.questions.length, 3);
  assert.equal(p.questions[1].unclear, true, '含【看不清】自动标 unclear');
  assert.equal(p.questions[2].text, longText, '长题原文完整保留不截断');
  assert.equal(parseTutorJson('{"say":"好"}').questions.length, 0);
});

test('讲法：大白话讲为什么、术语后给名称，不照本宣科', () => {
  for (const kw of ['为什么要用大白话讲清', '新术语先说意思再给名称',
    '定义和公式用到哪一步就在哪一步说清', '不一上来念定义、列公式清单',
    '禁止照读教材原句', '指出他对在哪一步或错在哪一步']) {
    assert.ok(TUTOR_SYSTEM.includes(kw), `讲法缺：${kw}`);
  }
});
