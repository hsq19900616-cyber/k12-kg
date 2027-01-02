// 题目参数生成引擎：学习路径每知识点100题、教材每章40题。
// 预置题之外的新题由本引擎按种子确定性生成：同一种子每次打开题目相同，
// 数值题答案由程序算出可验算，概念题素材全部自编，不抄教材原文/真题原文。
// 口径：路径题 = 预置5题 + 生成95题 = 100题/知识点；教材题 = 预置2题 + 生成38题 = 40题/章。

import { hashSeed, makeRng, NAMES, PLACES, GOODS, fmt, gcd, frac, ri, pick, shuffle, numQ, txtQ, board4 } from './qe-helpers.js';
import { MATH_GENS2, PHYSICS_GENS2, CHEM_GENS2, BIO_GENS2, GEO_GENS2, CODE_GENS2 } from './qe-science.js';
import { CHINESE_GENS2, ENGLISH_GENS2, HISTORY_GENS2, POLITICS_GENS2 } from './qe-humanities.js';

// ---------- 概念题（用知识点要点/教材要点生成，材料完整进题干） ----------
// 题干包含本知识点/本章的要点原文或其变式，跨知识点天然不重复；
// 变式包括判断正误（改数字/换反义词/加否定）、挖空、排序、易错辨析、公式挖空。
function sentences(text) {
  return String(text || '').split(/[。；;]/).map((s) => s.trim()).filter((s) => s.length >= 6);
}
// 只用整词反义，单字反义会拼进复合词造乱码（先横后竖→后横后竖类）
const ANTONYMS = [['增加', '减少'], ['增大', '减小'], ['提高', '降低'], ['大于', '小于'], ['多于', '少于'],
  ['相同', '不同'], ['必须', '可以不'], ['全部', '部分'], ['总是', '从不'],
  ['上升', '下降'], ['扩大', '缩小'], ['提前', '推迟'], ['容易', '困难'], ['主要', '次要'], ['开始', '结束'],
  ['顺时针', '逆时针'], ['正比例', '反比例'], ['匀速', '变速']];
