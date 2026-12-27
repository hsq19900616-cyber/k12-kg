// ===== 全学科学习中心：学段×学科目录 / 知识点讲解 / 5题练习 / 探针刨根问底 / 深挖 =====
// 数据由 scripts/build_experience_content.mjs 从 src/core/content-index.js
// 压缩为 CONTENT_COMPACT 元组内联进体验版单文件；改题库后重跑构建脚本。
// 元组格式见构建脚本注释。原有全局 curStage/curSubj/answered/renderStudy/
// CURRICULUM 保留，供首页同步与难度自适应等旧逻辑继续使用。

const STUDY_GROUPS = ['小学', '初中', '高中', '奥数', '编程'];
const GRADE_RANK = { 一年级: 1, 二年级: 2, 三年级: 3, 四年级: 4, 五年级: 5, 六年级: 6, 七年级: 7, 八年级: 8, 九年级: 9, 高一: 10, 高二: 11, 高三: 12 };
const Q_TYPES = ['choice', 'fill', 'solve'];
const Q_TYPE_NAMES = { choice: '选择题', fill: '填空题', solve: '解答题' };
const DIFF_LABELS = { 1: '基础', 2: '巩固', 3: '进阶' };

function escStudy(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 解码压缩题库。构建脚本把重复出现的长字符串抽到 CONTENT_STRINGS 表，
// 数据里以 "\u0001<下标>" 引用（省约 130KB）；这里原地展开再解码。
// 旧格式（无字符串表）直接跳过，兼容手写/旧构建。
if (typeof CONTENT_STRINGS !== 'undefined' && CONTENT_STRINGS.length) {
  const stack = [CONTENT_COMPACT];
  while (stack.length) {
    const arr = stack.pop();
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (Array.isArray(v)) stack.push(v);
      else if (typeof v === 'string' && v.charCodeAt(0) === 1) {
        arr[i] = CONTENT_STRINGS[Number(v.slice(1))] ?? v;
      }
    }
  }
}
const SUBJECTS = CONTENT_COMPACT.map((raw) => {
  const [key, group, stage, subject, grades, semesters, units, kps, questions, probes, deep] = raw;
  const kpList = kps.map((k, idx) => ({
    idx, name: k[0], grade: grades[k[1]], semester: semesters[k[2]], unit: units[k[3]],
    prereqs: k[4], summary: k[5], formula: k[6], examFreq: k[7],
  }));
  const byKp = (list) => {
    const m = kpList.map(() => []);
    list.forEach((x) => { if (m[x.kpIdx]) m[x.kpIdx].push(x); });
    return m;
  };
  const qList = questions.map((q) => ({
    kpIdx: q[0], type: Q_TYPES[q[1]], difficulty: q[2], stem: q[3], options: q[4] || [],
    answer: q[5], answerIndex: (q[4] || []).indexOf(q[5]), explanation: q[6], hint: q[7],
  }));
  const pList = probes.map((p) => ({
    kpIdx: p[0], stem: p[1], options: p[2], answer: p[3],
    answerIndex: p[2].indexOf(p[3]), note: p[4], hint: p[5], rootIdx: p[6],
  }));
  const ddList = deep.map((d) => ({
    id: d[0], title: d[1], formula: d[2], definition: d[3], why: d[4],
    example: d[5], misconception: d[6],
    kpIdxs: Array.isArray(d[7]) ? d[7] : (d[7] >= 0 ? [d[7]] : []), refs: d[8] || [],
  }));
  const deepByKp = kpList.map(() => []);
  ddList.forEach((d) => d.kpIdxs.forEach((i) => { if (deepByKp[i]) deepByKp[i].push(d); }));
  return {
    key, group, stage, subject, kps: kpList,
    questions: qList, probes: pList, deep: ddList,
    questionsByKp: byKp(qList), probesByKp: byKp(pList), deepByKp,
    deepById: Object.fromEntries(ddList.map((d) => [d.id, d])),
    // 高中每科都必须可选高一/高二/高三：高三以高考总复习为主，
    // 即使某科新课只标到高一/高二（如历史纲要），高三也要能选、能复习全册。
    grades: [...new Set(kpList.map((k) => k.grade).concat(group === '高中' ? ['高一', '高二', '高三'] : []))]
      .sort((a, b) => (GRADE_RANK[a] || 99) - (GRADE_RANK[b] || 99)),
  };
});
const STUDY_TOTALS = {
  subjects: SUBJECTS.length,
  kps: SUBJECTS.reduce((a, s) => a + s.kps.length, 0),
  questions: SUBJECTS.reduce((a, s) => a + s.questions.length, 0),
  probes: SUBJECTS.reduce((a, s) => a + s.probes.length, 0),
  deep: SUBJECTS.reduce((a, s) => a + s.deep.length, 0),
};
const SUBJECT_BY_KEY = new Map(SUBJECTS.map((x) => [x.key, x]));
const SUBJECT_BY_GROUP_NAME = new Map(SUBJECTS.map((x) => [x.group + '|' + x.subject, x]));
const CURRICULUM = Object.fromEntries(STUDY_GROUPS.map((g) => [g, {
  grades: [...new Set(SUBJECTS.filter((s) => s.group === g).flatMap((s) => s.grades))]
    .sort((a, b) => (GRADE_RANK[a] || 99) - (GRADE_RANK[b] || 99)),
  subjects: SUBJECTS.filter((s) => s.group === g).map((s) => s.subject),
}]));


// ---------- 整个知识链：628 知识点前后依赖（科内前置 + 跨学段衔接边） ----------
// 学好前置、后面才好理解：状态 已掌握(≥80)/当前可学/未解锁，前置没掌握
// 提示先补哪一环并一键跳转；刨根根源落到链上最早没掌握的祖先；
// 薄弱按下游影响排序，计划按链拓扑序排。掌握度存本机/U盘，做题更新。
const CHAIN_FAMILIES = {
  语文: ['primary-chinese', 'junior-chinese', 'senior-chinese'],
  数学: ['primary-math', 'junior-math', 'senior-math'],
  英语: ['primary-english', 'junior-english', 'senior-english'],
  物理: ['junior-physics', 'senior-physics'],
  化学: ['junior-chemistry', 'senior-chemistry'],
  生物: ['junior-biology', 'senior-biology'],
  道德与法治: ['junior-politics'], 政治: ['senior-politics'],
  历史: ['junior-history', 'senior-history'],
  地理: ['junior-geography', 'senior-geography'],
  奥数: ['olympiad'],
  编程: ['programming'],
};
// Kahn 拓扑排序：下标推进代替 shift()（O(n^2) 搬移）；同时算 depth。
function topoOrderStudy(nodes) {
  const indeg = new Map(); const queue = [];
  nodes.forEach((n) => {
    indeg.set(n.id, n.prereqs.length);
    if (!n.prereqs.length) queue.push(n.id);
  });
  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const id = queue[head]; const node = nodes.get(id);
    order.push(id);
    node.next.forEach((nx) => {
      const nd = nodes.get(nx);
      if (nd.depth < node.depth + 1) nd.depth = node.depth + 1;
      const d = indeg.get(nx) - 1;
      indeg.set(nx, d);
      if (!d) queue.push(nx);
    });
  }
  return order;
}
const CHAIN = (() => {
  const nodes = new Map();
  SUBJECTS.forEach((s) => s.kps.forEach((k) => {
    const id = s.key + ':' + k.idx;
    nodes.set(id, { id, key: s.key, group: s.group, subject: s.subject, idx: k.idx, name: k.name, grade: k.grade, prereqs: [], next: [], depth: 0 });
  }));
  const add = (from, to, why) => {
    if (!nodes.has(from) || !nodes.has(to) || from === to) return;
    const t = nodes.get(to);
    if (t.prereqs.includes(from)) return;
    t.prereqs.push(from); nodes.get(from).next.push(to);
    if (why) (t.why = t.why || {})[from] = why;
  };
  SUBJECTS.forEach((s) => s.kps.forEach((k) => k.prereqs.forEach((p) => add(s.key + ':' + p, s.key + ':' + k.idx))));
  (typeof CHAIN_BRIDGES !== 'undefined' ? CHAIN_BRIDGES : []).forEach(([fk, fi, tk, ti, why]) => add(fk + ':' + fi, tk + ':' + ti, why));
  const order = topoOrderStudy(nodes);
  // 下游影响数只用 .size：位集求并集计数，不给每节点存一个 Set。
  const pos = new Map(order.map((id, i) => [id, i]));
  const words = Math.max(1, Math.ceil(order.length / 32));
  const bits = new Map(); const downstream = new Map();
  for (let i = order.length - 1; i >= 0; i--) {
    const id = order[i]; const set = new Uint32Array(words);
    nodes.get(id).next.forEach((nx) => {
      const j = pos.get(nx);
      if (j === undefined) return;
      set[j >> 5] |= 1 << (j & 31);
      const sub = bits.get(nx);
      if (sub) for (let w = 0; w < words; w++) set[w] |= sub[w];
    });
    bits.set(id, set);
    let size = 0;
    for (let w = 0; w < words; w++) { let x = set[w]; while (x) { x &= x - 1; size++; } }
    downstream.set(id, { size });
  }
  return { nodes, order, downstream, pos: new Map(order.map((x, i) => [x, i])) };
})();

