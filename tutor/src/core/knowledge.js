// 知识库：公式/公理节点、知识点图谱、教材目录示例、练习题库、探针组。
// 内容均为自研讲解；教材只做目录对齐（人教版），不复制教材原文/插图/课后题。
// 节点正文里 [[节点id|显示文字]] 表示可点击深挖的引用，UI 渲染成虚线标记。

function node(id, title, formula, definition, why, example, misconception) {
  return {
    id, title, formula, definition, why, example, misconception,
    // 与界面样品兼容的分段格式：[[小标题, 正文], ...]
    secs: [['定义', definition], ['为什么成立', why], ['例子', example], ['常见误解', misconception]],
  };
}

export const NODES = {
  formula: node('formula', '自由落体位移公式', 'h = ½ g t²',
    '物体由静止开始、只受重力下落时，下落高度 h 与时间 t 的关系。g 是重力加速度，约 9.8 m/s²，做题常取 10。',
    '它来自[[uniform|匀加速位移公式]]：把[[v0|初速度为零]]、加速度 a 换成[[g|重力加速度]]，就得到 h=½gt²。',
    't=1 秒：h=½×10×1=5 米；t=2 秒：h=½×10×4=20 米。所以第 2 秒内落了 20−5=15 米。',
    '½ 不是凑的：速度从 0 均匀涨到 gt，[[avg|平均速度]]只有末速度的一半，所以要乘 ½。'),
  uniform: node('uniform', '匀加速位移公式', 's = v₀t + ½ a t²',
    '加速度 a 不变时，位移 s 等于初速度贡献的 v₀t，加上加速多走的 ½at²。',
    '用[[avg|平均速度]]推：末速度 v=v₀+at，平均速度=(v₀+v)/2，位移=平均速度×t，展开就是这个公式。这里的 a 就是[[acc|加速度]]。',
    'v₀=0、a=10、t=2：s=0+½×10×4=20 米，和自由落体算的一样。',
    '只适用于加速度不变的运动；加速度在变（如空气阻力明显）就不能直接套。'),
  avg: node('avg', '平均速度', 'v̄ = (v₀ + v) / 2（匀加速时）',
    '一段时间里总位移除以总时间；匀加速时它恰好等于初、末速度的平均。',
    '速度随时间均匀变化，中间时刻的速度就是全程平均，等于首尾平均。由此能推出[[uniform|匀加速位移公式]]。',
    '自由落体第 2 秒：速度从 10 涨到 20 m/s，平均 15 m/s，1 秒走 15 米。',
    '(v₀+v)/2 只对匀加速成立；速度变化不均匀时不能这样平均。'),
  v0: node('v0', '初速度为零', 'v₀ = 0',
    '开始计时那一刻物体是静止的。题目说「由静止自由落下」，就是 v₀=0。',
    'v₀=0 时[[uniform|匀加速位移公式]]里的 v₀t 一项消失，只剩 ½at²，公式才简化成[[formula|h=½gt²]]。',
    '「由静止释放」和「竖直下抛」的区别就在 v₀ 是否为零。',
    '「自由落下」不等于随便扔：手往下甩一下，初速度就不为零了。'),
  g: node('g', '重力加速度 g', 'g ≈ 9.8 m/s²（常取 10）',
    '只受重力时物体每秒速度增加多少。地球表面约 9.8 m/s²，与物体轻重无关（不计空气阻力）。',
    '它来自[[newton2|牛顿第二定律]]：重力 mg 除以质量 m，质量约掉，只剩 g，所以轻重物体落得一样快。',
    '落 1 秒速度约 10 m/s，落 2 秒约 20 m/s。',
    'g 不是速度也不是力；羽毛和铁球在真空里落得一样快。'),
  acc: node('acc', '加速度 a', 'a = Δv / Δt',
    '速度变化的快慢：每秒速度变多少。自由落体时 a 就是[[g|重力加速度]]。',
    '加速度是[[velocity|速度]]对时间的变化率，方向与速度变化量 Δv 相同。',
    'a=10 m/s² 表示每过 1 秒，速度多 10 m/s。',
    '加速度大不等于速度大；刚起步的跑车加速度大、速度还小。'),
  second2: node('second2', '「第 2 秒内」是什么意思', '第 2 秒内 = 从 1 秒末到 2 秒末',
    '「第 n 秒内」是长度为 1 秒的时间段，不是时刻。第 2 秒内就是时间轴上 1→2 秒那一段。',
    '时间段的位移等于两端时刻位移之差，用[[formula|h=½gt²]]算前 2 秒减前 1 秒。',
    '20−5=15 米，这就是第 2 秒内的下落距离。',
    '别和「2 秒末」混：那是一个时刻，没有距离可言；也别把第 2 秒内当成前 2 秒。'),
  velocity: node('velocity', '速度', 'v = Δx / Δt',
    '位移随时间变化的快慢，既有大小也有方向；速率只是大小。',
    '速度是[[displacement|位移]]对时间的变化率，匀速时 v=x/t。',
    '5 秒走 50 米，平均速度 10 m/s。',
    '平均速度不是速度的简单平均，要用总位移除以总时间。'),
  displacement: node('displacement', '位移', 'Δx = x₂ − x₁',
    '从起点指向终点的有向线段，只看首末位置，与走过的路程不同。',
    '位移是矢量，往返一圈位移为零但路程不为零。',
    '向东走 3 米再向西走 3 米，位移 0，路程 6 米。',
    '位移大小不一定等于路程，只有单向直线运动时才相等。'),
  newton2: node('newton2', '牛顿第二定律', 'F = m a',
    '物体所受合外力等于质量乘加速度，方向与合外力相同。',
    '力是改变[[velocity|速度]]的原因；质量越大，同样力下[[acc|加速度]]越小。',
    'm=2 kg、a=3 m/s² 需要合力 6 N。',
    'F 指合外力，不是某一个力；只受重力时 F=mg，于是 a=g。'),
  kinetic: node('kinetic', '动能', 'Eₖ = ½ m v²',
    '物体因运动而具有的能量，与质量成正比、与速度平方成正比。',
    '由[[work|功]]的定义对匀加速过程积分（或用 v²−v₀²=2as）得到。',
    'm=2 kg、v=3 m/s，动能 9 J；速度翻倍动能变 4 倍。',
    '动能与速度是平方关系，不是正比，刹车距离因此随速度平方增长。'),
  potential: node('potential', '重力势能', 'Eₚ = m g h',
    '物体因被举高而具有的能量，h 是相对参考面的高度。',
    '把物体匀速举高 h 要克服重力做功 mgh，这份[[work|功]]存为势能。',
    'm=1 kg 举高 10 m（g 取 10），势能增加 100 J。',
    '势能大小与参考面选择有关，但势能变化与参考面无关。'),
  work: node('work', '功', 'W = F s cosθ',
    '力沿位移方向的分量乘位移大小；θ 是力与位移的夹角。',
    '只有沿运动方向的力分量改变[[kinetic|动能]]，垂直分量不做功。',
    '用 10 N 水平推箱子走 5 m，做功 50 J。',
    '提着水桶水平走，提力竖直、位移水平，做功为零（对水桶）。'),
  energy: node('energy', '机械能守恒', 'Eₖ₁ + Eₚ₁ = Eₖ₂ + Eₚ₂',
    '只有重力（或弹力）做功时，动能与势能之和保持不变。',
    '重力做功使[[potential|重力势能]]与[[kinetic|动能]]等量转化，总量不变。',
    '自由落体下落 20 m：势能减少 mg×20，动能增加同样多。',
    '有摩擦做功时机械能不守恒，减少的部分变成内能。'),
  factoring: node('factoring', '因式分解（十字相乘）', 'x² + (p+q)x + pq = (x+p)(x+q)',
    '把二次三项式写成两个一次因式乘积：找两数 p、q，乘积等于常数项、相加等于一次项系数。',
    '展开 (x+p)(x+q)=x²+(p+q)x+pq，反过来就是分解；符号跟着找的数走。',
    'x²−5x+6：找乘积 6、相加 −5 的两数 −2、−3，得 (x−2)(x−3)。',
    '常数项为正时两数同号，符号由一次项系数决定，不要凭感觉改符号。'),
  zeroProduct: node('zeroProduct', '乘积为零', '(x−a)(x−b)=0 ⇒ x=a 或 x=b',
    '两个数相乘得 0，至少有一个是 0。所以每个因式分别等于 0。',
    '若两数都不为零，乘积不可能为零；这是[[factoring|因式分解]]解方程的依据。',
    '(x−2)(x−3)=0 → x−2=0 或 x−3=0 → x=2 或 x=3。',
    '是「或」不是「且」：两个因式不必同时为零。'),
  quadraticFormula: node('quadraticFormula', '一元二次方程求根公式', 'x = (−b ± √(b²−4ac)) / 2a',
    'ax²+bx+c=0（a≠0）的通用解法，分解不了时用它。',
    '由[[completingSquare|配方法]]对一般式配方推导，根号里就是[[discriminant|判别式]]。',
    'x²−5x+6=0：x=(5±√(25−24))/2=(5±1)/2，得 3 或 2。',
    '别漏分母 2a 作用于整个分子，−b±√Δ 要一起除。'),
  discriminant: node('discriminant', '判别式', 'Δ = b² − 4ac',
    '决定一元二次方程实根个数：Δ>0 两不等实根，Δ=0 两等实根，Δ<0 无实根。',
    '它出现在[[quadraticFormula|求根公式]]的根号里，根号内为负则无实数解。',
    'x²−5x+6：Δ=25−24=1>0，两个不同实根。',
    '判别式只管根的个数，不管根具体是多少。'),
  completingSquare: node('completingSquare', '配方法', 'x²+bx = (x+b/2)² − (b/2)²',
    '给二次式补上一次项系数一半的平方，凑成完全平方。',
    '完全平方可直接开方求解，也能读出[[vertex|顶点]]坐标。',
    'x²−6x+5=(x−3)²−4，顶点 (3,−4)。',
    '补了多少要减多少，等式两边（或式子本身）的值不能变。'),
  vertex: node('vertex', '二次函数顶点', 'y=a(x−h)²+k，顶点 (h,k)',
    '抛物线最高点或最低点；a>0 开口向上顶点是最低点，a<0 反之。',
    '由[[completingSquare|配方法]]把一般式化为顶点式读出；对称轴 x=h。',
    'y=(x−3)²−4 顶点 (3,−4)，最小值 −4。',
    '顶点横坐标是 h 不是 −h，写顶点式时符号最容易错。'),
  function: node('function', '函数', 'y = f(x)',
    '每个自变量 x 都有唯一确定的函数值 y 与之对应。',
    '函数描述两个量之间的确定对应关系，[[vertex|二次函数]]是其中一种。',
    'y=2x+1：x=3 时 y=7，唯一确定。',
    '一个 x 对应两个 y 的不是函数（如圆的方程）。'),
  pythagoras: node('pythagoras', '勾股定理', 'a² + b² = c²',
    '直角三角形两直角边平方和等于斜边平方。',
    '可用面积法证明：四个全等直角三角形拼正方形，中间小正方形面积推导。',
    '直角边 3、4，斜边 √(9+16)=5。',
    '只对直角三角形成立；c 必须是斜边（最长边）。'),
  slope: node('slope', '斜率', 'k = Δy / Δx',
    '直线倾斜程度：x 增加 1 时 y 增加多少。k>0 上升，k<0 下降。',
    '斜率是[[function|一次函数]] y=kx+b 中的 k，也等于倾斜角正切。',
    '过 (0,1)、(2,5)：k=(5−1)/(2−0)=2。',
    '斜率算的是 Δy/Δx，不要写反成 Δx/Δy。'),
  sqrt: node('sqrt', '平方根', '√a（a≥0）',
    '平方等于 a 的非负数叫 a 的算术平方根；a 的平方根有两个，互为相反数。',
    '开方是平方的逆运算，[[quadraticFormula|求根公式]]里开方产生 ± 两个根。',
    '√9=3；9 的平方根是 ±3。',
    '√9 只有一个值 3，不要写成 ±3。'),
};
export const FORMULA_NODES = NODES;

