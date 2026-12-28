// 服务器中转鉴权/额度/模式测试：mock 上游 fetch，不耗真实模型额度；
// 数据文件用临时目录，不污染 server/data.json。
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  createRelayServer, buildTutorMessages, hashPassword, verifyPassword,
  parseInviteCodes, TUTOR_SYSTEM,
} from '../server/relay.mjs';

const mockOk = (calls) => async (url, init) => {
  calls.push(JSON.parse(init.body));
  return {
    ok: true,
    json: async () => ({
      choices: [{ message: { content: '{"recognizedQuestion":"","say":"先想一想这一步","boardCommands":[{"type":"text","text":"关键一步","x":30,"y":18,"size":46,"color":"blue"}],"nodeRefs":[],"expectAnswer":true,"done":false}' } }],
      usage: { total_tokens: 123 },
    }),
  };
};

async function start(opts = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-relay-'));
  const dataFile = path.join(dir, 'data.json');
  const srv = createRelayServer({
    apiKey: 'test-only', inviteCodes: 'TEST1,TEST2', initialQuota: 3, dataFile, ...opts,
  });
  await new Promise((r) => srv.listen(0, r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const close = () => { srv.close(); srv.closeAllConnections?.(); fs.rmSync(dir, { recursive: true, force: true }); };
  return { srv, base, dataFile, dir, close };
}

const post = (base, p, body, token) => fetch(`${base}${p}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  body: JSON.stringify(body),
});
const register = (base, over = {}) => post(base, '/auth/register', {
  username: 'xiaoming', inviteCode: 'TEST1', password: 'secret123', stage: '初中', grade: '初三', ...over,
});

test('health 与 CORS 预检（体验版跨域）', async () => {
  const { base, close } = await start({ model: 'deepseek-flash', fetchImpl: mockOk([]) });
  try {
    const res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true, model: 'deepseek-flash' });
    assert.equal(res.headers.get('access-control-allow-origin'), '*');
    const pre = await fetch(`${base}/tutor`, { method: 'OPTIONS' });
    assert.equal(pre.status, 204);
    assert.match(pre.headers.get('access-control-allow-headers'), /Authorization/);
  } finally { close(); }
});

test('注册→/me→登录，持久化只存哈希不存明文，重启后 token 仍有效', async () => {
  const calls = [];
  const first = await start({ fetchImpl: mockOk(calls) });
  let token;
  try {
    const res = await register(first.base);
    assert.equal(res.status, 200);
    const data = await res.json();
    token = data.token;
    assert.ok(token.length >= 32);
    assert.deepEqual(data.user, { username: 'xiaoming', stage: '初中', grade: '初三' });
    assert.equal(data.quota, 3);

    const me = await (await fetch(`${first.base}/me`, { headers: { Authorization: `Bearer ${token}` } })).json();
    assert.deepEqual(me.user, data.user); assert.equal(me.quota, 3); assert.equal(me.used, 0);
    assert.equal(me.quotaInfo.quotaLeft, 3); assert.equal(me.usage.tutorRounds, 0);

    const login = await post(first.base, '/auth/login', { username: 'xiaoming', password: 'secret123' });
    assert.equal(login.status, 200);
    assert.equal((await login.json()).quota, 3);

    const raw = fs.readFileSync(first.dataFile, 'utf8');
    assert.ok(!raw.includes('secret123'), '数据文件不得含明文密码');
    assert.ok(!raw.includes(token), '数据文件不得含明文 token');
    assert.match(raw, /scrypt\$\d+\$\d+\$\d+\$/);
  } finally { first.srv.close(); first.srv.closeAllConnections?.(); }

  // 同一数据文件重启：旧 token 与账号都还在
  const srv = createRelayServer({
    apiKey: 'test-only', inviteCodes: 'TEST1', initialQuota: 3,
    dataFile: first.dataFile, fetchImpl: mockOk(calls),
  });
  await new Promise((r) => srv.listen(0, r));
  try {
    const me = await fetch(`http://127.0.0.1:${srv.address().port}/me`,
      { headers: { Authorization: `Bearer ${token}` } });
    assert.equal(me.status, 200);
    assert.equal((await me.json()).user.username, 'xiaoming');
  } finally {
    srv.close(); srv.closeAllConnections?.();
    fs.rmSync(first.dir, { recursive: true, force: true });
  }
});

test('错邀请码403、查重409、错密码401、短密码400、无/假 token 401', async () => {
  const { base, close } = await start({ fetchImpl: mockOk([]) });
  try {
    assert.equal((await register(base, { inviteCode: 'WRONG' })).status, 403);
    assert.equal((await register(base, { password: '123' })).status, 400);
    assert.equal((await register(base)).status, 200);
    assert.equal((await register(base)).status, 409); // 用户名查重
    assert.equal((await post(base, '/auth/login', { username: 'xiaoming', password: 'wrong-pass' })).status, 401);
    assert.equal((await post(base, '/auth/login', { username: 'nobody', password: 'secret123' })).status, 401);
    assert.equal((await fetch(`${base}/me`)).status, 401);
    assert.equal((await post(base, '/tutor', { question: '1+1' })).status, 401);
    assert.equal((await post(base, '/tutor', { question: '1+1' }, 'fake-token')).status, 401);
  } finally { close(); }
});

