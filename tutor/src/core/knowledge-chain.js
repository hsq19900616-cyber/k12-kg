// 整个知识链：628 知识点前后依赖图。
// 科内边来自各 content-*.js 的 prerequisites；本文件补跨年级/跨学段
// 学科内衔接边（小学→初中→高中，奥数挂小学/初中数学），让「学好前置、
// 后面才好理解」成为可计算的图：拓扑序、解锁状态、根源定位、薄弱排序、
// 计划顺序都从这张图派生。体验版由构建脚本把 CHAIN_BRIDGES 注入单文件。
//
// 边格式 [fromSubjectKey, fromKpIdx, toSubjectKey, toKpIdx, 为什么先学它]
// idx 为该科 knowledgePoints 数组下标（与体验版 CONTENT_COMPACT 一致）。

export const CHAIN_BRIDGES = [
  // 语文：小学 → 初中
  ['primary-chinese', 0, 'junior-chinese', 0, '拼音拼读是字音字形辨析的根'],
  ['primary-chinese', 4, 'junior-chinese', 0, '形近同音辨析直接升级为字音字形'],
  ['primary-chinese', 6, 'junior-chinese', 1, '近反义词是词语辨析的基础'],
  ['primary-chinese', 15, 'junior-chinese', 2, '成语积累决定成语运用'],
  ['primary-chinese', 7, 'junior-chinese', 4, '标点规则先过关再谈运用'],
  ['primary-chinese', 8, 'junior-chinese', 5, '句式转换是句子成分分析的前置'],
  ['primary-chinese', 9, 'junior-chinese', 6, '修辞识别先于修辞辨析'],
  ['primary-chinese', 11, 'junior-chinese', 7, '记叙文阅读方法延续到初中'],
  ['primary-chinese', 12, 'junior-chinese', 9, '说明文阅读方法延续到初中'],
  ['primary-chinese', 13, 'junior-chinese', 12, '古诗理解是意象情感赏析的根'],
  ['primary-chinese', 14, 'junior-chinese', 14, '文言入门决定实词学习'],
  ['primary-chinese', 18, 'junior-chinese', 20, '记叙文结构是作文选材结构的前置'],
  ['primary-chinese', 19, 'junior-chinese', 21, '细节描写决定作文语言与细节'],
  // 语文：初中 → 高中
  ['junior-chinese', 9, 'senior-chinese', 0, '说明文信息提取升级为论述类筛选'],
  ['junior-chinese', 7, 'senior-chinese', 1, '记叙文概括是小说情节分析的根'],
  ['junior-chinese', 12, 'senior-chinese', 2, '意象情感赏析升级为意境鉴赏'],
  ['junior-chinese', 14, 'senior-chinese', 3, '实词积累决定实词推断'],
  ['junior-chinese', 15, 'senior-chinese', 4, '虚词基础决定特殊句式'],
  ['junior-chinese', 2, 'senior-chinese', 10, '成语运用延续到语言文字运用'],
  ['junior-chinese', 19, 'senior-chinese', 11, '审题立意方法延续到高中作文'],
  ['junior-chinese', 10, 'senior-chinese', 15, '议论文阅读反哺议论文写作结构'],
  // 数学：小学 → 初中
  ['primary-math', 7, 'junior-math', 3, '四则混合运算是有理数运算的根'],
  ['primary-math', 9, 'junior-math', 0, '小数乘除熟练，正负数才好引入'],
  ['primary-math', 12, 'junior-math', 28, '分数乘除是分式运算的前置'],
  ['primary-math', 13, 'junior-math', 8, '百分数应用是一元一次方程应用的根'],
  ['primary-math', 18, 'junior-math', 8, '速度路程应用题通向方程建模'],
  ['primary-math', 14, 'junior-math', 9, '周长面积认识通向线段与角'],
  ['primary-math', 15, 'junior-math', 20, '三角形面积认识通向三角形边角关系'],
  ['primary-math', 16, 'junior-math', 46, '圆的周长面积是圆的性质的前置'],
  ['primary-math', 19, 'junior-math', 38, '平均数应用通向数据统计'],
  // 数学：初中 → 高中
  ['junior-math', 35, 'senior-math', 1, '函数概念是高中函数的根'],
  ['junior-math', 43, 'senior-math', 1, '二次函数图象决定函数性质理解'],
  ['junior-math', 54, 'senior-math', 4, '锐角三角函数通向任意角三角函数'],
  ['junior-math', 40, 'senior-math', 7, '一元二次方程通向函数零点'],
  ['junior-math', 12, 'senior-math', 16, '平面直角坐标系是解析几何的根'],
  ['junior-math', 46, 'senior-math', 16, '圆的性质通向直线与圆的方程'],
  ['junior-math', 31, 'senior-math', 10, '勾股定理通向解三角形'],
  ['junior-math', 38, 'senior-math', 13, '平均数中位数通向统计数字特征'],
  ['junior-math', 49, 'senior-math', 14, '概率初步通向古典概型'],
  ['junior-math', 57, 'senior-math', 11, '投影三视图通向立体几何'],
  ['junior-math', 27, 'senior-math', 2, '因式分解与幂运算通向指数函数'],
  // 英语：小学 → 初中
  ['primary-english', 0, 'junior-english', 0, '自然拼读是词汇记忆的根'],
  ['primary-english', 6, 'junior-english', 6, '一般现在时延续到初中'],
  ['primary-english', 8, 'junior-english', 7, '一般过去时延续到初中'],
  ['primary-english', 7, 'junior-english', 8, '现在进行时通向过去进行时'],
  ['primary-english', 13, 'junior-english', 14, '比较级最高级延续到初中'],
  ['primary-english', 18, 'junior-english', 20, '短文阅读通向细节理解'],
  // 英语：初中 → 高中
  ['junior-english', 2, 'senior-english', 0, '派生构词升级为构词法'],
  ['junior-english', 10, 'senior-english', 2, '现在完成时通向完成时体系'],
  ['junior-english', 12, 'senior-english', 6, '被动语态延续到高中'],
  ['junior-english', 17, 'senior-english', 7, '定语从句延续到高中'],
  ['junior-english', 15, 'senior-english', 12, '非谓语动词延续到高中'],
  ['junior-english', 21, 'senior-english', 4, '主旨推断通向高中阅读'],
  // 物理：初中 → 高中
  ['junior-physics', 1, 'senior-physics', 1, '速度平均速度延续到高中运动学'],
  ['junior-physics', 7, 'senior-physics', 5, '力弹力重力摩擦延续到高中'],
  ['junior-physics', 8, 'senior-physics', 7, '牛顿第一定律延续到高中'],
  ['junior-physics', 12, 'senior-physics', 15, '功和功率延续到高中'],
  ['junior-physics', 13, 'senior-physics', 18, '机械能转化通向机械能守恒'],
  ['junior-physics', 20, 'senior-physics', 23, '欧姆定律延续到高中电路'],
  ['junior-physics', 21, 'senior-physics', 24, '电功率焦耳定律延续到高中'],
  ['junior-physics', 23, 'senior-physics', 26, '电与磁通向磁场与安培力'],
  ['junior-physics', 16, 'senior-physics', 37, '内能比热容通向分子动理论'],
  // 化学：初中 → 高中
  ['junior-chemistry', 0, 'senior-chemistry', 0, '物质分类入门通向分类与转化'],
  ['junior-chemistry', 6, 'senior-chemistry', 7, '原子结构离子通向周期律'],
  ['junior-chemistry', 7, 'senior-chemistry', 5, '化学式相对分子质量通向物质的量'],
  ['junior-chemistry', 10, 'senior-chemistry', 2, '方程式配平通向氧化还原'],
  ['junior-chemistry', 21, 'senior-chemistry', 18, '酸碱性质通向弱电解质电离'],
  ['junior-chemistry', 23, 'senior-chemistry', 19, '盐的性质通向盐类水解'],
  ['junior-chemistry', 1, 'senior-chemistry', 23, '实验安全操作延续到高中实验'],
  // 生物：初中 → 高中
  ['junior-biology', 0, 'senior-biology', 2, '细胞结构通向细胞膜与细胞器'],
  ['junior-biology', 4, 'senior-biology', 6, '光合作用延续到高中'],
  ['junior-biology', 5, 'senior-biology', 5, '呼吸作用通向细胞呼吸'],
  ['junior-biology', 17, 'senior-biology', 10, '性状显隐性通向孟德尔定律'],
  ['junior-biology', 6, 'senior-biology', 22, '生态系统延续到高中'],
  ['junior-biology', 11, 'senior-biology', 17, '神经调节延续到高中'],
  // 政治/历史/地理：初中 → 高中
  ['junior-politics', 16, 'senior-politics', 7, '基本政治制度通向人大制度'],
  ['junior-politics', 13, 'senior-politics', 9, '宪法地位通向全面依法治国'],
  ['junior-politics', 19, 'senior-politics', 4, '改革开放通向新发展理念'],
  ['junior-politics', 23, 'senior-politics', 22, '人类命运共同体延续到高中'],
  ['junior-history', 0, 'senior-history', 0, '史前文明通向中华文明起源'],
  ['junior-history', 14, 'senior-history', 9, '五四中共成立延续到高中'],
  ['junior-history', 18, 'senior-history', 14, '改革开放延续到高中'],
  ['junior-history', 23, 'senior-history', 23, '二战冷战通向多极化全球化'],
  ['junior-geography', 0, 'senior-geography', 0, '经纬网通向地球宇宙环境'],
  ['junior-geography', 4, 'senior-geography', 15, '气候类型通向气压带风带'],
  ['junior-geography', 16, 'senior-geography', 7, '自然灾害延续到高中'],
  ['junior-geography', 22, 'senior-geography', 12, '可持续发展延续到高中'],
  // 奥数挂数学链（不回边，避免环）
  ['primary-math', 7, 'olympiad', 0, '四则混合运算是计算技巧的根'],
  ['primary-math', 19, 'olympiad', 5, '鸡兔同笼应用题通向奥数专题'],
  ['primary-math', 18, 'olympiad', 9, '速度路程通向行程问题'],
  ['primary-math', 15, 'olympiad', 12, '图形面积通向割补等积变形'],
  ['junior-math', 27, 'olympiad', 25, '因式分解通向竞赛代数变形'],
  ['junior-math', 15, 'olympiad', 26, '一元一次不等式通向竞赛不等式'],
  ['junior-math', 21, 'olympiad', 27, '全等三角形通向几何证明'],
  // 孤立节点补边（保证 628 全覆盖）
  ['junior-physics', 2, 'senior-physics', 33, '声现象是机械波的直观前置'],
  ['junior-physics', 3, 'senior-physics', 38, '物态变化通向气体实验定律'],
  ['junior-biology', 3, 'senior-biology', 20, '被子植物一生通向植物激素调节'],
  ['junior-biology', 16, 'senior-biology', 9, '生殖发育通向减数分裂'],
  ['junior-biology', 22, 'senior-biology', 15, '分类多样性通向生物进化'],
  ['junior-math', 17, 'senior-math', 9, '实数平方根通向复数'],
  // k12-kg 对照补链（2026-12-27）：借其语文按年级串链、英语词汇/听力/写作
  // 阶梯的细粒度思路，边与文案自研，不复制其数据。原语文跨学段边 21 条、
  // 英语 12 条偏疏，补到细步：朗读/概括/名著/多文本、词汇主题/听力/写作。
  ['primary-chinese', 17, 'junior-chinese', 19, '看图写话审题通向作文审题立意'],
  ['primary-chinese', 10, 'junior-chinese', 22, '段落中心句通向散文主旨'],
  ['primary-chinese', 13, 'junior-chinese', 11, '古诗理解通向默写积累'],
  ['primary-chinese', 14, 'junior-chinese', 16, '文言入门通向句式翻译'],
  ['primary-chinese', 16, 'junior-chinese', 1, '成语积累通向词语辨析'],
  ['primary-chinese', 8, 'junior-chinese', 3, '句式转换通向病句修改'],
  ['junior-chinese', 8, 'senior-chinese', 6, '人物描写通向人物形象分析'],
  ['junior-chinese', 13, 'senior-chinese', 20, '炼字手法通向诗眼炼字'],
  ['junior-chinese', 16, 'senior-chinese', 8, '文言句式通向翻译方法'],
  ['junior-chinese', 17, 'senior-chinese', 18, '名著常识通向小说主题探究'],
  ['junior-chinese', 20, 'senior-chinese', 21, '选材结构通向素材运用论证'],
  ['junior-chinese', 22, 'senior-chinese', 12, '散文主旨通向散文赏析'],
  ['junior-chinese', 23, 'senior-chinese', 22, '信息提取通向多文本比较'],
  ['junior-chinese', 10, 'senior-chinese', 15, '议论文阅读通向议论文结构'],
  ['primary-english', 1, 'junior-english', 0, '颜色数字词汇通向日常词汇'],
  ['primary-english', 2, 'junior-english', 0, '家庭身体词汇通向日常词汇'],
  ['primary-english', 3, 'junior-english', 0, '动物食物词汇通向日常词汇'],
  ['primary-english', 4, 'junior-english', 19, 'be动词通向主谓一致'],
  ['primary-english', 5, 'junior-english', 3, '人称代词通向代词体系'],
  ['primary-english', 10, 'junior-english', 5, '名词单复数延续到初中'],
  ['primary-english', 11, 'junior-english', 4, '方位介词通向冠词介词'],
  ['primary-english', 14, 'junior-english', 13, '情态动词延续到初中'],
  ['primary-english', 19, 'junior-english', 20, '自我介绍写作通向阅读细节'],
  ['junior-english', 1, 'senior-english', 8, '形副辨析通向短语搭配'],
  ['junior-english', 4, 'senior-english', 20, '冠词介词通向主谓与代词'],
  ['junior-english', 8, 'senior-english', 2, '进行时通向时态体系'],
  ['junior-english', 9, 'senior-english', 1, '将来时通向时态体系'],
  ['junior-english', 11, 'senior-english', 2, '完成时辨析通向完成时体系'],
  ['junior-english', 13, 'senior-english', 3, '情态动词延续到高中'],
  ['junior-english', 16, 'senior-english', 14, '宾语从句通向名词性从句'],
  ['junior-english', 18, 'senior-english', 18, '状语从句延续到高中'],
  ['junior-english', 19, 'senior-english', 20, '主谓一致延续到高中'],
  ['junior-english', 22, 'senior-english', 10, '完形填空通向上下文逻辑'],
  ['junior-english', 23, 'senior-english', 5, '听力抓细节通向阅读细节'],
];

