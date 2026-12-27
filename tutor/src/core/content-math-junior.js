// 初中数学题库扩容：人教版目录对齐（七、八、九年级上下册单元），讲解/练习/探针/深挖均为自研，
// 不复制教材原文、插图或课后题。结构与 knowledge.js 兼容：知识点含 prerequisites，
// 题目含 kpId/type/difficulty/answer/explanation/rootCauseHint，探针含 diagnoses 错因诊断，
// 深挖节点含 kpId 与 secs 分段（定义/为什么成立/例子/常见误解）。
// difficulty: 1基础 / 2巩固 / 3进阶；type: choice 选择 / fill 填空 / solve 解答。

export const MATH_JUNIOR = {
 "subject": "数学",
 "stage": "初中",
 "edition": "人教版（目录对齐）",
 "note": "目录对齐人教版七至九年级上下册单元；讲解、练习、探针均为自研，不复制教材原文/课后题。",
 "knowledgePoints": [
  {
   "id": "mj-rational-class",
   "name": "正负数与有理数分类",
   "title": "正负数与有理数分类",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "有理数",
   "prerequisites": [],
   "prereqs": [],
   "summary": "整数和分数统称有理数，有限小数和无限循环小数都能化成分数，所以也是有理数。0既不是正数也不是负数，但0是整数、也是有理数。分类时先看符号，再看是整数还是分数。",
   "formula": "",
   "examFreq": "中"
  },
  {
   "id": "mj-number-line",
   "name": "数轴与相反数",
   "title": "数轴与相反数",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "有理数",
   "prerequisites": [
    "mj-rational-class"
   ],
   "prereqs": [
    "mj-rational-class"
   ],
   "summary": "数轴三要素是原点、正方向和单位长度，每个有理数都能在数轴上找到唯一的点。互为相反数的两个数到原点距离相等、方向相反，和为0。数轴上右边的数总比左边的数大。",
   "formula": "a的相反数是-a；a+b=0⇔a、b互为相反数",
   "examFreq": "中"
  },
  {
   "id": "mj-absolute",
   "name": "绝对值",
   "title": "绝对值",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "有理数",
   "prerequisites": [
    "mj-number-line"
   ],
   "prereqs": [
    "mj-number-line"
   ],
   "summary": "绝对值表示数到原点的距离，所以永远非负。正数的绝对值是它本身，负数的绝对值是它的相反数，0的绝对值是0。比较两个负数时，绝对值大的反而小。",
   "formula": "|a|=a(a≥0)；|a|=-a(a<0)",
   "examFreq": "高"
  },
  {
   "id": "mj-rational-addsub",
   "name": "有理数加减法",
   "title": "有理数加减法",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "有理数",
   "prerequisites": [
    "mj-absolute"
   ],
   "prereqs": [
    "mj-absolute"
   ],
   "summary": "同号相加取相同符号、绝对值相加；异号相加取绝对值较大数的符号、绝对值相减。减去一个数等于加上它的相反数，统一成加法后就能用加法法则。",
   "formula": "a-b=a+(-b)",
   "examFreq": "高"
  },
  {
   "id": "mj-rational-muldiv",
   "name": "有理数乘除与乘方混合运算",
   "title": "有理数乘除与乘方混合运算",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "有理数",
   "prerequisites": [
    "mj-rational-addsub"
   ],
   "prereqs": [
    "mj-rational-addsub"
   ],
   "summary": "乘除先定符号：同号得正、异号得负，再算绝对值；除以一个数等于乘它的倒数。乘方是相同因数连乘，负数的奇次幂为负、偶次幂为正。混合运算顺序：先乘方，再乘除，最后加减，有括号先算括号。",
   "formula": "(-a)ⁿ：n偶为正，n奇为负",
   "examFreq": "高"
  },
  {
   "id": "mj-scientific",
   "name": "科学记数法与近似数",
   "title": "科学记数法与近似数",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "有理数",
   "prerequisites": [
    "mj-rational-muldiv"
   ],
   "prereqs": [
    "mj-rational-muldiv"
   ],
   "summary": "科学记数法把数写成 a×10ⁿ，其中1≤|a|<10，n由小数点移动位数决定：大数n为正、小数n为负。近似数按四舍五入取到指定数位，精确到哪一位就保留到哪一位。",
   "formula": "a×10ⁿ（1≤|a|<10）",
   "examFreq": "中"
  },
  {
   "id": "mj-polynomial",
   "name": "整式与同类项",
   "title": "整式与同类项",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "整式的加减",
   "prerequisites": [
    "mj-rational-muldiv"
   ],
   "prereqs": [
    "mj-rational-muldiv"
   ],
   "summary": "单项式是数与字母的积，系数是数字因数、次数是所有字母指数之和；多项式是几个单项式的和。所含字母相同、相同字母指数也相同的项叫同类项，与系数和字母顺序无关。",
   "formula": "同类项：字母同、指数同",
   "examFreq": "高"
  },
  {
   "id": "mj-poly-addsub",
   "name": "整式加减与去括号",
   "title": "整式加减与去括号",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "整式的加减",
   "prerequisites": [
    "mj-polynomial"
   ],
   "prereqs": [
    "mj-polynomial"
   ],
   "summary": "合并同类项时系数相加减、字母和指数不变。去括号：括号前是正号各项不变号，是负号各项都变号。整式加减本质是去括号后合并同类项。",
   "formula": "-(a-b)=-a+b",
   "examFreq": "高"
  },
  {
   "id": "mj-linear-eq",
   "name": "一元一次方程",
   "title": "一元一次方程",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "一元一次方程",
   "prerequisites": [
    "mj-poly-addsub"
   ],
   "prereqs": [
    "mj-poly-addsub"
   ],
   "summary": "一元一次方程只含一个未知数、未知数次数为1。解方程靠等式性质：移项变号、去分母同乘公分母，最终化成 x=a。列方程应用题关键是找等量关系，设未知数后把文字关系翻译成等式。",
   "formula": "ax+b=0（a≠0）",
   "examFreq": "高"
  },
  {
   "id": "mj-segment-angle",
   "name": "线段与角",
   "title": "线段与角",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "上学期",
   "unit": "几何图形初步",
   "prerequisites": [],
   "prereqs": [],
   "summary": "线段中点把线段分成相等的两段；两点之间线段最短。互余两角和为90°、互补两角和为180°；角平分线把角分成相等的两份。钟表上分针每分钟走6°、时针每分钟走0.5°。",
   "formula": "互余和90°；互补和180°",
   "examFreq": "中"
  },
  {
   "id": "mj-intersect",
   "name": "相交线与垂线",
   "title": "相交线与垂线",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "相交线与平行线",
   "prerequisites": [
    "mj-segment-angle"
   ],
   "prereqs": [
    "mj-segment-angle"
   ],
   "summary": "两直线相交，对顶角相等、邻补角互补。垂直是相交的特殊情形，夹角90°；垂线段最短，点到直线的距离就是垂线段长度。同位角、内错角、同旁内角是两直线被第三条直线所截形成的角。",
   "formula": "对顶角相等；垂线段最短",
   "examFreq": "中"
  },
  {
   "id": "mj-parallel",
   "name": "平行线判定与性质",
   "title": "平行线判定与性质",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "相交线与平行线",
   "prerequisites": [
    "mj-intersect"
   ],
   "prereqs": [
    "mj-intersect"
   ],
   "summary": "判定平行：同位角相等、内错角相等、同旁内角互补，三者满足其一即可。性质反过来：两直线平行则同位角相等、内错角相等、同旁内角互补。判定是由角推平行，性质是由平行推角，方向不能混。",
   "formula": "同位角相等⇔两直线平行",
   "examFreq": "高"
  },
  {
   "id": "mj-coord",
   "name": "平面直角坐标系",
   "title": "平面直角坐标系",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "平面直角坐标系",
   "prerequisites": [
    "mj-number-line"
   ],
   "prereqs": [
    "mj-number-line"
   ],
   "summary": "平面直角坐标系由两条互相垂直的数轴组成，点用有序数对(x,y)表示，先横后纵。各象限符号：一(+,+)、二(-,+)、三(-,-)、四(+,-)；坐标轴上的点不属于任何象限。点到x轴距离是|y|，到y轴距离是|x|。",
   "formula": "点P(x,y)：先横坐标后纵坐标",
   "examFreq": "高"
  },
  {
   "id": "mj-system",
   "name": "二元一次方程组解法",
   "title": "二元一次方程组解法",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "二元一次方程组",
   "prerequisites": [
    "mj-linear-eq"
   ],
   "prereqs": [
    "mj-linear-eq"
   ],
   "summary": "二元一次方程组含两个未知数、每个方程次数为1。解法核心是消元：代入消元把一个未知数用另一个表示， 加减消元把两式相加减消去一个未知数。解是同时满足两个方程的一对值。",
   "formula": "消元：代入法 / 加减法",
   "examFreq": "高"
  },
  {
   "id": "mj-system-app",
   "name": "二元一次方程组应用",
   "title": "二元一次方程组应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "二元一次方程组",
   "prerequisites": [
    "mj-system"
   ],
   "prereqs": [
    "mj-system"
   ],
   "summary": "应用题设两个未知数，找两个等量关系列方程组。常见关系：总价=单价×数量、路程=速度×时间、总量=各部分之和。列式前先分清每个未知数代表什么，单位要统一。",
   "formula": "两个未知数需要两个等量关系",
   "examFreq": "高"
  },
  {
   "id": "mj-inequality",
   "name": "一元一次不等式",
   "title": "一元一次不等式",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "不等式与不等式组",
   "prerequisites": [
    "mj-linear-eq"
   ],
   "prereqs": [
    "mj-linear-eq"
   ],
   "summary": "不等式性质：两边同加减同一个数方向不变；同乘除正数方向不变，同乘除负数方向改变。解集在数轴上表示：大于向右、小于向左，含等号实心、不含空心。",
   "formula": "乘除负数，不等号变向",
   "examFreq": "高"
  },
  {
   "id": "mj-ineq-system",
   "name": "一元一次不等式组",
   "title": "一元一次不等式组",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "不等式与不等式组",
   "prerequisites": [
    "mj-inequality"
   ],
   "prereqs": [
    "mj-inequality"
   ],
   "summary": "不等式组的解集是各不等式解集的公共部分，在数轴上找重叠区域。口诀：同大取大、同小取小、大小小大中间找、大大小小无解。实际问题还要结合整数、非负等限制。",
   "formula": "解集=各解集的公共部分",
   "examFreq": "中"
  },
  {
   "id": "mj-real",
   "name": "实数：平方根与立方根",
   "title": "实数：平方根与立方根",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "实数",
   "prerequisites": [
    "mj-rational-class"
   ],
   "prereqs": [
    "mj-rational-class"
   ],
   "summary": "平方根：正数有两个互为相反数的平方根，0的平方根是0，负数没有平方根；算术平方根取非负那个。立方根：每个数都有唯一立方根，符号与原数相同。有理数和无理数统称实数，与数轴上的点一一对应。",
   "formula": "√a≥0（a≥0）；∛a与a同号",
   "examFreq": "高"
  },
  {
   "id": "mj-data1",
   "name": "数据的收集、整理与描述",
   "title": "数据的收集、整理与描述",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "数据的收集、整理与描述",
   "prerequisites": [],
   "prereqs": [],
   "summary": "全面调查适合数量少、要求准的情形；抽样调查适合数量大或有破坏性的情形，样本要有代表性。频数是落入某组的数据个数，频率=频数÷总数。直方图用条形高度表示频数，组距和组数要选得合适。",
   "formula": "频率=频数/总数",
   "examFreq": "中"
  },
  {
   "id": "mj-translation",
   "name": "平移",
   "title": "平移",
   "subject": "数学",
   "stage": "初中",
   "grade": "七年级",
   "semester": "下学期",
   "unit": "相交线与平行线",
   "prerequisites": [
    "mj-coord"
   ],
   "prereqs": [
    "mj-coord"
   ],
   "summary": "平移是图形沿直线方向移动，形状大小不变，对应点连线平行且相等。坐标变化：向右横坐标加、向左减，向上纵坐标加、向下减。平移前后对应角相等、对应线段相等。",
   "formula": "(x,y)→(x+a,y+b)",
   "examFreq": "中"
  },
  {
   "id": "mj-triangle",
   "name": "三角形边角关系",
   "title": "三角形边角关系",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "三角形",
   "prerequisites": [
    "mj-segment-angle"
   ],
   "prereqs": [
    "mj-segment-angle"
   ],
   "summary": "三角形任意两边之和大于第三边，两边之差小于第三边。内角和180°，外角等于与它不相邻的两个内角之和。三角形的高、中线、角平分线都是线段；重心是中线交点。",
   "formula": "∠A+∠B+∠C=180°；a+b>c",
   "examFreq": "高"
  },
  {
   "id": "mj-congruent",
   "name": "全等三角形判定",
   "title": "全等三角形判定",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "全等三角形",
   "prerequisites": [
    "mj-triangle"
   ],
   "prereqs": [
    "mj-triangle"
   ],
   "summary": "全等三角形对应边相等、对应角相等。判定方法：SSS、SAS、ASA、AAS，以及直角三角形的HL。SSA和AAA不能判定全等：SSA形状不唯一，AAA只能定形状不能定大小。",
   "formula": "SSS/SAS/ASA/AAS/HL",
   "examFreq": "高"
  },
  {
   "id": "mj-axial",
   "name": "轴对称",
   "title": "轴对称",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "轴对称",
   "prerequisites": [
    "mj-congruent"
   ],
   "prereqs": [
    "mj-congruent"
   ],
   "summary": "轴对称图形沿对称轴折叠后两部分重合，对应点连线被对称轴垂直平分。线段的垂直平分线上的点到线段两端距离相等；角平分线上的点到角两边距离相等。坐标中关于x轴对称纵坐标变号，关于y轴对称横坐标变号。",
   "formula": "垂直平分线：PA=PB",
   "examFreq": "中"
  },
  {
   "id": "mj-isosceles",
   "name": "等腰与等边三角形",
   "title": "等腰与等边三角形",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "轴对称",
   "prerequisites": [
    "mj-axial"
   ],
   "prereqs": [
    "mj-axial"
   ],
   "summary": "等腰三角形两底角相等（等边对等角），顶角平分线、底边中线、底边高三线合一。等边三角形三边相等、三角都是60°；有一个角60°的等腰三角形是等边三角形。直角三角形斜边中线等于斜边一半。",
   "formula": "等边对等角；三线合一",
   "examFreq": "高"
  },
  {
   "id": "mj-power",
   "name": "幂的运算",
   "title": "幂的运算",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "整式的乘法与因式分解",
   "prerequisites": [
    "mj-polynomial"
   ],
   "prereqs": [
    "mj-polynomial"
   ],
   "summary": "同底数幂相乘指数相加、相除指数相减；幂的乘方指数相乘；积的乘方等于各因式乘方的积。零指数幂a⁰=1（a≠0），负指数幂a⁻ⁿ=1/aⁿ。关键是分清是相乘还是乘方。",
   "formula": "aᵐ·aⁿ=aᵐ⁺ⁿ；(aᵐ)ⁿ=aᵐⁿ",
   "examFreq": "高"
  },
  {
   "id": "mj-poly-mul",
   "name": "整式乘法",
   "title": "整式乘法",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "整式的乘法与因式分解",
   "prerequisites": [
    "mj-power"
   ],
   "prereqs": [
    "mj-power"
   ],
   "summary": "单项式乘多项式用分配律乘每一项；多项式乘多项式每一项乘另一多项式每一项再合并同类项。符号和指数都要逐项算清，漏乘是最常见错误。",
   "formula": "(a+b)(c+d)=ac+ad+bc+bd",
   "examFreq": "高"
  },
  {
   "id": "mj-formula",
   "name": "乘法公式",
   "title": "乘法公式",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "整式的乘法与因式分解",
   "prerequisites": [
    "mj-poly-mul"
   ],
   "prereqs": [
    "mj-poly-mul"
   ],
   "summary": "平方差公式(a+b)(a-b)=a²-b²，中间项抵消。完全平方公式(a±b)²=a²±2ab+b²，中间项是两数乘积的2倍。认清公式结构：平方差是和乘差，完全平方是同式平方。",
   "formula": "(a+b)(a-b)=a²-b²；(a±b)²=a²±2ab+b²",
   "examFreq": "高"
  },
  {
   "id": "mj-factor",
   "name": "因式分解",
   "title": "因式分解",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "整式的乘法与因式分解",
   "prerequisites": [
    "mj-formula"
   ],
   "prereqs": [
    "mj-formula"
   ],
   "summary": "因式分解是把多项式写成几个整式乘积，与整式乘法互逆。步骤：先提公因式，再套公式（平方差、完全平方），最后检查每个因式还能否再分。分解要彻底，结果必须是乘积形式。",
   "formula": "提公因式→套公式→查彻底",
   "examFreq": "高"
  },
  {
   "id": "mj-fraction",
   "name": "分式概念与运算",
   "title": "分式概念与运算",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "分式",
   "prerequisites": [
    "mj-factor"
   ],
   "prereqs": [
    "mj-factor"
   ],
   "summary": "分式是分母含字母的式子，分母不能为0。分式基本性质：分子分母同乘除同一个不为0的整式，值不变，约分通分都靠它。加减先通分，乘除先约分，结果要化成最简分式。",
   "formula": "分母≠0；通分加减，约分乘除",
   "examFreq": "高"
  },
  {
   "id": "mj-fraction-eq",
   "name": "分式方程",
   "title": "分式方程",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "上学期",
   "unit": "分式",
   "prerequisites": [
    "mj-fraction"
   ],
   "prereqs": [
    "mj-fraction"
   ],
   "summary": "分式方程分母含未知数，解法是去分母化为整式方程。去分母时每一项都要乘最简公分母。求出的解必须检验：代入最简公分母，为0的是增根要舍去。",
   "formula": "去分母→解整式方程→验增根",
   "examFreq": "高"
  },
  {
   "id": "mj-radical",
   "name": "二次根式",
   "title": "二次根式",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "二次根式",
   "prerequisites": [
    "mj-real"
   ],
   "prereqs": [
    "mj-real"
   ],
   "summary": "形如√a（a≥0）的式子叫二次根式，被开方数必须非负。性质：(√a)²=a，√(a²)=|a|。乘除：√a·√b=√(ab)，加减先化简成最简二次根式再合并同类二次根式。",
   "formula": "√a≥0；(√a)²=a；√(a²)=|a|",
   "examFreq": "高"
  },
  {
   "id": "mj-pythagoras",
   "name": "勾股定理",
   "title": "勾股定理",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "勾股定理",
   "prerequisites": [
    "mj-radical"
   ],
   "prereqs": [
    "mj-radical"
   ],
   "summary": "直角三角形两直角边a、b的平方和等于斜边c的平方。已知两边求第三边：求斜边用加、求直角边用减。常见勾股数3-4-5、6-8-10、5-12-13的倍数也成立。",
   "formula": "a²+b²=c²（c为斜边）",
   "examFreq": "高"
  },
  {
   "id": "mj-pyth-converse",
   "name": "勾股定理逆定理与应用",
   "title": "勾股定理逆定理与应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "勾股定理",
   "prerequisites": [
    "mj-pythagoras"
   ],
   "prereqs": [
    "mj-pythagoras"
   ],
   "summary": "若三角形三边满足a²+b²=c²，则它是直角三角形，c所对角是直角。判断时先找最长边，比较最长边平方与另两边平方和：相等直角、大于钝角、小于锐角。实际问题常构造直角三角形。",
   "formula": "a²+b²=c²⇒直角三角形",
   "examFreq": "中"
  },
  {
   "id": "mj-parallelogram",
   "name": "平行四边形",
   "title": "平行四边形",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "平行四边形",
   "prerequisites": [
    "mj-parallel"
   ],
   "prereqs": [
    "mj-parallel"
   ],
   "summary": "平行四边形对边平行且相等、对角相等、邻角互补、对角线互相平分。判定：两组对边分别平行或相等、一组对边平行且相等、对角线互相平分。三角形中位线平行于第三边且等于它的一半。",
   "formula": "对边平行相等；对角线互相平分",
   "examFreq": "高"
  },
  {
   "id": "mj-special-quad",
   "name": "矩形、菱形与正方形",
   "title": "矩形、菱形与正方形",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "平行四边形",
   "prerequisites": [
    "mj-parallelogram"
   ],
   "prereqs": [
    "mj-parallelogram"
   ],
   "summary": "矩形是有一个直角的平行四边形，对角线相等。菱形是邻边相等的平行四边形，对角线互相垂直且平分对角。正方形兼具两者全部性质。判定要先是平行四边形再加特殊条件，或用对角线条件。",
   "formula": "矩形对角线相等；菱形对角线垂直",
   "examFreq": "高"
  },
  {
   "id": "mj-function",
   "name": "函数概念",
   "title": "函数概念",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "一次函数",
   "prerequisites": [
    "mj-coord"
   ],
   "prereqs": [
    "mj-coord"
   ],
   "summary": "函数描述两个变量的对应关系：自变量每取一个值，函数值都有唯一确定的值与之对应。表示方法有解析式、列表、图象。自变量取值范围要使式子有意义：分母非零、被开方数非负，实际问题还要符合实际。",
   "formula": "每个x对应唯一y",
   "examFreq": "高"
  },
  {
   "id": "mj-linear-fn",
   "name": "一次函数图象与性质",
   "title": "一次函数图象与性质",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "一次函数",
   "prerequisites": [
    "mj-function"
   ],
   "prereqs": [
    "mj-function"
   ],
   "summary": "一次函数y=kx+b（k≠0）图象是直线，k决定增减：k>0时y随x增大而增大，k<0时减小。b是与y轴交点纵坐标。求解析式用待定系数法：设式、代点、解方程组。",
   "formula": "y=kx+b（k≠0）",
   "examFreq": "高"
  },
  {
   "id": "mj-linear-app",
   "name": "一次函数应用与方程不等式联系",
   "title": "一次函数应用与方程不等式联系",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "一次函数",
   "prerequisites": [
    "mj-linear-fn"
   ],
   "prereqs": [
    "mj-linear-fn"
   ],
   "summary": "一次函数与方程、不等式相通：y=0的x是方程的解，y>0的x范围是不等式解集。两直线交点坐标是对应方程组的解。应用题先找变量关系设解析式，再用已知条件求参数。",
   "formula": "交点=方程组解；y=0⇔方程解",
   "examFreq": "高"
  },
  {
   "id": "mj-data2",
   "name": "平均数、中位数与众数",
   "title": "平均数、中位数与众数",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "数据的分析",
   "prerequisites": [
    "mj-data1"
   ],
   "prereqs": [
    "mj-data1"
   ],
   "summary": "平均数是总和除以个数，受极端值影响大。中位数是排序后中间的数，不受极端值影响。众数是出现次数最多的数，可以不止一个。加权平均数要按权重计算。",
   "formula": "平均数=总和/个数",
   "examFreq": "中"
  },
  {
   "id": "mj-variance",
   "name": "方差与数据波动",
   "title": "方差与数据波动",
   "subject": "数学",
   "stage": "初中",
   "grade": "八年级",
   "semester": "下学期",
   "unit": "数据的分析",
   "prerequisites": [
    "mj-data2"
   ],
   "prereqs": [
    "mj-data2"
   ],
   "summary": "方差是各数据与平均数差的平方的平均数，刻画数据波动大小。方差越小数据越稳定、越整齐。比较两组数据先看平均数，再看方差判断稳定性。",
   "formula": "s²=Σ(x-x̄)²/n",
   "examFreq": "中"
  },
  {
   "id": "mj-quad-eq",
   "name": "一元二次方程解法",
   "title": "一元二次方程解法",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "一元二次方程",
   "prerequisites": [
    "mj-factor"
   ],
   "prereqs": [
    "mj-factor"
   ],
   "summary": "一元二次方程ax²+bx+c=0（a≠0）。解法：直接开平方、因式分解、配方法、公式法。能分解先分解，不能分解用公式；配方是公式法的来源。",
   "formula": "x=(-b±√(b²-4ac))/(2a)",
   "examFreq": "高"
  },
  {
   "id": "mj-discriminant",
   "name": "判别式与根系关系",
   "title": "判别式与根系关系",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "一元二次方程",
   "prerequisites": [
    "mj-quad-eq"
   ],
   "prereqs": [
    "mj-quad-eq"
   ],
   "summary": "判别式Δ=b²-4ac决定实根个数：Δ>0两不等实根，Δ=0两等实根，Δ<0无实根。根与系数关系：两根和=-b/a，两根积=c/a，可不解方程求根的和积及相关式子。",
   "formula": "Δ=b²-4ac；x₁+x₂=-b/a，x₁x₂=c/a",
   "examFreq": "高"
  },
  {
   "id": "mj-quad-app",
   "name": "一元二次方程应用",
   "title": "一元二次方程应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "一元二次方程",
   "prerequisites": [
    "mj-quad-eq"
   ],
   "prereqs": [
    "mj-quad-eq"
   ],
   "summary": "应用题常见模型：面积问题长宽关系、增长率问题a(1+x)²=b、握手/比赛问题n(n-1)/2、利润问题。列方程后解出要检验是否符合实际，舍去不合题意的根。",
   "formula": "增长：a(1+x)ⁿ；握手：n(n-1)/2",
   "examFreq": "高"
  },
  {
   "id": "mj-quad-fn",
   "name": "二次函数图象与性质",
   "title": "二次函数图象与性质",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "二次函数",
   "prerequisites": [
    "mj-quad-eq",
    "mj-linear-fn"
   ],
   "prereqs": [
    "mj-quad-eq",
    "mj-linear-fn"
   ],
   "summary": "二次函数y=ax²+bx+c（a≠0）图象是抛物线。a决定开口方向和宽窄，对称轴x=-b/(2a)，顶点是最高或最低点。顶点式y=a(x-h)²+k直接读顶点(h,k)和对称轴x=h。",
   "formula": "对称轴x=-b/(2a)；顶点(h,k)",
   "examFreq": "高"
  },
  {
   "id": "mj-quad-fn-app",
   "name": "二次函数最值与应用",
   "title": "二次函数最值与应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "二次函数",
   "prerequisites": [
    "mj-quad-fn"
   ],
   "prereqs": [
    "mj-quad-fn"
   ],
   "summary": "二次函数最值在顶点取得：a>0最小值、a<0最大值，前提是顶点横坐标在自变量范围内；不在范围内则在端点取得。利润、面积、抛物线运动问题常建二次函数求最值。",
   "formula": "顶点处取最值（在范围内时）",
   "examFreq": "高"
  },
  {
   "id": "mj-rotation",
   "name": "旋转与中心对称",
   "title": "旋转与中心对称",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "旋转",
   "prerequisites": [
    "mj-axial"
   ],
   "prereqs": [
    "mj-axial"
   ],
   "summary": "旋转三要素：旋转中心、方向、角度；旋转前后图形全等，对应点到旋转中心距离相等。中心对称是旋转180°的特殊情形，对应点连线过对称中心且被平分。坐标中关于原点对称的点横纵坐标都变号。",
   "formula": "关于原点对称：(x,y)→(-x,-y)",
   "examFreq": "中"
  },
  {
   "id": "mj-circle1",
   "name": "圆的基本性质与垂径定理",
   "title": "圆的基本性质与垂径定理",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "圆",
   "prerequisites": [
    "mj-pythagoras"
   ],
   "prereqs": [
    "mj-pythagoras"
   ],
   "summary": "圆是到定点距离等于定长的点的集合，半径处处相等。垂径定理：垂直于弦的直径平分弦，并且平分弦所对的两条弧。弦、弧、圆心角之间：同圆中相等的圆心角对相等的弧和弦。",
   "formula": "垂径定理：直径⊥弦⇒平分弦和弧",
   "examFreq": "高"
  },
  {
   "id": "mj-circle2",
   "name": "弧、弦与圆周角",
   "title": "弧、弦与圆周角",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "圆",
   "prerequisites": [
    "mj-circle1"
   ],
   "prereqs": [
    "mj-circle1"
   ],
   "summary": "圆周角等于它所对弧的圆心角的一半；同弧所对圆周角相等。直径所对圆周角是直角，90°圆周角所对弦是直径。圆内接四边形对角互补。",
   "formula": "圆周角=同弧圆心角的一半",
   "examFreq": "高"
  },
  {
   "id": "mj-tangent",
   "name": "切线",
   "title": "切线",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "圆",
   "prerequisites": [
    "mj-circle2"
   ],
   "prereqs": [
    "mj-circle2"
   ],
   "summary": "切线与圆只有一个公共点，切点处半径垂直于切线。判定：过半径外端且垂直于半径的直线是切线。切线长定理：从圆外一点引两条切线，切线长相等、连心线平分夹角。",
   "formula": "半径⊥切线（切点处）",
   "examFreq": "高"
  },
  {
   "id": "mj-probability",
   "name": "概率初步",
   "title": "概率初步",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "上学期",
   "unit": "概率初步",
   "prerequisites": [
    "mj-data1"
   ],
   "prereqs": [
    "mj-data1"
   ],
   "summary": "概率是事件发生可能性大小，0到1之间。古典概型：概率=有利结果数÷总结果数，前提是各结果等可能。用频率估计概率：大量重复试验频率稳定在概率附近。列举法、树状图、列表法数清结果。",
   "formula": "P=有利结果数/总结果数",
   "examFreq": "高"
  },
  {
   "id": "mj-inverse-fn",
   "name": "反比例函数图象与性质",
   "title": "反比例函数图象与性质",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "反比例函数",
   "prerequisites": [
    "mj-function"
   ],
   "prereqs": [
    "mj-function"
   ],
   "summary": "反比例函数y=k/x（k≠0）图象是双曲线，两支关于原点中心对称。k>0图象在一、三象限，每支内y随x增大而减小；k<0在二、四象限，每支内y随x增大而增大。注意增减性要分象限说。",
   "formula": "y=k/x（k≠0）；xy=k",
   "examFreq": "高"
  },
  {
   "id": "mj-inverse-app",
   "name": "反比例函数应用",
   "title": "反比例函数应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "反比例函数",
   "prerequisites": [
    "mj-inverse-fn"
   ],
   "prereqs": [
    "mj-inverse-fn"
   ],
   "summary": "反比例模型常见于：路程一定时速度与时间、面积一定时长与宽、电压一定时电流与电阻、总价一定时单价与数量。共同点是两变量乘积为常数。k的几何意义：图象上点与坐标轴围成矩形面积=|k|。",
   "formula": "xy=常数；矩形面积=|k|",
   "examFreq": "中"
  },
  {
   "id": "mj-similar",
   "name": "相似三角形判定",
   "title": "相似三角形判定",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "相似",
   "prerequisites": [
    "mj-parallel"
   ],
   "prereqs": [
    "mj-parallel"
   ],
   "summary": "相似三角形对应角相等、对应边成比例。判定：两角对应相等（AA）、两边成比例且夹角相等（SAS）、三边成比例（SSS）。平行线截得的三角形与原三角形相似，这是最常用的相似来源。",
   "formula": "AA / SAS / SSS 判定相似",
   "examFreq": "高"
  },
  {
   "id": "mj-similar-prop",
   "name": "相似性质与应用",
   "title": "相似性质与应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "相似",
   "prerequisites": [
    "mj-similar"
   ],
   "prereqs": [
    "mj-similar"
   ],
   "summary": "相似三角形对应边比等于相似比，周长比等于相似比，面积比等于相似比的平方。测高、测距常用影子法和标杆法：同一时刻物高与影长成比例。位似是特殊的相似，对应点连线过位似中心。",
   "formula": "周长比=k，面积比=k²",
   "examFreq": "高"
  },
  {
   "id": "mj-trig",
   "name": "锐角三角函数",
   "title": "锐角三角函数",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "锐角三角函数",
   "prerequisites": [
    "mj-similar-prop"
   ],
   "prereqs": [
    "mj-similar-prop"
   ],
   "summary": "直角三角形中，锐角的正弦=对边/斜边，余弦=邻边/斜边，正切=对边/邻边。三角函数值只与角大小有关，与三角形大小无关。特殊角30°、45°、60°的值要熟记，互余两角正弦余弦互换。",
   "formula": "sin=对/斜；cos=邻/斜；tan=对/邻",
   "examFreq": "高"
  },
  {
   "id": "mj-trig-special",
   "name": "特殊角与三角函数关系",
   "title": "特殊角与三角函数关系",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "锐角三角函数",
   "prerequisites": [
    "mj-trig"
   ],
   "prereqs": [
    "mj-trig"
   ],
   "summary": "特殊角值：sin30°=cos60°=1/2，sin45°=cos45°=√2/2，sin60°=cos30°=√3/2。互余关系sinA=cos(90°-A)；同角关系sin²A+cos²A=1，tanA=sinA/cosA。角增大时正弦增大、余弦减小、正切增大。",
   "formula": "sin²A+cos²A=1；sinA=cos(90°-A)",
   "examFreq": "中"
  },
  {
   "id": "mj-solve-rt",
   "name": "解直角三角形应用",
   "title": "解直角三角形应用",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "锐角三角函数",
   "prerequisites": [
    "mj-trig-special"
   ],
   "prereqs": [
    "mj-trig-special"
   ],
   "summary": "解直角三角形是已知边角求其余边角，用勾股定理、两锐角互余和三角函数。实际问题先画图，把仰角、俯角、坡度、方向角转化到直角三角形中，再选合适的三角函数列式。",
   "formula": "仰角俯角都是与水平线夹角",
   "examFreq": "高"
  },
  {
   "id": "mj-projection",
   "name": "投影",
   "title": "投影",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "投影与视图",
   "prerequisites": [
    "mj-similar-prop"
   ],
   "prereqs": [
    "mj-similar-prop"
   ],
   "summary": "投影分中心投影（点光源）和平行投影（太阳光）。平行投影下，同一时刻物高与影长成比例。中心投影影子大小与物体到光源距离有关，离光源越近影子越大。",
   "formula": "平行投影：物高/影长=常数",
   "examFreq": "中"
  },
  {
   "id": "mj-views",
   "name": "三视图",
   "title": "三视图",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "投影与视图",
   "prerequisites": [
    "mj-projection"
   ],
   "prereqs": [
    "mj-projection"
   ],
   "summary": "三视图是主视图、左视图、俯视图，分别从正面、左面、上面看。规律：主俯长对正、主左高平齐、左俯宽相等。由三视图想象几何体时，先看俯视图定底面形状，再结合主左定高度。",
   "formula": "长对正、高平齐、宽相等",
   "examFreq": "中"
  },
  {
   "id": "mj-homothetic",
   "name": "位似图形",
   "title": "位似图形",
   "subject": "数学",
   "stage": "初中",
   "grade": "九年级",
   "semester": "下学期",
   "unit": "相似",
   "prerequisites": [
    "mj-similar-prop"
   ],
   "prereqs": [
    "mj-similar-prop"
   ],
   "summary": "位似是特殊的相似：对应点连线交于一点（位似中心），对应边平行或共线。位似比是对应边比，坐标中以原点为位似中心时，点坐标乘位似比或其相反数（异侧时）。",
   "formula": "位似中心、位似比",
   "examFreq": "低"
  }
 ],
 "questions": [
  {
   "id": "q-rational-class-1",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列各数中，是负分数的是（　）",
   "answer": "-3/2",
   "explanation": "-3/2带负号且是分数；-3是负整数，0既不正也不负，5是正整数。",
   "rootCauseHint": "先分符号，再分整数/分数",
   "options": [
    "5",
    "0",
    "-3",
    "-3/2"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-rational-class-2",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "type": "fill",
   "difficulty": 1,
   "stem": "把 -0.75 化成最简分数是 ____。",
   "answer": "-3/4",
   "explanation": "0.75=75/100=3/4，带上负号得 -3/4。",
   "rootCauseHint": "有限小数先化分数再约分",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-class-3",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "type": "choice",
   "difficulty": 2,
   "stem": "关于0和有理数的说法，正确的是（　）",
   "answer": "0既不是正数也不是负数",
   "explanation": "0是正负数的分界；分数是有理数；-2是负整数。",
   "rootCauseHint": "牢记0的特殊身份",
   "options": [
    "0是正数",
    "分数都不是有理数",
    "0既不是正数也不是负数",
    "-2是负分数"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-rational-class-4",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "type": "solve",
   "difficulty": 2,
   "stem": "在 -5、3.14、0、-2/3、7 中，写出所有正数，并说出有几个。",
   "answer": "3.14和7，共2个",
   "explanation": "大于0的只有3.14和7；-5、-2/3为负，0既不正也不负。",
   "rootCauseHint": "正数就是大于0的数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-class-5",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "type": "choice",
   "difficulty": 3,
   "stem": "若 a 是负数，则 -a 一定是（　）",
   "answer": "正数",
   "explanation": "负数的相反数在数轴原点右侧，是正数。",
   "rootCauseHint": "-a表示a的相反数，不一定是负数",
   "options": [
    "正数",
    "负数",
    "0",
    "无法确定符号"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-number-line-1",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "type": "fill",
   "difficulty": 1,
   "stem": "数轴上点A表示-2.5，点B表示1.5，A、B两点之间的距离是 ____。",
   "answer": "4",
   "explanation": "距离=1.5-(-2.5)=4。",
   "rootCauseHint": "距离用大数减小数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-number-line-2",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "type": "choice",
   "difficulty": 1,
   "stem": "-(-6)的相反数是（　）",
   "answer": "-6",
   "explanation": "-(-6)=6，6的相反数是-6。",
   "rootCauseHint": "先化简再取相反数",
   "options": [
    "-1/6",
    "1/6",
    "6",
    "-6"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-number-line-3",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "type": "choice",
   "difficulty": 2,
   "stem": "数轴上表示-3的点与表示-1的点，哪个数较大？",
   "answer": "-1",
   "explanation": "-1在-3右边，所以-1>-3。",
   "rootCauseHint": "负数绝对值越大反而越小",
   "options": [
    "无法比较",
    "-1",
    "一样大",
    "-3"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-number-line-4",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "type": "solve",
   "difficulty": 2,
   "stem": "一只蚂蚁在数轴上从-2出发，先向右爬5个单位，再向左爬3个单位，最后停在哪个数上？",
   "answer": "0",
   "explanation": "-2+5-3=0，最后停在原点0。",
   "rootCauseHint": "向右加、向左减",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-number-line-5",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "type": "fill",
   "difficulty": 3,
   "stem": "若一个数的相反数等于它本身，这个数是 ____。",
   "answer": "0",
   "explanation": "只有0到原点距离为0，相反数还是0。",
   "rootCauseHint": "想想哪个数在原点上",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-absolute-1",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "type": "fill",
   "difficulty": 1,
   "stem": "|-8|+|3| = ____。",
   "answer": "11",
   "explanation": "|-8|=8，|3|=3，和为11。",
   "rootCauseHint": "先去绝对值再相加",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-absolute-2",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "type": "choice",
   "difficulty": 1,
   "stem": "若 |x|=5，则 x 的值是（　）",
   "answer": "5或-5",
   "explanation": "到原点距离为5的点有两个：5和-5。",
   "rootCauseHint": "绝对值方程通常有两个解",
   "options": [
    "只有5",
    "5或-5",
    "0",
    "只有-5"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-absolute-3",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "type": "fill",
   "difficulty": 2,
   "stem": "数轴上表示-4的点与表示2的点之间的距离是 ____。",
   "answer": "6",
   "explanation": "距离=|2-(-4)|=6。",
   "rootCauseHint": "两点距离=|a-b|",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-absolute-4",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "type": "solve",
   "difficulty": 3,
   "stem": "已知 |a|=3，|b|=2，且 a<b，求 a-b 的最大值。",
   "answer": "-1",
   "explanation": "a只能取-3（a=3时不满足a<b），b取-2时a-b=-3-(-2)=-1最大。",
   "rootCauseHint": "先用a<b筛掉不符合的取值",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-absolute-5",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列各式正确的是（　）",
   "answer": "|-2|=2",
   "explanation": "绝对值是距离非负，|-2|=2；-|-2|=-2。",
   "rootCauseHint": "绝对值结果不能为负",
   "options": [
    "-|-2|=2",
    "|-2|=-2",
    "|2|=-2",
    "|-2|=2"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-rational-addsub-1",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "type": "fill",
   "difficulty": 1,
   "stem": "-7+12 = ____。",
   "answer": "5",
   "explanation": "异号相加取正号，12-7=5。",
   "rootCauseHint": "先定符号再算绝对值",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-addsub-2",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "type": "choice",
   "difficulty": 1,
   "stem": "-3-(-8) 的结果是（　）",
   "answer": "5",
   "explanation": "-3-(-8)=-3+8=5。",
   "rootCauseHint": "减负数变加正数",
   "options": [
    "-5",
    "4",
    "6",
    "5"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-rational-addsub-3",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "type": "solve",
   "difficulty": 2,
   "stem": "某地清晨气温-4℃，中午升高9℃，傍晚又下降6℃，傍晚气温是多少？",
   "answer": "-1℃",
   "explanation": "-4+9-6=-1，傍晚-1℃。",
   "rootCauseHint": "升高加、下降减",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-addsub-4",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "type": "choice",
   "difficulty": 2,
   "stem": "(-2.5)+(+1.5)-(-3) 的结果是（　）",
   "answer": "2",
   "explanation": "原式=-2.5+1.5+3=2。",
   "rootCauseHint": "先把减法变加法",
   "options": [
    "-2",
    "1",
    "3",
    "2"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-rational-addsub-5",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "type": "fill",
   "difficulty": 3,
   "stem": "计算 1-2+3-4+5-6+7-8+9-10 = ____。",
   "answer": "-5",
   "explanation": "两两配对：每对(1-2)=-1，共5对，得-5。",
   "rootCauseHint": "找规律配对，不要硬算",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-muldiv-1",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "type": "choice",
   "difficulty": 1,
   "stem": "(-3)² 与 -3² 的值分别是（　）",
   "answer": "9和-9",
   "explanation": "(-3)²=(-3)×(-3)=9；-3²=-(3×3)=-9，括号决定底数。",
   "rootCauseHint": "看清底数包不包括负号",
   "options": [
    "-9和9",
    "都是-9",
    "都是9",
    "9和-9"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-rational-muldiv-2",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "type": "fill",
   "difficulty": 1,
   "stem": "(-12)÷(-3)×2 = ____。",
   "answer": "8",
   "explanation": "(-12)÷(-3)=4，4×2=8。",
   "rootCauseHint": "乘除同级从左往右",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-muldiv-3",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "type": "solve",
   "difficulty": 2,
   "stem": "计算 (-2)³+3×(-4)。",
   "answer": "-20",
   "explanation": "(-2)³=-8，3×(-4)=-12，和为-20。",
   "rootCauseHint": "先乘方、再乘法、最后加法",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rational-muldiv-4",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "type": "choice",
   "difficulty": 2,
   "stem": "(-1)²⁰²⁵ 的值是（　）",
   "answer": "-1",
   "explanation": "-1的奇次幂还是-1。",
   "rootCauseHint": "只看指数奇偶",
   "options": [
    "-1",
    "2025",
    "-2025",
    "1"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-rational-muldiv-5",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "type": "fill",
   "difficulty": 3,
   "stem": "计算 (-6)×(1/2-1/3) = ____。",
   "answer": "-1",
   "explanation": "括号内=1/6，-6×1/6=-1；也可用分配律-3+2=-1。",
   "rootCauseHint": "先算括号或用分配律",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-scientific-1",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "type": "choice",
   "difficulty": 1,
   "stem": "560000 用科学记数法表示为（　）",
   "answer": "5.6×10⁵",
   "explanation": "小数点左移5位，a=5.6在1到10之间，指数为5。",
   "rootCauseHint": "a必须满足1≤|a|<10",
   "options": [
    "56×10⁴",
    "5.6×10⁶",
    "0.56×10⁶",
    "5.6×10⁵"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-scientific-2",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "type": "fill",
   "difficulty": 2,
   "stem": "0.000032 用科学记数法表示为 ____。",
   "answer": "3.2×10⁻⁵",
   "explanation": "小数点右移5位得3.2，指数为-5。",
   "rootCauseHint": "小数指数为负",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-scientific-3",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "type": "choice",
   "difficulty": 1,
   "stem": "3.14159 精确到0.01的近似数是（　）",
   "answer": "3.14",
   "explanation": "百分位后一位是1，四舍五入舍去，得3.14。",
   "rootCauseHint": "看保留位后一位",
   "options": [
    "3.142",
    "3.15",
    "3.14",
    "3.1"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-scientific-4",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "type": "solve",
   "difficulty": 2,
   "stem": "光速约为3×10⁸米/秒，光2秒走多远？用科学记数法表示。",
   "answer": "6×10⁸米",
   "explanation": "路程=3×10⁸×2=6×10⁸米。",
   "rootCauseHint": "系数相乘，指数不变",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-scientific-5",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "type": "choice",
   "difficulty": 3,
   "stem": "比较 1.2×10⁴ 与 9.8×10³ 的大小，正确的是（　）",
   "answer": "1.2×10⁴较大",
   "explanation": "1.2×10⁴=12000，9.8×10³=9800，前者大；先比指数。",
   "rootCauseHint": "先比10的指数",
   "options": [
    "9.8×10³较大",
    "无法比较",
    "一样大",
    "1.2×10⁴较大"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-polynomial-1",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列各组是同类项的是（　）",
   "answer": "3x²y与-2yx²",
   "explanation": "3x²y与-2yx²字母和指数都相同，顺序不同没关系。",
   "rootCauseHint": "只看字母和指数，不看系数顺序",
   "options": [
    "x与y",
    "3x²y与3xy²",
    "2ab与2abc",
    "3x²y与-2yx²"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-polynomial-2",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "type": "fill",
   "difficulty": 1,
   "stem": "单项式 -5ab² 的次数是 ____。",
   "answer": "3",
   "explanation": "次数=1+2=3（a的指数1加b的指数2）。",
   "rootCauseHint": "次数是所有字母指数和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-polynomial-3",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "type": "choice",
   "difficulty": 2,
   "stem": "多项式 2x²-3x+1 的项数和次数分别是（　）",
   "answer": "3项，2次",
   "explanation": "共有三项，最高次项2x²是2次。",
   "rootCauseHint": "多项式次数看最高次项",
   "options": [
    "3项，3次",
    "2项，2次",
    "3项，1次",
    "3项，2次"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-polynomial-4",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "type": "solve",
   "difficulty": 2,
   "stem": "若 3xᵐy 与 -x²yⁿ 是同类项，求 m+n。",
   "answer": "3",
   "explanation": "同类项指数对应相等：m=2，n=1，m+n=3。",
   "rootCauseHint": "对应字母指数相等列等式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-polynomial-5",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "type": "fill",
   "difficulty": 3,
   "stem": "单项式 -(2/3)x³y² 的系数是 ____，次数是 ____。",
   "answer": "-2/3，5",
   "explanation": "系数含负号和分数-2/3；次数=3+2=5。",
   "rootCauseHint": "系数别漏负号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-poly-addsub-1",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "type": "fill",
   "difficulty": 1,
   "stem": "4a-7a+2a = ____。",
   "answer": "-a",
   "explanation": "系数4-7+2=-1，得-a。",
   "rootCauseHint": "只合并系数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-poly-addsub-2",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "type": "choice",
   "difficulty": 1,
   "stem": "-(2x-3y) 去括号得（　）",
   "answer": "-2x+3y",
   "explanation": "括号前负号，括号内每项变号。",
   "rootCauseHint": "负号要作用到每一项",
   "options": [
    "2x-3y",
    "2x+3y",
    "-2x+3y",
    "-2x-3y"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-poly-addsub-3",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "type": "solve",
   "difficulty": 2,
   "stem": "化简 (3x²-2x+1)-(x²+4x-5)。",
   "answer": "2x²-6x+6",
   "explanation": "去括号得3x²-2x+1-x²-4x+5，合并得2x²-6x+6。",
   "rootCauseHint": "第二个括号每项变号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-poly-addsub-4",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "type": "choice",
   "difficulty": 2,
   "stem": "2(3a-b)-3(a-2b) 化简得（　）",
   "answer": "3a+4b",
   "explanation": "展开得6a-2b-3a+6b=3a+4b。",
   "rootCauseHint": "乘数要乘到每一项",
   "options": [
    "3a+4b",
    "9a+4b",
    "3a-8b",
    "3a-4b"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-poly-addsub-5",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "type": "solve",
   "difficulty": 3,
   "stem": "先化简再求值：(x²+3x)-(x²-x+2)，其中 x=2。",
   "answer": "6",
   "explanation": "化简得4x-2，x=2时代入得8-2=6。",
   "rootCauseHint": "先化简再代入更省事",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-eq-1",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "type": "fill",
   "difficulty": 1,
   "stem": "方程 3x-7=8 的解是 x=____。",
   "answer": "5",
   "explanation": "3x=15，x=5。",
   "rootCauseHint": "移项变号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-eq-2",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "type": "choice",
   "difficulty": 1,
   "stem": "方程 x+5=2x-3 移项正确的是（　）",
   "answer": "x-2x=-3-5",
   "explanation": "含x项移左、常数移右，移动都变号。",
   "rootCauseHint": "过等号必变号",
   "options": [
    "x-2x=-3-5",
    "x-2x=3-5",
    "x+2x=-3+5",
    "2x-x=5+3"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-linear-eq-3",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "type": "solve",
   "difficulty": 2,
   "stem": "买3本笔记本和一支5元的笔共花26元，每本笔记本多少钱？",
   "answer": "7元",
   "explanation": "设每本x元，3x+5=26，x=7。",
   "rootCauseHint": "总价=单价×数量+笔价",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-eq-4",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "type": "choice",
   "difficulty": 2,
   "stem": "方程 (x-1)/2=3 的解是（　）",
   "answer": "7",
   "explanation": "两边乘2得x-1=6，x=7。",
   "rootCauseHint": "去分母两边同乘",
   "options": [
    "-7",
    "8",
    "6",
    "7"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-linear-eq-5",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "type": "solve",
   "difficulty": 3,
   "stem": "一件衣服标价打八折出售，比标价便宜了40元，标价是多少元？",
   "answer": "200元",
   "explanation": "设标价x元，x-0.8x=40，0.2x=40，x=200。",
   "rootCauseHint": "便宜的钱=标价-售价",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-segment-angle-1",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "type": "fill",
   "difficulty": 1,
   "stem": "一个角是35°，它的余角是 ____°。",
   "answer": "55",
   "explanation": "余角=90°-35°=55°。",
   "rootCauseHint": "互余和为90°",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-segment-angle-2",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "type": "choice",
   "difficulty": 1,
   "stem": "关于余角和补角的说法，正确的是（　）",
   "answer": "钝角的补角是锐角",
   "explanation": "钝角大于90°小于180°，补角小于90°是锐角。",
   "rootCauseHint": "补角=180°-原角",
   "options": [
    "钝角的补角是锐角",
    "互补两角一定都是直角",
    "锐角的余角是钝角",
    "直角没有补角"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-segment-angle-3",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "type": "solve",
   "difficulty": 2,
   "stem": "线段AB=10cm，C是AB的中点，D是CB的中点，求AD的长。",
   "answer": "7.5cm",
   "explanation": "AC=5cm，CB=5cm，CD=2.5cm，AD=5+2.5=7.5cm。",
   "rootCauseHint": "中点分一半，逐段求",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-segment-angle-4",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "type": "choice",
   "difficulty": 2,
   "stem": "OC平分∠AOB，∠AOB=80°，则∠AOC=（　）",
   "answer": "40°",
   "explanation": "角平分线分一半，80°÷2=40°。",
   "rootCauseHint": "平分就是除以2",
   "options": [
    "39°",
    "-40°",
    "41°",
    "40°"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-segment-angle-5",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "type": "fill",
   "difficulty": 3,
   "stem": "3点30分时，钟表时针与分针的夹角是 ____°。",
   "answer": "75",
   "explanation": "分针指6（180°方向），时针在3和4正中（105°方向），夹角75°。",
   "rootCauseHint": "时针半小时走15°",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-intersect-1",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "type": "choice",
   "difficulty": 1,
   "stem": "两直线相交，一个角是50°，它的对顶角是（　）",
   "answer": "50°",
   "explanation": "对顶角相等，也是50°。",
   "rootCauseHint": "对顶角相等",
   "options": [
    "49°",
    "50°",
    "51°",
    "-50°"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-intersect-2",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "type": "fill",
   "difficulty": 1,
   "stem": "两直线相交，一个角是110°，它的邻补角是 ____°。",
   "answer": "70",
   "explanation": "邻补角互补，180°-110°=70°。",
   "rootCauseHint": "邻补角和180°",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-intersect-3",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "type": "choice",
   "difficulty": 2,
   "stem": "关于垂线和距离的说法，正确的是（　）",
   "answer": "点到直线的距离是垂线段的长度",
   "explanation": "垂线段最短，其长度叫点到直线的距离；平面内过一点只有一条垂线。",
   "rootCauseHint": "距离指垂线段长度",
   "options": [
    "过一点有无数条垂线",
    "点到直线的距离是垂线段的长度",
    "点到直线的距离是任意连线长度",
    "垂线段就是距离本身不是线段"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-intersect-4",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "type": "solve",
   "difficulty": 2,
   "stem": "直线AB、CD相交于O，∠AOC=3∠AOD，求∠AOD的度数。",
   "answer": "45°",
   "explanation": "∠AOC与∠AOD互补：3x+x=180°，x=45°。",
   "rootCauseHint": "邻补角和180°列方程",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-intersect-5",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "type": "choice",
   "difficulty": 3,
   "stem": "三条直线两两相交，最多有几个交点？",
   "answer": "3个",
   "explanation": "每两条一个交点，共3对，最多3个交点。",
   "rootCauseHint": "数直线对数",
   "options": [
    "1个",
    "3个",
    "2个",
    "6个"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-parallel-1",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列条件能判定两直线平行的是（　）",
   "answer": "内错角相等",
   "explanation": "内错角相等是判定定理；同旁内角要互补才平行。",
   "rootCauseHint": "同旁内角是互补不是相等",
   "options": [
    "邻补角互补",
    "同旁内角相等",
    "内错角相等",
    "对顶角相等"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-parallel-2",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "type": "fill",
   "difficulty": 1,
   "stem": "两直线平行，同旁内角一个是65°，另一个是 ____°。",
   "answer": "115",
   "explanation": "平行时同旁内角互补，180°-65°=115°。",
   "rootCauseHint": "平行→同旁内角互补",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-parallel-3",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "type": "choice",
   "difficulty": 2,
   "stem": "“两直线平行，内错角相等”这句话是平行线的（　）",
   "answer": "性质",
   "explanation": "由平行推出角的关系，是性质；反过来才是判定。",
   "rootCauseHint": "看推理方向",
   "options": [
    "定义",
    "性质",
    "判定",
    "无法确定"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-parallel-4",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "type": "solve",
   "difficulty": 2,
   "stem": "AB∥CD，∠1=∠2（内错角位置），∠1=48°，求∠2并说明理由。",
   "answer": "48°，两直线平行内错角相等",
   "explanation": "AB∥CD，所以内错角∠1=∠2=48°。",
   "rootCauseHint": "先确认是内错角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-parallel-5",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "type": "solve",
   "difficulty": 3,
   "stem": "一条公路两次拐弯后与原方向平行，第一次右拐40°，第二次应怎样拐？",
   "answer": "左拐40°",
   "explanation": "两次拐弯方向相反、角度相等，才能与原方向平行，即左拐40°。",
   "rootCauseHint": "画图看内错角相等",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-coord-1",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "type": "choice",
   "difficulty": 1,
   "stem": "点(-2,3)在第几象限？",
   "answer": "第二象限",
   "explanation": "x负y正，是第二象限。",
   "rootCauseHint": "记象限符号规律",
   "options": [
    "第二象限",
    "第一象限",
    "第三象限",
    "第四象限"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-coord-2",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "type": "fill",
   "difficulty": 1,
   "stem": "点(4,-5)到x轴的距离是 ____。",
   "answer": "5",
   "explanation": "到x轴距离=|y|=|-5|=5。",
   "rootCauseHint": "到x轴看纵坐标绝对值",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-coord-3",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "type": "choice",
   "difficulty": 2,
   "stem": "点(0,-3)在（　）",
   "answer": "y轴上",
   "explanation": "横坐标0的点在y轴上，不属于象限。",
   "rootCauseHint": "坐标轴上的点无象限",
   "options": [
    "y轴上",
    "第四象限",
    "第三象限",
    "x轴上"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-coord-4",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "type": "solve",
   "difficulty": 2,
   "stem": "点A(2,1)向右平移3个单位、向下平移2个单位，得到点A′的坐标。",
   "answer": "(5,-1)",
   "explanation": "横坐标2+3=5，纵坐标1-2=-1，得(5,-1)。",
   "rootCauseHint": "右加左减，上加下减",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-coord-5",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "type": "solve",
   "difficulty": 3,
   "stem": "点P(m-1,m+2)在第二象限，求m的取值范围。",
   "answer": "-2<m<1",
   "explanation": "第二象限x<0、y>0：m-1<0且m+2>0，得-2<m<1。",
   "rootCauseHint": "按象限符号列不等式组",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-1",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "type": "choice",
   "difficulty": 1,
   "stem": "解方程组 x+y=5，x-y=1，最简便的方法是（　）",
   "answer": "两式相加消去y",
   "explanation": "两式相加得2x=6，直接消去y。",
   "rootCauseHint": "系数相反相加消元",
   "options": [
    "无法解",
    "两式相加消去y",
    "两式相减消去x",
    "代入法"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-system-2",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "type": "fill",
   "difficulty": 1,
   "stem": "方程组 x+y=7，x-y=3 的解是 x=____，y=____。",
   "answer": "5，2",
   "explanation": "两式相加2x=10，x=5；代入得y=2。",
   "rootCauseHint": "先消元求一个再代回",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-3",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "type": "solve",
   "difficulty": 2,
   "stem": "用代入法解：y=2x-1，x+y=8。",
   "answer": "x=3，y=5",
   "explanation": "把y代入：x+2x-1=8，x=3，y=2×3-1=5。",
   "rootCauseHint": "把表示好的未知数代入另一式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-4",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "type": "choice",
   "difficulty": 2,
   "stem": "若 x=2，y=-1 是方程 ax+y=5 的解，则 a=（　）",
   "answer": "3",
   "explanation": "代入2a-1=5，a=3。",
   "rootCauseHint": "解代入方程求参数",
   "options": [
    "7",
    "-3",
    "3",
    "2"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-system-5",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "type": "solve",
   "difficulty": 3,
   "stem": "解方程组 2x+3y=12，3x-2y=5。",
   "answer": "x=3，y=2",
   "explanation": "第一式×2、第二式×3后相加消y：13x=39，x=3，代入得y=2。",
   "rootCauseHint": "先把某未知数系数化相同",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-app-1",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "type": "solve",
   "difficulty": 1,
   "stem": "买2支笔和3本本子共19元，1支笔和1本本子共7元，笔和本子各多少钱？",
   "answer": "笔2元，本子5元",
   "explanation": "设笔x元、本子y元：2x+3y=19，x+y=7，解得x=2，y=5。",
   "rootCauseHint": "两个总价关系列两式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-app-2",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "type": "choice",
   "difficulty": 1,
   "stem": "列方程组应用题，设两个未知数后需要找几个等量关系？",
   "answer": "2个",
   "explanation": "两个未知数需要两个独立等量关系才能解。",
   "rootCauseHint": "未知数个数=方程个数",
   "options": [
    "3个",
    "1个",
    "不用找",
    "2个"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-system-app-3",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "甲乙两人相距30km相向而行，2小时相遇；甲速度是乙的1.5倍，求两人速度。",
   "answer": "甲9km/h，乙6km/h",
   "explanation": "设乙速x、甲速1.5x，2(1.5x+x)=30，x=6，甲9km/h。",
   "rootCauseHint": "相遇时路程和=总距离",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-app-4",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "一个两位数，十位数字与个位数字和为9，十位数字比个位大3，求这个数。",
   "answer": "63",
   "explanation": "设十位x、个位y：x+y=9，x-y=3，x=6，y=3，数是63。",
   "rootCauseHint": "数字问题分清数位",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-system-app-5",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "type": "solve",
   "difficulty": 3,
   "stem": "商场卖A、B两种商品，3件A和2件B共310元，2件A和5件B共500元，A、B单价各多少？",
   "answer": "A50元，B80元",
   "explanation": "设A单价x、B单价y：3x+2y=310，2x+5y=500，解得x=50，y=80。",
   "rootCauseHint": "按两种买法列两式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inequality-1",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "type": "choice",
   "difficulty": 1,
   "stem": "由 x>y 得 -2x 与 -2y 的大小关系是（　）",
   "answer": "-2x<-2y",
   "explanation": "同乘负数-2，不等号方向改变。",
   "rootCauseHint": "乘负数必变向",
   "options": [
    "-2x=-2y",
    "-2x<-2y",
    "无法确定",
    "-2x>-2y"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-inequality-2",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "type": "fill",
   "difficulty": 1,
   "stem": "不等式 3x-6>0 的解集是 ____。",
   "answer": "x>2",
   "explanation": "3x>6，x>2。",
   "rootCauseHint": "移项除系数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inequality-3",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "type": "choice",
   "difficulty": 2,
   "stem": "不等式 -2x≤6 的解集是（　）",
   "answer": "x≥-3",
   "explanation": "两边除以-2变向：x≥-3。",
   "rootCauseHint": "除负数变向",
   "options": [
    "x≥3",
    "x≤-3",
    "x≥-3",
    "x≤3"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-inequality-4",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "type": "solve",
   "difficulty": 2,
   "stem": "小明带50元买单价8元的笔记本，最多能买几本？列不等式求解。",
   "answer": "6本",
   "explanation": "设买x本，8x≤50，x≤6.25，x取整数最多6本。",
   "rootCauseHint": "实际问题取整数解",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inequality-5",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "type": "solve",
   "difficulty": 3,
   "stem": "求不等式 2(x-1)<x+3 的正整数解。",
   "answer": "x=1,2,3,4",
   "explanation": "展开2x-2<x+3，x<5，正整数解1、2、3、4。",
   "rootCauseHint": "先解集再挑正整数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-ineq-system-1",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "type": "fill",
   "difficulty": 1,
   "stem": "不等式组 x>2，x<5 的解集是 ____。",
   "answer": "2<x<5",
   "explanation": "公共部分是大于2且小于5。",
   "rootCauseHint": "找重叠区域",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-ineq-system-2",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "type": "choice",
   "difficulty": 1,
   "stem": "不等式组 x>3，x>1 的解集是（　）",
   "answer": "x>3",
   "explanation": "同大取大，x>3。",
   "rootCauseHint": "同大取大",
   "options": [
    "x>1",
    "1<x<3",
    "无解",
    "x>3"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-ineq-system-3",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "type": "choice",
   "difficulty": 2,
   "stem": "不等式组 x<2，x>5 的解集是（　）",
   "answer": "无解",
   "explanation": "没有数同时小于2又大于5，无解。",
   "rootCauseHint": "大大小小无解",
   "options": [
    "2<x<5",
    "x>5",
    "x<2",
    "无解"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-ineq-system-4",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "type": "solve",
   "difficulty": 2,
   "stem": "解不等式组：x+1>0，2x-4≤0。",
   "answer": "-1<x≤2",
   "explanation": "由一得x>-1，由二得x≤2，公共部分-1<x≤2。",
   "rootCauseHint": "分别解再取公共",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-ineq-system-5",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "type": "solve",
   "difficulty": 3,
   "stem": "求不等式组 2x-1>x，x+4<10 的整数解有几个，分别是什么？",
   "answer": "4个：2、3、4、5",
   "explanation": "由一得x>1，由二得x<6，整数解为2、3、4、5共4个。",
   "rootCauseHint": "先求解集再数整数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-real-1",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "type": "fill",
   "difficulty": 1,
   "stem": "√81 = ____。",
   "answer": "9",
   "explanation": "9²=81，算术平方根取9。",
   "rootCauseHint": "√只取非负值",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-real-2",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "type": "choice",
   "difficulty": 1,
   "stem": "关于平方根与立方根的说法，正确的是（　）",
   "answer": "-8的立方根是-2",
   "explanation": "(-2)³=-8；√16=4只有一个值；负数无平方根。",
   "rootCauseHint": "区分平方根与算术平方根",
   "options": [
    "-8的立方根是-2",
    "√16=±4",
    "负数有平方根",
    "-8的平方根是-2√2"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-real-3",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "type": "fill",
   "difficulty": 2,
   "stem": "16的平方根是 ____。",
   "answer": "4和-4",
   "explanation": "平方等于16的数有4和-4两个。",
   "rootCauseHint": "平方根有两个",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-real-4",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "type": "solve",
   "difficulty": 2,
   "stem": "比较 √10 与 3 的大小，并说明理由。",
   "answer": "√10>3",
   "explanation": "3=√9，10>9，所以√10>√9=3。",
   "rootCauseHint": "把整数化成根号形式比",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-real-5",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "type": "solve",
   "difficulty": 3,
   "stem": "已知 √(x-2)+(y+3)²=0，求 x+y。",
   "answer": "-1",
   "explanation": "两非负数和为0则各为0：x=2，y=-3，x+y=-1。",
   "rootCauseHint": "非负数和为0逐个为0",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data1-1",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列调查适合抽样调查的是（　）",
   "answer": "了解一批灯泡的使用寿命",
   "explanation": "测寿命有破坏性且数量大，适合抽样；其余需全面准确。",
   "rootCauseHint": "破坏性/数量大用抽样",
   "options": [
    "检查飞机零件是否合格",
    "统计全班数学成绩",
    "了解班级每位同学身高",
    "了解一批灯泡的使用寿命"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-data1-2",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "type": "fill",
   "difficulty": 1,
   "stem": "全班50人，喜欢足球的15人，喜欢足球的频率是 ____。",
   "answer": "0.3",
   "explanation": "频率=15÷50=0.3。",
   "rootCauseHint": "频率=频数÷总数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data1-3",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "type": "choice",
   "difficulty": 2,
   "stem": "抽样调查时，样本最重要的是（　）",
   "answer": "有代表性",
   "explanation": "样本要能代表总体，选样要有代表性。",
   "rootCauseHint": "代表性决定可靠性",
   "options": [
    "只选方便的",
    "只选成绩好的",
    "有代表性",
    "数量越多越好不看对象"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-data1-4",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "type": "solve",
   "difficulty": 2,
   "stem": "某组频数是12，频率是0.24，求数据总数。",
   "answer": "50",
   "explanation": "总数=频数÷频率=12÷0.24=50。",
   "rootCauseHint": "频率公式变形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data1-5",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "type": "solve",
   "difficulty": 3,
   "stem": "一组数据最大93、最小42，组距取10，应分成几组？",
   "answer": "6组",
   "explanation": "极差93-42=51，51÷10=5.1，向上取整分6组。",
   "rootCauseHint": "组数=极差÷组距向上取整",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-translation-1",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "type": "fill",
   "difficulty": 1,
   "stem": "点(1,2)向右平移4个单位后坐标是 ____。",
   "answer": "(5,2)",
   "explanation": "横坐标1+4=5，纵坐标不变。",
   "rootCauseHint": "左右移只变横坐标",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-translation-2",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "type": "choice",
   "difficulty": 1,
   "stem": "平移后图形的什么不变？",
   "answer": "形状和大小",
   "explanation": "平移只改位置，形状大小方向都不变。",
   "rootCauseHint": "平移是刚性移动",
   "options": [
    "坐标",
    "位置",
    "形状和大小",
    "方向都变"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-translation-3",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "type": "solve",
   "difficulty": 2,
   "stem": "点A(-2,3)平移到A′(1,-1)，说明平移方式。",
   "answer": "向右3个单位、向下4个单位",
   "explanation": "横坐标-2→1增加3向右，纵坐标3→-1减少4向下。",
   "rootCauseHint": "用坐标差判断方向距离",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-translation-4",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "type": "choice",
   "difficulty": 2,
   "stem": "线段AB平移后得到A′B′，下列正确的是（　）",
   "answer": "AB=A′B′，且AB∥A′B′或共线",
   "explanation": "对应线段相等且平行（或共线）。",
   "rootCauseHint": "对应点连线平行相等",
   "options": [
    "AB=A′B′，且AB∥A′B′或共线",
    "长度方向都变",
    "AB>A′B′",
    "AB与A′B′相交"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-translation-5",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "type": "solve",
   "difficulty": 3,
   "stem": "三角形三顶点(0,0)、(2,0)、(1,2)向左平移1、向上平移3后，新顶点坐标分别是？",
   "answer": "(-1,3)、(1,3)、(0,5)",
   "explanation": "每点横坐标减1、纵坐标加3。",
   "rootCauseHint": "每个顶点同样平移",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-triangle-1",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列长度的三条线段能组成三角形的是（　）",
   "answer": "3、4、5",
   "explanation": "3+4>5能组成；2+3=5不能，1+2<4不能，5+5<11不能。",
   "rootCauseHint": "两小边和大于最大边",
   "options": [
    "1、2、4",
    "3、4、5",
    "5、5、11",
    "2、3、5"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-triangle-2",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "type": "fill",
   "difficulty": 1,
   "stem": "三角形两内角分别是50°和60°，第三个内角是 ____°。",
   "answer": "70",
   "explanation": "180°-50°-60°=70°。",
   "rootCauseHint": "内角和180°",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-triangle-3",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "type": "choice",
   "difficulty": 2,
   "stem": "三角形一个外角是120°，与它相邻的内角是（　）",
   "answer": "60°",
   "explanation": "外角与相邻内角互补，180°-120°=60°。",
   "rootCauseHint": "相邻内角互补",
   "options": [
    "120°",
    "30°",
    "60°",
    "90°"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-triangle-4",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "type": "solve",
   "difficulty": 2,
   "stem": "等腰三角形一个内角是40°，求另外两个内角的可能值。",
   "answer": "70°和70°，或40°和100°",
   "explanation": "40°作顶角时底角各(180-40)/2=70°；作底角时顶角180-80=100°。",
   "rootCauseHint": "分顶角底角讨论",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-triangle-5",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "type": "solve",
   "difficulty": 3,
   "stem": "三角形三边长为3、x、7，x是整数，求x的可能值个数。",
   "answer": "5个",
   "explanation": "由三边关系7-3<x<7+3，即4<x<10，整数5、6、7、8、9共5个。",
   "rootCauseHint": "两边差<第三边<两边和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-congruent-1",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列条件能判定两三角形全等的是（　）",
   "answer": "两边和夹角对应相等(SAS)",
   "explanation": "SAS可判定；SSA不行，AAA只相似，边必须对应。",
   "rootCauseHint": "认准五种判定",
   "options": [
    "两角和一边对应相等但边不对应",
    "两边和一边的对角对应相等",
    "两边和夹角对应相等(SAS)",
    "三个角对应相等"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-congruent-2",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "type": "fill",
   "difficulty": 1,
   "stem": "△ABC≌△DEF，∠A=50°，则∠D=____°。",
   "answer": "50",
   "explanation": "全等对应角相等，∠D对应∠A为50°。",
   "rootCauseHint": "找对应顶点顺序",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-congruent-3",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "type": "choice",
   "difficulty": 2,
   "stem": "两个直角三角形全等，除了一般方法还可用（　）",
   "answer": "HL（斜边和一条直角边）",
   "explanation": "直角三角形特有HL判定。",
   "rootCauseHint": "HL只用于直角三角形",
   "options": [
    "任意两边相等",
    "AAA",
    "HL（斜边和一条直角边）",
    "SSA"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-congruent-4",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "type": "solve",
   "difficulty": 2,
   "stem": "AB=DE，∠B=∠E，BC=EF，说明△ABC与△DEF全等的依据。",
   "answer": "SAS",
   "explanation": "两边AB、BC与夹角∠B对应等于DE、EF与∠E，符合SAS。",
   "rootCauseHint": "确认角是两边的夹角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-congruent-5",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "type": "solve",
   "difficulty": 3,
   "stem": "△ABC中D是BC中点，AD是中线，延长AD到E使DE=AD。△ABD与△ECD全等吗？依据是什么？",
   "answer": "全等，SAS",
   "explanation": "BD=CD（中点），∠ADB=∠EDC（对顶角），AD=ED，符合SAS。",
   "rootCauseHint": "中点+对顶角凑SAS",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-axial-1",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列图形是轴对称图形的是（　）",
   "answer": "等腰三角形",
   "explanation": "等腰三角形沿顶角平分线折叠重合；一般平行四边形是中心对称不是轴对称。",
   "rootCauseHint": "折叠能重合",
   "options": [
    "任意三角形",
    "一般平行四边形",
    "梯形（非等腰）",
    "等腰三角形"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-axial-2",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "type": "fill",
   "difficulty": 1,
   "stem": "点(3,-2)关于x轴对称的点坐标是 ____。",
   "answer": "(3,2)",
   "explanation": "关于x轴对称横坐标不变、纵坐标变号。",
   "rootCauseHint": "关于谁对称谁不变",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-axial-3",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "type": "choice",
   "difficulty": 2,
   "stem": "点P在AB的垂直平分线上，则（　）",
   "answer": "PA=PB",
   "explanation": "垂直平分线上点到两端距离相等。",
   "rootCauseHint": "垂直平分线性质",
   "options": [
    "PA⊥PB",
    "P是AB中点",
    "PA+PB=AB",
    "PA=PB"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-axial-4",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "type": "solve",
   "difficulty": 2,
   "stem": "点A(1,4)关于y轴对称得B，B再关于x轴对称得C，求C坐标。",
   "answer": "(-1,-4)",
   "explanation": "关于y轴得B(-1,4)，再关于x轴得C(-1,-4)。",
   "rootCauseHint": "一步一步变号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-axial-5",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "type": "solve",
   "difficulty": 3,
   "stem": "等腰三角形ABC中AB=AC，∠A=36°，求底角∠B。",
   "answer": "72°",
   "explanation": "底角相等，∠B=(180°-36°)/2=72°。",
   "rootCauseHint": "等边对等角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-isosceles-1",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "type": "choice",
   "difficulty": 1,
   "stem": "等边三角形每个内角是（　）",
   "answer": "60°",
   "explanation": "三内角相等，180°÷3=60°。",
   "rootCauseHint": "等边三角都60°",
   "options": [
    "-60°",
    "61°",
    "60°",
    "59°"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-isosceles-2",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "type": "fill",
   "difficulty": 1,
   "stem": "等腰三角形顶角80°，底角是 ____°。",
   "answer": "50",
   "explanation": "底角=(180°-80°)÷2=50°。",
   "rootCauseHint": "底角相等",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-isosceles-3",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列条件能判定三角形是等边三角形的是（　）",
   "answer": "有一个角是60°的等腰三角形",
   "explanation": "60°加等腰推出三角都是60°；单独60°或等腰都不够。",
   "rootCauseHint": "等腰+60°=等边",
   "options": [
    "三边中有两边相等",
    "有一个角是60°的等腰三角形",
    "有一个角是60°",
    "两角相等"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-isosceles-4",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "type": "solve",
   "difficulty": 2,
   "stem": "等腰三角形周长20，腰长是底边的2倍，求底边长。",
   "answer": "4",
   "explanation": "设底边x，腰2x，2x+2x+x=20，x=4。",
   "rootCauseHint": "周长=两腰+底",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-isosceles-5",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "type": "solve",
   "difficulty": 3,
   "stem": "直角三角形斜边长10，斜边上的中线长是多少？为什么？",
   "answer": "5",
   "explanation": "斜边中线等于斜边一半，10÷2=5。",
   "rootCauseHint": "直角三角形斜边中线定理",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-power-1",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "type": "choice",
   "difficulty": 1,
   "stem": "a³·a⁴ 的结果是（　）",
   "answer": "a⁷",
   "explanation": "同底数幂相乘指数相加：3+4=7。",
   "rootCauseHint": "相乘加指数",
   "options": [
    "a⁷",
    "a¹",
    "2a⁷",
    "a¹²"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-power-2",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "type": "fill",
   "difficulty": 1,
   "stem": "(x²)³ = ____。",
   "answer": "x⁶",
   "explanation": "幂的乘方指数相乘：2×3=6。",
   "rootCauseHint": "乘方乘指数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-power-3",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "type": "choice",
   "difficulty": 2,
   "stem": "(-2x²y)³ 的结果是（　）",
   "answer": "-8x⁶y³",
   "explanation": "系数(-2)³=-8，x²³=x⁶，y³=y³。",
   "rootCauseHint": "每个因式都要乘方",
   "options": [
    "8x⁶y³",
    "-8x⁵y³",
    "-6x⁶y³",
    "-8x⁶y³"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-power-4",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "type": "solve",
   "difficulty": 2,
   "stem": "计算 a⁶÷a²·a³（a≠0）。",
   "answer": "a⁷",
   "explanation": "指数6-2+3=7，得a⁷。",
   "rootCauseHint": "同底数乘除指数加减",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-power-5",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "type": "solve",
   "difficulty": 3,
   "stem": "已知 2ˣ=8，2ʸ=4，求 2ˣ⁺ʸ。",
   "answer": "32",
   "explanation": "2ˣ⁺ʸ=2ˣ·2ʸ=8×4=32。",
   "rootCauseHint": "逆用同底数幂乘法",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-poly-mul-1",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "type": "choice",
   "difficulty": 1,
   "stem": "2x(x-3) 展开得（　）",
   "answer": "2x²-6x",
   "explanation": "2x分别乘x和-3得2x²-6x。",
   "rootCauseHint": "分配律乘每一项",
   "options": [
    "x²-6x",
    "2x-6x",
    "2x²-6x",
    "2x²-3"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-poly-mul-2",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "type": "fill",
   "difficulty": 1,
   "stem": "(x+2)(x+3) 展开得 ____。",
   "answer": "x²+5x+6",
   "explanation": "x²+3x+2x+6=x²+5x+6。",
   "rootCauseHint": "逐项相乘再合并",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-poly-mul-3",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "type": "choice",
   "difficulty": 2,
   "stem": "(2a-b)(a+3b) 展开得（　）",
   "answer": "2a²+5ab-3b²",
   "explanation": "2a²+6ab-ab-3b²=2a²+5ab-3b²。",
   "rootCauseHint": "四项都要乘，符号看清",
   "options": [
    "2a²+5ab-3b²",
    "2a²-3b²",
    "2a²+5ab+3b²",
    "2a²+7ab-3b²"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-poly-mul-4",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "type": "solve",
   "difficulty": 2,
   "stem": "化简 (x-1)(x+4)-x(x+2)。",
   "answer": "x-4",
   "explanation": "展开得x²+3x-4-x²-2x=x-4。",
   "rootCauseHint": "先展开再合并同类项",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-poly-mul-5",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "type": "solve",
   "difficulty": 3,
   "stem": "若 (x+m)(x-3)=x²+2x-15，求 m。",
   "answer": "5",
   "explanation": "展开x²+(m-3)x-3m，对比系数m-3=2得m=5（且-3m=-15吻合）。",
   "rootCauseHint": "对比展开式系数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-formula-1",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "type": "choice",
   "difficulty": 1,
   "stem": "(x+5)(x-5) 的结果是（　）",
   "answer": "x²-25",
   "explanation": "平方差：x²-5²=x²-25。",
   "rootCauseHint": "和乘差用平方差",
   "options": [
    "x²-5",
    "x²-25",
    "x²+25",
    "x²-10x-25"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-formula-2",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "type": "fill",
   "difficulty": 1,
   "stem": "(a-3)² 展开得 ____。",
   "answer": "a²-6a+9",
   "explanation": "a²-2·a·3+9=a²-6a+9。",
   "rootCauseHint": "中间项2ab别漏",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-formula-3",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "type": "choice",
   "difficulty": 2,
   "stem": "用公式计算 103×97 =（　）",
   "answer": "9991",
   "explanation": "103×97=(100+3)(100-3)=10000-9=9991。",
   "rootCauseHint": "凑成平方差结构",
   "options": [
    "9991",
    "9990",
    "9992",
    "-9991"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-formula-4",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "type": "solve",
   "difficulty": 2,
   "stem": "化简 (2x+1)²-(2x-1)²。",
   "answer": "8x",
   "explanation": "展开相减：(4x²+4x+1)-(4x²-4x+1)=8x。",
   "rootCauseHint": "完全平方展开后抵消",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-formula-5",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "type": "solve",
   "difficulty": 3,
   "stem": "已知 a+b=5，ab=6，求 a²+b²。",
   "answer": "13",
   "explanation": "a²+b²=(a+b)²-2ab=25-12=13。",
   "rootCauseHint": "用完全平方变形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-factor-1",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "type": "choice",
   "difficulty": 1,
   "stem": "x²-9 因式分解得（　）",
   "answer": "(x+3)(x-3)",
   "explanation": "平方差逆用：x²-3²=(x+3)(x-3)。",
   "rootCauseHint": "认出平方差结构",
   "options": [
    "(x+3)(x-3)",
    "x(x-9)",
    "(x-3)²",
    "(x+9)(x-1)"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-factor-2",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "type": "fill",
   "difficulty": 1,
   "stem": "3x²-6x 提取公因式得 ____。",
   "answer": "3x(x-2)",
   "explanation": "公因式3x，提出后括号内x-2。",
   "rootCauseHint": "公因式取系数最大公约数和相同字母最低次",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-factor-3",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "type": "choice",
   "difficulty": 2,
   "stem": "x²+6x+9 因式分解得（　）",
   "answer": "(x+3)²",
   "explanation": "首尾是平方、中间6x=2·x·3，完全平方(x+3)²。",
   "rootCauseHint": "验中间项是不是2ab",
   "options": [
    "分解不了",
    "(x+9)(x+1)",
    "(x-3)²",
    "(x+3)²"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-factor-4",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "type": "solve",
   "difficulty": 2,
   "stem": "因式分解 2x²-8。",
   "answer": "2(x+2)(x-2)",
   "explanation": "先提2得2(x²-4)，再平方差得2(x+2)(x-2)。",
   "rootCauseHint": "先提公因式再套公式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-factor-5",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "type": "solve",
   "difficulty": 3,
   "stem": "因式分解 x²-5x+6，并说明找数的思路。",
   "answer": "(x-2)(x-3)",
   "explanation": "找两数乘积6、和-5，是-2和-3，故(x-2)(x-3)。",
   "rootCauseHint": "十字相乘找两数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-fraction-1",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "type": "choice",
   "difficulty": 1,
   "stem": "分式 x/(x-2) 有意义的条件是（　）",
   "answer": "x≠2",
   "explanation": "分母x-2≠0，即x≠2。",
   "rootCauseHint": "分母不能为0",
   "options": [
    "x≠0",
    "x=2",
    "x≠2",
    "任意x"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-fraction-2",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "type": "fill",
   "difficulty": 1,
   "stem": "化简 6x²/(3x)（x≠0）得 ____。",
   "answer": "2x",
   "explanation": "分子分母同除3x得2x。",
   "rootCauseHint": "约去公因式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-fraction-3",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "type": "choice",
   "difficulty": 2,
   "stem": "计算 1/x+1/y（x、y≠0）得（　）",
   "answer": "(x+y)/(xy)",
   "explanation": "通分得y/(xy)+x/(xy)=(x+y)/(xy)。",
   "rootCauseHint": "加减先通分",
   "options": [
    "(x+y)/2",
    "2/(x+y)",
    "(x+y)/(xy)",
    "1/(x+y)"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-fraction-4",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "type": "solve",
   "difficulty": 2,
   "stem": "化简 (x²-4)/(x+2)（x≠-2）。",
   "answer": "x-2",
   "explanation": "分子因式分解(x+2)(x-2)，约去x+2得x-2。",
   "rootCauseHint": "先分解再约分",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-fraction-5",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "type": "solve",
   "difficulty": 3,
   "stem": "若分式 (x²-1)/(x-1) 的值为0，求x。",
   "answer": "x=-1",
   "explanation": "值为0需分子0且分母非0：x=±1且x≠1，故x=-1。",
   "rootCauseHint": "分子零同时分母非零",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-fraction-eq-1",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "type": "choice",
   "difficulty": 1,
   "stem": "解分式方程最关键的最后一步是（　）",
   "answer": "检验是否增根",
   "explanation": "去分母可能产生增根，必须检验分母是否为0。",
   "rootCauseHint": "增根必须舍去",
   "options": [
    "合并同类项",
    "检验是否增根",
    "写答句",
    "移项"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-fraction-eq-2",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "type": "fill",
   "difficulty": 1,
   "stem": "方程 2/x=1 的解是 x=____。",
   "answer": "2",
   "explanation": "两边乘x得2=x。",
   "rootCauseHint": "去分母乘x",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-fraction-eq-3",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "type": "solve",
   "difficulty": 2,
   "stem": "解方程 3/(x-1)=2。",
   "answer": "x=2.5",
   "explanation": "去分母3=2(x-1)，2x=5，x=2.5，检验分母1.5≠0。",
   "rootCauseHint": "去分母后验根",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-fraction-eq-4",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "type": "choice",
   "difficulty": 2,
   "stem": "方程 x/(x-2)=2/(x-2) 的解是（　）",
   "answer": "无解，x=2是增根",
   "explanation": "去分母得x=2，但代入分母为0，是增根，无解。",
   "rootCauseHint": "增根要舍去",
   "options": [
    "x=2",
    "无解，x=2是增根",
    "x=0",
    "x=-2"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-fraction-eq-5",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "type": "solve",
   "difficulty": 3,
   "stem": "甲做120个零件与乙做100个零件用时相同，甲每小时比乙多做10个，求乙每小时做几个。",
   "answer": "50个",
   "explanation": "设乙每小时x个，120/(x+10)=100/x，解得x=50，检验合格。",
   "rootCauseHint": "用时相同列等式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-radical-1",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "type": "fill",
   "difficulty": 1,
   "stem": "(√7)² = ____。",
   "answer": "7",
   "explanation": "(√a)²=a，得7。",
   "rootCauseHint": "平方与开方抵消",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-radical-2",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "type": "choice",
   "difficulty": 1,
   "stem": "√(x-3) 有意义的条件是（　）",
   "answer": "x≥3",
   "explanation": "被开方数x-3≥0，x≥3。",
   "rootCauseHint": "被开方数非负",
   "options": [
    "x≤3",
    "x>3",
    "x≥3",
    "任意x"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-radical-3",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "type": "choice",
   "difficulty": 2,
   "stem": "化简 √18 得（　）",
   "answer": "3√2",
   "explanation": "√18=√(9×2)=3√2。",
   "rootCauseHint": "把平方因数开出来",
   "options": [
    "√9·2",
    "2√3",
    "9√2",
    "3√2"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-radical-4",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "type": "solve",
   "difficulty": 2,
   "stem": "计算 √12+√27。",
   "answer": "5√3",
   "explanation": "√12=2√3，√27=3√3，和为5√3。",
   "rootCauseHint": "先化简再合并同类",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-radical-5",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "type": "solve",
   "difficulty": 3,
   "stem": "计算 (√5+√3)(√5-√3)。",
   "answer": "2",
   "explanation": "平方差：(√5)²-(√3)²=5-3=2。",
   "rootCauseHint": "认出平方差结构",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-pythagoras-1",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "type": "fill",
   "difficulty": 1,
   "stem": "直角边6、8，斜边长是 ____。",
   "answer": "10",
   "explanation": "√(36+64)=√100=10。",
   "rootCauseHint": "斜边平方=两直角边平方和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-pythagoras-2",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "type": "choice",
   "difficulty": 1,
   "stem": "直角三角形斜边13，一条直角边5，另一条是（　）",
   "answer": "12",
   "explanation": "√(13²-5²)=√144=12。",
   "rootCauseHint": "求直角边用减法",
   "options": [
    "12",
    "√194",
    "18",
    "8"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-pythagoras-3",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "type": "solve",
   "difficulty": 2,
   "stem": "梯子长5米靠墙，梯脚离墙3米，梯顶离地多高？",
   "answer": "4米",
   "explanation": "高=√(5²-3²)=4米。",
   "rootCauseHint": "梯子是斜边",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-pythagoras-4",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列哪组是勾股数？",
   "answer": "9、12、15",
   "explanation": "9²+12²=225=15²，是3-4-5的3倍。",
   "rootCauseHint": "验平方和关系",
   "options": [
    "4、5、6",
    "1、2、3",
    "9、12、15",
    "6、7、8"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-pythagoras-5",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "type": "solve",
   "difficulty": 3,
   "stem": "长方形长8宽6，对角线长是多少？对角线与长边夹角的邻边关系如何？",
   "answer": "对角线10",
   "explanation": "对角线是直角三角形斜边，√(64+36)=10。",
   "rootCauseHint": "对角线把长方形分成直角三角形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-pyth-converse-1",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "type": "choice",
   "difficulty": 1,
   "stem": "三边长5、12、13的三角形是（　）",
   "answer": "直角三角形",
   "explanation": "5²+12²=169=13²，是直角三角形。",
   "rootCauseHint": "最长边平方比另两边平方和",
   "options": [
    "直角三角形",
    "无法判断",
    "钝角三角形",
    "锐角三角形"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-pyth-converse-2",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "type": "choice",
   "difficulty": 1,
   "stem": "三边2、3、4的三角形是（　）",
   "answer": "钝角三角形",
   "explanation": "2²+3²=13<16=4²，最长边对角是钝角。",
   "rootCauseHint": "平方和小于最长边平方为钝角",
   "options": [
    "直角三角形",
    "锐角三角形",
    "钝角三角形",
    "等腰三角形"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-pyth-converse-3",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "type": "solve",
   "difficulty": 2,
   "stem": "三边6、8、10围成的三角形中，最大角是多少度？",
   "answer": "90°",
   "explanation": "6²+8²=100=10²，直角三角形最大角90°。",
   "rootCauseHint": "逆定理判定直角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-pyth-converse-4",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "type": "solve",
   "difficulty": 2,
   "stem": "小明向东走80米再向北走60米，此时离出发点多远？",
   "answer": "100米",
   "explanation": "东西与南北垂直，距离=√(80²+60²)=100米。",
   "rootCauseHint": "构造直角三角形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-pyth-converse-5",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "type": "solve",
   "difficulty": 3,
   "stem": "△ABC三边a、b、c满足a²+b²=c²且a=6、b=8，求斜边上的高。",
   "answer": "4.8",
   "explanation": "c=10，面积=6×8/2=24，高=24×2/10=4.8。",
   "rootCauseHint": "面积法求高",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-parallelogram-1",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "type": "choice",
   "difficulty": 1,
   "stem": "平行四边形一个内角70°，它的邻角是（　）",
   "answer": "110°",
   "explanation": "邻角互补，180°-70°=110°。",
   "rootCauseHint": "邻角互补对角相等",
   "options": [
    "110°",
    "111°",
    "109°",
    "-110°"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-parallelogram-2",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "type": "fill",
   "difficulty": 1,
   "stem": "平行四边形对角线交点O，AO=3，则AC=____。",
   "answer": "6",
   "explanation": "对角线互相平分，AC=2AO=6。",
   "rootCauseHint": "交点是中点",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-parallelogram-3",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列条件能判定四边形是平行四边形的是（　）",
   "answer": "一组对边平行且相等",
   "explanation": "一组对边平行且相等可判定；平行加另一组相等可能是等腰梯形。",
   "rootCauseHint": "认准判定条件",
   "options": [
    "一组对边平行另一组对边相等",
    "两组邻边相等",
    "一组对边平行且相等",
    "对角线相等"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-parallelogram-4",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "type": "solve",
   "difficulty": 2,
   "stem": "平行四边形周长36，一边长8，求邻边长。",
   "answer": "10",
   "explanation": "对边相等，两边和=18，邻边=18-8=10。",
   "rootCauseHint": "周长一半是邻边和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-parallelogram-5",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "type": "solve",
   "difficulty": 3,
   "stem": "三角形两边中点连线长5，第三边长是多少？",
   "answer": "10",
   "explanation": "中位线等于第三边一半，第三边=10。",
   "rootCauseHint": "中位线定理",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-special-quad-1",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "type": "choice",
   "difficulty": 1,
   "stem": "矩形特有而一般平行四边形没有的性质是（　）",
   "answer": "对角线相等",
   "explanation": "矩形对角线相等且互相平分。",
   "rootCauseHint": "矩形=平行四边形+直角",
   "options": [
    "对角线相等",
    "对角线互相平分",
    "对角相等",
    "对边平行"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-special-quad-2",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "type": "fill",
   "difficulty": 1,
   "stem": "菱形对角线长6和8，边长是 ____。",
   "answer": "5",
   "explanation": "对角线垂直平分，半长3、4，边长√(9+16)=5。",
   "rootCauseHint": "菱形对角线垂直平分",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-special-quad-3",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "type": "choice",
   "difficulty": 2,
   "stem": "关于矩形、菱形、正方形关系的说法，正确的是（　）",
   "answer": "正方形是特殊的矩形也是特殊的菱形",
   "explanation": "正方形兼具矩形菱形性质。",
   "rootCauseHint": "包含关系别弄反",
   "options": [
    "正方形是特殊的矩形也是特殊的菱形",
    "菱形对角线相等",
    "正方形对角线不垂直",
    "矩形都是正方形"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-special-quad-4",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "type": "solve",
   "difficulty": 2,
   "stem": "矩形长8宽6，对角线长多少？",
   "answer": "10",
   "explanation": "对角线√(64+36)=10。",
   "rootCauseHint": "矩形对角线是斜边",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-special-quad-5",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "type": "solve",
   "difficulty": 3,
   "stem": "菱形边长5，一条对角线6，求另一条对角线和面积。",
   "answer": "另一条8，面积24",
   "explanation": "半对角线3，另一半√(25-9)=4，另一条8；面积=6×8/2=24。",
   "rootCauseHint": "菱形面积=对角线乘积一半",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-function-1",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列关系中，y是x的函数的是（　）",
   "answer": "y=2x+1",
   "explanation": "y=2x+1中每个x对应唯一y；其余一个x可能对应两个y。",
   "rootCauseHint": "唯一对应是关键",
   "options": [
    "y²=x",
    "y=2x+1",
    "x²+y²=1",
    "|y|=x"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-function-2",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "type": "fill",
   "difficulty": 1,
   "stem": "函数 y=1/(x-3) 中自变量x的取值范围是 ____。",
   "answer": "x≠3",
   "explanation": "分母x-3≠0，x≠3。",
   "rootCauseHint": "分母非零",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-function-3",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "type": "choice",
   "difficulty": 2,
   "stem": "函数 y=√(x+2) 中x的取值范围是（　）",
   "answer": "x≥-2",
   "explanation": "被开方数x+2≥0，x≥-2。",
   "rootCauseHint": "被开方数非负",
   "options": [
    "x>-2",
    "x≥-2",
    "x≤-2",
    "任意实数"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-function-4",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "type": "solve",
   "difficulty": 2,
   "stem": "汽车以60km/h行驶，路程s与时间t的关系式是什么？t的范围？",
   "answer": "s=60t，t≥0",
   "explanation": "路程=速度×时间，s=60t，时间非负t≥0。",
   "rootCauseHint": "实际问题加实际限制",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-function-5",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "type": "solve",
   "difficulty": 3,
   "stem": "函数 y=√(x-1)+1/(x-2) 中x的取值范围。",
   "answer": "x≥1且x≠2",
   "explanation": "需x-1≥0且x-2≠0，即x≥1且x≠2。",
   "rootCauseHint": "两个条件同时满足",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-fn-1",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "type": "choice",
   "difficulty": 1,
   "stem": "一次函数 y=-2x+3 中，y随x增大而（　）",
   "answer": "减小",
   "explanation": "k=-2<0，y随x增大而减小。",
   "rootCauseHint": "看k的符号",
   "options": [
    "减小",
    "增大",
    "不变",
    "先增后减"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-linear-fn-2",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "type": "fill",
   "difficulty": 1,
   "stem": "直线 y=3x-2 与y轴交点坐标是 ____。",
   "answer": "(0,-2)",
   "explanation": "x=0时y=-2，交点(0,-2)。",
   "rootCauseHint": "b是y轴交点纵坐标",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-fn-3",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "type": "choice",
   "difficulty": 2,
   "stem": "直线 y=kx+b 经过第一、二、四象限，则（　）",
   "answer": "k<0，b>0",
   "explanation": "下降趋势k<0，与y轴交正半轴b>0。",
   "rootCauseHint": "k看升降b看交点",
   "options": [
    "k>0，b>0",
    "k>0，b<0",
    "k<0，b>0",
    "k<0，b<0"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-linear-fn-4",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "type": "solve",
   "difficulty": 2,
   "stem": "一次函数图象过(0,1)和(2,5)，求解析式。",
   "answer": "y=2x+1",
   "explanation": "b=1，2k+1=5得k=2，解析式y=2x+1。",
   "rootCauseHint": "待定系数法代点",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-fn-5",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "type": "solve",
   "difficulty": 3,
   "stem": "直线 y=2x-4 与x轴交点坐标，并说明x取何值时y>0。",
   "answer": "交点(2,0)，x>2时y>0",
   "explanation": "令y=0得x=2；图象在x轴上方时x>2。",
   "rootCauseHint": "与x轴交点令y=0",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-app-1",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "type": "choice",
   "difficulty": 1,
   "stem": "直线 y=x-2 与x轴交点横坐标是方程 x-2=0 的（　）",
   "answer": "解",
   "explanation": "交点处y=0，即x-2=0的解x=2。",
   "rootCauseHint": "函数方程相通",
   "options": [
    "无关",
    "系数",
    "解",
    "常数项"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-linear-app-2",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "type": "fill",
   "difficulty": 1,
   "stem": "两直线交点是(3,4)，则对应方程组的解是 ____。",
   "answer": "x=3，y=4",
   "explanation": "交点坐标同时满足两直线方程。",
   "rootCauseHint": "交点即方程组解",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-app-3",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "出租车起步价8元（含3km），超过后每km2元，写出x>3时车费y与路程x的关系，乘10km多少钱？",
   "answer": "y=2x+2，22元",
   "explanation": "y=8+2(x-3)=2x+2，x=10时y=22元。",
   "rootCauseHint": "分段计费先减起步里程",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-linear-app-4",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "type": "choice",
   "difficulty": 2,
   "stem": "由图象知y=2x-4，当x<2时y的符号是（　）",
   "answer": "y<0",
   "explanation": "x=2时y=0，k>0，x<2时y<0。",
   "rootCauseHint": "交点分界看增减",
   "options": [
    "y<0",
    "y>0",
    "y=0",
    "无法确定"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-linear-app-5",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "type": "solve",
   "difficulty": 3,
   "stem": "水池有水30吨，每小时放水5吨，写出剩余水量y与时间x的关系，几小时放完？",
   "answer": "y=30-5x，6小时放完",
   "explanation": "y=30-5x，令y=0得x=6。",
   "rootCauseHint": "放完即y=0",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data2-1",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "type": "fill",
   "difficulty": 1,
   "stem": "数据2、4、6、8、10的平均数是 ____。",
   "answer": "6",
   "explanation": "总和30，个数5，平均数6。",
   "rootCauseHint": "总和除以个数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data2-2",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "type": "fill",
   "difficulty": 1,
   "stem": "数据3、1、4、1、5的中位数是 ____。",
   "answer": "3",
   "explanation": "排序1、1、3、4、5，中间数3。",
   "rootCauseHint": "先排序再找中间",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data2-3",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "type": "choice",
   "difficulty": 1,
   "stem": "数据2、2、3、3、4的众数是（　）",
   "answer": "2和3",
   "explanation": "2和3都出现2次，都是众数。",
   "rootCauseHint": "众数可以不止一个",
   "options": [
    "4",
    "只有2",
    "2和3",
    "只有3"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-data2-4",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "type": "solve",
   "difficulty": 2,
   "stem": "某生平时成绩80、期中85、期末90，按2:3:5加权，求总评。",
   "answer": "86.5",
   "explanation": "(80×2+85×3+90×5)/10=865/10=86.5。",
   "rootCauseHint": "加权平均乘权重再除权重和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-data2-5",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "type": "solve",
   "difficulty": 3,
   "stem": "一组数据平均数10，共5个数，前4个是8、9、11、12，第5个是多少？",
   "answer": "10",
   "explanation": "总和=50，第5个=50-(8+9+11+12)=10。",
   "rootCauseHint": "用平均数反推总和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-variance-1",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "type": "choice",
   "difficulty": 1,
   "stem": "两组数据平均数相同，方差较小的一组（　）",
   "answer": "更稳定整齐",
   "explanation": "方差小说明数据离平均数近，更稳定。",
   "rootCauseHint": "方差越小越稳定",
   "options": [
    "更稳定整齐",
    "无法比较",
    "波动更大",
    "平均数更大"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-variance-2",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "type": "fill",
   "difficulty": 1,
   "stem": "数据5、5、5、5的方差是 ____。",
   "answer": "0",
   "explanation": "每个数与平均数5差为0，方差0。",
   "rootCauseHint": "全相等方差为0",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-variance-3",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "type": "solve",
   "difficulty": 2,
   "stem": "数据1、2、3的方差是多少？",
   "answer": "2/3",
   "explanation": "平均数2，方差=[(1-2)²+(2-2)²+(3-2)²]/3=2/3。",
   "rootCauseHint": "先求平均再算差平方平均",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-variance-4",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "type": "choice",
   "difficulty": 2,
   "stem": "甲乙两射手平均环数相同，甲的方差0.5、乙的方差1.2，谁更稳定？",
   "answer": "甲",
   "explanation": "方差小更稳定，甲0.5<1.2，甲更稳定。",
   "rootCauseHint": "比方差大小",
   "options": [
    "甲",
    "乙",
    "无法判断",
    "一样"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-variance-5",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "type": "solve",
   "difficulty": 3,
   "stem": "数据a、a+1、a+2的方差与a有关吗？求方差。",
   "answer": "无关，方差2/3",
   "explanation": "平均数a+1，差为-1、0、1，方差=(1+0+1)/3=2/3，与a无关。",
   "rootCauseHint": "整体平移方差不变",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-eq-1",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "type": "choice",
   "difficulty": 1,
   "stem": "方程 x²=9 的解是（　）",
   "answer": "x=3或x=-3",
   "explanation": "开平方得x=±3。",
   "rootCauseHint": "开平方两个解",
   "options": [
    "x=81",
    "x=-3",
    "x=3或x=-3",
    "x=3"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-quad-eq-2",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "type": "fill",
   "difficulty": 1,
   "stem": "方程 x(x-4)=0 的解是 ____。",
   "answer": "x=0或x=4",
   "explanation": "乘积为0，则x=0或x-4=0。",
   "rootCauseHint": "因式为0分别解",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-eq-3",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "type": "solve",
   "difficulty": 2,
   "stem": "用因式分解法解 x²-7x+12=0。",
   "answer": "x=3或x=4",
   "explanation": "分解(x-3)(x-4)=0，x=3或x=4。",
   "rootCauseHint": "找乘积12和-7的两数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-eq-4",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "type": "solve",
   "difficulty": 2,
   "stem": "用配方法解 x²-6x+5=0。",
   "answer": "x=1或x=5",
   "explanation": "配方(x-3)²=4，x-3=±2，x=1或5。",
   "rootCauseHint": "补一次项系数一半的平方",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-eq-5",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "type": "solve",
   "difficulty": 3,
   "stem": "用公式法解 2x²-3x-1=0。",
   "answer": "x=(3±√17)/4",
   "explanation": "Δ=9+8=17，x=(3±√17)/(2×2)=(3±√17)/4。",
   "rootCauseHint": "分母2a作用于整个分子",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-discriminant-1",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "type": "choice",
   "difficulty": 1,
   "stem": "方程 x²+2x+5=0 的实根情况是（　）",
   "answer": "没有实数根",
   "explanation": "Δ=4-20=-16<0，无实根。",
   "rootCauseHint": "先算判别式",
   "options": [
    "没有实数根",
    "两个相等实根",
    "一个实根",
    "两个不等实根"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-discriminant-2",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "type": "fill",
   "difficulty": 1,
   "stem": "方程 x²-5x+6=0 两根之和是 ____。",
   "answer": "5",
   "explanation": "两根和=-b/a=5。",
   "rootCauseHint": "和=-b/a注意符号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-discriminant-3",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "type": "choice",
   "difficulty": 2,
   "stem": "方程 2x²-4x+1=0 两根之积是（　）",
   "answer": "1/2",
   "explanation": "两根积=c/a=1/2。",
   "rootCauseHint": "积=c/a",
   "options": [
    "2",
    "-1/2",
    "-2",
    "1/2"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-discriminant-4",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "type": "solve",
   "difficulty": 2,
   "stem": "m取何值时方程 x²-4x+m=0 有两个相等实根？",
   "answer": "m=4",
   "explanation": "Δ=16-4m=0，m=4。",
   "rootCauseHint": "等根即Δ=0",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-discriminant-5",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "type": "solve",
   "difficulty": 3,
   "stem": "方程 x²-3x-2=0 两根为x₁、x₂，求 x₁²+x₂²。",
   "answer": "13",
   "explanation": "x₁+x₂=3，x₁x₂=-2，x₁²+x₂²=(x₁+x₂)²-2x₁x₂=9+4=13。",
   "rootCauseHint": "平方和用和积变形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-app-1",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "type": "solve",
   "difficulty": 1,
   "stem": "一个正方形面积49，边长是多少？列方程说明。",
   "answer": "7",
   "explanation": "设边长x，x²=49，x=7（负根舍去，边长为正）。",
   "rootCauseHint": "实际问题舍负根",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-app-2",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "type": "choice",
   "difficulty": 1,
   "stem": "某量原价100，两次平均增长率x后为121，方程是（　）",
   "answer": "100(1+x)²=121",
   "explanation": "每次乘(1+x)，两次乘(1+x)²。",
   "rootCauseHint": "增长率模型用乘方",
   "options": [
    "100(1+x)²=121",
    "100x²=121",
    "100(1+2x)=121",
    "100+2x=121"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-quad-app-3",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "长方形长比宽多3，面积40，求长和宽。",
   "answer": "宽5，长8",
   "explanation": "设宽x，x(x+3)=40，x²+3x-40=0，x=5（负舍），长8。",
   "rootCauseHint": "面积=长×宽",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-app-4",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "参加聚会每两人握手一次，共握手45次，多少人参加？",
   "answer": "10人",
   "explanation": "设n人，n(n-1)/2=45，n²-n-90=0，n=10（负舍）。",
   "rootCauseHint": "握手模型除以2防重复",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-app-5",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "type": "solve",
   "difficulty": 3,
   "stem": "商品进价40元，售价60元时卖100件；每降价1元多卖10件，降价多少元利润为2240元？",
   "answer": "降价4元或8元",
   "explanation": "设降价x元，利润(60-x-40)(100+10x)=2240，化简x²-10x+24=0，x=4或8。",
   "rootCauseHint": "利润=单件利润×销量",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-fn-1",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "type": "choice",
   "difficulty": 1,
   "stem": "抛物线 y=2x²-4x+1 的开口方向是（　）",
   "answer": "向上",
   "explanation": "a=2>0，开口向上。",
   "rootCauseHint": "a正上负下",
   "options": [
    "向上",
    "向下",
    "向右",
    "向左"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-quad-fn-2",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "type": "fill",
   "difficulty": 1,
   "stem": "抛物线 y=(x-3)²-4 的顶点坐标是 ____。",
   "answer": "(3,-4)",
   "explanation": "顶点式直接读顶点(3,-4)。",
   "rootCauseHint": "顶点(h,k)注意符号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-fn-3",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "type": "choice",
   "difficulty": 2,
   "stem": "抛物线 y=-x²+2x+3 的对称轴是（　）",
   "answer": "x=1",
   "explanation": "对称轴x=-b/(2a)=-2/(-2)=1。",
   "rootCauseHint": "对称轴公式",
   "options": [
    "x=1",
    "x=3",
    "x=-1",
    "x=2"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-quad-fn-4",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "type": "solve",
   "difficulty": 2,
   "stem": "求 y=x²-6x+5 的顶点和最小值。",
   "answer": "顶点(3,-4)，最小值-4",
   "explanation": "配方y=(x-3)²-4，顶点(3,-4)，a>0最小值-4。",
   "rootCauseHint": "配方读顶点",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-fn-5",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "type": "solve",
   "difficulty": 3,
   "stem": "抛物线 y=ax²+bx+c 过(0,3)、(1,0)、(-1,4)，求解析式。",
   "answer": "y=x²-2x+3",
   "explanation": "c=3；a+b+3=0，a-b+3=4，解得a=1，b=-2。",
   "rootCauseHint": "三点定三系数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-fn-app-1",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "type": "choice",
   "difficulty": 1,
   "stem": "y=-(x-1)²+4 的最大值是（　）",
   "answer": "4",
   "explanation": "a<0开口向下，顶点(1,4)最大值4。",
   "rootCauseHint": "顶点纵坐标是最值",
   "options": [
    "1",
    "-1",
    "4",
    "0"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-quad-fn-app-2",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "type": "fill",
   "difficulty": 1,
   "stem": "y=x²-4x+7 的最小值是 ____。",
   "answer": "3",
   "explanation": "配方(x-2)²+3，最小值3。",
   "rootCauseHint": "配方找顶点",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-fn-app-3",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "用长20米篱笆围长方形（一面靠墙不用篱笆，靠墙边为长），怎样围面积最大？",
   "answer": "宽5米长10米，最大面积50平方米",
   "explanation": "设宽x，长20-2x，面积x(20-2x)=-2(x-5)²+50，x=5时最大50。",
   "rootCauseHint": "面积建二次函数配方",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-quad-fn-app-4",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "type": "choice",
   "difficulty": 2,
   "stem": "y=(x-3)²+1，当0≤x≤2时最小值在（　）",
   "answer": "x=2处取得",
   "explanation": "顶点x=3不在范围内，函数在0到2递减，x=2最小。",
   "rootCauseHint": "先看顶点在不在范围内",
   "options": [
    "x=3处取得",
    "无法确定",
    "x=0处取得",
    "x=2处取得"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-quad-fn-app-5",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "type": "solve",
   "difficulty": 3,
   "stem": "商品售价每件x元时销量为(100-2x)件，进价20元，售价多少利润最大？",
   "answer": "35元",
   "explanation": "利润(x-20)(100-2x)=-2x²+140x-2000，顶点x=35时最大。",
   "rootCauseHint": "利润建二次函数找顶点",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rotation-1",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "type": "fill",
   "difficulty": 1,
   "stem": "点(2,-3)关于原点对称的点坐标是 ____。",
   "answer": "(-2,3)",
   "explanation": "横纵坐标都变号。",
   "rootCauseHint": "中心对称都变号",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rotation-2",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "type": "choice",
   "difficulty": 1,
   "stem": "旋转后图形的什么不变？",
   "answer": "形状和大小",
   "explanation": "旋转是刚性变换，形状大小不变，位置方向改变。",
   "rootCauseHint": "旋转保全等",
   "options": [
    "位置",
    "方向",
    "形状和大小",
    "坐标"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-rotation-3",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列图形是中心对称图形的是（　）",
   "answer": "平行四边形",
   "explanation": "平行四边形绕中心旋转180°与自身重合。",
   "rootCauseHint": "旋转180°重合",
   "options": [
    "平行四边形",
    "等边三角形",
    "等腰三角形",
    "正五边形"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-rotation-4",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "type": "solve",
   "difficulty": 2,
   "stem": "点A(1,2)绕原点顺时针旋转90°后坐标是什么？",
   "answer": "(2,-1)",
   "explanation": "顺时针90°：(x,y)→(y,-x)，得(2,-1)。",
   "rootCauseHint": "旋转坐标规律",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-rotation-5",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "type": "solve",
   "difficulty": 3,
   "stem": "等边三角形绕中心至少旋转多少度与自身重合？正方形呢？",
   "answer": "等边120°，正方形90°",
   "explanation": "等边3等分360°/3=120°；正方形360°/4=90°。",
   "rootCauseHint": "360°除以边数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-circle1-1",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "type": "choice",
   "difficulty": 1,
   "stem": "关于圆的半径、弦、直径的说法，正确的是（　）",
   "answer": "同圆中半径都相等",
   "explanation": "半径定义决定都相等；直径是过圆心的弦，是半径2倍。",
   "rootCauseHint": "半径直径关系",
   "options": [
    "同圆中半径都相等",
    "直径是半径的一半",
    "弦都是直径",
    "弧都是半圆"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-circle1-2",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "type": "fill",
   "difficulty": 1,
   "stem": "圆的半径5，弦长8，弦心距是 ____。",
   "answer": "3",
   "explanation": "半弦4，弦心距√(25-16)=3。",
   "rootCauseHint": "半径半弦弦心距成直角三角形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-circle1-3",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "type": "choice",
   "difficulty": 2,
   "stem": "垂径定理中，直径垂直于弦，则（　）",
   "answer": "平分弦和弦所对的弧",
   "explanation": "垂直于弦的直径平分弦及两条弧。",
   "rootCauseHint": "垂径定理完整结论",
   "options": [
    "平分弦和弦所对的弧",
    "只平分弦",
    "弦过圆心",
    "只平分弧"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-circle1-4",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "type": "solve",
   "difficulty": 2,
   "stem": "圆O半径10，弦AB=16，求弦心距。",
   "answer": "6",
   "explanation": "半弦8，弦心距√(100-64)=6。",
   "rootCauseHint": "连半径构造直角三角形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-circle1-5",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "type": "solve",
   "difficulty": 3,
   "stem": "石拱桥圆弧跨度16米、拱高4米，求圆弧半径。",
   "answer": "10米",
   "explanation": "设半径R，(R-4)²+8²=R²，解得R=10。",
   "rootCauseHint": "垂径定理列方程",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-circle2-1",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "type": "choice",
   "difficulty": 1,
   "stem": "圆心角80°所对弧的圆周角是（　）",
   "answer": "40°",
   "explanation": "圆周角是同弧圆心角一半，40°。",
   "rootCauseHint": "圆周角定理",
   "options": [
    "39°",
    "41°",
    "40°",
    "-40°"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-circle2-2",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "type": "choice",
   "difficulty": 1,
   "stem": "直径所对的圆周角是（　）",
   "answer": "直角90°",
   "explanation": "直径对的弧是半圆，圆周角90°。",
   "rootCauseHint": "直径对直角",
   "options": [
    "45°",
    "60°",
    "180°",
    "直角90°"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-circle2-3",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "type": "choice",
   "difficulty": 2,
   "stem": "圆内接四边形一个内角100°，它的对角是（　）",
   "answer": "80°",
   "explanation": "圆内接四边形对角互补，180°-100°=80°。",
   "rootCauseHint": "对角互补",
   "options": [
    "80°",
    "260°",
    "100°",
    "90°"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-circle2-4",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "type": "solve",
   "difficulty": 2,
   "stem": "AB是直径，C在圆上，∠A=30°，求∠B。",
   "answer": "60°",
   "explanation": "∠C=90°（直径对直角），∠B=180°-90°-30°=60°。",
   "rootCauseHint": "先得直角再内角和",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-circle2-5",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "type": "solve",
   "difficulty": 3,
   "stem": "圆O中弦AB所对圆心角120°，半径6，求弦AB长。",
   "answer": "6√3",
   "explanation": "作弦心距，半弦=6·sin60°=3√3，弦长6√3。",
   "rootCauseHint": "垂径加三角函数或特殊角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-tangent-1",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "type": "choice",
   "difficulty": 1,
   "stem": "切线与圆的公共点个数是（　）",
   "answer": "1个",
   "explanation": "切线只与圆相切于一点。",
   "rootCauseHint": "相切一个公共点",
   "options": [
    "0个",
    "无数个",
    "2个",
    "1个"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-tangent-2",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "type": "choice",
   "difficulty": 1,
   "stem": "圆的半径与过切点的切线关系是（　）",
   "answer": "互相垂直",
   "explanation": "切线性质：半径垂直于切线。",
   "rootCauseHint": "连半径得垂直",
   "options": [
    "平行",
    "相交成45°",
    "重合",
    "互相垂直"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-tangent-3",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "type": "solve",
   "difficulty": 2,
   "stem": "PA、PB切圆O于A、B，∠P=50°，求∠AOB。",
   "answer": "130°",
   "explanation": "OA⊥PA、OB⊥PB，四边形内角和360°，∠AOB=360°-90°-90°-50°=130°。",
   "rootCauseHint": "两半径垂直切线",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-tangent-4",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "type": "solve",
   "difficulty": 2,
   "stem": "圆O半径3，点P到圆心距离5，过P作切线，切线长是多少？",
   "answer": "4",
   "explanation": "半径垂直切线，勾股√(25-9)=4。",
   "rootCauseHint": "连半径构造直角三角形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-tangent-5",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "type": "solve",
   "difficulty": 3,
   "stem": "PA切圆O于A，PO交圆于B，PA=8，半径6，求PO长。",
   "answer": "10",
   "explanation": "OA⊥PA，PO=√(8²+6²)=10。",
   "rootCauseHint": "切线问题连半径",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-probability-1",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "type": "fill",
   "difficulty": 1,
   "stem": "掷一枚均匀硬币，正面朝上的概率是 ____。",
   "answer": "1/2",
   "explanation": "两种等可能结果，一种有利，概率1/2。",
   "rootCauseHint": "古典概型公式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-probability-2",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列事件中是必然事件的是（　）",
   "answer": "太阳从东方升起",
   "explanation": "太阳东升必然发生，其余随机。",
   "rootCauseHint": "必然事件概率1",
   "options": [
    "太阳从东方升起",
    "明天会下雨",
    "掷骰子得6点",
    "买彩票中奖"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-probability-3",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "type": "solve",
   "difficulty": 2,
   "stem": "袋中有3红2白共5球，随机摸一球是红球的概率。",
   "answer": "3/5",
   "explanation": "有利3个，总数5个，概率3/5。",
   "rootCauseHint": "数清有利和总数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-probability-4",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "type": "solve",
   "difficulty": 2,
   "stem": "掷两枚硬币，求一正一反的概率。",
   "answer": "1/2",
   "explanation": "共4种等可能：一正一反有正反、反正2种，概率2/4=1/2。",
   "rootCauseHint": "列表或树状图数结果",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-probability-5",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "type": "solve",
   "difficulty": 3,
   "stem": "从1到10十个整数中随机取一个，是质数的概率。",
   "answer": "2/5",
   "explanation": "质数2、3、5、7共4个，概率4/10=2/5。",
   "rootCauseHint": "先列出质数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-fn-1",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "type": "choice",
   "difficulty": 1,
   "stem": "反比例函数 y=6/x 的图象在（　）",
   "answer": "第一、三象限",
   "explanation": "k=6>0，图象在一、三象限。",
   "rootCauseHint": "k正一三k负二四",
   "options": [
    "第二、四象限",
    "第一、三象限",
    "第三、四象限",
    "第一、二象限"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-inverse-fn-2",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "type": "fill",
   "difficulty": 1,
   "stem": "点(2,3)在反比例函数图象上，则k=____。",
   "answer": "6",
   "explanation": "k=xy=2×3=6。",
   "rootCauseHint": "k等于横纵坐标积",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-fn-3",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "type": "choice",
   "difficulty": 2,
   "stem": "y=-4/x 中，当x>0时y随x增大而（　）",
   "answer": "增大",
   "explanation": "k<0，在每个象限内y随x增大而增大。",
   "rootCauseHint": "分象限说增减",
   "options": [
    "增大",
    "不变",
    "减小",
    "先减后增"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-inverse-fn-4",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "type": "solve",
   "difficulty": 2,
   "stem": "反比例函数图象过(-2,4)，求解析式，并判断点(4,-2)是否在图象上。",
   "answer": "y=-8/x，点在图象上",
   "explanation": "k=(-2)×4=-8，解析式y=-8/x；4×(-2)=-8，点在图象上。",
   "rootCauseHint": "用k=xy判断",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-fn-5",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "type": "solve",
   "difficulty": 3,
   "stem": "直线y=x+1与双曲线y=2/x交点坐标。",
   "answer": "(1,2)和(-2,-1)",
   "explanation": "联立x+1=2/x，x²+x-2=0，x=1或-2，对应y=2或-1。",
   "rootCauseHint": "联立方程求交点",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-app-1",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "type": "solve",
   "difficulty": 1,
   "stem": "汽车行驶120km，速度v与时间t的关系式，60km/h时用几小时？",
   "answer": "v=120/t，2小时",
   "explanation": "路程一定，vt=120，v=120/t；v=60时t=2。",
   "rootCauseHint": "乘积为常数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-app-2",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列关系成反比例的是（　）",
   "answer": "面积一定时长与宽",
   "explanation": "长×宽=面积常数；其余成正比例或平方关系。",
   "rootCauseHint": "看乘积是否常数",
   "options": [
    "速度一定时路程与时间",
    "正方形边长与面积",
    "单价一定时总价与数量",
    "面积一定时长与宽"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-inverse-app-3",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "type": "fill",
   "difficulty": 2,
   "stem": "反比例函数y=k/x图象上一点与两坐标轴围成矩形面积8，|k|=____。",
   "answer": "8",
   "explanation": "矩形面积=|x·y|=|k|=8。",
   "rootCauseHint": "k的几何意义",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-app-4",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "type": "solve",
   "difficulty": 2,
   "stem": "电压220V，电流I与电阻R关系式，电阻44Ω时电流多少？",
   "answer": "I=220/R，5A",
   "explanation": "IR=220，I=220/R；R=44时I=5A。",
   "rootCauseHint": "欧姆定律乘积常数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-inverse-app-5",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "type": "solve",
   "difficulty": 3,
   "stem": "双曲线y=8/x上一点P作x轴垂线，垂足A，三角形POA面积。",
   "answer": "4",
   "explanation": "矩形面积|k|=8，三角形是矩形一半，面积4。",
   "rootCauseHint": "三角形面积=|k|/2",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-similar-1",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列条件能判定两三角形相似的是（　）",
   "answer": "两个角对应相等",
   "explanation": "AA判定相似，边长短不影响形状。",
   "rootCauseHint": "AA最常用",
   "options": [
    "一组边成比例",
    "一个角相等",
    "两个角对应相等",
    "两个角对应相等但边任意长短就不行"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-similar-2",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "type": "fill",
   "difficulty": 1,
   "stem": "DE∥BC，D、E在AB、AC上，则△ADE与△ABC的关系是 ____。",
   "answer": "相似",
   "explanation": "平行线得对应角相等，AA判定相似。",
   "rootCauseHint": "平行出相似",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-similar-3",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "type": "choice",
   "difficulty": 2,
   "stem": "两三角形三边比分别是2:3:4和4:6:8，它们（　）",
   "answer": "相似",
   "explanation": "三边对应成比例（比1:2），SSS判定相似。",
   "rootCauseHint": "三边比相同",
   "options": [
    "不相似",
    "全等",
    "无法判断",
    "相似"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-similar-4",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "type": "solve",
   "difficulty": 2,
   "stem": "△ABC中DE∥BC，AD=2，DB=4，DE=3，求BC。",
   "answer": "9",
   "explanation": "相似比AD/AB=2/6=1/3，BC=3×3=9。",
   "rootCauseHint": "相似比对应边比",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-similar-5",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "type": "solve",
   "difficulty": 3,
   "stem": "直角三角形斜边高线把三角形分成两个小三角形，它们与原三角形关系？",
   "answer": "都与原三角形相似",
   "explanation": "小三角形与原三角形有公共锐角且都是直角，AA判定相似。",
   "rootCauseHint": "直角加公共角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-similar-prop-1",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "type": "choice",
   "difficulty": 1,
   "stem": "两相似三角形相似比2:3，面积比是（　）",
   "answer": "4:9",
   "explanation": "面积比等于相似比平方，4:9。",
   "rootCauseHint": "面积比平方",
   "options": [
    "8:27",
    "4:9",
    "2:3",
    "3:2"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-similar-prop-2",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "type": "fill",
   "difficulty": 1,
   "stem": "相似比1:2，周长比是 ____（填比值）。",
   "answer": "0.5",
   "explanation": "周长比等于相似比1:2，比值0.5。",
   "rootCauseHint": "周长比等于相似比",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-similar-prop-3",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "type": "solve",
   "difficulty": 2,
   "stem": "同一时刻1米标杆影长0.8米，旗杆影长12米，旗杆高多少？",
   "answer": "15米",
   "explanation": "高与影长成比例：h/12=1/0.8，h=15米。",
   "rootCauseHint": "影子法成比例",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-similar-prop-4",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "type": "choice",
   "difficulty": 2,
   "stem": "相似比3:1，面积比是（　）",
   "answer": "9:1",
   "explanation": "面积比=相似比平方=9:1。",
   "rootCauseHint": "面积平方体积立方",
   "options": [
    "3:1",
    "6:1",
    "9:1",
    "27:1"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-similar-prop-5",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "type": "solve",
   "difficulty": 3,
   "stem": "两相似三角形面积比1:4，小三角形周长10，大三角形周长多少？",
   "answer": "20",
   "explanation": "相似比=√(1/4)=1:2，周长比1:2，大周长20。",
   "rootCauseHint": "面积比开方得相似比",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-trig-1",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "type": "choice",
   "difficulty": 1,
   "stem": "直角三角形中∠A的对边3、斜边5，则sinA=（　）",
   "answer": "3/5",
   "explanation": "sinA=对边/斜边=3/5。",
   "rootCauseHint": "正弦对边比斜边",
   "options": [
    "3/5",
    "5/3",
    "4/5",
    "3/4"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-trig-2",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "type": "fill",
   "difficulty": 1,
   "stem": "sin30° = ____。",
   "answer": "1/2",
   "explanation": "特殊角sin30°=1/2。",
   "rootCauseHint": "熟记特殊角",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-trig-3",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列正确的是（　）",
   "answer": "tan45°=1",
   "explanation": "tan45°=1；sin45°=√2/2，cos60°=1/2，tan30°=√3/3。",
   "rootCauseHint": "特殊角表",
   "options": [
    "tan45°=1",
    "sin45°=1",
    "cos60°=√3/2",
    "tan30°=√3"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-trig-4",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "type": "solve",
   "difficulty": 2,
   "stem": "直角三角形∠C=90°，∠A=30°，斜边10，求∠A对边。",
   "answer": "5",
   "explanation": "对边=斜边·sin30°=10×1/2=5。",
   "rootCauseHint": "用正弦列式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-trig-5",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "type": "solve",
   "difficulty": 3,
   "stem": "已知sinA=3/5（A锐角），求cosA和tanA。",
   "answer": "cosA=4/5，tanA=3/4",
   "explanation": "设对边3斜边5，邻边4，cosA=4/5，tanA=3/4。",
   "rootCauseHint": "设边长用勾股",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-trig-special-1",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "type": "choice",
   "difficulty": 1,
   "stem": "cos30° 的值是（　）",
   "answer": "√3/2",
   "explanation": "cos30°=√3/2，与sin60°相等。",
   "rootCauseHint": "特殊角表",
   "options": [
    "√3/2",
    "√3",
    "1/2",
    "√2/2"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-trig-special-2",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "type": "fill",
   "difficulty": 1,
   "stem": "sin²25°+cos²25° = ____。",
   "answer": "1",
   "explanation": "同角平方和为1。",
   "rootCauseHint": "sin²+cos²=1",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-trig-special-3",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "type": "choice",
   "difficulty": 2,
   "stem": "sin50° 与 cos40° 的关系是（　）",
   "answer": "相等",
   "explanation": "50°与40°互余，sin50°=cos40°。",
   "rootCauseHint": "互余正余弦互换",
   "options": [
    "cos40°较大",
    "相等",
    "无法比较",
    "sin50°较大"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-trig-special-4",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "type": "solve",
   "difficulty": 2,
   "stem": "计算 sin60°·cos30°+cos60°·sin30°。",
   "answer": "1",
   "explanation": "=(√3/2)(√3/2)+(1/2)(1/2)=3/4+1/4=1。",
   "rootCauseHint": "代特殊角值计算",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-trig-special-5",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "type": "solve",
   "difficulty": 3,
   "stem": "比较 sin20°、sin50°、sin80° 大小。",
   "answer": "sin20°<sin50°<sin80°",
   "explanation": "锐角范围内正弦随角增大而增大。",
   "rootCauseHint": "正弦增函数",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-solve-rt-1",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "type": "choice",
   "difficulty": 1,
   "stem": "仰角是指视线与什么的夹角？",
   "answer": "水平线（视线在水平线上方）",
   "explanation": "仰角是向上看时视线与水平线夹角。",
   "rootCauseHint": "仰角俯角都对水平线",
   "options": [
    "水平线（视线在水平线上方）",
    "物体本身",
    "地面任意线",
    "铅垂线"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-solve-rt-2",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "type": "solve",
   "difficulty": 1,
   "stem": "直角三角形∠C=90°，∠A=45°，邻边AC=6，求对边BC。",
   "answer": "6",
   "explanation": "tan45°=BC/AC=1，BC=6。",
   "rootCauseHint": "正切列式",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-solve-rt-3",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "type": "solve",
   "difficulty": 2,
   "stem": "塔高问题：距塔底30米处测得塔顶仰角45°，求塔高（不计身高）。",
   "answer": "30米",
   "explanation": "tan45°=塔高/30，塔高30米。",
   "rootCauseHint": "仰角构造直角三角形",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-solve-rt-4",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "type": "choice",
   "difficulty": 2,
   "stem": "坡度（坡比）是指（　）",
   "answer": "铅直高度与水平距离之比",
   "explanation": "坡度i=高/水平距离=tan坡角。",
   "rootCauseHint": "坡度是正切",
   "options": [
    "坡角本身",
    "铅直高度与水平距离之比",
    "水平距离与铅直高度之比",
    "坡面长与水平距离之比"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-solve-rt-5",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "type": "solve",
   "difficulty": 3,
   "stem": "轮船向东航行，灯塔在北偏东60°方向，航行10海里后灯塔在北偏东30°，求船与灯塔最近距离思路与结果（设灯塔到航线垂距h）。",
   "answer": "h=5√3海里",
   "explanation": "两次方位角转化为与航线夹角30°、60°，由tan关系列方程得h=5√3海里。",
   "rootCauseHint": "方向角转内角列方程",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-projection-1",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "type": "choice",
   "difficulty": 1,
   "stem": "太阳光下物体的影子属于（　）",
   "answer": "平行投影",
   "explanation": "太阳光可看作平行光，影子是平行投影。",
   "rootCauseHint": "光源远近区分",
   "options": [
    "中心投影",
    "折射",
    "没有投影",
    "平行投影"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-projection-2",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "type": "choice",
   "difficulty": 1,
   "stem": "路灯下影子属于（　）",
   "answer": "中心投影",
   "explanation": "路灯是点光源，中心投影。",
   "rootCauseHint": "点光源中心投影",
   "options": [
    "没有影子",
    "平行投影",
    "中心投影",
    "平行光"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-projection-3",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "type": "solve",
   "difficulty": 2,
   "stem": "同一时刻，身高1.6米同学影长2米，树影长10米，树高多少？",
   "answer": "8米",
   "explanation": "高影比1.6/2=0.8，树高=10×0.8=8米。",
   "rootCauseHint": "平行投影成比例",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-projection-4",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "type": "choice",
   "difficulty": 2,
   "stem": "人离路灯越远，影子怎样？",
   "answer": "越长",
   "explanation": "中心投影下离光源越远影子越长。",
   "rootCauseHint": "画光线看影长",
   "options": [
    "不变",
    "越长",
    "消失",
    "越短"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-projection-5",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "type": "solve",
   "difficulty": 3,
   "stem": "正方形纸板在平行光下投影可能是什么形状？举两例。",
   "answer": "正方形或长方形（也可能线段）",
   "explanation": "光线垂直纸面投影正方形，倾斜时长方形，平行纸面时成线段。",
   "rootCauseHint": "看光线与纸面角度",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-views-1",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "type": "choice",
   "difficulty": 1,
   "stem": "从上面看几何体得到的视图叫（　）",
   "answer": "俯视图",
   "explanation": "上面看是俯视图，正面主视图，左面左视图。",
   "rootCauseHint": "方向对应名称",
   "options": [
    "左视图",
    "俯视图",
    "主视图",
    "仰视图"
   ],
   "answerIndex": 1
  },
  {
   "id": "q-views-2",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "type": "fill",
   "difficulty": 1,
   "stem": "圆柱的主视图是 ____ 形。",
   "answer": "长方",
   "explanation": "圆柱正面看是长方形（宽为直径、高为柱高）。",
   "rootCauseHint": "想象投影轮廓",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-views-3",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "type": "choice",
   "difficulty": 2,
   "stem": "三视图的对应规律是（　）",
   "answer": "主俯长对正、主左高平齐、左俯宽相等",
   "explanation": "长对正高平齐宽相等是画图口诀。",
   "rootCauseHint": "记三对关系",
   "options": [
    "三视图大小都相等",
    "主左长对正",
    "俯左高平齐",
    "主俯长对正、主左高平齐、左俯宽相等"
   ],
   "answerIndex": 3
  },
  {
   "id": "q-views-4",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "type": "solve",
   "difficulty": 2,
   "stem": "一个几何体三视图都是圆，它是什么几何体？",
   "answer": "球",
   "explanation": "球从任何方向看都是圆。",
   "rootCauseHint": "三视图定形状",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-views-5",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "type": "solve",
   "difficulty": 3,
   "stem": "圆锥底面半径3、高4，主视图是什么形状？面积多少？",
   "answer": "等腰三角形，面积12",
   "explanation": "主视图是底6高4的等腰三角形，面积6×4/2=12。",
   "rootCauseHint": "主视图底是直径",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-homothetic-1",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "type": "choice",
   "difficulty": 1,
   "stem": "位似图形与相似图形关系是（　）",
   "answer": "位似是特殊的相似",
   "explanation": "位似多了对应点连线过同一点的条件。",
   "rootCauseHint": "位似条件更强",
   "options": [
    "完全相同",
    "相似是特殊的位似",
    "位似是特殊的相似",
    "没有关系"
   ],
   "answerIndex": 2
  },
  {
   "id": "q-homothetic-2",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "type": "fill",
   "difficulty": 1,
   "stem": "以原点为位似中心、位似比2，点(1,3)的对应点（同侧）是 ____。",
   "answer": "(2,6)",
   "explanation": "坐标乘位似比2得(2,6)。",
   "rootCauseHint": "坐标乘位似比",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-homothetic-3",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "type": "choice",
   "difficulty": 2,
   "stem": "位似图形对应边关系是（　）",
   "answer": "平行或共线",
   "explanation": "位似对应边平行或在同一直线上。",
   "rootCauseHint": "位似性质",
   "options": [
    "平行或共线",
    "垂直",
    "相等",
    "相交成任意角"
   ],
   "answerIndex": 0
  },
  {
   "id": "q-homothetic-4",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "type": "solve",
   "difficulty": 2,
   "stem": "△ABC与△DEF位似比1:3，△ABC面积2，求△DEF面积。",
   "answer": "18",
   "explanation": "面积比1:9，△DEF面积18。",
   "rootCauseHint": "面积比是位似比平方",
   "options": null,
   "answerIndex": null
  },
  {
   "id": "q-homothetic-5",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "type": "solve",
   "difficulty": 3,
   "stem": "以原点为中心、位似比-2（异侧），点(-1,2)对应点坐标。",
   "answer": "(2,-4)",
   "explanation": "坐标乘-2得(2,-4)。",
   "rootCauseHint": "异侧乘负位似比",
   "options": null,
   "answerIndex": null
  }
 ],
 "probes": [
  {
   "id": "pr-rational-class-1",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "stem": "0属于哪一类？",
   "options": [
    "正数",
    "整数，但既不是正数也不是负数",
    "负数",
    "不是有理数"
   ],
   "answer": "整数，但既不是正数也不是负数",
   "answerIndex": 1,
   "diagnoses": "选正/负数：把0当成了带符号的数；选不是有理数：忘了整数都是有理数。",
   "distractorDiagnoses": [
    "选正/负数：把0当成了带符号的数；选不是有理数：忘了整数都是有理数。",
    null,
    "选正/负数：把0当成了带符号的数；选不是有理数：忘了整数都是有理数。",
    "选正/负数：把0当成了带符号的数；选不是有理数：忘了整数都是有理数。"
   ]
  },
  {
   "id": "pr-rational-class-2",
   "kpId": "mj-rational-class",
   "knowledgePointId": "mj-rational-class",
   "stem": "0.333…（3无限循环）是有理数吗？",
   "options": [
    "无法判断",
    "不是，小数都不是有理数",
    "是，它等于1/3",
    "不是，只有整数和分数才是"
   ],
   "answer": "是，它等于1/3",
   "answerIndex": 2,
   "diagnoses": "错因：忘了无限循环小数能化成分数；有理数定义是能写成分数形式的数。",
   "distractorDiagnoses": [
    "错因：忘了无限循环小数能化成分数；有理数定义是能写成分数形式的数。",
    "错因：忘了无限循环小数能化成分数；有理数定义是能写成分数形式的数。",
    null,
    "错因：忘了无限循环小数能化成分数；有理数定义是能写成分数形式的数。"
   ]
  },
  {
   "id": "pr-number-line-1",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "stem": "互为相反数的两个数有什么特点？",
   "options": [
    "到原点距离相等，方向相反",
    "大小相等方向也相同",
    "和等于1",
    "一个是另一个的倒数"
   ],
   "answer": "到原点距离相等，方向相反",
   "answerIndex": 0,
   "diagnoses": "错因：与倒数混淆（乘积为1），或忘了方向相反。",
   "distractorDiagnoses": [
    null,
    "错因：与倒数混淆（乘积为1），或忘了方向相反。",
    "错因：与倒数混淆（乘积为1），或忘了方向相反。",
    "错因：与倒数混淆（乘积为1），或忘了方向相反。"
   ]
  },
  {
   "id": "pr-number-line-2",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "stem": "数轴上-5在-2的左边，说明什么？",
   "options": [
    "-5<-2",
    "两数相等",
    "-5>-2",
    "|-5|<|-2|"
   ],
   "answer": "-5<-2",
   "answerIndex": 0,
   "diagnoses": "错因：用绝对值大小直接比负数大小；数轴上越靠左越小。",
   "distractorDiagnoses": [
    null,
    "错因：用绝对值大小直接比负数大小；数轴上越靠左越小。",
    "错因：用绝对值大小直接比负数大小；数轴上越靠左越小。",
    "错因：用绝对值大小直接比负数大小；数轴上越靠左越小。"
   ]
  },
  {
   "id": "pr-absolute-1",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "stem": "|a|能不能是负数？",
   "options": [
    "看情况",
    "能，a是负数时|a|也是负数",
    "不能，绝对值表示距离，非负",
    "能，|0|是负数"
   ],
   "answer": "不能，绝对值表示距离，非负",
   "answerIndex": 2,
   "diagnoses": "错因：把绝对值当成原数本身；距离永远非负。",
   "distractorDiagnoses": [
    "错因：把绝对值当成原数本身；距离永远非负。",
    "错因：把绝对值当成原数本身；距离永远非负。",
    null,
    "错因：把绝对值当成原数本身；距离永远非负。"
   ]
  },
  {
   "id": "pr-absolute-2",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "stem": "比较 -7 和 -3 的大小，正确的是？",
   "options": [
    "-7<-3，因为|-7|>|-3|",
    "-7>-3，因为7>3",
    "无法比较",
    "-7=-3"
   ],
   "answer": "-7<-3，因为|-7|>|-3|",
   "answerIndex": 0,
   "diagnoses": "错因：直接比绝对值定大小，忘了负数绝对值越大越小。",
   "distractorDiagnoses": [
    null,
    "错因：直接比绝对值定大小，忘了负数绝对值越大越小。",
    "错因：直接比绝对值定大小，忘了负数绝对值越大越小。",
    "错因：直接比绝对值定大小，忘了负数绝对值越大越小。"
   ]
  },
  {
   "id": "pr-rational-addsub-1",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "stem": "-5+3 应该先做什么？",
   "options": [
    "取正号，算5-3",
    "同号，算5+3取负号",
    "直接得-8",
    "异号，取负号，算5-3"
   ],
   "answer": "异号，取负号，算5-3",
   "answerIndex": 3,
   "diagnoses": "错因：符号判断错或绝对值相加；异号相加绝对值相减。",
   "distractorDiagnoses": [
    "错因：符号判断错或绝对值相加；异号相加绝对值相减。",
    "错因：符号判断错或绝对值相加；异号相加绝对值相减。",
    "错因：符号判断错或绝对值相加；异号相加绝对值相减。",
    null
   ]
  },
  {
   "id": "pr-rational-addsub-2",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "stem": "a-(-b) 等于什么？",
   "options": [
    "a-b",
    "a+b",
    "-a-b",
    "b-a"
   ],
   "answer": "a+b",
   "answerIndex": 1,
   "diagnoses": "错因：减去一个数等于加上它的相反数，-b的相反数是b。",
   "distractorDiagnoses": [
    "错因：减去一个数等于加上它的相反数，-b的相反数是b。",
    null,
    "错因：减去一个数等于加上它的相反数，-b的相反数是b。",
    "错因：减去一个数等于加上它的相反数，-b的相反数是b。"
   ]
  },
  {
   "id": "pr-rational-muldiv-1",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "stem": "(-2)³ 和 -2³ 一样吗？",
   "options": [
    "不一样，分别是-8和8",
    "一样，都是-8",
    "不一样，分别是8和-8",
    "都等于-6"
   ],
   "answer": "一样，都是-8",
   "answerIndex": 1,
   "diagnoses": "错因：奇次幂时负号保留，两者相同；偶次幂才不同。乘方不是底数乘指数。",
   "distractorDiagnoses": [
    "错因：奇次幂时负号保留，两者相同；偶次幂才不同。乘方不是底数乘指数。",
    null,
    "错因：奇次幂时负号保留，两者相同；偶次幂才不同。乘方不是底数乘指数。",
    "错因：奇次幂时负号保留，两者相同；偶次幂才不同。乘方不是底数乘指数。"
   ]
  },
  {
   "id": "pr-rational-muldiv-2",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "stem": "计算 -6÷2×3，正确顺序是？",
   "options": [
    "结果是9",
    "先算-6×3=-18，再除以2",
    "从左往右：-3×3=-9",
    "先算2×3=6，再-6÷6=-1"
   ],
   "answer": "从左往右：-3×3=-9",
   "answerIndex": 2,
   "diagnoses": "错因：乘除同级不能先乘后除，必须从左往右。",
   "distractorDiagnoses": [
    "错因：乘除同级不能先乘后除，必须从左往右。",
    "错因：乘除同级不能先乘后除，必须从左往右。",
    null,
    "错因：乘除同级不能先乘后除，必须从左往右。"
   ]
  },
  {
   "id": "pr-scientific-1",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "stem": "科学记数法中 a 的范围是？",
   "options": [
    "0<a<1",
    "a是任意数",
    "a必须是整数",
    "1≤|a|<10"
   ],
   "answer": "1≤|a|<10",
   "answerIndex": 3,
   "diagnoses": "错因：a写成56或0.56都不规范，要把小数点移到第一位非零数字后。",
   "distractorDiagnoses": [
    "错因：a写成56或0.56都不规范，要把小数点移到第一位非零数字后。",
    "错因：a写成56或0.56都不规范，要把小数点移到第一位非零数字后。",
    "错因：a写成56或0.56都不规范，要把小数点移到第一位非零数字后。",
    null
   ]
  },
  {
   "id": "pr-scientific-2",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "stem": "0.0007 写成科学记数法指数是几？",
   "options": [
    "-4",
    "-3",
    "3",
    "4"
   ],
   "answer": "-4",
   "answerIndex": 0,
   "diagnoses": "错因：数小数点移动位数出错；0.0007=7×10⁻⁴。",
   "distractorDiagnoses": [
    null,
    "错因：数小数点移动位数出错；0.0007=7×10⁻⁴。",
    "错因：数小数点移动位数出错；0.0007=7×10⁻⁴。",
    "错因：数小数点移动位数出错；0.0007=7×10⁻⁴。"
   ]
  },
  {
   "id": "pr-polynomial-1",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "stem": "单项式 -x 的系数和次数是？",
   "options": [
    "系数-1，次数1",
    "系数-1，次数0",
    "系数0，次数1",
    "没有系数"
   ],
   "answer": "系数-1，次数1",
   "answerIndex": 0,
   "diagnoses": "错因：省略的1要补上，-x=-1·x¹。",
   "distractorDiagnoses": [
    null,
    "错因：省略的1要补上，-x=-1·x¹。",
    "错因：省略的1要补上，-x=-1·x¹。",
    "错因：省略的1要补上，-x=-1·x¹。"
   ]
  },
  {
   "id": "pr-polynomial-2",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "stem": "2x²y 与 2xy² 是同类项吗？",
   "options": [
    "是，字母都一样",
    "是，系数一样",
    "是，次数一样",
    "不是，x、y的指数对调了"
   ],
   "answer": "不是，x、y的指数对调了",
   "answerIndex": 3,
   "diagnoses": "错因：只看字母种类，没看每个字母的指数。",
   "distractorDiagnoses": [
    "错因：只看字母种类，没看每个字母的指数。",
    "错因：只看字母种类，没看每个字母的指数。",
    "错因：只看字母种类，没看每个字母的指数。",
    null
   ]
  },
  {
   "id": "pr-poly-addsub-1",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "stem": "去括号 -(a+b-c) 结果是？",
   "options": [
    "-a-b-c",
    "-a-b+c",
    "a-b+c",
    "-a+b-c"
   ],
   "answer": "-a-b+c",
   "answerIndex": 1,
   "diagnoses": "错因：只变了第一项的符号；负号要让每一项都变号。",
   "distractorDiagnoses": [
    "错因：只变了第一项的符号；负号要让每一项都变号。",
    null,
    "错因：只变了第一项的符号；负号要让每一项都变号。",
    "错因：只变了第一项的符号；负号要让每一项都变号。"
   ]
  },
  {
   "id": "pr-poly-addsub-2",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "stem": "3x²+2x 能合并吗？",
   "options": [
    "能，得5x³",
    "能，得5x²",
    "能，得5x",
    "不能，不是同类项"
   ],
   "answer": "不能，不是同类项",
   "answerIndex": 3,
   "diagnoses": "错因：指数不同不是同类项，不能合并，更不能指数相加。",
   "distractorDiagnoses": [
    "错因：指数不同不是同类项，不能合并，更不能指数相加。",
    "错因：指数不同不是同类项，不能合并，更不能指数相加。",
    "错因：指数不同不是同类项，不能合并，更不能指数相加。",
    null
   ]
  },
  {
   "id": "pr-linear-eq-1",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "stem": "解方程 2x=6，两边应该怎么做？",
   "options": [
    "移项得x=6-2",
    "两边同除以2，得x=3",
    "x=12",
    "两边同减2，得x=4"
   ],
   "answer": "两边同除以2，得x=3",
   "answerIndex": 1,
   "diagnoses": "错因：系数化1用除法，不是减法；2x表示2乘x。",
   "distractorDiagnoses": [
    "错因：系数化1用除法，不是减法；2x表示2乘x。",
    null,
    "错因：系数化1用除法，不是减法；2x表示2乘x。",
    "错因：系数化1用除法，不是减法；2x表示2乘x。"
   ]
  },
  {
   "id": "pr-linear-eq-2",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "stem": "方程 x/2+x/3=5 去分母，两边同乘几？",
   "options": [
    "2",
    "3",
    "6",
    "5"
   ],
   "answer": "6",
   "answerIndex": 2,
   "diagnoses": "错因：同乘分母2和3的最小公倍数6，每一项都要乘。",
   "distractorDiagnoses": [
    "错因：同乘分母2和3的最小公倍数6，每一项都要乘。",
    "错因：同乘分母2和3的最小公倍数6，每一项都要乘。",
    null,
    "错因：同乘分母2和3的最小公倍数6，每一项都要乘。"
   ]
  },
  {
   "id": "pr-segment-angle-1",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "stem": "互余和互补的区别是？",
   "options": [
    "互余指两角相等",
    "互余和180°，互补和90°",
    "互余和90°，互补和180°",
    "都是和180°"
   ],
   "answer": "互余和90°，互补和180°",
   "answerIndex": 2,
   "diagnoses": "错因：余对应直角90°、补对应平角180°，记反了。",
   "distractorDiagnoses": [
    "错因：余对应直角90°、补对应平角180°，记反了。",
    "错因：余对应直角90°、补对应平角180°，记反了。",
    null,
    "错因：余对应直角90°、补对应平角180°，记反了。"
   ]
  },
  {
   "id": "pr-segment-angle-2",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "stem": "C是线段AB的中点，AB=8，则AC=?",
   "options": [
    "2",
    "8",
    "16",
    "4"
   ],
   "answer": "4",
   "answerIndex": 3,
   "diagnoses": "错因：中点分一半，AC=AB/2。",
   "distractorDiagnoses": [
    "错因：中点分一半，AC=AB/2。",
    "错因：中点分一半，AC=AB/2。",
    "错因：中点分一半，AC=AB/2。",
    null
   ]
  },
  {
   "id": "pr-intersect-1",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "stem": "对顶角和邻补角的区别？",
   "options": [
    "对顶角互补，邻补角相等",
    "两者都相等",
    "对顶角相等，邻补角互补",
    "两者都互补"
   ],
   "answer": "对顶角相等，邻补角互补",
   "answerIndex": 2,
   "diagnoses": "错因：位置记混；对顶角面对面相等，邻补角挨着成平角。",
   "distractorDiagnoses": [
    "错因：位置记混；对顶角面对面相等，邻补角挨着成平角。",
    "错因：位置记混；对顶角面对面相等，邻补角挨着成平角。",
    null,
    "错因：位置记混；对顶角面对面相等，邻补角挨着成平角。"
   ]
  },
  {
   "id": "pr-intersect-2",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "stem": "为什么垂线段最短？",
   "options": [
    "因为它垂直",
    "量出来的",
    "直角三角形中斜边最长，垂线段是直角边",
    "因为它最直"
   ],
   "answer": "直角三角形中斜边最长，垂线段是直角边",
   "answerIndex": 2,
   "diagnoses": "错因：只记结论；点与直线上任一点连线是斜边，长于垂线段。",
   "distractorDiagnoses": [
    "错因：只记结论；点与直线上任一点连线是斜边，长于垂线段。",
    "错因：只记结论；点与直线上任一点连线是斜边，长于垂线段。",
    null,
    "错因：只记结论；点与直线上任一点连线是斜边，长于垂线段。"
   ]
  },
  {
   "id": "pr-parallel-1",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "stem": "同旁内角相等能判定平行吗？",
   "options": [
    "同旁内角不存在",
    "能",
    "能，只要相等就行",
    "不能，要互补才行"
   ],
   "answer": "不能，要互补才行",
   "answerIndex": 3,
   "diagnoses": "错因：把同位角/内错角的“相等”套到同旁内角上。",
   "distractorDiagnoses": [
    "错因：把同位角/内错角的“相等”套到同旁内角上。",
    "错因：把同位角/内错角的“相等”套到同旁内角上。",
    "错因：把同位角/内错角的“相等”套到同旁内角上。",
    null
   ]
  },
  {
   "id": "pr-parallel-2",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "stem": "已知平行求角，用的是判定还是性质？",
   "options": [
    "都不是",
    "判定",
    "性质",
    "定义"
   ],
   "answer": "性质",
   "answerIndex": 2,
   "diagnoses": "错因：方向混淆；判定是角→平行，性质是平行→角。",
   "distractorDiagnoses": [
    "错因：方向混淆；判定是角→平行，性质是平行→角。",
    "错因：方向混淆；判定是角→平行，性质是平行→角。",
    null,
    "错因：方向混淆；判定是角→平行，性质是平行→角。"
   ]
  },
  {
   "id": "pr-coord-1",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "stem": "点(3,2)和点(2,3)是同一个点吗？",
   "options": [
    "是，都在第一象限",
    "无法判断",
    "是，数字一样",
    "不是，有序数对顺序不能换"
   ],
   "answer": "不是，有序数对顺序不能换",
   "answerIndex": 3,
   "diagnoses": "错因：坐标是有序的，先横后纵，换位是不同的点。",
   "distractorDiagnoses": [
    "错因：坐标是有序的，先横后纵，换位是不同的点。",
    "错因：坐标是有序的，先横后纵，换位是不同的点。",
    "错因：坐标是有序的，先横后纵，换位是不同的点。",
    null
   ]
  },
  {
   "id": "pr-coord-2",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "stem": "点(-4,0)在哪个象限？",
   "options": [
    "第三象限",
    "第四象限",
    "第二象限",
    "不在任何象限，在x轴上"
   ],
   "answer": "不在任何象限，在x轴上",
   "answerIndex": 3,
   "diagnoses": "错因：纵坐标0的点在x轴上，坐标轴上的点不属于象限。",
   "distractorDiagnoses": [
    "错因：纵坐标0的点在x轴上，坐标轴上的点不属于象限。",
    "错因：纵坐标0的点在x轴上，坐标轴上的点不属于象限。",
    "错因：纵坐标0的点在x轴上，坐标轴上的点不属于象限。",
    null
   ]
  },
  {
   "id": "pr-system-1",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "stem": "方程组的解是什么意思？",
   "options": [
    "满足其中一个就行",
    "同时满足两个方程的一对x、y值",
    "两个方程的解相加",
    "x和y相等"
   ],
   "answer": "同时满足两个方程的一对x、y值",
   "answerIndex": 1,
   "diagnoses": "错因：只验一个方程；解必须代入两式都成立。",
   "distractorDiagnoses": [
    "错因：只验一个方程；解必须代入两式都成立。",
    null,
    "错因：只验一个方程；解必须代入两式都成立。",
    "错因：只验一个方程；解必须代入两式都成立。"
   ]
  },
  {
   "id": "pr-system-2",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "stem": "加减消元时，y系数一正一负相同，应该？",
   "options": [
    "两式相减消去y",
    "两式相乘",
    "两式相加消去y",
    "无法消元"
   ],
   "answer": "两式相加消去y",
   "answerIndex": 2,
   "diagnoses": "错因：系数互为相反数相加抵消，同号才相减。",
   "distractorDiagnoses": [
    "错因：系数互为相反数相加抵消，同号才相减。",
    "错因：系数互为相反数相加抵消，同号才相减。",
    null,
    "错因：系数互为相反数相加抵消，同号才相减。"
   ]
  },
  {
   "id": "pr-system-app-1",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "stem": "应用题设了x、y却只列出一个方程，问题出在哪？",
   "options": [
    "x、y设反了",
    "方程列错了",
    "少找了一个等量关系",
    "不需要第二个"
   ],
   "answer": "少找了一个等量关系",
   "answerIndex": 2,
   "diagnoses": "错因：两个未知数一个方程解不唯一，必须找第二个关系。",
   "distractorDiagnoses": [
    "错因：两个未知数一个方程解不唯一，必须找第二个关系。",
    "错因：两个未知数一个方程解不唯一，必须找第二个关系。",
    null,
    "错因：两个未知数一个方程解不唯一，必须找第二个关系。"
   ]
  },
  {
   "id": "pr-system-app-2",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "stem": "“甲比乙多5”设甲x、乙y，应列？",
   "options": [
    "x-y=5",
    "x=5y",
    "y-x=5",
    "x+y=5"
   ],
   "answer": "x-y=5",
   "answerIndex": 0,
   "diagnoses": "错因：谁比谁多方向弄反；甲多，所以甲减乙等于5。",
   "distractorDiagnoses": [
    null,
    "错因：谁比谁多方向弄反；甲多，所以甲减乙等于5。",
    "错因：谁比谁多方向弄反；甲多，所以甲减乙等于5。",
    "错因：谁比谁多方向弄反；甲多，所以甲减乙等于5。"
   ]
  },
  {
   "id": "pr-inequality-1",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "stem": "解 -x>3，正确结果是？",
   "options": [
    "x>-3",
    "x<3",
    "x>3",
    "x<-3"
   ],
   "answer": "x<-3",
   "answerIndex": 3,
   "diagnoses": "错因：两边乘-1忘了变向。",
   "distractorDiagnoses": [
    "错因：两边乘-1忘了变向。",
    "错因：两边乘-1忘了变向。",
    "错因：两边乘-1忘了变向。",
    null
   ]
  },
  {
   "id": "pr-inequality-2",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "stem": "x≥2 在数轴上怎么画？",
   "options": [
    "2处空心，向左画",
    "2处实心，向右画",
    "2处实心，向左画",
    "2处空心，向右画"
   ],
   "answer": "2处实心，向右画",
   "answerIndex": 1,
   "diagnoses": "错因：含等号实心、大于向右，两点记混。",
   "distractorDiagnoses": [
    "错因：含等号实心、大于向右，两点记混。",
    null,
    "错因：含等号实心、大于向右，两点记混。",
    "错因：含等号实心、大于向右，两点记混。"
   ]
  },
  {
   "id": "pr-ineq-system-1",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "stem": "x≥2 且 x≤2 的解是？",
   "options": [
    "x=2",
    "无解",
    "x≥2",
    "x≤2"
   ],
   "answer": "x=2",
   "answerIndex": 0,
   "diagnoses": "错因：公共部分只有一个点2，别误判无解。",
   "distractorDiagnoses": [
    null,
    "错因：公共部分只有一个点2，别误判无解。",
    "错因：公共部分只有一个点2，别误判无解。",
    "错因：公共部分只有一个点2，别误判无解。"
   ]
  },
  {
   "id": "pr-ineq-system-2",
   "kpId": "mj-ineq-system",
   "knowledgePointId": "mj-ineq-system",
   "stem": "不等式组解集为什么取公共部分？",
   "options": [
    "满足一个就行",
    "取较小的",
    "必须同时满足每个不等式",
    "取较大的"
   ],
   "answer": "必须同时满足每个不等式",
   "answerIndex": 2,
   "diagnoses": "错因：组的意思是同时成立，所以取交集。",
   "distractorDiagnoses": [
    "错因：组的意思是同时成立，所以取交集。",
    "错因：组的意思是同时成立，所以取交集。",
    null,
    "错因：组的意思是同时成立，所以取交集。"
   ]
  },
  {
   "id": "pr-real-1",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "stem": "√9 等于几？",
   "options": [
    "±3",
    "-3",
    "3",
    "81"
   ],
   "answer": "3",
   "answerIndex": 2,
   "diagnoses": "错因：√表示算术平方根只有一个值；9的平方根才是±3。",
   "distractorDiagnoses": [
    "错因：√表示算术平方根只有一个值；9的平方根才是±3。",
    "错因：√表示算术平方根只有一个值；9的平方根才是±3。",
    null,
    "错因：√表示算术平方根只有一个值；9的平方根才是±3。"
   ]
  },
  {
   "id": "pr-real-2",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "stem": "负数有立方根吗？",
   "options": [
    "没有，和平方根一样",
    "有，如∛(-27)=-3",
    "无法确定",
    "只有正数有"
   ],
   "answer": "有，如∛(-27)=-3",
   "answerIndex": 1,
   "diagnoses": "错因：立方根与平方根混淆；负数立方仍为负，所以有立方根。",
   "distractorDiagnoses": [
    "错因：立方根与平方根混淆；负数立方仍为负，所以有立方根。",
    null,
    "错因：立方根与平方根混淆；负数立方仍为负，所以有立方根。",
    "错因：立方根与平方根混淆；负数立方仍为负，所以有立方根。"
   ]
  },
  {
   "id": "pr-data1-1",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "stem": "频率和频数的区别？",
   "options": [
    "频率是个数，频数是比",
    "频率可以大于1",
    "频数是个数，频率是频数占总数的比",
    "两者一样"
   ],
   "answer": "频数是个数，频率是频数占总数的比",
   "answerIndex": 2,
   "diagnoses": "错因：频率在0到1之间，频数是计数。",
   "distractorDiagnoses": [
    "错因：频率在0到1之间，频数是计数。",
    "错因：频率在0到1之间，频数是计数。",
    null,
    "错因：频率在0到1之间，频数是计数。"
   ]
  },
  {
   "id": "pr-data1-2",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "stem": "调查全校学生视力，只抽篮球队队员，问题在哪？",
   "options": [
    "样本没有代表性",
    "视力不能抽样",
    "应该全面调查",
    "样本太少"
   ],
   "answer": "样本没有代表性",
   "answerIndex": 0,
   "diagnoses": "错因：特定人群不能代表全体，结论会偏。",
   "distractorDiagnoses": [
    null,
    "错因：特定人群不能代表全体，结论会偏。",
    "错因：特定人群不能代表全体，结论会偏。",
    "错因：特定人群不能代表全体，结论会偏。"
   ]
  },
  {
   "id": "pr-translation-1",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "stem": "点(2,3)向上平移2个单位，坐标变？",
   "options": [
    "(4,5)",
    "(2,1)",
    "(4,3)",
    "(2,5)"
   ],
   "answer": "(2,5)",
   "answerIndex": 3,
   "diagnoses": "错因：上下移变纵坐标，左右移变横坐标，别弄反。",
   "distractorDiagnoses": [
    "错因：上下移变纵坐标，左右移变横坐标，别弄反。",
    "错因：上下移变纵坐标，左右移变横坐标，别弄反。",
    "错因：上下移变纵坐标，左右移变横坐标，别弄反。",
    null
   ]
  },
  {
   "id": "pr-translation-2",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "stem": "平移后对应点连线有什么关系？",
   "options": [
    "垂直",
    "平行且相等",
    "相交",
    "长度不等"
   ],
   "answer": "平行且相等",
   "answerIndex": 1,
   "diagnoses": "错因：每个点移动方向距离相同，连线自然平行相等。",
   "distractorDiagnoses": [
    "错因：每个点移动方向距离相同，连线自然平行相等。",
    null,
    "错因：每个点移动方向距离相同，连线自然平行相等。",
    "错因：每个点移动方向距离相同，连线自然平行相等。"
   ]
  },
  {
   "id": "pr-triangle-1",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "stem": "2、2、4 能组成三角形吗？",
   "options": [
    "能",
    "不能，2+2=4只是共线",
    "能，是等腰三角形",
    "看角度"
   ],
   "answer": "不能，2+2=4只是共线",
   "answerIndex": 1,
   "diagnoses": "错因：两边和必须大于第三边，等于时三点共线。",
   "distractorDiagnoses": [
    "错因：两边和必须大于第三边，等于时三点共线。",
    null,
    "错因：两边和必须大于第三边，等于时三点共线。",
    "错因：两边和必须大于第三边，等于时三点共线。"
   ]
  },
  {
   "id": "pr-triangle-2",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "stem": "外角等于哪两个角的和？",
   "options": [
    "三个内角",
    "相邻的两个内角",
    "与它不相邻的两个内角",
    "相邻内角和另一个外角"
   ],
   "answer": "与它不相邻的两个内角",
   "answerIndex": 2,
   "diagnoses": "错因：外角与相邻内角互补，等于不相邻两内角和。",
   "distractorDiagnoses": [
    "错因：外角与相邻内角互补，等于不相邻两内角和。",
    "错因：外角与相邻内角互补，等于不相邻两内角和。",
    null,
    "错因：外角与相邻内角互补，等于不相邻两内角和。"
   ]
  },
  {
   "id": "pr-congruent-1",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "stem": "SSA为什么不能判定全等？",
   "options": [
    "其实可以",
    "满足条件的三角形可能有两个不同形状",
    "因为边太短",
    "因为角太小"
   ],
   "answer": "满足条件的三角形可能有两个不同形状",
   "answerIndex": 1,
   "diagnoses": "错因：SSA画出的三角形不唯一，所以不能保证全等。",
   "distractorDiagnoses": [
    "错因：SSA画出的三角形不唯一，所以不能保证全等。",
    null,
    "错因：SSA画出的三角形不唯一，所以不能保证全等。",
    "错因：SSA画出的三角形不唯一，所以不能保证全等。"
   ]
  },
  {
   "id": "pr-congruent-2",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "stem": "AAA能判定全等吗？",
   "options": [
    "能",
    "能，只要角都相等",
    "不能，只能说明形状相同大小可不同",
    "直角三角形可以"
   ],
   "answer": "不能，只能说明形状相同大小可不同",
   "answerIndex": 2,
   "diagnoses": "错因：角定形状、边定大小，AAA缺边的信息。",
   "distractorDiagnoses": [
    "错因：角定形状、边定大小，AAA缺边的信息。",
    "错因：角定形状、边定大小，AAA缺边的信息。",
    null,
    "错因：角定形状、边定大小，AAA缺边的信息。"
   ]
  },
  {
   "id": "pr-axial-1",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "stem": "关于y轴对称，坐标怎么变？",
   "options": [
    "纵坐标变号",
    "都不变",
    "都变号",
    "横坐标变号，纵坐标不变"
   ],
   "answer": "横坐标变号，纵坐标不变",
   "answerIndex": 3,
   "diagnoses": "错因：关于谁对称谁的坐标不变，另一个变号。",
   "distractorDiagnoses": [
    "错因：关于谁对称谁的坐标不变，另一个变号。",
    "错因：关于谁对称谁的坐标不变，另一个变号。",
    "错因：关于谁对称谁的坐标不变，另一个变号。",
    null
   ]
  },
  {
   "id": "pr-axial-2",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "stem": "平行四边形是轴对称图形吗？",
   "options": [
    "是，任意平行四边形都是",
    "一般不是，它是中心对称图形",
    "矩形也不是",
    "是，对角线是对称轴"
   ],
   "answer": "一般不是，它是中心对称图形",
   "answerIndex": 1,
   "diagnoses": "错因：沿对角线折叠一般不重合；矩形菱形特殊才轴对称。",
   "distractorDiagnoses": [
    "错因：沿对角线折叠一般不重合；矩形菱形特殊才轴对称。",
    null,
    "错因：沿对角线折叠一般不重合；矩形菱形特殊才轴对称。",
    "错因：沿对角线折叠一般不重合；矩形菱形特殊才轴对称。"
   ]
  },
  {
   "id": "pr-isosceles-1",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "stem": "等腰三角形一个角100°，它一定是？",
   "options": [
    "可能是底角",
    "底角",
    "无法确定",
    "顶角"
   ],
   "answer": "顶角",
   "answerIndex": 3,
   "diagnoses": "错因：底角若100°两底角和超180°，所以只能是顶角。",
   "distractorDiagnoses": [
    "错因：底角若100°两底角和超180°，所以只能是顶角。",
    "错因：底角若100°两底角和超180°，所以只能是顶角。",
    "错因：底角若100°两底角和超180°，所以只能是顶角。",
    null
   ]
  },
  {
   "id": "pr-isosceles-2",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "stem": "“三线合一”指的是哪三条线？",
   "options": [
    "三条高",
    "三条角平分线",
    "顶角平分线、底边中线、底边高",
    "三条中线"
   ],
   "answer": "顶角平分线、底边中线、底边高",
   "answerIndex": 2,
   "diagnoses": "错因：只有等腰三角形顶角处三线重合。",
   "distractorDiagnoses": [
    "错因：只有等腰三角形顶角处三线重合。",
    "错因：只有等腰三角形顶角处三线重合。",
    null,
    "错因：只有等腰三角形顶角处三线重合。"
   ]
  },
  {
   "id": "pr-power-1",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "stem": "a²·a³ 和 (a²)³ 分别等于？",
   "options": [
    "都是a⁵",
    "a⁵和a⁶",
    "a⁶和a⁵",
    "都是a⁶"
   ],
   "answer": "a⁵和a⁶",
   "answerIndex": 1,
   "diagnoses": "错因：相乘指数相加、乘方指数相乘，两种运算混淆。",
   "distractorDiagnoses": [
    "错因：相乘指数相加、乘方指数相乘，两种运算混淆。",
    null,
    "错因：相乘指数相加、乘方指数相乘，两种运算混淆。",
    "错因：相乘指数相加、乘方指数相乘，两种运算混淆。"
   ]
  },
  {
   "id": "pr-power-2",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "stem": "a⁰ 等于几（a≠0）？",
   "options": [
    "无法确定",
    "a",
    "0",
    "1"
   ],
   "answer": "1",
   "answerIndex": 3,
   "diagnoses": "错因：零指数幂规定为1，可由aⁿ÷aⁿ=1理解。",
   "distractorDiagnoses": [
    "错因：零指数幂规定为1，可由aⁿ÷aⁿ=1理解。",
    "错因：零指数幂规定为1，可由aⁿ÷aⁿ=1理解。",
    "错因：零指数幂规定为1，可由aⁿ÷aⁿ=1理解。",
    null
   ]
  },
  {
   "id": "pr-poly-mul-1",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "stem": "(a+b)(c+d) 展开有几项（合并前）？",
   "options": [
    "1项",
    "2项：ac、bd",
    "4项：ac、ad、bc、bd",
    "3项"
   ],
   "answer": "4项：ac、ad、bc、bd",
   "answerIndex": 2,
   "diagnoses": "错因：只乘首尾漏中间，每项都要乘每项。",
   "distractorDiagnoses": [
    "错因：只乘首尾漏中间，每项都要乘每项。",
    "错因：只乘首尾漏中间，每项都要乘每项。",
    null,
    "错因：只乘首尾漏中间，每项都要乘每项。"
   ]
  },
  {
   "id": "pr-poly-mul-2",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "stem": "-2x(x-1) 展开是？",
   "options": [
    "-2x²+1",
    "2x²-2x",
    "-2x²-2x",
    "-2x²+2x"
   ],
   "answer": "-2x²+2x",
   "answerIndex": 3,
   "diagnoses": "错因：-2x乘-1得+2x，符号出错。",
   "distractorDiagnoses": [
    "错因：-2x乘-1得+2x，符号出错。",
    "错因：-2x乘-1得+2x，符号出错。",
    "错因：-2x乘-1得+2x，符号出错。",
    null
   ]
  },
  {
   "id": "pr-formula-1",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "stem": "(a+b)² 等于 a²+b² 吗？",
   "options": [
    "不等于，少了2ab",
    "等于，多了ab",
    "等于",
    "看情况"
   ],
   "answer": "不等于，少了2ab",
   "answerIndex": 0,
   "diagnoses": "错因：完全平方有中间项2ab，这是最经典错误。",
   "distractorDiagnoses": [
    null,
    "错因：完全平方有中间项2ab，这是最经典错误。",
    "错因：完全平方有中间项2ab，这是最经典错误。",
    "错因：完全平方有中间项2ab，这是最经典错误。"
   ]
  },
  {
   "id": "pr-formula-2",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "stem": "(x-2)(x+2) 用哪个公式？",
   "options": [
    "得x²+4",
    "平方差，得x²-4",
    "完全平方",
    "都不行"
   ],
   "answer": "平方差，得x²-4",
   "answerIndex": 1,
   "diagnoses": "错因：和乘差是平方差，符号相反才抵消中间项。",
   "distractorDiagnoses": [
    "错因：和乘差是平方差，符号相反才抵消中间项。",
    null,
    "错因：和乘差是平方差，符号相反才抵消中间项。",
    "错因：和乘差是平方差，符号相反才抵消中间项。"
   ]
  },
  {
   "id": "pr-factor-1",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "stem": "因式分解第一步通常做什么？",
   "options": [
    "直接套公式",
    "先看有没有公因式可提",
    "先代入数值",
    "先展开"
   ],
   "answer": "先看有没有公因式可提",
   "answerIndex": 1,
   "diagnoses": "错因：不提公因式容易分解不彻底。",
   "distractorDiagnoses": [
    "错因：不提公因式容易分解不彻底。",
    null,
    "错因：不提公因式容易分解不彻底。",
    "错因：不提公因式容易分解不彻底。"
   ]
  },
  {
   "id": "pr-factor-2",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "stem": "x²+4 能用平方差分解吗？",
   "options": [
    "能，得(x+2)²",
    "能，得x(x+4)",
    "能，得(x+2)(x-2)",
    "不能，平方差是两平方相减"
   ],
   "answer": "不能，平方差是两平方相减",
   "answerIndex": 3,
   "diagnoses": "错因：x²+4是和不是差，实数范围内不能分解。",
   "distractorDiagnoses": [
    "错因：x²+4是和不是差，实数范围内不能分解。",
    "错因：x²+4是和不是差，实数范围内不能分解。",
    "错因：x²+4是和不是差，实数范围内不能分解。",
    null
   ]
  },
  {
   "id": "pr-fraction-1",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "stem": "分式值为0的条件是？",
   "options": [
    "分子为0就行",
    "分母为0",
    "分子为0且分母不为0",
    "分子分母都为0"
   ],
   "answer": "分子为0且分母不为0",
   "answerIndex": 2,
   "diagnoses": "错因：忘验分母，分子分母同零时分式无意义。",
   "distractorDiagnoses": [
    "错因：忘验分母，分子分母同零时分式无意义。",
    "错因：忘验分母，分子分母同零时分式无意义。",
    null,
    "错因：忘验分母，分子分母同零时分式无意义。"
   ]
  },
  {
   "id": "pr-fraction-2",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "stem": "约分 (x+2)/(x+3) 能约掉x吗？",
   "options": [
    "能，得1",
    "能，得2/3",
    "不能，x是加数不是因式",
    "能约成2/3"
   ],
   "answer": "不能，x是加数不是因式",
   "answerIndex": 2,
   "diagnoses": "错因：约分约的是公因式，加减项不能直接约。",
   "distractorDiagnoses": [
    "错因：约分约的是公因式，加减项不能直接约。",
    "错因：约分约的是公因式，加减项不能直接约。",
    null,
    "错因：约分约的是公因式，加减项不能直接约。"
   ]
  },
  {
   "id": "pr-fraction-eq-1",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "stem": "增根是怎么产生的？",
   "options": [
    "去分母时乘了可能为0的式子",
    "计算错误",
    "题目出错",
    "移项错误"
   ],
   "answer": "去分母时乘了可能为0的式子",
   "answerIndex": 0,
   "diagnoses": "错因：乘的公分母若为0，原方程无意义，解要舍去。",
   "distractorDiagnoses": [
    null,
    "错因：乘的公分母若为0，原方程无意义，解要舍去。",
    "错因：乘的公分母若为0，原方程无意义，解要舍去。",
    "错因：乘的公分母若为0，原方程无意义，解要舍去。"
   ]
  },
  {
   "id": "pr-fraction-eq-2",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "stem": "去分母时右边的常数项要乘公分母吗？",
   "options": [
    "看情况",
    "不用，只乘分式项",
    "乘一半",
    "要，每一项都要乘"
   ],
   "answer": "要，每一项都要乘",
   "answerIndex": 3,
   "diagnoses": "错因：等式两边同乘，漏乘常数项是常见错。",
   "distractorDiagnoses": [
    "错因：等式两边同乘，漏乘常数项是常见错。",
    "错因：等式两边同乘，漏乘常数项是常见错。",
    "错因：等式两边同乘，漏乘常数项是常见错。",
    null
   ]
  },
  {
   "id": "pr-radical-1",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "stem": "√((-3)²) 等于几？",
   "options": [
    "-3",
    "3",
    "±3",
    "9"
   ],
   "answer": "3",
   "answerIndex": 1,
   "diagnoses": "错因：√(a²)=|a|，结果非负。",
   "distractorDiagnoses": [
    "错因：√(a²)=|a|，结果非负。",
    null,
    "错因：√(a²)=|a|，结果非负。",
    "错因：√(a²)=|a|，结果非负。"
   ]
  },
  {
   "id": "pr-radical-2",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "stem": "√2+√3 等于 √5 吗？",
   "options": [
    "不等于，不能直接合并",
    "看情况",
    "等于",
    "等于√6"
   ],
   "answer": "不等于，不能直接合并",
   "answerIndex": 0,
   "diagnoses": "错因：不同类二次根式不能合并，√a+√b≠√(a+b)。",
   "distractorDiagnoses": [
    null,
    "错因：不同类二次根式不能合并，√a+√b≠√(a+b)。",
    "错因：不同类二次根式不能合并，√a+√b≠√(a+b)。",
    "错因：不同类二次根式不能合并，√a+√b≠√(a+b)。"
   ]
  },
  {
   "id": "pr-pythagoras-1",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "stem": "勾股定理中c一定是？",
   "options": [
    "任意一边",
    "直角边",
    "斜边，最长边",
    "最短边"
   ],
   "answer": "斜边，最长边",
   "answerIndex": 2,
   "diagnoses": "错因：公式里c是斜边，代错边全错。",
   "distractorDiagnoses": [
    "错因：公式里c是斜边，代错边全错。",
    "错因：公式里c是斜边，代错边全错。",
    null,
    "错因：公式里c是斜边，代错边全错。"
   ]
  },
  {
   "id": "pr-pythagoras-2",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "stem": "直角边3、4，斜边为什么不是7？",
   "options": [
    "斜边等于两边和",
    "平方和开方：√(9+16)=5",
    "量错了",
    "3+4=7才对"
   ],
   "answer": "平方和开方：√(9+16)=5",
   "answerIndex": 1,
   "diagnoses": "错因：勾股是平方关系不是直接相加。",
   "distractorDiagnoses": [
    "错因：勾股是平方关系不是直接相加。",
    null,
    "错因：勾股是平方关系不是直接相加。",
    "错因：勾股是平方关系不是直接相加。"
   ]
  },
  {
   "id": "pr-pyth-converse-1",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "stem": "判断直角三角形先找哪条边？",
   "options": [
    "任意边",
    "最长边，用它平方比另两边平方和",
    "最短边",
    "中间边"
   ],
   "answer": "最长边，用它平方比另两边平方和",
   "answerIndex": 1,
   "diagnoses": "错因：最长边才可能是斜边，比错边结论错。",
   "distractorDiagnoses": [
    "错因：最长边才可能是斜边，比错边结论错。",
    null,
    "错因：最长边才可能是斜边，比错边结论错。",
    "错因：最长边才可能是斜边，比错边结论错。"
   ]
  },
  {
   "id": "pr-pyth-converse-2",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "stem": "a²+b²>c²（c最长）说明什么？",
   "options": [
    "钝角",
    "直角",
    "c所对角是锐角，三角形是锐角三角形",
    "无法判断"
   ],
   "answer": "c所对角是锐角，三角形是锐角三角形",
   "answerIndex": 2,
   "diagnoses": "错因：平方和大于最长边平方，角比直角小。",
   "distractorDiagnoses": [
    "错因：平方和大于最长边平方，角比直角小。",
    "错因：平方和大于最长边平方，角比直角小。",
    null,
    "错因：平方和大于最长边平方，角比直角小。"
   ]
  },
  {
   "id": "pr-parallelogram-1",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "stem": "一组对边平行、另一组对边相等的四边形一定是平行四边形吗？",
   "options": [
    "不一定，可能是等腰梯形",
    "一定是",
    "一定不是",
    "是矩形"
   ],
   "answer": "不一定，可能是等腰梯形",
   "answerIndex": 0,
   "diagnoses": "错因：判定要同一组对边既平行又相等。",
   "distractorDiagnoses": [
    null,
    "错因：判定要同一组对边既平行又相等。",
    "错因：判定要同一组对边既平行又相等。",
    "错因：判定要同一组对边既平行又相等。"
   ]
  },
  {
   "id": "pr-parallelogram-2",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "stem": "平行四边形对角线有什么关系？",
   "options": [
    "互相平分",
    "互相垂直平分",
    "相等",
    "垂直"
   ],
   "answer": "互相平分",
   "answerIndex": 0,
   "diagnoses": "错因：相等是矩形、垂直是菱形的对角线特点，别混。",
   "distractorDiagnoses": [
    null,
    "错因：相等是矩形、垂直是菱形的对角线特点，别混。",
    "错因：相等是矩形、垂直是菱形的对角线特点，别混。",
    "错因：相等是矩形、垂直是菱形的对角线特点，别混。"
   ]
  },
  {
   "id": "pr-special-quad-1",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "stem": "对角线相等的四边形一定是矩形吗？",
   "options": [
    "一定是正方形",
    "一定是",
    "不一定，还需是平行四边形",
    "一定不是"
   ],
   "answer": "不一定，还需是平行四边形",
   "answerIndex": 2,
   "diagnoses": "错因：等腰梯形对角线也相等；判定矩形要先平行四边形。",
   "distractorDiagnoses": [
    "错因：等腰梯形对角线也相等；判定矩形要先平行四边形。",
    "错因：等腰梯形对角线也相等；判定矩形要先平行四边形。",
    null,
    "错因：等腰梯形对角线也相等；判定矩形要先平行四边形。"
   ]
  },
  {
   "id": "pr-special-quad-2",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "stem": "菱形对角线关系是？",
   "options": [
    "互相垂直平分",
    "只平分不垂直",
    "只垂直不平分",
    "相等"
   ],
   "answer": "互相垂直平分",
   "answerIndex": 0,
   "diagnoses": "错因：菱形对角线垂直且平分，矩形是相等且平分。",
   "distractorDiagnoses": [
    null,
    "错因：菱形对角线垂直且平分，矩形是相等且平分。",
    "错因：菱形对角线垂直且平分，矩形是相等且平分。",
    "错因：菱形对角线垂直且平分，矩形是相等且平分。"
   ]
  },
  {
   "id": "pr-function-1",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "stem": "一个x对应两个y，还是函数吗？",
   "options": [
    "看情况",
    "是",
    "图象画得出就是",
    "不是，函数要求唯一对应"
   ],
   "answer": "不是，函数要求唯一对应",
   "answerIndex": 3,
   "diagnoses": "错因：唯一性是函数定义核心。",
   "distractorDiagnoses": [
    "错因：唯一性是函数定义核心。",
    "错因：唯一性是函数定义核心。",
    "错因：唯一性是函数定义核心。",
    null
   ]
  },
  {
   "id": "pr-function-2",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "stem": "y=√x 中x能取负数吗？",
   "options": [
    "能取-1",
    "任意",
    "能",
    "不能，被开方数非负"
   ],
   "answer": "不能，被开方数非负",
   "answerIndex": 3,
   "diagnoses": "错因：二次根式被开方数必须非负。",
   "distractorDiagnoses": [
    "错因：二次根式被开方数必须非负。",
    "错因：二次根式被开方数必须非负。",
    "错因：二次根式被开方数必须非负。",
    null
   ]
  },
  {
   "id": "pr-linear-fn-1",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "stem": "k>0时一次函数图象有什么特点？",
   "options": [
    "下降",
    "从左到右上升，y随x增大而增大",
    "弯曲",
    "水平"
   ],
   "answer": "从左到右上升，y随x增大而增大",
   "answerIndex": 1,
   "diagnoses": "错因：k是斜率，正斜率上升。",
   "distractorDiagnoses": [
    "错因：k是斜率，正斜率上升。",
    null,
    "错因：k是斜率，正斜率上升。",
    "错因：k是斜率，正斜率上升。"
   ]
  },
  {
   "id": "pr-linear-fn-2",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "stem": "b在图象上表示什么？",
   "options": [
    "与y轴交点的纵坐标",
    "斜率",
    "最高点",
    "与x轴交点"
   ],
   "answer": "与y轴交点的纵坐标",
   "answerIndex": 0,
   "diagnoses": "错因：x=0时y=b，所以交y轴于(0,b)。",
   "distractorDiagnoses": [
    null,
    "错因：x=0时y=b，所以交y轴于(0,b)。",
    "错因：x=0时y=b，所以交y轴于(0,b)。",
    "错因：x=0时y=b，所以交y轴于(0,b)。"
   ]
  },
  {
   "id": "pr-linear-app-1",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "stem": "两直线交点坐标与方程组有什么关系？",
   "options": [
    "解是交点个数",
    "没有关系",
    "交点是系数",
    "交点坐标是方程组的解"
   ],
   "answer": "交点坐标是方程组的解",
   "answerIndex": 3,
   "diagnoses": "错因：交点同时在两直线上，坐标满足两个方程。",
   "distractorDiagnoses": [
    "错因：交点同时在两直线上，坐标满足两个方程。",
    "错因：交点同时在两直线上，坐标满足两个方程。",
    "错因：交点同时在两直线上，坐标满足两个方程。",
    null
   ]
  },
  {
   "id": "pr-linear-app-2",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "stem": "y>0对应的x范围怎么从图象看？",
   "options": [
    "图象在x轴上方部分对应的x",
    "交点横坐标",
    "任意x",
    "图象在y轴上方"
   ],
   "answer": "图象在x轴上方部分对应的x",
   "answerIndex": 0,
   "diagnoses": "错因：y>0即图象在x轴上方。",
   "distractorDiagnoses": [
    null,
    "错因：y>0即图象在x轴上方。",
    "错因：y>0即图象在x轴上方。",
    "错因：y>0即图象在x轴上方。"
   ]
  },
  {
   "id": "pr-data2-1",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "stem": "中位数求之前必须做什么？",
   "options": [
    "直接取中间位置的原数据",
    "先把数据排序",
    "先数众数",
    "先求平均"
   ],
   "answer": "先把数据排序",
   "answerIndex": 1,
   "diagnoses": "错因：中位数是排序后的中间数。",
   "distractorDiagnoses": [
    "错因：中位数是排序后的中间数。",
    null,
    "错因：中位数是排序后的中间数。",
    "错因：中位数是排序后的中间数。"
   ]
  },
  {
   "id": "pr-data2-2",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "stem": "平均数容易受什么影响？",
   "options": [
    "中位数",
    "数据个数",
    "极端值（特别大或特别小的数）",
    "众数"
   ],
   "answer": "极端值（特别大或特别小的数）",
   "answerIndex": 2,
   "diagnoses": "错因：极端值拉动总和，中位数则不受影响。",
   "distractorDiagnoses": [
    "错因：极端值拉动总和，中位数则不受影响。",
    "错因：极端值拉动总和，中位数则不受影响。",
    null,
    "错因：极端值拉动总和，中位数则不受影响。"
   ]
  },
  {
   "id": "pr-variance-1",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "stem": "方差为什么要平方？",
   "options": [
    "规定如此没道理",
    "为了变大",
    "避免正负差抵消，并放大大偏差",
    "为了开方"
   ],
   "answer": "避免正负差抵消，并放大大偏差",
   "answerIndex": 2,
   "diagnoses": "错因：直接平均差会正负抵消得0，平方后才能刻画波动。",
   "distractorDiagnoses": [
    "错因：直接平均差会正负抵消得0，平方后才能刻画波动。",
    "错因：直接平均差会正负抵消得0，平方后才能刻画波动。",
    null,
    "错因：直接平均差会正负抵消得0，平方后才能刻画波动。"
   ]
  },
  {
   "id": "pr-variance-2",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "stem": "方差为0说明什么？",
   "options": [
    "所有数据都相等",
    "数据个数为0",
    "数据都是0",
    "平均数为0"
   ],
   "answer": "所有数据都相等",
   "answerIndex": 0,
   "diagnoses": "错因：每个差都为0，即每个数等于平均数。",
   "distractorDiagnoses": [
    null,
    "错因：每个差都为0，即每个数等于平均数。",
    "错因：每个差都为0，即每个数等于平均数。",
    "错因：每个差都为0，即每个数等于平均数。"
   ]
  },
  {
   "id": "pr-quad-eq-1",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "stem": "(x-2)(x-3)=0 说明什么？",
   "options": [
    "x=2或x=3",
    "x=2且x=3同时",
    "无解",
    "x=5"
   ],
   "answer": "x=2或x=3",
   "answerIndex": 0,
   "diagnoses": "错因：乘积为0至少一因式为0，是或不是且。",
   "distractorDiagnoses": [
    null,
    "错因：乘积为0至少一因式为0，是或不是且。",
    "错因：乘积为0至少一因式为0，是或不是且。",
    "错因：乘积为0至少一因式为0，是或不是且。"
   ]
  },
  {
   "id": "pr-quad-eq-2",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "stem": "公式法分母是？",
   "options": [
    "只除根号部分",
    "2a，整个分子一起除",
    "a",
    "2"
   ],
   "answer": "2a，整个分子一起除",
   "answerIndex": 1,
   "diagnoses": "错因：-b±√Δ整体除以2a。",
   "distractorDiagnoses": [
    "错因：-b±√Δ整体除以2a。",
    null,
    "错因：-b±√Δ整体除以2a。",
    "错因：-b±√Δ整体除以2a。"
   ]
  },
  {
   "id": "pr-discriminant-1",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "stem": "Δ<0说明什么？",
   "options": [
    "根是负数",
    "两根相等",
    "两根不等",
    "方程没有实数根"
   ],
   "answer": "方程没有实数根",
   "answerIndex": 3,
   "diagnoses": "错因：根号内为负无实数解，与根正负无关。",
   "distractorDiagnoses": [
    "错因：根号内为负无实数解，与根正负无关。",
    "错因：根号内为负无实数解，与根正负无关。",
    "错因：根号内为负无实数解，与根正负无关。",
    null
   ]
  },
  {
   "id": "pr-discriminant-2",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "stem": "两根和公式为什么有负号？",
   "options": [
    "记错了，其实是b/a",
    "x₁+x₂=-b/a，来自因式展开对比系数",
    "b本身带负号",
    "规定"
   ],
   "answer": "x₁+x₂=-b/a，来自因式展开对比系数",
   "answerIndex": 1,
   "diagnoses": "错因：(x-x₁)(x-x₂)展开一次项是-(x₁+x₂)。",
   "distractorDiagnoses": [
    "错因：(x-x₁)(x-x₂)展开一次项是-(x₁+x₂)。",
    null,
    "错因：(x-x₁)(x-x₂)展开一次项是-(x₁+x₂)。",
    "错因：(x-x₁)(x-x₂)展开一次项是-(x₁+x₂)。"
   ]
  },
  {
   "id": "pr-quad-app-1",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "stem": "增长率问题为什么用(1+x)²不用1+2x？",
   "options": [
    "两者一样",
    "习惯写法",
    "第二次增长在第一次基础上算，是连乘",
    "x很小时才用"
   ],
   "answer": "第二次增长在第一次基础上算，是连乘",
   "answerIndex": 2,
   "diagnoses": "错因：复利式增长每期基数变化，必须连乘。",
   "distractorDiagnoses": [
    "错因：复利式增长每期基数变化，必须连乘。",
    "错因：复利式增长每期基数变化，必须连乘。",
    null,
    "错因：复利式增长每期基数变化，必须连乘。"
   ]
  },
  {
   "id": "pr-quad-app-2",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "stem": "解出两个根都要保留吗？",
   "options": [
    "都保留",
    "只留大的",
    "要检验，舍去不符合实际的",
    "只留正的"
   ],
   "answer": "要检验，舍去不符合实际的",
   "answerIndex": 2,
   "diagnoses": "错因：负长度、超范围等根要舍，但正根也可能不合题意。",
   "distractorDiagnoses": [
    "错因：负长度、超范围等根要舍，但正根也可能不合题意。",
    "错因：负长度、超范围等根要舍，但正根也可能不合题意。",
    null,
    "错因：负长度、超范围等根要舍，但正根也可能不合题意。"
   ]
  },
  {
   "id": "pr-quad-fn-1",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "stem": "顶点式 y=a(x-h)²+k 顶点横坐标是？",
   "options": [
    "-k",
    "-h",
    "h",
    "k"
   ],
   "answer": "h",
   "answerIndex": 2,
   "diagnoses": "错因：括号里x-h，h本身带符号读。",
   "distractorDiagnoses": [
    "错因：括号里x-h，h本身带符号读。",
    "错因：括号里x-h，h本身带符号读。",
    null,
    "错因：括号里x-h，h本身带符号读。"
   ]
  },
  {
   "id": "pr-quad-fn-2",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "stem": "a的绝对值越大抛物线怎样？",
   "options": [
    "开口越窄",
    "开口方向改变",
    "顶点移动",
    "开口越宽"
   ],
   "answer": "开口越窄",
   "answerIndex": 0,
   "diagnoses": "错因：|a|大增长快，图象更窄。",
   "distractorDiagnoses": [
    null,
    "错因：|a|大增长快，图象更窄。",
    "错因：|a|大增长快，图象更窄。",
    "错因：|a|大增长快，图象更窄。"
   ]
  },
  {
   "id": "pr-quad-fn-app-1",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "stem": "最值一定在顶点取得吗？",
   "options": [
    "一定",
    "一定在端点",
    "不一定，顶点不在自变量范围内时在端点",
    "看a符号"
   ],
   "answer": "不一定，顶点不在自变量范围内时在端点",
   "answerIndex": 2,
   "diagnoses": "错因：实际问题有范围限制，要先判断顶点位置。",
   "distractorDiagnoses": [
    "错因：实际问题有范围限制，要先判断顶点位置。",
    "错因：实际问题有范围限制，要先判断顶点位置。",
    null,
    "错因：实际问题有范围限制，要先判断顶点位置。"
   ]
  },
  {
   "id": "pr-quad-fn-app-2",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "stem": "a<0时顶点是最高还是最低点？",
   "options": [
    "最高点，给最大值",
    "看b",
    "都不是",
    "最低点"
   ],
   "answer": "最高点，给最大值",
   "answerIndex": 0,
   "diagnoses": "错因：开口向下顶点最高。",
   "distractorDiagnoses": [
    null,
    "错因：开口向下顶点最高。",
    "错因：开口向下顶点最高。",
    "错因：开口向下顶点最高。"
   ]
  },
  {
   "id": "pr-rotation-1",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "stem": "轴对称和中心对称的区别？",
   "options": [
    "没有区别",
    "中心对称沿线折",
    "轴对称绕点转",
    "轴对称沿线折叠，中心对称绕点转180°"
   ],
   "answer": "轴对称沿线折叠，中心对称绕点转180°",
   "answerIndex": 3,
   "diagnoses": "错因：一个是翻折、一个是旋转。",
   "distractorDiagnoses": [
    "错因：一个是翻折、一个是旋转。",
    "错因：一个是翻折、一个是旋转。",
    "错因：一个是翻折、一个是旋转。",
    null
   ]
  },
  {
   "id": "pr-rotation-2",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "stem": "关于原点对称坐标怎么变？",
   "options": [
    "都不变",
    "横纵都变号",
    "只纵变号",
    "只横变号"
   ],
   "answer": "横纵都变号",
   "answerIndex": 1,
   "diagnoses": "错因：与关于坐标轴对称混淆，那是只变一个。",
   "distractorDiagnoses": [
    "错因：与关于坐标轴对称混淆，那是只变一个。",
    null,
    "错因：与关于坐标轴对称混淆，那是只变一个。",
    "错因：与关于坐标轴对称混淆，那是只变一个。"
   ]
  },
  {
   "id": "pr-circle1-1",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "stem": "弦和直径的区别？",
   "options": [
    "直径是过圆心的弦，最长",
    "直径不是弦",
    "没有区别",
    "弦都过圆心"
   ],
   "answer": "直径是过圆心的弦，最长",
   "answerIndex": 0,
   "diagnoses": "错因：直径是特殊弦。",
   "distractorDiagnoses": [
    null,
    "错因：直径是特殊弦。",
    "错因：直径是特殊弦。",
    "错因：直径是特殊弦。"
   ]
  },
  {
   "id": "pr-circle1-2",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "stem": "求弦长问题常构造什么图形？",
   "options": [
    "平行四边形",
    "梯形",
    "等腰三角形",
    "半径、半弦、弦心距的直角三角形"
   ],
   "answer": "半径、半弦、弦心距的直角三角形",
   "answerIndex": 3,
   "diagnoses": "错因：垂径定理加勾股是圆计算标配。",
   "distractorDiagnoses": [
    "错因：垂径定理加勾股是圆计算标配。",
    "错因：垂径定理加勾股是圆计算标配。",
    "错因：垂径定理加勾股是圆计算标配。",
    null
   ]
  },
  {
   "id": "pr-circle2-1",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "stem": "同弧所对圆周角关系？",
   "options": [
    "一个是另一个两倍",
    "相等",
    "互补",
    "互余"
   ],
   "answer": "相等",
   "answerIndex": 1,
   "diagnoses": "错因：同弧圆周角相等，与圆心角才是两倍关系。",
   "distractorDiagnoses": [
    "错因：同弧圆周角相等，与圆心角才是两倍关系。",
    null,
    "错因：同弧圆周角相等，与圆心角才是两倍关系。",
    "错因：同弧圆周角相等，与圆心角才是两倍关系。"
   ]
  },
  {
   "id": "pr-circle2-2",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "stem": "90°圆周角所对的弦是？",
   "options": [
    "半径",
    "任意弦",
    "最短弦",
    "直径"
   ],
   "answer": "直径",
   "answerIndex": 3,
   "diagnoses": "错因：直径对直角的逆定理。",
   "distractorDiagnoses": [
    "错因：直径对直角的逆定理。",
    "错因：直径对直角的逆定理。",
    "错因：直径对直角的逆定理。",
    null
   ]
  },
  {
   "id": "pr-tangent-1",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "stem": "证明直线是切线，常用什么方法？",
   "options": [
    "证它与圆相交",
    "证它过半径外端且垂直于半径",
    "看图象",
    "量长度"
   ],
   "answer": "证它过半径外端且垂直于半径",
   "answerIndex": 1,
   "diagnoses": "错因：判定切线要连半径证垂直。",
   "distractorDiagnoses": [
    "错因：判定切线要连半径证垂直。",
    null,
    "错因：判定切线要连半径证垂直。",
    "错因：判定切线要连半径证垂直。"
   ]
  },
  {
   "id": "pr-tangent-2",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "stem": "切线长定理说的是？",
   "options": [
    "圆外一点两条切线长相等",
    "切线等于半径",
    "切线互相垂直",
    "切线长等于直径"
   ],
   "answer": "圆外一点两条切线长相等",
   "answerIndex": 0,
   "diagnoses": "错因：同一点引出的两条切线段相等。",
   "distractorDiagnoses": [
    null,
    "错因：同一点引出的两条切线段相等。",
    "错因：同一点引出的两条切线段相等。",
    "错因：同一点引出的两条切线段相等。"
   ]
  },
  {
   "id": "pr-probability-1",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "stem": "概率能大于1吗？",
   "options": [
    "能，只要事件重要",
    "频率可以所以概率可以",
    "能",
    "不能，概率在0到1之间"
   ],
   "answer": "不能，概率在0到1之间",
   "answerIndex": 3,
   "diagnoses": "错因：有利数不超过总数，概率最大1。",
   "distractorDiagnoses": [
    "错因：有利数不超过总数，概率最大1。",
    "错因：有利数不超过总数，概率最大1。",
    "错因：有利数不超过总数，概率最大1。",
    null
   ]
  },
  {
   "id": "pr-probability-2",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "stem": "掷骰子连续5次没出6，第6次出6概率变大吗？",
   "options": [
    "不变，还是1/6",
    "一定出",
    "变大",
    "变小"
   ],
   "answer": "不变，还是1/6",
   "answerIndex": 0,
   "diagnoses": "错因：每次独立，概率不记仇；频率估计要大量试验。",
   "distractorDiagnoses": [
    null,
    "错因：每次独立，概率不记仇；频率估计要大量试验。",
    "错因：每次独立，概率不记仇；频率估计要大量试验。",
    "错因：每次独立，概率不记仇；频率估计要大量试验。"
   ]
  },
  {
   "id": "pr-inverse-fn-1",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "stem": "反比例函数增减性为什么要分象限？",
   "options": [
    "x不能为负",
    "k会变",
    "习惯说法",
    "图象是两支断开的，不能跨支比较"
   ],
   "answer": "图象是两支断开的，不能跨支比较",
   "answerIndex": 3,
   "diagnoses": "错因：x从负到正跨过0，y会跳变，整体不单调。",
   "distractorDiagnoses": [
    "错因：x从负到正跨过0，y会跳变，整体不单调。",
    "错因：x从负到正跨过0，y会跳变，整体不单调。",
    "错因：x从负到正跨过0，y会跳变，整体不单调。",
    null
   ]
  },
  {
   "id": "pr-inverse-fn-2",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "stem": "双曲线与坐标轴相交吗？",
   "options": [
    "重合",
    "不相交，无限接近",
    "相交于原点",
    "相交于一点"
   ],
   "answer": "不相交，无限接近",
   "answerIndex": 1,
   "diagnoses": "错因：x≠0且y≠0，图象不碰坐标轴。",
   "distractorDiagnoses": [
    "错因：x≠0且y≠0，图象不碰坐标轴。",
    null,
    "错因：x≠0且y≠0，图象不碰坐标轴。",
    "错因：x≠0且y≠0，图象不碰坐标轴。"
   ]
  },
  {
   "id": "pr-inverse-app-1",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "stem": "正比例和反比例怎么区分？",
   "options": [
    "没有区别",
    "正比例k大",
    "看图象弯直就行",
    "正比例比值常数，反比例乘积常数"
   ],
   "answer": "正比例比值常数，反比例乘积常数",
   "answerIndex": 3,
   "diagnoses": "错因：y/x=k是正比例，xy=k是反比例。",
   "distractorDiagnoses": [
    "错因：y/x=k是正比例，xy=k是反比例。",
    "错因：y/x=k是正比例，xy=k是反比例。",
    "错因：y/x=k是正比例，xy=k是反比例。",
    null
   ]
  },
  {
   "id": "pr-inverse-app-2",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "stem": "k的几何意义是什么？",
   "options": [
    "k是面积本身带符号",
    "图象上点与坐标轴围成矩形面积等于|k|",
    "k是斜率",
    "k是截距"
   ],
   "answer": "图象上点与坐标轴围成矩形面积等于|k|",
   "answerIndex": 1,
   "diagnoses": "错因：面积取绝对值|k|。",
   "distractorDiagnoses": [
    "错因：面积取绝对值|k|。",
    null,
    "错因：面积取绝对值|k|。",
    "错因：面积取绝对值|k|。"
   ]
  },
  {
   "id": "pr-similar-1",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "stem": "相似和全等的区别？",
   "options": [
    "相似大小同",
    "全等形状可不同",
    "没有区别",
    "相似形状同大小可不同，全等大小也同"
   ],
   "answer": "相似形状同大小可不同，全等大小也同",
   "answerIndex": 3,
   "diagnoses": "错因：全等是相似比为1的特殊相似。",
   "distractorDiagnoses": [
    "错因：全等是相似比为1的特殊相似。",
    "错因：全等是相似比为1的特殊相似。",
    "错因：全等是相似比为1的特殊相似。",
    null
   ]
  },
  {
   "id": "pr-similar-2",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "stem": "SAS判定相似，角必须是？",
   "options": [
    "两组对应边的夹角",
    "任意角",
    "直角",
    "最大角"
   ],
   "answer": "两组对应边的夹角",
   "answerIndex": 0,
   "diagnoses": "错因：与全等SAS一样，角要是成比例两边的夹角。",
   "distractorDiagnoses": [
    null,
    "错因：与全等SAS一样，角要是成比例两边的夹角。",
    "错因：与全等SAS一样，角要是成比例两边的夹角。",
    "错因：与全等SAS一样，角要是成比例两边的夹角。"
   ]
  },
  {
   "id": "pr-similar-prop-1",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "stem": "面积比为什么是相似比平方？",
   "options": [
    "周长也平方",
    "规定",
    "看情况",
    "底和高都按相似比放大，面积乘两次"
   ],
   "answer": "底和高都按相似比放大，面积乘两次",
   "answerIndex": 3,
   "diagnoses": "错因：面积是二维量，两个方向都缩放。",
   "distractorDiagnoses": [
    "错因：面积是二维量，两个方向都缩放。",
    "错因：面积是二维量，两个方向都缩放。",
    "错因：面积是二维量，两个方向都缩放。",
    null
   ]
  },
  {
   "id": "pr-similar-prop-2",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "stem": "影子法测高的原理？",
   "options": [
    "影子等于高度",
    "光线垂直地面",
    "同一时刻太阳光平行，物高与影长成比例",
    "勾股定理"
   ],
   "answer": "同一时刻太阳光平行，物高与影长成比例",
   "answerIndex": 2,
   "diagnoses": "错因：靠相似三角形对应边成比例。",
   "distractorDiagnoses": [
    "错因：靠相似三角形对应边成比例。",
    "错因：靠相似三角形对应边成比例。",
    null,
    "错因：靠相似三角形对应边成比例。"
   ]
  },
  {
   "id": "pr-trig-1",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "stem": "sinA的值能大于1吗？",
   "options": [
    "能",
    "不能，对边小于斜边",
    "看三角形大小",
    "角大就能"
   ],
   "answer": "不能，对边小于斜边",
   "answerIndex": 1,
   "diagnoses": "错因：对边是直角边小于斜边，比值小于1。",
   "distractorDiagnoses": [
    "错因：对边是直角边小于斜边，比值小于1。",
    null,
    "错因：对边是直角边小于斜边，比值小于1。",
    "错因：对边是直角边小于斜边，比值小于1。"
   ]
  },
  {
   "id": "pr-trig-2",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "stem": "三角函数值与三角形大小有关吗？",
   "options": [
    "有关，看边长",
    "无关，只与角大小有关",
    "有关，三角形大值大",
    "无法确定"
   ],
   "answer": "无关，只与角大小有关",
   "answerIndex": 1,
   "diagnoses": "错因：相似三角形对应边比相同。",
   "distractorDiagnoses": [
    "错因：相似三角形对应边比相同。",
    null,
    "错因：相似三角形对应边比相同。",
    "错因：相似三角形对应边比相同。"
   ]
  },
  {
   "id": "pr-trig-special-1",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "stem": "sinA和cosA随角增大怎么变？",
   "options": [
    "sin减小cos增大",
    "都增大",
    "sin增大，cos减小",
    "都减小"
   ],
   "answer": "sin增大，cos减小",
   "answerIndex": 2,
   "diagnoses": "错因：对边变长邻边变短，比值一增一减。",
   "distractorDiagnoses": [
    "错因：对边变长邻边变短，比值一增一减。",
    "错因：对边变长邻边变短，比值一增一减。",
    null,
    "错因：对边变长邻边变短，比值一增一减。"
   ]
  },
  {
   "id": "pr-trig-special-2",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "stem": "tanA与sinA、cosA关系？",
   "options": [
    "tanA=sinA·cosA",
    "tanA=sinA/cosA",
    "tanA=cosA/sinA",
    "无关"
   ],
   "answer": "tanA=sinA/cosA",
   "answerIndex": 1,
   "diagnoses": "错因：对/邻=(对/斜)/(邻/斜)。",
   "distractorDiagnoses": [
    "错因：对/邻=(对/斜)/(邻/斜)。",
    null,
    "错因：对/邻=(对/斜)/(邻/斜)。",
    "错因：对/邻=(对/斜)/(邻/斜)。"
   ]
  },
  {
   "id": "pr-solve-rt-1",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "stem": "俯角和仰角有什么共同点？",
   "options": [
    "没有共同点",
    "都是与铅垂线夹角",
    "俯角大仰角小",
    "都是视线与水平线的夹角"
   ],
   "answer": "都是视线与水平线的夹角",
   "answerIndex": 3,
   "diagnoses": "错因：基准都是水平线，一个向上一个向下。",
   "distractorDiagnoses": [
    "错因：基准都是水平线，一个向上一个向下。",
    "错因：基准都是水平线，一个向上一个向下。",
    "错因：基准都是水平线，一个向上一个向下。",
    null
   ]
  },
  {
   "id": "pr-solve-rt-2",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "stem": "已知斜边和锐角求对边，用哪个函数？",
   "options": [
    "正切tan",
    "勾股",
    "余弦cos",
    "正弦sin"
   ],
   "answer": "正弦sin",
   "answerIndex": 3,
   "diagnoses": "错因：对边与斜边关系是正弦。",
   "distractorDiagnoses": [
    "错因：对边与斜边关系是正弦。",
    "错因：对边与斜边关系是正弦。",
    "错因：对边与斜边关系是正弦。",
    null
   ]
  },
  {
   "id": "pr-projection-1",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "stem": "平行投影和中心投影区别？",
   "options": [
    "没有区别",
    "中心投影是太阳光",
    "平行光线平行，中心光线交于一点",
    "平行投影影子大"
   ],
   "answer": "平行光线平行，中心光线交于一点",
   "answerIndex": 2,
   "diagnoses": "错因：光源是点还是无穷远决定投影类型。",
   "distractorDiagnoses": [
    "错因：光源是点还是无穷远决定投影类型。",
    "错因：光源是点还是无穷远决定投影类型。",
    null,
    "错因：光源是点还是无穷远决定投影类型。"
   ]
  },
  {
   "id": "pr-projection-2",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "stem": "同一时刻影长与物高关系？",
   "options": [
    "无关",
    "成正比例",
    "相等",
    "成反比例"
   ],
   "answer": "成正比例",
   "answerIndex": 1,
   "diagnoses": "错因：太阳光平行，构成相似三角形。",
   "distractorDiagnoses": [
    "错因：太阳光平行，构成相似三角形。",
    null,
    "错因：太阳光平行，构成相似三角形。",
    "错因：太阳光平行，构成相似三角形。"
   ]
  },
  {
   "id": "pr-views-1",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "stem": "左视图是从哪边看？",
   "options": [
    "右面",
    "上面",
    "正面",
    "几何体的左面"
   ],
   "answer": "几何体的左面",
   "answerIndex": 3,
   "diagnoses": "错因：左视图站在左边看，别与右视图混。",
   "distractorDiagnoses": [
    "错因：左视图站在左边看，别与右视图混。",
    "错因：左视图站在左边看，别与右视图混。",
    "错因：左视图站在左边看，别与右视图混。",
    null
   ]
  },
  {
   "id": "pr-views-2",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "stem": "俯视图能告诉我们什么？",
   "options": [
    "底面形状和长宽",
    "体积",
    "侧面形状",
    "高度"
   ],
   "answer": "底面形状和长宽",
   "answerIndex": 0,
   "diagnoses": "错因：俯视图看长宽，主左视图看高。",
   "distractorDiagnoses": [
    null,
    "错因：俯视图看长宽，主左视图看高。",
    "错因：俯视图看长宽，主左视图看高。",
    "错因：俯视图看长宽，主左视图看高。"
   ]
  },
  {
   "id": "pr-homothetic-1",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "stem": "位似中心有什么特点？",
   "options": [
    "对应点连线都经过它",
    "是图形顶点",
    "不存在",
    "在图形内部"
   ],
   "answer": "对应点连线都经过它",
   "answerIndex": 0,
   "diagnoses": "错因：位似中心是对应点连线的公共交点。",
   "distractorDiagnoses": [
    null,
    "错因：位似中心是对应点连线的公共交点。",
    "错因：位似中心是对应点连线的公共交点。",
    "错因：位似中心是对应点连线的公共交点。"
   ]
  },
  {
   "id": "pr-homothetic-2",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "stem": "位似比2，面积变成几倍？",
   "options": [
    "不变",
    "8倍",
    "2倍",
    "4倍"
   ],
   "answer": "4倍",
   "answerIndex": 3,
   "diagnoses": "错因：面积比是相似比平方。",
   "distractorDiagnoses": [
    "错因：面积比是相似比平方。",
    "错因：面积比是相似比平方。",
    "错因：面积比是相似比平方。",
    null
   ]
  }
 ],
 "deepdiveNodes": [
  {
   "id": "dd-number-line",
   "kpId": "mj-number-line",
   "knowledgePointId": "mj-number-line",
   "title": "数轴与相反数",
   "formula": "a的相反数是-a；a+b=0⇔a、b互为相反数",
   "definition": "数轴三要素是原点、正方向和单位长度，每个有理数都能在数轴上找到唯一的点。互为相反数的两个数到原点距离相等、方向相反，和为0。数轴上右边的数总比左边的数大。",
   "why": "相反数就是关于原点对称的点，所以到原点距离相等、符号相反，两数相加正好抵消为0。",
   "example": "-4的相反数是4，-4+4=0；数轴上两点关于原点对称。",
   "misconception": "-a不一定是负数：a为负时-a是正数，a为0时-a是0。",
   "secs": [
    [
     "定义",
     "数轴三要素是原点、正方向和单位长度，每个有理数都能在数轴上找到唯一的点。互为相反数的两个数到原点距离相等、方向相反，和为0。数轴上右边的数总比左边的数大。"
    ],
    [
     "为什么成立",
     "相反数就是关于原点对称的点，所以到原点距离相等、符号相反，两数相加正好抵消为0。"
    ],
    [
     "例子",
     "-4的相反数是4，-4+4=0；数轴上两点关于原点对称。"
    ],
    [
     "常见误解",
     "-a不一定是负数：a为负时-a是正数，a为0时-a是0。"
    ]
   ]
  },
  {
   "id": "dd-absolute",
   "kpId": "mj-absolute",
   "knowledgePointId": "mj-absolute",
   "title": "绝对值",
   "formula": "|a|=a(a≥0)；|a|=-a(a<0)",
   "definition": "绝对值表示数到原点的距离，所以永远非负。正数的绝对值是它本身，负数的绝对值是它的相反数，0的绝对值是0。比较两个负数时，绝对值大的反而小。",
   "why": "绝对值是距离，距离没有负的；负数在原点左边，离原点越远位置越靠左，所以绝对值越大数越小。",
   "example": "|-6|=6表示-6到原点6个单位；-6<-2，因为|-6|>|-2|。",
   "misconception": "|x|=5只写x=5，漏掉x=-5。",
   "secs": [
    [
     "定义",
     "绝对值表示数到原点的距离，所以永远非负。正数的绝对值是它本身，负数的绝对值是它的相反数，0的绝对值是0。比较两个负数时，绝对值大的反而小。"
    ],
    [
     "为什么成立",
     "绝对值是距离，距离没有负的；负数在原点左边，离原点越远位置越靠左，所以绝对值越大数越小。"
    ],
    [
     "例子",
     "|-6|=6表示-6到原点6个单位；-6<-2，因为|-6|>|-2|。"
    ],
    [
     "常见误解",
     "|x|=5只写x=5，漏掉x=-5。"
    ]
   ]
  },
  {
   "id": "dd-rational-addsub",
   "kpId": "mj-rational-addsub",
   "knowledgePointId": "mj-rational-addsub",
   "title": "有理数加减法",
   "formula": "a-b=a+(-b)",
   "definition": "同号相加取相同符号、绝对值相加；异号相加取绝对值较大数的符号、绝对值相减。减去一个数等于加上它的相反数，统一成加法后就能用加法法则。",
   "why": "减法是加法的逆运算，a-b就是找一个数加上b得a，这个数正是a+(-b)，所以减法统一成加相反数。",
   "example": "5-(-3)=5+3=8，可用8+(-3)=5检验。",
   "misconception": "异号相加把绝对值相加，如-7+12算成-19或19。",
   "secs": [
    [
     "定义",
     "同号相加取相同符号、绝对值相加；异号相加取绝对值较大数的符号、绝对值相减。减去一个数等于加上它的相反数，统一成加法后就能用加法法则。"
    ],
    [
     "为什么成立",
     "减法是加法的逆运算，a-b就是找一个数加上b得a，这个数正是a+(-b)，所以减法统一成加相反数。"
    ],
    [
     "例子",
     "5-(-3)=5+3=8，可用8+(-3)=5检验。"
    ],
    [
     "常见误解",
     "异号相加把绝对值相加，如-7+12算成-19或19。"
    ]
   ]
  },
  {
   "id": "dd-rational-muldiv",
   "kpId": "mj-rational-muldiv",
   "knowledgePointId": "mj-rational-muldiv",
   "title": "有理数乘除与乘方混合运算",
   "formula": "(-a)ⁿ：n偶为正，n奇为负",
   "definition": "乘除先定符号：同号得正、异号得负，再算绝对值；除以一个数等于乘它的倒数。乘方是相同因数连乘，负数的奇次幂为负、偶次幂为正。混合运算顺序：先乘方，再乘除，最后加减，有括号先算括号。",
   "why": "负负得正来自数轴上方向翻转两次回到原方向；连乘时每多一个负因数符号翻一次，所以奇偶决定符号。",
   "example": "(-2)⁴=16，(-2)³=-8；-2⁴=-16与(-2)⁴不同。",
   "misconception": "把(-3)²算成-9，或把乘方算成底数乘指数如2³=6。",
   "secs": [
    [
     "定义",
     "乘除先定符号：同号得正、异号得负，再算绝对值；除以一个数等于乘它的倒数。乘方是相同因数连乘，负数的奇次幂为负、偶次幂为正。混合运算顺序：先乘方，再乘除，最后加减，有括号先算括号。"
    ],
    [
     "为什么成立",
     "负负得正来自数轴上方向翻转两次回到原方向；连乘时每多一个负因数符号翻一次，所以奇偶决定符号。"
    ],
    [
     "例子",
     "(-2)⁴=16，(-2)³=-8；-2⁴=-16与(-2)⁴不同。"
    ],
    [
     "常见误解",
     "把(-3)²算成-9，或把乘方算成底数乘指数如2³=6。"
    ]
   ]
  },
  {
   "id": "dd-scientific",
   "kpId": "mj-scientific",
   "knowledgePointId": "mj-scientific",
   "title": "科学记数法与近似数",
   "formula": "a×10ⁿ（1≤|a|<10）",
   "definition": "科学记数法把数写成 a×10ⁿ，其中1≤|a|<10，n由小数点移动位数决定：大数n为正、小数n为负。近似数按四舍五入取到指定数位，精确到哪一位就保留到哪一位。",
   "why": "10ⁿ表示1后面n个0（或小数点移n位），把大数拆成一位整数部分乘10的幂，读数和比较都方便。",
   "example": "地球到太阳约1.5×10⁸千米，即150000000千米。",
   "misconception": "指数数错一位，或a不在1到10之间。",
   "secs": [
    [
     "定义",
     "科学记数法把数写成 a×10ⁿ，其中1≤|a|<10，n由小数点移动位数决定：大数n为正、小数n为负。近似数按四舍五入取到指定数位，精确到哪一位就保留到哪一位。"
    ],
    [
     "为什么成立",
     "10ⁿ表示1后面n个0（或小数点移n位），把大数拆成一位整数部分乘10的幂，读数和比较都方便。"
    ],
    [
     "例子",
     "地球到太阳约1.5×10⁸千米，即150000000千米。"
    ],
    [
     "常见误解",
     "指数数错一位，或a不在1到10之间。"
    ]
   ]
  },
  {
   "id": "dd-polynomial",
   "kpId": "mj-polynomial",
   "knowledgePointId": "mj-polynomial",
   "title": "整式与同类项",
   "formula": "同类项：字母同、指数同",
   "definition": "单项式是数与字母的积，系数是数字因数、次数是所有字母指数之和；多项式是几个单项式的和。所含字母相同、相同字母指数也相同的项叫同类项，与系数和字母顺序无关。",
   "why": "同类项表示同一种“单位”的量，如3个x²y加2个x²y才能合并；单位不同（指数不同）不能直接合并。",
   "example": "5ab²-2ab²=3ab²；5ab²与2a²b不能合并。",
   "misconception": "把系数当次数，或认为字母相同就是同类项。",
   "secs": [
    [
     "定义",
     "单项式是数与字母的积，系数是数字因数、次数是所有字母指数之和；多项式是几个单项式的和。所含字母相同、相同字母指数也相同的项叫同类项，与系数和字母顺序无关。"
    ],
    [
     "为什么成立",
     "同类项表示同一种“单位”的量，如3个x²y加2个x²y才能合并；单位不同（指数不同）不能直接合并。"
    ],
    [
     "例子",
     "5ab²-2ab²=3ab²；5ab²与2a²b不能合并。"
    ],
    [
     "常见误解",
     "把系数当次数，或认为字母相同就是同类项。"
    ]
   ]
  },
  {
   "id": "dd-poly-addsub",
   "kpId": "mj-poly-addsub",
   "knowledgePointId": "mj-poly-addsub",
   "title": "整式加减与去括号",
   "formula": "-(a-b)=-a+b",
   "definition": "合并同类项时系数相加减、字母和指数不变。去括号：括号前是正号各项不变号，是负号各项都变号。整式加减本质是去括号后合并同类项。",
   "why": "去括号就是乘法分配律：-(a-b)=(-1)(a-b)=-a+b，负号乘每一项所以每项变号。",
   "example": "-(x-4)=-x+4，可用x=10检验：-(6)=-6，-10+4=-6。",
   "misconception": "去括号只变第一项符号，后面项漏变。",
   "secs": [
    [
     "定义",
     "合并同类项时系数相加减、字母和指数不变。去括号：括号前是正号各项不变号，是负号各项都变号。整式加减本质是去括号后合并同类项。"
    ],
    [
     "为什么成立",
     "去括号就是乘法分配律：-(a-b)=(-1)(a-b)=-a+b，负号乘每一项所以每项变号。"
    ],
    [
     "例子",
     "-(x-4)=-x+4，可用x=10检验：-(6)=-6，-10+4=-6。"
    ],
    [
     "常见误解",
     "去括号只变第一项符号，后面项漏变。"
    ]
   ]
  },
  {
   "id": "dd-linear-eq",
   "kpId": "mj-linear-eq",
   "knowledgePointId": "mj-linear-eq",
   "title": "一元一次方程",
   "formula": "ax+b=0（a≠0）",
   "definition": "一元一次方程只含一个未知数、未知数次数为1。解方程靠等式性质：移项变号、去分母同乘公分母，最终化成 x=a。列方程应用题关键是找等量关系，设未知数后把文字关系翻译成等式。",
   "why": "等式像天平，两边同加同减同乘同除（非零）仍平衡；移项变号就是两边同加相反数的简写。",
   "example": "x+5=12两边同减5得x=7；写成移项x=12-5。",
   "misconception": "移项不变号，或去分母漏乘不含分母的项。",
   "secs": [
    [
     "定义",
     "一元一次方程只含一个未知数、未知数次数为1。解方程靠等式性质：移项变号、去分母同乘公分母，最终化成 x=a。列方程应用题关键是找等量关系，设未知数后把文字关系翻译成等式。"
    ],
    [
     "为什么成立",
     "等式像天平，两边同加同减同乘同除（非零）仍平衡；移项变号就是两边同加相反数的简写。"
    ],
    [
     "例子",
     "x+5=12两边同减5得x=7；写成移项x=12-5。"
    ],
    [
     "常见误解",
     "移项不变号，或去分母漏乘不含分母的项。"
    ]
   ]
  },
  {
   "id": "dd-segment-angle",
   "kpId": "mj-segment-angle",
   "knowledgePointId": "mj-segment-angle",
   "title": "线段与角",
   "formula": "互余和90°；互补和180°",
   "definition": "线段中点把线段分成相等的两段；两点之间线段最短。互余两角和为90°、互补两角和为180°；角平分线把角分成相等的两份。钟表上分针每分钟走6°、时针每分钟走0.5°。",
   "why": "中点、角平分线都是“等分”：整体被分成相等的两份，每份是整体的一半。",
   "example": "∠AOB=70°，OC平分它，则∠AOC=35°。",
   "misconception": "把余角补角记反，或钟表问题忘了时针也在动。",
   "secs": [
    [
     "定义",
     "线段中点把线段分成相等的两段；两点之间线段最短。互余两角和为90°、互补两角和为180°；角平分线把角分成相等的两份。钟表上分针每分钟走6°、时针每分钟走0.5°。"
    ],
    [
     "为什么成立",
     "中点、角平分线都是“等分”：整体被分成相等的两份，每份是整体的一半。"
    ],
    [
     "例子",
     "∠AOB=70°，OC平分它，则∠AOC=35°。"
    ],
    [
     "常见误解",
     "把余角补角记反，或钟表问题忘了时针也在动。"
    ]
   ]
  },
  {
   "id": "dd-intersect",
   "kpId": "mj-intersect",
   "knowledgePointId": "mj-intersect",
   "title": "相交线与垂线",
   "formula": "对顶角相等；垂线段最短",
   "definition": "两直线相交，对顶角相等、邻补角互补。垂直是相交的特殊情形，夹角90°；垂线段最短，点到直线的距离就是垂线段长度。同位角、内错角、同旁内角是两直线被第三条直线所截形成的角。",
   "why": "对顶角都与同一个邻角互补，所以彼此相等；垂线段是直角边、其他连线是斜边，所以最短。",
   "example": "∠1与∠3是对顶角，∠1+∠2=180°，∠3+∠2=180°，故∠1=∠3。",
   "misconception": "把邻补角当对顶角，或距离不画垂线段。",
   "secs": [
    [
     "定义",
     "两直线相交，对顶角相等、邻补角互补。垂直是相交的特殊情形，夹角90°；垂线段最短，点到直线的距离就是垂线段长度。同位角、内错角、同旁内角是两直线被第三条直线所截形成的角。"
    ],
    [
     "为什么成立",
     "对顶角都与同一个邻角互补，所以彼此相等；垂线段是直角边、其他连线是斜边，所以最短。"
    ],
    [
     "例子",
     "∠1与∠3是对顶角，∠1+∠2=180°，∠3+∠2=180°，故∠1=∠3。"
    ],
    [
     "常见误解",
     "把邻补角当对顶角，或距离不画垂线段。"
    ]
   ]
  },
  {
   "id": "dd-parallel",
   "kpId": "mj-parallel",
   "knowledgePointId": "mj-parallel",
   "title": "平行线判定与性质",
   "formula": "同位角相等⇔两直线平行",
   "definition": "判定平行：同位角相等、内错角相等、同旁内角互补，三者满足其一即可。性质反过来：两直线平行则同位角相等、内错角相等、同旁内角互补。判定是由角推平行，性质是由平行推角，方向不能混。",
   "why": "平行线被截时同位角位置对应、方向相同所以相等；内错角可由对顶角转化，同旁内角与同位角互补。",
   "example": "AB∥CD，∠EGB=70°，则同位角∠EHD=70°，同旁内角为110°。",
   "misconception": "同旁内角写成相等，或判定性质方向颠倒。",
   "secs": [
    [
     "定义",
     "判定平行：同位角相等、内错角相等、同旁内角互补，三者满足其一即可。性质反过来：两直线平行则同位角相等、内错角相等、同旁内角互补。判定是由角推平行，性质是由平行推角，方向不能混。"
    ],
    [
     "为什么成立",
     "平行线被截时同位角位置对应、方向相同所以相等；内错角可由对顶角转化，同旁内角与同位角互补。"
    ],
    [
     "例子",
     "AB∥CD，∠EGB=70°，则同位角∠EHD=70°，同旁内角为110°。"
    ],
    [
     "常见误解",
     "同旁内角写成相等，或判定性质方向颠倒。"
    ]
   ]
  },
  {
   "id": "dd-coord",
   "kpId": "mj-coord",
   "knowledgePointId": "mj-coord",
   "title": "平面直角坐标系",
   "formula": "点P(x,y)：先横坐标后纵坐标",
   "definition": "平面直角坐标系由两条互相垂直的数轴组成，点用有序数对(x,y)表示，先横后纵。各象限符号：一(+,+)、二(-,+)、三(-,-)、四(+,-)；坐标轴上的点不属于任何象限。点到x轴距离是|y|，到y轴距离是|x|。",
   "why": "两条数轴把平面分成四块，横纵坐标符号组合决定象限；平移只改变对应坐标。",
   "example": "点(-1,-2)在第三象限；向右移2得(1,-2)。",
   "misconception": "横纵坐标写反，或把轴上点归入象限。",
   "secs": [
    [
     "定义",
     "平面直角坐标系由两条互相垂直的数轴组成，点用有序数对(x,y)表示，先横后纵。各象限符号：一(+,+)、二(-,+)、三(-,-)、四(+,-)；坐标轴上的点不属于任何象限。点到x轴距离是|y|，到y轴距离是|x|。"
    ],
    [
     "为什么成立",
     "两条数轴把平面分成四块，横纵坐标符号组合决定象限；平移只改变对应坐标。"
    ],
    [
     "例子",
     "点(-1,-2)在第三象限；向右移2得(1,-2)。"
    ],
    [
     "常见误解",
     "横纵坐标写反，或把轴上点归入象限。"
    ]
   ]
  },
  {
   "id": "dd-system",
   "kpId": "mj-system",
   "knowledgePointId": "mj-system",
   "title": "二元一次方程组解法",
   "formula": "消元：代入法 / 加减法",
   "definition": "二元一次方程组含两个未知数、每个方程次数为1。解法核心是消元：代入消元把一个未知数用另一个表示， 加减消元把两式相加减消去一个未知数。解是同时满足两个方程的一对值。",
   "why": "消元把二元变一元，回到会解的一元一次方程；代入和加减都是等式性质的应用。",
   "example": "x+y=6，x-y=2相加得2x=8，x=4，y=2。",
   "misconception": "消元时符号出错，或求出一个未知数就停。",
   "secs": [
    [
     "定义",
     "二元一次方程组含两个未知数、每个方程次数为1。解法核心是消元：代入消元把一个未知数用另一个表示， 加减消元把两式相加减消去一个未知数。解是同时满足两个方程的一对值。"
    ],
    [
     "为什么成立",
     "消元把二元变一元，回到会解的一元一次方程；代入和加减都是等式性质的应用。"
    ],
    [
     "例子",
     "x+y=6，x-y=2相加得2x=8，x=4，y=2。"
    ],
    [
     "常见误解",
     "消元时符号出错，或求出一个未知数就停。"
    ]
   ]
  },
  {
   "id": "dd-system-app",
   "kpId": "mj-system-app",
   "knowledgePointId": "mj-system-app",
   "title": "二元一次方程组应用",
   "formula": "两个未知数需要两个等量关系",
   "definition": "应用题设两个未知数，找两个等量关系列方程组。常见关系：总价=单价×数量、路程=速度×时间、总量=各部分之和。列式前先分清每个未知数代表什么，单位要统一。",
   "why": "现实问题里两个量互相牵制，两个等量关系正好锁定两个未知数，方程组就是把关系翻译成数学语言。",
   "example": "鸡兔同笼：头数一个关系、脚数一个关系，列组求解。",
   "misconception": "等量关系找不全，或单位不统一就列式。",
   "secs": [
    [
     "定义",
     "应用题设两个未知数，找两个等量关系列方程组。常见关系：总价=单价×数量、路程=速度×时间、总量=各部分之和。列式前先分清每个未知数代表什么，单位要统一。"
    ],
    [
     "为什么成立",
     "现实问题里两个量互相牵制，两个等量关系正好锁定两个未知数，方程组就是把关系翻译成数学语言。"
    ],
    [
     "例子",
     "鸡兔同笼：头数一个关系、脚数一个关系，列组求解。"
    ],
    [
     "常见误解",
     "等量关系找不全，或单位不统一就列式。"
    ]
   ]
  },
  {
   "id": "dd-inequality",
   "kpId": "mj-inequality",
   "knowledgePointId": "mj-inequality",
   "title": "一元一次不等式",
   "formula": "乘除负数，不等号变向",
   "definition": "不等式性质：两边同加减同一个数方向不变；同乘除正数方向不变，同乘除负数方向改变。解集在数轴上表示：大于向右、小于向左，含等号实心、不含空心。",
   "why": "乘负数相当于数轴翻转，左右顺序颠倒，所以不等号变向；加减只是平移，顺序不变。",
   "example": "2<3，同乘-1得-2>-3；同加5得7<8。",
   "misconception": "乘除负数忘变向，是最常见的错。",
   "secs": [
    [
     "定义",
     "不等式性质：两边同加减同一个数方向不变；同乘除正数方向不变，同乘除负数方向改变。解集在数轴上表示：大于向右、小于向左，含等号实心、不含空心。"
    ],
    [
     "为什么成立",
     "乘负数相当于数轴翻转，左右顺序颠倒，所以不等号变向；加减只是平移，顺序不变。"
    ],
    [
     "例子",
     "2<3，同乘-1得-2>-3；同加5得7<8。"
    ],
    [
     "常见误解",
     "乘除负数忘变向，是最常见的错。"
    ]
   ]
  },
  {
   "id": "dd-real",
   "kpId": "mj-real",
   "knowledgePointId": "mj-real",
   "title": "实数：平方根与立方根",
   "formula": "√a≥0（a≥0）；∛a与a同号",
   "definition": "平方根：正数有两个互为相反数的平方根，0的平方根是0，负数没有平方根；算术平方根取非负那个。立方根：每个数都有唯一立方根，符号与原数相同。有理数和无理数统称实数，与数轴上的点一一对应。",
   "why": "平方会把正负号抹掉，所以正数的平方根成对出现、负数没有；立方保留符号，所以立方根唯一且同号。",
   "example": "√25=5，25的平方根±5；∛(-8)=-2。",
   "misconception": "√a写成±，或认为负数有平方根。",
   "secs": [
    [
     "定义",
     "平方根：正数有两个互为相反数的平方根，0的平方根是0，负数没有平方根；算术平方根取非负那个。立方根：每个数都有唯一立方根，符号与原数相同。有理数和无理数统称实数，与数轴上的点一一对应。"
    ],
    [
     "为什么成立",
     "平方会把正负号抹掉，所以正数的平方根成对出现、负数没有；立方保留符号，所以立方根唯一且同号。"
    ],
    [
     "例子",
     "√25=5，25的平方根±5；∛(-8)=-2。"
    ],
    [
     "常见误解",
     "√a写成±，或认为负数有平方根。"
    ]
   ]
  },
  {
   "id": "dd-data1",
   "kpId": "mj-data1",
   "knowledgePointId": "mj-data1",
   "title": "数据的收集、整理与描述",
   "formula": "频率=频数/总数",
   "definition": "全面调查适合数量少、要求准的情形；抽样调查适合数量大或有破坏性的情形，样本要有代表性。频数是落入某组的数据个数，频率=频数÷总数。直方图用条形高度表示频数，组距和组数要选得合适。",
   "why": "抽样用部分推整体，前提是样本像总体；频率把频数标准化，不同总数也能比较。",
   "example": "两班喜欢足球人数15和18，总数不同时比频率才公平。",
   "misconception": "频率算成频数，或样本只选方便的人群。",
   "secs": [
    [
     "定义",
     "全面调查适合数量少、要求准的情形；抽样调查适合数量大或有破坏性的情形，样本要有代表性。频数是落入某组的数据个数，频率=频数÷总数。直方图用条形高度表示频数，组距和组数要选得合适。"
    ],
    [
     "为什么成立",
     "抽样用部分推整体，前提是样本像总体；频率把频数标准化，不同总数也能比较。"
    ],
    [
     "例子",
     "两班喜欢足球人数15和18，总数不同时比频率才公平。"
    ],
    [
     "常见误解",
     "频率算成频数，或样本只选方便的人群。"
    ]
   ]
  },
  {
   "id": "dd-translation",
   "kpId": "mj-translation",
   "knowledgePointId": "mj-translation",
   "title": "平移",
   "formula": "(x,y)→(x+a,y+b)",
   "definition": "平移是图形沿直线方向移动，形状大小不变，对应点连线平行且相等。坐标变化：向右横坐标加、向左减，向上纵坐标加、向下减。平移前后对应角相等、对应线段相等。",
   "why": "平移让每个点移动相同方向和距离，所以图形整体搬家，内部关系全部保留。",
   "example": "(0,0)右移2上移1得(2,1)，图形上每点都这样移。",
   "misconception": "横纵坐标变化方向弄反。",
   "secs": [
    [
     "定义",
     "平移是图形沿直线方向移动，形状大小不变，对应点连线平行且相等。坐标变化：向右横坐标加、向左减，向上纵坐标加、向下减。平移前后对应角相等、对应线段相等。"
    ],
    [
     "为什么成立",
     "平移让每个点移动相同方向和距离，所以图形整体搬家，内部关系全部保留。"
    ],
    [
     "例子",
     "(0,0)右移2上移1得(2,1)，图形上每点都这样移。"
    ],
    [
     "常见误解",
     "横纵坐标变化方向弄反。"
    ]
   ]
  },
  {
   "id": "dd-triangle",
   "kpId": "mj-triangle",
   "knowledgePointId": "mj-triangle",
   "title": "三角形边角关系",
   "formula": "∠A+∠B+∠C=180°；a+b>c",
   "definition": "三角形任意两边之和大于第三边，两边之差小于第三边。内角和180°，外角等于与它不相邻的两个内角之和。三角形的高、中线、角平分线都是线段；重心是中线交点。",
   "why": "两点之间线段最短，所以两边之和必大于第三边；过顶点作平行线可把三内角拼成平角得180°。",
   "example": "3、4、5满足3+4>5；2、3、5中2+3=5不能成三角形。",
   "misconception": "三边关系只验一组，或等腰三角形不分类讨论。",
   "secs": [
    [
     "定义",
     "三角形任意两边之和大于第三边，两边之差小于第三边。内角和180°，外角等于与它不相邻的两个内角之和。三角形的高、中线、角平分线都是线段；重心是中线交点。"
    ],
    [
     "为什么成立",
     "两点之间线段最短，所以两边之和必大于第三边；过顶点作平行线可把三内角拼成平角得180°。"
    ],
    [
     "例子",
     "3、4、5满足3+4>5；2、3、5中2+3=5不能成三角形。"
    ],
    [
     "常见误解",
     "三边关系只验一组，或等腰三角形不分类讨论。"
    ]
   ]
  },
  {
   "id": "dd-congruent",
   "kpId": "mj-congruent",
   "knowledgePointId": "mj-congruent",
   "title": "全等三角形判定",
   "formula": "SSS/SAS/ASA/AAS/HL",
   "definition": "全等三角形对应边相等、对应角相等。判定方法：SSS、SAS、ASA、AAS，以及直角三角形的HL。SSA和AAA不能判定全等：SSA形状不唯一，AAA只能定形状不能定大小。",
   "why": "判定条件必须能唯一确定三角形：三边、两边夹角、两角一边都锁定形状大小，SSA和AAA则不能。",
   "example": "边长3、4、5的三角形形状唯一（SSS），放大到6、8、10角不变但不全等。",
   "misconception": "用SSA或AAA证全等，或对应关系写错。",
   "secs": [
    [
     "定义",
     "全等三角形对应边相等、对应角相等。判定方法：SSS、SAS、ASA、AAS，以及直角三角形的HL。SSA和AAA不能判定全等：SSA形状不唯一，AAA只能定形状不能定大小。"
    ],
    [
     "为什么成立",
     "判定条件必须能唯一确定三角形：三边、两边夹角、两角一边都锁定形状大小，SSA和AAA则不能。"
    ],
    [
     "例子",
     "边长3、4、5的三角形形状唯一（SSS），放大到6、8、10角不变但不全等。"
    ],
    [
     "常见误解",
     "用SSA或AAA证全等，或对应关系写错。"
    ]
   ]
  },
  {
   "id": "dd-axial",
   "kpId": "mj-axial",
   "knowledgePointId": "mj-axial",
   "title": "轴对称",
   "formula": "垂直平分线：PA=PB",
   "definition": "轴对称图形沿对称轴折叠后两部分重合，对应点连线被对称轴垂直平分。线段的垂直平分线上的点到线段两端距离相等；角平分线上的点到角两边距离相等。坐标中关于x轴对称纵坐标变号，关于y轴对称横坐标变号。",
   "why": "折叠重合意味着对应点到对称轴距离相等、连线垂直于轴，所以对称轴是对应点连线的垂直平分线。",
   "example": "点(2,3)关于x轴对称点(2,-3)，两点连线被x轴垂直平分。",
   "misconception": "对称坐标变号弄反，或把中心对称当轴对称。",
   "secs": [
    [
     "定义",
     "轴对称图形沿对称轴折叠后两部分重合，对应点连线被对称轴垂直平分。线段的垂直平分线上的点到线段两端距离相等；角平分线上的点到角两边距离相等。坐标中关于x轴对称纵坐标变号，关于y轴对称横坐标变号。"
    ],
    [
     "为什么成立",
     "折叠重合意味着对应点到对称轴距离相等、连线垂直于轴，所以对称轴是对应点连线的垂直平分线。"
    ],
    [
     "例子",
     "点(2,3)关于x轴对称点(2,-3)，两点连线被x轴垂直平分。"
    ],
    [
     "常见误解",
     "对称坐标变号弄反，或把中心对称当轴对称。"
    ]
   ]
  },
  {
   "id": "dd-isosceles",
   "kpId": "mj-isosceles",
   "knowledgePointId": "mj-isosceles",
   "title": "等腰与等边三角形",
   "formula": "等边对等角；三线合一",
   "definition": "等腰三角形两底角相等（等边对等角），顶角平分线、底边中线、底边高三线合一。等边三角形三边相等、三角都是60°；有一个角60°的等腰三角形是等边三角形。直角三角形斜边中线等于斜边一半。",
   "why": "等腰三角形沿顶角平分线折叠两腰重合，所以底角相等、三线合一；等边是特殊的等腰。",
   "example": "AB=AC，∠A=40°，则∠B=∠C=70°，底边中线也是高。",
   "misconception": "等腰角度不分类，或把任意角60°当等边。",
   "secs": [
    [
     "定义",
     "等腰三角形两底角相等（等边对等角），顶角平分线、底边中线、底边高三线合一。等边三角形三边相等、三角都是60°；有一个角60°的等腰三角形是等边三角形。直角三角形斜边中线等于斜边一半。"
    ],
    [
     "为什么成立",
     "等腰三角形沿顶角平分线折叠两腰重合，所以底角相等、三线合一；等边是特殊的等腰。"
    ],
    [
     "例子",
     "AB=AC，∠A=40°，则∠B=∠C=70°，底边中线也是高。"
    ],
    [
     "常见误解",
     "等腰角度不分类，或把任意角60°当等边。"
    ]
   ]
  },
  {
   "id": "dd-power",
   "kpId": "mj-power",
   "knowledgePointId": "mj-power",
   "title": "幂的运算",
   "formula": "aᵐ·aⁿ=aᵐ⁺ⁿ；(aᵐ)ⁿ=aᵐⁿ",
   "definition": "同底数幂相乘指数相加、相除指数相减；幂的乘方指数相乘；积的乘方等于各因式乘方的积。零指数幂a⁰=1（a≠0），负指数幂a⁻ⁿ=1/aⁿ。关键是分清是相乘还是乘方。",
   "why": "幂是连乘的简写：a³·a⁴是3个a乘4个a共7个a；(a²)³是3组每组2个a共6个a。",
   "example": "x⁵÷x²=x³，因为约去2个x剩3个x。",
   "misconception": "指数该加时乘、该乘时加，或积的乘方漏掉系数。",
   "secs": [
    [
     "定义",
     "同底数幂相乘指数相加、相除指数相减；幂的乘方指数相乘；积的乘方等于各因式乘方的积。零指数幂a⁰=1（a≠0），负指数幂a⁻ⁿ=1/aⁿ。关键是分清是相乘还是乘方。"
    ],
    [
     "为什么成立",
     "幂是连乘的简写：a³·a⁴是3个a乘4个a共7个a；(a²)³是3组每组2个a共6个a。"
    ],
    [
     "例子",
     "x⁵÷x²=x³，因为约去2个x剩3个x。"
    ],
    [
     "常见误解",
     "指数该加时乘、该乘时加，或积的乘方漏掉系数。"
    ]
   ]
  },
  {
   "id": "dd-poly-mul",
   "kpId": "mj-poly-mul",
   "knowledgePointId": "mj-poly-mul",
   "title": "整式乘法",
   "formula": "(a+b)(c+d)=ac+ad+bc+bd",
   "definition": "单项式乘多项式用分配律乘每一项；多项式乘多项式每一项乘另一多项式每一项再合并同类项。符号和指数都要逐项算清，漏乘是最常见错误。",
   "why": "多项式乘法是分配律的反复使用：把一个多项式看成整体逐项分配，最终每项乘每项。",
   "example": "(x+1)(x+2)=x(x+2)+1(x+2)=x²+3x+2。",
   "misconception": "漏乘中间项，或负号乘错。",
   "secs": [
    [
     "定义",
     "单项式乘多项式用分配律乘每一项；多项式乘多项式每一项乘另一多项式每一项再合并同类项。符号和指数都要逐项算清，漏乘是最常见错误。"
    ],
    [
     "为什么成立",
     "多项式乘法是分配律的反复使用：把一个多项式看成整体逐项分配，最终每项乘每项。"
    ],
    [
     "例子",
     "(x+1)(x+2)=x(x+2)+1(x+2)=x²+3x+2。"
    ],
    [
     "常见误解",
     "漏乘中间项，或负号乘错。"
    ]
   ]
  },
  {
   "id": "dd-formula",
   "kpId": "mj-formula",
   "knowledgePointId": "mj-formula",
   "title": "乘法公式",
   "formula": "(a+b)(a-b)=a²-b²；(a±b)²=a²±2ab+b²",
   "definition": "平方差公式(a+b)(a-b)=a²-b²，中间项抵消。完全平方公式(a±b)²=a²±2ab+b²，中间项是两数乘积的2倍。认清公式结构：平方差是和乘差，完全平方是同式平方。",
   "why": "(a+b)²=(a+b)(a+b)逐项乘得a²+2ab+b²；(a+b)(a-b)中间项-ab与+ab抵消只剩平方差。",
   "example": "(x+3)²=x²+6x+9，可用x=1检验：16=1+6+9。",
   "misconception": "(a+b)²漏2ab，或平方差符号写反。",
   "secs": [
    [
     "定义",
     "平方差公式(a+b)(a-b)=a²-b²，中间项抵消。完全平方公式(a±b)²=a²±2ab+b²，中间项是两数乘积的2倍。认清公式结构：平方差是和乘差，完全平方是同式平方。"
    ],
    [
     "为什么成立",
     "(a+b)²=(a+b)(a+b)逐项乘得a²+2ab+b²；(a+b)(a-b)中间项-ab与+ab抵消只剩平方差。"
    ],
    [
     "例子",
     "(x+3)²=x²+6x+9，可用x=1检验：16=1+6+9。"
    ],
    [
     "常见误解",
     "(a+b)²漏2ab，或平方差符号写反。"
    ]
   ]
  },
  {
   "id": "dd-factor",
   "kpId": "mj-factor",
   "knowledgePointId": "mj-factor",
   "title": "因式分解",
   "formula": "提公因式→套公式→查彻底",
   "definition": "因式分解是把多项式写成几个整式乘积，与整式乘法互逆。步骤：先提公因式，再套公式（平方差、完全平方），最后检查每个因式还能否再分。分解要彻底，结果必须是乘积形式。",
   "why": "因式分解是乘法的逆运算，展开能还原就说明分解正确；提公因式是分配律的逆用。",
   "example": "2(x+2)(x-2)=2(x²-4)=2x²-8，展开还原验证。",
   "misconception": "分解不彻底，或结果写成和的形式不是乘积。",
   "secs": [
    [
     "定义",
     "因式分解是把多项式写成几个整式乘积，与整式乘法互逆。步骤：先提公因式，再套公式（平方差、完全平方），最后检查每个因式还能否再分。分解要彻底，结果必须是乘积形式。"
    ],
    [
     "为什么成立",
     "因式分解是乘法的逆运算，展开能还原就说明分解正确；提公因式是分配律的逆用。"
    ],
    [
     "例子",
     "2(x+2)(x-2)=2(x²-4)=2x²-8，展开还原验证。"
    ],
    [
     "常见误解",
     "分解不彻底，或结果写成和的形式不是乘积。"
    ]
   ]
  },
  {
   "id": "dd-fraction",
   "kpId": "mj-fraction",
   "knowledgePointId": "mj-fraction",
   "title": "分式概念与运算",
   "formula": "分母≠0；通分加减，约分乘除",
   "definition": "分式是分母含字母的式子，分母不能为0。分式基本性质：分子分母同乘除同一个不为0的整式，值不变，约分通分都靠它。加减先通分，乘除先约分，结果要化成最简分式。",
   "why": "分式就是除法，分母为0除法无意义；分子分母同乘除相当于乘1，值不变。",
   "example": "(x²-9)/(x-3)=x+3（x≠3），约去公因式x-3。",
   "misconception": "约分约加数，或分式为零忘验分母。",
   "secs": [
    [
     "定义",
     "分式是分母含字母的式子，分母不能为0。分式基本性质：分子分母同乘除同一个不为0的整式，值不变，约分通分都靠它。加减先通分，乘除先约分，结果要化成最简分式。"
    ],
    [
     "为什么成立",
     "分式就是除法，分母为0除法无意义；分子分母同乘除相当于乘1，值不变。"
    ],
    [
     "例子",
     "(x²-9)/(x-3)=x+3（x≠3），约去公因式x-3。"
    ],
    [
     "常见误解",
     "约分约加数，或分式为零忘验分母。"
    ]
   ]
  },
  {
   "id": "dd-fraction-eq",
   "kpId": "mj-fraction-eq",
   "knowledgePointId": "mj-fraction-eq",
   "title": "分式方程",
   "formula": "去分母→解整式方程→验增根",
   "definition": "分式方程分母含未知数，解法是去分母化为整式方程。去分母时每一项都要乘最简公分母。求出的解必须检验：代入最简公分母，为0的是增根要舍去。",
   "why": "去分母是两边同乘公分母，但公分母含未知数可能为0，此时变形不等价，所以必须验根。",
   "example": "1/(x-1)=2/(x-1)去分母得1=2无解，说明原方程无解。",
   "misconception": "不验根，或去分母漏乘常数项。",
   "secs": [
    [
     "定义",
     "分式方程分母含未知数，解法是去分母化为整式方程。去分母时每一项都要乘最简公分母。求出的解必须检验：代入最简公分母，为0的是增根要舍去。"
    ],
    [
     "为什么成立",
     "去分母是两边同乘公分母，但公分母含未知数可能为0，此时变形不等价，所以必须验根。"
    ],
    [
     "例子",
     "1/(x-1)=2/(x-1)去分母得1=2无解，说明原方程无解。"
    ],
    [
     "常见误解",
     "不验根，或去分母漏乘常数项。"
    ]
   ]
  },
  {
   "id": "dd-radical",
   "kpId": "mj-radical",
   "knowledgePointId": "mj-radical",
   "title": "二次根式",
   "formula": "√a≥0；(√a)²=a；√(a²)=|a|",
   "definition": "形如√a（a≥0）的式子叫二次根式，被开方数必须非负。性质：(√a)²=a，√(a²)=|a|。乘除：√a·√b=√(ab)，加减先化简成最简二次根式再合并同类二次根式。",
   "why": "√a是平方等于a的非负数，所以(√a)²=a；√(a²)要取非负结果即|a|。",
   "example": "√50=5√2；√((-4)²)=4。",
   "misconception": "√(a²)写成a漏绝对值，或根式直接相加。",
   "secs": [
    [
     "定义",
     "形如√a（a≥0）的式子叫二次根式，被开方数必须非负。性质：(√a)²=a，√(a²)=|a|。乘除：√a·√b=√(ab)，加减先化简成最简二次根式再合并同类二次根式。"
    ],
    [
     "为什么成立",
     "√a是平方等于a的非负数，所以(√a)²=a；√(a²)要取非负结果即|a|。"
    ],
    [
     "例子",
     "√50=5√2；√((-4)²)=4。"
    ],
    [
     "常见误解",
     "√(a²)写成a漏绝对值，或根式直接相加。"
    ]
   ]
  },
  {
   "id": "dd-pythagoras",
   "kpId": "mj-pythagoras",
   "knowledgePointId": "mj-pythagoras",
   "title": "勾股定理",
   "formula": "a²+b²=c²（c为斜边）",
   "definition": "直角三角形两直角边a、b的平方和等于斜边c的平方。已知两边求第三边：求斜边用加、求直角边用减。常见勾股数3-4-5、6-8-10、5-12-13的倍数也成立。",
   "why": "可用面积法证明：四个全等直角三角形拼成大正方形，面积关系推出a²+b²=c²。",
   "example": "3²+4²=5²；5-12-13也是勾股数。",
   "misconception": "斜边直角边代反，或把平方关系算成直接相加。",
   "secs": [
    [
     "定义",
     "直角三角形两直角边a、b的平方和等于斜边c的平方。已知两边求第三边：求斜边用加、求直角边用减。常见勾股数3-4-5、6-8-10、5-12-13的倍数也成立。"
    ],
    [
     "为什么成立",
     "可用面积法证明：四个全等直角三角形拼成大正方形，面积关系推出a²+b²=c²。"
    ],
    [
     "例子",
     "3²+4²=5²；5-12-13也是勾股数。"
    ],
    [
     "常见误解",
     "斜边直角边代反，或把平方关系算成直接相加。"
    ]
   ]
  },
  {
   "id": "dd-pyth-converse",
   "kpId": "mj-pyth-converse",
   "knowledgePointId": "mj-pyth-converse",
   "title": "勾股定理逆定理与应用",
   "formula": "a²+b²=c²⇒直角三角形",
   "definition": "若三角形三边满足a²+b²=c²，则它是直角三角形，c所对角是直角。判断时先找最长边，比较最长边平方与另两边平方和：相等直角、大于钝角、小于锐角。实际问题常构造直角三角形。",
   "why": "边长关系决定角的大小：最长边相对越长，对角张得越大，临界情形就是直角。",
   "example": "3、4、6：9+16=25<36，钝角三角形。",
   "misconception": "不找最长边就套公式。",
   "secs": [
    [
     "定义",
     "若三角形三边满足a²+b²=c²，则它是直角三角形，c所对角是直角。判断时先找最长边，比较最长边平方与另两边平方和：相等直角、大于钝角、小于锐角。实际问题常构造直角三角形。"
    ],
    [
     "为什么成立",
     "边长关系决定角的大小：最长边相对越长，对角张得越大，临界情形就是直角。"
    ],
    [
     "例子",
     "3、4、6：9+16=25<36，钝角三角形。"
    ],
    [
     "常见误解",
     "不找最长边就套公式。"
    ]
   ]
  },
  {
   "id": "dd-parallelogram",
   "kpId": "mj-parallelogram",
   "knowledgePointId": "mj-parallelogram",
   "title": "平行四边形",
   "formula": "对边平行相等；对角线互相平分",
   "definition": "平行四边形对边平行且相等、对角相等、邻角互补、对角线互相平分。判定：两组对边分别平行或相等、一组对边平行且相等、对角线互相平分。三角形中位线平行于第三边且等于它的一半。",
   "why": "对边平行用内错角相等可证对边相等；对角线交点由全等三角形证得平分。",
   "example": "ABCD中AB∥CD、AD∥BC，则AB=CD、∠A=∠C。",
   "misconception": "判定条件张冠李戴，或对角线性质与矩形菱形混。",
   "secs": [
    [
     "定义",
     "平行四边形对边平行且相等、对角相等、邻角互补、对角线互相平分。判定：两组对边分别平行或相等、一组对边平行且相等、对角线互相平分。三角形中位线平行于第三边且等于它的一半。"
    ],
    [
     "为什么成立",
     "对边平行用内错角相等可证对边相等；对角线交点由全等三角形证得平分。"
    ],
    [
     "例子",
     "ABCD中AB∥CD、AD∥BC，则AB=CD、∠A=∠C。"
    ],
    [
     "常见误解",
     "判定条件张冠李戴，或对角线性质与矩形菱形混。"
    ]
   ]
  },
  {
   "id": "dd-special-quad",
   "kpId": "mj-special-quad",
   "knowledgePointId": "mj-special-quad",
   "title": "矩形、菱形与正方形",
   "formula": "矩形对角线相等；菱形对角线垂直",
   "definition": "矩形是有一个直角的平行四边形，对角线相等。菱形是邻边相等的平行四边形，对角线互相垂直且平分对角。正方形兼具两者全部性质。判定要先是平行四边形再加特殊条件，或用对角线条件。",
   "why": "矩形直角使对角线成为两个全等直角三角形斜边故相等；菱形四边相等使对角线是垂直平分线。",
   "example": "正方形对角线相等、垂直、互相平分，三条全占。",
   "misconception": "特殊四边形性质互相串，或判定少平行四边形前提。",
   "secs": [
    [
     "定义",
     "矩形是有一个直角的平行四边形，对角线相等。菱形是邻边相等的平行四边形，对角线互相垂直且平分对角。正方形兼具两者全部性质。判定要先是平行四边形再加特殊条件，或用对角线条件。"
    ],
    [
     "为什么成立",
     "矩形直角使对角线成为两个全等直角三角形斜边故相等；菱形四边相等使对角线是垂直平分线。"
    ],
    [
     "例子",
     "正方形对角线相等、垂直、互相平分，三条全占。"
    ],
    [
     "常见误解",
     "特殊四边形性质互相串，或判定少平行四边形前提。"
    ]
   ]
  },
  {
   "id": "dd-function",
   "kpId": "mj-function",
   "knowledgePointId": "mj-function",
   "title": "函数概念",
   "formula": "每个x对应唯一y",
   "definition": "函数描述两个变量的对应关系：自变量每取一个值，函数值都有唯一确定的值与之对应。表示方法有解析式、列表、图象。自变量取值范围要使式子有意义：分母非零、被开方数非负，实际问题还要符合实际。",
   "why": "函数是确定性对应：输入定了输出就定了，这样才能用它预测和建模。",
   "example": "y=x²是函数（每个x一个y），x=y²不是（一个x两个y）。",
   "misconception": "忽视唯一对应，或自变量范围漏条件。",
   "secs": [
    [
     "定义",
     "函数描述两个变量的对应关系：自变量每取一个值，函数值都有唯一确定的值与之对应。表示方法有解析式、列表、图象。自变量取值范围要使式子有意义：分母非零、被开方数非负，实际问题还要符合实际。"
    ],
    [
     "为什么成立",
     "函数是确定性对应：输入定了输出就定了，这样才能用它预测和建模。"
    ],
    [
     "例子",
     "y=x²是函数（每个x一个y），x=y²不是（一个x两个y）。"
    ],
    [
     "常见误解",
     "忽视唯一对应，或自变量范围漏条件。"
    ]
   ]
  },
  {
   "id": "dd-linear-fn",
   "kpId": "mj-linear-fn",
   "knowledgePointId": "mj-linear-fn",
   "title": "一次函数图象与性质",
   "formula": "y=kx+b（k≠0）",
   "definition": "一次函数y=kx+b（k≠0）图象是直线，k决定增减：k>0时y随x增大而增大，k<0时减小。b是与y轴交点纵坐标。求解析式用待定系数法：设式、代点、解方程组。",
   "why": "k是x每增加1时y的变化量，符号决定升降；b是x=0时的起点高度。",
   "example": "y=2x+1：x增加1，y增加2；过点(0,1)。",
   "misconception": "k、b作用记反，或增减性说反。",
   "secs": [
    [
     "定义",
     "一次函数y=kx+b（k≠0）图象是直线，k决定增减：k>0时y随x增大而增大，k<0时减小。b是与y轴交点纵坐标。求解析式用待定系数法：设式、代点、解方程组。"
    ],
    [
     "为什么成立",
     "k是x每增加1时y的变化量，符号决定升降；b是x=0时的起点高度。"
    ],
    [
     "例子",
     "y=2x+1：x增加1，y增加2；过点(0,1)。"
    ],
    [
     "常见误解",
     "k、b作用记反，或增减性说反。"
    ]
   ]
  },
  {
   "id": "dd-linear-app",
   "kpId": "mj-linear-app",
   "knowledgePointId": "mj-linear-app",
   "title": "一次函数应用与方程不等式联系",
   "formula": "交点=方程组解；y=0⇔方程解",
   "definition": "一次函数与方程、不等式相通：y=0的x是方程的解，y>0的x范围是不等式解集。两直线交点坐标是对应方程组的解。应用题先找变量关系设解析式，再用已知条件求参数。",
   "why": "方程问y等于几时x是多少，不等式问y在某范围时x在哪，图象把三者统一起来。",
   "example": "y=x-2图象交x轴于2，x>2时y>0，x<2时y<0。",
   "misconception": "函数方程不等式割裂看，不会用图象读解集。",
   "secs": [
    [
     "定义",
     "一次函数与方程、不等式相通：y=0的x是方程的解，y>0的x范围是不等式解集。两直线交点坐标是对应方程组的解。应用题先找变量关系设解析式，再用已知条件求参数。"
    ],
    [
     "为什么成立",
     "方程问y等于几时x是多少，不等式问y在某范围时x在哪，图象把三者统一起来。"
    ],
    [
     "例子",
     "y=x-2图象交x轴于2，x>2时y>0，x<2时y<0。"
    ],
    [
     "常见误解",
     "函数方程不等式割裂看，不会用图象读解集。"
    ]
   ]
  },
  {
   "id": "dd-data2",
   "kpId": "mj-data2",
   "knowledgePointId": "mj-data2",
   "title": "平均数、中位数与众数",
   "formula": "平均数=总和/个数",
   "definition": "平均数是总和除以个数，受极端值影响大。中位数是排序后中间的数，不受极端值影响。众数是出现次数最多的数，可以不止一个。加权平均数要按权重计算。",
   "why": "平均数用全部数据信息但怕极端值，中位数只看位置稳健，众数看最常见，三者从不同角度描述集中趋势。",
   "example": "工资数据有极高值时，中位数比平均数更能代表普通水平。",
   "misconception": "中位数不排序，或加权平均忘除权重和。",
   "secs": [
    [
     "定义",
     "平均数是总和除以个数，受极端值影响大。中位数是排序后中间的数，不受极端值影响。众数是出现次数最多的数，可以不止一个。加权平均数要按权重计算。"
    ],
    [
     "为什么成立",
     "平均数用全部数据信息但怕极端值，中位数只看位置稳健，众数看最常见，三者从不同角度描述集中趋势。"
    ],
    [
     "例子",
     "工资数据有极高值时，中位数比平均数更能代表普通水平。"
    ],
    [
     "常见误解",
     "中位数不排序，或加权平均忘除权重和。"
    ]
   ]
  },
  {
   "id": "dd-variance",
   "kpId": "mj-variance",
   "knowledgePointId": "mj-variance",
   "title": "方差与数据波动",
   "formula": "s²=Σ(x-x̄)²/n",
   "definition": "方差是各数据与平均数差的平方的平均数，刻画数据波动大小。方差越小数据越稳定、越整齐。比较两组数据先看平均数，再看方差判断稳定性。",
   "why": "偏差有正有负会抵消，平方后全为正，平均偏差平方就能量化波动；平移不改变偏差所以方差不变。",
   "example": "数据都加10，平均数加10，方差不变。",
   "misconception": "方差公式忘除以个数，或把方差大当成绩好。",
   "secs": [
    [
     "定义",
     "方差是各数据与平均数差的平方的平均数，刻画数据波动大小。方差越小数据越稳定、越整齐。比较两组数据先看平均数，再看方差判断稳定性。"
    ],
    [
     "为什么成立",
     "偏差有正有负会抵消，平方后全为正，平均偏差平方就能量化波动；平移不改变偏差所以方差不变。"
    ],
    [
     "例子",
     "数据都加10，平均数加10，方差不变。"
    ],
    [
     "常见误解",
     "方差公式忘除以个数，或把方差大当成绩好。"
    ]
   ]
  },
  {
   "id": "dd-quad-eq",
   "kpId": "mj-quad-eq",
   "knowledgePointId": "mj-quad-eq",
   "title": "一元二次方程解法",
   "formula": "x=(-b±√(b²-4ac))/(2a)",
   "definition": "一元二次方程ax²+bx+c=0（a≠0）。解法：直接开平方、因式分解、配方法、公式法。能分解先分解，不能分解用公式；配方是公式法的来源。",
   "why": "配方把方程化成完全平方等于常数，开平方求解；对一般式配方就得到求根公式。",
   "example": "x²-5x+6=0分解(x-2)(x-3)=0，解2或3。",
   "misconception": "开平方漏负根，或公式分母只除一部分。",
   "secs": [
    [
     "定义",
     "一元二次方程ax²+bx+c=0（a≠0）。解法：直接开平方、因式分解、配方法、公式法。能分解先分解，不能分解用公式；配方是公式法的来源。"
    ],
    [
     "为什么成立",
     "配方把方程化成完全平方等于常数，开平方求解；对一般式配方就得到求根公式。"
    ],
    [
     "例子",
     "x²-5x+6=0分解(x-2)(x-3)=0，解2或3。"
    ],
    [
     "常见误解",
     "开平方漏负根，或公式分母只除一部分。"
    ]
   ]
  },
  {
   "id": "dd-discriminant",
   "kpId": "mj-discriminant",
   "knowledgePointId": "mj-discriminant",
   "title": "判别式与根系关系",
   "formula": "Δ=b²-4ac；x₁+x₂=-b/a，x₁x₂=c/a",
   "definition": "判别式Δ=b²-4ac决定实根个数：Δ>0两不等实根，Δ=0两等实根，Δ<0无实根。根与系数关系：两根和=-b/a，两根积=c/a，可不解方程求根的和积及相关式子。",
   "why": "判别式在求根公式根号内，符号决定根号有无实数意义；根系关系来自把方程写成a(x-x₁)(x-x₂)展开对比系数。",
   "example": "x²-5x+6两根2、3，和5积6，与-b/a=5、c/a=6吻合。",
   "misconception": "根和公式漏负号，或Δ符号判断反。",
   "secs": [
    [
     "定义",
     "判别式Δ=b²-4ac决定实根个数：Δ>0两不等实根，Δ=0两等实根，Δ<0无实根。根与系数关系：两根和=-b/a，两根积=c/a，可不解方程求根的和积及相关式子。"
    ],
    [
     "为什么成立",
     "判别式在求根公式根号内，符号决定根号有无实数意义；根系关系来自把方程写成a(x-x₁)(x-x₂)展开对比系数。"
    ],
    [
     "例子",
     "x²-5x+6两根2、3，和5积6，与-b/a=5、c/a=6吻合。"
    ],
    [
     "常见误解",
     "根和公式漏负号，或Δ符号判断反。"
    ]
   ]
  },
  {
   "id": "dd-quad-app",
   "kpId": "mj-quad-app",
   "knowledgePointId": "mj-quad-app",
   "title": "一元二次方程应用",
   "formula": "增长：a(1+x)ⁿ；握手：n(n-1)/2",
   "definition": "应用题常见模型：面积问题长宽关系、增长率问题a(1+x)²=b、握手/比赛问题n(n-1)/2、利润问题。列方程后解出要检验是否符合实际，舍去不合题意的根。",
   "why": "面积、增长、握手都涉及未知数自乘或连乘，自然出现二次方程；实际背景给根加了范围限制。",
   "example": "n人握手：每人握n-1次共n(n-1)，每对数两次故除以2。",
   "misconception": "增长率写成相加，或解根不检验。",
   "secs": [
    [
     "定义",
     "应用题常见模型：面积问题长宽关系、增长率问题a(1+x)²=b、握手/比赛问题n(n-1)/2、利润问题。列方程后解出要检验是否符合实际，舍去不合题意的根。"
    ],
    [
     "为什么成立",
     "面积、增长、握手都涉及未知数自乘或连乘，自然出现二次方程；实际背景给根加了范围限制。"
    ],
    [
     "例子",
     "n人握手：每人握n-1次共n(n-1)，每对数两次故除以2。"
    ],
    [
     "常见误解",
     "增长率写成相加，或解根不检验。"
    ]
   ]
  },
  {
   "id": "dd-quad-fn",
   "kpId": "mj-quad-fn",
   "knowledgePointId": "mj-quad-fn",
   "title": "二次函数图象与性质",
   "formula": "对称轴x=-b/(2a)；顶点(h,k)",
   "definition": "二次函数y=ax²+bx+c（a≠0）图象是抛物线。a决定开口方向和宽窄，对称轴x=-b/(2a)，顶点是最高或最低点。顶点式y=a(x-h)²+k直接读顶点(h,k)和对称轴x=h。",
   "why": "配方把一般式化成顶点式，平移基本抛物线y=ax²得到图象，顶点和对称轴随之读出。",
   "example": "y=(x-1)²+2由y=x²右移1、上移2得到，顶点(1,2)。",
   "misconception": "顶点横坐标符号写反，或对称轴公式漏负号。",
   "secs": [
    [
     "定义",
     "二次函数y=ax²+bx+c（a≠0）图象是抛物线。a决定开口方向和宽窄，对称轴x=-b/(2a)，顶点是最高或最低点。顶点式y=a(x-h)²+k直接读顶点(h,k)和对称轴x=h。"
    ],
    [
     "为什么成立",
     "配方把一般式化成顶点式，平移基本抛物线y=ax²得到图象，顶点和对称轴随之读出。"
    ],
    [
     "例子",
     "y=(x-1)²+2由y=x²右移1、上移2得到，顶点(1,2)。"
    ],
    [
     "常见误解",
     "顶点横坐标符号写反，或对称轴公式漏负号。"
    ]
   ]
  },
  {
   "id": "dd-quad-fn-app",
   "kpId": "mj-quad-fn-app",
   "knowledgePointId": "mj-quad-fn-app",
   "title": "二次函数最值与应用",
   "formula": "顶点处取最值（在范围内时）",
   "definition": "二次函数最值在顶点取得：a>0最小值、a<0最大值，前提是顶点横坐标在自变量范围内；不在范围内则在端点取得。利润、面积、抛物线运动问题常建二次函数求最值。",
   "why": "抛物线关于对称轴对称，离对称轴越远函数值离顶点值越远，所以范围内最靠近对称轴处取最值。",
   "example": "y=-(x-2)²+9在x=2最大9，x=5时y=0。",
   "misconception": "不看自变量范围直接用顶点，或最大值最小值说反。",
   "secs": [
    [
     "定义",
     "二次函数最值在顶点取得：a>0最小值、a<0最大值，前提是顶点横坐标在自变量范围内；不在范围内则在端点取得。利润、面积、抛物线运动问题常建二次函数求最值。"
    ],
    [
     "为什么成立",
     "抛物线关于对称轴对称，离对称轴越远函数值离顶点值越远，所以范围内最靠近对称轴处取最值。"
    ],
    [
     "例子",
     "y=-(x-2)²+9在x=2最大9，x=5时y=0。"
    ],
    [
     "常见误解",
     "不看自变量范围直接用顶点，或最大值最小值说反。"
    ]
   ]
  },
  {
   "id": "dd-rotation",
   "kpId": "mj-rotation",
   "knowledgePointId": "mj-rotation",
   "title": "旋转与中心对称",
   "formula": "关于原点对称：(x,y)→(-x,-y)",
   "definition": "旋转三要素：旋转中心、方向、角度；旋转前后图形全等，对应点到旋转中心距离相等。中心对称是旋转180°的特殊情形，对应点连线过对称中心且被平分。坐标中关于原点对称的点横纵坐标都变号。",
   "why": "旋转让每点绕中心转相同角度，到中心距离不变，所以图形全等；转180°即中心对称。",
   "example": "(3,1)关于原点对称(-3,-1)，连线过原点且被平分。",
   "misconception": "中心对称与轴对称坐标规律混。",
   "secs": [
    [
     "定义",
     "旋转三要素：旋转中心、方向、角度；旋转前后图形全等，对应点到旋转中心距离相等。中心对称是旋转180°的特殊情形，对应点连线过对称中心且被平分。坐标中关于原点对称的点横纵坐标都变号。"
    ],
    [
     "为什么成立",
     "旋转让每点绕中心转相同角度，到中心距离不变，所以图形全等；转180°即中心对称。"
    ],
    [
     "例子",
     "(3,1)关于原点对称(-3,-1)，连线过原点且被平分。"
    ],
    [
     "常见误解",
     "中心对称与轴对称坐标规律混。"
    ]
   ]
  },
  {
   "id": "dd-circle1",
   "kpId": "mj-circle1",
   "knowledgePointId": "mj-circle1",
   "title": "圆的基本性质与垂径定理",
   "formula": "垂径定理：直径⊥弦⇒平分弦和弧",
   "definition": "圆是到定点距离等于定长的点的集合，半径处处相等。垂径定理：垂直于弦的直径平分弦，并且平分弦所对的两条弧。弦、弧、圆心角之间：同圆中相等的圆心角对相等的弧和弦。",
   "why": "圆的对称性使过圆心垂线成为弦的垂直平分线，从而平分弦和弧；半径半弦弦心距构成直角三角形可用勾股。",
   "example": "半径5、半弦4、弦心距3，正是3-4-5。",
   "misconception": "弦心距计算忘取半弦。",
   "secs": [
    [
     "定义",
     "圆是到定点距离等于定长的点的集合，半径处处相等。垂径定理：垂直于弦的直径平分弦，并且平分弦所对的两条弧。弦、弧、圆心角之间：同圆中相等的圆心角对相等的弧和弦。"
    ],
    [
     "为什么成立",
     "圆的对称性使过圆心垂线成为弦的垂直平分线，从而平分弦和弧；半径半弦弦心距构成直角三角形可用勾股。"
    ],
    [
     "例子",
     "半径5、半弦4、弦心距3，正是3-4-5。"
    ],
    [
     "常见误解",
     "弦心距计算忘取半弦。"
    ]
   ]
  },
  {
   "id": "dd-circle2",
   "kpId": "mj-circle2",
   "knowledgePointId": "mj-circle2",
   "title": "弧、弦与圆周角",
   "formula": "圆周角=同弧圆心角的一半",
   "definition": "圆周角等于它所对弧的圆心角的一半；同弧所对圆周角相等。直径所对圆周角是直角，90°圆周角所对弦是直径。圆内接四边形对角互补。",
   "why": "圆周角可通过连圆心转化成等腰三角形外角，得到它等于同弧圆心角一半。",
   "example": "弧AB的圆心角100°，圆上任一点看AB的圆周角都是50°。",
   "misconception": "圆周角圆心角倍数关系弄反。",
   "secs": [
    [
     "定义",
     "圆周角等于它所对弧的圆心角的一半；同弧所对圆周角相等。直径所对圆周角是直角，90°圆周角所对弦是直径。圆内接四边形对角互补。"
    ],
    [
     "为什么成立",
     "圆周角可通过连圆心转化成等腰三角形外角，得到它等于同弧圆心角一半。"
    ],
    [
     "例子",
     "弧AB的圆心角100°，圆上任一点看AB的圆周角都是50°。"
    ],
    [
     "常见误解",
     "圆周角圆心角倍数关系弄反。"
    ]
   ]
  },
  {
   "id": "dd-tangent",
   "kpId": "mj-tangent",
   "knowledgePointId": "mj-tangent",
   "title": "切线",
   "formula": "半径⊥切线（切点处）",
   "definition": "切线与圆只有一个公共点，切点处半径垂直于切线。判定：过半径外端且垂直于半径的直线是切线。切线长定理：从圆外一点引两条切线，切线长相等、连心线平分夹角。",
   "why": "切点到圆心距离是半径最短连线，垂线段最短，所以半径垂直切线；切线长相等由全等直角三角形得到。",
   "example": "PA、PB为切线，则PA=PB，PO平分∠APB。",
   "misconception": "证切线忘连半径，或切线长与半径混。",
   "secs": [
    [
     "定义",
     "切线与圆只有一个公共点，切点处半径垂直于切线。判定：过半径外端且垂直于半径的直线是切线。切线长定理：从圆外一点引两条切线，切线长相等、连心线平分夹角。"
    ],
    [
     "为什么成立",
     "切点到圆心距离是半径最短连线，垂线段最短，所以半径垂直切线；切线长相等由全等直角三角形得到。"
    ],
    [
     "例子",
     "PA、PB为切线，则PA=PB，PO平分∠APB。"
    ],
    [
     "常见误解",
     "证切线忘连半径，或切线长与半径混。"
    ]
   ]
  },
  {
   "id": "dd-probability",
   "kpId": "mj-probability",
   "knowledgePointId": "mj-probability",
   "title": "概率初步",
   "formula": "P=有利结果数/总结果数",
   "definition": "概率是事件发生可能性大小，0到1之间。古典概型：概率=有利结果数÷总结果数，前提是各结果等可能。用频率估计概率：大量重复试验频率稳定在概率附近。列举法、树状图、列表法数清结果。",
   "why": "等可能时概率就是有利结果占比；试验次数越多频率越接近这个占比。",
   "example": "掷硬币1000次正面约500次，频率约0.5。",
   "misconception": "结果数漏数重复，或认为概率会补偿。",
   "secs": [
    [
     "定义",
     "概率是事件发生可能性大小，0到1之间。古典概型：概率=有利结果数÷总结果数，前提是各结果等可能。用频率估计概率：大量重复试验频率稳定在概率附近。列举法、树状图、列表法数清结果。"
    ],
    [
     "为什么成立",
     "等可能时概率就是有利结果占比；试验次数越多频率越接近这个占比。"
    ],
    [
     "例子",
     "掷硬币1000次正面约500次，频率约0.5。"
    ],
    [
     "常见误解",
     "结果数漏数重复，或认为概率会补偿。"
    ]
   ]
  },
  {
   "id": "dd-inverse-fn",
   "kpId": "mj-inverse-fn",
   "knowledgePointId": "mj-inverse-fn",
   "title": "反比例函数图象与性质",
   "formula": "y=k/x（k≠0）；xy=k",
   "definition": "反比例函数y=k/x（k≠0）图象是双曲线，两支关于原点中心对称。k>0图象在一、三象限，每支内y随x增大而减小；k<0在二、四象限，每支内y随x增大而增大。注意增减性要分象限说。",
   "why": "xy=k恒定，x与y同号（k>0）或异号（k<0）决定象限；|x|越大|y|越小，图象贴近坐标轴。",
   "example": "y=6/x过(1,6)、(2,3)、(3,2)，x越大y越小。",
   "misconception": "增减性不分象限，或k符号与象限记反。",
   "secs": [
    [
     "定义",
     "反比例函数y=k/x（k≠0）图象是双曲线，两支关于原点中心对称。k>0图象在一、三象限，每支内y随x增大而减小；k<0在二、四象限，每支内y随x增大而增大。注意增减性要分象限说。"
    ],
    [
     "为什么成立",
     "xy=k恒定，x与y同号（k>0）或异号（k<0）决定象限；|x|越大|y|越小，图象贴近坐标轴。"
    ],
    [
     "例子",
     "y=6/x过(1,6)、(2,3)、(3,2)，x越大y越小。"
    ],
    [
     "常见误解",
     "增减性不分象限，或k符号与象限记反。"
    ]
   ]
  },
  {
   "id": "dd-inverse-app",
   "kpId": "mj-inverse-app",
   "knowledgePointId": "mj-inverse-app",
   "title": "反比例函数应用",
   "formula": "xy=常数；矩形面积=|k|",
   "definition": "反比例模型常见于：路程一定时速度与时间、面积一定时长与宽、电压一定时电流与电阻、总价一定时单价与数量。共同点是两变量乘积为常数。k的几何意义：图象上点与坐标轴围成矩形面积=|k|。",
   "why": "总量固定时两个量此消彼长乘积不变，就是反比例；点坐标乘积恒为k，所以矩形面积恒为|k|。",
   "example": "y=12/x上点(3,4)、(6,2)与坐标轴围成矩形面积都是12。",
   "misconception": "正反比例混，或面积忘取绝对值。",
   "secs": [
    [
     "定义",
     "反比例模型常见于：路程一定时速度与时间、面积一定时长与宽、电压一定时电流与电阻、总价一定时单价与数量。共同点是两变量乘积为常数。k的几何意义：图象上点与坐标轴围成矩形面积=|k|。"
    ],
    [
     "为什么成立",
     "总量固定时两个量此消彼长乘积不变，就是反比例；点坐标乘积恒为k，所以矩形面积恒为|k|。"
    ],
    [
     "例子",
     "y=12/x上点(3,4)、(6,2)与坐标轴围成矩形面积都是12。"
    ],
    [
     "常见误解",
     "正反比例混，或面积忘取绝对值。"
    ]
   ]
  },
  {
   "id": "dd-similar",
   "kpId": "mj-similar",
   "knowledgePointId": "mj-similar",
   "title": "相似三角形判定",
   "formula": "AA / SAS / SSS 判定相似",
   "definition": "相似三角形对应角相等、对应边成比例。判定：两角对应相等（AA）、两边成比例且夹角相等（SAS）、三边成比例（SSS）。平行线截得的三角形与原三角形相似，这是最常用的相似来源。",
   "why": "角决定形状，AA锁定形状；边成比例保证放大倍数一致，形状不变。",
   "example": "3-4-5与6-8-10三角形相似，相似比1:2。",
   "misconception": "相似比对应边找错，或用非夹角判定。",
   "secs": [
    [
     "定义",
     "相似三角形对应角相等、对应边成比例。判定：两角对应相等（AA）、两边成比例且夹角相等（SAS）、三边成比例（SSS）。平行线截得的三角形与原三角形相似，这是最常用的相似来源。"
    ],
    [
     "为什么成立",
     "角决定形状，AA锁定形状；边成比例保证放大倍数一致，形状不变。"
    ],
    [
     "例子",
     "3-4-5与6-8-10三角形相似，相似比1:2。"
    ],
    [
     "常见误解",
     "相似比对应边找错，或用非夹角判定。"
    ]
   ]
  },
  {
   "id": "dd-similar-prop",
   "kpId": "mj-similar-prop",
   "knowledgePointId": "mj-similar-prop",
   "title": "相似性质与应用",
   "formula": "周长比=k，面积比=k²",
   "definition": "相似三角形对应边比等于相似比，周长比等于相似比，面积比等于相似比的平方。测高、测距常用影子法和标杆法：同一时刻物高与影长成比例。位似是特殊的相似，对应点连线过位似中心。",
   "why": "相似是均匀缩放：长度乘k，周长乘k，面积底高各乘k所以乘k²。",
   "example": "边长放大2倍，周长2倍，面积4倍。",
   "misconception": "面积比忘平方，或相似比方向写反。",
   "secs": [
    [
     "定义",
     "相似三角形对应边比等于相似比，周长比等于相似比，面积比等于相似比的平方。测高、测距常用影子法和标杆法：同一时刻物高与影长成比例。位似是特殊的相似，对应点连线过位似中心。"
    ],
    [
     "为什么成立",
     "相似是均匀缩放：长度乘k，周长乘k，面积底高各乘k所以乘k²。"
    ],
    [
     "例子",
     "边长放大2倍，周长2倍，面积4倍。"
    ],
    [
     "常见误解",
     "面积比忘平方，或相似比方向写反。"
    ]
   ]
  },
  {
   "id": "dd-trig",
   "kpId": "mj-trig",
   "knowledgePointId": "mj-trig",
   "title": "锐角三角函数",
   "formula": "sin=对/斜；cos=邻/斜；tan=对/邻",
   "definition": "直角三角形中，锐角的正弦=对边/斜边，余弦=邻边/斜边，正切=对边/邻边。三角函数值只与角大小有关，与三角形大小无关。特殊角30°、45°、60°的值要熟记，互余两角正弦余弦互换。",
   "why": "含同一锐角的直角三角形都相似，对应边比恒定，所以比值只由角决定。",
   "example": "30°角对边是斜边一半，所以sin30°=1/2。",
   "misconception": "对边邻边认错，或特殊角值记混。",
   "secs": [
    [
     "定义",
     "直角三角形中，锐角的正弦=对边/斜边，余弦=邻边/斜边，正切=对边/邻边。三角函数值只与角大小有关，与三角形大小无关。特殊角30°、45°、60°的值要熟记，互余两角正弦余弦互换。"
    ],
    [
     "为什么成立",
     "含同一锐角的直角三角形都相似，对应边比恒定，所以比值只由角决定。"
    ],
    [
     "例子",
     "30°角对边是斜边一半，所以sin30°=1/2。"
    ],
    [
     "常见误解",
     "对边邻边认错，或特殊角值记混。"
    ]
   ]
  },
  {
   "id": "dd-trig-special",
   "kpId": "mj-trig-special",
   "knowledgePointId": "mj-trig-special",
   "title": "特殊角与三角函数关系",
   "formula": "sin²A+cos²A=1；sinA=cos(90°-A)",
   "definition": "特殊角值：sin30°=cos60°=1/2，sin45°=cos45°=√2/2，sin60°=cos30°=√3/2。互余关系sinA=cos(90°-A)；同角关系sin²A+cos²A=1，tanA=sinA/cosA。角增大时正弦增大、余弦减小、正切增大。",
   "why": "互余两角对边邻边互换，所以正弦余弦互换；sin²+cos²来自勾股定理两边除斜边平方。",
   "example": "sin30°=cos60°=1/2；sin²40°+cos²40°=1。",
   "misconception": "特殊角正余弦记反，或增减性说反。",
   "secs": [
    [
     "定义",
     "特殊角值：sin30°=cos60°=1/2，sin45°=cos45°=√2/2，sin60°=cos30°=√3/2。互余关系sinA=cos(90°-A)；同角关系sin²A+cos²A=1，tanA=sinA/cosA。角增大时正弦增大、余弦减小、正切增大。"
    ],
    [
     "为什么成立",
     "互余两角对边邻边互换，所以正弦余弦互换；sin²+cos²来自勾股定理两边除斜边平方。"
    ],
    [
     "例子",
     "sin30°=cos60°=1/2；sin²40°+cos²40°=1。"
    ],
    [
     "常见误解",
     "特殊角正余弦记反，或增减性说反。"
    ]
   ]
  },
  {
   "id": "dd-solve-rt",
   "kpId": "mj-solve-rt",
   "knowledgePointId": "mj-solve-rt",
   "title": "解直角三角形应用",
   "formula": "仰角俯角都是与水平线夹角",
   "definition": "解直角三角形是已知边角求其余边角，用勾股定理、两锐角互余和三角函数。实际问题先画图，把仰角、俯角、坡度、方向角转化到直角三角形中，再选合适的三角函数列式。",
   "why": "实际测量中边角关系都藏在直角三角形里，选函数就是选哪两条边与已知角的关系。",
   "example": "仰角30°、距离30米，高度=30·tan30°=10√3米。",
   "misconception": "仰角俯角基准弄错，或函数选错边。",
   "secs": [
    [
     "定义",
     "解直角三角形是已知边角求其余边角，用勾股定理、两锐角互余和三角函数。实际问题先画图，把仰角、俯角、坡度、方向角转化到直角三角形中，再选合适的三角函数列式。"
    ],
    [
     "为什么成立",
     "实际测量中边角关系都藏在直角三角形里，选函数就是选哪两条边与已知角的关系。"
    ],
    [
     "例子",
     "仰角30°、距离30米，高度=30·tan30°=10√3米。"
    ],
    [
     "常见误解",
     "仰角俯角基准弄错，或函数选错边。"
    ]
   ]
  },
  {
   "id": "dd-projection",
   "kpId": "mj-projection",
   "knowledgePointId": "mj-projection",
   "title": "投影",
   "formula": "平行投影：物高/影长=常数",
   "definition": "投影分中心投影（点光源）和平行投影（太阳光）。平行投影下，同一时刻物高与影长成比例。中心投影影子大小与物体到光源距离有关，离光源越近影子越大。",
   "why": "平行光下物与影构成相似三角形，所以高影成比例；点光源光线发散，影长随距离变化。",
   "example": "标杆1米影0.5米时，影长6米的楼高12米。",
   "misconception": "投影类型判断反，或影长比例方向写反。",
   "secs": [
    [
     "定义",
     "投影分中心投影（点光源）和平行投影（太阳光）。平行投影下，同一时刻物高与影长成比例。中心投影影子大小与物体到光源距离有关，离光源越近影子越大。"
    ],
    [
     "为什么成立",
     "平行光下物与影构成相似三角形，所以高影成比例；点光源光线发散，影长随距离变化。"
    ],
    [
     "例子",
     "标杆1米影0.5米时，影长6米的楼高12米。"
    ],
    [
     "常见误解",
     "投影类型判断反，或影长比例方向写反。"
    ]
   ]
  },
  {
   "id": "dd-views",
   "kpId": "mj-views",
   "knowledgePointId": "mj-views",
   "title": "三视图",
   "formula": "长对正、高平齐、宽相等",
   "definition": "三视图是主视图、左视图、俯视图，分别从正面、左面、上面看。规律：主俯长对正、主左高平齐、左俯宽相等。由三视图想象几何体时，先看俯视图定底面形状，再结合主左定高度。",
   "why": "三视图是三个方向的平行投影，长宽高各在两个视图中出现，所以有对正平齐相等规律。",
   "example": "长方体三视图都是长方形，尺寸两两对应。",
   "misconception": "视图方向弄反，或长宽高对应错。",
   "secs": [
    [
     "定义",
     "三视图是主视图、左视图、俯视图，分别从正面、左面、上面看。规律：主俯长对正、主左高平齐、左俯宽相等。由三视图想象几何体时，先看俯视图定底面形状，再结合主左定高度。"
    ],
    [
     "为什么成立",
     "三视图是三个方向的平行投影，长宽高各在两个视图中出现，所以有对正平齐相等规律。"
    ],
    [
     "例子",
     "长方体三视图都是长方形，尺寸两两对应。"
    ],
    [
     "常见误解",
     "视图方向弄反，或长宽高对应错。"
    ]
   ]
  },
  {
   "id": "dd-homothetic",
   "kpId": "mj-homothetic",
   "knowledgePointId": "mj-homothetic",
   "title": "位似图形",
   "formula": "位似中心、位似比",
   "definition": "位似是特殊的相似：对应点连线交于一点（位似中心），对应边平行或共线。位似比是对应边比，坐标中以原点为位似中心时，点坐标乘位似比或其相反数（异侧时）。",
   "why": "位似是沿过中心的射线均匀缩放，所以对应边平行、坐标按比例缩放。",
   "example": "以原点位似比3，点(1,1)变(3,3)。",
   "misconception": "位似比与面积比混，或异侧符号漏负。",
   "secs": [
    [
     "定义",
     "位似是特殊的相似：对应点连线交于一点（位似中心），对应边平行或共线。位似比是对应边比，坐标中以原点为位似中心时，点坐标乘位似比或其相反数（异侧时）。"
    ],
    [
     "为什么成立",
     "位似是沿过中心的射线均匀缩放，所以对应边平行、坐标按比例缩放。"
    ],
    [
     "例子",
     "以原点位似比3，点(1,1)变(3,3)。"
    ],
    [
     "常见误解",
     "位似比与面积比混，或异侧符号漏负。"
    ]
   ]
  }
 ]
};

export const MATH_JUNIOR_STATS = {
  knowledgePoints: 60,
  questions: 300,
  probes: 120,
  deepdiveNodes: 58,
};
export default MATH_JUNIOR;
