// 全学科题库索引测试：数量、id 冲突前缀映射、引用完整。
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  CONTENT_SUBJECTS, CONTENT_INDEX, CONTENT_TOTALS, CONTENT_GROUPS,
  validateContent,
} from '../src/core/content-index.js';

test('23 科齐全：小学3 + 初中9 + 高中9 + 奥数1 + 编程1', () => {
  assert.equal(CONTENT_SUBJECTS.length, 23);
  for (const g of CONTENT_GROUPS) {
    const n = CONTENT_INDEX.filter((s) => s.group === g).length;
    assert.equal(n, { 小学: 3, 初中: 9, 高中: 9, 奥数: 1, 编程: 1 }[g], g);
  }
});

test('总量：628 知识点 / 3140 题 / 1256 探针 / 351 深挖节点', () => {
  assert.deepEqual(CONTENT_TOTALS, {
    subjects: 23, knowledgePoints: 628, questions: 3140,
    probes: 1256, deepdiveNodes: 351,
  });
  for (const s of CONTENT_INDEX) {
    assert.equal(s.questions, s.knowledgePoints * 5, s.key);
    assert.equal(s.probes, s.knowledgePoints * 2, s.key);
  }
});

test('原 id 跨科冲突（高中语/化 sc*）在索引层加前缀后全局唯一', () => {
  const r = validateContent();
  assert.equal(r.collisions.knowledgePoints.length, 24);
  assert.equal(r.collisions.questions.length, 120);
  assert.equal(r.collisions.probes.length, 48);
  assert.equal(r.collisions.deepdiveNodes.length, 0);
  const ids = CONTENT_SUBJECTS.flatMap((s) => [
    ...s.knowledgePoints, ...s.questions, ...s.probes, ...s.deepdiveNodes,
  ].map((x) => x.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes('senior-chinese:sc01'));
  assert.ok(ids.includes('senior-chemistry:sc01'));
});

test('全量校验通过：引用完整、答案与选项一致、每点 5 题 2 探针', () => {
  const r = validateContent();
  assert.deepEqual(r.errors, []);
  assert.equal(r.ok, true);
});

test('编程课：52 节点一条主链（图形化16 + Python18 + 算法数据结构18）', () => {
  const prog = CONTENT_SUBJECTS.find((s) => s.key === 'programming');
  assert.equal(prog.group, '编程');
  assert.equal(prog.knowledgePoints.length, 52);
  assert.equal(prog.questions.length, 260);
  assert.equal(prog.probes.length, 104);
  assert.equal(prog.deepdiveNodes.length, 26);
  // 一条主链：首节点无前置，其余每节点前置恰为上一个节点
  assert.deepEqual(prog.knowledgePoints[0].prerequisites, []);
  prog.knowledgePoints.forEach((k, i) => {
    if (i > 0) assert.deepEqual(k.prerequisites, [prog.knowledgePoints[i - 1].id], k.origId);
  });
  // 三段分布按单元前缀计数
  const seg = (prefix) => prog.knowledgePoints
    .filter((k) => k.unit.startsWith(prefix)).length;
  assert.equal(seg('小学图形化'), 16);
  assert.equal(seg('Python基础'), 18);
  assert.equal(seg('算法'), 18);
});