test('额度逐轮扣减、耗尽402不调上游；上游失败与非法图片不扣', async () => {
  const calls = [];
  const { base, close } = await start({ initialQuota: 2, fetchImpl: mockOk(calls) });
  try {
    const { token } = await (await register(base)).json();
    const t1 = await (await post(base, '/tutor', { question: '解方程 x+1=2' }, token)).json();
    assert.equal(t1.quotaLeft, 1);
    assert.equal(t1.say, '先想一想这一步');
    assert.equal(t1.usage.total_tokens, 123);
    assert.equal(typeof t1.latencyMs, 'number');
    const bad = await post(base, '/tutor', { image: 'https://example.com/q.png' }, token);
    assert.equal(bad.status, 400);
    const t2 = await (await post(base, '/tutor', { question: '继续' }, token)).json();
    assert.equal(t2.quotaLeft, 0); // 非法图片那轮没扣
    const t3 = await post(base, '/tutor', { question: '再来' }, token);
    assert.equal(t3.status, 402);
    assert.equal(calls.length, 2); // 402 没调上游
    const me = await (await fetch(`${base}/me`, { headers: { Authorization: `Bearer ${token}` } })).json();
    assert.deepEqual({ quota: me.quota, used: me.used }, { quota: 0, used: 2 });
  } finally { close(); }

  const fail = await start({
    initialQuota: 5,
    fetchImpl: async () => ({ ok: false, status: 500, json: async () => ({}) }),
  });
  try {
    const { token } = await (await register(fail.base)).json();
    assert.equal((await post(fail.base, '/tutor', { question: '题' }, token)).status, 502);
    const me = await (await fetch(`${fail.base}/me`, { headers: { Authorization: `Bearer ${token}` } })).json();
    assert.deepEqual({ quota: me.quota, used: me.used }, { quota: 5, used: 0 }); // 上游失败不扣
  } finally { fail.close(); }
});

test('并发讲题不透支额度（剩1轮时两请求只有一个成功）', async () => {
  const slow = async () => {
    await new Promise((r) => setTimeout(r, 60));
    return mockOk([])('u', { body: '{}' });
  };
  const { base, close } = await start({ initialQuota: 1, fetchImpl: slow });
  try {
    const { token } = await (await register(base)).json();
    const [a, b] = await Promise.all([
      post(base, '/tutor', { question: '题1' }, token),
      post(base, '/tutor', { question: '题2' }, token),
    ]);
    assert.deepEqual([a.status, b.status].sort(), [200, 402]);
  } finally { close(); }
});

test('mode 提示词组装：interrupt 解答后引导回主线，deepdive 定义/为什么/例子/误区', async () => {
  const interrupt = buildTutorMessages({
    mode: 'interrupt', question: '为什么要先算前1秒？',
    context: '正在讲第2秒内下落高度，已写板书 h=½gt^2', grade: '高一', subject: '物理',
  });
  assert.match(interrupt[0].content, /插话/);
  assert.match(interrupt[0].content, /引导回主线/);
  assert.match(interrupt[1].content, /当前讲解步骤：正在讲第2秒内/);
  assert.match(interrupt[1].content, /学生插话提问：为什么要先算前1秒/);

  const deep = buildTutorMessages({ mode: 'deepdive', context: 'h=½gt^2', question: '这个公式' });
  for (const kw of ['定义', '为什么成立', '例子', '误区', '逐行']) {
    assert.match(deep[0].content, new RegExp(kw));
  }
  assert.match(deep[1].content, /深挖对象：h=½gt\^2/);

  assert.equal(buildTutorMessages({ question: '题' })[0].content, TUTOR_SYSTEM); // 默认模式不变
  assert.throws(() => buildTutorMessages({ mode: 'chat' }), (e) => e.statusCode === 400);

  // 经 HTTP 时 deepdive 提示词与 max_tokens 真正发到上游
  const calls = [];
  const { base, close } = await start({ fetchImpl: mockOk(calls) });
  try {
    const { token } = await (await register(base)).json();
    const res = await post(base, '/tutor', { mode: 'deepdive', context: '勾股定理 a²+b²=c²' }, token);
    assert.equal(res.status, 200);
    assert.match(calls[0].messages[0].content, /常见误区/);
    assert.equal(calls[0].max_tokens, 1100);
    const badMode = await post(base, '/tutor', { mode: 'chat' }, token);
    assert.equal(badMode.status, 400);
    assert.equal(calls.length, 1); // 非法 mode 不调上游、不扣额度
  } finally { close(); }
});

test('限流：auth 超限返回 429', async () => {
  const { base, close } = await start({
    fetchImpl: mockOk([]), rateLimits: { windowMs: 60_000, auth: 2, tutor: 100 },
  });
  try {
    await post(base, '/auth/login', { username: 'a1', password: 'secret123' });
    await post(base, '/auth/login', { username: 'a1', password: 'secret123' });
    const third = await post(base, '/auth/login', { username: 'a1', password: 'secret123' });
    assert.equal(third.status, 429);
    assert.ok(third.headers.get('retry-after'));
  } finally { close(); }
});

test('密码 scrypt 加盐哈希与邀请码解析', () => {
  const h1 = hashPassword('secret123');
  const h2 = hashPassword('secret123');
  assert.match(h1, /^scrypt\$/);
  assert.ok(!h1.includes('secret123'));
  assert.notEqual(h1, h2); // 盐不同
  assert.ok(verifyPassword('secret123', h1));
  assert.ok(!verifyPassword('secret124', h1));
  assert.deepEqual(parseInviteCodes('A, B,,C '), ['A', 'B', 'C']);
  assert.deepEqual(parseInviteCodes(['X', ' Y ']), ['X', 'Y']);
  assert.deepEqual(parseInviteCodes(''), []); // 显式设空 = 关闭注册，不回落演示码
  assert.deepEqual(parseInviteCodes(undefined), ['AI2026']); // 仅本地演示默认
});