export const MASTERED_AT = 80;

// 学科族：同一学科跨学段串成一条整链
export const CHAIN_FAMILIES = {
  语文: ['primary-chinese', 'junior-chinese', 'senior-chinese'],
  数学: ['primary-math', 'junior-math', 'senior-math'],
  英语: ['primary-english', 'junior-english', 'senior-english'],
  物理: ['junior-physics', 'senior-physics'],
  化学: ['junior-chemistry', 'senior-chemistry'],
  生物: ['junior-biology', 'senior-biology'],
  道德与法治: ['junior-politics'],
  政治: ['senior-politics'],
  历史: ['junior-history', 'senior-history'],
  地理: ['junior-geography', 'senior-geography'],
  奥数: ['olympiad'],
  编程: ['programming'],
};

const nodeId = (key, idx) => `${key}:${idx}`;

// Kahn 拓扑排序：队列用下标推进代替 shift()（shift 是 O(n)，10186 节点时
// 整体退化为 O(n^2) 搬移）；同时算 depth。有环时 order 不全，validate 报错。
function topoOrder(nodes) {
  const indeg = new Map();
  const queue = [];
  for (const n of nodes.values()) {
    indeg.set(n.id, n.prereqs.length);
    if (!n.prereqs.length) queue.push(n.id);
  }
  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const id = queue[head];
    const node = nodes.get(id);
    order.push(id);
    for (const nx of node.next) {
      const nd = nodes.get(nx);
      if (nd.depth < node.depth + 1) nd.depth = node.depth + 1;
      const d = indeg.get(nx) - 1;
      indeg.set(nx, d);
      if (d === 0) queue.push(nx);
    }
  }
  return order;
}

