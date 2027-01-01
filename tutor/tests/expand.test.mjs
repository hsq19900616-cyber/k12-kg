// 题库大扩 + 全局去重测试：
// 路径每知识点100题（预置5+生成95）、教材每章40题（预置2+生成38）、典型330型每型10题。
// 全量枚举三类全部题目，规范化题干必须全局唯一（82780 题次 = 82780 唯一题干），
// 含预置之间、生成之间、跨类别之间。生成种子与运行时调用方一致
// （路径 group|subject|name，教材 stage|grade|subject|book|chapter）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { CONTENT_SUBJECTS, CONTENT_TOTALS } from '../src/core/content-index.js';
import {
  generateKpQuestions, generateChapterQuestions, normalizeStem,
} from '../src/core/question-engine.js';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function checkGenerated(qs, label) {
  const dist = [0, 0, 0, 0];
  for (const q of qs) {
    assert.equal(q.options.length, 4, label + ' 选项数');
    assert.equal(new Set(q.options).size, 4, label + ' 选项重复: ' + q.q);
    assert.ok(q.a >= 0 && q.a <= 3, label + ' 答案下标');
    assert.ok(q.why && q.why.length >= 4, label + ' 解析为空: ' + q.q);
    assert.ok(Array.isArray(q.board) && q.board.length >= 2, label + ' 板书不足: ' + q.q);
    dist[q.a]++;
  }
  return dist;
}

function loadChapters() {
  const chapters = [];
  for (const f of ['primary', 'junior_wen', 'junior_li', 'senior']) {
    chapters.push(...JSON.parse(fs.readFileSync(
      path.join(ROOT, 'scripts/textbook', f + '.json'), 'utf8')));
  }
  return chapters;
}

