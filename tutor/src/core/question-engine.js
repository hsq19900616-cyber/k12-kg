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

// ---------- 年级/知识点绑定（防超纲：一年级20以内加减法绝不出现追赶/速度题） ----------
function gradeOf(ctx) {
  const g = String(ctx.grade || '');
  const m = g.match(/([一二三四五六七八九])年级/);
  if (m) return '一二三四五六七八九'.indexOf(m[1]) + 1;
  if (/高一/.test(g)) return 10; if (/高二/.test(g)) return 11; if (/高三/.test(g)) return 12;
  const name = String(ctx.name || '');
  if (ctx.stage === '小学') {
    // 路径知识点无 grade 字段，按知识点本身定年级档
    const table = [
      [/20以内|拼音|字母与自然拼读|颜色与数字/, 1],
      [/100以内加减法|表内乘法|表内除法|有余数|家庭成员|动物与食物|笔画|偏旁/, 2],
      [/万以内|多位数乘法|多位数除法|长方形|be动词|人称代词|形近字|词语搭配|近义词/, 3],
      [/四则混合|小数的意义|平行四边形|一般现在时|现在进行时|标点|句式转换|修辞/, 4],
      [/小数乘除|分数的意义|分数加减|长方体|一般过去时|名词单复数|方位介词|段落大意|阅读理解/, 5],
      [/分数乘除|百分数|圆的|速度|应用题综合|一般将来时|特殊疑问句|比较级|情态动词|时间与日期|古诗|文言|成语|关联|习作|看图写话/, 6],
    ];
    for (const [re, gr] of table) if (re.test(name)) return gr;
    return 3;
  }
  if (ctx.stage === '初中') return 8;
  if (ctx.stage === '高中') return 11;
  return null;
}
function pmGens(ctx) {
  // 小学数学专用题型池：只按本知识点/章节主题出题，数值与情境贴年级
  const name = String(ctx.name || '');
  const N = (rng) => pick(rng, NAMES), P = (rng) => pick(rng, PLACES), G = (rng) => pick(rng, GOODS);
  const addSub = (max) => [
    (rng) => { const a = ri(rng, 2, max - 1), b = ri(rng, 1, max - a); return numQ(rng, N(rng) + '在' + P(rng) + '数' + G(rng) + '，先数了 ' + a + ' 个，又数了 ' + b + ' 个，一共数了（　）个。', a + b, [a + b + 1, a + b - 1, Math.abs(a - b)], a + '+' + b + '=' + (a + b) + '。', board4('①先数 ' + a + ' 个', '②又数 ' + b + ' 个', '③合起来用加法', '④' + a + '+' + b + '=' + (a + b))); },
    (rng) => { const a = ri(rng, 3, max), b = ri(rng, 1, a - 1); return numQ(rng, N(rng) + '有 ' + a + ' 个' + G(rng) + '，送给同桌 ' + b + ' 个，还剩（　）个。', a - b, [a - b + 1, a - b - 1, a + b], a + '-' + b + '=' + (a - b) + '。', board4('①原来 ' + a + ' 个', '②送出 ' + b + ' 个', '③求剩下用减法', '④' + a + '-' + b + '=' + (a - b))); },
    (rng) => { const a = ri(rng, 2, max - 2), s = ri(rng, a + 1, max); return numQ(rng, N(rng) + '在' + P(rng) + '做题：' + a + ' + （　） = ' + s + '，括号里应填（　）', s - a, [s - a + 1, s - a - 1, s + a], '用和减去一个加数：' + s + '-' + a + '=' + (s - a) + '。', board4('①和是 ' + s, '②已知加数 ' + a, '③' + s + '-' + a, '④得 ' + (s - a))); },
    (rng) => { const a = ri(rng, 2, max), b = ri(rng, 2, max); if (a === b) return null; const big = Math.max(a, b); return numQ(rng, N(rng) + '比较两个数：' + a + ' 和 ' + b + '，较大的数是（　）', big, [Math.min(a, b), big + 1, big - 1], '数位相同比个位，' + big + ' 更大。', board4('①看两个数', '②逐位比较', '③较大的在后面', '④是 ' + big)); },
  ];
  const place = (digits) => [
    (rng) => { const v = ri(rng, Math.pow(10, digits - 1), Math.pow(10, digits) - 1); const pos = ri(rng, 0, digits - 1); const d = Math.floor(v / Math.pow(10, pos)) % 10; const unit = ['个', '十', '百', '千', '万'][pos]; return numQ(rng, N(rng) + '读数 ' + v + '，这个数' + unit + '位上的数字是（　）', d, [d + 1, Math.max(0, d - 1), (d + 3) % 10], '从右往左数位：个、十、百、千、万，' + unit + '位上是 ' + d + '。', board4('①从右数数位', '②找到' + unit + '位', '③读出数字', '④是 ' + d)); },
    (rng) => { const a = ri(rng, Math.pow(10, digits - 1), Math.pow(10, digits) - 1); let b = ri(rng, Math.pow(10, digits - 1), Math.pow(10, digits) - 1); if (a === b) b += 7; return numQ(rng, '在' + P(rng) + '的计数器上比较 ' + a + ' 和 ' + b + '，较大的数是（　）', Math.max(a, b), [Math.min(a, b), Math.max(a, b) + 10, Math.max(a, b) - 10], '位数相同从最高位比起，较大的是 ' + Math.max(a, b) + '。', board4('①比位数', '②从最高位比', '③大的一方胜', '④是 ' + Math.max(a, b))); },
    (rng) => { const step = pick(rng, [1, 2, 5, 10]); const a = ri(rng, 10, Math.pow(10, digits) - step * 4); return numQ(rng, N(rng) + '按规律数数：' + a + '、' + (a + step) + '、' + (a + step * 2) + '、（　），括号里是（　）', a + step * 3, [a + step * 3 + step, a + step * 2, a + step * 4], '每次多 ' + step + '，下一个是 ' + (a + step * 3) + '。', board4('①看相邻差', '②每次加 ' + step, '③接着往后数', '④得 ' + (a + step * 3))); },
  ];
  const mulTable = [
    (rng) => { const a = ri(rng, 2, 9), b = ri(rng, 2, 9); return numQ(rng, N(rng) + '在' + P(rng) + '摆' + G(rng) + '，每行 ' + a + ' 个，摆了 ' + b + ' 行，一共（　）个。', a * b, [a * b + a, a * b - a, a + b], a + '×' + b + '=' + (a * b) + '，想乘法口诀。', board4('①每行 ' + a + ' 个', '②共 ' + b + ' 行', '③求总数用乘法', '④' + a + '×' + b + '=' + (a * b))); },
    (rng) => { const a = ri(rng, 2, 9), b = ri(rng, 2, 9); return numQ(rng, '计算 ' + a + ' × ' + b + ' = （　），' + N(rng) + '用口诀算得（　）', a * b, [a * b + b, a * (b + 1), a + b], '口诀：' + a + '乘' + b + '得' + (a * b) + '。', board4('①想口诀', '②' + a + '×' + b, '③得 ' + (a * b), '④检查')); },
    (rng) => { const a = ri(rng, 2, 9), b = ri(rng, 2, 9); return numQ(rng, N(rng) + '买 ' + b + ' 件' + G(rng) + '，每件 ' + a + ' 元，一共要付（　）元。', a * b, [a * b + a, a + b, a * b - b], '总价=单价×数量=' + a + '×' + b + '=' + (a * b) + ' 元。', board4('①单价 ' + a + ' 元', '②数量 ' + b + ' 件', '③相乘', '④付 ' + (a * b) + ' 元')); },
  ];
  const divTable = (rem) => [
    (rng) => { const b = ri(rng, 2, 9), q = ri(rng, 2, 9), r = rem ? ri(rng, 1, b - 1) : 0; const a = b * q + r; return numQ(rng, N(rng) + '把 ' + a + ' 个' + G(rng) + '平均分给 ' + b + ' 个小朋友，每人分得（　）个' + (rem ? '（余数先不管）' : '') + '。', q, [q + 1, q - 1, b], a + '÷' + b + '=' + q + (rem ? '……' + r : '') + '，想口诀求商。', board4('①平均分用除法', '②' + a + '÷' + b, '③想口诀', '④商是 ' + q)); },
    (rng) => { const b = ri(rng, 2, 9), q = ri(rng, 2, 9), r = ri(rng, 1, b - 1); const a = b * q + r; return numQ(rng, '计算 ' + a + ' ÷ ' + b + '，余数是（　）', r, [r + 1, Math.max(0, r - 1), b], a + '÷' + b + '=' + q + '……' + r + '，余数必须比除数小。', board4('①先求商 ' + q, '②' + b + '×' + q + '=' + (b * q), '③' + a + '-' + (b * q), '④余数 ' + r)); },
    (rng) => { const b = ri(rng, 2, 9), q = ri(rng, 3, 9); return numQ(rng, N(rng) + '在' + P(rng) + '做题：' + (b * q) + ' ÷ ' + b + ' = （　）', q, [q + 1, q - 1, b + q], '想口诀：' + b + '乘' + q + '得' + (b * q) + '，商是 ' + q + '。', board4('①想乘法口诀', '②' + b + '×' + q + '=' + (b * q), '③商是 ' + q, '④验算')); },
  ];
  const bigMul = (d1, d2) => [
    (rng) => { const a = ri(rng, Math.pow(10, d1 - 1) + 3, Math.pow(10, d1) - 1), b = ri(rng, Math.pow(10, d2 - 1) + 2, Math.pow(10, d2) - 1); return numQ(rng, N(rng) + '计算 ' + a + ' × ' + b + ' = （　）', a * b, [a * b + a, a * b - b, a * (b + 1)], a + '×' + b + '=' + (a * b) + '，注意数位对齐和进位。', board4('①先乘个位', '②再乘十位', '③对齐相加', '④得 ' + (a * b))); },
    (rng) => { const a = ri(rng, 12, 98), b = ri(rng, 3, 9); return numQ(rng, N(rng) + '买 ' + b + ' 盒' + G(rng) + '，每盒 ' + a + ' 个，一共（　）个。', a * b, [a * b + a, a + b, a * b - b], a + '×' + b + '=' + (a * b) + ' 个。', board4('①每盒 ' + a + ' 个', '②共 ' + b + ' 盒', '③相乘', '④共 ' + (a * b) + ' 个')); },
  ];
  const bigDiv = (dd) => [
    (rng) => { const b = dd === 1 ? ri(rng, 2, 9) : ri(rng, 12, 48), q = ri(rng, 12, 96), r = ri(rng, 0, b - 1); const a = b * q + r; return numQ(rng, N(rng) + '计算 ' + a + ' ÷ ' + b + '，商是（　）', q, [q + 1, q - 1, q + 10], a + '÷' + b + '=' + q + (r ? '……' + r : '') + '。', board4('①从最高位除起', '②试商', '③余数比除数小', '④商是 ' + q)); },
    (rng) => { const b = ri(rng, 3, 9), q = ri(rng, 21, 88); return numQ(rng, N(rng) + '把 ' + (b * q) + ' 本练习本平均分给 ' + b + ' 个班，每班分得（　）本。', q, [q + 1, q - 1, b * q], (b * q) + '÷' + b + '=' + q + ' 本。', board4('①平均分用除法', '②' + (b * q) + '÷' + b, '③得 ' + q, '④验算 ' + b + '×' + q)); },
  ];
  const fracOps = (op) => [
    (rng) => { const d = pick(rng, [4, 5, 6, 8, 10, 12]); const a = ri(rng, 1, d - 2), b = ri(rng, 1, d - a - 1 > 0 ? d - a - 1 : 1); const ans = op === '+' ? frac(a + b, d) : frac(Math.abs(a - b), d); const wrongs = [frac(a + b + 1, d), frac(Math.abs(a - b) + 1, d), frac(a + b, d * 2)].filter((x) => x !== ans); return txtQ(N(rng) + '计算 ' + a + '/' + d + ' ' + op + ' ' + b + '/' + d + ' = （　）', ans, wrongs, '同分母分数相加减，分母不变分子相加减，得 ' + ans + '，能约分要约分。', board4('①分母相同', '②分子相' + (op === '+' ? '加' : '减'), '③得 ' + ans, '④约成最简')); },
    (rng) => { const d = pick(rng, [3, 4, 5, 6, 8]); const a = ri(rng, 1, d - 1); return txtQ('把一个蛋糕平均分成 ' + d + ' 份，' + N(rng) + '吃了 ' + a + ' 份，吃了这个蛋糕的（　）', a + '/' + d, [d + '/' + a, a + '/' + (d + 1), '1/' + d].filter((x) => x !== a + '/' + d), '平均分成的份数作分母，吃了的份数作分子，是 ' + a + '/' + d + '。', board4('①平均分 ' + d + ' 份', '②吃了 ' + a + ' 份', '③写成分数', '④' + a + '/' + d)); },
  ];
  const decOps = [
    (rng) => { const a = ri(rng, 11, 98) / 10, b = ri(rng, 11, 98) / 10; const ans = Math.round((a + b) * 10) / 10; return numQ(rng, N(rng) + '买文具花了 ' + fmt(a) + ' 元，又买' + G(rng) + '花了 ' + fmt(b) + ' 元，一共花了（　）元。', ans, [ans + 0.1, ans - 0.1, Math.round(Math.abs(a - b) * 10) / 10], '小数点对齐相加：' + fmt(a) + '+' + fmt(b) + '=' + fmt(ans) + ' 元。', board4('①小数点对齐', '②从末位加起', '③得 ' + fmt(ans), '④检查小数点')); },
    (rng) => { const a = ri(rng, 21, 99) / 10, b = ri(rng, 2, 9); const ans = Math.round(a * b * 10) / 10; return numQ(rng, '计算 ' + fmt(a) + ' × ' + b + ' = （　）', ans, [ans + a, ans - 0.1, Math.round(a * (b + 1) * 10) / 10], '先按整数乘，再点上小数点：' + fmt(a) + '×' + b + '=' + fmt(ans) + '。', board4('①按整数乘', '②数小数位数', '③点小数点', '④得 ' + fmt(ans))); },
    (rng) => { const a = ri(rng, 11, 99) / 10, b = ri(rng, 11, 99) / 10; if (a === b) return null; return numQ(rng, N(rng) + '比较小数 ' + fmt(a) + ' 和 ' + fmt(b) + '，较大的数是（　）', Math.max(a, b), [Math.min(a, b), Math.max(a, b) + 0.1, Math.max(a, b) - 0.1], '先比整数部分，再比十分位，较大的是 ' + fmt(Math.max(a, b)) + '。', board4('①比整数部分', '②比十分位', '③较大的胜', '④是 ' + fmt(Math.max(a, b)))); },
  ];
  const areaGens = (kind) => [
    (rng) => { const a = ri(rng, 4, 26), b = ri(rng, 3, 20); const ans = kind === 'tri' ? a * b / 2 : kind === 'para' ? a * b : a * b; return numQ(rng, N(rng) + '在' + P(rng) + '量得一块' + (kind === 'tri' ? '三角形' : kind === 'para' ? '平行四边形' : '长方形') + '菜地，底（长）' + a + ' 米、高（宽）' + b + ' 米，面积是（　）平方米。', ans, [ans + a, a + b, ans * 2], (kind === 'tri' ? '三角形面积=底×高÷2=' : '面积=底×高=') + a + '×' + b + (kind === 'tri' ? '÷2' : '') + '=' + fmt(ans) + ' 平方米。', board4('①找底和高', '②套面积公式', '③计算', '④得 ' + fmt(ans) + ' 平方米')); },
    (rng) => { const a = ri(rng, 5, 30), b = ri(rng, 4, 24); return numQ(rng, N(rng) + '绕' + P(rng) + '的长方形操场走一圈，操场长 ' + a + ' 米、宽 ' + b + ' 米，周长是（　）米。', 2 * (a + b), [a * b, a + b, 2 * a + b], '周长=(长+宽)×2=(' + a + '+' + b + ')×2=' + (2 * (a + b)) + ' 米。', board4('①长加宽', '②乘 2', '③得 ' + (2 * (a + b)), '④单位是米')); },
  ];
  const areaExtra = [
    (rng) => { const a = ri(rng, 4, 24), b = ri(rng, 6, 30), h = ri(rng, 3, 18); const ans = (a + b) * h / 2; return numQ(rng, N(rng) + '在' + P(rng) + '量得一块梯形菜地，上底 ' + a + ' 米、下底 ' + b + ' 米、高 ' + h + ' 米，面积是（　）平方米。', ans, [ans + a, (a + b) * h, a * b], '梯形面积=(上底+下底)×高÷2=(' + a + '+' + b + ')×' + h + '÷2=' + fmt(ans) + ' 平方米。', board4('①上底加下底', '②乘高', '③除以2', '④得 ' + fmt(ans) + ' 平方米')); },
    (rng) => { const a = ri(rng, 4, 28), b = ri(rng, 3, 22); return numQ(rng, N(rng) + '给' + P(rng) + '一块长 ' + a + ' 米、宽 ' + b + ' 米的长方形地面铺砖，地面面积是（　）平方米。', a * b, [a * b + a, 2 * (a + b), a + b], '长方形面积=长×宽=' + a + '×' + b + '=' + (a * b) + ' 平方米。', board4('①长 ' + a + ' 米', '②宽 ' + b + ' 米', '③相乘', '④面积 ' + (a * b) + ' 平方米')); },
    (rng) => { const h = ri(rng, 3, 18), a = ri(rng, 4, 26); return numQ(rng, '一个平行四边形面积是 ' + (a * h) + ' 平方厘米，高是 ' + h + ' 厘米，底是（　）厘米。', a, [a + 1, a - 1, h], '底=面积÷高=' + (a * h) + '÷' + h + '=' + a + ' 厘米。', board4('①面积 ' + (a * h), '②高 ' + h, '③相除', '④底 ' + a + ' 厘米')); },
  ];
  const travel = [
    (rng) => { const v = pick(rng, [4, 5, 12, 15, 20, 25, 40, 50, 60]), t = ri(rng, 2, 6); return numQ(rng, N(rng) + '以 ' + v + ' 千米/时的速度从' + P(rng) + '出发，行了 ' + t + ' 小时，一共行了（　）千米。', v * t, [v * t + v, v + t, v * (t + 1)], '路程=速度×时间=' + v + '×' + t + '=' + (v * t) + ' 千米。', board4('①速度 ' + v, '②时间 ' + t, '③相乘', '④路程 ' + (v * t) + ' 千米')); },
    (rng) => { const v1 = pick(rng, [40, 50, 60]), v2 = pick(rng, [30, 40, 50]), t = ri(rng, 2, 5); const s = (v1 + v2) * t; return numQ(rng, '两车从相距 ' + s + ' 千米的两地同时相向出发，速度分别是 ' + v1 + ' 千米/时和 ' + v2 + ' 千米/时，（　）小时后相遇。', t, [t + 1, t - 1, Math.round(s / v1)], '相遇时间=路程÷速度和=' + s + '÷(' + v1 + '+' + v2 + ')=' + t + ' 小时。', board4('①速度和 ' + (v1 + v2), '②路程 ' + s, '③相除', '④' + t + ' 小时相遇')); },
    (rng) => { const vFast = pick(rng, [60, 70, 80]), vSlow = vFast - pick(rng, [10, 20]), t = ri(rng, 2, 5); const gap = (vFast - vSlow) * t; return numQ(rng, '慢车以 ' + vSlow + ' 千米/时先行，快车在后面 ' + gap + ' 千米处以 ' + vFast + ' 千米/时追赶，（　）小时后追上。', t, [t + 1, t - 1, gap / 10], '追上时间=距离差÷速度差=' + gap + '÷(' + vFast + '-' + vSlow + ')=' + t + ' 小时。', board4('①速度差 ' + (vFast - vSlow), '②距离差 ' + gap, '③相除', '④' + t + ' 小时追上')); },
  ];
  const rules = [
    [/20以内|进位加法|退位减法|1~5|6~10|11~20/, () => addSub(20)],
    [/100以内数的认识/, () => place(2)],
    [/认识人民币/, () => [
      (rng) => { const y = ri(rng, 1, 9), j = ri(rng, 1, 9); return numQ(rng, N(rng) + '有 ' + y + ' 元 ' + j + ' 角，一共是（　）角。', y * 10 + j, [y + j, y * 10, y * 100 + j], '1元=10角，' + y + '元=' + (y * 10) + '角，再加 ' + j + ' 角共 ' + (y * 10 + j) + ' 角。', board4('①1元=10角', '②' + y + '元=' + (y * 10) + '角', '③加 ' + j + ' 角', '④共 ' + (y * 10 + j) + ' 角')); },
      (rng) => { const a = ri(rng, 3, 18), b = ri(rng, 2, a - 1); return numQ(rng, N(rng) + '带 ' + a + ' 元买' + G(rng) + '花了 ' + b + ' 元，应找回（　）元。', a - b, [a - b + 1, a + b, b], a + '-' + b + '=' + (a - b) + ' 元。', board4('①带的钱 ' + a + ' 元', '②花了 ' + b + ' 元', '③相减', '④找回 ' + (a - b) + ' 元')); },
    ]],
    [/找规律/, () => [
      (rng) => { const step = pick(rng, [2, 3, 5]); const a = ri(rng, 1, 30); return numQ(rng, N(rng) + '找规律填数：' + a + '、' + (a + step) + '、' + (a + step * 2) + '、（　），括号里是（　）', a + step * 3, [a + step * 3 + 1, a + step * 2, a + step * 4], '每次多 ' + step + '，下一个是 ' + (a + step * 3) + '。', board4('①看相邻差', '②每次加 ' + step, '③往后数', '④得 ' + (a + step * 3))); },
      (rng) => { const a = ri(rng, 20, 60), step = pick(rng, [2, 3, 4]); return numQ(rng, '按规律填数：' + a + '、' + (a - step) + '、' + (a - step * 2) + '、（　），括号里是（　）', a - step * 3, [a - step * 3 - 1, a - step * 2, a - step * 4], '每次少 ' + step + '，下一个是 ' + (a - step * 3) + '。', board4('①看相邻差', '②每次减 ' + step, '③往后数', '④得 ' + (a - step * 3))); },
    ]],
    [/长度单位/, () => [
      (rng) => { const m = ri(rng, 1, 9); return numQ(rng, N(rng) + '量得一根绳子长 ' + m + ' 米，合（　）厘米。', m * 100, [m * 10, m + 100, m * 100 + 10], '1米=100厘米，' + m + '米=' + (m * 100) + '厘米。', board4('①1米=100厘米', '②' + m + '×100', '③得 ' + (m * 100), '④单位厘米')); },
      (rng) => { const a = ri(rng, 12, 88), b = ri(rng, 12, 88); if (a === b) return null; return numQ(rng, '两根彩带分别长 ' + a + ' 厘米和 ' + b + ' 厘米，较长的一根长（　）厘米。', Math.max(a, b), [Math.min(a, b), a + b, Math.abs(a - b)], '比较两个长度，较大的是 ' + Math.max(a, b) + ' 厘米。', board4('①看两个长度', '②比较大小', '③较长的胜', '④' + Math.max(a, b) + ' 厘米')); },
    ]],
    [/角的度量/, () => [
      (rng) => { const a = ri(rng, 15, 85); return numQ(rng, N(rng) + '在' + P(rng) + '量得一个角是 ' + a + '°，它比直角小（　）°', 90 - a, [90 - a + 10, a, 180 - a], '直角是90°，90-' + a + '=' + (90 - a) + '°。', board4('①直角90°', '②减 ' + a + '°', '③得 ' + (90 - a) + '°', '④检查')); },
      (rng) => { const a = ri(rng, 95, 175); return txtQ(N(rng) + '用量角器量得一个角是 ' + a + '°，它是（　）', '钝角', ['锐角', '直角', '平角'], '大于90°小于180°的角是钝角。', board4('①和90°比', '②比90°大', '③比180°小', '④是钝角')); },
      (rng) => { const a = ri(rng, 20, 160); return numQ(rng, N(rng) + '画了一个 ' + a + '° 的角，它和一个 ' + (180 - a) + '° 的角拼在一起，正好是一个（　）° 的平角。', 180, [90, 360, a], a + '+' + (180 - a) + '=180，平角是180°。', board4('①两个角相加', '②' + a + '+' + (180 - a), '③得180', '④是平角')); },
      (rng) => { const a = pick(rng, [30, 45, 60, 90, 120, 150]); return numQ(rng, '钟面上时针和分针成 ' + a + '° 角时，' + N(rng) + '说这个角的度数是（　）°', a, [a + 30, Math.max(0, a - 30), 180 - a], '量角器量得是 ' + a + '°。', board4('①中心对顶点', '②零刻度对一边', '③读另一边刻度', '④' + a + '°')); },
    ]],
    [/角的初步认识|^三角形$/, () => [
      (rng) => txtQ(N(rng) + '用三角尺比一比，课本封面的角是（　）', '直角', ['锐角', '钝角', '平角'], '课本封面的角和三角尺的直角一样大，是直角。', board4('①拿三角尺', '②顶点对齐', '③两边重合', '④是直角')),
      (rng) => { const a = pick(rng, [40, 50, 60, 70]), b = pick(rng, [30, 45, 55, 65]); if (a + b >= 170) return null; return numQ(rng, '一个三角形两个内角分别是 ' + a + '° 和 ' + b + '°，第三个内角是（　）°', 180 - a - b, [180 - a, a + b, 90], '三角形内角和180°，第三个角=180-' + a + '-' + b + '=' + (180 - a - b) + '°。', board4('①内角和180°', '②减两个已知角', '③得 ' + (180 - a - b) + '°', '④检查')); },
    ]],
    [/表内乘法/, () => mulTable],
    [/有余数|表内除法/, () => divTable(true)],
    [/100以内.*加法和减法|100以内加减法/, () => addSub(100)],
    [/万以内数的认识/, () => place(4)],
    [/时、分、秒/, () => [
      (rng) => { const h = ri(rng, 1, 5); return numQ(rng, N(rng) + '从' + P(rng) + '出发用了 ' + h + ' 小时，合（　）分钟。', h * 60, [h * 10, h + 60, h * 100], '1小时=60分钟，' + h + '小时=' + (h * 60) + '分钟。', board4('①1小时=60分钟', '②' + h + '×60', '③得 ' + (h * 60), '④单位分钟')); },
      (rng) => { const a = ri(rng, 20, 50), b = ri(rng, 5, 19); return numQ(rng, '一节课 ' + a + ' 分钟，课间休息 ' + b + ' 分钟，一共（　）分钟。', a + b, [a + b + 5, a - b, a + b - 5], a + '+' + b + '=' + (a + b) + ' 分钟。', board4('①上课 ' + a + ' 分钟', '②休息 ' + b + ' 分钟', '③相加', '④共 ' + (a + b) + ' 分钟')); },
    ]],
    [/万以内.*加法和减法|万以内加减法/, () => addSub(9000)],
    [/倍的认识/, () => [
      (rng) => { const a = ri(rng, 3, 12), b = ri(rng, 2, 6); return numQ(rng, N(rng) + '有 ' + a + ' 个' + G(rng) + '，同桌的是他的 ' + b + ' 倍，同桌有（　）个。', a * b, [a + b, a * b + a, a * (b - 1)], '求一个数的几倍用乘法：' + a + '×' + b + '=' + (a * b) + ' 个。', board4('①一份 ' + a + ' 个', '②共 ' + b + ' 份', '③相乘', '④共 ' + (a * b) + ' 个')); },
      (rng) => { const a = ri(rng, 3, 9), b = ri(rng, 2, 7); return numQ(rng, '红绳长 ' + (a * b) + ' 厘米，蓝绳长 ' + a + ' 厘米，红绳长是蓝绳的（　）倍。', b, [b + 1, b - 1, a], (a * b) + '÷' + a + '=' + b + '，红绳是蓝绳的 ' + b + ' 倍。', board4('①红绳 ' + (a * b) + ' 厘米', '②蓝绳 ' + a + ' 厘米', '③相除', '④是 ' + b + ' 倍')); },
    ]],
    [/多位数乘一位数/, () => bigMul(3, 1)],
    [/两位数乘两位数/, () => bigMul(2, 2)],
    [/三位数乘两位数/, () => bigMul(3, 2)],
    [/多位数乘法/, () => bigMul(3, 2)],
    [/除数是一位数/, () => bigDiv(1)],
    [/除数是两位数/, () => bigDiv(2)],
    [/多位数除法/, () => bigDiv(2)],
    [/面积/, () => areaGens(/平行四边形/.test(name) ? 'para' : /三角形|梯形/.test(name) ? 'tri' : 'rect').concat(areaExtra)],
    [/小数的初步认识|小数的意义/, () => decOps],
    [/小数乘法|小数除法|小数乘除法/, () => decOps],
    [/大数的认识/, () => place(5)],
    [/四则|运算定律/, () => [
      (rng) => { const a = ri(rng, 12, 60), b = ri(rng, 3, 9), c = ri(rng, 2, 8); const ans = a + b * c; return numQ(rng, N(rng) + '计算 ' + a + ' + ' + b + ' × ' + c + ' = （　）', ans, [(a + b) * c, ans + b, ans - c], '先乘除后加减：' + b + '×' + c + '=' + (b * c) + '，再加 ' + a + ' 得 ' + ans + '。', board4('①先算乘法', '②' + b + '×' + c + '=' + (b * c), '③再加 ' + a, '④得 ' + ans)); },
      (rng) => { const a = pick(rng, [25, 50, 125]), b = ri(rng, 12, 48), c = a === 125 ? 8 : 4; return numQ(rng, '用简便方法计算 ' + a + ' × ' + b + ' × ' + c + ' = （　）', a * b * c, [a * b + c, a * (b + c), a * b * c + a], a + '×' + c + '=' + (a * c) + '，再乘 ' + b + ' 得 ' + (a * b * c) + '。', board4('①先凑整', '②' + a + '×' + c + '=' + (a * c), '③再乘 ' + b, '④得 ' + (a * b * c))); },
    ]],
    [/简易方程/, () => [
      (rng) => { const x = ri(rng, 3, 30), a = ri(rng, 2, 9), b = ri(rng, 2, 20); return numQ(rng, '解方程 ' + a + 'x + ' + b + ' = ' + (a * x + b) + '，x = （　）', x, [x + 1, x - 1, a * x], '两边先减 ' + b + '，再除以 ' + a + '，x=' + x + '。', board4('①两边减 ' + b, '②得 ' + a + 'x=' + (a * x), '③两边除以 ' + a, '④x=' + x)); },
      (rng) => { const x = ri(rng, 5, 40), b = ri(rng, 3, 25); return numQ(rng, N(rng) + '买' + G(rng) + '花了 x 元，又买文具花了 ' + b + ' 元，一共 ' + (x + b) + ' 元，x = （　）', x, [x + b, x - 1, b], 'x+' + b + '=' + (x + b) + '，x=' + (x + b) + '-' + b + '=' + x + '。', board4('①列方程', '②x+' + b + '=' + (x + b), '③两边减 ' + b, '④x=' + x)); },
    ]],
    [/因数与倍数/, () => [
      (rng) => { const a = pick(rng, [12, 18, 20, 24, 30, 36]); const facs = []; for (let i = 1; i <= a; i++) if (a % i === 0) facs.push(i); return numQ(rng, a + ' 的因数一共有（　）个', facs.length, [facs.length + 1, facs.length - 1, a], a + ' 的因数有 ' + facs.join('、') + '，共 ' + facs.length + ' 个。', board4('①成对找因数', '②' + facs.join('、'), '③数一数', '④共 ' + facs.length + ' 个')); },
      (rng) => { const a = pick(rng, [6, 8, 9, 12, 15, 18, 20, 24, 27, 30]); const facs = []; for (let i = 1; i <= a; i++) if (a % i === 0) facs.push(i); const notF = [2,3,4,5,6,7,8,9,10,11].find((x) => a % x !== 0); return numQ(rng, N(rng) + '找 ' + a + ' 的因数，下列哪个数是 ' + a + ' 的因数？（　）', facs[ri(rng, 1, facs.length - 2)], [notF, a + 1, a + 2], a + ' 的因数有 ' + facs.join('、') + '。', board4('①成对找', '②' + facs.join('、'), '③选其中一个', '④是因数')); },
      (rng) => { const a = ri(rng, 3, 12), b = ri(rng, 3, 9); return numQ(rng, a + ' 的倍数中，第 ' + b + ' 个是（　）', a * b, [a * b + a, a + b, a * (b - 1)], a + '×' + b + '=' + (a * b) + '，是 ' + a + ' 的第 ' + b + ' 个倍数。', board4('①倍数依次乘1、2、3', '②第 ' + b + ' 个乘 ' + b, '③' + a + '×' + b, '④得 ' + (a * b))); },
      (rng) => { const a = pick(rng, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]); return txtQ(N(rng) + '判断：' + a + ' 是（　）', '质数', ['合数', '偶数', '倍数'], a + ' 只有1和它本身两个因数，是质数。', board4('①找因数', '②只有1和本身', '③符合质数定义', '④是质数')); },
    ]],
    [/长方体|正方体/, () => [
      (rng) => { const a = ri(rng, 3, 12), b = ri(rng, 2, 9), h = ri(rng, 2, 8); return numQ(rng, '一个长方体盒子长 ' + a + ' 厘米、宽 ' + b + ' 厘米、高 ' + h + ' 厘米，体积是（　）立方厘米。', a * b * h, [a * b + h, a + b + h, a * b * h + a], '体积=长×宽×高=' + a + '×' + b + '×' + h + '=' + (a * b * h) + ' 立方厘米。', board4('①长×宽', '②再乘高', '③得 ' + (a * b * h), '④单位立方厘米')); },
      (rng) => { const a = ri(rng, 3, 15); return numQ(rng, '一个正方体棱长 ' + a + ' 厘米，表面积是（　）平方厘米。', 6 * a * a, [a * a, 4 * a * a, a * a * a], '表面积=棱长×棱长×6=' + a + '×' + a + '×6=' + (6 * a * a) + ' 平方厘米。', board4('①一个面 ' + (a * a), '②共6个面', '③相乘', '④得 ' + (6 * a * a))); },
    ]],
    [/分数的加法和减法|分数加减法/, () => fracOps('+').concat(fracOps('-'))],
    [/分数乘法/, () => [
      (rng) => { const d = pick(rng, [4, 5, 6, 8, 10]), a = ri(rng, 1, d - 1), n = ri(rng, 2, 12); const ans = frac(a * n, d); return txtQ(N(rng) + '计算 ' + a + '/' + d + ' × ' + n + ' = （　）', ans, [frac(a * n + 1, d), frac(a + n, d), frac(a * n, d + 1)].filter((x) => x !== ans), '分数乘整数，分子乘整数分母不变，得 ' + ans + '。', board4('①分子乘 ' + n, '②分母不变', '③得 ' + ans, '④约分')); },
      (rng) => { const d = pick(rng, [3, 4, 5, 6]), a = ri(rng, 1, d - 1), total = d * ri(rng, 4, 15); return numQ(rng, '一袋大米 ' + total + ' 千克，吃了它的 ' + a + '/' + d + '，吃了（　）千克。', total * a / d, [total / d, total - total * a / d, total * a / d + d], total + '×' + a + '/' + d + '=' + (total * a / d) + ' 千克。', board4('①找单位1', '②' + total + '×' + a + '/' + d, '③得 ' + (total * a / d), '④单位千克')); },
    ]],
    [/分数除法|分数乘除法/, () => [
      (rng) => { const d = pick(rng, [3, 4, 5, 6, 8]), a = ri(rng, 1, d - 1), n = ri(rng, 2, 9); const ans = frac(a, d * n); return txtQ(N(rng) + '计算 ' + a + '/' + d + ' ÷ ' + n + ' = （　）', ans, [frac(a * n, d), frac(a + n, d), frac(d, a * n)].filter((x) => x !== ans), '除以整数等于乘它的倒数：' + a + '/' + d + '×1/' + n + '=' + ans + '。', board4('①变乘倒数', '②' + a + '/' + d + '×1/' + n, '③得 ' + ans, '④约分')); },
      (rng) => { const d = pick(rng, [4, 5, 6, 8]), a = ri(rng, 1, d - 1), part = ri(rng, 6, 30); const total = part * d / a; if (!Number.isInteger(total)) return null; return numQ(rng, '一根绳子用去它的 ' + a + '/' + d + '，正好用去 ' + part + ' 米，这根绳子全长（　）米。', total, [part + d, total - part, part * a], part + '÷' + a + '/' + d + '=' + total + ' 米。', board4('①已知部分求整体', '②用除法', '③' + part + '÷' + a + '/' + d, '④全长 ' + total + ' 米')); },
    ]],
    [/分数的意义和性质|分数的意义与性质/, () => fracOps('+')],
    [/^比$|比例/, () => [
      (rng) => { const a = ri(rng, 2, 9), b = ri(rng, 2, 9), k = ri(rng, 2, 8); if (a === b) return null; const g = gcd(a, b); const ans = (a / g) + ':' + (b / g); return txtQ('把比 ' + (a * k) + ':' + (b * k) + ' 化成最简整数比是（　）', ans, [a + ':' + b, b + ':' + a, (a * k) + ':' + b].filter((x, i, arr) => x !== ans && arr.indexOf(x) === i), '前项后项同时除以 ' + (k * g) + '，得 ' + ans + '。', board4('①找公因数', '②同时除', '③得 ' + ans, '④检查互质')); },
      (rng) => { const a = ri(rng, 2, 8), b = ri(rng, 2, 8), k = ri(rng, 3, 12); return numQ(rng, '配制糖水，糖和水的比是 ' + a + ':' + b + '，用糖 ' + (a * k) + ' 克，需要水（　）克。', b * k, [a * k, b * k + a, (a + b) * k], '每份 ' + k + ' 克，水占 ' + b + ' 份，是 ' + (b * k) + ' 克。', board4('①糖占 ' + a + ' 份', '②每份 ' + k + ' 克', '③水 ' + b + ' 份', '④需 ' + (b * k) + ' 克')); },
    ]],
    [/圆柱|圆锥/, () => [
      (rng) => { const r = pick(rng, [2, 3, 4, 5, 10]), h = ri(rng, 3, 12); const ans = Math.round(3.14 * r * r * h * 100) / 100; return numQ(rng, '一个圆柱底面半径 ' + r + ' 厘米、高 ' + h + ' 厘米，体积是（　）立方厘米。（π取3.14）', ans, [ans + 3.14, Math.round(3.14 * r * h * 100) / 100, ans / 3], '体积=π×半径²×高=3.14×' + r + '²×' + h + '=' + fmt(ans) + ' 立方厘米。', board4('①底面积 πr²', '②乘高', '③得 ' + fmt(ans), '④单位立方厘米')); },
      (rng) => { const r = pick(rng, [3, 6, 9]), h = ri(rng, 4, 12); const ans = Math.round(3.14 * r * r * h / 3 * 100) / 100; return numQ(rng, '一个圆锥底面半径 ' + r + ' 厘米、高 ' + h + ' 厘米，体积是（　）立方厘米。（π取3.14）', ans, [ans * 3, ans + 10, Math.round(3.14 * r * h * 100) / 100], '圆锥体积=底面积×高÷3，得 ' + fmt(ans) + ' 立方厘米。', board4('①底面积', '②乘高', '③除以3', '④得 ' + fmt(ans))); },
    ]],
    [/圆/, () => [
      (rng) => { const r = pick(rng, [2, 3, 4, 5, 6, 8, 10]); const ans = Math.round(2 * 3.14 * r * 100) / 100; return numQ(rng, '一个圆的半径是 ' + r + ' 厘米，周长是（　）厘米。（π取3.14）', ans, [Math.round(3.14 * r * r * 100) / 100, ans + 3.14, r * 2], '周长=2πr=2×3.14×' + r + '=' + fmt(ans) + ' 厘米。', board4('①周长公式2πr', '②代入半径', '③得 ' + fmt(ans), '④单位厘米')); },
      (rng) => { const r = pick(rng, [2, 3, 4, 5, 10]); const ans = Math.round(3.14 * r * r * 100) / 100; return numQ(rng, N(rng) + '画了一个半径 ' + r + ' 厘米的圆，面积是（　）平方厘米。（π取3.14）', ans, [Math.round(2 * 3.14 * r * 100) / 100, ans + 10, r * r], '面积=πr²=3.14×' + r + '²=' + fmt(ans) + ' 平方厘米。', board4('①面积公式πr²', '②代入半径', '③得 ' + fmt(ans), '④单位平方厘米')); },
    ]],
    [/负数/, () => [
      (rng) => { const a = ri(rng, 1, 15), up = a + ri(rng, 3, 12); return numQ(rng, '某地清晨气温是 -' + a + '℃，中午升高了 ' + up + '℃，中午气温是（　）℃', up - a, [0, -a, a], '-' + a + '+' + up + '=' + (up - a) + '℃。', board4('①起点 -' + a + '℃', '②升高 ' + up + '℃', '③越过0℃', '④得 ' + (up - a) + '℃')); },
      (rng) => { const a = ri(rng, 2, 20), b = ri(rng, 2, 20); if (a === b) return null; return txtQ('比较 -' + a + ' 和 -' + b + '，较大的数是（　）', '-' + Math.min(a, b), ['-' + Math.max(a, b), String(Math.max(a, b)), '0'], '负数离0越近越大，-' + Math.min(a, b) + ' 更大。', board4('①看离0距离', '②近的大', '③-' + Math.min(a, b) + ' 更近', '④它较大')); },
    ]],
    [/百分数/, () => [
      (rng) => { const total = pick(rng, [40, 50, 80, 100, 200]), p = pick(rng, [10, 20, 25, 40, 50, 60, 75, 80]); return numQ(rng, '一件衣服原价 ' + total + ' 元，打' + (p / 10) + '折后是（　）元。', total * p / 100, [total - p, total * p / 100 + 10, total / 2], total + '×' + p + '%=' + (total * p / 100) + ' 元。', board4('①折扣化百分数', '②' + total + '×' + p + '%', '③得 ' + (total * p / 100), '④单位元')); },
      (rng) => { const total = pick(rng, [20, 25, 40, 50]), part = ri(rng, 2, total - 2); const ans = Math.round(part / total * 100); if (part / total * 100 !== ans) return null; return numQ(rng, '全班 ' + total + ' 人，参加跳绳的有 ' + part + ' 人，参加跳绳的人数占全班的（　）%', ans, [ans + 5, 100 - ans, part], part + '÷' + total + '×100%=' + ans + '%。', board4('①部分除以总量', '②化成百分数', '③得 ' + ans + '%', '④检查')); },
    ]],
    [/速度|路程/, () => travel],
    [/应用题综合|平均数|鸡兔|植树/, () => [
      (rng) => { const n = ri(rng, 3, 6), avg = ri(rng, 12, 40); const vals = Array.from({ length: n }, (_, i) => avg + (i - (n - 1) / 2) * 2); return numQ(rng, N(rng) + '记录了 ' + n + ' 天的跳绳个数：' + vals.join('、') + '，平均每天跳（　）个。', avg, [avg + 2, avg - 2, vals[0]], '总个数÷天数=平均数，是 ' + avg + ' 个。', board4('①求总个数', '②除以天数', '③得 ' + avg, '④检查')); },
      (rng) => { const rabbits = ri(rng, 2, 12), chickens = ri(rng, 3, 15); const heads = rabbits + chickens, feet = rabbits * 4 + chickens * 2; return numQ(rng, '笼子里有鸡和兔共 ' + heads + ' 只，脚共 ' + feet + ' 只，兔有（　）只。', rabbits, [chickens, rabbits + 1, rabbits - 1], '假设全是鸡，脚差÷2=兔数，是 ' + rabbits + ' 只。', board4('①假设全是鸡', '②算脚差', '③除以2', '④兔 ' + rabbits + ' 只')); },
      (rng) => { const gap = pick(rng, [2, 3, 4, 5]), n = ri(rng, 4, 12); return numQ(rng, '一条小路长 ' + (gap * n) + ' 米，每隔 ' + gap + ' 米栽一棵树（两端都栽），一共栽（　）棵。', n + 1, [n, n - 1, n + 2], '间隔数=' + (gap * n) + '÷' + gap + '=' + n + '，两端都栽棵数=间隔数+1=' + (n + 1) + ' 棵。', board4('①求间隔数', '②两端都栽加1', '③得 ' + (n + 1), '④单位棵')); },
    ]],
    [/混合运算/, () => [
      (rng) => { const a = ri(rng, 3, 9), b = ri(rng, 2, 9), c = ri(rng, 5, 40); const ans = c + a * b; return numQ(rng, N(rng) + '计算 ' + c + ' + ' + a + ' × ' + b + ' = （　）', ans, [(c + a) * b, ans + a, ans - b], '先乘后加：' + a + '×' + b + '=' + (a * b) + '，再加 ' + c + ' 得 ' + ans + '。', board4('①先算乘法', '②' + a + '×' + b + '=' + (a * b), '③再加 ' + c, '④得 ' + ans)); },
      (rng) => { const b = ri(rng, 2, 9), q = ri(rng, 3, 9), c = ri(rng, 5, 50); const ans = c + q; return numQ(rng, '计算 ' + c + ' + ' + (b * q) + ' ÷ ' + b + ' = （　）', ans, [c + b * q, ans + q, ans - 1], '先除后加：' + (b * q) + '÷' + b + '=' + q + '，再加 ' + c + ' 得 ' + ans + '。', board4('①先算除法', '②得 ' + q, '③再加 ' + c, '④得 ' + ans)); },
    ]],
  ];
  for (const [re, make] of rules) if (re.test(name)) return make();
  const grade = gradeOf(ctx) || 3;
  if (grade <= 1) return addSub(20);
  if (grade === 2) return addSub(100).concat(mulTable);
  if (grade <= 4) return bigMul(2, 1).concat(bigDiv(1));
  return fracOps('+').concat(decOps);
}
// 初高中学科模板主题词：知识点名命中才用对应模板，没命中用全部（学段内已分流）
const TOPIC_KEYS = {
  math: [['四则|混合运算|运算定律|整式|分式|根式'], ['分数|小数|百分数|有理数|实数'], ['比|比例|相似'], ['方程|方程组'], ['函数'], ['不等式'], ['几何|角|三角形|平行|多边形|圆|证明'], ['统计|平均|中位数|众数|方差'], ['概率|随机'], ['数列|等差|等比'], ['向量|坐标|平面直角'], ['三角函数|锐角三角'], ['立体|体积|表面积|棱柱|棱锥|球'], ['行程|速度|路程|相遇|追及'], ['工程|工作效率'], ['浓度|溶液'], ['增长|折扣|利润|利率'], ['单位换算|科学记数|近似数']],
  physics: [['速度|运动|匀速|加速|位移'], ['浮力|阿基米德|漂浮'], ['杠杆'], ['滑轮'], ['电路|电流|电压|电阻|欧姆|串联|并联'], ['热量|比热|内能|温度'], ['光|反射|折射|透镜|镜'], ['声|音调|响度|回声'], ['压强|压力'], ['能量|动能|势能|机械能'], ['实验|变量|测量'], ['功|功率|机械效率']],
  chemistry: [['元素|质子|周期表'], ['化合价'], ['化学式'], ['配平|化学方程式'], ['溶液|溶解|浓度|稀释'], ['酸|碱|盐|pH|中和'], ['金属|活动性'], ['气体|氧气|二氧化碳|氢气|检验'], ['物质分类|混合物|纯净物|化合物|氧化物'], ['摩尔|质量守恒|物质的量'], ['化学方程式|计算'], ['原子|同位素|相对原子质量']],
  biology: [['细胞|显微镜'], ['光合|呼吸作用'], ['遗传|基因|染色体'], ['生态|食物链|食物网|能量流动'], ['人体|消化|循环|神经|激素'], ['微生物|细菌|病毒|真菌'], ['实验|对照|变量'], ['进化|自然选择'], ['显微镜|细胞大小'], ['酶'], ['种群|密度'], ['蒸腾|植物|水分']],
  geography: [['经纬|经线|纬线|半球'], ['时区|区时|地方时'], ['气候'], ['河流|地貌|地形'], ['人口|城市'], ['农业|工业|区位'], ['区域|地区'], ['地图|比例尺|方向'], ['地球运动|自转|公转|太阳高度|昼夜'], ['等高线'], ['气温|降水'], ['板块|地震|火山']],
  chinese: [['成语'], ['文言|实词|虚词'], ['修辞|比喻|拟人|排比'], ['病句'], ['句子成分|主谓宾|语法'], ['短语'], ['标点'], ['字音|字形|拼音|识字|汉字|笔画|偏旁'], ['近义词|反义词|词语'], ['阅读|记叙文|说明文|议论文|段落|中心'], ['古诗|诗词|诗文'], ['说明方法|论证方法'], ['关联词|把字句|被字句|句式'], ['量词|词语搭配']],
  english: [['词汇|单词|颜色|数字|动物|食物|家庭|身体|天气|季节|学校|星期|水果|衣服|玩具|运动|场所|教室|书包|农场|饮食|房间|作息|校历|日期|问路|交通|笔友|问候|朋友|家居|性格|活动|假期|旅行'], ['时态|现在时|过去时|将来时|进行时'], ['主谓一致|第三人称'], ['介词|方位|位置'], ['比较级|最高级'], ['被动语态|be动词'], ['从句|代词'], ['情态动词|can|must|should'], ['完形|写作|自我介绍'], ['阅读'], ['同义|词义'], ['词形|单复数|名词'], ['情景|交际|疑问句|问候'], ['冠词|代词|序数词|时间|日期']],
  history: [['史实|朝代|事件'], ['排序|时间|年表'], ['因果'], ['材料'], ['概念|制度'], ['人物'], ['朝代|时期'], ['科技|文化'], ['分期|类别'], ['年表|计算']],
  politics: [['概念|权利|义务'], ['情境|规则|法律'], ['案例'], ['价值观'], ['图表|数据'], ['法律|保护'], ['国家机构|制度|宪法'], ['权利|义务'], ['行为|道德'], ['国情|民族|文化']],
  code: [['循环|累加'], ['字符串'], ['列表|数组'], ['字典'], ['条件|分支|判断'], ['函数'], ['排序|查找'], ['进制'], ['逻辑'], ['递归'], ['变量'], ['嵌套循环']],
};
function filterByTopic(gens, keys, ctx) {
  if (!keys || gens.length !== keys.length) return gens;
  const text = String(ctx.name || '') + ' ' + String(ctx.summary || '');
  const hit = gens.filter((_, i) => new RegExp(keys[i][0]).test(text));
  return hit.length ? hit : gens;
}
function primaryFilter(gens, allowedIdx) {
  return allowedIdx.map((i) => gens[i]).filter(Boolean);
}
function subjectGens(ctx) {
  const s = ctx.subject || '';
  const grade = gradeOf(ctx);
  let gens = [];
  if (/数学|奥数/.test(s)) {
    // 小学数学只用绑定本知识点的专用题型池，绝不抽通用模板（防一年级出追赶题）
    gens = ctx.stage === '小学' ? pmGens(ctx) : filterByTopic(MATH_GENS2, TOPIC_KEYS.math, ctx);
  }
  else if (/物理/.test(s)) gens = filterByTopic(PHYSICS_GENS2, TOPIC_KEYS.physics, ctx);
  else if (/化学/.test(s)) gens = filterByTopic(CHEM_GENS2, TOPIC_KEYS.chemistry, ctx);
  else if (/生物/.test(s)) gens = filterByTopic(BIO_GENS2, TOPIC_KEYS.biology, ctx);
  else if (/地理/.test(s)) gens = filterByTopic(GEO_GENS2, TOPIC_KEYS.geography, ctx);
  else if (/语文/.test(s)) {
    gens = filterByTopic(CHINESE_GENS2, TOPIC_KEYS.chinese, ctx);
    if (ctx.stage === '小学' && gens === CHINESE_GENS2) {
      gens = primaryFilter(CHINESE_GENS2, grade <= 2 ? [7, 13, 8, 10] : grade <= 4 ? [7, 13, 8, 10, 0, 2, 6, 9, 12] : [0, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13]);
    } else if (ctx.stage === '小学') {
      // 主题命中也要过年级关：低年级不抽病句/说明方法/文言等高年级模板
      const cap = grade <= 2 ? [7, 13, 8, 10] : grade <= 4 ? [7, 13, 8, 10, 0, 2, 6, 9, 12] : null;
      if (cap) { const allowed = new Set(cap.map((i) => CHINESE_GENS2[i])); const f = gens.filter((g) => allowed.has(g)); gens = f.length ? f : primaryFilter(CHINESE_GENS2, cap); }
    }
  }
  else if (/英语/.test(s)) {
    gens = filterByTopic(ENGLISH_GENS2, TOPIC_KEYS.english, ctx);
    if (ctx.stage === '小学' && gens === ENGLISH_GENS2) {
      gens = primaryFilter(ENGLISH_GENS2, grade <= 2 ? [0, 12, 13] : grade <= 4 ? [0, 3, 5, 6, 12, 13] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13]);
    } else if (ctx.stage === '小学') {
      const cap = grade <= 2 ? [0, 12, 13] : grade <= 4 ? [0, 3, 5, 6, 12, 13] : null;
      if (cap) { const allowed = new Set(cap.map((i) => ENGLISH_GENS2[i])); const f = gens.filter((g) => allowed.has(g)); gens = f.length ? f : primaryFilter(ENGLISH_GENS2, cap); }
    }
  }
  else if (/历史/.test(s)) gens = filterByTopic(HISTORY_GENS2, TOPIC_KEYS.history, ctx);
  else if (/道德与法治|思想政治|政治/.test(s)) gens = filterByTopic(POLITICS_GENS2, TOPIC_KEYS.politics, ctx);
  else if (/编程/.test(s)) gens = filterByTopic(CODE_GENS2, TOPIC_KEYS.code, ctx);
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
    // 学科题题干带本知识点/章节标识：绑定可见，且跨知识点题干天然不重复
    if (!useConcept && ctx.name && !q.q.startsWith('【')) {
      const tag = [ctx.grade, ctx.book, ctx.name].filter(Boolean).join('·') || ctx.name;
      q = { ...q, q: '【' + tag + '】' + q.q };
    }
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
    // 小学数学选项小数位最多2位（防 83.7333 / 4.1176 这类不像小学题的选项）
    if (ctx.stage === '小学' && /数学/.test(ctx.subject || '')
      && opts.some((o) => /^-?\d+\.\d{3,}$/.test(o.trim()))) continue;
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