// 下游影响数（补好它能解锁多少后续）：消费方只用 .size，
// 用位集求并集计数代替每节点存一个 Set（少分配、少内存）。
function downstreamCounts(nodes, order) {
  const pos = new Map(order.map((id, i) => [id, i]));
  const words = Math.max(1, Math.ceil(order.length / 32));
  const bits = new Map();
  const downstream = new Map();
  for (let i = order.length - 1; i >= 0; i--) {
    const id = order[i];
    const set = new Uint32Array(words);
    for (const nx of nodes.get(id).next) {
      const j = pos.get(nx);
      if (j === undefined) continue;
      set[j >> 5] |= 1 << (j & 31);
      const sub = bits.get(nx);
      if (sub) for (let w = 0; w < words; w++) set[w] |= sub[w];
    }
    bits.set(id, set);
    let size = 0;
    for (let w = 0; w < words; w++) {
      let x = set[w];
      while (x) { x &= x - 1; size++; }
    }
    downstream.set(id, { size });
  }
  return downstream;
}

// subjects: CONTENT_SUBJECTS 形态 [{key,group,subject,knowledgePoints:[{id,name,prerequisites:[id]}]}]
// 也兼容体验版解码形态 [{key,group,subject,kps:[{name,prereqs:[idx]}]}]
export function buildKnowledgeChain(subjects) {
  const nodes = new Map();
  const byKpId = new Map();
  for (const s of subjects) {
    const kps = s.knowledgePoints || s.kps || [];
    kps.forEach((k, idx) => {
      const id = nodeId(s.key, idx);
      nodes.set(id, {
        id, subjectKey: s.key, group: s.group, subject: s.subject, idx,
        name: k.name, grade: k.gradeLabel || k.grade || '',
        prereqs: [], next: [], depth: 0,
      });
      if (k.id) byKpId.set(k.id, id);
    });
  }
  const edges = [];
  const addEdge = (from, to, why, bridge) => {
    if (!nodes.has(from) || !nodes.has(to) || from === to) return false;
    const t = nodes.get(to);
    if (t.prereqs.includes(from)) return false;
    t.prereqs.push(from);
    nodes.get(from).next.push(to);
    edges.push({ from, to, why: why || '', bridge: !!bridge });
    return true;
  };
  for (const s of subjects) {
    const kps = s.knowledgePoints || s.kps || [];
    kps.forEach((k, idx) => {
      const to = nodeId(s.key, idx);
      const pres = k.prerequisites || (k.prereqs || []).map((i) => nodeId(s.key, i));
      for (const p of pres) addEdge(byKpId.get(p) || p, to, '', false);
    });
  }
  let bridges = 0;
  for (const [fk, fi, tk, ti, why] of CHAIN_BRIDGES) {
    if (addEdge(nodeId(fk, fi), nodeId(tk, ti), why, true)) bridges += 1;
  }
  const order = topoOrder(nodes);
  const downstream = downstreamCounts(nodes, order);
  return { nodes, edges, order, bridges, downstream };
}

export function validateChain(chain) {
  const errors = [];
  if (chain.order.length !== chain.nodes.size) {
    errors.push(`知识链有环：拓扑序 ${chain.order.length}/${chain.nodes.size}`);
  }
  const covered = new Set();
  for (const e of chain.edges) { covered.add(e.from); covered.add(e.to); }
  return {
    ok: errors.length === 0, errors,
    nodes: chain.nodes.size, edges: chain.edges.length,
    bridges: chain.bridges, covered: covered.size,
    roots: [...chain.nodes.values()].filter((n) => n.prereqs.length === 0).length,
    maxDepth: Math.max(...[...chain.nodes.values()].map((n) => n.depth)),
  };
}

// mastery: {nodeId: 0-100}；状态 已掌握/当前可学/未解锁
export function chainStatus(chain, mastery = {}) {
  const status = new Map();
  for (const id of chain.order) {
    const n = chain.nodes.get(id);
    const m = mastery[id];
    if (m != null && m >= MASTERED_AT) status.set(id, 'mastered');
    else if (n.prereqs.every((p) => status.get(p) === 'mastered')) status.set(id, 'current');
    else status.set(id, 'locked');
  }
  return status;
}

// 某节点没掌握的前置（按链序，最靠根的排前面）——补链顺序
export function unmasteredAncestors(chain, mastery, id) {
  const seen = new Set();
  const walk = (x) => {
    for (const p of chain.nodes.get(x)?.prereqs || []) {
      if (!seen.has(p)) { seen.add(p); walk(p); }
    }
  };
  walk(id);
  const pos = new Map(chain.order.map((x, i) => [x, i]));
  return [...seen]
    .filter((x) => (mastery[x] ?? 0) < MASTERED_AT)
    .sort((a, b) => pos.get(a) - pos.get(b));
}

// 刨根问底落到链上：最早没掌握的祖先就是链上根源
export function chainRoot(chain, mastery, id) {
  const anc = unmasteredAncestors(chain, mastery, id);
  return anc.length ? chain.nodes.get(anc[0]) : null;
}

