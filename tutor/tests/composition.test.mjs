// 作文思路：纯逻辑（提纲/字数/类型过滤/插入）+ 素材数量 + 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const moduleHtml = fs.readFileSync(path.join(ROOT, 'scripts/composition-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = moduleHtml.match(/\/\*COMPOSITION_PURE_START\*\/([\s\S]*?)\/\*COMPOSITION_PURE_END\*\//)[1];
const api = new Function(pure +
  ';return{compOutline,compCount,compTypesForStage,compTarget,compInsert,compKeyword,COMP_DATA,COMP_TYPES,COMP_STAGES};')();

test('模块关键结构：入口卡/作文页/提纲/草稿/朗读停止都在', () => {
  for (const s of ['compCard', 'compPage', 'compTitle', 'compGen', 'compOutline',
    'compDraft', 'compCount', 'compSave', 'compDraftList', 'compRead', 'compStop',
    '作文思路', '生成思路提纲', '我的草稿', 'window.__composition']) {
    assert.ok(moduleHtml.includes(s), '缺少 ' + s);
  }
  assert.ok(!/正式版徽章|版本号/.test(moduleHtml), '不应有版本号/徽章文字');
});

test('提纲生成：带入题目、每段有引导问题，空题目返回 null', () => {
  const o = api.compOutline('小学', '记事', '《难忘的一件事》');
  assert.ok(o);
  assert.equal(o.keyword, '难忘的一件事');
  assert.ok(o.sections.length >= 4);
  assert.ok(o.sections.some(s => s.text.includes('难忘的一件事')), '提纲须带入题目');
  for (const s of o.sections) {
    assert.ok(s.title && s.text, '每段有标题和写法');
    assert.ok(s.qs.length >= 2 && s.qs.length <= 3, '每段 2-3 个引导问题');
  }
  assert.equal(api.compOutline('小学', '记事', ''), null);
  assert.equal(api.compOutline('小学', '记事', '  《》 '), null);
  const y = api.compOutline('高中', '议论文', '手机该不该进校园');
  assert.ok(y.sections[0].text.includes('手机该不该进校园'));
  assert.equal(y.target, 800);
});

test('类型按学段过滤：议论文只在高中，参考字数 300/600/800', () => {
  assert.ok(!api.compTypesForStage('小学').includes('议论文'));
  assert.ok(!api.compTypesForStage('初中').includes('议论文'));
  assert.ok(api.compTypesForStage('高中').includes('议论文'));
  assert.equal(api.compTypesForStage('小学').length, 5);
  assert.equal(api.compTarget('小学'), 300);
  assert.equal(api.compTarget('初中'), 600);
  assert.equal(api.compTarget('高中'), 800);
  // 小学选议论文会被换成允许的类型，不生成议论文提纲
  assert.notEqual(api.compOutline('小学', '议论文', '勤奋').type, '议论文');
});

test('字数统计：中文按字数，空白不算；题目关键词去书名号', () => {
  assert.equal(api.compCount('你好世界'), 4);
  assert.equal(api.compCount('你好 世界\n今天'), 6);
  assert.equal(api.compCount(''), 0);
  assert.equal(api.compCount('  \n '), 0);
  assert.equal(api.compKeyword('《难忘的一件事》'), '难忘的一件事');
});

test('插入草稿：光标处插入并定位光标，越界落到末尾', () => {
  const r = api.compInsert('我今天很开心。', '特别', 3, 3);
  assert.equal(r.text, '我今天特别很开心。');
  assert.equal(r.cursor, 5);
  const r2 = api.compInsert('abc', 'X', null, null);
  assert.equal(r2.text, 'abcX');
  const r3 = api.compInsert('abcdef', 'Y', 2, 4);
  assert.equal(r3.text, 'abYef');
});

test('素材数量：每类型题目3/好词≥8/好句≥4/开头≥3/结尾≥2，无重复好词', () => {
  for (const type of api.COMP_TYPES) {
    const d = api.COMP_DATA[type];
    assert.ok(d, type);
    assert.equal(d.topics.length, 3, type + ' 题目应为 3 个');
    assert.ok(d.words.length >= 8, `${type} 好词只有 ${d.words.length}`);
    assert.equal(new Set(d.words).size, d.words.length, type + ' 好词重复');
    assert.ok(d.sents.length >= 4, `${type} 好句只有 ${d.sents.length}`);
    assert.ok(d.openings.length >= 3, type + ' 开头方法不足 3 种');
    assert.ok(d.endings.length >= 2, type + ' 结尾方法不足 2 种');
    for (const o of [...d.openings, ...d.endings]) assert.ok(o[0] && o[1], type + ' 方法须带示例句');
    assert.ok(d.sections.length >= 4, type + ' 提纲段落不足');
  }
});

test('三处同步且只注入一份，旧模块不被覆盖', () => {
  assert.ok(server.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(exp.includes('全科开讲') && server.includes('全科开讲'), '正式版与服务器页封面应同步');
  for (const html of [exp, desktop]) {
    assert.equal((html.match(/<!-- COMPOSITION:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- ENGLISH:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- EXAMPLAN:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- HABIT:START/g) || []).length, 1);
    assert.ok(html.includes('作文思路') && html.includes('生成思路提纲'));
  }
});
