// 古诗文背诵默写扩充：36篇分学段/上下句/背熟进度 + 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mod = fs.readFileSync(path.join(ROOT, 'scripts/habit-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = mod.match(/\/\*HABIT_PURE_START\*\/([\s\S]*?)\/\*HABIT_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{habitPoemClauses,habitNextClause,habitDictProgress,habitNormText};')();
const poems = new Function(
  mod.match(/var PRESET_DICT=(\[[\s\S]*?\n\]);/)[1].replace(/^/, 'return '))();

test('篇目：36篇，小学12/初中14/高中10，标题不重复、原文够长', () => {
  assert.equal(poems.length, 36);
  const by = {};
  for (const p of poems) by[p.stage] = (by[p.stage] || 0) + 1;
  assert.deepEqual(by, { '小学': 12, '初中': 14, '高中': 10 });
  assert.equal(new Set(poems.map(p => p.title)).size, 36);
  for (const p of poems) {
    assert.ok(p.title && p.text.length >= 20, p.title);
    assert.ok(api.habitPoemClauses(p.text).length >= 3, p.title + ' 分句太少');
  }
});

test('上下句：提示与答案是原文相邻两句，太短返回空', () => {
  const text = poems[0].text;
  const q = api.habitNextClause(text, () => 0);
  assert.equal(q.prompt, '床前明月光');
  assert.equal(q.answer, '疑是地上霜');
  assert.equal(api.habitNextClause('只有一句。', () => 0), null);
  assert.equal(api.habitNormText('疑是地上霜。'), api.habitNormText(q.answer));
});

test('背熟进度：最高分只升不降，95分算背熟，次数累加', () => {
  let pr = api.habitDictProgress(null, 80, '2027-01-02');
  assert.deepEqual(pr, { best: 80, times: 1, last: '2027-01-02', mastered: false });
  pr = api.habitDictProgress(pr, 60, '2027-01-03');
  assert.equal(pr.best, 80);
  assert.equal(pr.times, 2);
  pr = api.habitDictProgress(pr, 100, '2027-01-04');
  assert.equal(pr.mastered, true);
});

test('界面结构：学段标签/上下句/已背熟都在，无版本号字样', () => {
  for (const s of ['data-dictstage', '上下句默写', 'dictNextInput',
    '已背熟', 'dictProg', '最高 ']) {
    assert.ok(mod.includes(s), '缺少 ' + s);
  }
  assert.ok(!/版本号|正式版徽章/.test(mod));
});

test('三处同步：正式版/服务器页/桌面版都有新篇目与上下句', () => {
  for (const [name, h] of [['正式版', exp], ['服务器页', server], ['桌面版', desktop]]) {
    assert.ok(h.includes('念奴娇·赤壁怀古'), name + ' 缺高中篇目');
    assert.ok(h.includes('上下句默写'), name + ' 缺上下句');
    assert.equal(h.split('HABIT:START').length - 1, 1, name + ' HABIT 只能一份');
    assert.ok(!h.includes('U盘'), name + ' 不应有 U盘 字样');
  }
});