// 薄弱按链排序：没掌握且下游影响大的排前面（补它解锁最多）
export function weakestByChain(chain, mastery = {}, limit = 10, filter = null) {
  const status = chainStatus(chain, mastery);
  return chain.order
    .map((id) => chain.nodes.get(id))
    .filter((n) => status.get(n.id) !== 'mastered' && (!filter || filter(n)))
    .map((n) => ({
      node: n, mastery: mastery[n.id] ?? null, status: status.get(n.id),
      downstream: chain.downstream.get(n.id)?.size || 0,
    }))
    .sort((a, b) => (b.downstream - a.downstream)
      || ((a.mastery ?? 0) - (b.mastery ?? 0)))
    .slice(0, limit);
}

// 计划按链顺序：当前可学的按拓扑序排，学完一环解锁下一环
export function planByChain(chain, mastery = {}, limit = 5, filter = null) {
  const status = chainStatus(chain, mastery);
  return chain.order
    .map((id) => chain.nodes.get(id))
    .filter((n) => status.get(n.id) === 'current' && (!filter || filter(n)))
    .slice(0, limit);
}

// ---------- 细粒度子环扩链（自研，不复制 EduGraph 数据） ----------
// 用户选 C：只借鉴「细粒度先修图谱」思路，子环与边全部自研派生自
// 我们自己的讲解 summary / 公式 formula / 题库 questions / 探针 probes /
// 深挖 deepdiveNodes，不取 EduGraph 的知识点与先修边集，无署名/SA 义务。
// 每知识点拆 16 子环：概念理解 → 公式/要点 → 方法步骤 → 审题拆解 →
// 例题示范 → 基础题型 → 变式训练 → 进阶题型 → 干扰项辨析 → 易错辨析 →
// 探针自检 → 错因归类 → 深挖迁移 → 综合应用 → 限时仿真 → 复测巩固
// （5 题 2 探针入环，审题/干扰项/错因/仿真取题干、选项干扰项、
// 探针诊断与考频派生，自研仿真不冒充真题）；
// 环内顺序边 + 跨知识点边（前置的方法+易错+错因+深挖+复测 → 后续概念）
// + 跨学科边（源学科深挖环 → 目标概念环）+ 每科 6 个能力/素养节点
// （审题→推理→迁移→表达→综合探究→复盘，挂在该科代表知识点的复测环后）。
// 数理试点（数学全学段+奥数+物理）200 知识点先行校验，再扩全科 628。
export const SUBRING_TYPES = [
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

// 能力/素养节点（自研）：每科 6 个，detail 按学科类别模板 + 该科代表
// 知识点名派生，不空转；边：代表知识点复测环 → 对应能力环，能力环
// 顺序串联（审题→推理→迁移→表达→综合探究→复盘）。
export const ABILITY_TYPES = [
  { type: 'ability-read', label: '审题与信息提取' },
  { type: 'ability-reason', label: '推理与建模' },
  { type: 'ability-transfer', label: '变式迁移' },
  { type: 'ability-express', label: '规范表达与检验' },
  { type: 'ability-inquiry', label: '综合探究' },
  { type: 'ability-review', label: '复盘与自主学习' },
];
function abilityDetail(subject, group, label, kpNames) {
  const [a, b, c] = kpNames;
  const cat = ['数学', '物理', '化学', '奥数', '编程'].includes(subject) ? 'sci'
    : ['语文', '英语'].includes(subject) ? 'lang'
    : ['生物', '地理'].includes(subject) ? 'nat' : 'hum';
  const T = {
    '审题与信息提取': {
      sci: `读${group}${subject}题先圈条件、所求与单位，如「${a}」先分清已知量再选公式，不漏隐含条件。`,
      lang: `读${group}${subject}题先定位题干要求与文本出处，如「${a}」回原文找依据，不凭印象作答。`,
      nat: `读${group}${subject}题先定位结构/区域与材料信息，如「${a}」把图表数据转成文字条件。`,
      hum: `读${group}${subject}题先圈主体、时间与设问角度，如「${a}」分清材料观点与教材观点。`,
    },
    '推理与建模': {
      sci: `把「${b}」这类问题抽象成模型：变量、关系式与适用范围先写清，再推导求解。`,
      lang: `围绕「${b}」做文本推断：由词句到主旨、由现象到手法，每一步都有原文证据。`,
      nat: `围绕「${b}」做过程推理：结构→功能、因→果链条完整，不跳步下结论。`,
      hum: `围绕「${b}」做材料推理：事实→观点→结论，区分史实、解释与评价。`,
    },
    '变式迁移': {
      sci: `「${b}」换数字、换情境、逆向设问仍能识别同一模型，方法不靠背题型。`,
      lang: `「${b}」的方法迁移到新文本：规则不变、语境变了仍能判断。`,
      nat: `「${b}」的原理迁移到新区域/新物种：先判条件是否相同再套结论。`,
      hum: `「${b}」的分析框架迁移到新材料：主体与背景变了，角度不漏。`,
    },
    '规范表达与检验': {
      sci: `「${c}」作答步骤完整、单位与有效数字规范，结果回代检验范围与合理性。`,
      lang: `「${c}」作答分点、引用准确、表述完整，写完对照设问逐项复查。`,
      nat: `「${c}」作答术语准确、因果表述完整，图表结论与文字一致。`,
      hum: `「${c}」作答观点明确、史实/依据支撑、分点规范，不空喊口号。`,
    },
    '综合探究': {
      sci: `跨「${a}」到「${c}」串联多知识点解综合题，并能设计验证步骤说明为什么。`,
      lang: `跨文本比较「${a}」与「${c}」的异同，提出自己的判断并给出证据链。`,
      nat: `综合「${a}」到「${c}」解释真实情境问题，提出可检验的假设。`,
      hum: `综合「${a}」到「${c}」多角度评价事件/观点，兼顾背景与影响。`,
    },
    '复盘与自主学习': {
      sci: `${group}${subject}错题按概念/公式/计算/审题归因，回到知识链最早未过环补起，隔天复测。`,
      lang: `${group}${subject}错题按规则/语境/表达归因，积累易错词句与答题框架，隔天复测。`,
      nat: `${group}${subject}错题按结构/过程/图表归因，画过程图复盘，隔天复测。`,
      hum: `${group}${subject}错题按史实/角度/表述归因，整理时间线与观点框架，隔天复测。`,
    },
  };
  return T[label][cat];
}

// 跨学科边（自研）：[fromKey, fromIdx, toKey, toIdx, 为什么先学它]
// 只加在细链层（源深挖环→目标概念环），不改主链；方向按
// 语数英→理化生地史政、化学→生物、历史→政治、生物→地理 排布，无环。
export const CROSS_SUBJECT_EDGES = [
  // 数学 → 物理
  ['junior-math', 12, 'junior-physics', 0, '坐标系与位置描述是参照物/机械运动的语言'],
  ['junior-math', 8, 'junior-physics', 1, '一元一次方程是速度公式变形的根'],
  ['junior-math', 54, 'senior-physics', 6, '三角函数是力的分解求分力的工具'],
  ['junior-math', 31, 'senior-physics', 6, '勾股定理是力的合成求合力的工具'],
  ['junior-math', 36, 'senior-physics', 3, '一次函数图象斜率就是 v-t 图的加速度'],
  ['senior-math', 8, 'senior-physics', 6, '平面向量是力/速度合成的数学本体'],
  ['senior-math', 4, 'senior-physics', 32, '三角函数图象是简谐运动位移图象的原型'],
  ['senior-math', 20, 'senior-physics', 2, '导数是变化率，加速度就是速度的变化率'],
  // 数学 → 化学 / 生物 / 地理 / 政治
  ['primary-math', 13, 'junior-chemistry', 20, '百分数是溶质质量分数计算的根'],
  ['junior-math', 5, 'junior-chemistry', 4, '科学记数法才能读懂分子原子的微观数量'],
  ['junior-math', 28, 'senior-chemistry', 5, '分式与比例是物质的量换算的工具'],
  ['senior-math', 3, 'senior-chemistry', 18, '对数是 pH 计算的数学本体'],
  ['junior-math', 49, 'senior-biology', 10, '概率初步是孟德尔遗传比例计算的根'],
  ['senior-math', 14, 'senior-biology', 11, '古典概型是伴性遗传患病概率的工具'],
  ['junior-math', 38, 'senior-biology', 21, '平均数与抽样是种群密度调查的统计根'],
  ['primary-math', 14, 'junior-geography', 1, '周长面积与比例是地图比例尺的根'],
  ['junior-math', 12, 'junior-geography', 0, '坐标系是经纬网定位的数学原型'],
  ['junior-math', 38, 'junior-geography', 3, '平均数是平均气温/降水统计的根'],
  ['senior-math', 13, 'senior-geography', 8, '抽样与数字特征是人口数据分析的工具'],
  ['primary-math', 13, 'senior-politics', 5, '百分数与比例是收入分配占比题的根'],
  // 化学 → 生物 / 地理；物理 → 化学 / 地理 / 生物
  ['junior-chemistry', 2, 'junior-biology', 4, '氧气与二氧化碳性质是光合作用的化学根'],
  ['junior-chemistry', 18, 'junior-biology', 1, '溶液与浓度是细胞吸水失水的根'],
  ['senior-chemistry', 2, 'senior-biology', 5, '氧化还原是细胞呼吸电子传递的化学根'],
  ['senior-chemistry', 15, 'senior-biology', 1, '糖类油脂蛋白质化学是生物大分子的前置'],
  ['senior-chemistry', 9, 'senior-geography', 23, '硫氮氧化物与碳排放是全球气候变化的化学根'],
  ['senior-physics', 37, 'senior-chemistry', 11, '分子动理论是反应速率碰撞理论的物理根'],
  ['junior-physics', 10, 'senior-geography', 15, '大气压强是气压带与风的物理根'],
  ['junior-physics', 5, 'junior-biology', 11, '透镜成像是眼睛视觉形成的光学根'],
  // 语文 → 历史 / 政治 / 地理
  ['junior-chinese', 14, 'junior-history', 3, '文言实词是读懂史料原文的根'],
  ['senior-chinese', 3, 'senior-history', 2, '实词推断是秦汉史料题的阅读根'],
  ['junior-chinese', 10, 'junior-politics', 18, '议论文论点论据是政治材料题的答题根'],
  ['senior-chinese', 9, 'senior-politics', 20, '古代散文议论说理是逻辑思维的文本根'],
  ['junior-chinese', 9, 'junior-geography', 23, '说明文信息提取是地理综合判读的阅读根'],
  // 历史 → 政治；生物 → 地理
  ['junior-history', 18, 'junior-politics', 19, '改革开放史实是共同富裕观点的事实根'],
  ['senior-history', 14, 'senior-politics', 4, '改革开放历程是新发展理念的事实根'],
  ['junior-biology', 6, 'junior-geography', 22, '生态系统是区域可持续发展的生物根'],
  ['senior-biology', 22, 'senior-geography', 12, '生态系统物质循环是环境与发展的根'],
  // 二期扩边（自研）：数理化生地语英史政再补 24 条
  ['junior-math', 50, 'junior-physics', 20, '反比例关系是欧姆定律电流电压关系的数学原型'],
  ['senior-math', 16, 'senior-physics', 27, '圆的方程是带电粒子圆周运动轨迹的数学本体'],
  ['junior-math', 52, 'junior-physics', 5, '相似三角形对应边成比例是透镜成像大小关系的根'],
  ['junior-math', 8, 'junior-chemistry', 11, '一元一次方程是方程式计算设未知数求解的根'],
  ['senior-math', 19, 'senior-biology', 21, '等比数列是种群指数增长模型的数学本体'],
  ['junior-math', 54, 'junior-geography', 1, '三角函数坡度概念是等高线疏密判读的根'],
  ['senior-math', 8, 'senior-geography', 2, '平面向量是风向风速合成的数学本体'],
  ['senior-english', 16, 'senior-chinese', 0, '长难句拆解能力迁移到论述类文本信息筛选'],
  ['junior-english', 20, 'junior-geography', 23, '细节定位阅读法迁移到地理材料综合判读'],
  ['junior-physics', 6, 'junior-chemistry', 18, '质量密度概念是溶液浓度理解的物理根'],
  ['senior-physics', 38, 'senior-chemistry', 5, '气体实验定律是气体摩尔体积的物理根'],
  ['junior-physics', 9, 'junior-biology', 8, '压强概念是血压与血液循环的物理根'],
  ['senior-physics', 20, 'senior-biology', 17, '电场与电势差是神经冲动膜电位的物理根'],
  ['junior-chemistry', 22, 'junior-biology', 7, 'pH 与酸碱中和是胃酸消化与酸碱平衡的化学根'],
  ['senior-chemistry', 8, 'senior-biology', 1, '化学键与分子结构是蛋白质核酸结构的化学根'],
  ['junior-chemistry', 14, 'senior-geography', 23, '燃烧与碳排放是全球气候变化的化学根'],
  ['junior-history', 3, 'junior-politics', 17, '秦中央集权制度是理解国家机构设置的史实根'],
  ['senior-history', 19, 'senior-politics', 17, '工业革命与世界市场是经济全球化的史实根'],
  ['junior-biology', 4, 'senior-geography', 6, '光合作用与植被分布是土壤形成与植被的生物根'],
  ['senior-biology', 6, 'senior-geography', 6, '光合作用碳循环是植被与土壤的生物根'],
  ['junior-chinese', 9, 'junior-chemistry', 1, '说明文步骤信息提取是实验操作规程阅读的根'],
  ['senior-chinese', 7, 'senior-biology', 23, '实用类文本信息筛选是基因工程材料题的阅读根'],
  ['junior-math', 39, 'senior-biology', 21, '方差与数据波动是种群数量波动分析的统计根'],
  ['senior-math', 23, 'senior-politics', 5, '随机变量与风险分布是收入保障与保险理解的数学根'],
  // 数学 → 编程（编程主链科内先修已全覆盖，此处只加跨学科细链边）
  ['primary-math', 7, 'programming', 5, '四则混合运算顺序是运算积木求值的根'],
  ['primary-math', 14, 'programming', 3, '周长与边长认识是画正多边形定边长的根'],
  ['junior-math', 8, 'programming', 17, '一元一次方程的未知数思想通向变量与赋值'],
  ['junior-math', 15, 'programming', 23, '不等式判断通向 if 条件分支'],
  ['junior-math', 35, 'programming', 31, '函数概念的对应关系通向编程函数的参数与返回值'],
  ['junior-math', 38, 'programming', 28, '平均数统计通向列表遍历与统计'],
  ['senior-math', 19, 'programming', 50, '数列递推关系是动态规划状态转移的数学原型'],
];
export const FINE_PILOT_KEYS = [
  'primary-math', 'junior-math', 'senior-math', 'olympiad',
  'junior-physics', 'senior-physics',
];

const splitSentences = (t) => String(t || '')
  .split(/(?<=[。；;])\s*/).map((x) => x.trim()).filter(Boolean);

// 学科族方法模板（自研）：summary 无程序性句子时的方法环兜底
function methodTemplate(subject, name) {
  if (['数学', '物理', '化学', '奥数', '编程'].includes(subject)) {
    return `做「${name}」题：先审条件与所求，再选公式/定理，分步计算，最后检验范围、单位与合理性。`;
  }
  if (['语文', '英语'].includes(subject)) {
    return `做「${name}」题：先审题定位，再套规则/回原文找依据，对照语境判断，最后复查表述。`;
  }
  if (['生物', '地理'].includes(subject)) {
    return `做「${name}」题：先定位结构/区域与过程，再提取材料信息，联系原理推断，最后规范作答。`;
  }
  return `做「${name}」题：先定位主体与时空背景，再提取材料要点，联系观点分析，最后规范作答。`;
}

const Q_TYPE_LABEL = { choice: '选择题', fill: '填空题', solve: '解答题' };
const clip = (t, n) => {
  const s = String(t || '').replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, n)}…` : s;
};

// 从一科数据派生某知识点的 16 子环（detail 全部来自自研内容：
// 讲解/公式/题库代表题/探针诊断/深挖为什么，无深挖时用迁移模板）
export function deriveSubrings(subjectData, kp) {
  const sentences = splitSentences(kp.summary);
  const concept = sentences[0] || kp.summary || kp.name;
  const formula = kp.formula
    || sentences.find((x) => x !== concept)
    || `抓住「${kp.name}」的判据与适用条件，先判断再作答。`;
  const procedural = sentences
    .filter((x) => /(步骤|先|再|然后|最后|顺序|方法)/.test(x))
    .sort((a, b) => b.length - a.length)[0];
  const method = procedural && procedural !== concept
    ? procedural : methodTemplate(subjectData.subject, kp.name);
  const deep = (subjectData.deepdiveNodes || [])
    .find((d) => (d.kpId || d.knowledgePointId) === kp.id && (d.misconception || d.why));
  const kpProbes = (subjectData.probes || [])
    .filter((p) => (p.kpId || p.knowledgePointId) === kp.id);
  const probe = kpProbes.find((p) => p.rootCauseHint) || kpProbes[0];
  const probe2 = kpProbes.find((p) => p !== probe);
  const warnSentence = sentences.find((x) => /(不要|不能|易错|注意|混淆|区别)/.test(x));
  const pitfall = (deep && deep.misconception)
    || (probe && probe.rootCauseHint)
    || warnSentence
    || `易把「${kp.name}」与相邻概念混淆：作答前先核对适用条件与边界，再下结论。`;
  // 题型环：本点题库里挑基础代表题与进阶代表题（真题干+突破口）
  const qs = (subjectData.questions || [])
    .filter((q) => (q.kpId || q.knowledgePointId) === kp.id);
  const byDiff = [...qs].sort((a, b) => (a.difficulty || 2) - (b.difficulty || 2));
  const basicQ = byDiff[0];
  const hardQ = [...qs].sort((a, b) =>
    ((b.difficulty || 2) - (a.difficulty || 2))
    || ((b.type === 'solve') - (a.type === 'solve')))
    .find((q) => q !== basicQ) || byDiff[byDiff.length - 1];
  // 剩余 3 题各占一环：例题示范（带答案讲解）/ 变式训练 / 综合应用
  const restQs = byDiff.filter((q) => q !== basicQ && q !== hardQ);
  const [exampleQ, variantQ, applyQ] = restQs;
  const example = exampleQ
    ? `例题示范（${Q_TYPE_LABEL[exampleQ.type] || exampleQ.type}）：「${clip(exampleQ.stem, 56)}」答案：${clip(exampleQ.answer, 40)}。讲解：${clip(exampleQ.explanation, 84)}`
    : `例题示范：照方法环步骤完整做一遍「${kp.name}」基础题，边做边说判据。`;
  const variant = variantQ
    ? `变式训练（${Q_TYPE_LABEL[variantQ.type] || variantQ.type}·难度${variantQ.difficulty || 2}）：「${clip(variantQ.stem, 56)}」变式要点：${clip(variantQ.rootCauseHint || variantQ.explanation, 64)}`
    : `变式训练：把「${kp.name}」基础题换数字/换设问再做，方法不变。`;
  const apply = applyQ
    ? `综合应用（${Q_TYPE_LABEL[applyQ.type] || applyQ.type}·难度${applyQ.difficulty || 2}${kp.examFreq ? '·' + kp.examFreq + '频考点' : ''}）：「${clip(applyQ.stem, 56)}」切入：${clip(applyQ.rootCauseHint || applyQ.explanation, 64)}`
    : `综合应用：把「${kp.name}」与相邻知识点串联成综合题分步推进。`;
  const drill = basicQ
    ? `基础题型（${Q_TYPE_LABEL[basicQ.type] || basicQ.type}）：「${clip(basicQ.stem, 56)}」要点：${clip(basicQ.rootCauseHint || basicQ.explanation, 64)}`
    : `先做「${kp.name}」基础题：套公式/判据直接作答，错了回概念环补。`;
  const challenge = hardQ
    ? `进阶题型（${Q_TYPE_LABEL[hardQ.type] || hardQ.type}·难度${hardQ.difficulty || 2}）：「${clip(hardQ.stem, 56)}」突破口：${clip(hardQ.rootCauseHint || hardQ.explanation, 64)}`
    : `再做「${kp.name}」综合题：多条件串联，先拆条件再分步推进。`;
  // 探针环：真探针题干 + 选错诊断（刨根自检）
  const probeDetail = probe
    ? `自检探针：「${clip(probe.stem, 56)}」选错多半是：${clip(probe.diagnoses || probe.explanation || probe.rootCauseHint, 84)}`
    : `自检：能不能不看讲解说清「${kp.name}」的判据与一个反例？说不清回概念环。`;
  // 深挖环：有深挖节点用「为什么成立」，没有用迁移应用（讲解余句+模板）
  const restSentence = sentences.find((x) => x !== concept && x !== formula && x !== method);
  const deepDetail = (deep && deep.why)
    ? `深挖「${deep.title}」为什么成立：${clip(deep.why, 110)}`
    : `迁移应用：把「${kp.name}」换到新情境先识别判据（${clip(kp.formula || formula, 40)}）再作答。${restSentence ? clip(restSentence, 72) : ''}`;
  const reviewDetail = probe2
    ? `隔天复测探针：「${clip(probe2.stem, 56)}」答错说明：${clip(probe2.diagnoses || probe2.explanation || probe2.rootCauseHint, 84)}复测过关才算这一环学透。`
    : `隔天复测：不看讲解重做「${kp.name}」进阶题并说清易错点，过关才算学透。`;
  // 新增四环（自研派生）：审题拆解取例题题干+判据，干扰项辨析取选择题
  // 真干扰项，错因归类汇总本点全部题根源提示+探针诊断，限时仿真取
  // 进阶题+考频（自研仿真题，明示非真题）。
  const readingQ = exampleQ || basicQ;
  const reading = readingQ
    ? `审题拆解：题干「${clip(readingQ.stem, 56)}」先圈条件与所求，再对照判据「${clip(kp.formula || formula, 40)}」决定第一步；突破口：${clip(readingQ.rootCauseHint || readingQ.explanation, 56)}`
    : `审题拆解：读「${kp.name}」题先圈条件、所求与隐含条件，再选判据。`;
  const choiceQ = [...qs].filter((q) => (q.options || []).length > 2)
    .sort((a, b) => (b.difficulty || 2) - (a.difficulty || 2))[0];
  const wrongOpts = choiceQ
    ? choiceQ.options.filter((o) => o !== choiceQ.answer) : [];
  const distractor = choiceQ
    ? `干扰项辨析：「${clip(choiceQ.stem, 48)}」正确项「${clip(choiceQ.answer, 36)}」；干扰项「${wrongOpts.map((o) => clip(o, 28)).join('」「')}」逐个说清错在哪，判据：${clip(choiceQ.explanation, 64)}`
    : `干扰项辨析：把「${kp.name}」相邻概念逐个排除，说清每个错项错在哪。`;
  const hints = [...new Set(qs.map((q) => q.rootCauseHint).filter(Boolean))];
  const diagText = kpProbes.map((x) => x.diagnoses
    || (x.distractorDiagnoses || []).find(Boolean)
    || x.explanation || x.rootCauseHint).filter(Boolean);
  const errorcause = `错因归类：本点高频错因——${hints.slice(0, 4).map((h) => clip(h, 36)).join('；')}。${diagText.length ? `探针诊断：${clip(diagText[0], 64)}` : ''}答错先对号入座归到哪一类，再回对应环补，不盲目刷题。`;
  const freqLabel = typeof kp.examFreq === 'number'
    ? `考频${kp.examFreq}/5` : `${kp.examFreq || '中'}频考点`;
  const mock = hardQ
    ? `限时仿真（自研仿真题，非真题·${freqLabel}）：3分钟独立完成「${clip(hardQ.stem, 56)}」，不看讲解；自评标准：${clip(hardQ.answer, 36)}（${clip(hardQ.explanation, 56)}）。超时或答错回方法环与错因环。`
    : `限时仿真（自研仿真题，非真题）：限时独立完成「${kp.name}」进阶题并自评。`;
  const details = {
    concept,
    formula: formula.length < 10 ? `「${kp.name}」要点：${formula}` : formula,
    method, reading, example, drill, variant, challenge, distractor,
    pitfall: pitfall.length < 10 ? `「${kp.name}」易错：${pitfall}` : pitfall,
    probe: probeDetail, errorcause, deep: deepDetail, apply, mock, review: reviewDetail,
  };
  const sources = {
    concept: '自研讲解', formula: '自研公式/讲解', method: '自研讲解/模板',
    reading: '自研题库·审题拆解', distractor: '自研题库·干扰项',
    errorcause: '自研题库根源提示+探针诊断', mock: '自研仿真题·非真题',
    example: '自研题库·例题示范', drill: '自研题库·基础代表题',
    variant: '自研题库·变式题', challenge: '自研题库·进阶代表题',
    apply: '自研题库·综合题', review: '自研探针·复测诊断',
    pitfall: deep ? '自研深挖·常见误解' : probe ? '自研探针·根源提示' : '自研讲解/模板',
    probe: '自研探针·选错诊断',
    deep: (deep && deep.why) ? '自研深挖·为什么成立' : '自研讲解·迁移模板',
  };
  return SUBRING_TYPES.map(({ type, label }) => ({
    type, label, name: `${kp.name}·${label}`, detail: details[type],
    source: sources[type],
  }));
}

// 细链：subjects 为 CONTENT_SUBJECTS；keys 限定试点学科（null=全科）。
// 主链边只保留两端都在范围内的，跨界边不进试点图（全科时齐全）。
export function buildFineChain(subjects, mainChain, keys = null) {
  const inScope = (key) => !keys || keys.includes(key);
  const nodes = new Map();
  const byKp = new Map();
  for (const s of subjects) {
    if (!inScope(s.key)) continue;
    (s.knowledgePoints || []).forEach((k, idx) => {
      const kpId = nodeId(s.key, idx);
      const subs = deriveSubrings(s, k).map((sub) => {
        const id = `${kpId}#${sub.type}`;
        const node = {
          id, kpId, subjectKey: s.key, group: s.group, subject: s.subject,
          idx, kpName: k.name, grade: k.gradeLabel || k.grade || '',
          ...sub, prereqs: [], next: [], depth: 0,
        };
        nodes.set(id, node);
        return node;
      });
      byKp.set(kpId, subs);
    });
  }
  // 能力/素养节点：每科 6 个（代表知识点取首/中/末三环名派生 detail）
  const abilityBySubject = new Map();
  for (const s of subjects) {
    if (!inScope(s.key)) continue;
    const kps = s.knowledgePoints || [];
    if (!kps.length) continue;
    const names = [kps[0].name, kps[Math.floor(kps.length / 2)].name,
      kps[kps.length - 1].name];
    const abs = ABILITY_TYPES.map(({ type, label }) => {
      const id = `${s.key}#${type}`;
      const node = {
        id, kpId: `${s.key}:ability`, subjectKey: s.key, group: s.group,
        subject: s.subject, idx: -1, kpName: `${s.group}·${s.subject}`,
        grade: '', type, label, name: `${s.group}·${s.subject}·${label}`,
        detail: abilityDetail(s.subject, s.group, label, names),
        source: '自研能力素养节点', kpTotal: kps.length,
        prereqs: [], next: [], depth: 0,
      };
      nodes.set(id, node);
      return node;
    });
    abilityBySubject.set(s.key, abs);
  }
  const edges = [];
  const addEdge = (from, to, why, kind) => {
    if (!nodes.has(from) || !nodes.has(to) || from === to) return false;
    const t = nodes.get(to);
    if (t.prereqs.includes(from)) return false;
    t.prereqs.push(from);
    nodes.get(from).next.push(to);
    edges.push({ from, to, why: why || '', kind });
    return true;
  };
  // 环内顺序：概念→公式/要点→方法→基础题型→进阶题型→易错→探针→深挖
  for (const subs of byKp.values()) {
    for (let i = 0; i + 1 < subs.length; i++) {
      addEdge(subs[i].id, subs[i + 1].id,
        `先过${subs[i].label}，再进${subs[i + 1].label}`, 'intra');
    }
  }
  // 跨知识点：前置的方法+易错+深挖都过关，后续概念才好理解
  let inter = 0;
  const typeIdx = Object.fromEntries(SUBRING_TYPES.map((t, i) => [t.type, i]));
  for (const e of mainChain.edges) {
    if (!byKp.has(e.from) || !byKp.has(e.to)) continue;
    const fromSubs = byKp.get(e.from);
    const toConcept = byKp.get(e.to)[0];
    const byType = {
      method: fromSubs[typeIdx.method], pitfall: fromSubs[typeIdx.pitfall],
      errorcause: fromSubs[typeIdx.errorcause], deep: fromSubs[typeIdx.deep],
      review: fromSubs[typeIdx.review],
    };
    if (addEdge(byType.method.id, toConcept.id,
      e.why || '前置方法熟练，后续概念才好理解', 'inter')) inter += 1;
    if (addEdge(byType.pitfall.id, toConcept.id,
      '前置易错辨清，后续才不带病推进', 'inter')) inter += 1;
    if (addEdge(byType.errorcause.id, toConcept.id,
      '前置错因归类过关，后续才不重复踩坑', 'inter')) inter += 1;
    if (addEdge(byType.deep.id, toConcept.id,
      '前置深挖迁移过关，后续概念才接得住', 'inter')) inter += 1;
    if (addEdge(byType.review.id, toConcept.id,
      '前置复测巩固过关，后续概念才不带病推进', 'inter')) inter += 1;
  }
  // 跨学科：源学科深挖环 → 目标学科概念环（试点范围外自动跳过）
  let cross = 0;
  for (const [fk, fi, tk, ti, why] of CROSS_SUBJECT_EDGES) {
    const fromSubs = byKp.get(nodeId(fk, fi));
    const toSubs = byKp.get(nodeId(tk, ti));
    if (!fromSubs || !toSubs) continue;
    const deepNode = fromSubs[typeIdx.deep];
    if (addEdge(deepNode.id, toSubs[0].id, why, 'cross')) cross += 1;
  }
  // 能力边：代表知识点（首/四分之一/中/四分之三/末/末）复测环 → 能力环，
  // 能力环顺序串联。kind='ability' 单独计数。
  let ability = 0;
  const subjectByKey = new Map(subjects.map((x) => [x.key, x]));
  for (const [key, abs] of abilityBySubject) {
    const kps = subjectByKey.get(key).knowledgePoints;
    const picks = [0, Math.floor(kps.length / 4), Math.floor(kps.length / 2),
      Math.floor((kps.length * 3) / 4), kps.length - 1, kps.length - 1];
    abs.forEach((ab, i) => {
      const fromSubs = byKp.get(nodeId(key, picks[i]));
      const reviewNode = fromSubs[typeIdx.review];
      if (addEdge(reviewNode.id, ab.id,
        `代表环「${kps[picks[i]].name}」复测过关，${ab.label}才有根基`, 'ability')) ability += 1;
      if (i > 0 && addEdge(abs[i - 1].id, ab.id,
        `先过${abs[i - 1].label}，再进${ab.label}`, 'ability')) ability += 1;
    });
  }
  const order = topoOrder(nodes);
  return {
    nodes, edges, order, byKp, inter, cross, ability, abilityBySubject,
    intra: edges.length - inter - cross - ability,
    kpCount: byKp.size,
    pos: new Map(order.map((x, i) => [x, i])),
  };
}