export function getNode(id) { return NODES[id] || null; }

/** 解析 [[id|文字]] 引用，返回 [{id,label}]（按出现顺序去重）。 */
export function parseRefs(text) {
  const out = []; const seen = new Set();
  for (const m of String(text ?? '').matchAll(/\[\[([A-Za-z0-9_-]+)\|([^\]]+)\]\]/g)) {
    if (!seen.has(m[1])) { seen.add(m[1]); out.push({ id: m[1], label: m[2] }); }
  }
  return out;
}
export function nodeRefs(id) {
  const n = NODES[id]; if (!n) return [];
  return parseRefs([n.definition, n.why, n.example, n.misconception].join('\n'));
}

// ---- 知识点图谱：数学 + 物理，各含前置依赖、年级单元 ----
function kp(id, subject, title, stage, grade, unit, prereqs, nodeIds, level = '掌握', examWeight = 3) {
  return { id, subject, title, stage, grade, unit, prereqs, nodeIds, level, examWeight };
}
export const KNOWLEDGE_POINTS = [
  // 数学（初中为主，衔接高中函数）
  kp('m-num-ops', '数学', '有理数运算', '初中', '七年级', '有理数', [], [], '掌握', 3),
  kp('m-algebra', '数学', '整式与代数式', '初中', '七年级', '整式的加减', ['m-num-ops'], [], '掌握', 3),
  kp('m-linear-eq', '数学', '一元一次方程', '初中', '七年级', '一元一次方程', ['m-algebra'], [], '掌握', 4),
  kp('m-multiply-formula', '数学', '乘法公式', '初中', '八年级', '整式的乘法与因式分解', ['m-algebra'], [], '掌握', 4),
  kp('m-factoring', '数学', '因式分解', '初中', '八年级', '整式的乘法与因式分解', ['m-multiply-formula'], ['factoring'], '掌握', 5),
  kp('m-sqrt', '数学', '二次根式', '初中', '八年级', '二次根式', ['m-num-ops'], ['sqrt'], '理解', 3),
  kp('m-quadratic-eq', '数学', '一元二次方程', '初中', '九年级', '一元二次方程', ['m-factoring', 'm-sqrt'], ['zeroProduct', 'quadraticFormula', 'discriminant', 'completingSquare'], '掌握', 5),
  kp('m-function', '数学', '函数概念', '初中', '八年级', '一次函数', ['m-algebra'], ['function'], '理解', 4),
  kp('m-linear-fn', '数学', '一次函数', '初中', '八年级', '一次函数', ['m-function', 'm-linear-eq'], ['slope'], '掌握', 5),
  kp('m-quadratic-fn', '数学', '二次函数', '初中', '九年级', '二次函数', ['m-quadratic-eq', 'm-linear-fn'], ['vertex', 'completingSquare'], '掌握', 5),
  kp('m-pythagoras', '数学', '勾股定理', '初中', '八年级', '勾股定理', ['m-sqrt'], ['pythagoras'], '掌握', 4),
  kp('m-similar', '数学', '相似三角形', '初中', '九年级', '相似', ['m-pythagoras'], [], '理解', 4),
  // 物理（高中必修一运动学为主，衔接力学与能量）
  kp('p-displacement', '物理', '位移与路程', '高中', '高一', '运动的描述', [], ['displacement'], '理解', 3),
  kp('p-velocity', '物理', '速度与平均速度', '高中', '高一', '运动的描述', ['p-displacement'], ['velocity', 'avg'], '掌握', 4),
  kp('p-acceleration', '物理', '加速度', '高中', '高一', '运动的描述', ['p-velocity'], ['acc'], '掌握', 4),
  kp('p-uniform-acc', '物理', '匀变速直线运动', '高中', '高一', '匀变速直线运动的研究', ['p-acceleration'], ['uniform', 'avg'], '掌握', 5),
  kp('p-free-fall', '物理', '自由落体运动', '高中', '高一', '匀变速直线运动的研究', ['p-uniform-acc'], ['formula', 'v0', 'g', 'second2'], '掌握', 5),
  kp('p-force', '物理', '重力与弹力', '高中', '高一', '相互作用——力', [], ['g'], '理解', 3),
  kp('p-newton2', '物理', '牛顿第二定律', '高中', '高一', '运动和力的关系', ['p-acceleration', 'p-force'], ['newton2'], '掌握', 5),
  kp('p-work', '物理', '功与功率', '高中', '高一', '机械能守恒定律', ['p-force', 'p-displacement'], ['work'], '掌握', 4),
  kp('p-kinetic', '物理', '动能与动能定理', '高中', '高一', '机械能守恒定律', ['p-work', 'p-velocity'], ['kinetic'], '掌握', 5),
  kp('p-potential', '物理', '重力势能', '高中', '高一', '机械能守恒定律', ['p-work'], ['potential'], '理解', 4),
  kp('p-energy', '物理', '机械能守恒定律', '高中', '高一', '机械能守恒定律', ['p-kinetic', 'p-potential'], ['energy'], '掌握', 5),
  kp('p-projectile', '物理', '抛体运动', '高中', '高一', '抛体运动', ['p-uniform-acc', 'p-newton2'], ['uniform'], '运用', 4),
];
export const KNOWLEDGE_POINT_MAP = Object.fromEntries(KNOWLEDGE_POINTS.map((k) => [k.id, k]));
export function getKnowledgePoint(id) { return KNOWLEDGE_POINT_MAP[id] || null; }