// ---------- 细粒度子环扩链（自研，不复制 EduGraph 数据） ----------
// 只借鉴细粒度先修图谱思路；子环内容派生自我们自己的讲解/公式/题库
// 代表题/探针诊断/深挖为什么，边为自研规则：环内 概念→公式/要点→方法
// →审题拆解→例题示范→基础题型→变式训练→进阶题型→干扰项辨析→易错
// →探针自检→错因归类→深挖迁移→综合应用→限时仿真→复测巩固（审题/
// 干扰项/错因/仿真取题干、干扰项、探针诊断与考频派生，自研仿真不
// 冒充真题），跨知识点 前置方法+易错+错因+深挖+复测→后续概念，
// 跨学科 源深挖→目标概念（CROSS_SUBJECT_EDGES 由构建脚本注入），
// 每科再加 6 个能力/素养节点。全科 628 点→10048 子环
// +138 能力节点。逻辑与 core/knowledge-chain.js 对齐，改一处同步另一处。
const SUBRING_TYPES = [
  { type: 'concept', label: '概念理解' },
  { type: 'formula', label: '公式/要点' },
  { type: 'method', label: '方法步骤' },
  { type: 'reading', label: '审题拆解' },
  { type: 'example', label: '例题示范' },
  { type: 'drill', label: '基础题型' },
  { type: 'variant', label: '变式训练' },
  { type: 'challenge', label: '进阶题型' },
  { type: 'distractor', label: '干扰项辨析' },
  { type: 'pitfall', label: '易错辨析' },
  { type: 'probe', label: '探针自检' },
  { type: 'errorcause', label: '错因归类' },
  { type: 'deep', label: '深挖迁移' },
  { type: 'apply', label: '综合应用' },
  { type: 'mock', label: '限时仿真' },
  { type: 'review', label: '复测巩固' },
];
const ABILITY_TYPES = [
  { type: 'ability-read', label: '审题与信息提取' },
  { type: 'ability-reason', label: '推理与建模' },
  { type: 'ability-transfer', label: '变式迁移' },
  { type: 'ability-express', label: '规范表达与检验' },
  { type: 'ability-inquiry', label: '综合探究' },
  { type: 'ability-review', label: '复盘与自主学习' },
];
function abilityDetailStudy(subject, group, label, kpNames) {
  const a = kpNames[0], b = kpNames[1], c = kpNames[2];
  const cat = ['数学', '物理', '化学', '奥数', '编程'].includes(subject) ? 'sci'
    : ['语文', '英语'].includes(subject) ? 'lang'
    : ['生物', '地理'].includes(subject) ? 'nat' : 'hum';
  const T = {
    '审题与信息提取': {
      sci: '读' + group + subject + '题先圈条件、所求与单位，如「' + a + '」先分清已知量再选公式，不漏隐含条件。',
      lang: '读' + group + subject + '题先定位题干要求与文本出处，如「' + a + '」回原文找依据，不凭印象作答。',
      nat: '读' + group + subject + '题先定位结构/区域与材料信息，如「' + a + '」把图表数据转成文字条件。',
      hum: '读' + group + subject + '题先圈主体、时间与设问角度，如「' + a + '」分清材料观点与教材观点。',
    },
    '推理与建模': {
      sci: '把「' + b + '」这类问题抽象成模型：变量、关系式与适用范围先写清，再推导求解。',
      lang: '围绕「' + b + '」做文本推断：由词句到主旨、由现象到手法，每一步都有原文证据。',
      nat: '围绕「' + b + '」做过程推理：结构→功能、因→果链条完整，不跳步下结论。',
      hum: '围绕「' + b + '」做材料推理：事实→观点→结论，区分史实、解释与评价。',
    },
    '变式迁移': {
      sci: '「' + b + '」换数字、换情境、逆向设问仍能识别同一模型，方法不靠背题型。',
      lang: '「' + b + '」的方法迁移到新文本：规则不变、语境变了仍能判断。',
      nat: '「' + b + '」的原理迁移到新区域/新物种：先判条件是否相同再套结论。',
      hum: '「' + b + '」的分析框架迁移到新材料：主体与背景变了，角度不漏。',
    },
    '规范表达与检验': {
      sci: '「' + c + '」作答步骤完整、单位与有效数字规范，结果回代检验范围与合理性。',
      lang: '「' + c + '」作答分点、引用准确、表述完整，写完对照设问逐项复查。',
      nat: '「' + c + '」作答术语准确、因果表述完整，图表结论与文字一致。',
      hum: '「' + c + '」作答观点明确、史实/依据支撑、分点规范，不空喊口号。',
    },
    '综合探究': {
      sci: '跨「' + a + '」到「' + c + '」串联多知识点解综合题，并能设计验证步骤说明为什么。',
      lang: '跨文本比较「' + a + '」与「' + c + '」的异同，提出自己的判断并给出证据链。',
      nat: '综合「' + a + '」到「' + c + '」解释真实情境问题，提出可检验的假设。',
      hum: '综合「' + a + '」到「' + c + '」多角度评价事件/观点，兼顾背景与影响。',
    },
    '复盘与自主学习': {
      sci: group + subject + '错题按概念/公式/计算/审题归因，回到知识链最早未过环补起，隔天复测。',
      lang: group + subject + '错题按规则/语境/表达归因，积累易错词句与答题框架，隔天复测。',
      nat: group + subject + '错题按结构/过程/图表归因，画过程图复盘，隔天复测。',
      hum: group + subject + '错题按史实/角度/表述归因，整理时间线与观点框架，隔天复测。',
    },
  };
  return T[label][cat];
}
function clipStudy(t, n) {
  const x = String(t || '').replace(/\s+/g, ' ').trim();
  return x.length > n ? x.slice(0, n) + '…' : x;
}
function splitSentencesStudy(t) {
  return String(t || '').split(/(?<=[。；;])\s*/).map((x) => x.trim()).filter(Boolean);
}
function methodTemplateStudy(subject, name) {
  if (['数学', '物理', '化学', '奥数', '编程'].includes(subject)) {
    return '做「' + name + '」题：先审条件与所求，再选公式/定理，分步计算，最后检验范围、单位与合理性。';
  }
  if (['语文', '英语'].includes(subject)) {
    return '做「' + name + '」题：先审题定位，再套规则/回原文找依据，对照语境判断，最后复查表述。';
  }
  if (['生物', '地理'].includes(subject)) {
    return '做「' + name + '」题：先定位结构/区域与过程，再提取材料信息，联系原理推断，最后规范作答。';
  }
  return '做「' + name + '」题：先定位主体与时空背景，再提取材料要点，联系观点分析，最后规范作答。';
}
const SUBRING_RANK = Object.fromEntries(SUBRING_TYPES.map((t, i) => [t.type, i]));
const ABILITY_RANK = Object.fromEntries(ABILITY_TYPES.map((t, i) => [t.type, i]));
const SUBRING_THRESHOLDS = [8, 14, 20, 26, 32, 38, 44, 50, 56, 62, 68, 72, 76, 78, 80, 80];
const ABILITY_THRESHOLDS = [0.15, 0.3, 0.45, 0.6, 0.75, 0.9];
function deriveSubringsStudy(sub, k) {
  const sentences = splitSentencesStudy(k.summary);
  const concept = sentences[0] || k.summary || k.name;
  const formula = k.formula || sentences.find((x) => x !== concept)
    || ('抓住「' + k.name + '」的判据与适用条件，先判断再作答。');
  const procedural = sentences
    .filter((x) => /(步骤|先|再|然后|最后|顺序|方法)/.test(x))
    .sort((a, b) => b.length - a.length)[0];
  const method = (procedural && procedural !== concept)
    ? procedural : methodTemplateStudy(sub.subject, k.name);
  const deep = (sub.deepByKp[k.idx] || []).find((d) => d.misconception || d.why);
  const kpProbes = sub.probesByKp[k.idx] || [];
  const probe = kpProbes.find((x) => x.hint) || kpProbes[0];
  const probe2 = kpProbes.find((x) => x !== probe);
  const warn = sentences.find((x) => /(不要|不能|易错|注意|混淆|区别)/.test(x));
  const pitfall = (deep && deep.misconception) || (probe && probe.hint) || warn
    || ('易把「' + k.name + '」与相邻概念混淆：作答前先核对适用条件与边界，再下结论。');
  const qs = sub.questionsByKp[k.idx] || [];
  const byDiff = [...qs].sort((a, b) => (a.difficulty || 2) - (b.difficulty || 2));
  const basicQ = byDiff[0];
  const hardQ = [...qs].sort((a, b) => ((b.difficulty || 2) - (a.difficulty || 2))
    || ((b.type === 'solve') - (a.type === 'solve')))
    .find((q) => q !== basicQ) || byDiff[byDiff.length - 1];
  const restQs = byDiff.filter((q) => q !== basicQ && q !== hardQ);
  const exampleQ = restQs[0], variantQ = restQs[1], applyQ = restQs[2];
  const example = exampleQ
    ? '例题示范（' + Q_TYPE_NAMES[exampleQ.type] + '）：「' + clipStudy(exampleQ.stem, 56) +
      '」答案：' + clipStudy(exampleQ.answer, 40) + '。讲解：' + clipStudy(exampleQ.explanation, 84)
    : '例题示范：照方法环步骤完整做一遍「' + k.name + '」基础题，边做边说判据。';
  const variant = variantQ
    ? '变式训练（' + Q_TYPE_NAMES[variantQ.type] + '·难度' + (variantQ.difficulty || 2) + '）：「' +
      clipStudy(variantQ.stem, 56) + '」变式要点：' + clipStudy(variantQ.hint || variantQ.explanation, 64)
    : '变式训练：把「' + k.name + '」基础题换数字/换设问再做，方法不变。';
  const apply = applyQ
    ? '综合应用（' + Q_TYPE_NAMES[applyQ.type] + '·难度' + (applyQ.difficulty || 2) +
      (k.examFreq ? '·' + k.examFreq + '频考点' : '') + '）：「' + clipStudy(applyQ.stem, 56) +
      '」切入：' + clipStudy(applyQ.hint || applyQ.explanation, 64)
    : '综合应用：把「' + k.name + '」与相邻知识点串联成综合题分步推进。';
  const drill = basicQ
    ? '基础题型（' + Q_TYPE_NAMES[basicQ.type] + '）：「' + clipStudy(basicQ.stem, 56) +
      '」要点：' + clipStudy(basicQ.hint || basicQ.explanation, 64)
    : '先做「' + k.name + '」基础题：套公式/判据直接作答，错了回概念环补。';
  const challenge = hardQ
    ? '进阶题型（' + Q_TYPE_NAMES[hardQ.type] + '·难度' + (hardQ.difficulty || 2) +
      '）：「' + clipStudy(hardQ.stem, 56) + '」突破口：' +
      clipStudy(hardQ.hint || hardQ.explanation, 64)
    : '再做「' + k.name + '」综合题：多条件串联，先拆条件再分步推进。';
  const probeDetail = probe
    ? '自检探针：「' + clipStudy(probe.stem, 56) + '」选错多半是：' +
      clipStudy(probe.note || probe.hint, 84)
    : '自检：能不能不看讲解说清「' + k.name + '」的判据与一个反例？说不清回概念环。';
  const rest = sentences.find((x) => x !== concept && x !== formula && x !== method);
  const deepDetail = (deep && deep.why)
    ? '深挖「' + deep.title + '」为什么成立：' + clipStudy(deep.why, 110)
    : '迁移应用：把「' + k.name + '」换到新情境先识别判据（' +
      clipStudy(k.formula || formula, 40) + '）再作答。' + (rest ? clipStudy(rest, 72) : '');
  const reviewDetail = probe2
    ? '隔天复测探针：「' + clipStudy(probe2.stem, 56) + '」答错说明：' +
      clipStudy(probe2.note || probe2.hint, 84) + '复测过关才算这一环学透。'
    : '隔天复测：不看讲解重做「' + k.name + '」进阶题并说清易错点，过关才算学透。';
  const readingQ = exampleQ || basicQ;
  const reading = readingQ
    ? '审题拆解：题干「' + clipStudy(readingQ.stem, 56) + '」先圈条件与所求，再对照判据「' +
      clipStudy(k.formula || formula, 40) + '」决定第一步；突破口：' +
      clipStudy(readingQ.hint || readingQ.explanation, 56)
    : '审题拆解：读「' + k.name + '」题先圈条件、所求与隐含条件，再选判据。';
  const choiceQ = qs.filter((q) => (q.options || []).length > 2)
    .sort((a, b) => (b.difficulty || 2) - (a.difficulty || 2))[0];
  const wrongOpts = choiceQ ? choiceQ.options.filter((o) => o !== choiceQ.answer) : [];
  const distractor = choiceQ
    ? '干扰项辨析：「' + clipStudy(choiceQ.stem, 48) + '」正确项「' + clipStudy(choiceQ.answer, 36) +
      '」；干扰项「' + wrongOpts.map((o) => clipStudy(o, 28)).join('」「') +
      '」逐个说清错在哪，判据：' + clipStudy(choiceQ.explanation, 64)
    : '干扰项辨析：把「' + k.name + '」相邻概念逐个排除，说清每个错项错在哪。';
  const hints = [...new Set(qs.map((q) => q.hint).filter(Boolean))];
  const diagText = kpProbes.map((x) => x.note || x.hint).filter(Boolean);
  const errorcause = '错因归类：本点高频错因——' +
    hints.slice(0, 4).map((h) => clipStudy(h, 36)).join('；') + '。' +
    (diagText.length ? '探针诊断：' + clipStudy(diagText[0], 64) : '') +
    '答错先对号入座归到哪一类，再回对应环补，不盲目刷题。';
  const freqLabel = typeof k.examFreq === 'number'
    ? '考频' + k.examFreq + '/5' : (k.examFreq || '中') + '频考点';
  const mock = hardQ
    ? '限时仿真（自研仿真题，非真题·' + freqLabel + '）：3分钟独立完成「' +
      clipStudy(hardQ.stem, 56) + '」，不看讲解；自评标准：' + clipStudy(hardQ.answer, 36) +
      '（' + clipStudy(hardQ.explanation, 56) + '）。超时或答错回方法环与错因环。'
    : '限时仿真（自研仿真题，非真题）：限时独立完成「' + k.name + '」进阶题并自评。';
  const details = {
    concept,
    formula: formula.length < 10 ? '「' + k.name + '」要点：' + formula : formula,
    method, reading, example, drill, variant, challenge, distractor,
    pitfall: pitfall.length < 10 ? '「' + k.name + '」易错：' + pitfall : pitfall,
    probe: probeDetail, errorcause, deep: deepDetail, apply, mock, review: reviewDetail,
  };
  return SUBRING_TYPES.map(({ type, label }) => ({
    id: sub.key + ':' + k.idx + '#' + type, kpId: sub.key + ':' + k.idx,
    key: sub.key, idx: k.idx, kpName: k.name, type, label,
    name: k.name + '·' + label, detail: details[type], prereqs: [], next: [],
  }));
}
const FINE = (() => {
  const nodes = new Map(); const byKp = new Map(); const abilityBySubject = new Map();
  SUBJECTS.forEach((sub) => sub.kps.forEach((k) => {
    const subs = deriveSubringsStudy(sub, k);
    subs.forEach((x) => nodes.set(x.id, x));
    byKp.set(sub.key + ':' + k.idx, subs);
  }));
  SUBJECTS.forEach((sub) => {
    if (!sub.kps.length) return;
    const names = [sub.kps[0].name,
      sub.kps[Math.floor(sub.kps.length / 2)].name,
      sub.kps[sub.kps.length - 1].name];
    const abs = ABILITY_TYPES.map(({ type, label }) => {
      const node = {
        id: sub.key + '#' + type, kpId: sub.key + ':ability', key: sub.key,
        idx: -1, kpName: sub.group + '·' + sub.subject, type, label,
        name: sub.group + '·' + sub.subject + '·' + label,
        detail: abilityDetailStudy(sub.subject, sub.group, label, names),
        kpTotal: sub.kps.length, prereqs: [], next: [],
      };
      nodes.set(node.id, node);
      return node;
    });
    abilityBySubject.set(sub.key, abs);
  });
  let edges = 0;
  const add = (from, to) => {
    if (!nodes.has(from) || !nodes.has(to) || nodes.get(to).prereqs.includes(from)) return;
    nodes.get(to).prereqs.push(from); nodes.get(from).next.push(to); edges += 1;
  };
  byKp.forEach((subs) => {
    for (let i = 0; i + 1 < subs.length; i++) add(subs[i].id, subs[i + 1].id);
  });
  CHAIN.nodes.forEach((n) => n.prereqs.forEach((p) => {
    const fromSubs = byKp.get(p); const toSubs = byKp.get(n.id);
    if (!fromSubs || !toSubs) return;
    const byType = {
      method: fromSubs[SUBRING_RANK.method], pitfall: fromSubs[SUBRING_RANK.pitfall],
      errorcause: fromSubs[SUBRING_RANK.errorcause], deep: fromSubs[SUBRING_RANK.deep],
      review: fromSubs[SUBRING_RANK.review],
    };
    add(byType.method.id, toSubs[0].id);
    add(byType.pitfall.id, toSubs[0].id);
    add(byType.errorcause.id, toSubs[0].id);
    add(byType.deep.id, toSubs[0].id);
    add(byType.review.id, toSubs[0].id);
  }));
  let cross = 0;
  (typeof CROSS_SUBJECT_EDGES !== 'undefined' ? CROSS_SUBJECT_EDGES : [])
    .forEach(([fk, fi, tk, ti]) => {
      const fromSubs = byKp.get(fk + ':' + fi);
      const toSubs = byKp.get(tk + ':' + ti);
      if (!fromSubs || !toSubs) return;
      const before = edges;
      add(fromSubs[SUBRING_RANK.deep].id, toSubs[0].id);
      if (edges > before) cross += 1;
    });
  let ability = 0;
  abilityBySubject.forEach((abs, key) => {
    const sub = SUBJECT_BY_KEY.get(key);
    const picks = [0, Math.floor(sub.kps.length / 4), Math.floor(sub.kps.length / 2),
      Math.floor((sub.kps.length * 3) / 4), sub.kps.length - 1, sub.kps.length - 1];
    abs.forEach((ab, i) => {
      const before = edges;
      add(byKp.get(key + ':' + picks[i])[SUBRING_RANK.review].id, ab.id);
      if (edges > before) ability += 1;
      if (i > 0) { const b2 = edges; add(abs[i - 1].id, ab.id); if (edges > b2) ability += 1; }
    });
  });
  const order = topoOrderStudy(nodes);
  return { nodes, byKp, abilityBySubject, order, edges, cross, ability };
})();
// abilityCounts: 全图状态计算时传入的每科已掌握数缓存，避免能力节点重扫全科。
function fineMasteredStudy(subId, abilityCounts) {
  if ((kpMastery[subId] ?? 0) >= 80) return true;
  const node = FINE.nodes.get(subId); if (!node) return false;
  if (node.type.startsWith('ability-')) {
    let mastered = abilityCounts ? abilityCounts.get(node.key) : undefined;
    if (mastered === undefined) {
      mastered = 0;
      for (let i = 0; i < (node.kpTotal || 0); i++) {
        if ((kpMastery[node.key + ':' + i] ?? 0) >= 80) mastered += 1;
      }
      if (abilityCounts) abilityCounts.set(node.key, mastered);
    }
    return node.kpTotal > 0 &&
      mastered / node.kpTotal >= ABILITY_THRESHOLDS[ABILITY_RANK[node.type]];
  }
  return (kpMastery[node.kpId] ?? 0) >= SUBRING_THRESHOLDS[SUBRING_RANK[node.type]];
}
// 状态图缓存：掌握度不变时 renderStudy 反复调用不再全图重算（10186 节点）。
// 所有掌握度写入都经 saveMastery()，在那里失效；返回的 Map 只读使用。
let fineStatusCache = null;
let chainStatusCache = null;
function fineStatusMap() {
  if (fineStatusCache) return fineStatusCache;
  const st = new Map();
  const abilityCounts = new Map();
  FINE.order.forEach((id) => {
    const n = FINE.nodes.get(id);
    if (fineMasteredStudy(id, abilityCounts)) st.set(id, 'mastered');
    else if (n.prereqs.every((p) => st.get(p) === 'mastered')) st.set(id, 'current');
    else st.set(id, 'locked');
  });
  fineStatusCache = st;
  return st;
}
function subringProgressStudy(kpId) {
  const subs = FINE.byKp.get(kpId) || [];
  return subs.filter((x) => fineMasteredStudy(x.id)).length;
}
function subringsHtml(sub, k) {
  const subs = FINE.byKp.get(sub.key + ':' + k.idx) || [];
  const st = fineStatusMap();
  let h = '<div class="subrings"><div class="subringhead"><b>细化十六环</b>' +
    '<span>概念 → 公式/要点 → 方法 → 审题拆解 → 例题示范 → 基础题型 → 变式训练 → 进阶题型 → 干扰项辨析 → 易错 → ' +
    '探针自检 → 错因归类 → 深挖迁移 → 综合应用 → 限时仿真 → 复测巩固，十六环都过这一环才算学透；' +
    '点「我会了」记子环进度</span></div>';
  subs.forEach((x, i) => {
    const s = st.get(x.id);
    h += '<div class="subring ' + s + '"><span class="subringnum">' + (i + 1) + '</span>' +
      '<div class="subringbody"><b>' + escStudy(x.label) + '</b>' +
      '<span class="chainbadge">' + CHAIN_STATUS_LABEL[s] + '</span>' +
      '<p>' + escStudy(x.detail) + '</p></div>' +
      '<button data-subring="' + escStudy(x.id) + '">' +
      (s === 'mastered' ? '已会 ✓' : '我会了') + '</button></div>';
  });
  return h + '</div>';
}
function bindSubrings(root) {
  root.querySelectorAll('[data-subring]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.subring;
      if ((kpMastery[id] ?? 0) >= 80) delete kpMastery[id];
      else kpMastery[id] = 100;
      const node = FINE.nodes.get(id);
      if (node && subringProgressStudy(node.kpId) === SUBRING_TYPES.length) {
        kpMastery[node.kpId] = Math.max(kpMastery[node.kpId] ?? 0, 80);
      }
      saveMastery(); renderStudy();
    };
  });
}

