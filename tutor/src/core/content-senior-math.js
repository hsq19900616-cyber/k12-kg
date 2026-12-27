// 高中数学题库：人教A版目录对齐（只对齐单元目录），讲解与题目均为自研。
// 结构 {subject, stage, knowledgePoints, questions, probes, deepdiveNodes}
export const SENIOR_MATH = {
 "subject": "数学",
 "stage": "高中",
 "knowledgePoints": [
  {
   "id": "sm01",
   "name": "集合与常用逻辑用语",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·集合与常用逻辑用语（目录对齐）",
   "prerequisites": [],
   "summary": "集合运算交并补，充分必要条件看推出方向，全称量词命题否定改量词否结论。",
   "formula": "A∩B、A∪B、∁UA；p⇒q 则 p 充分 q 必要",
   "examFreq": 4
  },
  {
   "id": "sm02",
   "name": "函数概念与基本性质",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·一元二次函数、方程和不等式/函数（目录对齐）",
   "prerequisites": [
    "sm01"
   ],
   "summary": "定义域先行；单调性看图象升降，奇偶性先看定义域对称再比 f(-x) 与 f(x)。",
   "formula": "奇：f(-x)=-f(x)；偶：f(-x)=f(x)；定义域须对称",
   "examFreq": 5
  },
  {
   "id": "sm03",
   "name": "指数与指数函数",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·指数函数与对数函数（目录对齐）",
   "prerequisites": [
    "sm02"
   ],
   "summary": "指数运算同底相乘指数相加；y=aˣ 过 (0,1)，a>1 递增，0<a<1 递减。",
   "formula": "aᵐ·aⁿ=aᵐ⁺ⁿ；(aᵐ)ⁿ=aᵐⁿ；y=aˣ 过 (0,1)",
   "examFreq": 4
  },
  {
   "id": "sm04",
   "name": "对数与对数函数",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·指数函数与对数函数（目录对齐）",
   "prerequisites": [
    "sm03"
   ],
   "summary": "对数是指数的逆运算；logₐ(MN)=logₐM+logₐN；y=logₐx 过 (1,0)，定义域 x>0。",
   "formula": "logₐN=b ⇔ aᵇ=N；lg2+lg5=1",
   "examFreq": 5
  },
  {
   "id": "sm05",
   "name": "三角函数概念与诱导公式",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·三角函数（目录对齐）",
   "prerequisites": [
    "sm02"
   ],
   "summary": "任意角三角函数由单位圆定义；诱导公式奇变偶不变、符号看象限。",
   "formula": "sin²α+cos²α=1；奇变偶不变，符号看象限",
   "examFreq": 5
  },
  {
   "id": "sm06",
   "name": "三角恒等变换",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·三角恒等变换（目录对齐）",
   "prerequisites": [
    "sm05"
   ],
   "summary": "两角和差、二倍角公式是核心，注意公式逆用与角的配凑。",
   "formula": "sin2α=2sinαcosα；cos2α=2cos²α-1=1-2sin²α",
   "examFreq": 5
  },
  {
   "id": "sm07",
   "name": "三角函数图象与性质",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·三角函数（目录对齐）",
   "prerequisites": [
    "sm05"
   ],
   "summary": "y=Asin(ωx+φ)：A 定振幅，T=2π/|ω| 定周期，φ 定相位平移（左加右减）。",
   "formula": "T=2π/|ω|；左加右减（对 x 而言）",
   "examFreq": 5
  },
  {
   "id": "sm08",
   "name": "函数零点与函数模型",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·函数的应用（目录对齐）",
   "prerequisites": [
    "sm02",
    "sm04"
   ],
   "summary": "零点是方程 f(x)=0 的根；连续函数在区间端点异号则区间内必有零点。",
   "formula": "f(a)·f(b)<0 且连续 ⇒ (a,b) 内有零点",
   "examFreq": 4
  },
  {
   "id": "sm09",
   "name": "平面向量",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·平面向量及其应用（目录对齐）",
   "prerequisites": [
    "sm05"
   ],
   "summary": "向量坐标运算加减乘数；数量积 a·b=|a||b|cosθ，垂直数量积为零，平行坐标交叉相等。",
   "formula": "a·b=x₁x₂+y₁y₂；a⊥b⇔a·b=0；a∥b⇔x₁y₂=x₂y₁",
   "examFreq": 5
  },
  {
   "id": "sm10",
   "name": "复数",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·复数（目录对齐）",
   "prerequisites": [],
   "summary": "i²=-1；复数 z=a+bi，模 √(a²+b²)，共轭 a-bi，乘除按多项式并化 i²。",
   "formula": "i²=-1；|a+bi|=√(a²+b²)",
   "examFreq": 3
  },
  {
   "id": "sm11",
   "name": "解三角形",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·平面向量及其应用（目录对齐）",
   "prerequisites": [
    "sm06",
    "sm09"
   ],
   "summary": "正弦定理边与对角正弦成比例，余弦定理联系三边一角，面积 S=½absinC。",
   "formula": "a/sinA=2R；c²=a²+b²-2abcosC；S=½absinC",
   "examFreq": 5
  },
  {
   "id": "sm12",
   "name": "立体几何初步·线面关系",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·立体几何初步（目录对齐）",
   "prerequisites": [],
   "summary": "线面平行判定：线外直线平行于面内直线；线面垂直判定：垂直于面内两条相交直线。",
   "formula": "l⊄α，l∥a⊂α ⇒ l∥α；l⊥a，l⊥b，a∩b ⇒ l⊥α",
   "examFreq": 5
  },
  {
   "id": "sm13",
   "name": "空间几何体表面积与体积",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·立体几何初步（目录对齐）",
   "prerequisites": [
    "sm12"
   ],
   "summary": "柱体 V=Sh，锥体 V=⅓Sh，球 V=4/3πR³、S=4πR²，注意侧面积与表面积区别。",
   "formula": "球：S=4πR²，V=4/3πR³；锥：V=⅓Sh",
   "examFreq": 4
  },
  {
   "id": "sm14",
   "name": "统计·抽样与数字特征",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·统计（目录对齐）",
   "prerequisites": [],
   "summary": "平均数看中心，方差看离散；分层抽样按比例，系统抽样等距。",
   "formula": "方差=各数据与平均数差的平方的平均",
   "examFreq": 4
  },
  {
   "id": "sm15",
   "name": "概率初步·古典概型",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·概率（目录对齐）",
   "prerequisites": [
    "sm14"
   ],
   "summary": "古典概型 P=m/n（等可能）；对立事件概率和为 1，互斥事件概率可加。",
   "formula": "P(A)=m/n；P(A)+P(Ā)=1",
   "examFreq": 5
  },
  {
   "id": "sm16",
   "name": "空间向量与立体几何",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·空间向量与立体几何（目录对齐）",
   "prerequisites": [
    "sm09",
    "sm12"
   ],
   "summary": "空间向量坐标运算同平面；法向量垂直于平面内所有向量，线面角用方向向量与法向量夹角余角。",
   "formula": "法向量 n⊥平面；sinθ=|cos<方向向量,法向量>|",
   "examFreq": 5
  },
  {
   "id": "sm17",
   "name": "直线与圆的方程",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·直线和圆的方程（目录对齐）",
   "prerequisites": [
    "sm02"
   ],
   "summary": "斜率 k=tanα；点到直线距离公式；圆标准方程读圆心半径，位置关系比 d 与 r。",
   "formula": "点到直线距离 d=|Ax₀+By₀+C|/√(A²+B²)",
   "examFreq": 5
  },
  {
   "id": "sm18",
   "name": "圆锥曲线·椭圆",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·圆锥曲线的方程（目录对齐）",
   "prerequisites": [
    "sm17"
   ],
   "summary": "椭圆定义 PF₁+PF₂=2a；a²=b²+c²，离心率 e=c/a∈(0,1)。",
   "formula": "a²=b²+c²；e=c/a∈(0,1)",
   "examFreq": 5
  },
  {
   "id": "sm19",
   "name": "圆锥曲线·双曲线与抛物线",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·圆锥曲线的方程（目录对齐）",
   "prerequisites": [
    "sm18"
   ],
   "summary": "双曲线 c²=a²+b²，渐近线 y=±(b/a)x；抛物线 y²=2px 焦点 (p/2,0)。",
   "formula": "双曲线 c²=a²+b²；抛物线 y²=2px 焦点 (p/2,0)",
   "examFreq": 5
  },
  {
   "id": "sm20",
   "name": "数列·等差与等比",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第二册·数列（目录对齐）",
   "prerequisites": [
    "sm02"
   ],
   "summary": "等差 aₙ=a₁+(n-1)d，Sₙ=n(a₁+aₙ)/2；等比 aₙ=a₁qⁿ⁻¹，Sₙ=a₁(1-qⁿ)/(1-q)。",
   "formula": "等差中项 2aₙ=aₙ₋₁+aₙ₊₁；等比中项 aₙ²=aₙ₋₁aₙ₊₁",
   "examFreq": 5
  },
  {
   "id": "sm21",
   "name": "导数概念与运算",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修第二册·一元函数的导数及其应用（目录对齐）",
   "prerequisites": [
    "sm02",
    "sm06"
   ],
   "summary": "导数是瞬时变化率、切线斜率；基本公式 (xⁿ)′=nxⁿ⁻¹，(sinx)′=cosx，(eˣ)′=eˣ，(lnx)′=1/x。",
   "formula": "(xⁿ)′=nxⁿ⁻¹；(uv)′=u′v+uv′",
   "examFreq": 5
  },
  {
   "id": "sm22",
   "name": "导数应用·单调极值最值",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修第二册·一元函数的导数及其应用（目录对齐）",
   "prerequisites": [
    "sm21"
   ],
   "summary": "f′>0 递增、f′<0 递减；极值点导数变号；闭区间最值比较极值与端点。",
   "formula": "f′>0⇒递增；极值点两侧 f′ 变号",
   "examFreq": 5
  },
  {
   "id": "sm23",
   "name": "计数原理·排列组合与二项式",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修第三册·计数原理（目录对齐）",
   "prerequisites": [
    "sm15"
   ],
   "summary": "排列有序、组合无序；二项式通项 T=C(n,k)aⁿ⁻ᵏbᵏ。",
   "formula": "C(n,k)=n!/(k!(n-k)!)；通项 Tₖ₊₁=C(n,k)aⁿ⁻ᵏbᵏ",
   "examFreq": 4
  },
  {
   "id": "sm24",
   "name": "随机变量与分布",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修第三册·随机变量及其分布（目录对齐）",
   "prerequisites": [
    "sm15",
    "sm23"
   ],
   "summary": "分布列概率和为 1；二项分布 E=np、D=np(1-p)；正态分布关于 μ 对称。",
   "formula": "X~B(n,p)：E(X)=np，D(X)=np(1-p)",
   "examFreq": 5
  }
 ],
 "questions": [
  {
   "id": "sm01-q1",
   "kpId": "sm01",
   "type": "choice",
   "difficulty": 1,
   "stem": "A={1,2,3}，B={2,3,4}，则 A∩B=（　）",
   "options": [
    "{1,2,3,4}",
    "{2,3}",
    "{1,4}",
    "{2}"
   ],
   "answer": "{2,3}",
   "answerIndex": 1,
   "explanation": "公共元素 2、3。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm01-q2",
   "kpId": "sm01",
   "type": "choice",
   "difficulty": 2,
   "stem": "「x²=1」是「x=1」的（　）",
   "options": [
    "充分不必要条件",
    "充要条件",
    "既不充分也不必要条件",
    "必要不充分条件"
   ],
   "answer": "必要不充分条件",
   "answerIndex": 3,
   "explanation": "x=1⇒x²=1，但 x²=1 推不出 x=1（还可为 -1）。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm01-q3",
   "kpId": "sm01",
   "type": "choice",
   "difficulty": 2,
   "stem": "命题「∀x∈R，x²≥0」的否定是（　）",
   "options": [
    "∀x∈R，x²<0",
    "∃x∈R，x²≥0",
    "∀x∈R，x²≤0",
    "∃x∈R，x²<0"
   ],
   "answer": "∃x∈R，x²<0",
   "answerIndex": 3,
   "explanation": "全称改存在，结论否定。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm01-q4",
   "kpId": "sm01",
   "type": "fill",
   "difficulty": 1,
   "stem": "全集 U=R，A={x|x>2}，则 ∁UA=____。",
   "options": [],
   "answer": "{x|x≤2}",
   "answerIndex": null,
   "explanation": "补集含端点 2。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm01-q5",
   "kpId": "sm01",
   "type": "solve",
   "difficulty": 2,
   "stem": "A={x|-1<x<3}，B={x|x≥1}，求 A∩B。",
   "options": [],
   "answer": "{x|1≤x<3}",
   "answerIndex": null,
   "explanation": "取两集合公共部分，注意 B 含端点 1。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm02-q1",
   "kpId": "sm02",
   "type": "choice",
   "difficulty": 1,
   "stem": "f(x)=x²-2x 的单调递增区间是（　）",
   "options": [
    "[1,+∞)",
    "[0,+∞)",
    "(-∞,0]",
    "(-∞,1]"
   ],
   "answer": "[1,+∞)",
   "answerIndex": 0,
   "explanation": "对称轴 x=1，开口向上，右侧递增。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm02-q2",
   "kpId": "sm02",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列函数是奇函数的是（　）",
   "options": [
    "f(x)=x²+1",
    "f(x)=x³+x",
    "f(x)=|x|",
    "f(x)=x+1"
   ],
   "answer": "f(x)=x³+x",
   "answerIndex": 1,
   "explanation": "f(-x)=-x³-x=-f(x)，定义域对称。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm02-q3",
   "kpId": "sm02",
   "type": "choice",
   "difficulty": 1,
   "stem": "f(x)=1/(x-1) 的定义域是（　）",
   "options": [
    "x≠1",
    "x≠0",
    "x>1",
    "全体实数"
   ],
   "answer": "x≠1",
   "answerIndex": 0,
   "explanation": "分母不为零。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm02-q4",
   "kpId": "sm02",
   "type": "fill",
   "difficulty": 1,
   "stem": "f(x)=x²+1，则 f(-2)=____。",
   "options": [],
   "answer": "5",
   "answerIndex": null,
   "explanation": "(-2)²+1=5。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm02-q5",
   "kpId": "sm02",
   "type": "solve",
   "difficulty": 2,
   "stem": "求 f(x)=x²-4x+3 的最小值及取最小值时 x 的值。",
   "options": [],
   "answer": "x=2 时最小值 -1",
   "answerIndex": null,
   "explanation": "配方 (x-2)²-1，x=2 时最小 -1。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm03-q1",
   "kpId": "sm03",
   "type": "choice",
   "difficulty": 1,
   "stem": "2³×2²=（　）",
   "options": [
    "16",
    "64",
    "32",
    "12"
   ],
   "answer": "32",
   "answerIndex": 2,
   "explanation": "同底相乘指数相加：2⁵=32。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm03-q2",
   "kpId": "sm03",
   "type": "choice",
   "difficulty": 1,
   "stem": "函数 y=2ˣ 的图象必过点（　）",
   "options": [
    "(0,1)",
    "(1,1)",
    "(0,0)",
    "(1,0)"
   ],
   "answer": "(0,1)",
   "answerIndex": 0,
   "explanation": "x=0 时 y=1。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm03-q3",
   "kpId": "sm03",
   "type": "choice",
   "difficulty": 2,
   "stem": "y=(1/2)ˣ 与 y=2ˣ 的图象关于（　）对称",
   "options": [
    "y 轴",
    "直线 y=x",
    "原点",
    "x 轴"
   ],
   "answer": "y 轴",
   "answerIndex": 0,
   "explanation": "(1/2)ˣ=2⁻ˣ，关于 y 轴对称。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm03-q4",
   "kpId": "sm03",
   "type": "fill",
   "difficulty": 2,
   "stem": "8^(2/3)=____。",
   "options": [],
   "answer": "4",
   "answerIndex": null,
   "explanation": "8^(1/3)=2，2²=4。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm03-q5",
   "kpId": "sm03",
   "type": "solve",
   "difficulty": 2,
   "stem": "解方程 2^(x+1)=16。",
   "options": [],
   "answer": "x=3",
   "answerIndex": null,
   "explanation": "16=2⁴，x+1=4，x=3。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm04-q1",
   "kpId": "sm04",
   "type": "choice",
   "difficulty": 1,
   "stem": "log₂8=（　）",
   "options": [
    "4",
    "8",
    "2",
    "3"
   ],
   "answer": "3",
   "answerIndex": 3,
   "explanation": "2³=8。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm04-q2",
   "kpId": "sm04",
   "type": "choice",
   "difficulty": 2,
   "stem": "lg2+lg5=（　）",
   "options": [
    "lg7",
    "1",
    "10",
    "0"
   ],
   "answer": "1",
   "answerIndex": 1,
   "explanation": "lg(2×5)=lg10=1。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm04-q3",
   "kpId": "sm04",
   "type": "choice",
   "difficulty": 1,
   "stem": "y=log₂x 的定义域是（　）",
   "options": [
    "x>0",
    "x≥0",
    "x≠0",
    "全体实数"
   ],
   "answer": "x>0",
   "answerIndex": 0,
   "explanation": "真数大于零。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm04-q4",
   "kpId": "sm04",
   "type": "fill",
   "difficulty": 1,
   "stem": "ln e²=____。",
   "options": [],
   "answer": "2",
   "answerIndex": null,
   "explanation": "ln 与 e 互逆。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm04-q5",
   "kpId": "sm04",
   "type": "solve",
   "difficulty": 2,
   "stem": "解方程 log₂(x-1)=2。",
   "options": [],
   "answer": "x=5",
   "answerIndex": null,
   "explanation": "x-1=2²=4，x=5，且满足 x>1。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm05-q1",
   "kpId": "sm05",
   "type": "choice",
   "difficulty": 1,
   "stem": "sin150°=（　）",
   "options": [
    "√3/2",
    "-1/2",
    "1/2",
    "-√3/2"
   ],
   "answer": "1/2",
   "answerIndex": 2,
   "explanation": "sin150°=sin30°=1/2。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm05-q2",
   "kpId": "sm05",
   "type": "choice",
   "difficulty": 1,
   "stem": "cos(-60°)=（　）",
   "options": [
    "1/2",
    "-√3/2",
    "-1/2",
    "√3/2"
   ],
   "answer": "1/2",
   "answerIndex": 0,
   "explanation": "余弦是偶函数，cos(-60°)=cos60°=1/2。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm05-q3",
   "kpId": "sm05",
   "type": "choice",
   "difficulty": 2,
   "stem": "tan225°=（　）",
   "options": [
    "1",
    "-1",
    "0",
    "√3"
   ],
   "answer": "1",
   "answerIndex": 0,
   "explanation": "tan225°=tan(180°+45°)=tan45°=1。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm05-q4",
   "kpId": "sm05",
   "type": "fill",
   "difficulty": 1,
   "stem": "sin²θ+cos²θ=____。",
   "options": [],
   "answer": "1",
   "answerIndex": null,
   "explanation": "同角平方关系。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm05-q5",
   "kpId": "sm05",
   "type": "solve",
   "difficulty": 2,
   "stem": "已知 sinα=3/5，α 为第二象限角，求 cosα。",
   "options": [],
   "answer": "-4/5",
   "answerIndex": null,
   "explanation": "cos²α=1-9/25=16/25，第二象限余弦为负。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm06-q1",
   "kpId": "sm06",
   "type": "choice",
   "difficulty": 2,
   "stem": "sin75°=（　）",
   "options": [
    "√3/2",
    "(√6+√2)/4",
    "(√6-√2)/4",
    "1/2"
   ],
   "answer": "(√6+√2)/4",
   "answerIndex": 1,
   "explanation": "sin(45°+30°)=(√6+√2)/4。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm06-q2",
   "kpId": "sm06",
   "type": "choice",
   "difficulty": 2,
   "stem": "已知 sinα=1/3，则 cos2α=（　）",
   "options": [
    "-7/9",
    "8/9",
    "1/9",
    "7/9"
   ],
   "answer": "7/9",
   "answerIndex": 3,
   "explanation": "cos2α=1-2sin²α=1-2/9=7/9。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm06-q3",
   "kpId": "sm06",
   "type": "choice",
   "difficulty": 3,
   "stem": "tanα=1，tanβ=1/2，则 tan(α+β)=（　）",
   "options": [
    "1",
    "1/3",
    "3",
    "3/2"
   ],
   "answer": "3",
   "answerIndex": 2,
   "explanation": "(1+1/2)/(1-1×1/2)=(3/2)/(1/2)=3。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm06-q4",
   "kpId": "sm06",
   "type": "fill",
   "difficulty": 1,
   "stem": "sin2α=____（用 sinα、cosα 表示）。",
   "options": [],
   "answer": "2sinαcosα",
   "answerIndex": null,
   "explanation": "二倍角正弦公式。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm06-q5",
   "kpId": "sm06",
   "type": "solve",
   "difficulty": 2,
   "stem": "α 为锐角，sinα=3/5，求 sin2α。",
   "options": [],
   "answer": "24/25",
   "answerIndex": null,
   "explanation": "cosα=4/5，sin2α=2×(3/5)×(4/5)=24/25。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm07-q1",
   "kpId": "sm07",
   "type": "choice",
   "difficulty": 1,
   "stem": "y=sin2x 的最小正周期是（　）",
   "options": [
    "2π",
    "π",
    "π/2",
    "4π"
   ],
   "answer": "π",
   "answerIndex": 1,
   "explanation": "T=2π/2=π。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm07-q2",
   "kpId": "sm07",
   "type": "choice",
   "difficulty": 1,
   "stem": "y=2sinx 的最大值是（　）",
   "options": [
    "2",
    "1",
    "0",
    "-2"
   ],
   "answer": "2",
   "answerIndex": 0,
   "explanation": "振幅为 2。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm07-q3",
   "kpId": "sm07",
   "type": "choice",
   "difficulty": 2,
   "stem": "y=sin(x+π/3) 的图象可由 y=sinx 向（　）平移 π/3 个单位得到",
   "options": [
    "左",
    "上",
    "下",
    "右"
   ],
   "answer": "左",
   "answerIndex": 0,
   "explanation": "左加右减，向左平移。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm07-q4",
   "kpId": "sm07",
   "type": "fill",
   "difficulty": 1,
   "stem": "y=cosx 的最小正周期是____。",
   "options": [],
   "answer": "2π",
   "answerIndex": null,
   "explanation": "余弦周期 2π。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm07-q5",
   "kpId": "sm07",
   "type": "solve",
   "difficulty": 2,
   "stem": "函数 y=3sin(ωx)（ω>0）的周期为 π，求 ω。",
   "options": [],
   "answer": "2",
   "answerIndex": null,
   "explanation": "T=2π/ω=π，ω=2。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm08-q1",
   "kpId": "sm08",
   "type": "choice",
   "difficulty": 1,
   "stem": "f(x)=x²-3x+2 的零点是（　）",
   "options": [
    "3 和 2",
    "1 和 2",
    "(1,0) 和 (2,0)",
    "-1 和 -2"
   ],
   "answer": "1 和 2",
   "answerIndex": 1,
   "explanation": "零点是数 1、2，不是点。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm08-q2",
   "kpId": "sm08",
   "type": "choice",
   "difficulty": 2,
   "stem": "f(x) 在 [1,2] 上连续，f(1)<0，f(2)>0，则（　）",
   "options": [
    "f(x) 在 (1,2) 内必有零点",
    "无法判断",
    "f(1.5)=0",
    "f(x) 单调递增"
   ],
   "answer": "f(x) 在 (1,2) 内必有零点",
   "answerIndex": 0,
   "explanation": "零点存在定理。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm08-q3",
   "kpId": "sm08",
   "type": "choice",
   "difficulty": 2,
   "stem": "用二分法求零点近似值，每次取区间（　）",
   "options": [
    "最大值点",
    "端点",
    "中点",
    "任意点"
   ],
   "answer": "中点",
   "answerIndex": 2,
   "explanation": "二分法取中点缩小区间。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm08-q4",
   "kpId": "sm08",
   "type": "fill",
   "difficulty": 1,
   "stem": "f(x)=2x-4 的零点是____。",
   "options": [],
   "answer": "2",
   "answerIndex": null,
   "explanation": "2x-4=0，x=2。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm08-q5",
   "kpId": "sm08",
   "type": "solve",
   "difficulty": 2,
   "stem": "判断 f(x)=x³+x-1 在区间 (0,1) 内是否有零点，并说明理由。",
   "options": [],
   "answer": "有零点：f(0)=-1<0，f(1)=1>0，函数连续，故 (0,1) 内有零点",
   "answerIndex": null,
   "explanation": "端点异号加连续。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm09-q1",
   "kpId": "sm09",
   "type": "choice",
   "difficulty": 1,
   "stem": "a=(1,2)，b=(3,-1)，则 a+b=（　）",
   "options": [
    "(-2,3)",
    "(3,-2)",
    "(4,3)",
    "(4,1)"
   ],
   "answer": "(4,1)",
   "answerIndex": 3,
   "explanation": "坐标对应相加。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm09-q2",
   "kpId": "sm09",
   "type": "choice",
   "difficulty": 2,
   "stem": "a=(1,2)，b=(3,-1)，则 a·b=（　）",
   "options": [
    "1",
    "-1",
    "5",
    "7"
   ],
   "answer": "1",
   "answerIndex": 0,
   "explanation": "1×3+2×(-1)=1。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm09-q3",
   "kpId": "sm09",
   "type": "choice",
   "difficulty": 1,
   "stem": "a=(3,4)，则 |a|=（　）",
   "options": [
    "25",
    "5",
    "7",
    "1"
   ],
   "answer": "5",
   "answerIndex": 1,
   "explanation": "√(9+16)=5。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm09-q4",
   "kpId": "sm09",
   "type": "fill",
   "difficulty": 2,
   "stem": "a=(2,k)，b=(1,-1)，a⊥b，则 k=____。",
   "options": [],
   "answer": "2",
   "answerIndex": null,
   "explanation": "a·b=2-k=0，k=2。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm09-q5",
   "kpId": "sm09",
   "type": "solve",
   "difficulty": 2,
   "stem": "a=(3,1)，b=(1,1)，求 |a-b|。",
   "options": [],
   "answer": "2",
   "answerIndex": null,
   "explanation": "a-b=(2,0)，模为 2。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm10-q1",
   "kpId": "sm10",
   "type": "choice",
   "difficulty": 1,
   "stem": "(1+i)(1-i)=（　）",
   "options": [
    "1",
    "2",
    "0",
    "2i"
   ],
   "answer": "2",
   "answerIndex": 1,
   "explanation": "1-i²=1+1=2。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm10-q2",
   "kpId": "sm10",
   "type": "choice",
   "difficulty": 2,
   "stem": "i²⁰²⁵=（　）",
   "options": [
    "i",
    "-1",
    "-i",
    "1"
   ],
   "answer": "i",
   "answerIndex": 0,
   "explanation": "2025÷4 余 1，i¹=i。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm10-q3",
   "kpId": "sm10",
   "type": "choice",
   "difficulty": 1,
   "stem": "z=3-4i 的模是（　）",
   "options": [
    "7",
    "25",
    "1",
    "5"
   ],
   "answer": "5",
   "answerIndex": 3,
   "explanation": "√(9+16)=5。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm10-q4",
   "kpId": "sm10",
   "type": "fill",
   "difficulty": 1,
   "stem": "(2+i)+(1-3i)=____。",
   "options": [],
   "answer": "3-2i",
   "answerIndex": null,
   "explanation": "实部虚部分别相加。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm10-q5",
   "kpId": "sm10",
   "type": "solve",
   "difficulty": 2,
   "stem": "解方程 z(1+i)=2（z 为复数）。",
   "options": [],
   "answer": "1-i",
   "answerIndex": null,
   "explanation": "z=2/(1+i)=2(1-i)/2=1-i。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm11-q1",
   "kpId": "sm11",
   "type": "choice",
   "difficulty": 1,
   "stem": "三角形三边 a=3，b=4，C=90°，则 c=（　）",
   "options": [
    "6",
    "5",
    "7",
    "√7"
   ],
   "answer": "5",
   "answerIndex": 1,
   "explanation": "勾股定理 c=5。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm11-q2",
   "kpId": "sm11",
   "type": "choice",
   "difficulty": 2,
   "stem": "△ABC 中 A=30°，a=2，则外接圆半径 R=（　）",
   "options": [
    "√3",
    "1",
    "2",
    "4"
   ],
   "answer": "2",
   "answerIndex": 2,
   "explanation": "a/sinA=2R，2/(1/2)=4，R=2。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm11-q3",
   "kpId": "sm11",
   "type": "choice",
   "difficulty": 2,
   "stem": "a=2，b=3，c=√7，则角 C=（　）",
   "options": [
    "60°",
    "120°",
    "30°",
    "90°"
   ],
   "answer": "60°",
   "answerIndex": 0,
   "explanation": "cosC=(4+9-7)/(2×2×3)=1/2，C=60°。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm11-q4",
   "kpId": "sm11",
   "type": "fill",
   "difficulty": 2,
   "stem": "a=2，b=3，C=30°，三角形面积 S=____。",
   "options": [],
   "answer": "3/2",
   "answerIndex": null,
   "explanation": "S=½×2×3×sin30°=3/2。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm11-q5",
   "kpId": "sm11",
   "type": "solve",
   "difficulty": 3,
   "stem": "△ABC 中 a=√3，b=1，A=60°，求 B。",
   "options": [],
   "answer": "30°",
   "answerIndex": null,
   "explanation": "sinB=bsinA/a=(√3/2)/√3=1/2，a>b 故 A>B，B=30°。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm12-q1",
   "kpId": "sm12",
   "type": "choice",
   "difficulty": 2,
   "stem": "判定直线 l∥平面 α 的条件是（　）",
   "options": [
    "l 平行于 α 内两条直线",
    "l 平行于 α 内一条直线",
    "l 不在 α 内且平行于 α 内一条直线",
    "l 与 α 无公共点"
   ],
   "answer": "l 不在 α 内且平行于 α 内一条直线",
   "answerIndex": 2,
   "explanation": "线面平行判定须线在面外。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm12-q2",
   "kpId": "sm12",
   "type": "choice",
   "difficulty": 2,
   "stem": "异面直线所成角的取值范围是（　）",
   "options": [
    "(0,π)",
    "[0,π)",
    "[0,π/2]",
    "(0,π/2]"
   ],
   "answer": "(0,π/2]",
   "answerIndex": 3,
   "explanation": "异面角大于 0 不超过 90°。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm12-q3",
   "kpId": "sm12",
   "type": "choice",
   "difficulty": 1,
   "stem": "正方体中，与一条棱异面的棱有（　）条",
   "options": [
    "4",
    "8",
    "6",
    "2"
   ],
   "answer": "4",
   "answerIndex": 0,
   "explanation": "每条棱有 4 条异面棱。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm12-q4",
   "kpId": "sm12",
   "type": "fill",
   "difficulty": 2,
   "stem": "直线垂直于平面内两条____直线，则该直线垂直于此平面。",
   "options": [],
   "answer": "相交",
   "answerIndex": null,
   "explanation": "线面垂直判定须两条相交直线。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm12-q5",
   "kpId": "sm12",
   "type": "solve",
   "difficulty": 3,
   "stem": "正方体 ABCD-A₁B₁C₁D₁ 棱长为 1，求直线 A₁B 与平面 ABCD 所成角。",
   "options": [],
   "answer": "45°",
   "answerIndex": null,
   "explanation": "A₁ 在底面投影为 A，∠A₁BA 为线面角，tan=AA₁/AB=1，角为 45°。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm13-q1",
   "kpId": "sm13",
   "type": "choice",
   "difficulty": 1,
   "stem": "半径为 2 的球表面积是（　）",
   "options": [
    "8π",
    "16π",
    "32π",
    "4π"
   ],
   "answer": "16π",
   "answerIndex": 1,
   "explanation": "S=4πR²=16π。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm13-q2",
   "kpId": "sm13",
   "type": "choice",
   "difficulty": 1,
   "stem": "圆柱底面半径 1、高 2，体积是（　）",
   "options": [
    "2π",
    "π",
    "8π",
    "4π"
   ],
   "answer": "2π",
   "answerIndex": 0,
   "explanation": "V=πr²h=2π。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm13-q3",
   "kpId": "sm13",
   "type": "choice",
   "difficulty": 2,
   "stem": "圆锥底面半径 3、高 4，侧面积是（　）",
   "options": [
    "12π",
    "9π",
    "24π",
    "15π"
   ],
   "answer": "15π",
   "answerIndex": 3,
   "explanation": "母线 l=5，侧面积 πrl=15π。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm13-q4",
   "kpId": "sm13",
   "type": "fill",
   "difficulty": 1,
   "stem": "棱长为 2 的正方体体积是____。",
   "options": [],
   "answer": "8",
   "answerIndex": null,
   "explanation": "2³=8。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm13-q5",
   "kpId": "sm13",
   "type": "solve",
   "difficulty": 2,
   "stem": "球的体积为 36π，求球的半径。",
   "options": [],
   "answer": "3",
   "answerIndex": null,
   "explanation": "4/3πR³=36π，R³=27，R=3。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm14-q1",
   "kpId": "sm14",
   "type": "choice",
   "difficulty": 1,
   "stem": "数据 2，4，6，8 的平均数是（　）",
   "options": [
    "4",
    "6",
    "20",
    "5"
   ],
   "answer": "5",
   "answerIndex": 3,
   "explanation": "(2+4+6+8)/4=5。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm14-q2",
   "kpId": "sm14",
   "type": "choice",
   "difficulty": 2,
   "stem": "数据 1，2，3 的方差是（　）",
   "options": [
    "1",
    "1/3",
    "2",
    "2/3"
   ],
   "answer": "2/3",
   "answerIndex": 3,
   "explanation": "平均 2，方差=(1+0+1)/3=2/3。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm14-q3",
   "kpId": "sm14",
   "type": "choice",
   "difficulty": 1,
   "stem": "数据 1，3，5，7，9 的中位数是（　）",
   "options": [
    "5",
    "4",
    "3",
    "7"
   ],
   "answer": "5",
   "answerIndex": 0,
   "explanation": "中间数 5。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm14-q4",
   "kpId": "sm14",
   "type": "fill",
   "difficulty": 2,
   "stem": "总体分层差异明显时，宜用____抽样。",
   "options": [],
   "answer": "分层",
   "answerIndex": null,
   "explanation": "分层抽样按比例抽取。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm14-q5",
   "kpId": "sm14",
   "type": "solve",
   "difficulty": 2,
   "stem": "甲、乙两组数据平均数相同，方差分别为 2 和 5，哪组更稳定？为什么？",
   "options": [],
   "answer": "甲更稳定，方差越小数据越集中、越稳定",
   "answerIndex": null,
   "explanation": "方差小更稳定。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm15-q1",
   "kpId": "sm15",
   "type": "choice",
   "difficulty": 1,
   "stem": "掷一枚骰子，点数为偶数的概率是（　）",
   "options": [
    "1/3",
    "1/6",
    "2/3",
    "1/2"
   ],
   "answer": "1/2",
   "answerIndex": 3,
   "explanation": "偶数 3 个，共 6 个，1/2。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm15-q2",
   "kpId": "sm15",
   "type": "choice",
   "difficulty": 1,
   "stem": "袋中有 3 个红球 2 个白球，任摸一球为红球的概率是（　）",
   "options": [
    "1/2",
    "3/2",
    "2/5",
    "3/5"
   ],
   "answer": "3/5",
   "answerIndex": 3,
   "explanation": "3/(3+2)=3/5。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm15-q3",
   "kpId": "sm15",
   "type": "choice",
   "difficulty": 2,
   "stem": "事件 A 与 Ā 是对立事件，则 P(A)+P(Ā)=（　）",
   "options": [
    "1/2",
    "1",
    "0",
    "不确定"
   ],
   "answer": "1",
   "answerIndex": 1,
   "explanation": "对立事件概率和为 1。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm15-q4",
   "kpId": "sm15",
   "type": "fill",
   "difficulty": 2,
   "stem": "抛两枚硬币，两枚都正面向上的概率是____。",
   "options": [],
   "answer": "1/4",
   "answerIndex": null,
   "explanation": "共 4 种等可能结果，1 种符合。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm15-q5",
   "kpId": "sm15",
   "type": "solve",
   "difficulty": 3,
   "stem": "5 人中任选 2 人，求选中甲的概率。",
   "options": [],
   "answer": "2/5",
   "answerIndex": null,
   "explanation": "总选法 C(5,2)=10，含甲选法 4 种，4/10=2/5。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm16-q1",
   "kpId": "sm16",
   "type": "choice",
   "difficulty": 1,
   "stem": "a=(1,0,1)，b=(0,1,1)，则 a·b=（　）",
   "options": [
    "0",
    "2",
    "√2",
    "1"
   ],
   "answer": "1",
   "answerIndex": 3,
   "explanation": "0+0+1=1。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm16-q2",
   "kpId": "sm16",
   "type": "choice",
   "difficulty": 1,
   "stem": "a=(1,2,2)，则 |a|=（　）",
   "options": [
    "5",
    "9",
    "3",
    "√5"
   ],
   "answer": "3",
   "answerIndex": 2,
   "explanation": "√(1+4+4)=3。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm16-q3",
   "kpId": "sm16",
   "type": "choice",
   "difficulty": 2,
   "stem": "平面的法向量 n 与平面内任意向量 a 的关系是（　）",
   "options": [
    "平行",
    "无关",
    "相等",
    "垂直"
   ],
   "answer": "垂直",
   "answerIndex": 3,
   "explanation": "法向量垂直于平面内所有向量。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm16-q4",
   "kpId": "sm16",
   "type": "fill",
   "difficulty": 2,
   "stem": "a=(1,2,3)，b=(2,4,k)，a∥b，则 k=____。",
   "options": [],
   "answer": "6",
   "answerIndex": null,
   "explanation": "坐标成比例 1:2，k=6。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm16-q5",
   "kpId": "sm16",
   "type": "solve",
   "difficulty": 3,
   "stem": "a=(1,0,0)，b=(1,1,0)，求 a 与 b 夹角的余弦值。",
   "options": [],
   "answer": "√2/2",
   "answerIndex": null,
   "explanation": "cos=a·b/(|a||b|)=1/(1×√2)=√2/2。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm17-q1",
   "kpId": "sm17",
   "type": "choice",
   "difficulty": 1,
   "stem": "直线 y=2x+1 的斜率是（　）",
   "options": [
    "2",
    "1/2",
    "-2",
    "1"
   ],
   "answer": "2",
   "answerIndex": 0,
   "explanation": "斜截式斜率 2。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm17-q2",
   "kpId": "sm17",
   "type": "choice",
   "difficulty": 2,
   "stem": "直线 l₁:y=2x+1 与 l₂:y=2x-3 的位置关系是（　）",
   "options": [
    "垂直",
    "重合",
    "相交",
    "平行"
   ],
   "answer": "平行",
   "answerIndex": 3,
   "explanation": "斜率相等截距不同，平行。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm17-q3",
   "kpId": "sm17",
   "type": "choice",
   "difficulty": 1,
   "stem": "圆 x²+y²=4 的半径是（　）",
   "options": [
    "4",
    "16",
    "1",
    "2"
   ],
   "answer": "2",
   "answerIndex": 3,
   "explanation": "r²=4，r=2。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm17-q4",
   "kpId": "sm17",
   "type": "fill",
   "difficulty": 2,
   "stem": "点 (1,1) 到直线 3x+4y-5=0 的距离是____。",
   "options": [],
   "answer": "2/5",
   "answerIndex": null,
   "explanation": "|3+4-5|/√(9+16)=2/5。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm17-q5",
   "kpId": "sm17",
   "type": "solve",
   "difficulty": 2,
   "stem": "求圆 (x-1)²+(y-2)²=9 的圆心和半径。",
   "options": [],
   "answer": "圆心 (1,2)，半径 3",
   "answerIndex": null,
   "explanation": "标准方程直接读出。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm18-q1",
   "kpId": "sm18",
   "type": "choice",
   "difficulty": 1,
   "stem": "椭圆 x²/25+y²/9=1 的焦点坐标是（　）",
   "options": [
    "(0,±4)",
    "(±4,0)",
    "(±5,0)",
    "(±3,0)"
   ],
   "answer": "(±4,0)",
   "answerIndex": 1,
   "explanation": "c²=25-9=16，焦点 (±4,0)。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm18-q2",
   "kpId": "sm18",
   "type": "choice",
   "difficulty": 1,
   "stem": "椭圆 x²/25+y²/9=1 的长轴长是（　）",
   "options": [
    "10",
    "8",
    "5",
    "6"
   ],
   "answer": "10",
   "answerIndex": 0,
   "explanation": "2a=10。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm18-q3",
   "kpId": "sm18",
   "type": "choice",
   "difficulty": 2,
   "stem": "椭圆上点 P 到两焦点距离之和等于（　）",
   "options": [
    "2a",
    "a",
    "b",
    "2c"
   ],
   "answer": "2a",
   "answerIndex": 0,
   "explanation": "定义 PF₁+PF₂=2a。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm18-q4",
   "kpId": "sm18",
   "type": "fill",
   "difficulty": 1,
   "stem": "椭圆离心率 e 的取值范围是____。",
   "options": [],
   "answer": "(0,1)",
   "answerIndex": null,
   "explanation": "e=c/a，c<a。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm18-q5",
   "kpId": "sm18",
   "type": "solve",
   "difficulty": 2,
   "stem": "椭圆焦点在 x 轴，a=5，c=3，求其标准方程。",
   "options": [],
   "answer": "x²/25+y²/16=1",
   "answerIndex": null,
   "explanation": "b²=a²-c²=16。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm19-q1",
   "kpId": "sm19",
   "type": "choice",
   "difficulty": 2,
   "stem": "双曲线 x²/9-y²/16=1 的渐近线方程是（　）",
   "options": [
    "y=±x",
    "y=±4/3x",
    "y=±3/4x",
    "y=±9/16x"
   ],
   "answer": "y=±4/3x",
   "answerIndex": 1,
   "explanation": "渐近线 y=±(b/a)x=±4/3x。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm19-q2",
   "kpId": "sm19",
   "type": "choice",
   "difficulty": 1,
   "stem": "抛物线 y²=4x 的焦点坐标是（　）",
   "options": [
    "(1,0)",
    "(0,1)",
    "(-1,0)",
    "(2,0)"
   ],
   "answer": "(1,0)",
   "answerIndex": 0,
   "explanation": "2p=4，p/2=1。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm19-q3",
   "kpId": "sm19",
   "type": "choice",
   "difficulty": 2,
   "stem": "双曲线上点 P 到两焦点距离之差的绝对值等于（　）",
   "options": [
    "a",
    "2a",
    "2c",
    "2b"
   ],
   "answer": "2a",
   "answerIndex": 1,
   "explanation": "定义 |PF₁-PF₂|=2a。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm19-q4",
   "kpId": "sm19",
   "type": "fill",
   "difficulty": 1,
   "stem": "抛物线 y²=8x 的焦点坐标是____。",
   "options": [],
   "answer": "(2,0)",
   "answerIndex": null,
   "explanation": "2p=8，焦点 (2,0)。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm19-q5",
   "kpId": "sm19",
   "type": "solve",
   "difficulty": 2,
   "stem": "双曲线 a=3，b=4，求离心率。",
   "options": [],
   "answer": "5/3",
   "answerIndex": null,
   "explanation": "c=√(9+16)=5，e=c/a=5/3。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm20-q1",
   "kpId": "sm20",
   "type": "choice",
   "difficulty": 1,
   "stem": "等差数列 a₁=2，d=3，则 a₅=（　）",
   "options": [
    "14",
    "20",
    "17",
    "11"
   ],
   "answer": "14",
   "answerIndex": 0,
   "explanation": "a₅=2+4×3=14。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm20-q2",
   "kpId": "sm20",
   "type": "choice",
   "difficulty": 2,
   "stem": "等比数列 a₁=1，q=2，则 S₄=（　）",
   "options": [
    "15",
    "31",
    "16",
    "7"
   ],
   "answer": "15",
   "answerIndex": 0,
   "explanation": "1+2+4+8=15。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm20-q3",
   "kpId": "sm20",
   "type": "choice",
   "difficulty": 2,
   "stem": "等差数列前 n 项和公式是（　）",
   "options": [
    "Sₙ=na₁",
    "Sₙ=n²",
    "Sₙ=a₁(1-qⁿ)/(1-q)",
    "Sₙ=n(a₁+aₙ)/2"
   ],
   "answer": "Sₙ=n(a₁+aₙ)/2",
   "answerIndex": 3,
   "explanation": "等差求和梯形公式。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm20-q4",
   "kpId": "sm20",
   "type": "fill",
   "difficulty": 2,
   "stem": "等差数列 a₃=5，a₅=9，则公差 d=____。",
   "options": [],
   "answer": "2",
   "answerIndex": null,
   "explanation": "a₅-a₃=2d=4，d=2。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm20-q5",
   "kpId": "sm20",
   "type": "solve",
   "difficulty": 2,
   "stem": "等比数列 a₁=3，q=2，求 a₄。",
   "options": [],
   "answer": "24",
   "answerIndex": null,
   "explanation": "a₄=3×2³=24。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm21-q1",
   "kpId": "sm21",
   "type": "choice",
   "difficulty": 1,
   "stem": "(x³)′=（　）",
   "options": [
    "3x²",
    "x⁴/4",
    "x²",
    "3x"
   ],
   "answer": "3x²",
   "answerIndex": 0,
   "explanation": "幂函数求导降次。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm21-q2",
   "kpId": "sm21",
   "type": "choice",
   "difficulty": 1,
   "stem": "(sinx)′=（　）",
   "options": [
    "cosx",
    "-sinx",
    "sinx",
    "-cosx"
   ],
   "answer": "cosx",
   "answerIndex": 0,
   "explanation": "正弦导数是余弦。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm21-q3",
   "kpId": "sm21",
   "type": "choice",
   "difficulty": 2,
   "stem": "f(x)=x²+2x，则 f′(1)=（　）",
   "options": [
    "4",
    "1",
    "2",
    "3"
   ],
   "answer": "4",
   "answerIndex": 0,
   "explanation": "f′(x)=2x+2，f′(1)=4。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm21-q4",
   "kpId": "sm21",
   "type": "fill",
   "difficulty": 1,
   "stem": "(lnx)′=____。",
   "options": [],
   "answer": "1/x",
   "answerIndex": null,
   "explanation": "对数求导公式。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm21-q5",
   "kpId": "sm21",
   "type": "solve",
   "difficulty": 2,
   "stem": "f(x)=x³-3x，求 f′(2)。",
   "options": [],
   "answer": "9",
   "answerIndex": null,
   "explanation": "f′(x)=3x²-3，f′(2)=12-3=9。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm22-q1",
   "kpId": "sm22",
   "type": "choice",
   "difficulty": 2,
   "stem": "f(x)=x³-3x 的单调递增区间是（　）",
   "options": [
    "(-1,1)",
    "(0,+∞)",
    "(-∞,-1) 和 (1,+∞)",
    "全体实数"
   ],
   "answer": "(-∞,-1) 和 (1,+∞)",
   "answerIndex": 2,
   "explanation": "f′=3x²-3>0 得 x<-1 或 x>1。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm22-q2",
   "kpId": "sm22",
   "type": "choice",
   "difficulty": 2,
   "stem": "f(x)=x³-3x 的极大值点是（　）",
   "options": [
    "x=0",
    "x=-1",
    "x=1",
    "x=3"
   ],
   "answer": "x=-1",
   "answerIndex": 1,
   "explanation": "x=-1 左增右减，极大值点。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm22-q3",
   "kpId": "sm22",
   "type": "choice",
   "difficulty": 3,
   "stem": "f(x)=x²-4x 在 [0,3] 上的最小值是（　）",
   "options": [
    "-4",
    "-1",
    "-3",
    "0"
   ],
   "answer": "-4",
   "answerIndex": 0,
   "explanation": "顶点 x=2 处 f=-4，在区间内。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm22-q4",
   "kpId": "sm22",
   "type": "fill",
   "difficulty": 1,
   "stem": "在区间内 f′(x)>0，则 f(x) 在该区间单调____。",
   "options": [],
   "answer": "递增",
   "answerIndex": null,
   "explanation": "导数正函数增。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm22-q5",
   "kpId": "sm22",
   "type": "solve",
   "difficulty": 3,
   "stem": "求 f(x)=x³-3x²+1 的极大值与极小值。",
   "options": [],
   "answer": "极大值 f(0)=1，极小值 f(2)=-3",
   "answerIndex": null,
   "explanation": "f′=3x(x-2)，x=0 极大、x=2 极小。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm23-q1",
   "kpId": "sm23",
   "type": "choice",
   "difficulty": 1,
   "stem": "C(5,2)=（　）",
   "options": [
    "10",
    "25",
    "20",
    "5"
   ],
   "answer": "10",
   "answerIndex": 0,
   "explanation": "5×4/2=10。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm23-q2",
   "kpId": "sm23",
   "type": "choice",
   "difficulty": 1,
   "stem": "A(4,2)=（　）",
   "options": [
    "12",
    "6",
    "24",
    "16"
   ],
   "answer": "12",
   "answerIndex": 0,
   "explanation": "4×3=12。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm23-q3",
   "kpId": "sm23",
   "type": "choice",
   "difficulty": 2,
   "stem": "(x+1)⁴ 展开式中 x³ 的系数是（　）",
   "options": [
    "1",
    "6",
    "4",
    "3"
   ],
   "answer": "4",
   "answerIndex": 2,
   "explanation": "C(4,1)=4。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm23-q4",
   "kpId": "sm23",
   "type": "fill",
   "difficulty": 1,
   "stem": "5 人排成一排，排法有____种。",
   "options": [],
   "answer": "120",
   "answerIndex": null,
   "explanation": "5!=120。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm23-q5",
   "kpId": "sm23",
   "type": "solve",
   "difficulty": 2,
   "stem": "求 (1+x)⁶ 展开式中 x² 的系数。",
   "options": [],
   "answer": "15",
   "answerIndex": null,
   "explanation": "C(6,2)=15。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm24-q1",
   "kpId": "sm24",
   "type": "choice",
   "difficulty": 2,
   "stem": "X~B(10,0.5)，则 E(X)=（　）",
   "options": [
    "2.5",
    "5",
    "10",
    "0.5"
   ],
   "answer": "5",
   "answerIndex": 1,
   "explanation": "E=np=5。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  },
  {
   "id": "sm24-q2",
   "kpId": "sm24",
   "type": "choice",
   "difficulty": 2,
   "stem": "X 服从正态分布 N(μ,σ²)，则 P(X<μ)=（　）",
   "options": [
    "1",
    "不确定",
    "0",
    "0.5"
   ],
   "answer": "0.5",
   "answerIndex": 3,
   "explanation": "关于 μ 对称。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  },
  {
   "id": "sm24-q3",
   "kpId": "sm24",
   "type": "choice",
   "difficulty": 1,
   "stem": "随机变量分布列中各概率之和等于（　）",
   "options": [
    "0",
    "不确定",
    "0.5",
    "1"
   ],
   "answer": "1",
   "answerIndex": 3,
   "explanation": "概率和为 1。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  },
  {
   "id": "sm24-q4",
   "kpId": "sm24",
   "type": "fill",
   "difficulty": 2,
   "stem": "E(2X+1)=____（用 E(X) 表示）。",
   "options": [],
   "answer": "2E(X)+1",
   "answerIndex": null,
   "explanation": "E(aX+b)=aE(X)+b。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  },
  {
   "id": "sm24-q5",
   "kpId": "sm24",
   "type": "solve",
   "difficulty": 3,
   "stem": "X~B(4,1/2)，求 P(X=2)。",
   "options": [],
   "answer": "3/8",
   "answerIndex": null,
   "explanation": "C(4,2)(1/2)⁴=6/16=3/8。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  }
 ],
 "probes": [
  {
   "id": "sm01-p1",
   "kpId": "sm01",
   "stem": "p⇒q 时，p 是 q 的什么条件？",
   "options": [
    "充分条件",
    "充要条件",
    "必要条件"
   ],
   "answer": "充分条件",
   "answerIndex": 0,
   "explanation": "p 能推出 q，p 充分。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm01-p2",
   "kpId": "sm01",
   "stem": "A={1,2}，B={2,3}，A∪B 是？",
   "options": [
    "{2}",
    "{1,3}",
    "{1,2,3}"
   ],
   "answer": "{1,2,3}",
   "answerIndex": 2,
   "explanation": "并集取全部元素去重。",
   "rootCauseHint": "充分与必要方向弄反；补集漏端点；命题否定只否结论不改量词。"
  },
  {
   "id": "sm02-p1",
   "kpId": "sm02",
   "stem": "判奇偶性第一步查什么？",
   "options": [
    "定义域是否关于原点对称",
    "单调性",
    "值域"
   ],
   "answer": "定义域是否关于原点对称",
   "answerIndex": 0,
   "explanation": "定义域不对称必非奇非偶。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm02-p2",
   "kpId": "sm02",
   "stem": "二次函数 y=(x-1)²+2 的顶点是？",
   "options": [
    "(-1,2)",
    "(1,-2)",
    "(1,2)"
   ],
   "answer": "(1,2)",
   "answerIndex": 2,
   "explanation": "顶点式读 (1,2)。",
   "rootCauseHint": "判奇偶不查定义域对称；单调区间写成并集或漏端点。"
  },
  {
   "id": "sm03-p1",
   "kpId": "sm03",
   "stem": "aᵐ·aⁿ 等于？",
   "options": [
    "aᵐ⁻ⁿ",
    "aᵐⁿ",
    "aᵐ⁺ⁿ"
   ],
   "answer": "aᵐ⁺ⁿ",
   "answerIndex": 2,
   "explanation": "同底相乘指数相加。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm03-p2",
   "kpId": "sm03",
   "stem": "0<a<1 时 y=aˣ 的单调性是？",
   "options": [
    "递减",
    "递增",
    "不变"
   ],
   "answer": "递减",
   "answerIndex": 0,
   "explanation": "底数小于 1 递减。",
   "rootCauseHint": "指数相乘误作指数相乘；底数大小与单调性对应反了。"
  },
  {
   "id": "sm04-p1",
   "kpId": "sm04",
   "stem": "logₐ(MN) 等于？",
   "options": [
    "logₐ(M+N)",
    "logₐM+logₐN",
    "logₐM·logₐN"
   ],
   "answer": "logₐM+logₐN",
   "answerIndex": 1,
   "explanation": "积的对数等于对数的和。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm04-p2",
   "kpId": "sm04",
   "stem": "y=logₐx 必过哪一点？",
   "options": [
    "(1,0)",
    "(0,0)",
    "(0,1)"
   ],
   "answer": "(1,0)",
   "answerIndex": 0,
   "explanation": "logₐ1=0，过 (1,0)。",
   "rootCauseHint": "把 log(M+N) 拆成 logM+logN；忘记真数大于零。"
  },
  {
   "id": "sm05-p1",
   "kpId": "sm05",
   "stem": "第二象限角的正弦符号是？",
   "options": [
    "正",
    "负",
    "零"
   ],
   "answer": "正",
   "answerIndex": 0,
   "explanation": "一全正、二正弦、三正切、四余弦。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm05-p2",
   "kpId": "sm05",
   "stem": "sin(π-α) 等于？",
   "options": [
    "sinα",
    "cosα",
    "-sinα"
   ],
   "answer": "sinα",
   "answerIndex": 0,
   "explanation": "sin(π-α)=sinα。",
   "rootCauseHint": "象限符号判断错；诱导公式变名与符号两步混淆。"
  },
  {
   "id": "sm06-p1",
   "kpId": "sm06",
   "stem": "cos2α 用 sinα 表示是？",
   "options": [
    "1+2sin²α",
    "2sin²α-1",
    "1-2sin²α"
   ],
   "answer": "1-2sin²α",
   "answerIndex": 2,
   "explanation": "cos2α=1-2sin²α。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm06-p2",
   "kpId": "sm06",
   "stem": "sin(α+β) 展开是？",
   "options": [
    "sinαsinβ+cosαcosβ",
    "sinαcosβ-cosαsinβ",
    "sinαcosβ+cosαsinβ"
   ],
   "answer": "sinαcosβ+cosαsinβ",
   "answerIndex": 2,
   "explanation": "正弦和角公式。",
   "rootCauseHint": "二倍角公式三种形式混用；和差公式符号写反。"
  },
  {
   "id": "sm07-p1",
   "kpId": "sm07",
   "stem": "y=sin(ωx) 的周期公式是？",
   "options": [
    "π/ω",
    "2π/|ω|",
    "ω/2π"
   ],
   "answer": "2π/|ω|",
   "answerIndex": 1,
   "explanation": "T=2π/|ω|。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm07-p2",
   "kpId": "sm07",
   "stem": "图象平移「左加右减」是对谁而言？",
   "options": [
    "x",
    "A",
    "y"
   ],
   "answer": "x",
   "answerIndex": 0,
   "explanation": "对自变量 x 而言。",
   "rootCauseHint": "平移量误作 φ 而非 φ/ω；周期公式漏 2π。"
  },
  {
   "id": "sm08-p1",
   "kpId": "sm08",
   "stem": "函数的零点是？",
   "options": [
    "使 f(x)=0 的 x 值",
    "一个点",
    "最大值"
   ],
   "answer": "使 f(x)=0 的 x 值",
   "answerIndex": 0,
   "explanation": "零点是数不是点。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm08-p2",
   "kpId": "sm08",
   "stem": "零点存在定理需要的前提是？",
   "options": [
    "函数在区间上连续",
    "单调",
    "可导"
   ],
   "answer": "函数在区间上连续",
   "answerIndex": 0,
   "explanation": "连续是前提。",
   "rootCauseHint": "零点说成点坐标；端点异号却不提连续条件。"
  },
  {
   "id": "sm09-p1",
   "kpId": "sm09",
   "stem": "a⊥b 的坐标条件是？",
   "options": [
    "x₁=x₂",
    "x₁y₂=x₂y₁",
    "x₁x₂+y₁y₂=0"
   ],
   "answer": "x₁x₂+y₁y₂=0",
   "answerIndex": 2,
   "explanation": "垂直数量积为零。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm09-p2",
   "kpId": "sm09",
   "stem": "数量积 a·b 的结果是？",
   "options": [
    "实数",
    "角度",
    "向量"
   ],
   "answer": "实数",
   "answerIndex": 0,
   "explanation": "数量积是实数。",
   "rootCauseHint": "数量积误算成向量；平行与垂直条件混淆。"
  },
  {
   "id": "sm10-p1",
   "kpId": "sm10",
   "stem": "i² 等于？",
   "options": [
    "i",
    "1",
    "-1"
   ],
   "answer": "-1",
   "answerIndex": 2,
   "explanation": "i²=-1。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm10-p2",
   "kpId": "sm10",
   "stem": "z=2+3i 的共轭复数是？",
   "options": [
    "3+2i",
    "2-3i",
    "-2+3i"
   ],
   "answer": "2-3i",
   "answerIndex": 1,
   "explanation": "虚部变号。",
   "rootCauseHint": "i 的幂周期算错；除法不乘共轭分母实数化。"
  },
  {
   "id": "sm11-p1",
   "kpId": "sm11",
   "stem": "正弦定理 a/sinA 等于？",
   "options": [
    "R/2",
    "R",
    "2R"
   ],
   "answer": "2R",
   "answerIndex": 2,
   "explanation": "a/sinA=2R。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm11-p2",
   "kpId": "sm11",
   "stem": "大边对什么角？",
   "options": [
    "小角",
    "大角",
    "直角"
   ],
   "answer": "大角",
   "answerIndex": 1,
   "explanation": "大边对大角。",
   "rootCauseHint": "正弦定理多解漏判（大边对大角）；余弦定理符号写反。"
  },
  {
   "id": "sm12-p1",
   "kpId": "sm12",
   "stem": "线面平行判定中直线须在平面？",
   "options": [
    "上",
    "外",
    "内"
   ],
   "answer": "外",
   "answerIndex": 1,
   "explanation": "线在面外。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm12-p2",
   "kpId": "sm12",
   "stem": "线面角的范围是？",
   "options": [
    "[0,π/2]",
    "(0,π)",
    "[0,π]"
   ],
   "answer": "[0,π/2]",
   "answerIndex": 0,
   "explanation": "线面角 0 到 90°。",
   "rootCauseHint": "判定定理漏条件：平行忘「线外」，垂直忘「相交」。"
  },
  {
   "id": "sm13-p1",
   "kpId": "sm13",
   "stem": "圆锥体积公式含系数？",
   "options": [
    "1/3",
    "1",
    "1/2"
   ],
   "answer": "1/3",
   "answerIndex": 0,
   "explanation": "锥体 V=⅓Sh。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm13-p2",
   "kpId": "sm13",
   "stem": "球表面积公式是？",
   "options": [
    "πR²",
    "4πR²",
    "4/3πR³"
   ],
   "answer": "4πR²",
   "answerIndex": 1,
   "explanation": "S=4πR²。",
   "rootCauseHint": "锥体体积漏 ⅓；侧面积与全面积混淆。"
  },
  {
   "id": "sm14-p1",
   "kpId": "sm14",
   "stem": "方差刻画数据的什么？",
   "options": [
    "中心位置",
    "最大值",
    "离散程度"
   ],
   "answer": "离散程度",
   "answerIndex": 2,
   "explanation": "方差看离散程度。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm14-p2",
   "kpId": "sm14",
   "stem": "标准差是方差的？",
   "options": [
    "算术平方根",
    "平方",
    "倒数"
   ],
   "answer": "算术平方根",
   "answerIndex": 0,
   "explanation": "标准差=√方差。",
   "rootCauseHint": "方差与标准差混淆；中位数偶数个数据取中间两数平均。"
  },
  {
   "id": "sm15-p1",
   "kpId": "sm15",
   "stem": "古典概型的前提是？",
   "options": [
    "每个结果等可能且有限",
    "结果无限",
    "互斥"
   ],
   "answer": "每个结果等可能且有限",
   "answerIndex": 0,
   "explanation": "有限等可能。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm15-p2",
   "kpId": "sm15",
   "stem": "对立事件一定是？",
   "options": [
    "不可能事件",
    "独立事件",
    "互斥事件"
   ],
   "answer": "互斥事件",
   "answerIndex": 2,
   "explanation": "对立必互斥，反之不然。",
   "rootCauseHint": "样本空间数错；互斥与对立混淆。"
  },
  {
   "id": "sm16-p1",
   "kpId": "sm16",
   "stem": "空间向量数量积坐标公式是？",
   "options": [
    "x₁y₂-x₂y₁",
    "x₁+x₂+y₁+y₂",
    "x₁x₂+y₁y₂+z₁z₂"
   ],
   "answer": "x₁x₂+y₁y₂+z₁z₂",
   "answerIndex": 2,
   "explanation": "对应坐标乘积和。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm16-p2",
   "kpId": "sm16",
   "stem": "法向量与平面内向量的数量积是？",
   "options": [
    "-1",
    "0",
    "1"
   ],
   "answer": "0",
   "answerIndex": 1,
   "explanation": "垂直数量积为零。",
   "rootCauseHint": "线面角与向量夹角互余关系弄反；法向量求错符号。"
  },
  {
   "id": "sm17-p1",
   "kpId": "sm17",
   "stem": "两直线垂直的斜率关系是？",
   "options": [
    "k₁+k₂=0",
    "k₁=k₂",
    "k₁k₂=-1"
   ],
   "answer": "k₁k₂=-1",
   "answerIndex": 2,
   "explanation": "垂直斜率乘积 -1。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm17-p2",
   "kpId": "sm17",
   "stem": "直线与圆相切时 d 与 r 关系是？",
   "options": [
    "d<r",
    "d>r",
    "d=r"
   ],
   "answer": "d=r",
   "answerIndex": 2,
   "explanation": "相切 d=r。",
   "rootCauseHint": "距离公式分母漏根号；圆方程配方符号错。"
  },
  {
   "id": "sm18-p1",
   "kpId": "sm18",
   "stem": "椭圆中 a、b、c 关系是？",
   "options": [
    "a²=b²+c²",
    "b²=a²+c²",
    "c²=a²+b²"
   ],
   "answer": "a²=b²+c²",
   "answerIndex": 0,
   "explanation": "椭圆 a 最大。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm18-p2",
   "kpId": "sm18",
   "stem": "离心率越接近 1，椭圆越？",
   "options": [
    "扁",
    "不变",
    "圆"
   ],
   "answer": "扁",
   "answerIndex": 0,
   "explanation": "e 越大越扁。",
   "rootCauseHint": "a、b、c 关系写成 c²=a²+b²（与双曲线混）；焦点位置看分母大小。"
  },
  {
   "id": "sm19-p1",
   "kpId": "sm19",
   "stem": "双曲线 c² 等于？",
   "options": [
    "a²-b²",
    "a²+b²",
    "b²-a²"
   ],
   "answer": "a²+b²",
   "answerIndex": 1,
   "explanation": "双曲线 c 最大。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm19-p2",
   "kpId": "sm19",
   "stem": "抛物线 y²=2px 的准线是？",
   "options": [
    "x=-p/2",
    "y=-p/2",
    "x=p/2"
   ],
   "answer": "x=-p/2",
   "answerIndex": 0,
   "explanation": "准线 x=-p/2。",
   "rootCauseHint": "双曲线与椭圆 a、b、c 关系混淆；抛物线焦点写成 (p,0)。"
  },
  {
   "id": "sm20-p1",
   "kpId": "sm20",
   "stem": "等差数列通项 aₙ 等于？",
   "options": [
    "a₁·dⁿ",
    "a₁+nd",
    "a₁+(n-1)d"
   ],
   "answer": "a₁+(n-1)d",
   "answerIndex": 2,
   "explanation": "aₙ=a₁+(n-1)d。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm20-p2",
   "kpId": "sm20",
   "stem": "等比数列公比 q 能否为 0？",
   "options": [
    "看情况",
    "不能",
    "能"
   ],
   "answer": "不能",
   "answerIndex": 1,
   "explanation": "等比数列 q≠0。",
   "rootCauseHint": "通项指数写成 n 而非 n-1；等比求和忘 q=1 情形。"
  },
  {
   "id": "sm21-p1",
   "kpId": "sm21",
   "stem": "导数的几何意义是？",
   "options": [
    "面积",
    "切线斜率",
    "弧长"
   ],
   "answer": "切线斜率",
   "answerIndex": 1,
   "explanation": "导数是切线斜率。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm21-p2",
   "kpId": "sm21",
   "stem": "(eˣ)′ 等于？",
   "options": [
    "xeˣ⁻¹",
    "eˣ",
    "eˣlnx"
   ],
   "answer": "eˣ",
   "answerIndex": 1,
   "explanation": "eˣ 导数是自身。",
   "rootCauseHint": "乘积求导漏项；复合函数忘乘内层导数。"
  },
  {
   "id": "sm22-p1",
   "kpId": "sm22",
   "stem": "f′(x₀)=0 是 x₀ 为极值点的什么条件？",
   "options": [
    "必要不充分",
    "充分",
    "充要"
   ],
   "answer": "必要不充分",
   "answerIndex": 0,
   "explanation": "还须两侧变号。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm22-p2",
   "kpId": "sm22",
   "stem": "闭区间最值要比较？",
   "options": [
    "只看极值",
    "只看端点",
    "极值与端点值"
   ],
   "answer": "极值与端点值",
   "answerIndex": 2,
   "explanation": "极值与端点都比。",
   "rootCauseHint": "导数为零就断定极值（须变号）；最值忘比端点。"
  },
  {
   "id": "sm23-p1",
   "kpId": "sm23",
   "stem": "排列与组合的区别是？",
   "options": [
    "正负",
    "有序无序",
    "大小"
   ],
   "answer": "有序无序",
   "answerIndex": 1,
   "explanation": "排列有序，组合无序。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm23-p2",
   "kpId": "sm23",
   "stem": "C(n,0) 等于？",
   "options": [
    "n",
    "1",
    "0"
   ],
   "answer": "1",
   "answerIndex": 1,
   "explanation": "C(n,0)=1。",
   "rootCauseHint": "排列组合混淆（有序无序）；二项式系数与项的系数混淆。"
  },
  {
   "id": "sm24-p1",
   "kpId": "sm24",
   "stem": "二项分布方差公式是？",
   "options": [
    "np(1-p)",
    "np",
    "np²"
   ],
   "answer": "np(1-p)",
   "answerIndex": 0,
   "explanation": "D=np(1-p)。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  },
  {
   "id": "sm24-p2",
   "kpId": "sm24",
   "stem": "正态曲线对称轴是？",
   "options": [
    "x=σ",
    "x=μ",
    "x=0"
   ],
   "answer": "x=μ",
   "answerIndex": 1,
   "explanation": "关于 x=μ 对称。",
   "rootCauseHint": "期望方差公式混用；正态对称区间概率算错。"
  }
 ],
 "deepdiveNodes": [
  {
   "id": "sm-dd01",
   "kpId": "sm02",
   "title": "函数单调性",
   "formula": "x₁<x₂⇒f(x₁)<f(x₂) 为递增",
   "definition": "函数值随自变量增大而增大（或减小）的性质。",
   "why": "单调性决定方程解的个数，也是[[sm-dd09|导数]]判单调的基础。",
   "example": "y=2x 在 R 上递增。",
   "misconception": "单调区间不能用并集符号连接两个区间。",
   "refs": [
    "sm-dd09"
   ]
  },
  {
   "id": "sm-dd02",
   "kpId": "sm02",
   "title": "奇偶性",
   "formula": "f(-x)=-f(x) 奇；f(-x)=f(x) 偶",
   "definition": "图象关于原点或 y 轴对称的函数性质。",
   "why": "先查定义域对称，再比 f(-x) 与 f(x)；与[[sm-dd01|单调性]]合用可画半边图象。",
   "example": "y=x³ 是奇函数。",
   "misconception": "定义域不对称必非奇非偶。",
   "refs": [
    "sm-dd01"
   ]
  },
  {
   "id": "sm-dd03",
   "kpId": "sm03",
   "title": "指数运算",
   "formula": "aᵐ·aⁿ=aᵐ⁺ⁿ",
   "definition": "同底幂相乘指数相加，幂的乘方指数相乘。",
   "why": "指数运算是指数函数与[[sm-dd04|对数运算]]的根基。",
   "example": "2³×2²=2⁵=32。",
   "misconception": "同底相乘不是指数相乘。",
   "refs": [
    "sm-dd04"
   ]
  },
  {
   "id": "sm-dd04",
   "kpId": "sm04",
   "title": "对数运算",
   "formula": "logₐ(MN)=logₐM+logₐN",
   "definition": "积的对数等于对数的和，源于指数相加。",
   "why": "由[[sm-dd03|指数运算]] aᵐ·aⁿ=aᵐ⁺ⁿ 取对数得到。",
   "example": "lg2+lg5=lg10=1。",
   "misconception": "log(M+N) 不能拆开。",
   "refs": [
    "sm-dd03"
   ]
  },
  {
   "id": "sm-dd05",
   "kpId": "sm05",
   "title": "诱导公式",
   "formula": "奇变偶不变，符号看象限",
   "definition": "把任意角三角函数化为锐角三角函数的公式组。",
   "why": "单位圆对称性决定变名与符号，是[[sm-dd06|正弦定理]]等计算的基础。",
   "example": "sin150°=sin30°=1/2。",
   "misconception": "符号看原函数在该象限的符号。",
   "refs": [
    "sm-dd06"
   ]
  },
  {
   "id": "sm-dd06",
   "kpId": "sm11",
   "title": "正弦定理",
   "formula": "a/sinA=b/sinB=c/sinC=2R",
   "definition": "边与对角正弦之比等于外接圆直径。",
   "why": "由圆周角定理 a=2RsinA 推出，与[[sm-dd07|余弦定理]]配合解三角形。",
   "example": "A=30°，a=2，则 R=2。",
   "misconception": "已知两边一对角可能有两解。",
   "refs": [
    "sm-dd07"
   ]
  },
  {
   "id": "sm-dd07",
   "kpId": "sm11",
   "title": "余弦定理",
   "formula": "c²=a²+b²-2abcosC",
   "definition": "勾股定理的推广，联系三边与一角。",
   "why": "C=90° 时退化为勾股定理；与[[sm-dd06|正弦定理]]互补选用。",
   "example": "a=2,b=3,c=√7 得 C=60°。",
   "misconception": "公式中角 C 是边 c 的对角。",
   "refs": [
    "sm-dd06"
   ]
  },
  {
   "id": "sm-dd08",
   "kpId": "sm09",
   "title": "向量数量积",
   "formula": "a·b=|a||b|cosθ=x₁x₂+y₁y₂",
   "definition": "两向量模与夹角余弦的乘积，结果是实数。",
   "why": "数量积为零判垂直，推广到[[sm-dd11|空间向量]]判线面关系。",
   "example": "a=(1,2)，b=(3,-1)，a·b=1。",
   "misconception": "数量积不是向量，不能约分。",
   "refs": [
    "sm-dd11"
   ]
  },
  {
   "id": "sm-dd09",
   "kpId": "sm21",
   "title": "导数定义",
   "formula": "f′(x₀)=lim Δy/Δx",
   "definition": "函数在一点的瞬时变化率，即切线斜率。",
   "why": "导数符号决定[[sm-dd10|单调与极值]]，是研究函数的利器。",
   "example": "f(x)=x² 在 x=1 处导数为 2。",
   "misconception": "导数是极限值，不是平均变化率。",
   "refs": [
    "sm-dd10"
   ]
  },
  {
   "id": "sm-dd10",
   "kpId": "sm22",
   "title": "导数与单调极值",
   "formula": "f′>0 递增，f′<0 递减",
   "definition": "用导数符号判断单调区间与极值点。",
   "why": "源于[[sm-dd09|导数定义]]：变化率为正函数上升。",
   "example": "f(x)=x³-3x 在 x=-1 处取极大值。",
   "misconception": "f′=0 不一定是极值点，须变号。",
   "refs": [
    "sm-dd09"
   ]
  },
  {
   "id": "sm-dd11",
   "kpId": "sm16",
   "title": "空间向量法向量",
   "formula": "n⊥α ⇔ n·a=0（a⊂α）",
   "definition": "垂直于平面的非零向量。",
   "why": "由[[sm-dd08|数量积]]为零求法向量，进而求线面角、面面角。",
   "example": "平面 z=0 的法向量可取 (0,0,1)。",
   "misconception": "法向量不唯一，方向可反。",
   "refs": [
    "sm-dd08"
   ]
  },
  {
   "id": "sm-dd12",
   "kpId": "sm15",
   "title": "古典概型",
   "formula": "P(A)=m/n",
   "definition": "有限个等可能结果中，事件概率等于有利结果数除以总结果数。",
   "why": "等可能性是前提，与计数原理结合数结果数；对立事件概率和为 1。",
   "example": "掷骰子偶数概率 3/6=1/2。",
   "misconception": "结果不等可能时不能直接用 m/n。",
   "refs": [
    "sm-dd08"
   ]
  }
 ]
};
