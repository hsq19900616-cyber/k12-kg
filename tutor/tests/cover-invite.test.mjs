// 深色金边封面 + 改名 AI私教 + 免费一人一码邀请码
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRelayServer, generateInviteCode } from '../server/relay.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cover = fs.readFileSync(path.join(ROOT, 'scripts/cover-module.html'), 'utf8');
const payment = fs.readFileSync(path.join(ROOT, 'scripts/payment-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const serverHtml = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = cover.match(/\/\*COVER_PURE_START\*\/([\s\S]*?)\/\*COVER_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{coverTitleForXp,coverWeakList,coverRecentList};')();

test('封面结构：全科开讲/横幅拍题语音/6功能卡/最近薄弱/免费一人一码', () => {
  for (const s of ['全科开讲', '拍一道题', '拍题开讲', '语音说题', '拍作业题',
    '错题复习', '口算训练', '背诵默写', '英语听写', '作文思路',
    '最近学了', '薄弱点', '还没有记录', '暂无', '免费使用', '一人一码',
    'cvShoot', 'cvVoice', 'data-cvgo', '__checkAPI', 'habit-review',
    'english-read', 'composition', 'AI私教']) {
    assert.ok(cover.includes(s), '封面缺少 ' + s);
  }
  assert.ok(!cover.includes('试卷'), '讲题页封面不应有试卷入口');
  assert.ok(!/版本号|正式版徽章/.test(cover), '不应有版本号/徽章');
  assert.ok(!cover.includes('U盘'), '封面不应出现 U盘');
});

test('真实数据纯逻辑：称号按经验、薄弱点按掌握度、无记录不编', () => {
  assert.equal(api.coverTitleForXp(0), '新学员');
  assert.equal(api.coverTitleForXp(200), '勤学少年');
  assert.equal(api.coverTitleForXp(5000), '全科高手');
  assert.deepEqual(api.coverRecentList([]), []);
  assert.deepEqual(api.coverWeakList({}), []);
  const weak = api.coverWeakList({
    '有理数': { seen: 10, ok: 4 }, '方程': { seen: 10, ok: 9 },
    '生词': { seen: 1, ok: 0 },
  });
  assert.equal(weak.length, 1);
  assert.equal(weak[0].point, '有理数');
});

test('免费无收费：正式版/服务器/桌面无套餐价格收款、无 U盘、典型数据拆分', () => {
  for (const [name, html] of [['正式版', exp], ['服务器', serverHtml], ['桌面', desktop]]) {
    assert.ok(html.includes('全科开讲'), name + ' 缺封面');
    assert.ok(html.includes('免费使用'), name + ' 缺免费说明');
    assert.ok(!html.includes('U盘'), name + ' 仍有 U盘 字样');
    for (const bad of ['续费套餐', '价格待老师确认', '微信收款码', '选这个套餐']) {
      assert.ok(!html.includes(bad), name + ' 不应出现 ' + bad);
    }
  }
  assert.ok(payment.includes('免费使用 · 我的额度'));
  assert.ok(serverHtml.includes('/app-typical-data.js'), '服务器页应拆典型数据');
  assert.ok(desktop.includes('app-typical-data.js'), '桌面版应拆典型数据');
  assert.ok(fs.existsSync(path.join(ROOT, 'server/app-typical-data.js')));
  assert.ok(fs.existsSync(path.join(ROOT, 'usb_layout/app-typical-data.js')));
  assert.ok(exp.includes('<title>AI私教</title>'), '标题应为 AI私教');
});

test('邀请码格式：AI-XXXX-XXXX-XXXX 无易混字符', () => {
  for (let i = 0; i < 50; i++) {
    assert.match(generateInviteCode(),
      /^AI-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/);
  }
});

async function start(opts = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-invite-'));
  const server = createRelayServer({
    dataFile: path.join(dir, 'data.db'), adminToken: 'adm-test',
    fetchImpl: async () => ({ ok: true, json: async () => ({ choices: [{ message: { content: '{"say":"想想","boardCommands":[],"nodeRefs":[],"expectAnswer":true,"done":false}' } }], usage: { total_tokens: 1 } }) }),
    ...opts,
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return { server, base: `http://127.0.0.1:${server.address().port}`, dir };
}
const j = async (r) => ({ status: r.status, body: await r.json().catch(() => ({})) });
const post = (base, p, body, headers = {}) => fetch(base + p, {
  method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
  body: JSON.stringify(body),
});

test('一人一码：批量生成、同码第二次被拒、不同码各注册、旧码作废、登录不受影响', async () => {
  const { server, base } = await start();
  try {
    // 无管理员口令不能生成
    let r = await j(await post(base, '/admin/invites/generate', { count: 3 }));
    assert.equal(r.status, 403);
    r = await j(await post(base, '/admin/invites/generate', { count: 3 },
      { 'x-admin-token': 'adm-test' }));
    assert.equal(r.status, 200);
    assert.equal(r.body.codes.length, 3);
    assert.equal(r.body.quota, 2000);
    assert.equal(r.body.days, 180);
    const [c1, c2] = r.body.codes;
    assert.notEqual(c1, c2);
    // 旧共用码/乱码被拒
    r = await j(await post(base, '/auth/register',
      { username: '旧码学生', inviteCode: 'OLD-SHARED-CODE', password: 'secret1' }));
    assert.equal(r.status, 403);
    assert.match(r.body.error, /已作废|不正确/);
    // 第一人用 c1 成功
    r = await j(await post(base, '/auth/register',
      { username: '学生一', inviteCode: c1, password: 'secret1' }));
    assert.equal(r.status, 200);
    assert.equal(r.body.quota, 2000);
    // 第二人同码被拒，明示已被使用
    r = await j(await post(base, '/auth/register',
      { username: '学生二', inviteCode: c1.toLowerCase(), password: 'secret1' }));
    assert.equal(r.status, 403);
    assert.match(r.body.error, /已被使用（一人一码）/);
    // 不同码注册成功
    r = await j(await post(base, '/auth/register',
      { username: '学生二', inviteCode: c2, password: 'secret1' }));
    assert.equal(r.status, 200);
    // 已注册登录不受影响
    r = await j(await post(base, '/auth/login',
      { username: '学生一', password: 'secret1' }));
    assert.equal(r.status, 200);
    // 状态只回计数不回码
    r = await j(await fetch(base + '/admin/invites/status',
      { headers: { 'x-admin-token': 'adm-test' } }));
    assert.deepEqual(
      { total: r.body.total, used: r.body.used, unused: r.body.unused },
      { total: 3, used: 2, unused: 1 });
    // 免费信息
    r = await j(await fetch(base + '/payment/info'));
    assert.equal(r.body.free, true);
    assert.equal(r.body.plans.length, 0);
  } finally { server.close(); }
});
