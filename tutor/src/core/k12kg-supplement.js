// k12-kg 对照结合（2026-12-27）：只借鉴其细粒度先修阶梯结构
// （语文按年级串链、英语词汇主题+听力+写作阶梯、数学 3D 场景映射），
// 内容全部自研重写，不复制其题目/讲解/代码。核查结论见
// docs/k12kg-对照结合.md：其题库无来源字段、lab 清单为 CC BY-NC 4.0
// （非商用）、geo3d 多为 GeoGebra 外链，均不进售卖包。
//
// 阶梯步 mapsTo = [subjectKey, kpIdx]，挂到现有 576 知识点上，
// 在知识点详情里显示「阶梯补强」；geo3d 场景挂数学几何知识点，
// 体验版用自研 Canvas 等轴投影互动呈现（截面/三视图/圆锥截面/外接球）。

export const K12KG_AUDIT = {
  source: 'github.com/hsq19900616-cyber/k12-kg（用户自有仓库）',
  topics: 508, prereqCn: 73, prereqEn: 152, questionsChecked: 1617,
  adopted: '先修阶梯结构 + 3D 场景映射思路（自研重写）',
  rejected: '题目整包（无来源字段）、lab 清单（CC BY-NC 非商用）、GeoGebra 外链、Three.js 代码',
};

export const K12KG_LADDERS = [
  // 语文阶梯：补朗读/查字典/诵读节奏等原链缺的细步
  { subject: '语文', title: '朗读与停顿', check: '读长句能按意群停顿，不读破句', mapsTo: ['primary-chinese', 10] },
  { subject: '语文', title: '查字典：音序与部首检字', check: '生字能自己查读音和意思', mapsTo: ['primary-chinese', 3] },
  { subject: '语文', title: '古诗诵读与节奏', check: '五言二三、七言二二三停顿读顺', mapsTo: ['primary-chinese', 13] },
  { subject: '语文', title: '概括段意三步法', check: '找中心句→删例子→连成一句', mapsTo: ['junior-chinese', 7] },
  { subject: '语文', title: '文言断句先行', check: '先断句再逐字对译，不跳步', mapsTo: ['junior-chinese', 16] },
  { subject: '语文', title: '名著人物关系图', check: '主要人物关系能画图说清', mapsTo: ['junior-chinese', 17] },
  { subject: '语文', title: '多文本比较：同题异写', check: '两篇同主题文章比观点与手法', mapsTo: ['senior-chinese', 22] },
  { subject: '语文', title: '任务驱动审题：对象·场景·要求', check: '动笔前圈出三要素再立意', mapsTo: ['senior-chinese', 23] },
  // 英语阶梯：补词汇主题、听力、写作细步（原链只有语法/阅读主线）
  { subject: '英语', title: '词汇主题：家庭·学校·食物·动物', check: '主题词能分类说出并造句', mapsTo: ['primary-english', 2] },
  { subject: '英语', title: '听力：听句子选图', check: '抓关键词不逐词翻译', mapsTo: ['primary-english', 18] },
  { subject: '英语', title: '口语：自我介绍三句式', check: '姓名年龄爱好各一句说完整', mapsTo: ['primary-english', 19] },
  { subject: '英语', title: '听力：数字价格与日期星期', check: '听数字先写阿拉伯数字再换算', mapsTo: ['junior-english', 23] },
  { subject: '英语', title: '写作：书信邮件格式', check: '称呼正文落款三段不缺', mapsTo: ['junior-english', 20] },
  { subject: '英语', title: '写作：图表数据描述', check: '先总述趋势再报两个关键数', mapsTo: ['senior-english', 11] },
  { subject: '英语', title: '听力：听对话选答案', check: '先读选项预判问题类型', mapsTo: ['senior-english', 5] },
  { subject: '英语', title: '连读弱读与语调重音', check: '听懂连读，朗读有升降调', mapsTo: ['junior-english', 23] },
];

export const K12KG_GEO3D = [
  { scene: 'section', title: '正方体截面', why: '截面位置移动，截面形状从三角形变四边形、五边形、六边形', mapsTo: ['senior-math', 11] },
  { scene: 'views', title: '三视图', why: '主视图左视图俯视图：长对正、高平齐、宽相等', mapsTo: ['junior-math', 58] },
  { scene: 'conic', title: '圆锥截面', why: '截面角度不同得到圆、椭圆、抛物线、双曲线', mapsTo: ['senior-math', 17] },
  { scene: 'sphere', title: '正方体外接球', why: '外接球半径 = 体对角线一半 = √3/2·a', mapsTo: ['senior-math', 12] },
  { scene: 'views', title: '从不同方向看立体图形', why: '同一物体正面侧面上面看到的形状不同', mapsTo: ['primary-math', 17] },
  { scene: 'section', title: '点动成线·面动成体', why: '平面图形旋转/平移扫出立体图形', mapsTo: ['junior-math', 57] },
];

export const K12KG_SUPPLEMENT = { audit: K12KG_AUDIT, ladders: K12KG_LADDERS, geo3d: K12KG_GEO3D };