/** 前置依赖链（拓扑序，先前置后本体，不含自身）。 */
export function prereqChain(id) {
  const out = []; const seen = new Set();
  const visit = (cur) => {
    const k = KNOWLEDGE_POINT_MAP[cur]; if (!k) return;
    for (const p of k.prereqs) { if (!seen.has(p)) { seen.add(p); visit(p); out.push(p); } }
  };
  visit(id);
  return out;
}

// ---- 教材目录示例：人教版对齐，学段 > 年级 > 学期 > 单元 > 知识点 ----
// 只对齐目录结构与知识点，讲解/例题/练习自研，不复制教材原文。
export const TEXTBOOK_CATALOG = [
  {
    stage: '初中', edition: '人教版（目录对齐）',
    grades: [
      { grade: '八年级', semesters: [
        { semester: '上学期', units: [
          { unit: '整式的乘法与因式分解', subject: '数学', knowledgePointIds: ['m-multiply-formula', 'm-factoring'] },
          { unit: '勾股定理', subject: '数学', knowledgePointIds: ['m-pythagoras'] },
        ] },
        { semester: '下学期', units: [
          { unit: '二次根式', subject: '数学', knowledgePointIds: ['m-sqrt'] },
          { unit: '一次函数', subject: '数学', knowledgePointIds: ['m-function', 'm-linear-fn'] },
        ] },
      ] },
      { grade: '九年级', semesters: [
        { semester: '上学期', units: [
          { unit: '一元二次方程', subject: '数学', knowledgePointIds: ['m-quadratic-eq'] },
          { unit: '二次函数', subject: '数学', knowledgePointIds: ['m-quadratic-fn'] },
          { unit: '相似', subject: '数学', knowledgePointIds: ['m-similar'] },
        ] },
      ] },
    ],
  },
  {
    stage: '高中', edition: '人教版（目录对齐）',
    grades: [
      { grade: '高一', semesters: [
        { semester: '上学期', units: [
          { unit: '运动的描述（必修一）', subject: '物理', knowledgePointIds: ['p-displacement', 'p-velocity', 'p-acceleration'] },
          { unit: '匀变速直线运动的研究（必修一）', subject: '物理', knowledgePointIds: ['p-uniform-acc', 'p-free-fall'] },
          { unit: '相互作用——力（必修一）', subject: '物理', knowledgePointIds: ['p-force'] },
          { unit: '运动和力的关系（必修一）', subject: '物理', knowledgePointIds: ['p-newton2'] },
        ] },
        { semester: '下学期', units: [
          { unit: '抛体运动（必修二）', subject: '物理', knowledgePointIds: ['p-projectile'] },
          { unit: '机械能守恒定律（必修二）', subject: '物理', knowledgePointIds: ['p-work', 'p-kinetic', 'p-potential', 'p-energy'] },
        ] },
      ] },
    ],
  },
];
export const CURRICULUM = TEXTBOOK_CATALOG;

