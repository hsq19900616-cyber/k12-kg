// 全学科题库索引测试：数量、id 冲突前缀映射、引用完整。
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  CONTENT_SUBJECTS, CONTENT_INDEX, CONTENT_TOTALS, CONTENT_GROUPS,
  validateContent,
} from '../src/core/content-index.js';

test('22 科齐全：小学3 + 初中9 + 高中9 + 奥数1', () => {
  assert.equal(CONTENT_SUBJECTS.length, 22);
  for (const g of CONTENT_GROUPS) {
    const n = CONTENT_INDEX.filter((s) => s.group === g).length;
    assert.equal(n, { 小学: 3, 初中: 9, 高中: 9, 奥数: 1 }[g], g);
  }
});

test('总量：576 知识点 / 2880 题 / 1152 探针 / 325 深挖节点', () => {
  assert.deepEqual(CONTENT_TOTALS, {
    subjects: 22, knowledgePoints: 576, questions: 2880,
    probes: 1152, deepdiveNodes: 325,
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