function mutateStatement(rng, text) {
  const kinds = [];
  if (/\d/.test(text)) kinds.push('num');
  for (const [a, b] of ANTONYMS) if (text.includes(a) || text.includes(b)) { kinds.push('ant'); break; }
  if (/不|没|无/.test(text)) kinds.push('negdel');
  if (/是|为|要|能|会|可以|应该|必须|需要/.test(text)) kinds.push('negadd');
  const kind = pick(rng, kinds);
  if (kind === 'num') {
    // 至少/不超过/约/序号语境改数字后仍可能为真，直接弃用该变式
    if (/至少|不超过|不低于|约|第\d/.test(text)) return text;
    return text.replace(/\d+(?:\.\d+)?/, (m) => {
      const v = parseFloat(m);
      const nv = v >= 10 ? v + pick(rng, [2, 5, 10, -2]) : v + pick(rng, [1, 2, 0.5]);
      return fmt(Math.max(0, nv));
    });
  }
  if (kind === 'ant') {
    const pairs = ANTONYMS.filter(([a, b]) => text.includes(a) || text.includes(b));
    const [a, b] = pick(rng, pairs);
    return text.includes(a) ? text.replace(a, b) : text.replace(b, a);
  }
  if (kind === 'negdel') {
    // 只删构成完整否定的不，避免「缺一不可→缺一可」类乱码
    for (const [a, b] of [['不能', '能'], ['不要', '要'], ['不会', '会'], ['不是', '是'], ['不需要', '需要'], ['不可以', '可以']]) {
      if (text.includes(a)) return text.replace(a, b);
    }
    return text;
  }
  // 加否定：是→不是；情态词加不，但避开能量/要求/要以等固定词与已有否定
  if (/(?<![不能])是/.test(text)) return text.replace(/(?<![不能])是/, '不是');
  const m = text.match(/(^|[^不可能性])(应该|必须|需要|可以|能|会|要)(?![量力源求以点不])/);
  if (m) return text.replace(m[0], m[1] + (m[2] === '必须' ? '不必' : '不' + m[2]));
  return text;
}
function clausesOf(points) {
  const out = [];
  for (const p of points) {
    for (const c of String(p).split(/[，,、：:]/)) {
      const t = c.trim();
      if (t.length >= 5) out.push(t);
    }
  }
  return out;
}
function keyChunks(text) {
  // 可挖空的关键词块：数字、引号内、公式符号串、系词后的名词性短语
  const chunks = [];
  const numRe = /\d+(?:\.\d+)?(?:%|倍|个|条|种|类|步|年|月|日|时|分|秒|米|克|元|度|°|²|³)?/g;
  let m;
  while ((m = numRe.exec(text))) chunks.push(m[0]);
  const quoteRe = /[“「]([^”」]{2,12})[”」]/g;
  while ((m = quoteRe.exec(text))) chunks.push(m[1]);
  const copRe = /(?:是|为|叫|称为|叫做|等于|表示)([^，。；、时后前]{2,6})/g;
  while ((m = copRe.exec(text))) chunks.push(m[1].trim());
  return [...new Set(chunks)].filter((c) => c && text.includes(c));
}
function isStatement(p) {
  // 名词短语碎片（如「凡尔赛—华盛顿体系」）不适合判断正误：须有谓词且长度足够
  return p.length >= 10 && /是|为|要|能|会|不|等于|表示|属于|叫做|称为|有|使|靠|用|按|先|再|把|被|应|须|可|得|成|到|于/.test(p);
}
function conceptGens(ctx) {
  const points = (ctx.points && ctx.points.length ? ctx.points : sentences(ctx.summary)).filter(Boolean);
  const stmtPoints = points.filter(isStatement);
  const label = [ctx.stage, ctx.grade, ctx.book].filter(Boolean).join('·');
  const ctxName = label ? label + '·' + ctx.name : ctx.name;
  const others = (ctx.otherPoints || []).filter(Boolean);
  const pitfalls = (ctx.pitfalls || []).filter(Boolean);
  const clauses = clausesOf(points);
  const gens = [];
  const judgeOpts = ['正确', '错误', '前半句对、后半句错', '前半句错、后半句对'];
  // 1 判断正误：要点原文（正确）
  gens.push((rng) => {
    if (!stmtPoints.length) return null;
    const p = pick(rng, stmtPoints);
    return txtQ(pick(rng, ['【' + ctxName + '】判断下列说法是否正确：「' + p + '」这一说法（　）','【' + ctxName + '】「' + p + '」——这句话对吗？（　）','【' + ctxName + '】有同学说：「' + p + '」，他的说法（　）','【' + ctxName + '】下列判断中，「' + p + '」属于（　）']), '正确',
      judgeOpts.filter((x) => x !== '正确'),
      '该说法与「' + ctx.name + '」的要点一致：' + p + '。',
      board4('①回忆「' + ctx.name + '」要点', '②逐词对照说法', '③与要点一致', '④判断为正确'));
  });
  // 2 判断正误：变式（错误）
  gens.push((rng) => {
    if (!stmtPoints.length) return null;
    const p = pick(rng, stmtPoints);
    const mut = mutateStatement(rng, p);
    if (mut === p) return null;
    return txtQ(pick(rng, ['【' + ctxName + '】判断下列说法是否正确：「' + mut + '」这一说法（　）','【' + ctxName + '】「' + mut + '」——这句话对吗？（　）','【' + ctxName + '】有同学说：「' + mut + '」，他的说法（　）','【' + ctxName + '】下列判断中，「' + mut + '」属于（　）']), '错误',
      judgeOpts.filter((x) => x !== '错误'),
      '原要点是「' + p + '」，题中说法改动了关键处，所以错误。',
      board4('①回忆原要点', '②找被改动的关键处', '③与原要点矛盾', '④判断为错误'));
  });
  // 3 挖空：要点挖关键词
  gens.push((rng) => {
    const p = pick(rng, points);
    const chunks = keyChunks(p);
    if (!chunks.length) return null;
    const chunk = pick(rng, chunks);
    const stem = pick(rng, ['补全「' + ctxName + '」的要点：「' + p.replace(chunk, '____') + '」横线处应填（　）','「' + ctxName + '」要点挖空：「' + p.replace(chunk, '____') + '」，空缺处是（　）','把「' + ctxName + '」的要点补完整：「' + p.replace(chunk, '____') + '」（　）']);
    const pool = [];
    for (const c of clauses) pool.push(...keyChunks(c));
    if (/^\d/.test(chunk)) {
      const v = parseFloat(chunk), suffix = chunk.replace(/^[\d.]+/, '');
      pool.push(fmt(v + 1) + suffix, fmt(v + 2) + suffix, fmt(Math.max(0, v - 1)) + suffix, fmt(v * 2) + suffix);
    }
    pool.push('条件', '方法', '结论', '单位', '顺序', '范围');
    // 数字挖空的干扰项须同单位后缀，避免 1948年/1948、20秒/1 这类等价多解
    const suffix = /^\d/.test(chunk) ? chunk.replace(/^[\d.]+/, '') : null;
    const wrongs = shuffle(rng, [...new Set(pool)].filter((x) => x !== chunk
      && (suffix === null || (/^\d/.test(x) && x.replace(/^[\d.]+/, '') === suffix)))).slice(0, 3);
    if (wrongs.length < 3) return null;
    return txtQ(stem, chunk, wrongs,
      '要点原文：' + p + '，横线处是「' + chunk + '」。',
      board4('①回忆要点原文', '②看横线前后搭配', '③锁定「' + chunk + '」', '④代回读通'));
  });
  // 4 要点归属：哪条是本知识点要点（题干带情境细节，错项为变式）
  {
    gens.push((rng) => {
      const p = pick(rng, points);
      const who = pick(rng, NAMES), place = pick(rng, PLACES), mins = ri(rng, 5, 55);
      const wrongs = [];
      let guard = 0;
      while (wrongs.length < 3 && guard++ < 60) {
        const src = pick(rng, points.concat(clauses));
        const mut = mutateStatement(rng, src);
        // 变式必须真改动，且不能是任一真要点/真分句，否则干扰项本身也对（多解）
        if (mut !== src && mut !== p && !wrongs.includes(mut) && !points.includes(mut) && !clauses.includes(mut)) wrongs.push(mut);
      }
      if (wrongs.length < 3) return null;
      return txtQ(who + '在' + place + '复习「' + ctxName + '」用了 ' + mins + ' 分钟，下列哪一项是这一知识点的核心要点？（　）',
        p, wrongs,
        '核心要点：' + p + '。其余选项改动了关键处。',
        board4('①回忆「' + ctx.name + '」要点', '②逐项对照', '③锁定本要点', '④其余改动了关键处'));
    });
    // 5 说法正误选择：正确项为本要点，错项为变式
    gens.push((rng) => {
      const p = pick(rng, points);
      const wrongs = [];
      let guard = 0;
      while (wrongs.length < 3 && guard++ < 60) {
        const src = pick(rng, points.concat(clauses));
        const mut = mutateStatement(rng, src);
        if (mut !== src && mut !== p && !wrongs.includes(mut) && !points.includes(mut) && !clauses.includes(mut)) wrongs.push(mut);
      }
      if (wrongs.length < 3) return null;
      return txtQ(pick(rng, ['关于「' + ctxName + '」，下列说法正确的是（　）','下列关于「' + ctxName + '」的说法中，正确的一项是（　）','复习「' + ctxName + '」时，哪种说法是对的？（　）']), p, wrongs,
        '正确要点：' + p + '。其余选项改动了关键数字/词语。',
        board4('①回忆要点', '②逐项找改动处', '③排除变式错项', '④选原要点'));
    });
    // 6 说法错误选择：错项为变式或易错点
    gens.push((rng) => {
      const p = pick(rng, points);
      const mut = mutateStatement(rng, p);
      if (mut === p) return null;
      const rights = shuffle(rng, stmtPoints.filter((c) => c !== p && c !== mut)).slice(0, 3);
      if (rights.length < 3) return null;
      return txtQ(pick(rng, ['关于「' + ctxName + '」，下列说法错误的是（　）','下列关于「' + ctxName + '」的说法中，错误的一项是（　）','复习「' + ctxName + '」时，哪种说法是错的？（　）']), mut, rights,
        '「' + mut + '」改动了原要点「' + p + '」，所以错误。',
        board4('①逐项对照要点', '②找被改动的一项', '③其余与要点一致', '④选错误项'));
    });
  }
  // 7 易错辨析
  if (pitfalls.length) {
    gens.push((rng) => {
      const pit = pick(rng, pitfalls);
      return txtQ(pick(rng, ['有同学这样理解「' + ctxName + '」：「' + pit + '」这种理解（　）','「' + ctxName + '」易错辨析：「' + pit + '」，这样想（　）']), '错误',
        judgeOpts.filter((x) => x !== '错误'),
        '这是常见误区。正确要点：' + points.join('；') + '。',
        board4('①识别误区说法', '②对照正确要点', '③两者矛盾', '④判断为错误'));
    });
  }
  // 8 排序：要点分句顺序
  if (clauses.length >= 3) {
    gens.push((rng) => {
      const p = pick(rng, points);
      const parts = String(p).split(/[，,；;]/).map((s) => s.trim()).filter((s) => s.length >= 5);
      if (parts.length < 3 || parts.length > 10) return null;
      const idx = parts.map((_, i) => i);
      const shuffled = shuffle(rng, idx);
      if (shuffled.every((v, i) => v === i)) return null;
      const labeled = shuffled.map((pi, li) => '①②③④⑤⑥⑦⑧⑨⑩'[li] + parts[pi]).join('；');
      const correct = shuffled.map((pi, li) => [pi, '①②③④⑤⑥⑦⑧⑨⑩'[li]]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('');
      const wrongs = [...new Set([correct.split('').reverse().join(''),
        correct.slice(1) + correct[0], correct[correct.length - 1] + correct.slice(0, -1)])]
        .filter((x) => x !== correct).slice(0, 3);
      if (wrongs.length < 3) return null;
      return txtQ(pick(rng, ['把「' + ctxName + '」要点的分句按原顺序排列：' + labeled + '。正确顺序是（　）','「' + ctxName + '」要点分句打乱如下：' + labeled + '。恢复原顺序应为（　）']),
        correct, wrongs,
        '要点原文：' + p + '，按原文顺序为 ' + correct + '。',
        board4('①回忆要点原文', '②看分句逻辑先后', '③逐个定位', '④顺序 ' + correct));
    });
  }
  // 9 公式挖空 / 公式判断
  if (ctx.formula) {
    gens.push((rng) => {
      const chunks = keyChunks(ctx.formula).concat(
        (ctx.formula.match(/[A-Za-zα-ω]+/g) || []));
      const uniq = [...new Set(chunks)].filter((c) => ctx.formula.includes(c));
      if (!uniq.length) return null;
      const chunk = pick(rng, uniq);
      const pool = (/%/.test(chunk) ? ['5%', '10%', '20%', '50%', '100%'] : ['x', 'y', 'a', 'b', 'n', '2', '3', '10', '100', 'π', 'S', 'V', 't', 'm'])
        .filter((x) => x !== chunk);
      return txtQ(pick(rng, ['补全「' + ctxName + '」的核心公式/关系：「' + ctx.formula.replace(chunk, '____') + '」横线处应填（　）','「' + ctxName + '」公式挖空：「' + ctx.formula.replace(chunk, '____') + '」，空缺处是（　）']),
        chunk, shuffle(rng, pool).slice(0, 3),
        '核心公式/关系：' + ctx.formula + '。',
        board4('①回忆公式', '②看符号含义', '③锁定「' + chunk + '」', '④代入数值验证'));
    });
    gens.push((rng) => {
      let mut = ctx.formula;
      if (/\d/.test(mut)) mut = mut.replace(/\d+/, (m) => String(parseInt(m, 10) + pick(rng, [1, 2, 10])));
      else if (/[+\-×÷=<>]/.test(mut)) mut = mut.replace(/[+\-×÷=<>]/, (m) => ({ '+': '-', '-': '+', '×': '÷', '÷': '×', '=': '≠', '<': '>', '>': '<' }[m]));
      else mut = mutateStatement(rng, ctx.formula);
      if (mut === ctx.formula) return null;
      return txtQ(pick(rng, ['判断下列公式/关系是否正确：「' + mut + '」是「' + ctxName + '」的核心公式/关系。这一说法（　）','有同学把「' + ctxName + '」的公式记成「' + mut + '」，他记对了吗？（　）']),
        '错误', judgeOpts.filter((x) => x !== '错误'),
        '正确公式/关系：' + ctx.formula + '。',
        board4('①回忆正确公式', '②找改动处', '③与原公式不符', '④判断为错误'));
    });
  }
  // 10 情境应用：用要点解决问题（每上下文最多1道，避免情境换皮）
  const scenarioGen = (rng) => {
    const p = pick(rng, points);
    const who = pick(rng, NAMES), place = pick(rng, PLACES);
    const task = pick(rng, ['做练习时卡住了', '给同桌讲解时说不清', '复习时总记混', '考试前想快速过一遍', '做错题订正时找不到原因']);
    const wrongs = ['只背结论，不理解方法和适用条件', '把相近概念混为一谈，不加区分', '跳过审题，直接套用记住的答案'];
    return txtQ(who + '在' + place + task + '，复习「' + ctxName + '」时正确做法是（　）',
      '先理解要点「' + p.slice(0, 36) + '」，再做题验证', wrongs,
      '先理解要点再做题：' + p + '。',
      board4('①先理解要点', '②再做题验证', '③错题回要点补', '④形成闭环'));
  };
  scenarioGen.cap = 1;
  gens.push(scenarioGen);
  return gens;
}

function subjectGens(ctx) {
  const s = ctx.subject || '';
  let gens = [];
  if (/数学|奥数/.test(s)) gens = MATH_GENS2;
  else if (/物理/.test(s)) gens = PHYSICS_GENS2;
  else if (/化学/.test(s)) gens = CHEM_GENS2;
  else if (/生物/.test(s)) gens = BIO_GENS2;
  else if (/地理/.test(s)) gens = GEO_GENS2;
  else if (/语文/.test(s)) gens = CHINESE_GENS2;
  else if (/英语/.test(s)) gens = ENGLISH_GENS2;
  else if (/历史/.test(s)) gens = HISTORY_GENS2;
  else if (/道德与法治|思想政治|政治/.test(s)) gens = POLITICS_GENS2;
  else if (/编程/.test(s)) gens = CODE_GENS2;
  return { subject: gens, concept: conceptGens(ctx) };
}

function normalizeStem(text) {
  return String(text || '')
    .replace(/\s+/g, '')
    .replace(/[（(]　[）)]/g, '()')
    .replace(/（/g, '(').replace(/）/g, ')')
    .replace(/，/g, ',').replace(/。/g, '.').replace(/：/g, ':')
    .replace(/；/g, ';').replace(/？/g, '?').replace(/！/g, '!');
}

// 生成 count 道题：level 梯度 基础40% / 中档40% / 提高20%，答案位置打匀，
// 题干级去重（规范化题干唯一，与选项无关）。种子为规范上下文键，
// 运行时与全量测试使用同一键，跨知识点/章的题干唯一性由全量测试枚举验证。
function generateQuestions(ctx, count) {
  const seed = ctx.seed || (ctx.stage + '|' + ctx.subject + '|' + ctx.name);
  const rng = makeRng(seed);
  const { subject, concept } = subjectGens(ctx);
  const out = [];
  const seen = new Set((ctx.excludeStems || []).map(normalizeStem));
  // 模板轮换顺序按种子打乱后循环，保证题型覆盖与情境变化
  const subjOrder = shuffle(rng, subject.map((_, i) => i));
  const concOrder = shuffle(rng, concept.map((_, i) => i));
  let subjPtr = 0, concPtr = 0, attempts = 0, conceptFails = 0;
  const genUse = new Map();
  // 答案位置：每4题一组打乱后均衡分布，不可预测（旧版 idx%4 严格循环、理科永远B/D）
  const targets = [];
  while (targets.length < count) targets.push(...shuffle(rng, [0, 1, 2, 3]));
  while (out.length < count && attempts < count * 600) {
    attempts++;
    const idx = out.length;
    const level = idx < count * 0.4 ? 0 : idx < count * 0.8 ? 1 : 2;
    // 概念题约占一半（绑本知识点内容），学科组合题占一半
    // 概念题连续失败（如要点太短变不出合格干扰项）时改用学科题补位，保证题量
    const useConcept = concept.length && ((idx % 2 === 0 && conceptFails < 10) || !subject.length);
    let gen;
    if (useConcept) { gen = concept[concOrder[concPtr % concOrder.length]]; concPtr++; }
    else if (subject.length) { gen = subject[subjOrder[subjPtr % subjOrder.length]]; subjPtr++; }
    else break;
    if (gen.cap && (genUse.get(gen) || 0) >= gen.cap) continue;
    // 每题独立子种子：同上下文不同题参数真变化，跨上下文由种子区分
    const qRng = makeRng(seed + '|' + idx + '|' + attempts);
    let q = null;
    try { q = gen(qRng, level, ctx); } catch (e) { q = null; }
    if (!q || !q.q || !q.options || q.options.length < 4) { if (useConcept) conceptFails++; continue; }
    // 模板变量未填充拦截：题干/选项/解析/板书出现 undefined/NaN/[object 一律弃题重生成
    if (/undefined|NaN|\[object/.test(JSON.stringify([q.q, q.options, q.why, q.board]))) continue;
    const opts = [...new Set(q.options.map(String))];
    if (opts.length < 4 || !opts.includes(String(q.answer))) continue;
    // 数值等价选项拦截（如 100% 与 100、2倍 与 2、1时 与 1 同时出现=多解）
    const numKey = (o) => {
      const t = o.trim();
      let m = t.match(/^(-?\d+(?:\.\d+)?)\s*(%|倍|个|时|度|°)?$/);
      if (m) return 'n' + String(parseFloat(m[1]) * (m[2] === '%' ? 0.01 : 1));
      m = t.match(/^(-?\d+)\s*[:/]\s*(-?\d+)$/); // 比/分数等值（46:45 与 92:90、1/2 与 2/4）
      if (m && parseFloat(m[2]) !== 0) return 'r' + String(Math.round(parseFloat(m[1]) / parseFloat(m[2]) * 1e9) / 1e9);
      return null;
    };
    const numKeys = opts.map(numKey).filter((k) => k !== null);
    if (new Set(numKeys).size !== numKeys.length) continue;
    // 量纲上限拦截：概率≤1、效率/浓度/百分率≤100%，超限选项直接弃题
    if (/概率/.test(q.q) && opts.some((o) => { const f = o.trim().match(/^(-?\d+)\/(-?\d+)$/); return f ? Math.abs(+f[1] / +f[2]) > 1 : (/^-?\d+(\.\d+)?$/.test(o.trim()) && Math.abs(parseFloat(o)) > 1); })) continue;
    if (/效率|浓度|城镇化率|覆盖率|普及率/.test(q.q) && opts.some((o) => /^-?\d+(\.\d+)?\s*%?$/.test(o.trim()) && parseFloat(o) > 100)) continue;
    // 小学数学不出现负数选项（气温情境除外）
    if (ctx.stage === '小学' && /数学/.test(ctx.subject || '') && !/气温|温度/.test(q.q)
      && opts.some((o) => /^-\d/.test(o.trim()))) continue;
    const stemKey = normalizeStem(q.q);
    if (!stemKey || seen.has(stemKey)) continue;
    seen.add(stemKey);
    const distractors = shuffle(qRng, opts.filter((o) => o !== String(q.answer))).slice(0, 3);
    const target = targets[idx];
    const options = [];
    let d = 0;
    for (let p = 0; p < 4; p++) options.push(p === target ? String(q.answer) : distractors[d++]);
    if (useConcept) conceptFails = 0;
    genUse.set(gen, (genUse.get(gen) || 0) + 1);
    out.push({
      q: q.q, options, a: target, why: q.why || '',
      board: (q.board && q.board.length >= 2) ? q.board : board4('①审题找条件', '②按要点推导', '③得出答案', '④检查'),
      level: ['基础', '中档', '提高'][level],
    });
  }
  return out;
}

function generateKpQuestions(ctx, count) {
  return generateQuestions(ctx, count == null ? 95 : count);
}
function generateChapterQuestions(ctx, count) {
  return generateQuestions(ctx, count == null ? 38 : count);
}

export { generateQuestions, generateKpQuestions, generateChapterQuestions, hashSeed, normalizeStem };