function loadTypical() {
  const data = [];
  for (const f of ['typical/yu_shu_ying.json', 'typical/wu_hua_sheng.json',
    'typical/di_shi_dao.json', 'typical/math_app.json',
    'typical-extra-a.json', 'typical-extra-b.json']) {
    data.push(...JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', f), 'utf8')));
  }
  for (const t of data) {
    if (t.subject.startsWith('道德与法治')) t.subject = '道德与法治';
  }
  const byKey = new Map(data.map((t) => [t.subject + '|' + t.type, t]));
  for (const f of ['typical-add-humanities.json', 'typical-add-math-physics.json',
    'typical-add-sci-geo.json']) {
    const adds = JSON.parse(fs.readFileSync(
      path.join(ROOT, 'scripts/expand', f), 'utf8'));
    for (const add of adds) {
      const subj = add.subject.startsWith('道德与法治') ? '道德与法治' : add.subject;
      const t = byKey.get(subj + '|' + add.type);
      assert.ok(t, '扩题题型不存在 ' + subj + ' ' + add.type);
      t.questions.push(...add.questions);
    }
  }
  return data;
}

// 全量枚举一次，三类测试共享（生成较慢，避免重复枚举）
let cache = null;
function enumerateAll() {
  if (cache) return cache;
  const stems = new Map(); // 规范化题干 -> 来源
  const dups = [];
  const counts = {};
  const add = (stem, src) => {
    const key = normalizeStem(stem);
    if (stems.has(key)) {
      if (dups.length < 20) dups.push(src + ' 与 ' + stems.get(key) + ' 题干重复: ' + stem);
    } else stems.set(key, src);
  };

  counts.pathPreset = 0;
  for (const s of CONTENT_SUBJECTS) {
    for (const q of s.questions) { add(q.stem, '路径预置 ' + s.key); counts.pathPreset++; }
  }

  counts.pathGen = 0;
  const dist = [0, 0, 0, 0];
  const levels = {};
  for (const s of CONTENT_SUBJECTS) {
    for (const k of s.knowledgePoints) {
      const qs = generateKpQuestions({
        subject: s.subject, stage: s.group, name: k.name, summary: k.summary,
        formula: k.formula, seed: s.group + '|' + s.subject + '|' + k.name,
      }, 95);
      assert.equal(qs.length, 95, s.key + ' ' + k.name + ' 生成题量');
      const d = checkGenerated(qs, s.key + ' ' + k.name);
      d.forEach((n, i) => { dist[i] += n; });
      qs.forEach((q) => { levels[q.level] = (levels[q.level] || 0) + 1; });
      for (const q of qs) { add(q.q, '路径生成 ' + s.key + ' ' + k.name); counts.pathGen++; }
    }
  }

  const chapters = loadChapters();
  counts.tbPreset = 0;
  for (const c of chapters) {
    for (const q of c.practice) { add(q.q, '教材预置 ' + c.subject + ' ' + c.chapter); counts.tbPreset++; }
  }

  counts.tbGen = 0;
  for (const c of chapters) {
    const qs = generateChapterQuestions({
      subject: c.subject, stage: c.stage, name: c.chapter, points: c.points,
      pitfalls: c.pitfalls, grade: c.grade, book: c.book,
      seed: c.stage + '|' + c.grade + '|' + c.subject + '|' + c.book + '|' + c.chapter,
    }, 38);
    assert.equal(qs.length, 38, c.subject + ' ' + c.chapter + ' 生成题量');
    checkGenerated(qs, c.subject + ' ' + c.chapter);
    for (const q of qs) { add(q.q, '教材生成 ' + c.subject + ' ' + c.chapter); counts.tbGen++; }
  }

  const typical = loadTypical();
  counts.typical = 0;
  const typDist = [0, 0, 0, 0];
  for (const t of typical) {
    assert.equal(t.questions.length, 10, t.subject + ' ' + t.type + ' 题量');
    const d = checkGenerated(t.questions, t.subject + ' ' + t.type);
    d.forEach((n, i) => { typDist[i] += n; });
    for (const q of t.questions) { add(q.q, '典型 ' + t.subject + ' ' + t.type); counts.typical++; }
  }

  cache = { stems, dups, counts, dist, levels, typDist, chapters, typical };
  return cache;
}

test('路径题：628知识点每点预置5+生成95=100题，共62800题', () => {
  assert.equal(CONTENT_TOTALS.knowledgePoints, 628);
  assert.equal(CONTENT_TOTALS.questions, 3140);
  const { counts, dist, levels } = enumerateAll();
  assert.equal(counts.pathPreset, 3140);
  assert.equal(counts.pathGen, 628 * 95);
  assert.equal(counts.pathPreset + counts.pathGen, 62800);
  for (const n of dist) {
    assert.ok(n / counts.pathGen > 0.22 && n / counts.pathGen < 0.28, '答案分布 ' + dist);
  }
  assert.ok(levels['基础'] > levels['提高'] && levels['中档'] > levels['提高'],
    JSON.stringify(levels));
});

test('教材题：417章每章预置2+生成38=40题，共16680题', () => {
  const { counts, chapters } = enumerateAll();
  assert.equal(chapters.length, 417);
  assert.equal(counts.tbPreset, 834);
  assert.equal(counts.tbGen, 417 * 38);
  assert.equal(counts.tbPreset + counts.tbGen, 16680);
});

test('典型题型：330型每型10题，共3300题', () => {
  const { counts, typical, typDist } = enumerateAll();
  assert.equal(typical.length, 330);
  assert.equal(counts.typical, 3300);
  for (const n of typDist) {
    assert.ok(n / counts.typical > 0.2 && n / counts.typical < 0.3, '答案分布 ' + typDist);
  }
});

test('全局去重：82780题次规范化题干全部唯一', () => {
  const { stems, dups, counts } = enumerateAll();
  const total = counts.pathPreset + counts.pathGen + counts.tbPreset
    + counts.tbGen + counts.typical;
  assert.equal(total, 82780, '题次总数');
  assert.deepEqual(dups, [], '题干重复示例:\n' + dups.join('\n'));
  assert.equal(stems.size, 82780, '唯一题干数');
});