// ---- 探针组：每题只测一个点，30 秒能答完；wrong 时 rootKnowledgePointId 为该层根源 ----
function probe(id, knowledgePointId, stem, options, answerIndex, category, lesson, opts = {}) {
  // drillOnWrong: 答错说明要往前置知识下钻一层（探针链下一题）；否则答错即定位根源在本层
  return { id, knowledgePointId, rootKnowledgePointId: knowledgePointId, stem, options, answerIndex, category, lesson, drillOnWrong: !!opts.drillOnWrong };
}
export const PROBES = [
  probe('pr-factor-1', 'm-factoring', 'x²−5x+6 能因式分解成下面哪一个？',
    ['(x−1)(x−6)', '(x−2)(x−3)', '(x+2)(x+3)', '分解不了'], 1, 'prereq',
    '找两数：乘积=+6、相加=−5 → −2 和 −3，所以 (x−2)(x−3)。', { drillOnWrong: true }),
  probe('pr-factor-2', 'm-factoring', '因式分解 x²−5x+6，要找两个数：乘积是 6、相加是 −5。这两个数是？',
    ['−1 和 −6', '−2 和 −3', '2 和 3', '1 和 6'], 1, 'prereq',
    '乘积定常数、相加定系数。常数正、系数负，两数同为负：−2×−3=6，−2+(−3)=−5。'),
  probe('pr-zero-1', 'm-quadratic-eq', '(x−2)(x−3)=0，说明什么？',
    ['x−2=0 或 x−3=0', 'x−2=0 且 x−3=0 同时成立', 'x=5'], 0, 'concept',
    '乘积为零，至少一个因式为零，是「或」不是「且」。'),
  probe('pr-disc-1', 'm-quadratic-eq', '方程 x²+2x+5=0 的判别式 Δ 是多少？',
    ['Δ=−16', 'Δ=16', 'Δ=24'], 0, 'formula',
    'Δ=b²−4ac=4−20=−16<0，无实数根。'),
  probe('pr-vertex-1', 'm-quadratic-fn', 'y=(x−3)²−4 的顶点是？',
    ['(3,−4)', '(−3,−4)', '(3,4)'], 0, 'formula',
    '顶点式 y=a(x−h)²+k 顶点 (h,k)，这里 h=3、k=−4。', { drillOnWrong: true }),
  probe('pr-vertex-2', 'm-quadratic-fn', 'x²−6x 配方，应该是？',
    ['(x−3)²−9', '(x−3)²+9', '(x+3)²−9'], 0, 'prereq',
    '补一次项系数一半的平方：(x−3)²=x²−6x+9，所以 x²−6x=(x−3)²−9。'),
  probe('pr-slope-1', 'm-linear-fn', '直线过 (0,1)、(2,5)，斜率 k 是？',
    ['2', '1/2', '3'], 0, 'concept',
    'k=Δy/Δx=(5−1)/(2−0)=2。'),
  probe('pr-pyth-1', 'm-pythagoras', '直角边 6、8，斜边是？',
    ['10', '14', '48'], 0, 'formula',
    '√(36+64)=√100=10。', { drillOnWrong: true }),
  probe('pr-sqrt-1', 'm-sqrt', '√16 等于？',
    ['4', '±4', '8'], 0, 'concept',
    '√ 表示算术平方根，只取非负值 4。'),
  probe('pr-second-1', 'p-free-fall', '「第 2 秒内」指的是哪段时间？',
    ['1 秒末到 2 秒末', '0 到 2 秒', '2 秒末这一时刻'], 0, 'reading',
    '第 n 秒内是 1 秒长的时间段：(n−1) 秒末到 n 秒末。'),
  probe('pr-freefall-1', 'p-free-fall', '由静止自由落下（g 取 10），前 2 秒一共落多少米？',
    ['20 m', '15 m', '10 m'], 0, 'formula',
    'h=½gt²=½×10×4=20 m。', { drillOnWrong: true }),
  probe('pr-avg-1', 'p-velocity', '匀加速时，平均速度等于？',
    ['(初速度+末速度)/2', '末速度', '初速度+末速度'], 0, 'concept',
    '速度均匀变化，平均速度等于首尾速度的平均。'),
  probe('pr-acc-1', 'p-acceleration', 'a=10 m/s² 的意思是？',
    ['每过 1 秒速度多 10 m/s', '速度是 10 m/s', '每秒走 10 m'], 0, 'concept',
    '加速度是速度变化的快慢，不是速度本身。'),
  probe('pr-uniform-1', 'p-uniform-acc', 'v₀=0、a=2 m/s²、t=3 s，位移 s 是？',
    ['9 m', '6 m', '18 m'], 0, 'formula',
    's=½at²=½×2×9=9 m，别漏 ½。', { drillOnWrong: true }),
  probe('pr-newton-1', 'p-newton2', 'm=2 kg 的物体受合力 6 N，加速度是？',
    ['3 m/s²', '12 m/s²', '0.33 m/s²'], 0, 'formula',
    'a=F/m=6/2=3 m/s²。'),
  probe('pr-kinetic-1', 'p-kinetic', '速度变成原来的 2 倍，动能变成？',
    ['4 倍', '2 倍', '不变'], 0, 'concept',
    '动能与速度平方成正比，2²=4 倍。'),
  probe('pr-energy-1', 'p-energy', '自由落体（不计阻力）下落时，机械能？',
    ['守恒', '变大', '变小'], 0, 'concept',
    '只有重力做功，势能转动能，总量不变。', { drillOnWrong: true }),
  probe('pr-work-1', 'p-work', '提着水桶水平匀速走 5 m，提力对水桶做功？',
    ['0', '等于桶重×5', '无法判断'], 0, 'concept',
    '提力竖直、位移水平，cos90°=0，不做功。'),
];
export const PROBE_MAP = Object.fromEntries(PROBES.map((p) => [p.id, p]));
export const PROBE_GROUPS = {};
for (const p of PROBES) (PROBE_GROUPS[p.knowledgePointId] ??= []).push(p.id);
export function getProbe(id) { return PROBE_MAP[id] || null; }
export function probesFor(knowledgePointId) { return (PROBE_GROUPS[knowledgePointId] || []).map(getProbe); }