const KP_MASTERY_KEY = 'usbTutorKpMasteryV1';
function loadMastery() {
  try {
    const v = JSON.parse(localStorage.getItem(KP_MASTERY_KEY) || '{}');
    // 存档损坏/被改成数组或字符串时回落空对象，不让后续写入崩掉。
    return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  } catch (e) { return {}; }
}
let kpMastery = loadMastery();
function saveMastery() {
  fineStatusCache = null; chainStatusCache = null;
  try { localStorage.setItem(KP_MASTERY_KEY, JSON.stringify(kpMastery)); } catch (e) {}
}
function bumpMastery(id, ok) {
  const cur = kpMastery[id];
  kpMastery[id] = Math.max(0, Math.min(100, cur == null ? (ok ? 60 : 30) : cur + (ok ? 15 : -20)));
  saveMastery();
}
function chainStatusMap() {
  if (chainStatusCache) return chainStatusCache;
  const st = new Map();
  CHAIN.order.forEach((id) => {
    const n = CHAIN.nodes.get(id), m = kpMastery[id];
    if (m != null && m >= 80) st.set(id, 'mastered');
    else if (n.prereqs.every((p) => st.get(p) === 'mastered')) st.set(id, 'current');
    else st.set(id, 'locked');
  });
  chainStatusCache = st;
  return st;
}
function unmasteredAncestors(id) {
  const seen = new Set();
  (function walk(x) {
    (CHAIN.nodes.get(x) ? CHAIN.nodes.get(x).prereqs : []).forEach((p) => {
      if (!seen.has(p)) { seen.add(p); walk(p); }
    });
  })(id);
  return [...seen].filter((x) => (kpMastery[x] ?? 0) < 80)
    .sort((a, b) => CHAIN.pos.get(a) - CHAIN.pos.get(b));
}
function familyKeys(sub) { return CHAIN_FAMILIES[sub.subject] || [sub.key]; }
function jumpToNode(id) {
  const n = CHAIN.nodes.get(id); if (!n) return;
  curStage = n.group; curSubj = n.subject; curGrade = '全部年级'; curKpIdx = n.idx;
  renderStudy();
  const d = document.getElementById('kpDetail');
  if (d) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function bindChainJumps(root) {
  root.querySelectorAll('[data-chainjump]').forEach((b) => {
    b.onclick = () => jumpToNode(b.dataset.chainjump);
  });
}
const CHAIN_STATUS_LABEL = { mastered: '已掌握', current: '当前可学', locked: '未解锁' };
function renderChainMap(sub) {
  const box = document.getElementById('chainMap');
  if (!box) return;
  const keys = familyKeys(sub);
  const st = chainStatusMap();
  const fam = CHAIN.order.map((id) => CHAIN.nodes.get(id)).filter((n) => keys.includes(n.key))
    .sort((a, b) => (keys.indexOf(a.key) - keys.indexOf(b.key)) || (a.depth - b.depth) || (CHAIN.pos.get(a.id) - CHAIN.pos.get(b.id)));
  const counts = { mastered: 0, current: 0, locked: 0 };
  fam.forEach((n) => { counts[st.get(n.id)] += 1; });
  const curId = sub.key + ':' + curKpIdx;
  const next5 = CHAIN.order.map((id) => CHAIN.nodes.get(id)).filter((n) => keys.includes(n.key) && st.get(n.id) === 'current').slice(0, 5);
  let h = '<div class="chainbox"><div class="chainhead"><b>知识链地图 · ' + escStudy(sub.subject) +
    '整链（' + keys.map((k) => { const s = SUBJECT_BY_KEY.get(k); return s ? s.group : k; }).join(' → ') + '）</b>' +
    '<span>已掌握 ' + counts.mastered + ' · 当前可学 ' + counts.current + ' · 未解锁 ' + counts.locked +
    ' / 共 ' + fam.length + ' 环，每环细化概念/公式/方法/审题/例题/题型/变式/干扰项/易错/探针/错因/深挖/综合/仿真/复测 16 子环（本链 ' +
    (fam.length * 16) + ' 子环，全科 ' + FINE.nodes.size + ' 节点含能力素养环）。' +
    '学好前一环，后一环才好理解；点任意一环跳转。</span></div>';
  if (next5.length) {
    h += '<div class="chainnext"><span class="lab">按链顺序下一步：</span>' +
      next5.map((n, i) => '<button data-chainjump="' + n.id + '">' + (i + 1) + '. ' +
        escStudy(n.group + '·' + n.name) + '</button>').join('<span class="chainarrow">→</span>') + '</div>';
  }
  const abs = FINE.abilityBySubject.get(sub.key) || [];
  if (abs.length) {
    const fst = fineStatusMap();
    h += '<div class="chainnext"><span class="lab">' + escStudy(sub.group + '·' + sub.subject) +
      '能力素养环：</span>' + abs.map((ab) =>
      '<span class="chainbadge" title="' + escStudy(ab.detail) + '">' + escStudy(ab.label) +
      '·' + CHAIN_STATUS_LABEL[fst.get(ab.id)] + '</span>').join('<span class="chainarrow">→</span>') + '</div>';
  }
  let lastGroup = '';
  h += '<div class="chainlist">';
  fam.forEach((n) => {
    if (n.group !== lastGroup) { h += '<div class="chaingroup">' + escStudy(n.group + ' · ' + n.subject) + '</div>'; lastGroup = n.group; }
    const s = st.get(n.id), m = kpMastery[n.id];
    h += '<button class="chainnode ' + s + (n.id === curId ? ' sel' : '') + '" data-chainjump="' + n.id + '">' +
      '<span class="chaindot"></span><span class="chainname">' + escStudy(n.name) +
      '<small>' + escStudy(n.grade) + ' · 第 ' + (n.depth + 1) + ' 层 · 后面连着 ' +
      (CHAIN.downstream.get(n.id) ? CHAIN.downstream.get(n.id).size : 0) + ' 环 · 子环 ' +
      subringProgressStudy(n.id) + '/16' +
      (m != null ? ' · 掌握度 ' + m : '') + '</small></span>' +
      '<span class="chainbadge">' + CHAIN_STATUS_LABEL[s] + '</span></button>';
  });
  h += '</div></div>';
  box.innerHTML = h;
  bindChainJumps(box);
}
function chainDetailHtml(sub, k) {
  const id = sub.key + ':' + k.idx;
  const n = CHAIN.nodes.get(id);
  const st = chainStatusMap();
  const anc = unmasteredAncestors(id);
  const direct = n.prereqs.map((p) => CHAIN.nodes.get(p)).filter(Boolean);
  let h = '<div class="chainpos">知识链：第 ' + (n.depth + 1) + ' 层 · ' + CHAIN_STATUS_LABEL[st.get(id)] +
    ' · 后面连着 ' + (CHAIN.downstream.get(id) ? CHAIN.downstream.get(id).size : 0) + ' 环' +
    (kpMastery[id] != null ? ' · 掌握度 ' + kpMastery[id] : '') + '</div>';
  if (direct.length) {
    h += '<div class="kplinks"><span class="lab">前置环：</span>' + direct.map((p) =>
      '<button data-chainjump="' + p.id + '">' + escStudy(p.group + '·' + p.name) +
      '（' + CHAIN_STATUS_LABEL[st.get(p.id)] + '）</button>').join('') + '</div>';
  }
  if (anc.length) {
    const first = CHAIN.nodes.get(anc[0]);
    h += '<div class="chainwarn">前置还没掌握，直接学这一环会吃力。先补链上最早一环：<b>' +
      escStudy(first.group + '·' + first.subject + '·' + first.name) + '</b>（共 ' + anc.length +
      ' 环待补，按链顺序补）。<button data-chainjump="' + first.id + '">一键去补这一环</button></div>';
  }
  const nexts = n.next.map((x) => CHAIN.nodes.get(x)).filter(Boolean).slice(0, 4);
  if (nexts.length) {
    h += '<div class="kplinks"><span class="lab">学好它解锁：</span>' + nexts.map((p) =>
      '<button data-chainjump="' + p.id + '">' + escStudy(p.group + '·' + p.name) + '</button>').join('') + '</div>';
  }
  return h;
}

const QUESTIONS = {}; // 旧单题演示已由全学科题库替代，保留空对象兼容旧引用
let curStage = '初中', curSubj = '数学', curGrade = '全部年级', curKpIdx = 0;
let answered = false;
let practiceState = null; // {list,pos,score,doneCurrent}
let deepStack = [];

function subjLabel() { return curStage === curSubj ? curSubj : curStage + '·' + curSubj; }
function curSubject() {
  return SUBJECT_BY_GROUP_NAME.get(curStage + '|' + curSubj)
    || SUBJECTS.find((s) => s.group === curStage) || SUBJECTS[0];
}
function filteredKps(sub) {
  // 高三 = 高考总复习：显示本学科全部知识点（标高三的是高三新课/选必，
  // 其余是高一高二内容的一轮复习），不让高三学生选了年级却没内容。
  if (curGrade === '高三' && sub.group === '高中') return sub.kps.slice();
  return sub.kps.filter((k) => curGrade === '全部年级' || k.grade === curGrade);
}
function examFreqLabel(v) {
  if (typeof v === 'number') return '考频 ' + v + '/5';
  return v ? v + '频考点' : '';
}
function chips(id, items, cur, fn) {
  const box = document.getElementById(id); box.innerHTML = '';
  items.forEach((s) => {
    const b = document.createElement('button'); b.textContent = s;
    if (s === cur) b.classList.add('on');
    b.onclick = () => fn(s); box.appendChild(b);
  });
}

function renderStudy() {
  const sub = curSubject(); curSubj = sub.subject;
  if (curGrade !== '全部年级' && !sub.grades.includes(curGrade)) curGrade = '全部年级';
  const stats = document.getElementById('studyStats');
  if (stats) {
    stats.innerHTML =
      '<span>全学科 <b>' + STUDY_TOTALS.subjects + '</b> 科</span>' +
      '<span>知识点 <b>' + STUDY_TOTALS.kps + '</b></span>' +
      '<span>练习题 <b>' + STUDY_TOTALS.questions + '</b></span>' +
      '<span>探针 <b>' + STUDY_TOTALS.probes + '</b></span>' +
      '<span>深挖节点 <b>' + STUDY_TOTALS.deep + '</b></span>' +
      '<span>知识链节点 <b>' + FINE.nodes.size + '</b></span>' +
      '<span>' + escStudy(subjLabel()) + '：' + sub.kps.length + ' 知识点 / ' +
      sub.questions.length + ' 题 / ' + sub.probes.length + ' 探针</span>';
  }
  chips('stageChips', STUDY_GROUPS, curStage, (s) => {
    curStage = s;
    const names = CURRICULUM[s].subjects;
    if (!names.includes(curSubj)) curSubj = names[0];
    curKpIdx = -1; renderStudy();
  });
  chips('subjChips', CURRICULUM[curStage].subjects, curSubj, (s) => {
    curSubj = s; curKpIdx = -1; renderStudy();
  });
  chips('gradeChips', ['全部年级'].concat(sub.grades), curGrade, (g) => {
    curGrade = g; curKpIdx = -1; renderStudy();
  });
  const list = filteredKps(sub);
  if (!list.some((k) => k.idx === curKpIdx)) curKpIdx = list.length ? list[0].idx : 0;
  renderUnits(sub, list);
  renderChainMap(sub);
  renderKpDetail(sub);
  resetPracticeIntro(sub);
  const rc = document.getElementById('rootcause');
  rc.className = 'rootcause'; rc.innerHTML = ''; rc.dataset.legacy = '';
  const db = document.getElementById('deepBox');
  if (db) { db.className = 'deepbox'; db.innerHTML = ''; }
  deepStack = [];
  const nb = document.getElementById('nextQBtn');
  if (nb) nb.textContent = '下一题（本知识点练习）';
}

function renderUnits(sub, list) {
  const box = document.getElementById('units');
  let h = '', lastHead = '';
  if (curGrade === '高三' && sub.group === '高中') {
    h += '<div class="unithead">高三 · 高考总复习（本学科全部 ' + list.length +
      ' 个知识点：标「高三」的是高三内容，其余按原年级标注做一轮复习）</div>';
  }
  list.forEach((k) => {
    const head = ((curGrade === '全部年级' || curGrade === '高三') ? k.grade + ' · ' : '') + k.semester + ' · ' + k.unit;
    if (head !== lastHead) { h += '<div class="unithead">' + escStudy(head) + '</div>'; lastHead = head; }
    h += '<button class="unit' + (k.idx === curKpIdx ? ' on' : '') + '" data-kp="' + k.idx + '">' +
      '<span>' + escStudy(k.name) +
      '<span class="kpmeta">' + escStudy(k.grade + ' ' + k.semester) + ' · 5题 · 2探针' +
      (examFreqLabel(k.examFreq) ? ' · ' + examFreqLabel(k.examFreq) : '') + '</span></span>' +
      '<small>' + (k.idx === curKpIdx ? '讲解中' : '看讲解') + '</small></button>';
  });
  box.innerHTML = h || '<p class="sub">该年级暂无知识点。</p>';
  box.querySelectorAll('[data-kp]').forEach((b) => {
    b.onclick = () => selectKp(+b.dataset.kp, true);
  });
}

function selectKp(idx, scroll) {
  const sub = curSubject();
  if (!sub.kps[idx]) return;
  curKpIdx = idx;
  if (curGrade !== '全部年级' && curGrade !== '高三' && sub.kps[idx].grade !== curGrade) curGrade = sub.kps[idx].grade;
  renderStudy();
  if (scroll) {
    const d = document.getElementById('kpDetail');
    if (d && window.innerWidth <= 900) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function deepButtons(sub, nodes) {
  if (!nodes.length) return '';
  return '<div class="kplinks"><span class="lab">公式/概念深挖：</span>' +
    nodes.map((d) => '<button class="dd" data-deep="' + escStudy(d.id) + '">' +
      escStudy(d.title) + '</button>').join('') + '</div>';
}
function bindDeepButtons(root, sub) {
  root.querySelectorAll('[data-deep]').forEach((b) => {
    b.onclick = () => openDeep(sub, b.dataset.deep, true);
  });
  root.querySelectorAll('[data-jumpkp]').forEach((b) => {
    b.onclick = () => selectKp(+b.dataset.jumpkp, true);
  });
}


// k12-kg 对照补强（阶梯卡 + 3D几何互动，自研Canvas等轴投影）
function k12SupplementHtml(sub,k){
  const sup=(typeof K12KG_SUPPLEMENT!=='undefined')?K12KG_SUPPLEMENT:null;
  if(!sup) return '';
  let h='';
  const ladders=(sup.ladders||[]).filter(x=>x.mapsTo[0]===sub.key&&x.mapsTo[1]===k.idx);
  if(ladders.length){
    h+='<div class="k12box"><b>阶梯补强 · '+escStudy(sub.subject)+'</b>'+
      ladders.map(x=>'<p>▸ <b style="display:inline;font-size:14px">'+escStudy(x.title)+'</b>：过关标准——'+escStudy(x.check)+'</p>').join('')+'</div>';
  }
  const geos=(sup.geo3d||[]).filter(x=>x.mapsTo[0]===sub.key&&x.mapsTo[1]===k.idx);
  geos.forEach((g,i)=>{
    h+='<div class="k12box"><b>3D几何互动 · '+escStudy(g.title)+'</b><p>'+escStudy(g.why)+'。拖动滑杆看变化：</p>'+
      '<canvas class="geo3d" data-scene="'+g.scene+'" width="520" height="300"></canvas>'+
      '<input type="range" class="geo3dRange" min="0" max="100" value="50"></div>';
  });
  return h;
}
function drawGeo3d(cv,t){
  const ctx=cv.getContext('2d');const W=cv.width,H=cv.height;
  ctx.fillStyle='#101820';ctx.fillRect(0,0,W,H);
  const scene=cv.dataset.scene;
  const proj=(x,y,z)=>[W/2+(x-z)*62,H/2+(x+z)*30-y*62];
  const line=(a,b,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w||2;ctx.beginPath();const p=proj(...a),q=proj(...b);ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();};
  const poly=(pts,fill,stroke)=>{ctx.beginPath();pts.forEach((a,i)=>{const p=proj(...a);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}};
  ctx.fillStyle='#e6e9ee';ctx.font='15px sans-serif';
  if(scene==='conic'){
    // 圆锥 + 截面圆随 t 升降、倾斜
    const apex=[0,1.6,0];
    for(let i=0;i<24;i++){const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;
      poly([apex,[Math.cos(a)*1.3,-1.2,Math.sin(a)*1.3],[Math.cos(b)*1.3,-1.2,Math.sin(b)*1.3]],'rgba(91,140,255,.18)','rgba(91,140,255,.35)');}
    const y=-1+ t*2.2, tilt=(t-0.5)*1.1, r=Math.max(.15,1.3*(1.6-y)/2.8);
    ctx.beginPath();
    for(let i=0;i<=40;i++){const a=i/40*Math.PI*2;const p=proj(Math.cos(a)*r,y+Math.cos(a)*tilt*.45,Math.sin(a)*r);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}
    ctx.strokeStyle='#ffb454';ctx.lineWidth=3;ctx.stroke();
    ctx.fillText(t<0.35?'截面接近圆':t<0.7?'截面是椭圆':'倾斜加大→抛物线/双曲线方向',16,26);
  }else if(scene==='sphere'){
    ctx.beginPath();ctx.arc(W/2,H/2,118,0,Math.PI*2);ctx.strokeStyle='rgba(91,140,255,.8)';ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.ellipse(W/2,H/2,118,36,0,0,Math.PI*2);ctx.strokeStyle='rgba(91,140,255,.45)';ctx.stroke();
    const c=[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]];
    [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(e=>line(c[e[0]],c[e[1]],'#e6e9ee',2));
    line(c[0],c[6],'#ffb454',3);
    ctx.fillText('橙线=体对角线，外接球半径 R=√3/2·a（a为棱长）',16,26);
  }else if(scene==='views'){
    const c=[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]];
    poly([c[4],c[5],c[6],c[7]],'rgba(91,140,255,.35)','#e6e9ee');
    poly([c[1],c[2],c[6],c[5]],'rgba(255,180,84,.30)','#e6e9ee');
    poly([c[2],c[3],c[7],c[6]],'rgba(120,220,160,.28)','#e6e9ee');
    [[0,1],[3,0],[0,4]].forEach(e=>line(c[e[0]],c[e[1]],'rgba(230,233,238,.6)',1.5));
    const labels=['俯视图（上面）','左视图（侧面）','主视图（正面）'];
    ctx.fillText(labels[Math.min(2,Math.floor(t*3))]+'：长对正、高平齐、宽相等',16,26);
  }else{ // section 正方体截面
    const c=[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]];
    [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(e=>line(c[e[0]],c[e[1]],'rgba(230,233,238,.75)',2));
    const d=-1.6+t*3.2; // 截面 x+y+z=d 与棱求交
    const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const pts=[];
    edges.forEach(e=>{const a=c[e[0]],b=c[e[1]];const sa=a[0]+a[1]+a[2]-d,sb=b[0]+b[1]+b[2]-d;
      if(sa===0)pts.push(a); else if(sa*sb<0){const u=sa/(sa-sb);pts.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]);}});
    const uniq=[];pts.forEach(p=>{if(!uniq.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<1e-6))uniq.push(p);});
    if(uniq.length>=3){
      const cen=[0,1,2].map(i=>uniq.reduce((s,p)=>s+p[i],0)/uniq.length);
      uniq.sort((a,b)=>Math.atan2(a[1]-cen[1],a[0]-cen[0])-Math.atan2(b[1]-cen[1],b[0]-cen[0]));
      poly(uniq,'rgba(255,180,84,.55)','#ffb454');
    }
    ctx.fillText('截面是'+uniq.length+'边形（拖动滑杆，3→4→5→6边）',16,26);
  }
}
function bindGeo3d(root){
  root.querySelectorAll('.geo3d').forEach(cv=>{
    drawGeo3d(cv,0.5);
    const box=cv.closest('.k12box');const range=box?box.querySelector('.geo3dRange'):null;
    if(range)range.oninput=()=>drawGeo3d(cv,range.value/100);
  });
}

