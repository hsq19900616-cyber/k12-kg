import { test } from 'node:test';
import assert from 'node:assert';
import { normalizeBoardCommands, parseTutorJson, createRelayServer, buildTutorMessages, TUTOR_SYSTEM } from '../server/relay.mjs';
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