// ---- 练习题库（自研题）：含答案、知识点、错因探针链、干扰项错因 ----
function q(id, subject, knowledgePointId, stem, options, answerIndex, explanation, probeChain, distractorCategories, difficulty = '基础') {
  return {
    id, subject, knowledgePointId, type: 'choice', stem, options, answerIndex,
    answer: options[answerIndex], explanation, probeChain, distractorCategories, difficulty,
    defaultCategory: 'concept',
  };
}
export const QUESTIONS = [
  q('q-math-quad-1', '数学', 'm-quadratic-eq', '方程 x²−5x+6=0 的解是（　）',
    ['x=1 或 x=6', 'x=2 或 x=3', 'x=−2 或 x=−3', 'x=5 或 x=6'], 1,
    '因式分解 (x−2)(x−3)=0，所以 x=2 或 x=3。',
    ['pr-factor-1', 'pr-factor-2', 'pr-zero-1'], ['prereq', null, 'formula', 'concept']),
  q('q-math-quad-2', '数学', 'm-quadratic-eq', '方程 x²+2x+5=0 的实数根情况是（　）',
    ['两个不等实根', '两个相等实根', '没有实数根'], 2,
    'Δ=4−20=−16<0，没有实数根。',
    ['pr-disc-1'], ['formula', 'formula', null]),
  q('q-math-factor-1', '数学', 'm-factoring', 'x²−7x+12 因式分解为（　）',
    ['(x−3)(x−4)', '(x+3)(x+4)', '(x−2)(x−6)'], 0,
    '找乘积 12、相加 −7 的两数 −3、−4。',
    ['pr-factor-1', 'pr-factor-2'], [null, 'formula', 'prereq']),
  q('q-math-vertex-1', '数学', 'm-quadratic-fn', '二次函数 y=x²−6x+5 的顶点是（　）',
    ['(3,−4)', '(−3,−4)', '(3,4)', '(6,5)'], 0,
    '配方 y=(x−3)²−4，顶点 (3,−4)。',
    ['pr-vertex-1', 'pr-vertex-2'], [null, 'formula', 'formula', 'concept']),
  q('q-math-linear-1', '数学', 'm-linear-fn', '一次函数 y=2x+1，当 x 增加 1 时 y 增加（　）',
    ['2', '1', '3'], 0, '斜率 k=2，x 增加 1，y 增加 2。',
    ['pr-slope-1'], [null, 'concept', 'calculation']),
  q('q-math-pyth-1', '数学', 'm-pythagoras', '直角三角形直角边 3、4，斜边长（　）',
    ['5', '7', '12'], 0, '√(9+16)=5。',
    ['pr-pyth-1', 'pr-sqrt-1'], [null, 'formula', 'concept']),
  q('q-math-sqrt-1', '数学', 'm-sqrt', '√9 的值是（　）',
    ['3', '±3', '81'], 0, '算术平方根只取非负值。',
    ['pr-sqrt-1'], [null, 'concept', 'concept']),
  q('q-math-quadfn-1', '数学', 'm-quadratic-fn', '抛物线 y=−(x+1)²+4 的最大值是（　）',
    ['4', '−1', '1'], 0, '开口向下，顶点 (−1,4)，最大值 4。',
    ['pr-vertex-1', 'pr-vertex-2'], [null, 'formula', 'reading'], '提高'),
  q('q-phys-freefall-1', '物理', 'p-free-fall', '物体由静止自由落下（g 取 10），第 2 秒内下落距离是（　）',
    ['5 m', '10 m', '15 m', '20 m'], 2,
    '前 2 秒落 20 m，前 1 秒落 5 m，第 2 秒内落 15 m。',
    ['pr-second-1', 'pr-freefall-1', 'pr-avg-1'], ['reading', 'concept', null, 'reading']),
  q('q-phys-uniform-1', '物理', 'p-uniform-acc', '物体由静止匀加速，a=2 m/s²，3 秒内位移是（　）',
    ['9 m', '6 m', '18 m'], 0, 's=½at²=½×2×9=9 m。',
    ['pr-uniform-1', 'pr-avg-1'], [null, 'formula', 'formula']),
  q('q-phys-velocity-1', '物理', 'p-velocity', '匀速直线运动速度 10 m/s，5 秒内通过的距离是（　）',
    ['5 m', '10 m', '15 m', '50 m'], 3, 's=vt=10×5=50 m。',
    ['pr-avg-1'], ['calculation', 'concept', 'calculation', null]),
  q('q-phys-acc-1', '物理', 'p-acceleration', '汽车速度从 0 增到 20 m/s 用了 4 s，加速度是（　）',
    ['5 m/s²', '80 m/s²', '0.2 m/s²'], 0, 'a=Δv/Δt=20/4=5 m/s²。',
    ['pr-acc-1'], [null, 'formula', 'formula']),
  q('q-phys-newton-1', '物理', 'p-newton2', '质量 2 kg 的物体受合力 6 N，加速度是（　）',
    ['3 m/s²', '12 m/s²', '8 m/s²'], 0, 'a=F/m=3 m/s²。',
    ['pr-newton-1'], [null, 'formula', 'calculation']),
  q('q-phys-kinetic-1', '物理', 'p-kinetic', 'm=2 kg、v=3 m/s 的物体动能是（　）',
    ['9 J', '18 J', '6 J'], 0, 'Eₖ=½mv²=½×2×9=9 J。',
    ['pr-kinetic-1'], [null, 'formula', 'formula']),
  q('q-phys-energy-1', '物理', 'p-energy', '不计阻力自由落体，下落过程中机械能（　）',
    ['守恒', '增大', '减小'], 0, '只有重力做功，机械能守恒。',
    ['pr-energy-1', 'pr-kinetic-1'], [null, 'concept', 'concept']),
  q('q-phys-work-1', '物理', 'p-work', '用 10 N 水平力推箱子沿水平方向走 5 m，做功（　）',
    ['50 J', '2 J', '0'], 0, 'W=Fs=10×5=50 J。',
    ['pr-work-1'], [null, 'formula', 'concept']),
];
export const EXERCISES = QUESTIONS;
export const QUESTION_MAP = Object.fromEntries(QUESTIONS.map((x) => [x.id, x]));
export function getQuestion(id) { return QUESTION_MAP[id] || null; }