function renderKpDetail(sub) {
  const k = sub.kps[curKpIdx];
  const box = document.getElementById('kpDetail');
  if (!k || !box) return;
  const prereqs = k.prereqs.map((i) => sub.kps[i]).filter(Boolean);
  box.innerHTML =
    '<div class="crumb">' + escStudy(subjLabel() + ' · ' + k.grade + ' ' +
      k.semester + ' · ' + k.unit) + '</div>' +
    '<h3>' + escStudy(k.name) + '</h3>' +
    '<p>' + escStudy(k.summary) + '</p>' +
    (k.formula ? '<div class="formulabox"><b>公式 / 要点</b>' + escStudy(k.formula) + '</div>' : '') +
    (prereqs.length
      ? '<div class="kplinks"><span class="lab">前置知识点：</span>' +
        prereqs.map((p) => '<button data-jumpkp="' + p.idx + '">' + escStudy(p.name) + '</button>').join('') + '</div>'
      : '') +
    chainDetailHtml(sub, k) +
    subringsHtml(sub, k) +
    k12SupplementHtml(sub, k) +
    deepButtons(sub, sub.deepByKp[k.idx] || []) +
    '<button class="startpractice" id="startPracticeBtn">开始练习（本知识点 5 题）</button>';
  bindDeepButtons(box, sub); bindChainJumps(box); bindSubrings(box); bindGeo3d(box);
  document.getElementById('startPracticeBtn').onclick = () => startPractice(true);
}

