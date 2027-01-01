// 拍题检查作业对错：纯逻辑（规范化/汇总/朗读文本/失败明示）+ relay check 模式 + 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildTutorMessages, parseTutorJson, TUTOR_CHECK_INSTRUCTION, TUTOR_MODES,
} from '../server/relay.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const moduleHtml = fs.readFileSync(path.join(ROOT, 'scripts/check-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');
const PNG_1PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=';

const pure = moduleHtml.match(/\/\*CHECK_PURE_START\*\/([\s\S]*?)\/\*CHECK_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{checkNormalize,checkSummary,checkSpeakText,checkErrorText,CHECK_ERR_TYPES};')();

test('模块关键结构：模式切换/逐题结果/错题本/讲这题/朗读都在', () => {
  for (const s of ['checkSwitch', 'data-checkmode="teach"', 'data-checkmode="check"',
    '检查作业', '检查对错', '错题全部收进错题本', '讲这题', '朗读检查结果',
    '清除这次检查', 'window.__checkAPI', "__addMistake", 'usbTutorCheckV1',
    '看不清，先不判']) {
    assert.ok(moduleHtml.includes(s), '缺少 ' + s);
  }
  assert.ok(!/正式版徽章|版本号/.test(moduleHtml), '不应有版本号/徽章文字');
  assert.ok(!moduleHtml.includes('试卷'), '检查模块不应带试卷入口');
});

test('规范化：看不清不判、没写答案不判、错因只留错题', () => {
  const items = api.checkNormalize([
    { no: '1', question: '36+47=?', studentAnswer: '83', verdict: 'right', errorType: '计算错', hint: 'x' },
    { no: '2', question: '58-29=?', studentAnswer: '39', verdict: 'wrong', errorType: '计算错', hint: '个位借位后十位没减' },
    { no: '3', question: '【看不清】+5=?', studentAnswer: '9', verdict: 'right' },
    { no: '4', question: '7×8=?', studentAnswer: '', verdict: 'wrong' },
    { no: '5', question: '', studentAnswer: '', verdict: 'right' },
    { no: '6', question: '9÷3=?', studentAnswer: '3', verdict: 'maybe' },
  ]);
  assert.equal(items.length, 5, '空题被滤掉');
  assert.equal(items[0].errorType, '', '对了不留错因');
  assert.equal(items[1].errorType, '计算错');
  assert.equal(items[2].verdict, 'unclear', '看不清强制不判');
  assert.equal(items[3].verdict, 'unclear', '没写答案不判');
  assert.equal(items[4].verdict, 'unclear', '非法判定按看不清');
  assert.deepEqual(api.checkSummary(items),
    { total: 5, right: 1, wrong: 1, unclear: 3 });
});

test('朗读文本：只读结果汇总与逐题对错，不读按钮说明', () => {
  const text = api.checkSpeakText({ items: api.checkNormalize([
    { no: '1', question: '36+47=?', studentAnswer: '83', verdict: 'right' },
    { no: '2', question: '58-29=?', studentAnswer: '39', verdict: 'wrong', errorType: '计算错', hint: '个位借位后十位没减一' },
    { no: '3', question: '【看不清】', studentAnswer: '9', verdict: 'unclear' },
  ]) });
  assert.ok(text.includes('一共 3 题，对了 1 题，错了 1 题'));
  assert.ok(text.includes('第2题，错了，是计算错'));
  assert.ok(text.includes('第3题看不清'));
  assert.ok(!/按钮|点一下|下方/.test(text));
});

test('失败明示：未开通/未登录/额度/服务器错误都不假装判了对错', () => {
  assert.ok(api.checkErrorText(400, 'mode 必须是 tutor/interrupt/deepdive/paper 之一')
    .includes('检查作业还没开通'));
  assert.ok(api.checkErrorText(401, '').includes('还没登录'));
  assert.ok(api.checkErrorText(402, '额度用完了').includes('额度用完了'));
  for (const t of [api.checkErrorText(400, 'mode 必须是 x 之一'),
    api.checkErrorText(401, ''), api.checkErrorText(500, '服务器忙'),
    api.checkErrorText(0, '')]) {
    assert.ok(t.includes('没有判对错'), t);
  }
});

test('relay check 模式：指令逐题判对错、不抄整页答案、看不清不猜', () => {
  assert.ok(TUTOR_MODES.includes('check'));
  for (const kw of ['逐题检查', '不把整页正确答案抄出来', '计算错/概念错/审题错/漏单位',
    '不直接写出这道题的最终正确答案', '看不清不猜', 'verdict=unclear'.replace('=', ' 设为 ')]) {
    assert.ok(TUTOR_CHECK_INSTRUCTION.includes(kw), 'CHECK 缺：' + kw);
  }
  const msgs = buildTutorMessages({ mode: 'check', image: PNG_1PX });
  assert.ok(msgs[0].content.includes(TUTOR_CHECK_INSTRUCTION));
  assert.ok(!msgs[0].content.includes('recognizedQuestion'),
    'check 模式不应套看屏讲题指令');
  assert.ok(msgs[1].content[0].text.includes('逐题检查'));
  assert.throws(() => buildTutorMessages({ mode: 'bogus' }),
    (e) => e.statusCode === 400);
});

test('relay 解析 checks：判定白名单、看不清强制 unclear、错因只留错题', () => {
  const p = parseTutorJson(JSON.stringify({
    say: '检查好了', boardCommands: [],
    checks: [
      { no: '1', question: '36+47=?', studentAnswer: '83', verdict: 'right', errorType: '计算错', hint: 'x' },
      { no: '2', question: '58-29=?', studentAnswer: '39', verdict: 'wrong', errorType: '计算错', hint: '借位没减' },
      { no: '3', question: '【看不清】+5', studentAnswer: '9', verdict: 'right' },
      { no: '4', question: '7×8=?', studentAnswer: '', verdict: 'wrong' },
    ],
  }));
  assert.equal(p.checks.length, 4);
  assert.equal(p.checks[0].errorType, '');
  assert.equal(p.checks[1].hint, '借位没减');
  assert.equal(p.checks[2].verdict, 'unclear');
  assert.equal(p.checks[3].verdict, 'unclear');
  assert.equal(parseTutorJson('{"say":"好"}').checks.length, 0);
});

test('三处同步且只注入一份，旧模块不被覆盖', () => {
  assert.ok(server.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(exp.includes('全科开讲') && server.includes('全科开讲'), '正式版与服务器页封面应同步');
  for (const html of [exp, desktop]) {
    assert.equal((html.match(/<!-- CHECK:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- NET:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- COMPOSITION:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- ENGLISH:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- EXAMPLAN:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- HABIT:START/g) || []).length, 1);
    assert.ok(html.includes('检查作业') && html.includes('错题全部收进错题本'));
  }
});