/** 数据自检：引用/前置/探针链是否都指向存在的 id，有无前置环。返回问题清单（空=通过）。 */
export function validateKnowledge() {
  const problems = [];
  for (const id of Object.keys(NODES)) {
    for (const r of nodeRefs(id)) if (!NODES[r.id]) problems.push(`节点 ${id} 引用不存在的 ${r.id}`);
  }
  for (const k of KNOWLEDGE_POINTS) {
    for (const p of k.prereqs) if (!KNOWLEDGE_POINT_MAP[p]) problems.push(`知识点 ${k.id} 前置不存在 ${p}`);
    for (const n of k.nodeIds) if (!NODES[n]) problems.push(`知识点 ${k.id} 节点不存在 ${n}`);
  }
  // 前置环检测
  const state = new Map();
  const dfs = (id, path) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { problems.push(`前置依赖成环: ${[...path, id].join('->')}`); return; }
    state.set(id, 1);
    for (const p of KNOWLEDGE_POINT_MAP[id]?.prereqs ?? []) dfs(p, [...path, id]);
    state.set(id, 2);
  };
  for (const k of KNOWLEDGE_POINTS) dfs(k.id, []);
  for (const x of QUESTIONS) {
    if (!KNOWLEDGE_POINT_MAP[x.knowledgePointId]) problems.push(`题 ${x.id} 知识点不存在`);
    for (const pid of x.probeChain) if (!PROBE_MAP[pid]) problems.push(`题 ${x.id} 探针不存在 ${pid}`);
    if (x.answerIndex < 0 || x.answerIndex >= x.options.length) problems.push(`题 ${x.id} 答案下标越界`);
  }
  for (const p of PROBES) {
    if (!KNOWLEDGE_POINT_MAP[p.knowledgePointId]) problems.push(`探针 ${p.id} 知识点不存在`);
    if (p.answerIndex < 0 || p.answerIndex >= p.options.length) problems.push(`探针 ${p.id} 答案下标越界`);
  }
  const walkUnits = (units) => units.forEach((u) => u.knowledgePointIds.forEach((id) => {
    if (!KNOWLEDGE_POINT_MAP[id]) problems.push(`目录单元 ${u.unit} 知识点不存在 ${id}`);
  }));
  for (const s of TEXTBOOK_CATALOG) for (const g of s.grades) for (const sem of g.semesters) walkUnits(sem.units);
  return problems;
}

export const KNOWLEDGE_STATS = {
  nodes: Object.keys(NODES).length,
  knowledgePoints: KNOWLEDGE_POINTS.length,
  mathPoints: KNOWLEDGE_POINTS.filter((k) => k.subject === '数学').length,
  physicsPoints: KNOWLEDGE_POINTS.filter((k) => k.subject === '物理').length,
  questions: QUESTIONS.length,
  probes: PROBES.length,
};