// ---------- 练习：每知识点 5 题 ----------
function resetPracticeIntro(sub) {
  practiceState = null; answered = false;
  const k = sub.kps[curKpIdx];
  const qs = sub.questionsByKp[curKpIdx] || [];
  const counts = {};
  qs.forEach((q) => { counts[q.type] = (counts[q.type] || 0) + 1; });
  const desc = Object.keys(counts).map((t) => Q_TYPE_NAMES[t] + ' ' + counts[t]).join(' · ');
  document.getElementById('practice').innerHTML =
    '<div class="qmeta"><span>「' + escStudy(k ? k.name : '') + '」练习</span><span>共 ' + qs.length + ' 题</span></div>' +
    '<div class="stem">' + escStudy(desc) + '。选择题点选判分，填空/解答先自己写，再看参考答案自评；答错会进探针刨根问底。</div>' +
    '<div class="qactions"><button class="primary" id="practiceStartBtn">开始做这 5 题</button></div>';
  document.getElementById('feedback').innerHTML = '';
  document.getElementById('practiceStartBtn').onclick = () => startPractice(true);
}

function startPractice(scroll) {
  const sub = curSubject();
  const list = (sub.questionsByKp[curKpIdx] || []).slice()
    .sort((a, b) => a.difficulty - b.difficulty);
  practiceState = { list, pos: 0, score: 0, doneCurrent: false };
  const rc = document.getElementById('rootcause');
  rc.className = 'rootcause'; rc.innerHTML = '';
  renderQuestion();
  if (scroll) {
    document.getElementById('practice').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderQuestion() {
  const st = practiceState; if (!st) return;
  const q = st.list[st.pos];
  st.doneCurrent = false; answered = false;
  document.getElementById('feedback').innerHTML = '';
  const box = document.getElementById('practice');
  let h = '<div class="qmeta"><span>第 ' + (st.pos + 1) + ' / ' + st.list.length + ' 题 · ' +
    Q_TYPE_NAMES[q.type] + ' · ' + (DIFF_LABELS[q.difficulty] || '') + '档</span>' +
    '<span>已答对 ' + st.score + ' 题</span></div>' +
    '<div class="stem">' + escStudy(q.stem) + '</div>';
  if (q.type === 'choice') {
    h += '<div class="opts">' + q.options.map((o, i) =>
      '<button data-i="' + i + '">' + 'ABCD'[i] + '. ' + escStudy(o) + '</button>').join('') + '</div>';
  } else {
    h += '<textarea id="fillAnswer" placeholder="先在这里写下你的答案/解题过程，再看参考答案"></textarea>' +
      '<div class="qactions"><button class="primary" id="showAnswerBtn">显示参考答案</button></div>' +
      '<div id="answerSlot"></div>';
  }
  box.innerHTML = h;
  if (q.type === 'choice') {
    box.querySelectorAll('.opts button').forEach((b) => {
      b.onclick = () => answerChoice(q, +b.dataset.i);
    });
  } else {
    document.getElementById('showAnswerBtn').onclick = () => showReference(q);
  }
}

function hooks() { return window.__tutorHooks || {}; }
function recordResult(q, ok) {
  const st = practiceState;
  st.doneCurrent = true; answered = true;
  if (ok) st.score += 1;
  bumpMastery(curSubject().key + ':' + curKpIdx, ok);
  const hk = hooks();
  if (hk.adapt) hk.adapt(ok);
  if (hk.autoTask) hk.autoTask('practice');
  if (!ok && hk.addMistake) {
    const sub = curSubject(), k = sub.kps[curKpIdx];
    const choiceQ = q.type === 'choice' ? q
      : (sub.questionsByKp[curKpIdx].find((x) => x.type === 'choice') || q);
    hk.addMistake(q.stem, curStage + '·' + curSubj, k.name,
      '练习答错 → 探针刨根问底定位根源 → 明天复测',
      { q: '复测：' + choiceQ.stem, opts: choiceQ.options, ans: choiceQ.answerIndex });
  }
}

function feedbackHtml(q, ok, reveal) {
  let h = '<div class="why">' + (ok ? '答对了。' : '答错了。');
  if (reveal && q.explanation) h += escStudy(q.explanation);
  h += '</div>';
  if (reveal && q.hint) h += '<div class="hint"><b>根源提示：</b>' + escStudy(q.hint) + '</div>';
  return h;
}
function nextActions() {
  const st = practiceState;
  const last = st.pos >= st.list.length - 1;
  return '<div class="qactions"><button class="primary" id="nextInSetBtn">' +
    (last ? '看本组结果' : '下一题') + '</button></div>';
}
function bindNext() {
  const b = document.getElementById('nextInSetBtn');
  if (b) b.onclick = advancePractice;
}
function advancePractice() {
  const st = practiceState; if (!st) return;
  if (st.pos < st.list.length - 1) { st.pos += 1; renderQuestion(); return; }
  finishPractice();
}
function finishPractice() {
  const st = practiceState, sub = curSubject(), k = sub.kps[curKpIdx];
  const total = st.list.length;
  document.getElementById('practice').innerHTML =
    '<div class="qmeta"><span>「' + escStudy(k.name) + '」练习完成</span></div>' +
    '<div class="stem">答对 ' + st.score + ' / ' + total + ' 题。' +
    (st.score === total ? '这一知识点过关，可以进下一个。'
      : '答错的已收进错题本并定位根源，明天复测；也可以现在再练一遍。') + '</div>' +
    '<div class="qactions"><button id="retrySetBtn">再练一遍</button>' +
    '<button class="primary" id="nextKpBtn">下一个知识点</button></div>';
  document.getElementById('feedback').innerHTML = '';
  document.getElementById('retrySetBtn').onclick = () => startPractice(true);
  document.getElementById('nextKpBtn').onclick = () => {
    const next = sub.kps[curKpIdx + 1];
    if (next) selectKp(next.idx, true);
    else {
      document.getElementById('feedback').innerHTML =
        '<div class="why">已经是本科最后一个知识点，换个学科或年级继续。</div>';
    }
  };
  practiceState = null;
}

function answerChoice(q, i) {
  const st = practiceState;
  if (!st || st.doneCurrent) return;
  const ok = i === q.answerIndex;
  const box = document.getElementById('practice');
  box.querySelectorAll('.opts button').forEach((x, j) => {
    if (j === q.answerIndex) x.classList.add('right');
    else if (j === i && !ok) x.classList.add('wrong');
    x.disabled = true;
  });
  recordResult(q, ok);
  const fb = document.getElementById('feedback');
  if (ok) {
    fb.innerHTML = feedbackHtml(q, true, true) + nextActions(); bindNext();
  } else {
    fb.innerHTML = '<div class="why">答错了——先不公布解析，我们刨根问底，看看到底卡在哪一层。</div>';
    startProbes(q, () => {
      fb.innerHTML = feedbackHtml(q, false, true) + nextActions(); bindNext();
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
}

function showReference(q) {
  const slot = document.getElementById('answerSlot');
  if (!slot || slot.innerHTML) return;
  slot.innerHTML = '<div class="answerbox"><b>参考答案：</b>' + escStudy(q.answer) +
    (q.explanation ? '\n<b>解析：</b>' + escStudy(q.explanation) : '') + '</div>' +
    '<div class="qactions"><span style="align-self:center;font-weight:700">对照自评：</span>' +
    '<button class="good" id="selfRightBtn">我答对了</button>' +
    '<button class="bad" id="selfWrongBtn">我答错了</button></div>';
  document.getElementById('showAnswerBtn').disabled = true;
  document.getElementById('selfRightBtn').onclick = () => selfRate(q, true);
  document.getElementById('selfWrongBtn').onclick = () => selfRate(q, false);
}
function selfRate(q, ok) {
  const st = practiceState;
  if (!st || st.doneCurrent) return;
  recordResult(q, ok);
  const fb = document.getElementById('feedback');
  if (ok) {
    fb.innerHTML = feedbackHtml(q, true, false) + nextActions(); bindNext();
  } else {
    fb.innerHTML = '<div class="why">已记入错题本。再用探针确认一下根源卡在哪一层。</div>';
    startProbes(q, () => {
      fb.innerHTML = feedbackHtml(q, false, true) + nextActions(); bindNext();
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
}

// ---------- 探针刨根问底：该知识点 2 道探针 + 根源结论 ----------
function startProbes(q, onDone) {
  const sub = curSubject(), k = sub.kps[curKpIdx];
  const probes = sub.probesByKp[curKpIdx] || [];
  const box = document.getElementById('rootcause');
  box.dataset.legacy = '';
  let pos = 0;
  const results = [];
  function renderProbe(msg) {
    const p = probes[pos];
    box.className = 'rootcause open';
    if (!p) { renderConclusion(); return; }
    box.innerHTML = '<h4>刨根问底</h4>' +
      '<div class="chain">' + escStudy(subjLabel() + ' · ' + k.name) +
      ' › 原题答错 › <b>探针第 ' + (pos + 1) + ' 层</b></div>' +
      (msg ? '<p>' + msg + '</p>' : '') +
      '<div class="probeprog">探针 ' + (pos + 1) + ' / ' + probes.length + '（定位终极原因，不计分）</div>' +
      '<p>' + escStudy(p.stem) + '</p>' +
      '<div class="opts">' + p.options.map((o, i) =>
        '<button data-i="' + i + '">' + 'ABCD'[i] + '. ' + escStudy(o) + '</button>').join('') + '</div>' +
      '<button class="skip" id="probeSkip">先跳过（记入待补清单）</button>';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    box.querySelectorAll('.opts button').forEach((b) => {
      b.onclick = () => {
        const i = +b.dataset.i, ok = i === p.answerIndex;
        results.push({ probe: p, ok });
        box.querySelectorAll('.opts button').forEach((x, j) => {
          if (j === p.answerIndex) x.classList.add('right');
          else if (j === i && !ok) x.classList.add('wrong');
          x.disabled = true;
        });
        const note = [p.note, p.hint].filter(Boolean).join(' ');
        const div = document.createElement('div');
        div.innerHTML = '<div class="lesson"><p>' +
          (ok ? '这层是通的。' : '这层卡住了，这就是要补的根源之一。') +
          (note ? ' ' + escStudy(note) : '') + '</p></div>' +
          '<div class="qactions"><button class="primary" id="probeNextBtn">' +
          (pos < probes.length - 1 ? '下一道探针' : '看根源结论') + '</button></div>';
        box.appendChild(div);
        document.getElementById('probeNextBtn').onclick = () => { pos += 1; renderProbe(''); };
      };
    });
    document.getElementById('probeSkip').onclick = () => {
      box.innerHTML = '<h4>刨根问底</h4><p>已记入<b>待补清单</b>：本题连同「' +
        escStudy(k.name) + '」下次学习优先处理。</p>' +
        '<div class="qactions"><button class="primary" id="probeDoneBtn">回到练习看解析</button></div>';
      document.getElementById('probeDoneBtn').onclick = onDone;
    };
  }
  function renderConclusion() {
    const wrong = results.filter((r) => !r.ok);
    const prereqs = k.prereqs.map((i) => sub.kps[i]).filter(Boolean);
    const rootKp = probes.map((p) => p.rootIdx).find((i) => i >= 0 && i !== curKpIdx);
    let rootText;
    if (wrong.length === 0) {
      rootText = '两道探针都通，说明概念本身没问题，刚才多半是审题/跳步失误。回原题把步骤写全再核对。';
    } else {
      rootText = '探针定位：卡在「' + k.name + '」的' +
        (wrong.length === results.length ? '基础概念层' : '其中一层') +
        '。先补下面根源提示，再回原题重做，不要背答案。';
    }
    box.className = 'rootcause open';
    box.innerHTML = '<h4>刨根问底 · 根源结论</h4>' +
      '<div class="chain">' + escStudy(subjLabel() + ' · ' + k.name) +
      ' › 探针 ' + results.filter((r) => r.ok).length + '/' + results.length + ' 通过</div>' +
      '<p>' + escStudy(rootText) + '</p>' +
      (q.hint ? '<div class="lesson"><p><b>根源提示：</b>' + escStudy(q.hint) + '</p></div>' : '') +
      wrong.map((r) => {
        const note = [r.probe.note, r.probe.hint].filter(Boolean).join(' ');
        return note ? '<div class="lesson"><p>' + escStudy(note) + '</p></div>' : '';
      }).join('') +
      (rootKp != null && sub.kps[rootKp]
        ? '<div class="kplinks"><span class="lab">根源知识点：</span><button data-jumpkp="' +
          rootKp + '">' + escStudy(sub.kps[rootKp].name) + '</button></div>' : '') +
      (prereqs.length
        ? '<div class="kplinks"><span class="lab">先补前置：</span>' +
          prereqs.map((p) => '<button data-jumpkp="' + p.idx + '">' + escStudy(p.name) + '</button>').join('') + '</div>'
        : '') +
      deepButtons(sub, sub.deepByKp[curKpIdx] || []) +
      '<div class="qactions"><button class="primary" id="probeDoneBtn">回到练习看解析</button></div>';
    const chainAnc = unmasteredAncestors(sub.key + ':' + curKpIdx);
    if (chainAnc.length) {
      const rootNode = CHAIN.nodes.get(chainAnc[0]);
      const div = document.createElement('div');
      div.innerHTML = '<div class="lesson"><p><b>落到知识链上：</b>这一环前面还有 ' + chainAnc.length +
        ' 环没掌握，链上根源是「' + escStudy(rootNode.group + '·' + rootNode.subject + '·' + rootNode.name) +
        '」。按链顺序先补它，后面的才好理解。</p></div>' +
        '<div class="qactions"><button data-chainjump="' + rootNode.id + '">去补链上根源</button></div>';
      box.appendChild(div); bindChainJumps(div);
    }
    bindDeepButtons(box, sub);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    document.getElementById('probeDoneBtn').onclick = onDone;
  }
  renderProbe('');
}

// ---------- 深挖节点 ----------
function renderDeepText(sub, text) {
  return escStudy(text).replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (m, id, label) => {
    const node = sub.deepById[id];
    const text2 = label || (node ? node.title : id);
    return node
      ? '<button class="ddlink" data-deep="' + escStudy(id) + '">' + text2 + '</button>'
      : text2;
  });
}
function openDeep(sub, id, push) {
  const node = sub.deepById[id];
  const box = document.getElementById('deepBox');
  if (!node || !box) return;
  if (push && deepStack[deepStack.length - 1] !== id) deepStack.push(id);
  const secs = [['定义', node.definition], ['为什么成立', node.why],
    ['例子', node.example], ['常见误解', node.misconception]]
    .filter(([, t]) => t);
  const refs = (node.refs || []).map((r) => sub.deepById[r]).filter(Boolean);
  box.className = 'deepbox open';
  box.innerHTML = '<h4>深挖：' + escStudy(node.title) + '</h4>' +
    (node.formula ? '<div class="dformula">' + escStudy(node.formula) + '</div>' : '') +
    secs.map(([label, t]) => '<div class="sec"><b>' + label + '</b>' +
      renderDeepText(sub, t) + '</div>').join('') +
    (refs.length
      ? '<div class="kplinks"><span class="lab">相关深挖：</span>' +
        refs.map((r) => '<button class="dd" data-deep="' + escStudy(r.id) + '">' +
          escStudy(r.title) + '</button>').join('') + '</div>' : '') +
    '<div class="qactions">' +
    (deepStack.length > 1 ? '<button id="deepBackBtn">← 返回上一层</button>' : '') +
    '<button id="deepCloseBtn">关闭深挖</button></div>';
  bindDeepButtons(box, sub);
  const back = document.getElementById('deepBackBtn');
  if (back) back.onclick = () => {
    deepStack.pop();
    openDeep(sub, deepStack[deepStack.length - 1], false);
  };
  document.getElementById('deepCloseBtn').onclick = () => {
    box.className = 'deepbox'; box.innerHTML = ''; deepStack = [];
  };
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ---------- 入学诊断（目录演示，明确标注样品数据） ----------
function hashScore(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return 38 + (h % 53);
}
document.getElementById('diagBtn').onclick = () => {
  const sub = curSubject();
  const units = [...new Set(sub.kps.map((k) => k.unit))];
  const scored = units.map((u) => ({ u, v: hashScore(curStage + curSubj + u) }))
    .sort((a, b) => a.v - b.v);
  const avg = Math.round(scored.reduce((s, x) => s + x.v, 0) / scored.length);
  document.getElementById('report').style.display = 'block';
  document.getElementById('reportSub').textContent =
    subjLabel() + ' · 入学诊断（样品演示数据，按本科 ' + units.length +
    ' 个单元目录生成；真实掌握度以做题与复测结果为准）：综合掌握度 ' + avg;
  document.getElementById('heat').innerHTML = scored.slice(0, 8).map((x) =>
    '<div class="' + (x.v >= 75 ? 'g' : x.v >= 55 ? 'y' : 'r') + '"><b>' + x.v + '</b>' +
    escStudy(x.u) + '</div>').join('');
  document.getElementById('rank').innerHTML = '<b>薄弱环节排行：</b><br>' +
    scored.slice(0, 3).map((x, i) => (i + 1) + '. ' + escStudy(x.u) + '（掌握度 ' + x.v + '）' +
      '<span class="tag">' + (i === 0 ? '根源薄弱，先补前置' : i === 1 ? '错题集中：概念没吃透' : '公式/要点深挖最多') + '</span>').join('<br>') +
    '<br><b>刨根问底闭环：</b>练习答错 → 探针定位终极原因 → 根源讲解 → 变式/复测 → 回原题重做，复测通过才更新掌握度。';
  document.getElementById('plan').innerHTML = '<b>针对性补练计划（本周）：</b>先补「' +
    escStudy(scored[0].u) + '」基础 3 天（每天选 2 个知识点各做 5 题，答错走探针）→ 再练「' +
    escStudy(scored[1] ? scored[1].u : scored[0].u) + '」→ 周末单元复测更新掌握度。数据只存本机/U盘。';
  const famKeys = familyKeys(sub);
  const stMap = chainStatusMap();
  const weakChain = CHAIN.order.map((id) => CHAIN.nodes.get(id))
    .filter((n) => famKeys.includes(n.key) && stMap.get(n.id) !== 'mastered')
    .sort((a, b) => (CHAIN.downstream.get(b.id).size - CHAIN.downstream.get(a.id).size))
    .slice(0, 5);
  const planChain = CHAIN.order.map((id) => CHAIN.nodes.get(id))
    .filter((n) => famKeys.includes(n.key) && stMap.get(n.id) === 'current').slice(0, 5);
  document.getElementById('rank').innerHTML += '<br><b>薄弱按知识链排序（补它解锁最多）：</b><br>' +
    weakChain.map((n, i) => (i + 1) + '. ' + escStudy(n.group + '·' + n.name) +
      '（后面连着 ' + CHAIN.downstream.get(n.id).size + ' 环 · ' + CHAIN_STATUS_LABEL[stMap.get(n.id)] + '）').join('<br>');
  document.getElementById('plan').innerHTML += '<br><b>计划按知识链顺序：</b>' +
    (planChain.length ? planChain.map((n, i) => (i + 1) + '. ' + escStudy(n.group + '·' + n.name)).join(' → ')
      : '整链已掌握，换学科继续。');
  document.getElementById('report').scrollIntoView({ behavior: 'smooth' });
};

// 供首页同步、难度按钮与自测使用的接口
window.__studyOwnsPractice = true;
window.__studyNextQuestion = function () {
  if (practiceState && practiceState.doneCurrent) advancePractice();
  else if (!practiceState) startPractice(true);
  else document.getElementById('practice').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};
window.__studyAPI = {
  groups: STUDY_GROUPS,
  totals: STUDY_TOTALS,
  subjectsOf: (g) => CURRICULUM[g] ? CURRICULUM[g].subjects.slice() : [],
  gradesOf: (g) => CURRICULUM[g] ? CURRICULUM[g].grades.slice() : [],
  subjectInfo: (g, s) => {
    const sub = SUBJECT_BY_GROUP_NAME.get(g + '|' + s);
    return sub ? {
      key: sub.key, kps: sub.kps.length, questions: sub.questions.length,
      probes: sub.probes.length, deep: sub.deep.length, grades: sub.grades.slice(),
    } : null;
  },
  select: (g, s, grade) => {
    if (STUDY_GROUPS.includes(g)) curStage = g;
    if (s && CURRICULUM[curStage].subjects.includes(s)) curSubj = s;
    if (grade) curGrade = grade;
    curKpIdx = -1; renderStudy();
  },
  state: () => ({ stage: curStage, subject: curSubj, grade: curGrade, kpIdx: curKpIdx }),
  chain: () => ({
    nodes: CHAIN.nodes.size, order: CHAIN.order.length,
    edges: [...CHAIN.nodes.values()].reduce((a, n) => a + n.prereqs.length, 0),
  }),
  chainStatusOf: (id) => chainStatusMap().get(id),
  chainAncestors: (id) => unmasteredAncestors(id),
  chainPlan: (subject) => {
    const keys = CHAIN_FAMILIES[subject] || [];
    const st = chainStatusMap();
    return CHAIN.order.filter((id) => keys.includes(CHAIN.nodes.get(id).key) && st.get(id) === 'current').slice(0, 5);
  },
  fineChain: () => ({
    kpCount: FINE.byKp.size, nodes: FINE.nodes.size,
    order: FINE.order.length, edges: FINE.edges, cross: FINE.cross,
    ability: FINE.ability,
    abilityNodes: [...FINE.abilityBySubject.values()].reduce((a, x) => a + x.length, 0),
  }),
  abilityOf: (key) => (FINE.abilityBySubject.get(key) || []).map((x) => ({
    id: x.id, type: x.type, label: x.label, detail: x.detail,
    prereqs: x.prereqs.slice(),
  })),
  subringsOf: (kpId) => (FINE.byKp.get(kpId) || []).map((x) => ({
    id: x.id, type: x.type, label: x.label, detail: x.detail,
    prereqs: x.prereqs.slice(),
  })),
  fineStatusOf: (id) => fineStatusMap().get(id),
  setMastery: (id, v) => { kpMastery[id] = v; saveMastery(); renderStudy(); },
};