export function validateFineChain(fine) {
  const errors = [];
  if (fine.order.length !== fine.nodes.size) {
    errors.push(`细链有环：拓扑序 ${fine.order.length}/${fine.nodes.size}`);
  }
  for (const [kpId, subs] of fine.byKp) {
    if (subs.length !== SUBRING_TYPES.length) {
      errors.push(`${kpId} 子环数=${subs.length}`);
    }
    for (const sub of subs) {
      if (!sub.detail || sub.detail.length < 6) {
        errors.push(`${sub.id} detail 空转`);
      }
    }
  }
  return {
    ok: errors.length === 0, errors,
    kpCount: fine.kpCount, nodes: fine.nodes.size, edges: fine.edges.length,
    intra: fine.intra, inter: fine.inter, cross: fine.cross,
    ability: fine.ability,
    abilityNodes: [...fine.abilityBySubject.values()].reduce((a, x) => a + x.length, 0),
    maxDepth: Math.max(0, ...[...fine.nodes.values()].map((n) => n.depth)),
  };
}

// 子环掌握：显式子环掌握度（kpId#type）优先；否则由知识点掌握度分档推断
// （16 环阈值 8/14/20/26/32/38/44/50/56/62/68/72/76/78/80/80，≥80 十六环全过）。
// 能力节点按该科已掌握知识点占比推断（15%→90% 六档）。
const SUBRING_RANK = Object.fromEntries(SUBRING_TYPES.map((t, i) => [t.type, i]));
const ABILITY_RANK = Object.fromEntries(ABILITY_TYPES.map((t, i) => [t.type, i]));
const SUBRING_THRESHOLDS = [8, 14, 20, 26, 32, 38, 44, 50, 56, 62, 68, 72, 76, 78, 80, 80];
const ABILITY_THRESHOLDS = [0.15, 0.3, 0.45, 0.6, 0.75, 0.9];

