import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT_SUBJECTS } from '../src/core/content-index.js';
import {
  buildKnowledgeChain, validateChain, chainStatus, unmasteredAncestors,
  chainRoot, weakestByChain, planByChain, MASTERED_AT,
  FINE_PILOT_KEYS, buildFineChain, validateFineChain, fineStatus,
  subringProgress,
} from '../src/core/knowledge-chain.js';

const chain = buildKnowledgeChain(CONTENT_SUBJECTS);

test('628 知识点全覆盖、无环、跨学段边齐全', () => {
  const v = validateChain(chain);
  assert.equal(v.ok, true, v.errors.join(';'));
  assert.equal(v.nodes, 628);
  assert.equal(v.covered, 628);
  assert.ok(v.bridges >= 90, `bridges=${v.bridges}`);
  assert.ok(v.maxDepth >= 15);
});

test('跨年级链：小学四则→因式分解→一元二次→二次函数→高中函数', () => {
  const anc = unmasteredAncestors(chain, {}, 'senior-math:1');
  for (const id of ['primary-math:7', 'junior-math:27', 'junior-math:40', 'junior-math:43']) {
    assert.ok(anc.includes(id), id);
  }
  assert.equal(chainRoot(chain, {}, 'junior-math:43').name, '20以内加减法');
});

test('解锁状态：前置没掌握未解锁，掌握后变当前', () => {
  let st = chainStatus(chain, {});
  assert.equal(st.get('primary-math:0'), 'current');
  assert.equal(st.get('primary-math:1'), 'locked');
  st = chainStatus(chain, { 'primary-math:0': MASTERED_AT });
  assert.equal(st.get('primary-math:0'), 'mastered');
  assert.equal(st.get('primary-math:1'), 'current');
});

test('薄弱按链排序、计划按链顺序', () => {
  const weak = weakestByChain(chain, {}, 5);
  assert.equal(weak[0].node.name, '20以内加减法');
  assert.ok(weak[0].downstream > 100);
  const plan = planByChain(chain, {}, 5, (n) => n.subject === '数学');
  assert.ok(plan.length >= 1);
  assert.equal(plan[0].name, '20以内加减法');
});

test('细粒度子环：数理试点 200 点→3236 节点，再扩全科 628→10186', () => {
  const pilot = buildFineChain(CONTENT_SUBJECTS, chain, FINE_PILOT_KEYS);
  const pv = validateFineChain(pilot);
  assert.equal(pv.ok, true, pv.errors.join(';'));
  assert.equal(pv.kpCount, 200);
  assert.equal(pv.nodes, 3236); // 3200 子环 + 36 能力节点
  assert.equal(pv.intra, 3000);
  assert.equal(pv.inter, 1250);
  assert.equal(pv.cross, 11); // 试点内数学→物理跨学科边
  assert.equal(pv.ability, 66);
  assert.equal(pv.abilityNodes, 36);
  const all = buildFineChain(CONTENT_SUBJECTS, chain);
  const av = validateFineChain(all);
  assert.equal(av.ok, true, av.errors.join(';'));
  assert.equal(av.kpCount, 628);
  assert.equal(av.nodes, 10186); // 10048 子环 + 138 能力节点
  assert.equal(av.edges, 13536); // 编程主链51边×5 + 跨学科边61→68（数学→编程7条）
  assert.equal(av.intra, 9420);
  assert.equal(av.inter, 3795);
  assert.equal(av.cross, 68);
  assert.equal(av.ability, 253);
  assert.equal(av.abilityNodes, 138);
  // 内容不空转：10186 节点 detail 绝大多数互不相同
  const details = [...all.nodes.values()].map((n) => n.detail);
  assert.ok(new Set(details).size > 9800, `unique=${new Set(details).size}`);
});

test('子环示例链：因式分解十六环→一元二次方程概念，自研内容派生', () => {
  const all = buildFineChain(CONTENT_SUBJECTS, chain);
  const subs = all.byKp.get('junior-math:27');
  assert.deepEqual(subs.map((x) => x.type),
    ['concept', 'formula', 'method', 'reading', 'example', 'drill', 'variant',
     'challenge', 'distractor', 'pitfall', 'probe', 'errorcause', 'deep',
     'apply', 'mock', 'review']);
  assert.ok(subs[0].detail.includes('乘积'));
  assert.ok(subs[1].detail.includes('提公因式'));
  assert.ok(subs[3].detail.includes('审题拆解') && subs[3].detail.includes('3x²-6x'));
  assert.ok(subs[4].detail.includes('例题示范') && subs[4].detail.includes('3x(x-2)'));
  assert.ok(subs[5].detail.includes('基础题型') && subs[5].detail.includes('x²-9'));
  assert.ok(subs[6].detail.includes('变式训练') && subs[6].detail.includes('x²+6x+9'));
  assert.ok(subs[7].detail.includes('进阶题型'));
  assert.ok(subs[8].detail.includes('干扰项辨析') && subs[8].detail.includes('(x-3)²'));
  assert.ok(subs[9].detail.includes('分解不彻底'));
  assert.equal(subs[9].source, '自研深挖·常见误解');
  assert.ok(subs[10].detail.includes('自检探针'));
  assert.ok(subs[11].detail.includes('错因归类') && subs[11].detail.includes('验中间项'));
  assert.ok(subs[12].detail.includes('为什么成立'));
  assert.ok(subs[13].detail.includes('综合应用') && subs[13].detail.includes('2x²-8'));
  assert.ok(subs[14].detail.includes('限时仿真') && subs[14].detail.includes('非真题'));
  assert.ok(subs[15].detail.includes('复测探针') && subs[15].detail.includes('x²+4'));
  // 环内顺序边
  assert.deepEqual(all.nodes.get('junior-math:27#formula').prereqs,
    ['junior-math:27#concept']);
  assert.deepEqual(all.nodes.get('junior-math:27#example').prereqs,
    ['junior-math:27#reading']);
  // 跨知识点：因式分解方法+易错+错因+深挖+复测 → 一元二次方程概念
  assert.deepEqual(all.nodes.get('junior-math:40#concept').prereqs.sort(),
    ['junior-math:27#deep', 'junior-math:27#errorcause',
     'junior-math:27#method', 'junior-math:27#pitfall',
     'junior-math:27#review']);
  // 跨学科：导数深挖 → 加速度概念（数学→物理）；二期边 反比例→欧姆定律
  assert.ok(all.nodes.get('senior-physics:2#concept').prereqs
    .includes('senior-math:20#deep'));
  assert.ok(all.nodes.get('junior-physics:20#concept').prereqs
    .includes('junior-math:50#deep'));
  // 能力节点：初中数学 6 环，挂代表环复测后、顺序串联
  const abs = all.abilityBySubject.get('junior-math');
  assert.equal(abs.length, 6);
  assert.deepEqual(abs.map((x) => x.label),
    ['审题与信息提取', '推理与建模', '变式迁移',
     '规范表达与检验', '综合探究', '复盘与自主学习']);
  assert.deepEqual(abs[0].prereqs, ['junior-math:0#review']);
  assert.ok(abs[1].prereqs.includes('junior-math#ability-read'));
  assert.ok(abs[0].detail.includes('正负数与有理数分类'));
  // 子环状态与进度：知识点掌握度分档推断 + 显式子环掌握
  assert.equal(subringProgress(all, {}, 'junior-math:27').done, 0);
  assert.equal(subringProgress(all, { 'junior-math:27': 80 }, 'junior-math:27').done, 16);
  const st = fineStatus(all, { 'junior-math:27#concept': 100 });
  assert.equal(st.get('junior-math:27#concept'), 'mastered');
});
