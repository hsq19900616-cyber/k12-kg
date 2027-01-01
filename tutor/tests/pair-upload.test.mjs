// 通用扫码传题测试：配对码一次性/过期失效/图片只交付一次/越权拦截/上传页。
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRelayServer, makePairCode, normalizePairCode } from '../server/relay.mjs';

const IMG = 'data:image/jpeg;base64,' + Buffer.from('fake-jpeg-bytes').toString('base64');

async function start(opts = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-pair-'));
  const srv = createRelayServer({
    apiKey: 'test-key', dataFile: path.join(dir, 'data.json'),
    inviteCodes: ['TEST1-xiaoming','TEST1-alice01','TEST1-bob2026','TEST1-xiaohong'], initialQuota: 10, ...opts,
  });
  await new Promise((r) => srv.listen(0, r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const close = () => { srv.close(); srv.closeAllConnections?.(); fs.rmSync(dir, { recursive: true, force: true }); };
  return { base, close };
}
const post = (base, p, body, token) => fetch(`${base}${p}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  body: JSON.stringify(body ?? {}),
});
async function tokenOf(base, username) {
  const r = await post(base, '/auth/register',
    { username, inviteCode: 'TEST1-' + username, password: 'secret123', stage: '初中', grade: '初三' });
  assert.equal(r.status, 200);
  return (await r.json()).token;
}

test('配对码格式：10位无易混淆字符，归一化去分隔符', () => {
  for (let i = 0; i < 50; i++) assert.match(makePairCode(), /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{10}$/);
  assert.equal(normalizePairCode(' ab3d-ef7g '), 'AB3DEF7G');
});

test('扫码全流程：创建→等待→上传→电脑取图一次→码与图都失效', async () => {
  const { base, close } = await start();
  try {
    const token = await tokenOf(base, 'xiaoming');
    const created = await post(base, '/pair/create', {}, token);
    assert.equal(created.status, 200);
    const pair = await created.json();
    assert.match(pair.code, /^[A-Z0-9]{10}$/);
    assert.equal(pair.uploadPath, `/upload?code=${pair.code}`);
    assert.ok(pair.ttlSec > 0 && pair.expiresAt > Date.now());

    const waiting = await fetch(`${base}/pair/poll?pairId=${pair.pairId}`,
      { headers: { Authorization: `Bearer ${token}` } });
    assert.equal((await waiting.json()).status, 'waiting');

    // 错码拒绝
    const wrong = await post(base, '/pair/upload', { code: 'ZZZZZZZZZZ', image: IMG });
    assert.equal(wrong.status, 410);

    // 非法图片不消耗码
    const bad = await post(base, '/pair/upload', { code: pair.code, image: 'https://x/y.jpg' });
    assert.equal(bad.status, 400);

    const up = await post(base, '/pair/upload', {
      code: pair.code.toLowerCase(), image: IMG,
      meta: { origWidth: 320, origHeight: 240, width: 1600, height: 1200, enhanced: true, cropped: true, lowClear: true, blurVar: 12 },
    });
    assert.equal(up.status, 200);

    // 码一次性：再传失效
    const again = await post(base, '/pair/upload', { code: pair.code, image: IMG });
    assert.equal(again.status, 410);

    const got = await fetch(`${base}/pair/poll?pairId=${pair.pairId}`,
      { headers: { Authorization: `Bearer ${token}` } });
    const data = await got.json();
    assert.equal(data.status, 'received');
    assert.equal(data.image, IMG);
    assert.equal(data.meta.lowClear, true);
    assert.equal(data.meta.origWidth, 320);

    // 图片只交付一次
    const second = await fetch(`${base}/pair/poll?pairId=${pair.pairId}`,
      { headers: { Authorization: `Bearer ${token}` } });
    assert.equal((await second.json()).status, 'expired');
  } finally { close(); }
});

test('未登录不能创建配对；别人的配对不能轮询取图', async () => {
  const { base, close } = await start();
  try {
    assert.equal((await post(base, '/pair/create', {})).status, 401);
    const t1 = await tokenOf(base, 'alice01');
    const t2 = await tokenOf(base, 'bob2026');
    const pair = await (await post(base, '/pair/create', {}, t1)).json();
    const other = await fetch(`${base}/pair/poll?pairId=${pair.pairId}`,
      { headers: { Authorization: `Bearer ${t2}` } });
    assert.equal(other.status, 403);
    const anon = await fetch(`${base}/pair/poll?pairId=${pair.pairId}`);
    assert.equal(anon.status, 403);
  } finally { close(); }
});

test('配对码过期失效：上传410、轮询expired', async () => {
  const { base, close } = await start({ pairTtlMs: 60 });
  try {
    const token = await tokenOf(base, 'xiaohong');
    const pair = await (await post(base, '/pair/create', {}, token)).json();
    await new Promise((r) => setTimeout(r, 120));
    const up = await post(base, '/pair/upload', { code: pair.code, image: IMG });
    assert.equal(up.status, 410);
    const poll = await fetch(`${base}/pair/poll?pairId=${pair.pairId}`,
      { headers: { Authorization: `Bearer ${token}` } });
    assert.equal((await poll.json()).status, 'expired');
  } finally { close(); }
});

test('上传页：免登录打开，含拍照入口/小图增强/低清提示', async () => {
  const { base, close } = await start();
  try {
    const res = await fetch(`${base}/upload?code=ABCD2345EF`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/html/);
    const html = await res.text();
    for (const kw of ['拍照传题', '儿童手表', 'capture="environment"', '自动裁掉白边',
      '偏小/偏糊', '放大增强', '/pair/upload']) {
      assert.ok(html.includes(kw), `上传页缺少: ${kw}`);
    }
  } finally { close(); }
});
