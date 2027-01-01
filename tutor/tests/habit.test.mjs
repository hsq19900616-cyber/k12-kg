// 中国学生习惯优化：纯逻辑（1/3/7天排期、口算出题、默写判分）+ 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const moduleHtml = fs.readFileSync(path.join(ROOT, 'scripts/habit-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = moduleHtml.match(/\/\*HABIT_PURE_START\*\/([\s\S]*?)\/\*HABIT_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{habitAddDays,habitNextSchedule,habitOralQuestion,habitDictScore};')();

test('错题排期：答错明天、答对依次3天/7天、第三次攻克', () => {
  assert.deepEqual(api.habitNextSchedule(0, false, '2026-12-31'),
    { stage: 0, done: false, nextDue: '2027-01-01' });
  assert.deepEqual(api.habitNextSchedule(0, true, '2026-12-31'),
    { stage: 1, done: false, nextDue: '2027-01-03' });
  assert.deepEqual(api.habitNextSchedule(1, true, '2026-12-31'),
    { stage: 2, done: false, nextDue: '2027-01-07' });
  assert.deepEqual(api.habitNextSchedule(2, true, '2026-12-31'),
    { stage: 3, done: true, nextDue: '' });
  assert.equal(api.habitNextSchedule(2, false, '2026-12-31').nextDue, '2027-01-01');
});

test('口算按年级出题且答案可验算', () => {
  for (const grade of ['一年级', '三年级', '五年级', '八年级', '高二']) {
    for (let i = 0; i < 60; i++) {
      const { q, a } = api.habitOralQuestion(grade);
      assert.match(q, /= \?/);
      assert.equal(typeof a, 'number');
      assert.ok(Number.isFinite(a), `${grade} ${q}`);
      if (/一年级|二年级/.test(grade)) assert.ok(Math.abs(a) <= 37, q);
    }
  }
  // 一年级只出20以内加减
  for (let i = 0; i < 60; i++) {
    const { q } = api.habitOralQuestion('一年级');
    assert.ok(!/[×÷²]/.test(q), q);
  }
});

test('默写判分忽略标点空格、错字扣分', () => {
  const t = '床前明月光，疑是地上霜。举头望明月，低头思故乡。';
  assert.equal(api.habitDictScore(t, t).score, 100);
  assert.equal(api.habitDictScore(t, '床前明月光疑是地上霜举头望明月低头思故乡').score, 100);
  const bad = api.habitDictScore(t, '床前明月光，疑是地上霜。');
  assert.ok(bad.score < 60 && bad.right === 10);
  assert.equal(api.habitDictScore(t, '').score, 0);
});

test('习惯模块已注入正式版且三处同步、底部仍6项', () => {
  for (const label of ['改年级科目', '大字护眼', '拍作业题', '错题复习',
    '口算练习', '背诵默写', '复制小结，发微信给家长', '今日到期']) {
    assert.ok(exp.includes(label), `正式版缺 ${label}`);
    assert.ok(desktop.includes(label), `桌面版缺 ${label}`);
  }
  assert.ok(server.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(exp.includes('全科开讲') && server.includes('全科开讲'), '正式版与服务器页封面应同步');
  assert.equal((exp.match(/<!-- HABIT:START/g) || []).length, 1);
  assert.equal((exp.match(/data-nav="/g) || []).length >= 6, true);
  const nav = exp.match(/<nav class="bottomnav"[\s\S]*?<\/nav>/)[0];
  assert.equal((nav.match(/data-nav=/g) || []).length, 6);
  for (const name of ['讲题', '学习路径', '实验台', '典型题型', '教材', '我的']) {
    assert.ok(nav.includes(name), `底部导航缺 ${name}`);
  }
});
