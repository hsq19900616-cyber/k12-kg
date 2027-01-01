// 考试倒计时+每日复习计划：纯逻辑（天数/阶段/按天任务）+ 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const moduleHtml = fs.readFileSync(path.join(ROOT, 'scripts/examplan-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = moduleHtml.match(/\/\*EXAMPLAN_PURE_START\*\/([\s\S]*?)\/\*EXAMPLAN_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{examDaysLeft,examPhase,examPlanDay,EXAM_PHASE_LABEL};')();

test('倒计时天数：跨月跨年、今天、已过、坏日期', () => {
  assert.equal(api.examDaysLeft('2026-12-31', '2027-01-15'), 15);
  assert.equal(api.examDaysLeft('2026-12-31', '2026-12-31'), 0);
  assert.equal(api.examDaysLeft('2026-12-31', '2026-12-30'), -1);
  assert.equal(api.examDaysLeft('2026-12-31', ''), null);
  assert.equal(api.examDaysLeft('2027-02-28', '2027-03-01'), 1);
});

test('阶段划分：基础/补弱/冲刺/考前/考试日', () => {
  assert.equal(api.examPhase(60), 'base');
  assert.equal(api.examPhase(22), 'base');
  assert.equal(api.examPhase(21), 'focus');
  assert.equal(api.examPhase(8), 'focus');
  assert.equal(api.examPhase(7), 'sprint');
  assert.equal(api.examPhase(2), 'sprint');
  assert.equal(api.examPhase(1), 'eve');
  assert.equal(api.examPhase(0), 'today');
  assert.equal(api.examPhase(-1), 'past');
  assert.equal(api.examPhase(null), 'unset');
});

test('每天任务按分钟数缩放，科目轮换', () => {
  const subs = ['语文', '数学', '英语'];
  assert.equal(api.examPlanDay(0, 40, subs, 20, 0, []).length, 2);
  assert.equal(api.examPlanDay(0, 40, subs, 40, 0, []).length, 3);
  assert.equal(api.examPlanDay(0, 40, subs, 60, 0, []).length, 4);
  const d0 = api.examPlanDay(0, 40, subs, 60, 0, []);
  const d1 = api.examPlanDay(1, 40, subs, 60, 0, []);
  assert.match(d0[0].title, /语文/);
  assert.match(d1[0].title, /数学/);
  for (const t of [...d0, ...d1]) {
    assert.ok(t.title && t.detail, JSON.stringify(t));
    if (t.action) assert.ok(t.go, '有跳转必须有按钮文案');
  }
});

test('到期错题和薄弱点进计划，没有就不编', () => {
  const withDue = api.examPlanDay(0, 10, ['数学'], 60, 5, []);
  assert.ok(withDue.some(t => t.title.includes('今日到期的 5 道错题')));
  const noDue = api.examPlanDay(0, 10, ['数学'], 60, 0, []);
  assert.ok(!noDue.some(t => t.title.includes('今日到期')));
  const weak = api.examPlanDay(0, 10, ['数学'], 60, 0, ['一元二次方程']);
  assert.match(weak[0].title, /补薄弱点：一元二次方程/);
  const noWeak = api.examPlanDay(0, 10, ['数学'], 60, 0, []);
  assert.ok(!noWeak.some(t => t.title.includes('薄弱点')));
});

test('考前一天不做新题，考试日只翻错题，过期无任务', () => {
  const eve = api.examPlanDay(0, 1, ['语文', '数学'], 60, 3, []);
  assert.ok(eve.some(t => t.title.includes('早点休息')));
  assert.ok(!eve.some(t => /做一套|练 3 道/.test(t.title)));
  const today = api.examPlanDay(0, 0, ['数学'], 40, 0, []);
  assert.match(today[0].title, /今天考试/);
  assert.deepEqual(api.examPlanDay(0, -2, ['数学'], 40, 0, []), []);
  // 预览到考试日那天自动切考试日任务
  const preview = api.examPlanDay(5, 5, ['数学'], 40, 0, []);
  assert.match(preview[0].title, /今天考试/);
});

test('考试计划模块已注入正式版且三处同步、底部仍6项、讲题页无试卷入口', () => {
  for (const label of ['考试倒计时', '今天做这些', '保存，按这个排计划',
    '拍作业题', '错题复习', 'bootFallback']) {
    assert.ok(exp.includes(label), `正式版缺 ${label}`);
    assert.ok(desktop.includes(label), `桌面版缺 ${label}`);
  }
  assert.ok(server.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(exp.includes('全科开讲') && server.includes('全科开讲'), '正式版与服务器页封面应同步');
  assert.equal((exp.match(/<!-- EXAMPLAN:START/g) || []).length, 1);
  assert.equal((exp.match(/<!-- HABIT:START/g) || []).length, 1);
  assert.equal((exp.match(/<!-- STABILITY:START/g) || []).length, 1);
  const nav = exp.match(/<nav class="bottomnav"[\s\S]*?<\/nav>/)[0];
  assert.equal((nav.match(/data-nav=/g) || []).length, 6, '底部导航必须6项');
  assert.ok(!/版本号|正式版徽章/.test(moduleHtml), '模块不得带版本号/徽章文字');
});
