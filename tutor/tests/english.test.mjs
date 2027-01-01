// 英语跟读听写：纯逻辑（拼写判定/每日一组/老师单词表解析）+ 三处同步
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const moduleHtml = fs.readFileSync(path.join(ROOT, 'scripts/english-module.html'), 'utf8');
const exp = fs.readFileSync(path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
const server = fs.readFileSync(path.join(ROOT, 'server/app.html'), 'utf8');
const desktop = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');

const pure = moduleHtml.match(/\/\*ENGLISH_PURE_START\*\/([\s\S]*?)\/\*ENGLISH_PURE_END\*\//)[1];
const api = new Function(pure + ';return{engNorm,engCheck,engDaily,engParseCustom};')();

test('听写判定：大小写空格不算错，拼错标出红字母', () => {
  assert.equal(api.engCheck('apple', ' Apple ').ok, true);
  const r = api.engCheck('apple', 'aple');
  assert.equal(r.ok, false);
  assert.equal(r.total, 5);
  assert.ok(r.letters.some(x => !x.ok));
  assert.equal(api.engCheck('apple', '').ok, false);
});

test('每日一组：同一天同一组，换一天换一组，不重复', () => {
  const list = Array.from({ length: 30 }, (_, i) => ({ w: 'w' + i }));
  const a = api.engDaily(list, '2027-01-01', 10);
  const b = api.engDaily(list, '2027-01-01', 10);
  const c = api.engDaily(list, '2027-01-02', 10);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a.map(x => x.w), c.map(x => x.w));
  assert.equal(new Set(a.map(x => x.w)).size, 10);
  assert.equal(api.engDaily(list.slice(0, 3), '2027-01-01', 10).length, 3);
});

test('老师单词表解析：带中文意思、纯英文、去重、坏行跳过', () => {
  const list = api.engParseCustom('apple 苹果\nschool, 学校\nbanana\napple 苹果\n123\n  \nbook 书');
  assert.deepEqual(list.map(x => x.w), ['apple', 'school', 'banana', 'book']);
  assert.equal(list[0].m, '苹果');
  assert.equal(list[2].m, '');
});

test('词库三学段齐全：每词有意思和例句，无重复', () => {
  for (const stage of ['小学', '初中', '高中']) {
    const m = moduleHtml.match(new RegExp(`'${stage}':\\[([\\s\\S]*?)\\]\\n`));
    assert.ok(m, stage);
    const words = [...m[1].matchAll(/\['([a-z]+)','([^']+)','([^']+)'\]/g)];
    assert.ok(words.length >= 24, `${stage} 只有 ${words.length} 词`);
    assert.equal(new Set(words.map(w => w[1])).size, words.length, stage + ' 有重复词');
    for (const w of words) assert.ok(w[2] && w[3].includes(' '), w[1]);
  }
});

test('三处同步且只注入一份，旧模块不被覆盖', () => {
  assert.ok(server.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(exp.includes('全科开讲') && server.includes('全科开讲'), '正式版与服务器页封面应同步');
  for (const html of [exp, desktop]) {
    assert.equal((html.match(/<!-- ENGLISH:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- EXAMPLAN:START/g) || []).length, 1);
    assert.equal((html.match(/<!-- HABIT:START/g) || []).length, 1);
    assert.ok(html.includes('英语跟读听写') && html.includes('只练生词本'));
  }
});
