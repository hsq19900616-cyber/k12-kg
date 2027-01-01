// 断网也能学+待讲题盒：纯逻辑（状态判定/队列上限/时间说法）+ 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const moduleHtml = fs.readFileSync(path.join(ROOT, 'scripts/net-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = moduleHtml.match(/\/\*NET_PURE_START\*\/([\s\S]*?)\/\*NET_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{netStateOf,netQueueAdd,netQueueRemove,netTimeLabel,NET_QUEUE_MAX,NET_OFFLINE_OK};')();

test('模块关键结构：提示条/待讲题盒/存题按钮/直达入口都在', () => {
  for (const s of ['offlineBar', 'netQueueCard', 'netSaveBtn', '现在没网，先学不用网的',
    '网很慢', '待讲题盒', '没网先存下，联网再讲', '讲这张', 'window.__netAPI',
    "addEventListener('online'", "addEventListener('offline'"]) {
    assert.ok(moduleHtml.includes(s), '缺少 ' + s);
  }
  assert.ok(!/正式版徽章|版本号/.test(moduleHtml), '不应有版本号/徽章文字');
});

test('状态判定：断网优先，2g算网慢，4g/未知算在线', () => {
  assert.equal(api.netStateOf(false, '4g'), 'offline');
  assert.equal(api.netStateOf(false, undefined), 'offline');
  assert.equal(api.netStateOf(true, 'slow-2g'), 'slow');
  assert.equal(api.netStateOf(true, '2g'), 'slow');
  assert.equal(api.netStateOf(true, '3g'), 'online');
  assert.equal(api.netStateOf(true, '4g'), 'online');
  assert.equal(api.netStateOf(true, undefined), 'online');
});

test('断网可用入口：6个都是真实页面名', () => {
  assert.deepEqual(api.NET_OFFLINE_OK.map(x => x[0]),
    ['habit-oral', 'habit-dict', 'habit-review', 'english-read', 'composition', 'exam-plan']);
  for (const [, label] of api.NET_OFFLINE_OK) assert.ok(label.length >= 4);
});

test('待讲队列：空题不存、最多5张、删除按id', () => {
  assert.equal(api.NET_QUEUE_MAX, 5);
  assert.equal(api.netQueueAdd([], { id: 'a', img: '', text: '  ' }).ok, false);
  assert.equal(api.netQueueAdd([], null).ok, false);
  let q = [];
  for (let i = 0; i < 5; i++) {
    const r = api.netQueueAdd(q, { id: 'q' + i, img: 'data:x', text: '' });
    assert.ok(r.ok); q = r.queue;
  }
  const full = api.netQueueAdd(q, { id: 'q5', img: 'data:x', text: '' });
  assert.equal(full.ok, false); assert.equal(full.reason, 'full');
  assert.equal(full.queue.length, 5, '满了不挤掉旧题');
  const textOnly = api.netQueueAdd([], { id: 't', img: '', text: '计算 2+3' });
  assert.ok(textOnly.ok, '纯文字题也能存');
  assert.deepEqual(api.netQueueRemove(q, 'q2').map(x => x.id), ['q0', 'q1', 'q3', 'q4']);
  assert.equal(api.netQueueRemove(null, 'q0').length, 0);
});

test('时间说法：今天/昨天/更早', () => {
  const now = new Date(2027, 0, 1, 17, 0).getTime();
  assert.equal(api.netTimeLabel(new Date(2027, 0, 1, 9, 5).getTime(), now), '今天 09:05 存的');
  assert.equal(api.netTimeLabel(new Date(2026, 11, 31, 21, 30).getTime(), now), '昨天 21:30 存的');
  assert.equal(api.netTimeLabel(new Date(2026, 11, 28, 8, 0).getTime(), now), '12月28日 08:00 存的');
});

test('三处同步且只注入一份，旧模块不被覆盖', () => {
  assert.ok(server.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(exp.includes('全科开讲') && server.includes('全科开讲'), '正式版与服务器页封面应同步');
  for (const html of [exp, desktop]) {
    assert.equal((html.match(/<!-- NET:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- COMPOSITION:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- ENGLISH:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- EXAMPLAN:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- HABIT:START/g) || []).length, 1);
    assert.ok(html.includes('待讲题盒') && html.includes('没网先存下，联网再讲'));
  }
});
