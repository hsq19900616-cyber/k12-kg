// 家长小结加强：今日/本周两档汇总真实记录、连学天数、检查作业计数 + 三处同步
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
  ';return{habitSumLog,habitActiveDateSet,habitCountActive,habitStreak,habitCheckCounts};')();

test('按天汇总：只算窗口内、正数才算，窗口外不混进来', () => {
  const log = {
    '2027-01-02': { teach: 2, oral: 10, oralRight: 8 },
    '2027-01-01': { teach: 1, review: 3 },
    '2026-12-27': { teach: 5 },
    '2026-12-20': { teach: 99 },
  };
  assert.deepEqual(api.habitSumLog(log, '2027-01-02', 1),
    { teach: 2, oral: 10, oralRight: 8 });
  // 7 天窗口含 12-27，不含 12-20
  assert.deepEqual(api.habitSumLog(log, '2027-01-02', 7),
    { teach: 8, oral: 10, oralRight: 8, review: 3 });
  assert.deepEqual(api.habitSumLog(null, '2027-01-02', 7), {});
  assert.deepEqual(api.habitSumLog({ '2027-01-02': { teach: 0, x: 'a' } },
    '2027-01-02', 1), {});
});

test('活跃日与连学：多份日志合并，今天还没学从昨天数，断了归零', () => {
  const set = api.habitActiveDateSet([
    { '2027-01-02': { teach: 1 }, '2027-01-01': { oral: 10 },
      '2026-12-31': { review: 2 }, '2026-12-29': { teach: 1 } },
    { '2026-12-30': { dict: 3 }, '2027-01-02': { dict: 0 } },
  ]);
  assert.equal(api.habitCountActive(set, '2027-01-02', 7), 5);
  assert.equal(api.habitStreak(set, '2027-01-02'), 5); // 12-29..01-02 连着5天
  // 今天还没学：连学数到昨天为止，不假装今天学了
  const set2 = api.habitActiveDateSet([{ '2027-01-01': { teach: 1 },
    '2026-12-31': { teach: 1 } }]);
  assert.equal(api.habitStreak(set2, '2027-01-02'), 2);
  // 昨天也没学：归零
  assert.equal(api.habitStreak(set2, '2027-01-03'), 0);
  assert.equal(api.habitStreak({}, '2027-01-02'), 0);
});

test('检查作业计数：对/错/看不清分开，未知判定按看不清不猜', () => {
  assert.deepEqual(api.habitCheckCounts([
    { verdict: 'right' }, { verdict: 'right' }, { verdict: 'wrong' },
    { verdict: 'unclear' }, { verdict: '???' }, null,
  ]), { total: 6, right: 2, wrong: 1, unclear: 3 });
  assert.deepEqual(api.habitCheckCounts(null),
    { total: 0, right: 0, wrong: 0, unclear: 0 });
});

test('界面结构：今日/本周切换、真实记录全纳入、无记录不编', () => {
  for (const s of ['家长小结', 'data-psum="today"', 'data-psum="week"',
    '【本周学习小结】', '【今日学习小结】', '还没有学习记录',
    '英语听写', '英语跟读', '作文草稿更新', '检查作业 1 次',
    '考试复习计划已打勾', '古诗文已背熟', '连学',
    "summaryText(sumRange)", '复制小结，发微信给家长']) {
    assert.ok(mod.includes(s), '缺少 ' + s);
  }
  // 读的是各模块真实存储，不是另编一份数据
  for (const k of ['usbTutorEnglishV1', 'usbTutorCompositionV1',
    'usbTutorCheckV1', 'usbTutorExamV1']) {
    assert.ok(mod.includes(k), '没读真实存储 ' + k);
  }
  assert.ok(!/版本号|正式版徽章/.test(mod));
});

test('三处同步：正式版/服务器页/桌面版都有家长小结两档', () => {
  for (const [name, h] of [['正式版', exp], ['服务器页', server], ['桌面版', desktop]]) {
    assert.ok(h.includes('data-psum="week"'), name + ' 缺本周小结');
    assert.ok(h.includes('【本周学习小结】'), name + ' 缺本周小结文案');
    assert.equal(h.split('HABIT:START').length - 1, 1, name + ' HABIT 只能一份');
    assert.ok(!h.includes('U盘'), name + ' 不应有 U盘 字样');
  }
});
