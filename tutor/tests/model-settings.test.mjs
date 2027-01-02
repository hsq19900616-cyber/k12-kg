// 用户自选模型 + 扫码/直接填自己的 API：加密存、不回显、指定一家、
// 用自己的 API 不扣额度。全部 mock 上游，不用真实密钥。
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRelayServer, userKeyCipher, validateUserKeyInput } from '../server/relay.mjs';

const okRes = (content) => ({
  ok: true, status: 200,
  json: async () => ({ choices: [{ message: { content } }] }),
  text: async () => '', headers: { get: () => null },
});
const TUTOR_JSON = '{"say":"讲清了。","boardCommands":[{"type":"text","text":"1+1=2","note":"一加一等于二。","x":30,"y":18,"size":36,"color":"blue"}],"nodeRefs":[],"unclear":false,"expectAnswer":false,"done":true}';
const OWN_KEY = 'sk-own-secret-key-1234567890';

async function start(opts = {}) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, auth: init.headers.Authorization, body: JSON.parse(init.body) });
    return okRes(TUTOR_JSON);
  };
  const srv = createRelayServer({
    providerKeys: { deepseek: 'server-deepseek-key' }, fetchImpl,
    inviteCodes: ['TEST-alice:1:30','TEST-alice2:1:30','TEST-bob2:1:30','TEST-carol:1:30'], requireAuth: true,
    userKeySecret: 'test-master-secret-at-least-32-chars-long',
    ...opts,
  });
  await new Promise((r) => srv.listen(0, r));
  return { srv, calls, base: `http://127.0.0.1:${srv.address().port}` };
}
async function register(base, username) {
  const r = await fetch(`${base}/auth/register`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, inviteCode: 'TEST-' + username, password: 'secret1' }),
  });
  return r.json();
}
const auth = (token) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${token}` });

test('加密往返且串号解不开；校验拒绝空格密钥和非官方地址', () => {
  const c = userKeyCipher('master-secret');
  const rec = c.encrypt('alice', 'groq', OWN_KEY);
  assert.ok(!JSON.stringify(rec).includes(OWN_KEY));
  assert.equal(c.decrypt('alice', 'groq', rec), OWN_KEY);
  assert.equal(c.decrypt('bob', 'groq', rec), '');
  assert.equal(c.decrypt('alice', 'gemini', rec), '');
  assert.throws(() => validateUserKeyInput({ providerId: 'groq', apiKey: 'has space key' }), /格式不对/);
  assert.throws(() => validateUserKeyInput({ providerId: 'groq', apiKey: OWN_KEY, url: 'https://evil.example/x' }), /不用填地址/);
  assert.throws(() => validateUserKeyInput({ providerId: 'cloudflare', apiKey: OWN_KEY, url: 'https://evil.example/x' }), /地址不对/);
  assert.equal(validateUserKeyInput({
    providerId: 'cloudflare', apiKey: OWN_KEY,
    url: 'https://api.cloudflare.com/client/v4/accounts/abc123/ai/v1/chat/completions',
  }).providerId, 'cloudflare');
});

test('选指定模型+填自己的API：不回显、只用那家、不扣额度、额度0也能用', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'model-settings-'));
  const dataFile = path.join(dir, 'data.json');
  const { srv, calls, base } = await start({ dataFile });
  try {
    const reg = await register(base, 'alice');
    let r = await fetch(`${base}/models`, { headers: auth(reg.token) });
    let data = await r.json();
    assert.equal(data.providers.length, 17);
    assert.equal(data.pref.mode, 'auto');
    assert.ok(!JSON.stringify(data).includes('server-deepseek-key'), '不回显服务器密钥');

    r = await fetch(`${base}/models/key`, {
      method: 'POST', headers: auth(reg.token),
      body: JSON.stringify({ providerId: 'groq', apiKey: OWN_KEY, model: 'my-groq-model' }),
    });
    data = await r.json();
    assert.equal(r.status, 200);
    assert.equal(data.providers.find((p) => p.id === 'groq').ownKeyConfigured, true);
    assert.ok(!JSON.stringify(data).includes(OWN_KEY), '填完不回显');
    assert.ok(!fs.readFileSync(dataFile, 'utf8').includes(OWN_KEY), '落盘是密文');

    r = await fetch(`${base}/models/pref`, {
      method: 'POST', headers: auth(reg.token),
      body: JSON.stringify({ mode: 'provider', providerId: 'groq' }),
    });
    assert.equal((await r.json()).pref.providerId, 'groq');

    // 额度只有1轮：用自己的 API 讲两次都不扣
    for (let i = 0; i < 2; i++) {
      r = await fetch(`${base}/tutor`, {
        method: 'POST', headers: auth(reg.token),
        body: JSON.stringify({ question: '1+1等于几' }),
      });
      data = await r.json();
      assert.equal(r.status, 200);
      assert.equal(data.provider, 'groq', '只用选的那家');
      assert.equal(data.modelUsed, 'my-groq-model');
      assert.equal(data.ownKey, true);
      assert.equal(data.quotaLeft, 1, '自己的 API 不扣额度');
    }
    assert.equal(calls.length, 2);
    assert.ok(calls.every((c) => c.auth === `Bearer ${OWN_KEY}`));
    assert.ok(!JSON.stringify(data).includes(OWN_KEY));

    // 删掉自己的 API 后，指定 groq 无密钥可用 -> 明说去填，不偷偷切服务器
    r = await fetch(`${base}/models/key/delete`, {
      method: 'POST', headers: auth(reg.token),
      body: JSON.stringify({ providerId: 'groq' }),
    });
    assert.equal((await r.json()).providers.find((p) => p.id === 'groq').ownKeyConfigured, false);
    r = await fetch(`${base}/tutor`, {
      method: 'POST', headers: auth(reg.token),
      body: JSON.stringify({ question: '1+1等于几' }),
    });
    assert.equal(r.status, 400);
    assert.match((await r.json()).error, /还没填 API/);
  } finally { srv.close(); srv.closeAllConnections?.(); }
});

test('扫码填API：一次性码、手机页不回显、电脑轮询 done、账号隔离', async () => {
  const { srv, base } = await start();
  try {
    const alice = await register(base, 'alice2');
    const bob = await register(base, 'bob2');
    let r = await fetch(`${base}/models/key-pair/create`, {
      method: 'POST', headers: auth(alice.token), body: '{}',
    });
    const pair = await r.json();
    assert.ok(pair.fillPath.startsWith('/fill-key?code='));

    const page = await (await fetch(base + pair.fillPath)).text();
    assert.match(page, /填 API/);
    assert.match(page, /type="password"/);
    assert.ok(!page.includes(OWN_KEY));

    // 别人轮询不了
    r = await fetch(`${base}/models/key-pair/poll?pairId=${pair.pairId}`, { headers: auth(bob.token) });
    assert.equal(r.status, 403);

    r = await fetch(`${base}/models/key-pair/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: pair.code, providerId: 'gemini', apiKey: OWN_KEY }),
    });
    assert.equal(r.status, 200);
    assert.ok(!(await r.text()).includes(OWN_KEY));

    // 码一次性
    r = await fetch(`${base}/models/key-pair/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: pair.code, providerId: 'gemini', apiKey: OWN_KEY }),
    });
    assert.equal(r.status, 410);

    r = await fetch(`${base}/models/key-pair/poll?pairId=${pair.pairId}`, { headers: auth(alice.token) });
    assert.deepEqual(await r.json(), { status: 'done', providerId: 'gemini' });

    const mine = await (await fetch(`${base}/models`, { headers: auth(alice.token) })).json();
    const his = await (await fetch(`${base}/models`, { headers: auth(bob.token) })).json();
    assert.equal(mine.providers.find((p) => p.id === 'gemini').ownKeyConfigured, true);
    assert.equal(his.providers.find((p) => p.id === 'gemini').ownKeyConfigured, false);
  } finally { srv.close(); srv.closeAllConnections?.(); }
});

test('SQLite 后端也能存模型设置', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'model-sqlite-'));
  const dataFile = path.join(dir, 'data.db');
  const first = await start({ dataFile });
  const reg = await register(first.base, 'carol');
  await fetch(`${first.base}/models/key`, {
    method: 'POST', headers: auth(reg.token),
    body: JSON.stringify({ providerId: 'glm', apiKey: OWN_KEY }),
  });
  await fetch(`${first.base}/models/pref`, {
    method: 'POST', headers: auth(reg.token),
    body: JSON.stringify({ mode: 'provider', providerId: 'glm' }),
  });
  first.srv.close(); first.srv.closeAllConnections?.();
  await new Promise((r) => setTimeout(r, 100));
  assert.ok(!fs.readFileSync(dataFile).includes(Buffer.from(OWN_KEY)), 'SQLite 里也是密文');

  const second = await start({ dataFile });
  try {
    const login = await (await fetch(`${second.base}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'carol', password: 'secret1' }),
    })).json();
    const data = await (await fetch(`${second.base}/models`, { headers: auth(login.token) })).json();
    assert.equal(data.pref.providerId, 'glm');
    assert.equal(data.providers.find((p) => p.id === 'glm').ownKeyConfigured, true);
  } finally { second.srv.close(); second.srv.closeAllConnections?.(); }
});