// abilityCounts: 可选 Map(subjectKey -> 已掌握知识点数)，fineStatus 全图
// 计算时传入，避免 132 个能力节点各自重扫全科知识点。
function fineMasteredCached(fine, mastery, subId, abilityCounts) {
  if ((mastery[subId] ?? 0) >= MASTERED_AT) return true;
  const node = fine.nodes.get(subId);
  if (!node) return false;
  if (node.type.startsWith('ability-')) {
    let mastered = abilityCounts?.get(node.subjectKey);
    if (mastered === undefined) {
      mastered = 0;
      for (let i = 0; i < (node.kpTotal || 0); i++) {
        if ((mastery[`${node.subjectKey}:${i}`] ?? 0) >= MASTERED_AT) mastered += 1;
      }
      abilityCounts?.set(node.subjectKey, mastered);
    }
    return node.kpTotal > 0
      && mastered / node.kpTotal >= ABILITY_THRESHOLDS[ABILITY_RANK[node.type]];
  }
  const kp = mastery[node.kpId] ?? 0;
  return kp >= SUBRING_THRESHOLDS[SUBRING_RANK[node.type]];
}

export function fineMastered(fine, mastery, subId) {
  return fineMasteredCached(fine, mastery, subId, null);
}

export function fineStatus(fine, mastery = {}) {
  const status = new Map();
  const abilityCounts = new Map();
  for (const id of fine.order) {
    const n = fine.nodes.get(id);
    if (fineMasteredCached(fine, mastery, id, abilityCounts)) status.set(id, 'mastered');
    else if (n.prereqs.every((p) => status.get(p) === 'mastered')) status.set(id, 'current');
    else status.set(id, 'locked');
  }
  return status;
}

// 某知识点子环进度（已过几环）
export function subringProgress(fine, mastery, kpId) {
  const subs = fine.byKp.get(kpId) || [];
  return {
    done: subs.filter((s) => fineMastered(fine, mastery, s.id)).length,
    total: subs.length,
  };
}
