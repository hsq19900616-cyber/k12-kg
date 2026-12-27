import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT_BY_KEY } from '../src/core/content-index.js';
import { buildKnowledgeChain, validateChain, buildFineChain, validateFineChain, CHAIN_BRIDGES } from '../src/core/knowledge-chain.js';
import { CONTENT_SUBJECTS } from '../src/core/content-index.js';
import { K12KG_LADDERS, K12KG_GEO3D, K12KG_AUDIT } from '../src/core/k12kg-supplement.js';

test('k12-kg阶梯/3D映射全部指向真实知识点', () => {
  for (const x of [...K12KG_LADDERS, ...K12KG_GEO3D]) {
    const [key, idx] = x.mapsTo;
    assert.ok(CONTENT_BY_KEY[key], key);
    assert.ok(CONTENT_BY_KEY[key].knowledgePoints[idx], `${key}:${idx}`);
  }
  assert.equal(K12KG_LADDERS.filter(x=>x.subject==='语文').length, 8);
  assert.equal(K12KG_LADDERS.filter(x=>x.subject==='英语').length, 8);
  assert.deepEqual([...new Set(K12KG_GEO3D.map(x=>x.scene))].sort(), ['conic','section','sphere','views']);
  assert.ok(K12KG_AUDIT.rejected.includes('CC BY-NC'));
});
test('k12-kg补链后知识链仍无环全覆盖', () => {
  const chain = buildKnowledgeChain(CONTENT_SUBJECTS);
  const v = validateChain(chain);
  assert.equal(v.ok, true, v.errors.join(';'));
  assert.equal(v.covered, 628);
  assert.ok(chain.bridges >= 133, `bridges=${chain.bridges}`);
  const fine = buildFineChain(CONTENT_SUBJECTS, chain);
  const fv = validateFineChain(fine);
  assert.equal(fv.ok, true, fv.errors.join(';'));
  assert.equal(fv.nodes, 10186);
});
