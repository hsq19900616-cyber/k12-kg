// 错题订正本闭环：错因必选/订正必填/只留最近5条/上次订正文案 + 三处同步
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
  ';return{HABIT_CORRECTION_REASONS,habitCorrectionCheck,habitAddCorrection,habitLastCorrectionText};')();

test('错因六选：计算错/概念没懂/审题漏条件/步骤漏写/单位格式错/粗心抄错', () => {
  assert.deepEqual(api.HABIT_CORRECTION_REASONS,
    ['计算错', '概念没懂', '审题漏条件', '步骤漏写', '单位格式错', '粗心抄错']);
});

test('没选错因拦截：会做和还不会都过不了', () => {
  for (const needText of [true, false]) {
    const r = api.habitCorrectionCheck('', '1+1=2', needText);
    assert.equal(r.ok, false);
    assert.match(r.msg, /先选一个错因/);
  }
  assert.equal(api.habitCorrectionCheck('乱写的错因', '1+1=2', true).ok, false);
});

test('会做时订正必填：空/纯空格/只有一个字都被拦，写够放行', () => {
  for (const t of ['', '   ', ' 2 ', '答']) {
    const r = api.habitCorrectionCheck('计算错', t, true);
    assert.equal(r.ok, false, JSON.stringify(t));
    assert.match(r.msg, /订正还没写/);
  }
  assert.equal(api.habitCorrectionCheck('计算错', '1+1=2', true).ok, true);
  assert.equal(api.habitCorrectionCheck('计算错', ' 先算括号 ', true).ok, true);
});

test('还不会时订正选填：选了错因空文本可过', () => {
  assert.equal(api.habitCorrectionCheck('概念没懂', '', false).ok, true);
  assert.equal(api.habitCorrectionCheck('概念没懂', '卡在第二步', false).ok, true);
});

test('订正记录只留最近5条，字段齐全', () => {
  let list = null;
  for (let i = 1; i <= 7; i++) {
    list = api.habitAddCorrection(list,
      { at: '2027-01-0' + i, reason: '计算错', text: '第' + i + '次订正', ok: i % 2 === 0 });
  }
  assert.equal(list.length, 5);
  assert.equal(list[0].text, '第3次订正');
  assert.deepEqual(list[4],
    { at: '2027-01-07', reason: '计算错', text: '第7次订正', ok: false });
  const one = api.habitAddCorrection(undefined,
    { at: '2027-01-02', reason: '粗心抄错', text: ' 抄对了 ', ok: true });
  assert.deepEqual(one, [{ at: '2027-01-02', reason: '粗心抄错', text: '抄对了', ok: true }]);
});

test('上次订正文案：有文本带文本，空文本只显示错因，没有不编', () => {
  assert.equal(api.habitLastCorrectionText(null), '');
  assert.equal(api.habitLastCorrectionText([]), '');
  assert.equal(api.habitLastCorrectionText(
    [{ at: '2027-01-02', reason: '计算错', text: '1+1=2', ok: true }]),
    '上次订正（1月2日 · 计算错）：1+1=2');
  assert.equal(api.habitLastCorrectionText(
    [{ at: '2026-12-31', reason: '概念没懂', text: '', ok: false }]),
    '上次订正（12月31日 · 概念没懂）');
  // 只看最近一条
  assert.match(api.habitLastCorrectionText([
    { at: '2027-01-01', reason: '计算错', text: '旧的', ok: false },
    { at: '2027-01-02', reason: '审题漏条件', text: '新的', ok: true }]), /新的/);
});

test('界面结构：订正区/错因点选/家长小结订正数都在，不假装判对错', () => {
  for (const s of ['先订正，再过关', 'data-hrreason', 'hrCorrText',
    '订正完了，我会做了', '订正已记下，下次复习对照',
    "when+'订正错题 '", "logToday('correction')", 'corrections']) {
    assert.ok(mod.includes(s), '缺少 ' + s);
  }
  assert.ok(!mod.includes('订正正确'), '不能假装判订正对错');
  assert.ok(!/版本号|正式版徽章/.test(mod));
});

test('三处同步：正式版/服务器页/桌面版都有订正本', () => {
  for (const [name, h] of [['正式版', exp], ['服务器页', server], ['桌面版', desktop]]) {
    assert.ok(h.includes('先订正，再过关'), name + ' 缺订正区');
    assert.ok(h.includes('订正完了，我会做了'), name + ' 缺订正按钮');
    assert.equal(h.split('HABIT:START').length - 1, 1, name + ' HABIT 只能一份');
    assert.ok(!h.includes('U盘'), name + ' 不应有 U盘 字样');
  }
});
