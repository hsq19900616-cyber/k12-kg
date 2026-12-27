// 奥数专项题库：小学奥数 + 初中竞赛入门。全部题目与讲解自研，不抄竞赛原题、不用教材原文。
// 结构：{ subject, stage, knowledgePoints[30专题], questions[150题，每专题5题],
//         probes[60探针，每专题2个], deepdiveNodes[15个思维方法节点] }
// 题目 type: choice（options 含唯一正确答案，answerIndex 指向它）/ fill / solve（options 为 []）。
// difficulty: 1 基础 / 2 提高 / 3 竞赛入门。explanation 含【思维方法】标注，rootCauseHint 为错因定位提示。
// 探针字段与 knowledge.js 探针兼容（knowledgePointId/rootKnowledgePointId/answerIndex/category/lesson/drillOnWrong）。

export const OLYMPIAD = {
  "subject": "奥数",
  "stage": "小学+初中",
  "knowledgePoints": [
    {
      "id": "o-calc-round",
      "name": "计算技巧：凑整与拆分",
      "grade": "四年级",
      "semester": "上学期",
      "unit": "小学奥数·计算",
      "prerequisites": [],
      "summary": "【凑整法】先观察数与整十、整百的距离，把接近整百的数拆成整百加或减几，再用加法交换律、结合律重组；乘法把因数拆成整十数与一位数，或把25、125与4、8配对。思维方法是先找“好朋友数”，再动手算，避免从左到右硬算。",
      "formula": "a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c",
      "examFreq": 4
    },
    {
      "id": "o-calc-series",
      "name": "计算技巧：等差数列求和",
      "grade": "五年级",
      "semester": "上学期",
      "unit": "小学奥数·计算",
      "prerequisites": [
        "o-calc-round"
      ],
      "summary": "【配对法】等差数列首尾两项和相等，把数列正写一遍、倒写一遍上下相加，每一列和都是首项加末项。先数清项数，再配对；项数为奇数时中间项单独处理。画一条数轴标出首末项能看清项数。",
      "formula": "项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2",
      "examFreq": 5
    },
    {
      "id": "o-calc-fraction",
      "name": "计算技巧：分数裂项",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·计算",
      "prerequisites": [
        "o-calc-series"
      ],
      "summary": "【裂项相消法】把1/(n(n+1))拆成1/n−1/(n+1)，相邻项一正一负互相抵消，只剩首尾。关键是先验证拆得对不对：拆开后通分应还原。分母两因数差不是1时，拆完还要乘差的倒数。",
      "formula": "1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))",
      "examFreq": 4
    },
    {
      "id": "o-sum-diff",
      "name": "应用题：和差问题",
      "grade": "四年级",
      "semester": "下学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-calc-round"
      ],
      "summary": "【画图法】画两条线段表示两个量：和是两段总长，差是多出的一截。把差去掉，剩下两倍的小数；把差补上，得到两倍的大数。线段图画出来，公式不用背。",
      "formula": "大数=(和+差)÷2；小数=(和−差)÷2",
      "examFreq": 4
    },
    {
      "id": "o-sum-mult",
      "name": "应用题：和倍与差倍",
      "grade": "五年级",
      "semester": "上学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-sum-diff"
      ],
      "summary": "【画图法/设份数】把小数看作1份，大数就是几份；和对应总份数，差对应份数差。先求1份是多少，再乘倍数。设未知数列方程是同一思想的代数版。",
      "formula": "小数=和÷(倍数+1)；小数=差÷(倍数−1)",
      "examFreq": 5
    },
    {
      "id": "o-chicken-rabbit",
      "name": "应用题：鸡兔同笼",
      "grade": "五年级",
      "semester": "下学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-sum-mult"
      ],
      "summary": "【假设法】先假设全是鸡，算出脚数与实际的差；每把一只鸡换成兔多2只脚，用脚差除以2得兔数。假设法本质是先定一个基准，再按差调整，变式题（车轮、答题得分）都一样。",
      "formula": "兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数",
      "examFreq": 5
    },
    {
      "id": "o-surplus",
      "name": "应用题：盈亏问题",
      "grade": "五年级",
      "semester": "下学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-chicken-rabbit"
      ],
      "summary": "【比较法】同一批物品两种分法，一盈一亏或双盈双亏。把两种分法总量之差，除以每份之差，得到份数（人数）。列表对比两种分法，差在哪里一目了然。",
      "formula": "份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）",
      "examFreq": 4
    },
    {
      "id": "o-age",
      "name": "应用题：年龄问题",
      "grade": "四年级",
      "semester": "下学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-sum-diff"
      ],
      "summary": "【抓不变量】年龄差永远不变，年龄和随年份一起变。画时间轴：几年后两人各加几岁，差不变、倍数在变。求“几年前几倍”时，以不变的差为突破口。",
      "formula": "年龄差不变；几年后年龄=现在年龄+年数",
      "examFreq": 4
    },
    {
      "id": "o-planting",
      "name": "应用题：植树与间隔",
      "grade": "五年级",
      "semester": "上学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-calc-round"
      ],
      "summary": "【画图法】棵数与间隔数差1：两端都栽棵数=间隔数+1，一端栽相等，环形相等。先画一小段数一数，再推广到全长；锯木头、爬楼、敲钟都是同一模型。",
      "formula": "两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距",
      "examFreq": 4
    },
    {
      "id": "o-meet",
      "name": "行程：相遇问题",
      "grade": "五年级",
      "semester": "下学期",
      "unit": "小学奥数·行程",
      "prerequisites": [
        "o-sum-mult"
      ],
      "summary": "【画图法】画线段标出两人位置与方向：相向而行时，两人合走的路程等于全程，速度相加。先求速度和，再用路程除以速度和得相遇时间；中点相遇、提前出发都要先扣掉已走部分。",
      "formula": "相遇时间=总路程÷(甲速+乙速)",
      "examFreq": 5
    },
    {
      "id": "o-chase",
      "name": "行程：追及问题",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·行程",
      "prerequisites": [
        "o-meet"
      ],
      "summary": "【画图法】同向追赶靠速度差缩小距离：追上时间=初始距离÷速度差。火车过桥把车长算进路程；环形跑道追及，距离差是一圈。先画位置图分清谁快、差多少。",
      "formula": "追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长",
      "examFreq": 5
    },
    {
      "id": "o-boat",
      "name": "行程：流水行船",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·行程",
      "prerequisites": [
        "o-meet"
      ],
      "summary": "【分解法】船速与水速叠加：顺水速度=船速+水速，逆水速度=船速−水速。已知顺逆速度，平均得船速、半差得水速。把水流看成自动扶梯，问题就清楚了。",
      "formula": "船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2",
      "examFreq": 3
    },
    {
      "id": "o-area-transform",
      "name": "几何：割补与等积变形",
      "grade": "五年级",
      "semester": "上学期",
      "unit": "小学奥数·几何",
      "prerequisites": [
        "o-calc-round"
      ],
      "summary": "【割补法/等积变形】面积不变形可变：同底等高的三角形面积相等；把图形剪开平移、旋转拼成长方形。先找公共底和高，再决定割还是补，阴影题常靠等积转化绕开未知边长。",
      "formula": "同底等高三角形面积相等；三角形面积=底×高÷2",
      "examFreq": 5
    },
    {
      "id": "o-area-shaded",
      "name": "几何：阴影面积",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·几何",
      "prerequisites": [
        "o-area-transform"
      ],
      "summary": "【转化法】阴影面积常用三种思路：总面积减空白、割补拼凑、等积代换。先观察阴影与空白的关系，圆与扇形题先找半径，π取3.14。画图并给每块编号，避免重复或漏算。",
      "formula": "阴影=总面积−空白；圆面积=πr²（π取3.14）",
      "examFreq": 4
    },
    {
      "id": "o-perimeter",
      "name": "几何：周长巧算",
      "grade": "四年级",
      "semester": "上学期",
      "unit": "小学奥数·几何",
      "prerequisites": [
        "o-planting"
      ],
      "summary": "【平移法】把凹凸图形的边平移，拼成长方形求周长；楼梯形路线横平竖直分别求和。先数清每条边朝哪个方向，再平移，别逐边硬加还漏边。",
      "formula": "平移后周长=2×(长+宽)（凹口深度另加）",
      "examFreq": 3
    },
    {
      "id": "o-prime",
      "name": "数论：质数与合数",
      "grade": "五年级",
      "semester": "下学期",
      "unit": "小学奥数·数论",
      "prerequisites": [
        "o-calc-round"
      ],
      "summary": "【枚举筛选法】质数只有1和本身两个因数。判断一个数是否质数，只需试除不超过它平方根的质数。1既不是质数也不是合数；2是唯一的偶质数。列表筛法能系统找出一段内的质数。",
      "formula": "试除到√n为止；1既非质数也非合数",
      "examFreq": 4
    },
    {
      "id": "o-divisibility",
      "name": "数论：整除、因数与倍数",
      "grade": "五年级",
      "semester": "下学期",
      "unit": "小学奥数·数论",
      "prerequisites": [
        "o-prime"
      ],
      "summary": "【特征判断法】2、5看个位，3、9看各位数字和，4、25看末两位。最大公因数与最小公倍数用分解质因数：公因数取公共部分，公倍数取并集。先分解，再比较指数。",
      "formula": "3的倍数：各位和是3的倍数；lcm×gcd=两数之积",
      "examFreq": 5
    },
    {
      "id": "o-remainder",
      "name": "数论：余数与周期",
      "grade": "五年级",
      "semester": "下学期",
      "unit": "小学奥数·数论",
      "prerequisites": [
        "o-divisibility"
      ],
      "summary": "【周期法】余数问题先找周期：除以几余数循环长度至多几；日期、彩灯、数列末位都按周期定位。用总数除以周期，余几就取周期中第几个，余0取最后一个。",
      "formula": "位置=总数÷周期……余数（余0取周期末位）",
      "examFreq": 5
    },
    {
      "id": "o-count-enum",
      "name": "组合计数：枚举与加乘原理",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·组合",
      "prerequisites": [
        "o-calc-series"
      ],
      "summary": "【枚举法/树状图】分类用加法、分步用乘法。枚举要按顺序不重不漏：先固定第一位，再列其余。画树状图能把每一步选择数看清楚，适合搭配、组数问题。",
      "formula": "分类相加、分步相乘；组数注意0不能作首位",
      "examFreq": 4
    },
    {
      "id": "o-count-pair",
      "name": "组合计数：握手与线段",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·组合",
      "prerequisites": [
        "o-count-enum"
      ],
      "summary": "【配对法】n个人两两握手，每人握n−1次，总次数除以2去重；线段条数、比赛场次同理。也可以递增相加：1+2+…+(n−1)。先想清“每对只算一次”。",
      "formula": "握手次数=n(n−1)÷2；单循环场次同理",
      "examFreq": 4
    },
    {
      "id": "o-logic",
      "name": "逻辑推理：真假话与排除",
      "grade": "五年级",
      "semester": "上学期",
      "unit": "小学奥数·逻辑",
      "prerequisites": [
        "o-count-enum"
      ],
      "summary": "【假设排除法】真假话问题逐个假设“某人说真话”，推出矛盾就排除；列表打勾叉记录每条线索。比赛名次、座位问题用排除法逐格缩小范围，结论必须唯一。",
      "formula": "假设→推导→矛盾则排除；列表记录线索",
      "examFreq": 4
    },
    {
      "id": "o-pattern",
      "name": "找规律：数列与图形",
      "grade": "四年级",
      "semester": "下学期",
      "unit": "小学奥数·逻辑",
      "prerequisites": [
        "o-calc-series"
      ],
      "summary": "【观察递推法】先看相邻差、倍数关系，再看奇偶位分开的规律；图形题数清每增加一图多几根火柴、多几个点。写出前几项列表对比，找到递推式再求第n项。",
      "formula": "等差：第n项=首项+(n−1)×公差",
      "examFreq": 5
    },
    {
      "id": "o-pigeonhole",
      "name": "组合：鸽巢原理",
      "grade": "六年级",
      "semester": "下学期",
      "unit": "小学奥数·组合",
      "prerequisites": [
        "o-count-pair"
      ],
      "summary": "【极端原理】把多于n个物体放进n个抽屉，必有一个抽屉至少2个。解题关键是构造抽屉：按颜色、余数、区间分组。保证性问题先想最坏情况，再加1。",
      "formula": "至少数=物体数÷抽屉数向上取整",
      "examFreq": 3
    },
    {
      "id": "o-work",
      "name": "应用题：工程问题",
      "grade": "六年级",
      "semester": "上学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-sum-mult"
      ],
      "summary": "【设总量为1】把工作总量看作单位1，效率=1÷天数；合作效率相加。先求各自效率，再求合作时间。注水排水一正一负，符号先定清。",
      "formula": "效率=1÷完成天数；合作时间=1÷效率和",
      "examFreq": 4
    },
    {
      "id": "o-economy",
      "name": "应用题：利润与浓度",
      "grade": "六年级",
      "semester": "下学期",
      "unit": "小学奥数·应用题",
      "prerequisites": [
        "o-work"
      ],
      "summary": "【设元法/抓不变量】利润=售价−成本，利润率以成本为基准；浓度问题中溶质质量不变，加水只变总量。列表写清成本、售价、溶质、溶液四量，基准量先圈出来。",
      "formula": "利润率=利润÷成本；浓度=溶质÷溶液",
      "examFreq": 4
    },
    {
      "id": "o-algebra-transform",
      "name": "初中竞赛入门：代数变形",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "初中奥数·代数",
      "prerequisites": [
        "o-calc-fraction"
      ],
      "summary": "【整体代入法】乘法公式正用逆用：平方差、完全平方、立方和差。已知x+1/x求x²+1/x²，先平方再减2。竞赛变形不硬展开，先找整体结构，配方法把二次式化为平方加常数。",
      "formula": "(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2",
      "examFreq": 5
    },
    {
      "id": "o-inequality",
      "name": "初中竞赛入门：不等式",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "初中奥数·代数",
      "prerequisites": [
        "o-algebra-transform"
      ],
      "summary": "【数轴法】不等式两边乘除负数要变号；解集画在数轴上看清开闭。竞赛入门常用放缩：分母变大分数变小，逐项放缩求和的范围；非负数平方和为零则各项为零。",
      "formula": "乘除负数变号；a²+b²≥2ab",
      "examFreq": 4
    },
    {
      "id": "o-geo-proof",
      "name": "初中竞赛入门：几何证明",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "初中奥数·几何",
      "prerequisites": [
        "o-area-transform"
      ],
      "summary": "【分析法】证明先从结论倒推需要什么条件，再从已知正推，两头碰上。全等判定SSS/SAS/ASA/AAS/HL，平行线用内错角同位角。画图标记相等边角，辅助线常作中线、垂线、延长线。",
      "formula": "全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等",
      "examFreq": 5
    },
    {
      "id": "o-nt-junior",
      "name": "初中竞赛入门：数论初步",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "初中奥数·数论",
      "prerequisites": [
        "o-divisibility",
        "o-remainder"
      ],
      "summary": "【同余与奇偶分析】整除证明把数写成倍数加余数形式；奇偶性看加减乘的奇偶规则。末位数字按周期循环。证明“不能”常用反证：假设成立推出奇偶或余数矛盾。",
      "formula": "奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余",
      "examFreq": 4
    },
    {
      "id": "o-diophantine",
      "name": "初中竞赛入门：不定方程整数解",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "初中奥数·代数",
      "prerequisites": [
        "o-nt-junior",
        "o-inequality"
      ],
      "summary": "【枚举加范围限定】二元一次不定方程先用整除或奇偶缩小可能，再用不等式限定范围，最后逐个枚举验证。正整数解问题先估界：系数大的变量取值范围小，先枚举它。",
      "formula": "ax+by=c：先定界，再枚举，先枚举系数大的变量",
      "examFreq": 4
    }
  ],
  "questions": [
    {
      "id": "q-o-calc-round-1",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "type": "choice",
      "difficulty": 1,
      "stem": "计算 386+197 的简便算法是（　）",
      "options": [
        "386+200+3=589",
        "386+200−3=583",
        "386+100+97=583但不简便",
        "400+197−14=583但不简便"
      ],
      "answer": "386+200−3=583",
      "answerIndex": 1,
      "explanation": "【凑整法】197接近200，386+200−3=583，多加了3要减回。",
      "rootCauseHint": "把197凑成200后忘记减回多加的3"
    },
    {
      "id": "q-o-calc-round-2",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "type": "fill",
      "difficulty": 1,
      "stem": "计算：25×32×125=____。",
      "options": [],
      "answer": "100000",
      "answerIndex": null,
      "explanation": "【配对凑整】32=4×8，(25×4)×(125×8)=100×1000=100000。",
      "rootCauseHint": "没把32拆成4×8与25、125配对"
    },
    {
      "id": "q-o-calc-round-3",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "type": "fill",
      "difficulty": 2,
      "stem": "计算：999+998+997+996=____。",
      "options": [],
      "answer": "3990",
      "answerIndex": null,
      "explanation": "【凑整法】每个数看作1000减几：4000−(1+2+3+4)=3990。",
      "rootCauseHint": "逐个相加易错；或减的数加错"
    },
    {
      "id": "q-o-calc-round-4",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "type": "choice",
      "difficulty": 2,
      "stem": "计算 125×88，下面哪种拆法最简便且正确（　）",
      "options": [
        "125×8×11=11000",
        "125×80+8=10008",
        "125×(100−12)算不出",
        "125×44×2=10000"
      ],
      "answer": "125×8×11=11000",
      "answerIndex": 0,
      "explanation": "【拆分法】88=8×11，125×8=1000，再×11=11000。",
      "rootCauseHint": "拆成80+8也可以但步数多；拆错因数"
    },
    {
      "id": "q-o-calc-round-5",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "type": "solve",
      "difficulty": 3,
      "stem": "用简便方法计算 2026×2025−2025×2025，并写出过程。",
      "options": [],
      "answer": "2025",
      "answerIndex": null,
      "explanation": "【提取公因数】原式=2025×(2026−2025)=2025×1=2025。整体看结构，不硬乘大数。",
      "rootCauseHint": "直接硬乘两个四位数，耗时易错"
    },
    {
      "id": "q-o-calc-series-1",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "type": "fill",
      "difficulty": 1,
      "stem": "计算：1+2+3+…+50=____。",
      "options": [],
      "answer": "1275",
      "answerIndex": null,
      "explanation": "【配对法】(1+50)×50÷2=1275。",
      "rootCauseHint": "忘记除以2"
    },
    {
      "id": "q-o-calc-series-2",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "type": "choice",
      "difficulty": 1,
      "stem": "数列 3,7,11,15,… 的第 20 项是（　）",
      "options": [
        "80",
        "81",
        "89",
        "79"
      ],
      "answer": "79",
      "answerIndex": 3,
      "explanation": "【找规律】公差4，第20项=3+(20−1)×4=79。",
      "rootCauseHint": "用3+20×4，项数多算一个公差"
    },
    {
      "id": "q-o-calc-series-3",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "type": "fill",
      "difficulty": 2,
      "stem": "计算：2+4+6+…+100=____。",
      "options": [],
      "answer": "2550",
      "answerIndex": null,
      "explanation": "【配对法】共50项，(2+100)×50÷2=2550。",
      "rootCauseHint": "项数误算成100或49"
    },
    {
      "id": "q-o-calc-series-4",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "type": "fill",
      "difficulty": 2,
      "stem": "等差数列首项5、公差3、末项62，这个数列共有____项。",
      "options": [],
      "answer": "20",
      "answerIndex": null,
      "explanation": "【倒推法】项数=(62−5)÷3+1=20，记得加1。",
      "rootCauseHint": "漏加1得19"
    },
    {
      "id": "q-o-calc-series-5",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算 1+3+5+…+99，并说明为什么结果是一个平方数。",
      "options": [],
      "answer": "2500",
      "answerIndex": null,
      "explanation": "【配对法】共50项，(1+99)×50÷2=2500=50²。前n个奇数和等于n²，可拼成正方形理解。",
      "rootCauseHint": "项数数错（以为99项或100项）"
    },
    {
      "id": "q-o-calc-fraction-1",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "type": "fill",
      "difficulty": 1,
      "stem": "1/(1×2)+1/(2×3)=____（填分数）。",
      "options": [],
      "answer": "2/3",
      "answerIndex": null,
      "explanation": "【裂项法】=(1−1/2)+(1/2−1/3)=1−1/3=2/3。",
      "rootCauseHint": "通分硬算易错；裂项符号写反"
    },
    {
      "id": "q-o-calc-fraction-2",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "type": "choice",
      "difficulty": 2,
      "stem": "1/(3×4) 裂项后等于（　）",
      "options": [
        "1/4−1/3",
        "1/3−1/4",
        "1/3+1/4",
        "(1/3−1/4)×2"
      ],
      "answer": "1/3−1/4",
      "answerIndex": 1,
      "explanation": "【裂项法】1/3−1/4=1/12=1/(3×4)，验证成立。",
      "rootCauseHint": "写成1/4−1/3符号反了"
    },
    {
      "id": "q-o-calc-fraction-3",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "type": "fill",
      "difficulty": 2,
      "stem": "计算：1/(1×2)+1/(2×3)+…+1/(9×10)=____（填分数）。",
      "options": [],
      "answer": "9/10",
      "answerIndex": null,
      "explanation": "【裂项相消】中间项全抵消，只剩1−1/10=9/10。",
      "rootCauseHint": "以为剩1/10，漏掉首项1"
    },
    {
      "id": "q-o-calc-fraction-4",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "type": "fill",
      "difficulty": 3,
      "stem": "计算：1/(1×3)+1/(3×5)+1/(5×7)+…+1/(19×21)=____（填分数）。",
      "options": [],
      "answer": "10/21",
      "answerIndex": null,
      "explanation": "【裂项法】分母两因数差2，每项=(1/2)(1/n−1/(n+2))，和=(1/2)(1−1/21)=10/21。",
      "rootCauseHint": "漏乘1/2"
    },
    {
      "id": "q-o-calc-fraction-5",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算 1/2+1/6+1/12+1/20+1/30，写出过程。",
      "options": [],
      "answer": "5/6",
      "answerIndex": null,
      "explanation": "【转化裂项】分母依次为1×2、2×3、3×4、4×5、5×6，裂项相消得1−1/6=5/6。先把分母看成相邻两数之积。",
      "rootCauseHint": "看不出分母是相邻数乘积，硬通分"
    },
    {
      "id": "q-o-sum-diff-1",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "type": "fill",
      "difficulty": 1,
      "stem": "甲乙两数和是50，差是10（甲大），甲是____。",
      "options": [],
      "answer": "30",
      "answerIndex": null,
      "explanation": "【画图法】大数=(和+差)÷2=30。",
      "rootCauseHint": "把和差直接相加忘除以2"
    },
    {
      "id": "q-o-sum-diff-2",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "type": "choice",
      "difficulty": 1,
      "stem": "两筐苹果共86个，第一筐比第二筐多14个，第二筐有（　）个",
      "options": [
        "36",
        "37",
        "38",
        "46"
      ],
      "answer": "36",
      "answerIndex": 0,
      "explanation": "【画图法】小数=(86−14)÷2=36。",
      "rootCauseHint": "求成大数50"
    },
    {
      "id": "q-o-sum-diff-3",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "type": "fill",
      "difficulty": 2,
      "stem": "长方形周长是48厘米，长比宽多6厘米，长是____厘米。",
      "options": [],
      "answer": "15",
      "answerIndex": null,
      "explanation": "【转化法】长+宽=48÷2=24，再和差：(24+6)÷2=15。",
      "rootCauseHint": "把周长48当长宽和"
    },
    {
      "id": "q-o-sum-diff-4",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "type": "fill",
      "difficulty": 2,
      "stem": "哥哥和弟弟共有图书74本，哥哥给弟弟8本后两人一样多，哥哥原来有____本。",
      "options": [],
      "answer": "45",
      "answerIndex": null,
      "explanation": "【倒推法】一样多时各37本，哥哥原来37+8=45本。注意差是8×2=16。",
      "rootCauseHint": "把差当8算成41"
    },
    {
      "id": "q-o-sum-diff-5",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "type": "solve",
      "difficulty": 3,
      "stem": "甲、乙、丙三数和是96，甲比乙多6，乙比丙多6，求丙。",
      "options": [],
      "answer": "26",
      "answerIndex": null,
      "explanation": "【画图法】以丙为基准：乙=丙+6，甲=丙+12，和=3×丙+18=96，丙=26。",
      "rootCauseHint": "三量关系画不清，基准选错"
    },
    {
      "id": "q-o-sum-mult-1",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "type": "fill",
      "difficulty": 1,
      "stem": "甲数是乙数的3倍，两数和是64，乙数是____。",
      "options": [],
      "answer": "16",
      "answerIndex": null,
      "explanation": "【设份数】乙1份、甲3份共4份，64÷4=16。",
      "rootCauseHint": "除以3而不是4份"
    },
    {
      "id": "q-o-sum-mult-2",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "type": "choice",
      "difficulty": 1,
      "stem": "果园桃树比梨树多90棵，桃树是梨树的4倍，梨树有（　）棵",
      "options": [
        "30",
        "31",
        "32",
        "40"
      ],
      "answer": "30",
      "answerIndex": 0,
      "explanation": "【设份数】差对应3份，90÷(4−1)=30。",
      "rootCauseHint": "差倍误用倍数+1去除"
    },
    {
      "id": "q-o-sum-mult-3",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "type": "fill",
      "difficulty": 2,
      "stem": "一个数的小数点向右移动一位后比原数大54，原数是____。",
      "options": [],
      "answer": "6",
      "answerIndex": null,
      "explanation": "【设份数】移动后是原数10倍，差9份=54，1份=6。",
      "rootCauseHint": "把差当10份"
    },
    {
      "id": "q-o-sum-mult-4",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "type": "fill",
      "difficulty": 2,
      "stem": "父子年龄和是55岁，父亲年龄是儿子4倍，儿子____岁。",
      "options": [],
      "answer": "11",
      "answerIndex": null,
      "explanation": "【设份数】共5份，55÷5=11。",
      "rootCauseHint": "除以4"
    },
    {
      "id": "q-o-sum-mult-5",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "type": "solve",
      "difficulty": 3,
      "stem": "甲仓存粮是乙仓的3倍，从甲仓运出40吨到乙仓后两仓相等。原来乙仓存粮多少吨？",
      "options": [],
      "answer": "40",
      "answerIndex": null,
      "explanation": "【画图法】设乙1份、甲3份，差2份；运40吨后相等说明差的一半是40，差=80，1份=40吨。",
      "rootCauseHint": "把运出的40当成两仓差"
    },
    {
      "id": "q-o-chicken-rabbit-1",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "type": "fill",
      "difficulty": 1,
      "stem": "鸡兔同笼共10个头、28只脚，兔有____只。",
      "options": [],
      "answer": "4",
      "answerIndex": null,
      "explanation": "【假设法】全假设鸡20只脚，差8只，每换一只兔多2脚，兔=4只。",
      "rootCauseHint": "脚差除以4"
    },
    {
      "id": "q-o-chicken-rabbit-2",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "type": "choice",
      "difficulty": 1,
      "stem": "停车场三轮车和小汽车共12辆，轮子共42个，小汽车有（　）辆",
      "options": [
        "7",
        "8",
        "6",
        "16"
      ],
      "answer": "6",
      "answerIndex": 2,
      "explanation": "【假设法】全假设三轮车36个轮，差6个，每换一辆汽车多1个轮，汽车6辆。",
      "rootCauseHint": "每辆轮数差算错"
    },
    {
      "id": "q-o-chicken-rabbit-3",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "type": "fill",
      "difficulty": 2,
      "stem": "答题共20题，答对一题得5分，答错一题扣1分（全答），得76分，答对____题。",
      "options": [],
      "answer": "16",
      "answerIndex": null,
      "explanation": "【假设法】全假设答错得−20分，与76差96，每对一题多6分，答对16题。",
      "rootCauseHint": "每题分差算成4（漏扣分）"
    },
    {
      "id": "q-o-chicken-rabbit-4",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "type": "fill",
      "difficulty": 2,
      "stem": "鸡兔同笼，兔比鸡多5只，脚共110只，鸡有____只。",
      "options": [],
      "answer": "15",
      "answerIndex": null,
      "explanation": "【转化法】先去掉5只兔（20只脚），剩90只脚鸡兔相等，每对6只脚，鸡=15只。",
      "rootCauseHint": "直接套标准公式忽略数量差"
    },
    {
      "id": "q-o-chicken-rabbit-5",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "type": "solve",
      "difficulty": 3,
      "stem": "蜘蛛8条腿、蜻蜓6条腿，共15只、100条腿。蜘蛛几只？",
      "options": [],
      "answer": "5",
      "answerIndex": null,
      "explanation": "【假设法】全假设蜻蜓90条腿，差10条，每换一只蜘蛛多2条，蜘蛛5只。",
      "rootCauseHint": "腿数差除错"
    },
    {
      "id": "q-o-surplus-1",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "type": "fill",
      "difficulty": 1,
      "stem": "给小朋友分糖，每人4颗多10颗，每人6颗少6颗，小朋友有____人。",
      "options": [],
      "answer": "8",
      "answerIndex": null,
      "explanation": "【比较法】一盈一亏总量差16，每人差2颗，16÷2=8人。",
      "rootCauseHint": "盈亏相减得2人"
    },
    {
      "id": "q-o-surplus-2",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "type": "choice",
      "difficulty": 1,
      "stem": "分练习本，每人5本多12本，每人7本多2本，人数是（　）",
      "options": [
        "6",
        "7",
        "15",
        "5"
      ],
      "answer": "5",
      "answerIndex": 3,
      "explanation": "【比较法】双盈用盈差10，每人差2本，5人。",
      "rootCauseHint": "双盈误相加"
    },
    {
      "id": "q-o-surplus-3",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "type": "fill",
      "difficulty": 2,
      "stem": "租船游湖，每船坐6人多出4人，每船坐8人少2人（空2个座位），船有____条。",
      "options": [],
      "answer": "3",
      "answerIndex": null,
      "explanation": "【比较法】总量差6，每船差2人，3条船。",
      "rootCauseHint": "把少2人理解错方向"
    },
    {
      "id": "q-o-surplus-4",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "type": "fill",
      "difficulty": 2,
      "stem": "一堆苹果分给若干人，每人3个余8个，每人5个差4个，苹果共____个。",
      "options": [],
      "answer": "26",
      "answerIndex": null,
      "explanation": "【比较法】人数=(8+4)÷2=6人，苹果=6×3+8=26个。",
      "rootCauseHint": "求出人数就停，忘求苹果总数"
    },
    {
      "id": "q-o-surplus-5",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "type": "solve",
      "difficulty": 3,
      "stem": "学校买来一批跳绳：每班分8根多15根，每班分10根多1根。共有几个班？跳绳几根？",
      "options": [],
      "answer": "7个班，71根",
      "answerIndex": null,
      "explanation": "【比较法】双盈：班数=(15−1)÷(10−8)=7个，跳绳=7×8+15=71根。",
      "rootCauseHint": "双盈相加；或只答班数"
    },
    {
      "id": "q-o-age-1",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "type": "fill",
      "difficulty": 1,
      "stem": "妈妈今年36岁，女儿10岁，____年后妈妈年龄是女儿的2倍。",
      "options": [],
      "answer": "16",
      "answerIndex": null,
      "explanation": "【抓不变量】差26岁不变；2倍时差等于女儿年龄，女儿26岁，需16年。",
      "rootCauseHint": "只给女儿加岁数列错式"
    },
    {
      "id": "q-o-age-2",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "type": "choice",
      "difficulty": 1,
      "stem": "哥哥今年14岁，弟弟8岁，几年前哥哥年龄是弟弟的2倍（　）",
      "options": [
        "2年前",
        "3年前",
        "4年前",
        "6年前"
      ],
      "answer": "2年前",
      "answerIndex": 0,
      "explanation": "【倒推法】差6岁不变，2倍时弟弟6岁，是2年前。",
      "rootCauseHint": "用现在倍数硬算"
    },
    {
      "id": "q-o-age-3",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "type": "fill",
      "difficulty": 2,
      "stem": "父子年龄差28岁，今年父亲年龄是儿子3倍，儿子今年____岁。",
      "options": [],
      "answer": "14",
      "answerIndex": null,
      "explanation": "【抓不变量】差对应2份，28÷2=14岁。",
      "rootCauseHint": "差除以3"
    },
    {
      "id": "q-o-age-4",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "type": "fill",
      "difficulty": 2,
      "stem": "小明今年9岁，爷爷63岁，爷爷年龄是小明7倍；____年后爷爷年龄是小明的4倍。",
      "options": [],
      "answer": "9",
      "answerIndex": null,
      "explanation": "【抓不变量】差54岁，4倍时差是3份，小明18岁，需9年。",
      "rootCauseHint": "倍数变化时误以为差也变"
    },
    {
      "id": "q-o-age-5",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "type": "solve",
      "difficulty": 3,
      "stem": "今年母女年龄和是48岁，4年后母亲年龄是女儿的3倍。今年女儿几岁？",
      "options": [],
      "answer": "10",
      "answerIndex": null,
      "explanation": "【倒推法】4年后和=48+8=56，女儿占1份=56÷4=14岁，今年10岁。两人都要加4岁。",
      "rootCauseHint": "年龄和只加4岁"
    },
    {
      "id": "q-o-planting-1",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "type": "fill",
      "difficulty": 1,
      "stem": "一条路长60米，每隔5米栽一棵树（两端都栽），共栽____棵。",
      "options": [],
      "answer": "13",
      "answerIndex": null,
      "explanation": "【画图法】间隔12个，棵数=12+1=13。",
      "rootCauseHint": "漏加1"
    },
    {
      "id": "q-o-planting-2",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "type": "choice",
      "difficulty": 1,
      "stem": "圆形花坛周长40米，每隔4米放一盆花，共放（　）盆",
      "options": [
        "10",
        "11",
        "12",
        "20"
      ],
      "answer": "10",
      "answerIndex": 0,
      "explanation": "【画图法】环形棵数=间隔数=10。",
      "rootCauseHint": "环形也加1"
    },
    {
      "id": "q-o-planting-3",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "type": "fill",
      "difficulty": 2,
      "stem": "一根木料锯成6段，每锯一次用3分钟，共用____分钟。",
      "options": [],
      "answer": "15",
      "answerIndex": null,
      "explanation": "【画图法】锯6段只需锯5次，5×3=15分钟。",
      "rootCauseHint": "锯的次数当6次"
    },
    {
      "id": "q-o-planting-4",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "type": "fill",
      "difficulty": 2,
      "stem": "小华从1楼爬到4楼用36秒，照这样从1楼爬到7楼用____秒。",
      "options": [],
      "answer": "72",
      "answerIndex": null,
      "explanation": "【间隔法】1到4楼是3个间隔，每间隔12秒；1到7楼6个间隔，72秒。",
      "rootCauseHint": "按楼层号比例算"
    },
    {
      "id": "q-o-planting-5",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "type": "solve",
      "difficulty": 3,
      "stem": "时钟4时敲4下，6秒敲完。12时敲12下，几秒敲完？",
      "options": [],
      "answer": "22",
      "answerIndex": null,
      "explanation": "【间隔法】敲4下有3个间隔，每间隔2秒；敲12下11个间隔，22秒。",
      "rootCauseHint": "把下数当间隔数"
    },
    {
      "id": "q-o-meet-1",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "type": "fill",
      "difficulty": 1,
      "stem": "甲乙相距300千米，甲速40千米/时，乙速35千米/时，相向而行____小时相遇。",
      "options": [],
      "answer": "4",
      "answerIndex": null,
      "explanation": "【画图法】速度和75，300÷75=4小时。",
      "rootCauseHint": "速度相减"
    },
    {
      "id": "q-o-meet-2",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "type": "choice",
      "difficulty": 1,
      "stem": "两地相距240千米，甲乙相向而行3小时相遇，甲速45千米/时，乙速是（　）千米/时",
      "options": [
        "35",
        "36",
        "37",
        "45"
      ],
      "answer": "35",
      "answerIndex": 0,
      "explanation": "【倒推法】速度和=240÷3=80，乙速=80−45=35。",
      "rootCauseHint": "直接240÷3当乙速"
    },
    {
      "id": "q-o-meet-3",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "type": "fill",
      "difficulty": 2,
      "stem": "甲乙从相距500米两地相向而行，甲速60米/分，乙速40米/分，甲带的小狗以150米/分在两人间往返跑，相遇时小狗跑了____米。",
      "options": [],
      "answer": "750",
      "answerIndex": null,
      "explanation": "【整体法】相遇时间=500÷100=5分钟，小狗跑150×5=750米，不必追踪往返。",
      "rootCauseHint": "试图逐段算小狗往返"
    },
    {
      "id": "q-o-meet-4",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "type": "fill",
      "difficulty": 2,
      "stem": "甲乙相距360千米，甲先行1小时（60千米/时）后乙出发相向而行，乙速40千米/时，乙出发后____小时相遇。",
      "options": [],
      "answer": "3",
      "answerIndex": null,
      "explanation": "【画图法】先扣甲已走60千米，剩300千米，速度和100，3小时。",
      "rootCauseHint": "忘扣先行路程"
    },
    {
      "id": "q-o-meet-5",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "type": "solve",
      "difficulty": 3,
      "stem": "甲乙两车从A、B两地相向而行，甲速50千米/时，乙速40千米/时，相遇点距中点20千米。A、B相距多少千米？",
      "options": [],
      "answer": "360",
      "answerIndex": null,
      "explanation": "【画图法】相遇时甲比乙多走40千米，速度差10，相遇时间4小时，总路程90×4=360千米。",
      "rootCauseHint": "把距中点20当路程差（实际差40）"
    },
    {
      "id": "q-o-chase-1",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "type": "fill",
      "difficulty": 1,
      "stem": "甲在乙前方100米，甲速5米/秒，乙速7米/秒同向而行，乙____秒追上甲。",
      "options": [],
      "answer": "50",
      "answerIndex": null,
      "explanation": "【画图法】速度差2，100÷2=50秒。",
      "rootCauseHint": "速度相加"
    },
    {
      "id": "q-o-chase-2",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "type": "choice",
      "difficulty": 1,
      "stem": "火车长200米，以20米/秒通过长800米的大桥，需要（　）秒",
      "options": [
        "51",
        "50",
        "52",
        "60"
      ],
      "answer": "50",
      "answerIndex": 1,
      "explanation": "【画图法】路程=桥长+车长=1000米，1000÷20=50秒。",
      "rootCauseHint": "漏车长得40秒"
    },
    {
      "id": "q-o-chase-3",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "type": "fill",
      "difficulty": 2,
      "stem": "环形跑道长400米，甲速6米/秒，乙速4米/秒同向出发，甲____秒第一次追上乙。",
      "options": [],
      "answer": "200",
      "answerIndex": null,
      "explanation": "【转化法】追上即多跑一圈，距离差400，速度差2，200秒。",
      "rootCauseHint": "距离差当0"
    },
    {
      "id": "q-o-chase-4",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "type": "fill",
      "difficulty": 2,
      "stem": "猎狗追兔子，兔子先跑60米，狗速9米/秒，兔速6米/秒，狗追上兔子时跑了____米。",
      "options": [],
      "answer": "180",
      "answerIndex": null,
      "explanation": "【画图法】追及时间=60÷3=20秒，狗跑9×20=180米。",
      "rootCauseHint": "答成追及时间20"
    },
    {
      "id": "q-o-chase-5",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "type": "solve",
      "difficulty": 3,
      "stem": "一列火车通过一根电线杆用8秒，通过长360米的隧道用26秒。求火车速度和长度。",
      "options": [],
      "answer": "速度20米/秒，长160米",
      "answerIndex": null,
      "explanation": "【比较法】过隧道比过电线杆多走隧道长360米，多用18秒，速度=360÷18=20米/秒，车长=20×8=160米。",
      "rootCauseHint": "把隧道长当总路程"
    },
    {
      "id": "q-o-boat-1",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "type": "fill",
      "difficulty": 1,
      "stem": "船在静水中速度12千米/时，水速3千米/时，顺水速度是____千米/时。",
      "options": [],
      "answer": "15",
      "answerIndex": null,
      "explanation": "【分解法】顺水=船速+水速=15。",
      "rootCauseHint": "顺逆加减弄反"
    },
    {
      "id": "q-o-boat-2",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "type": "choice",
      "difficulty": 1,
      "stem": "一船顺水速度20千米/时，逆水速度12千米/时，水速是（　）千米/时",
      "options": [
        "4",
        "5",
        "6",
        "14"
      ],
      "answer": "4",
      "answerIndex": 0,
      "explanation": "【分解法】水速=(顺−逆)÷2=4。",
      "rootCauseHint": "忘除以2得8"
    },
    {
      "id": "q-o-boat-3",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "type": "fill",
      "difficulty": 2,
      "stem": "甲乙两港相距120千米，船顺水6小时到达，逆水10小时返回，水速是____千米/时。",
      "options": [],
      "answer": "4",
      "answerIndex": null,
      "explanation": "【分解法】顺速20、逆速12，水速=(20−12)÷2=4。",
      "rootCauseHint": "用时间差直接算"
    },
    {
      "id": "q-o-boat-4",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "type": "fill",
      "difficulty": 2,
      "stem": "船速15千米/时，水速5千米/时，逆水航行60千米需____小时。",
      "options": [],
      "answer": "6",
      "answerIndex": null,
      "explanation": "【分解法】逆速=15−5=10，60÷10=6小时。",
      "rootCauseHint": "用船速直接除"
    },
    {
      "id": "q-o-boat-5",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "type": "solve",
      "difficulty": 3,
      "stem": "一船往返两港：去时顺水4小时，返回逆水6小时，水速2千米/时。求两港距离。",
      "options": [],
      "answer": "48",
      "answerIndex": null,
      "explanation": "【设元法】设船速v：4(v+2)=6(v−2)，解得v=10，距离=4×12=48千米。",
      "rootCauseHint": "往返路程相等这一等量没抓住"
    },
    {
      "id": "q-o-area-transform-1",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "type": "fill",
      "difficulty": 1,
      "stem": "三角形底8厘米、高5厘米，面积是____平方厘米。",
      "options": [],
      "answer": "20",
      "answerIndex": null,
      "explanation": "【公式法】8×5÷2=20。",
      "rootCauseHint": "漏除以2"
    },
    {
      "id": "q-o-area-transform-2",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "type": "choice",
      "difficulty": 1,
      "stem": "平行四边形与三角形同底等高，平行四边形面积是三角形面积的（　）倍",
      "options": [
        "3",
        "4",
        "2",
        "12"
      ],
      "answer": "2",
      "answerIndex": 2,
      "explanation": "【等积变形】平行四边形面积=底×高，三角形=底×高÷2，所以2倍。",
      "rootCauseHint": "以为相等"
    },
    {
      "id": "q-o-area-transform-3",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "type": "fill",
      "difficulty": 2,
      "stem": "梯形上底6厘米、下底10厘米、高4厘米，面积是____平方厘米。",
      "options": [],
      "answer": "32",
      "answerIndex": null,
      "explanation": "【割补法】(6+10)×4÷2=32，也可拼成平行四边形理解。",
      "rootCauseHint": "漏除以2"
    },
    {
      "id": "q-o-area-transform-4",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "type": "fill",
      "difficulty": 2,
      "stem": "一个三角形底不变、高扩大到原来的3倍，面积扩大到原来的____倍。",
      "options": [],
      "answer": "3",
      "answerIndex": null,
      "explanation": "【等积变形】面积与高成正比，扩大3倍。",
      "rootCauseHint": "误以为9倍（那是底高都扩大）"
    },
    {
      "id": "q-o-area-transform-5",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "type": "solve",
      "difficulty": 3,
      "stem": "长方形长10厘米、宽6厘米，E是长边上任意一点，求三角形E与宽边两端点连成的三角形面积，并说明与E位置无关的原因。",
      "options": [],
      "answer": "30",
      "answerIndex": null,
      "explanation": "【等积变形】三角形底为宽6厘米，高为长10厘米（E到宽边的距离），面积=6×10÷2=30平方厘米；E移动时高不变，所以面积不变。",
      "rootCauseHint": "以为E位置变面积就变；底高选错"
    },
    {
      "id": "q-o-area-shaded-1",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "type": "fill",
      "difficulty": 1,
      "stem": "边长10厘米的正方形内画最大圆（π取3.14），圆外阴影面积是____平方厘米。",
      "options": [],
      "answer": "21.5",
      "answerIndex": null,
      "explanation": "【相减法】正方形100−圆3.14×5²=100−78.5=21.5。",
      "rootCauseHint": "半径误用10"
    },
    {
      "id": "q-o-area-shaded-2",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "type": "choice",
      "difficulty": 1,
      "stem": "半径6厘米的圆，圆心角90°的扇形面积是（　）平方厘米（π取3.14）",
      "options": [
        "29.26",
        "30.26",
        "38.260000000000005",
        "28.26"
      ],
      "answer": "28.26",
      "answerIndex": 3,
      "explanation": "【转化法】90°是整圆1/4，3.14×36÷4=28.26。",
      "rootCauseHint": "按半圆算"
    },
    {
      "id": "q-o-area-shaded-3",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "type": "fill",
      "difficulty": 2,
      "stem": "长方形长12厘米、宽8厘米，内有一个以宽为直径的半圆（空白），其余阴影面积是____平方厘米（π取3.14）。",
      "options": [],
      "answer": "70.88",
      "answerIndex": null,
      "explanation": "【相减法】长方形96−半圆(3.14×4²÷2=25.12)=70.88。",
      "rootCauseHint": "半圆忘除以2；半径误用8"
    },
    {
      "id": "q-o-area-shaded-4",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "type": "fill",
      "difficulty": 2,
      "stem": "两个完全相同的直角三角形（直角边6、8厘米）重叠放置，阴影部分经等积代换后面积等于一个三角形面积，即____平方厘米。",
      "options": [],
      "answer": "24",
      "answerIndex": null,
      "explanation": "【等积代换】重叠题中阴影与空白同减公共部分，阴影=一个三角形=24。",
      "rootCauseHint": "试图量重叠部分边长"
    },
    {
      "id": "q-o-area-shaded-5",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "type": "solve",
      "difficulty": 3,
      "stem": "边长4厘米的正方形，以一条边为直径在正方形内画半圆，半圆外、正方形内的面积是多少？（π取3.14）",
      "options": [],
      "answer": "9.719999999999999",
      "answerIndex": null,
      "explanation": "【相减法】正方形16−半圆(3.14×2²÷2=6.28)=9.72平方厘米。",
      "rootCauseHint": "半径误用4"
    },
    {
      "id": "q-o-perimeter-1",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "type": "fill",
      "difficulty": 1,
      "stem": "长方形长9厘米、宽4厘米，周长是____厘米。",
      "options": [],
      "answer": "26",
      "answerIndex": null,
      "explanation": "【公式法】2×(9+4)=26。",
      "rootCauseHint": "只算长加宽"
    },
    {
      "id": "q-o-perimeter-2",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "type": "choice",
      "difficulty": 1,
      "stem": "一个“凹”字形图形由长10厘米、宽6厘米的长方形挖去一个深2厘米的凹口（凹口在长边上），其周长是（　）厘米",
      "options": [
        "37",
        "36",
        "38",
        "46"
      ],
      "answer": "36",
      "answerIndex": 1,
      "explanation": "【平移法】平移后是长方形周长32，凹口多出两条深2厘米的边，共36。",
      "rootCauseHint": "以为挖去后周长不变或变小"
    },
    {
      "id": "q-o-perimeter-3",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "type": "fill",
      "difficulty": 2,
      "stem": "楼梯形路线：横向总长8米、竖向总高5米，这条折线长____米。",
      "options": [],
      "answer": "13",
      "answerIndex": null,
      "explanation": "【平移法】横线段平移后总长8，竖线段总高5，共13米。",
      "rootCauseHint": "逐段数漏段"
    },
    {
      "id": "q-o-perimeter-4",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "type": "fill",
      "difficulty": 2,
      "stem": "用3个边长2厘米的正方形拼成一排长方形，周长是____厘米。",
      "options": [],
      "answer": "16",
      "answerIndex": null,
      "explanation": "【画图法】拼成长6宽2的长方形，周长16；重合边不算。",
      "rootCauseHint": "三个周长直接相加"
    },
    {
      "id": "q-o-perimeter-5",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "type": "solve",
      "difficulty": 3,
      "stem": "一块长方形菜地长15米、宽9米，一面靠墙（长边靠墙），其余三面围篱笆，篱笆至少长多少米？",
      "options": [],
      "answer": "33",
      "answerIndex": null,
      "explanation": "【画图法】靠墙的长边不围，篱笆=15+9+9=33米。画图分清哪几边要围。",
      "rootCauseHint": "四边全围；或靠墙边选错"
    },
    {
      "id": "q-o-prime-1",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "type": "choice",
      "difficulty": 1,
      "stem": "下面哪个数是质数（　）",
      "options": [
        "21",
        "27",
        "29",
        "33"
      ],
      "answer": "29",
      "answerIndex": 2,
      "explanation": "【试除法】29不能被2、3、5整除（试除到√29≈5.4），是质数；21=3×7，27、33也合数。",
      "rootCauseHint": "以为奇数都是质数"
    },
    {
      "id": "q-o-prime-2",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "type": "fill",
      "difficulty": 1,
      "stem": "20以内质数共有____个。",
      "options": [],
      "answer": "8",
      "answerIndex": null,
      "explanation": "【枚举法】2、3、5、7、11、13、17、19共8个。",
      "rootCauseHint": "把1算进去；漏2"
    },
    {
      "id": "q-o-prime-3",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "type": "fill",
      "difficulty": 2,
      "stem": "最小的合数是____。",
      "options": [],
      "answer": "4",
      "answerIndex": null,
      "explanation": "【概念辨析】1既非质数也非合数，2、3是质数，4是最小合数。",
      "rootCauseHint": "答1或6"
    },
    {
      "id": "q-o-prime-4",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "type": "choice",
      "difficulty": 2,
      "stem": "两个质数的和是25，这两个质数是（　）",
      "options": [
        "5和20",
        "2和23",
        "11和14",
        "7和18"
      ],
      "answer": "2和23",
      "answerIndex": 1,
      "explanation": "【奇偶分析】和为奇数，必有一个是偶质数2，另一个23。",
      "rootCauseHint": "逐对乱试漏掉2"
    },
    {
      "id": "q-o-prime-5",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "type": "solve",
      "difficulty": 3,
      "stem": "判断91和97哪个是质数，写出试除过程。",
      "options": [],
      "answer": "97是质数，91=7×13是合数",
      "answerIndex": null,
      "explanation": "【试除法】√91≈9.5，试除2、3、5、7：91÷7=13，合数。√97≈9.8，试除2、3、5、7都除不尽，97是质数。",
      "rootCauseHint": "只试除2、3、5就下结论，漏7"
    },
    {
      "id": "q-o-divisibility-1",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "type": "choice",
      "difficulty": 1,
      "stem": "下面哪个数能被3整除（　）",
      "options": [
        "124",
        "125",
        "123",
        "127"
      ],
      "answer": "123",
      "answerIndex": 2,
      "explanation": "【特征法】各位和：123→6能被3整除；124→7、125→8、127→10都不能。",
      "rootCauseHint": "只看个位判断3的倍数"
    },
    {
      "id": "q-o-divisibility-2",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "type": "fill",
      "difficulty": 1,
      "stem": "12和18的最大公因数是____。",
      "options": [],
      "answer": "6",
      "answerIndex": null,
      "explanation": "【分解质因数】12=2²×3，18=2×3²，公共部分2×3=6。",
      "rootCauseHint": "答成最小公倍数36"
    },
    {
      "id": "q-o-divisibility-3",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "type": "fill",
      "difficulty": 2,
      "stem": "6和8的最小公倍数是____。",
      "options": [],
      "answer": "24",
      "answerIndex": null,
      "explanation": "【分解质因数】6=2×3，8=2³，取并集2³×3=24。",
      "rootCauseHint": "直接相乘48（不互质时不是最小）"
    },
    {
      "id": "q-o-divisibility-4",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "type": "fill",
      "difficulty": 2,
      "stem": "三位数□5□同时是2、3、5的倍数，这个数最小是____。",
      "options": [],
      "answer": "150",
      "answerIndex": null,
      "explanation": "【特征法】2和5的倍数个位0；各位和是3的倍数，百位最小1，150各位和6符合。",
      "rootCauseHint": "个位填5（不是2的倍数）"
    },
    {
      "id": "q-o-divisibility-5",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "type": "solve",
      "difficulty": 3,
      "stem": "一筐苹果，每6个装一盒或每8个装一盒都正好装完，这筐苹果至少多少个？若苹果在40到60个之间，有多少个？",
      "options": [],
      "answer": "至少24个；40到60之间是48个",
      "answerIndex": null,
      "explanation": "【公倍数法】6和8的最小公倍数是24，苹果数是24的倍数：24、48、72…40到60之间是48个。先求最小公倍数再列倍数。",
      "rootCauseHint": "以为50到70之间必有答案硬凑"
    },
    {
      "id": "q-o-remainder-1",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "type": "fill",
      "difficulty": 1,
      "stem": "一串彩灯按红、黄、蓝、绿重复排列，第50盏是____色。",
      "options": [],
      "answer": "黄",
      "answerIndex": null,
      "explanation": "【周期法】周期4，50÷4=12余2，取周期第2个：黄色。",
      "rootCauseHint": "余数与颜色对应错位"
    },
    {
      "id": "q-o-remainder-2",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "type": "choice",
      "difficulty": 1,
      "stem": "今天星期三，再过100天是星期（　）",
      "options": [
        "三",
        "四",
        "五",
        "六"
      ],
      "answer": "五",
      "answerIndex": 2,
      "explanation": "【周期法】周期7，100÷7=14余2，星期三加2天是星期五。",
      "rootCauseHint": "把今天算进100天里多加一天"
    },
    {
      "id": "q-o-remainder-3",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "type": "fill",
      "difficulty": 2,
      "stem": "3的幂的个位数字按3、9、7、1循环，3的2026次方个位数字是____。",
      "options": [],
      "answer": "9",
      "answerIndex": null,
      "explanation": "【周期法】周期4，2026÷4余2，取第2个9。",
      "rootCauseHint": "余数对应错位"
    },
    {
      "id": "q-o-remainder-4",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "type": "fill",
      "difficulty": 2,
      "stem": "一个两位数除以5余3，除以7余3，这个数最小是____。",
      "options": [],
      "answer": "38",
      "answerIndex": null,
      "explanation": "【枚举法】除以5和7都余3的数是35的倍数加3：3、38、73…其中最小的两位数是38。先找两个除数的最小公倍数。",
      "rootCauseHint": "只满足一个条件"
    },
    {
      "id": "q-o-remainder-5",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "type": "solve",
      "difficulty": 3,
      "stem": "2026年1月1日是星期四（假设），求2026年12月31日是星期几（2026年不是闰年）。",
      "options": [],
      "answer": "星期四",
      "answerIndex": null,
      "explanation": "【周期法】全年365天，12月31日是第365天，与1月1日相隔364天，364÷7=52余0，所以也是星期四。",
      "rootCauseHint": "用365÷7余1直接加，忘了间隔是364"
    },
    {
      "id": "q-o-count-enum-1",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "type": "fill",
      "difficulty": 1,
      "stem": "用数字1、2、3组成没有重复数字的三位数，共____个。",
      "options": [],
      "answer": "6",
      "answerIndex": null,
      "explanation": "【乘法原理】百位3种、十位2种、个位1种，3×2×1=6。",
      "rootCauseHint": "用加法3+2+1"
    },
    {
      "id": "q-o-count-enum-2",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "type": "choice",
      "difficulty": 1,
      "stem": "用数字0、1、2组成没有重复数字的三位数，共（　）个",
      "options": [
        "5",
        "6",
        "4",
        "14"
      ],
      "answer": "4",
      "answerIndex": 2,
      "explanation": "【乘法原理】百位不能是0，有2种；十位剩2种；个位1种，共4个。",
      "rootCauseHint": "百位把0也算进去得6"
    },
    {
      "id": "q-o-count-enum-3",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "type": "fill",
      "difficulty": 2,
      "stem": "小明有3件上衣、4条裤子，搭配成一套衣服有____种搭法。",
      "options": [],
      "answer": "12",
      "answerIndex": null,
      "explanation": "【乘法原理】分步选择3×4=12。",
      "rootCauseHint": "用加法得7"
    },
    {
      "id": "q-o-count-enum-4",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "type": "fill",
      "difficulty": 2,
      "stem": "从甲地到乙地有3条路，乙地到丙地有2条路，甲地直达丙地有1条路，从甲地到丙地共____种走法。",
      "options": [],
      "answer": "7",
      "answerIndex": null,
      "explanation": "【加乘结合】经乙地3×2=6种，加直达1种，共7种。分类相加、分步相乘。",
      "rootCauseHint": "全部相乘或全部相加"
    },
    {
      "id": "q-o-count-enum-5",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "type": "solve",
      "difficulty": 3,
      "stem": "用1、2、3、4四个数字组成没有重复数字的四位偶数，有多少个？",
      "options": [],
      "answer": "12",
      "answerIndex": null,
      "explanation": "【分类枚举】先定个位：偶数个位2种（2、4），其余三位3×2×1=6种，共2×6=12个。受限制的位置先排。",
      "rootCauseHint": "先排首位导致个位选择数不固定"
    },
    {
      "id": "q-o-count-pair-1",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "type": "fill",
      "difficulty": 1,
      "stem": "5个人每两人握一次手，共握____次。",
      "options": [],
      "answer": "10",
      "answerIndex": null,
      "explanation": "【配对法】5×4÷2=10，每对只算一次。",
      "rootCauseHint": "忘除以2得20"
    },
    {
      "id": "q-o-count-pair-2",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "type": "choice",
      "difficulty": 1,
      "stem": "一条直线上有6个点，以这些点为端点的线段共（　）条",
      "options": [
        "16",
        "17",
        "15",
        "25"
      ],
      "answer": "15",
      "answerIndex": 2,
      "explanation": "【配对法】6×5÷2=15，也可1+2+3+4+5。",
      "rootCauseHint": "只数相邻线段5条"
    },
    {
      "id": "q-o-count-pair-3",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "type": "fill",
      "difficulty": 2,
      "stem": "8支球队单循环比赛（每两队赛一场），共____场。",
      "options": [],
      "answer": "28",
      "answerIndex": null,
      "explanation": "【配对法】8×7÷2=28场。",
      "rootCauseHint": "双循环混淆不除以2"
    },
    {
      "id": "q-o-count-pair-4",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "type": "fill",
      "difficulty": 2,
      "stem": "平面上10个点（任意三点不共线），每两点连一条线段，共____条。",
      "options": [],
      "answer": "45",
      "answerIndex": null,
      "explanation": "【配对法】10×9÷2=45条。",
      "rootCauseHint": "忘去重"
    },
    {
      "id": "q-o-count-pair-5",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "type": "solve",
      "difficulty": 3,
      "stem": "一个多边形有9条边，它的对角线共有多少条？",
      "options": [],
      "answer": "27",
      "answerIndex": null,
      "explanation": "【转化法】每顶点引出9−3=6条对角线，9个顶点共54条次，每条算两次，54÷2=27条。",
      "rootCauseHint": "每顶点对角线数算成9−1或9−2"
    },
    {
      "id": "q-o-logic-1",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "type": "choice",
      "difficulty": 1,
      "stem": "甲、乙、丙三人赛跑名次无并列。甲说“我不是第一”，乙说“我是第一”，丙说“甲是第一”。已知只有一人说真话，第一名是（　）",
      "options": [
        "甲",
        "乙",
        "丙",
        "无法确定"
      ],
      "answer": "丙",
      "answerIndex": 2,
      "explanation": "【假设排除法】逐个假设谁说真话：若乙说真话（乙第一），则甲“我不是第一”也真，矛盾；若丙说真话（甲第一），则甲的话也真，矛盾；只有甲说真话时，乙、丙都说假话，丙第一，恰一人说真话。答案丙。",
      "rootCauseHint": "只假设一种情况就下结论"
    },
    {
      "id": "q-o-logic-2",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "type": "fill",
      "difficulty": 1,
      "stem": "四人排队：甲不在最前，乙在甲前面，丙在最后，丁在乙前面。从前到后第2个是____。",
      "options": [],
      "answer": "乙",
      "answerIndex": null,
      "explanation": "【排除法】丙最后；丁<乙<甲且甲不在最前，顺序丁、乙、甲、丙，第2个乙。",
      "rootCauseHint": "只看一条线索"
    },
    {
      "id": "q-o-logic-3",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "type": "choice",
      "difficulty": 2,
      "stem": "一个盒子里有红球或蓝球。甲说“是红球”，乙说“不是红球”，已知一人说真话一人说假话。能确定的是（　）",
      "options": [
        "是红球",
        "是蓝球",
        "无法确定颜色",
        "两人都说真话"
      ],
      "answer": "无法确定颜色",
      "answerIndex": 2,
      "explanation": "【逻辑分析】两种颜色都满足一人真一人假，信息不足，不能确定。承认不确定也是推理结论。",
      "rootCauseHint": "以为必能推出一种颜色"
    },
    {
      "id": "q-o-logic-4",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "type": "fill",
      "difficulty": 2,
      "stem": "5个人比赛名次无并列：甲比乙靠前，乙比丙靠前，丁第一，戊在丙后面。甲是第____名。",
      "options": [],
      "answer": "2",
      "answerIndex": null,
      "explanation": "【列表排除】顺序丁、甲、乙、丙、戊，甲第2。",
      "rootCauseHint": "链条顺序排反"
    },
    {
      "id": "q-o-logic-5",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "type": "solve",
      "difficulty": 3,
      "stem": "三位老师王、李、张分别教语文、数学、英语。已知：王老师不教数学，李老师不教英语也不教数学。求张老师教什么？",
      "options": [],
      "answer": "数学",
      "answerIndex": null,
      "explanation": "【列表排除法】李不教英语也不教数学，只能教语文；王不教数学，语文已由李教，王教英语；剩下数学由张老师教。列表逐格排除，不漏条件。",
      "rootCauseHint": "列表时漏掉一条条件"
    },
    {
      "id": "q-o-pattern-1",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "type": "fill",
      "difficulty": 1,
      "stem": "数列2、5、8、11、…的第10项是____。",
      "options": [],
      "answer": "29",
      "answerIndex": null,
      "explanation": "【递推法】公差3，第10项=2+9×3=29。",
      "rootCauseHint": "乘10个公差"
    },
    {
      "id": "q-o-pattern-2",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "type": "choice",
      "difficulty": 1,
      "stem": "数列1、4、9、16、25、…的第8项是（　）",
      "options": [
        "65",
        "66",
        "74",
        "64"
      ],
      "answer": "64",
      "answerIndex": 3,
      "explanation": "【观察法】依次是1²、2²、3²…第8项8²=64。",
      "rootCauseHint": "按差递增硬推算错"
    },
    {
      "id": "q-o-pattern-3",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "type": "fill",
      "difficulty": 2,
      "stem": "用火柴棒摆三角形：1个用3根，每多摆1个（共边）多2根，摆10个用____根。",
      "options": [],
      "answer": "21",
      "answerIndex": null,
      "explanation": "【递推法】3+9×2=21根。",
      "rootCauseHint": "10×3不减共边"
    },
    {
      "id": "q-o-pattern-4",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "type": "fill",
      "difficulty": 2,
      "stem": "数列1、1、2、3、5、8、13、…的下一项是____。",
      "options": [],
      "answer": "21",
      "answerIndex": null,
      "explanation": "【递推法】每项等于前两项和，8+13=21。",
      "rootCauseHint": "以为等差"
    },
    {
      "id": "q-o-pattern-5",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "type": "solve",
      "difficulty": 3,
      "stem": "观察：1=1，1+3=4，1+3+5=9，1+3+5+7=16。求1+3+5+…+39的值并说明规律。",
      "options": [],
      "answer": "400",
      "answerIndex": null,
      "explanation": "【归纳法】前n个奇数和=n²；39是第20个奇数，和=20²=400。",
      "rootCauseHint": "把39当项数算39²"
    },
    {
      "id": "q-o-pigeonhole-1",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "type": "fill",
      "difficulty": 1,
      "stem": "盒中有红、蓝两种颜色的袜子（数量足够），闭眼至少摸____只才能保证有两只同色。",
      "options": [],
      "answer": "3",
      "answerIndex": null,
      "explanation": "【鸽巢原理】2种颜色是2个抽屉，最坏摸2只各一色，再摸1只必同色，共3只。",
      "rootCauseHint": "答2（最坏情况没想）"
    },
    {
      "id": "q-o-pigeonhole-2",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "type": "choice",
      "difficulty": 1,
      "stem": "13个人中，至少有（　）个人在同一个月出生",
      "options": [
        "3",
        "4",
        "2",
        "12"
      ],
      "answer": "2",
      "answerIndex": 2,
      "explanation": "【鸽巢原理】12个月是12个抽屉，13人必有两人在同月，至少2人。",
      "rootCauseHint": "答13或1"
    },
    {
      "id": "q-o-pigeonhole-3",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "type": "fill",
      "difficulty": 2,
      "stem": "一副扑克牌去掉大小王52张，至少抽____张才能保证有两张同花色。",
      "options": [],
      "answer": "5",
      "answerIndex": null,
      "explanation": "【鸽巢原理】4种花色，最坏抽4张各一花色，再抽1张必重复，共5张。",
      "rootCauseHint": "答4"
    },
    {
      "id": "q-o-pigeonhole-4",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "type": "fill",
      "difficulty": 2,
      "stem": "把10个苹果放进3个篮子，必有一个篮子至少有____个苹果。",
      "options": [],
      "answer": "4",
      "answerIndex": null,
      "explanation": "【鸽巢原理】10÷3=3余1，向上取整至少4个。",
      "rootCauseHint": "答3（平均数向下取）"
    },
    {
      "id": "q-o-pigeonhole-5",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "type": "solve",
      "difficulty": 3,
      "stem": "任意取6个整数，证明其中必有两个数的差能被5整除。",
      "options": [],
      "answer": "6个数除以5的余数只有0、1、2、3、4共5种，6个数必有两数余数相同，其差能被5整除",
      "answerIndex": null,
      "explanation": "【构造抽屉】按除以5的余数分5个抽屉，6个数必有两数同余，差是5的倍数。关键是自己构造抽屉。",
      "rootCauseHint": "抽屉构造错（按奇偶分）"
    },
    {
      "id": "q-o-work-1",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "type": "fill",
      "difficulty": 1,
      "stem": "一项工程甲单独做6天完成，甲每天完成这项工程的____（填分数）。",
      "options": [],
      "answer": "1/6",
      "answerIndex": null,
      "explanation": "【设总量为1】效率=1÷6=1/6。",
      "rootCauseHint": "答6或1/5"
    },
    {
      "id": "q-o-work-2",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "type": "choice",
      "difficulty": 1,
      "stem": "甲单独做10天、乙单独做15天完成同一工程，两人合作需（　）天",
      "options": [
        "6",
        "7",
        "8",
        "16"
      ],
      "answer": "6",
      "answerIndex": 0,
      "explanation": "【设总量为1】效率和=1/10+1/15=1/6，合作6天。",
      "rootCauseHint": "时间相加或平均得12.5"
    },
    {
      "id": "q-o-work-3",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "type": "fill",
      "difficulty": 2,
      "stem": "一项工程甲乙合作4天完成，甲单独做12天完成，乙单独做需____天。",
      "options": [],
      "answer": "6",
      "answerIndex": null,
      "explanation": "【倒推法】乙效率=1/4−1/12=1/6，乙单独6天。",
      "rootCauseHint": "时间相减12−4=8"
    },
    {
      "id": "q-o-work-4",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "type": "fill",
      "difficulty": 2,
      "stem": "水池进水管6小时注满，出水管10小时放完，空池时两管齐开，____小时注满。",
      "options": [],
      "answer": "15",
      "answerIndex": null,
      "explanation": "【设总量为1】净效率=1/6−1/10=1/15，15小时注满。",
      "rootCauseHint": "效率相加"
    },
    {
      "id": "q-o-work-5",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "type": "solve",
      "difficulty": 3,
      "stem": "一项工程，甲单独做20天完成，乙单独做30天完成。甲先做5天，剩下的由乙做，乙还需几天？",
      "options": [],
      "answer": "45/2",
      "answerIndex": null,
      "explanation": "【设总量为1】甲5天做1/4，剩3/4；乙效率1/30，需(3/4)÷(1/30)=22.5天。",
      "rootCauseHint": "剩余量算错；效率与时间混"
    },
    {
      "id": "q-o-economy-1",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "type": "fill",
      "difficulty": 1,
      "stem": "一件商品成本80元，售价100元，利润率是____%。",
      "options": [],
      "answer": "25",
      "answerIndex": null,
      "explanation": "【抓基准】利润20元，利润率=20÷80=25%，基准是成本。",
      "rootCauseHint": "用售价作基准得20%"
    },
    {
      "id": "q-o-economy-2",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "type": "choice",
      "difficulty": 1,
      "stem": "原价200元的衣服打八折，售价是（　）元",
      "options": [
        "161",
        "162",
        "170",
        "160"
      ],
      "answer": "160",
      "answerIndex": 3,
      "explanation": "【抓基准】200×0.8=160元。",
      "rootCauseHint": "八折理解成减80元"
    },
    {
      "id": "q-o-economy-3",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "type": "fill",
      "difficulty": 2,
      "stem": "100克盐水中含盐10克，浓度是____%。再加100克水后浓度是____%。",
      "options": [],
      "answer": "10；5",
      "answerIndex": null,
      "explanation": "【抓不变量】盐10克不变；加水后总量200克，浓度10÷200=5%。",
      "rootCauseHint": "加水后盐也以为变少"
    },
    {
      "id": "q-o-economy-4",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "type": "fill",
      "difficulty": 2,
      "stem": "商品先涨价20%再降价20%，现价是原价的____%。",
      "options": [],
      "answer": "96",
      "answerIndex": null,
      "explanation": "【设元法】设原价100：涨到120，再降20%是120×0.8=96，即96%。两次基准不同。",
      "rootCauseHint": "以为涨降抵消回到原价"
    },
    {
      "id": "q-o-economy-5",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "type": "solve",
      "difficulty": 3,
      "stem": "浓度20%的盐水300克，要稀释成浓度12%的盐水，需加水多少克？",
      "options": [],
      "answer": "200",
      "answerIndex": null,
      "explanation": "【抓不变量】盐=300×20%=60克不变；稀释后总量=60÷12%=500克，加水200克。",
      "rootCauseHint": "用浓度差直接算加水量"
    },
    {
      "id": "q-o-algebra-transform-1",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "type": "fill",
      "difficulty": 1,
      "stem": "已知x+1/x=3，则x²+1/x²=____。",
      "options": [],
      "answer": "7",
      "answerIndex": null,
      "explanation": "【整体代入】(x+1/x)²=x²+2+1/x²=9，所以x²+1/x²=7。",
      "rootCauseHint": "忘减2得9"
    },
    {
      "id": "q-o-algebra-transform-2",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "type": "choice",
      "difficulty": 1,
      "stem": "(a+b)²−(a−b)² 等于（　）",
      "options": [
        "0",
        "2ab",
        "4ab",
        "2a²+2b²"
      ],
      "answer": "4ab",
      "answerIndex": 2,
      "explanation": "【公式法】展开相减：(a²+2ab+b²)−(a²−2ab+b²)=4ab。",
      "rootCauseHint": "中间项符号错得0"
    },
    {
      "id": "q-o-algebra-transform-3",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "type": "fill",
      "difficulty": 2,
      "stem": "因式分解：x²−6x+9=____。",
      "options": [],
      "answer": "(x−3)²",
      "answerIndex": null,
      "explanation": "【配方法】完全平方：x²−2·3x+3²=(x−3)²。",
      "rootCauseHint": "符号写成(x+3)²"
    },
    {
      "id": "q-o-algebra-transform-4",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "type": "fill",
      "difficulty": 2,
      "stem": "已知a+b=5，ab=6，则a²+b²=____。",
      "options": [],
      "answer": "13",
      "answerIndex": null,
      "explanation": "【整体代入】a²+b²=(a+b)²−2ab=25−12=13。",
      "rootCauseHint": "忘减2ab"
    },
    {
      "id": "q-o-algebra-transform-5",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "type": "solve",
      "difficulty": 3,
      "stem": "已知x²−3x+1=0，求x²+1/x²的值（x≠0）。",
      "options": [],
      "answer": "7",
      "answerIndex": null,
      "explanation": "【整体变形】方程两边除以x得x+1/x=3（注意符号：x−3+1/x=0⇒x+1/x=3），平方得x²+1/x²=9−2=7。",
      "rootCauseHint": "除以x时符号处理错"
    },
    {
      "id": "q-o-inequality-1",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "type": "choice",
      "difficulty": 1,
      "stem": "不等式 −2x>6 的解集是（　）",
      "options": [
        "x>−3",
        "x<−3",
        "x>3",
        "x<3"
      ],
      "answer": "x<−3",
      "answerIndex": 1,
      "explanation": "【数轴法】两边除以−2要变号：x<−3。",
      "rootCauseHint": "除负数不变号"
    },
    {
      "id": "q-o-inequality-2",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "type": "fill",
      "difficulty": 1,
      "stem": "已知a>b，则 a−2____b−2（填>、<或=）。",
      "options": [],
      "answer": ">",
      "answerIndex": null,
      "explanation": "【不等式性质】两边减同一数，不等号方向不变。",
      "rootCauseHint": "以为减法也变号"
    },
    {
      "id": "q-o-inequality-3",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "type": "fill",
      "difficulty": 2,
      "stem": "x满足2x−1<5且x+3≥0，则x的取值范围是____。",
      "options": [],
      "answer": "−3≤x<3",
      "answerIndex": null,
      "explanation": "【数轴法】分别解得x<3、x≥−3，取公共部分−3≤x<3，注意端点开闭。",
      "rootCauseHint": "端点开闭弄反"
    },
    {
      "id": "q-o-inequality-4",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列哪组数满足a²+b²≥2ab等号成立（　）",
      "options": [
        "a=3，b=−3",
        "a=b=3",
        "a=1，b=2",
        "a=0，b=5"
      ],
      "answer": "a=b=3",
      "answerIndex": 1,
      "explanation": "【完全平方】a²+b²−2ab=(a−b)²≥0，等号在a=b时成立。",
      "rootCauseHint": "以为a、b为相反数时等号成立"
    },
    {
      "id": "q-o-inequality-5",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较 1/101+1/102+…+1/200 与 1/2 的大小，写出放缩过程。",
      "options": [],
      "answer": "大于1/2",
      "answerIndex": null,
      "explanation": "【放缩法】共100项，每项≥1/200且多数大于1/200，和>100×(1/200)=1/2。逐项放缩到最小项。",
      "rootCauseHint": "项数数错（以为101项）；放缩方向反"
    },
    {
      "id": "q-o-geo-proof-1",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列条件中，不能判定两个三角形全等的是（　）",
      "options": [
        "三边对应相等（SSS）",
        "两边及其夹角对应相等（SAS）",
        "两边及其中一边的对角对应相等（SSA）",
        "两角及其夹边对应相等（ASA）"
      ],
      "answer": "两边及其中一边的对角对应相等（SSA）",
      "answerIndex": 2,
      "explanation": "【判定辨析】SSS、SAS、ASA、AAS、HL可判定，SSA一般不能。",
      "rootCauseHint": "把SSA当SAS"
    },
    {
      "id": "q-o-geo-proof-2",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "type": "fill",
      "difficulty": 1,
      "stem": "两条平行线被第三条直线所截，内错角____（填相等/互补）。",
      "options": [],
      "answer": "相等",
      "answerIndex": null,
      "explanation": "【平行线性质】平行⇒内错角相等、同旁内角互补。",
      "rootCauseHint": "与同旁内角混淆"
    },
    {
      "id": "q-o-geo-proof-3",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "type": "fill",
      "difficulty": 2,
      "stem": "三角形三个内角和是____度；一个外角等于与它不相邻的两个内角____。",
      "options": [],
      "answer": "180；和",
      "answerIndex": null,
      "explanation": "【角度关系】内角和180°；外角等于不相邻两内角和。",
      "rootCauseHint": "外角关系记成差"
    },
    {
      "id": "q-o-geo-proof-4",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "type": "choice",
      "difficulty": 2,
      "stem": "在△ABC中，AB=AC，∠A=40°，则∠B=（　）",
      "options": [
        "40°",
        "70°",
        "100°",
        "140°"
      ],
      "answer": "70°",
      "answerIndex": 1,
      "explanation": "【等腰三角形】等边对等角，∠B=∠C=(180−40)÷2=70°。",
      "rootCauseHint": "忘除以2"
    },
    {
      "id": "q-o-geo-proof-5",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "type": "solve",
      "difficulty": 3,
      "stem": "在△ABC中，D是BC中点，延长AD到E使DE=AD。证明△ABD≌△ECD。",
      "options": [],
      "answer": "BD=CD（中点），∠ADB=∠EDC（对顶角），AD=ED，由SAS得△ABD≌△ECD",
      "answerIndex": null,
      "explanation": "【分析法】结论要全等，已知中点给BD=CD，作图给AD=ED，对顶角相等，凑齐SAS。倍长中线是常用辅助线。",
      "rootCauseHint": "对应顶点写错顺序；漏对顶角"
    },
    {
      "id": "q-o-nt-junior-1",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "type": "choice",
      "difficulty": 1,
      "stem": "两个奇数的和是（　）",
      "options": [
        "奇数",
        "偶数",
        "可能是奇数也可能是偶数",
        "质数"
      ],
      "answer": "偶数",
      "answerIndex": 1,
      "explanation": "【奇偶分析】奇+奇=偶，可设2m+1、2n+1相加验证。",
      "rootCauseHint": "奇偶规则记混"
    },
    {
      "id": "q-o-nt-junior-2",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "type": "fill",
      "difficulty": 1,
      "stem": "7的幂的个位数字按7、9、3、1循环，7的2026次方个位是____。",
      "options": [],
      "answer": "9",
      "answerIndex": null,
      "explanation": "【周期法】周期4，2026÷4余2，取第2个9。",
      "rootCauseHint": "余数对应错位"
    },
    {
      "id": "q-o-nt-junior-3",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "type": "fill",
      "difficulty": 2,
      "stem": "一个整数除以3余1，这个数的平方除以3余____。",
      "options": [],
      "answer": "1",
      "answerIndex": null,
      "explanation": "【同余法】设数=3k+1，平方=9k²+6k+1，除以3余1。",
      "rootCauseHint": "直接平方余数概念不清"
    },
    {
      "id": "q-o-nt-junior-4",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列说法正确的是（　）",
      "options": [
        "奇数加偶数得偶数",
        "奇数乘奇数得奇数",
        "偶数都是合数",
        "质数都是奇数"
      ],
      "answer": "奇数乘奇数得奇数",
      "answerIndex": 1,
      "explanation": "【奇偶分析】奇×奇=奇；奇+偶=奇；偶数不一定是合数（2是质数）。",
      "rootCauseHint": "以为偶数都是合数"
    },
    {
      "id": "q-o-nt-junior-5",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "type": "solve",
      "difficulty": 3,
      "stem": "证明：任意两个连续整数的乘积是偶数。",
      "options": [],
      "answer": "连续整数中必有一个偶数，偶数乘任何整数得偶数",
      "answerIndex": null,
      "explanation": "【分类讨论】相邻两整数一奇一偶，含偶因数，乘积为偶数。也可分n为奇、偶两种情况。",
      "rootCauseHint": "只举例不证明"
    },
    {
      "id": "q-o-diophantine-1",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "type": "fill",
      "difficulty": 1,
      "stem": "方程x+y=10的正整数解有____组。",
      "options": [],
      "answer": "9",
      "answerIndex": null,
      "explanation": "【枚举法】x取1到9，y随之确定，共9组。注意正整数不含0。",
      "rootCauseHint": "把0算进去得11组"
    },
    {
      "id": "q-o-diophantine-2",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "type": "choice",
      "difficulty": 1,
      "stem": "方程2x+3y=12的正整数解是（　）",
      "options": [
        "x=0，y=4",
        "x=3，y=2",
        "x=6，y=0",
        "x=1，y=3"
      ],
      "answer": "x=3，y=2",
      "answerIndex": 1,
      "explanation": "【枚举法】y须为偶数，y=2时x=3；y取其他正偶数x非正。故唯一正整数解x=3，y=2。",
      "rootCauseHint": "漏查y的其他取值"
    },
    {
      "id": "q-o-diophantine-3",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "type": "fill",
      "difficulty": 2,
      "stem": "用3元和5元两种纸币凑出23元（两种都用），有____种凑法。",
      "options": [],
      "answer": "2",
      "answerIndex": null,
      "explanation": "【枚举加定界】设3元x张、5元y张：3x+5y=23，逐个试y=1,2,3,4，y=1时x=6、y=4时x=1，共2种。先定界再枚举，查完整个范围。",
      "rootCauseHint": "枚举范围漏查y=4"
    },
    {
      "id": "q-o-diophantine-4",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "type": "fill",
      "difficulty": 2,
      "stem": "方程x+2y=9的非负整数解有____组。",
      "options": [],
      "answer": "5",
      "answerIndex": null,
      "explanation": "【枚举法】y取0、1、2、3、4，x=9、7、5、3、1，共5组。非负含0。",
      "rootCauseHint": "与正整数混淆漏y=0"
    },
    {
      "id": "q-o-diophantine-5",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "type": "solve",
      "difficulty": 3,
      "stem": "鸡兔同笼共35个头、94只脚，用方程求鸡兔各几只（列出方程组并求解）。",
      "options": [],
      "answer": "鸡23只，兔12只",
      "answerIndex": null,
      "explanation": "【设元法】设鸡x只、兔y只：x+y=35，2x+4y=94，解得x=23，y=12。设元后等量关系来自头数与脚数两条。",
      "rootCauseHint": "脚数方程系数写反"
    }
  ],
  "probes": [
    {
      "id": "pr-o-calc-round-1",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "rootKnowledgePointId": "o-calc-round",
      "stem": "做「计算技巧：凑整与拆分」这类题，第一步最关键的是（　）",
      "options": [
        "先找能凑成整十、整百的数再重组",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "先找能凑成整十、整百的数再重组",
      "category": "method",
      "lesson": "思维方法：先找能凑成整十、整百的数再重组。【凑整法】先观察数与整十、整百的距离，把接近整百的数拆成整百加或减几，再用加法交换律、结合律重组；乘法把因数拆成整十数与一位数，或把25、125与4、8配对。思维方法是先找“好朋友数”，再动手算，避免从左到右硬算。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-calc-round-2",
      "kpId": "o-calc-round",
      "knowledgePointId": "o-calc-round",
      "rootKnowledgePointId": "o-calc-round",
      "stem": "「计算技巧：凑整与拆分」的核心公式或关系是（　）",
      "options": [
        "项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2",
        "a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c",
        "年龄差不变；几年后年龄=现在年龄+年数",
        "阴影=总面积−空白；圆面积=πr²（π取3.14）"
      ],
      "answerIndex": 1,
      "answer": "a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c",
      "category": "formula",
      "lesson": "核心关系：a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c。易错点：拆分时符号容易错：199=200−1，不是200+1。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-calc-series-1",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "rootKnowledgePointId": "o-calc-series",
      "stem": "做「计算技巧：等差数列求和」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "先求项数，再首尾配对",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "先求项数，再首尾配对",
      "category": "method",
      "lesson": "思维方法：先求项数，再首尾配对。【配对法】等差数列首尾两项和相等，把数列正写一遍、倒写一遍上下相加，每一列和都是首项加末项。先数清项数，再配对；项数为奇数时中间项单独处理。画一条数轴标出首末项能看清项数。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-calc-series-2",
      "kpId": "o-calc-series",
      "knowledgePointId": "o-calc-series",
      "rootKnowledgePointId": "o-calc-series",
      "stem": "「计算技巧：等差数列求和」的核心公式或关系是（　）",
      "options": [
        "1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))",
        "两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距",
        "项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2",
        "平移后周长=2×(长+宽)（凹口深度另加）"
      ],
      "answerIndex": 2,
      "answer": "项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2",
      "category": "formula",
      "lesson": "核心关系：项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2。易错点：项数常漏加1：从1到10共10项，不是9项。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-calc-fraction-1",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "rootKnowledgePointId": "o-calc-fraction",
      "stem": "做「计算技巧：分数裂项」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把每项拆成两个分数之差，看中间项抵消",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "把每项拆成两个分数之差，看中间项抵消",
      "category": "method",
      "lesson": "思维方法：把每项拆成两个分数之差，看中间项抵消。【裂项相消法】把1/(n(n+1))拆成1/n−1/(n+1)，相邻项一正一负互相抵消，只剩首尾。关键是先验证拆得对不对：拆开后通分应还原。分母两因数差不是1时，拆完还要乘差的倒数。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-calc-fraction-2",
      "kpId": "o-calc-fraction",
      "knowledgePointId": "o-calc-fraction",
      "rootKnowledgePointId": "o-calc-fraction",
      "stem": "「计算技巧：分数裂项」的核心公式或关系是（　）",
      "options": [
        "大数=(和+差)÷2；小数=(和−差)÷2",
        "相遇时间=总路程÷(甲速+乙速)",
        "试除到√n为止；1既非质数也非合数",
        "1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))"
      ],
      "answerIndex": 3,
      "answer": "1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))",
      "category": "formula",
      "lesson": "核心关系：1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))。易错点：分母因数差为k时别漏乘1/k。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-sum-diff-1",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "rootKnowledgePointId": "o-sum-diff",
      "stem": "做「应用题：和差问题」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "画线段图，标出和与差"
      ],
      "answerIndex": 3,
      "answer": "画线段图，标出和与差",
      "category": "method",
      "lesson": "思维方法：画线段图，标出和与差。【画图法】画两条线段表示两个量：和是两段总长，差是多出的一截。把差去掉，剩下两倍的小数；把差补上，得到两倍的大数。线段图画出来，公式不用背。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-sum-diff-2",
      "kpId": "o-sum-diff",
      "knowledgePointId": "o-sum-diff",
      "rootKnowledgePointId": "o-sum-diff",
      "stem": "「应用题：和差问题」的核心公式或关系是（　）",
      "options": [
        "大数=(和+差)÷2；小数=(和−差)÷2",
        "小数=和÷(倍数+1)；小数=差÷(倍数−1)",
        "追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长",
        "3的倍数：各位和是3的倍数；lcm×gcd=两数之积"
      ],
      "answerIndex": 0,
      "answer": "大数=(和+差)÷2；小数=(和−差)÷2",
      "category": "formula",
      "lesson": "核心关系：大数=(和+差)÷2；小数=(和−差)÷2。易错点：和与差必须对应同两个量，别把倍数当差。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-sum-mult-1",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "rootKnowledgePointId": "o-sum-mult",
      "stem": "做「应用题：和倍与差倍」这类题，第一步最关键的是（　）",
      "options": [
        "把较小量设为1份，数清总份数或份数差",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "把较小量设为1份，数清总份数或份数差",
      "category": "method",
      "lesson": "思维方法：把较小量设为1份，数清总份数或份数差。【画图法/设份数】把小数看作1份，大数就是几份；和对应总份数，差对应份数差。先求1份是多少，再乘倍数。设未知数列方程是同一思想的代数版。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-sum-mult-2",
      "kpId": "o-sum-mult",
      "knowledgePointId": "o-sum-mult",
      "rootKnowledgePointId": "o-sum-mult",
      "stem": "「应用题：和倍与差倍」的核心公式或关系是（　）",
      "options": [
        "兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数",
        "小数=和÷(倍数+1)；小数=差÷(倍数−1)",
        "船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2",
        "位置=总数÷周期……余数（余0取周期末位）"
      ],
      "answerIndex": 1,
      "answer": "小数=和÷(倍数+1)；小数=差÷(倍数−1)",
      "category": "formula",
      "lesson": "核心关系：小数=和÷(倍数+1)；小数=差÷(倍数−1)。易错点：差倍问题分母是倍数−1，不是倍数+1。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-chicken-rabbit-1",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "rootKnowledgePointId": "o-chicken-rabbit",
      "stem": "做「应用题：鸡兔同笼」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "先假设全是同一种，算差再调整",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "先假设全是同一种，算差再调整",
      "category": "method",
      "lesson": "思维方法：先假设全是同一种，算差再调整。【假设法】先假设全是鸡，算出脚数与实际的差；每把一只鸡换成兔多2只脚，用脚差除以2得兔数。假设法本质是先定一个基准，再按差调整，变式题（车轮、答题得分）都一样。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-chicken-rabbit-2",
      "kpId": "o-chicken-rabbit",
      "knowledgePointId": "o-chicken-rabbit",
      "rootKnowledgePointId": "o-chicken-rabbit",
      "stem": "「应用题：鸡兔同笼」的核心公式或关系是（　）",
      "options": [
        "份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）",
        "同底等高三角形面积相等；三角形面积=底×高÷2",
        "兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数",
        "分类相加、分步相乘；组数注意0不能作首位"
      ],
      "answerIndex": 2,
      "answer": "兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数",
      "category": "formula",
      "lesson": "核心关系：兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数。易错点：每换一只脚数差是2，不是4；得分题注意扣分差。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-surplus-1",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "rootKnowledgePointId": "o-surplus",
      "stem": "做「应用题：盈亏问题」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "列表对比两种分法，先求总量差",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "列表对比两种分法，先求总量差",
      "category": "method",
      "lesson": "思维方法：列表对比两种分法，先求总量差。【比较法】同一批物品两种分法，一盈一亏或双盈双亏。把两种分法总量之差，除以每份之差，得到份数（人数）。列表对比两种分法，差在哪里一目了然。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-surplus-2",
      "kpId": "o-surplus",
      "knowledgePointId": "o-surplus",
      "rootKnowledgePointId": "o-surplus",
      "stem": "「应用题：盈亏问题」的核心公式或关系是（　）",
      "options": [
        "年龄差不变；几年后年龄=现在年龄+年数",
        "阴影=总面积−空白；圆面积=πr²（π取3.14）",
        "握手次数=n(n−1)÷2；单循环场次同理",
        "份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）"
      ],
      "answerIndex": 3,
      "answer": "份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）",
      "category": "formula",
      "lesson": "核心关系：份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）。易错点：一盈一亏用相加，双盈双亏用相减，别混。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-age-1",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "rootKnowledgePointId": "o-age",
      "stem": "做「应用题：年龄问题」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "先抓住不变的年龄差"
      ],
      "answerIndex": 3,
      "answer": "先抓住不变的年龄差",
      "category": "method",
      "lesson": "思维方法：先抓住不变的年龄差。【抓不变量】年龄差永远不变，年龄和随年份一起变。画时间轴：几年后两人各加几岁，差不变、倍数在变。求“几年前几倍”时，以不变的差为突破口。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-age-2",
      "kpId": "o-age",
      "knowledgePointId": "o-age",
      "rootKnowledgePointId": "o-age",
      "stem": "「应用题：年龄问题」的核心公式或关系是（　）",
      "options": [
        "年龄差不变；几年后年龄=现在年龄+年数",
        "两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距",
        "平移后周长=2×(长+宽)（凹口深度另加）",
        "假设→推导→矛盾则排除；列表记录线索"
      ],
      "answerIndex": 0,
      "answer": "年龄差不变；几年后年龄=现在年龄+年数",
      "category": "formula",
      "lesson": "核心关系：年龄差不变；几年后年龄=现在年龄+年数。易错点：两人都长岁数，不能只给一人加。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-planting-1",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "rootKnowledgePointId": "o-planting",
      "stem": "做「应用题：植树与间隔」这类题，第一步最关键的是（　）",
      "options": [
        "先画小段分清棵数与间隔数",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "先画小段分清棵数与间隔数",
      "category": "method",
      "lesson": "思维方法：先画小段分清棵数与间隔数。【画图法】棵数与间隔数差1：两端都栽棵数=间隔数+1，一端栽相等，环形相等。先画一小段数一数，再推广到全长；锯木头、爬楼、敲钟都是同一模型。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-planting-2",
      "kpId": "o-planting",
      "knowledgePointId": "o-planting",
      "rootKnowledgePointId": "o-planting",
      "stem": "「应用题：植树与间隔」的核心公式或关系是（　）",
      "options": [
        "相遇时间=总路程÷(甲速+乙速)",
        "两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距",
        "试除到√n为止；1既非质数也非合数",
        "等差：第n项=首项+(n−1)×公差"
      ],
      "answerIndex": 1,
      "answer": "两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距",
      "category": "formula",
      "lesson": "核心关系：两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距。易错点：爬楼层数=楼层差，不是楼层号本身。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-meet-1",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "rootKnowledgePointId": "o-meet",
      "stem": "做「行程：相遇问题」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "画线段图，确认是相向而行、速度相加",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "画线段图，确认是相向而行、速度相加",
      "category": "method",
      "lesson": "思维方法：画线段图，确认是相向而行、速度相加。【画图法】画线段标出两人位置与方向：相向而行时，两人合走的路程等于全程，速度相加。先求速度和，再用路程除以速度和得相遇时间；中点相遇、提前出发都要先扣掉已走部分。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-meet-2",
      "kpId": "o-meet",
      "knowledgePointId": "o-meet",
      "rootKnowledgePointId": "o-meet",
      "stem": "「行程：相遇问题」的核心公式或关系是（　）",
      "options": [
        "追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长",
        "3的倍数：各位和是3的倍数；lcm×gcd=两数之积",
        "相遇时间=总路程÷(甲速+乙速)",
        "至少数=物体数÷抽屉数向上取整"
      ],
      "answerIndex": 2,
      "answer": "相遇时间=总路程÷(甲速+乙速)",
      "category": "formula",
      "lesson": "核心关系：相遇时间=总路程÷(甲速+乙速)。易错点：有人先出发时先减去他已走的路程。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-chase-1",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "rootKnowledgePointId": "o-chase",
      "stem": "做「行程：追及问题」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "画位置图，求距离差与速度差",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "画位置图，求距离差与速度差",
      "category": "method",
      "lesson": "思维方法：画位置图，求距离差与速度差。【画图法】同向追赶靠速度差缩小距离：追上时间=初始距离÷速度差。火车过桥把车长算进路程；环形跑道追及，距离差是一圈。先画位置图分清谁快、差多少。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-chase-2",
      "kpId": "o-chase",
      "knowledgePointId": "o-chase",
      "rootKnowledgePointId": "o-chase",
      "stem": "「行程：追及问题」的核心公式或关系是（　）",
      "options": [
        "船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2",
        "位置=总数÷周期……余数（余0取周期末位）",
        "效率=1÷完成天数；合作时间=1÷效率和",
        "追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长"
      ],
      "answerIndex": 3,
      "answer": "追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长",
      "category": "formula",
      "lesson": "核心关系：追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长。易错点：火车过桥别漏车长；环形追及差一整圈。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-boat-1",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "rootKnowledgePointId": "o-boat",
      "stem": "做「行程：流水行船」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "先分清顺水加、逆水减"
      ],
      "answerIndex": 3,
      "answer": "先分清顺水加、逆水减",
      "category": "method",
      "lesson": "思维方法：先分清顺水加、逆水减。【分解法】船速与水速叠加：顺水速度=船速+水速，逆水速度=船速−水速。已知顺逆速度，平均得船速、半差得水速。把水流看成自动扶梯，问题就清楚了。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-boat-2",
      "kpId": "o-boat",
      "knowledgePointId": "o-boat",
      "rootKnowledgePointId": "o-boat",
      "stem": "「行程：流水行船」的核心公式或关系是（　）",
      "options": [
        "船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2",
        "同底等高三角形面积相等；三角形面积=底×高÷2",
        "分类相加、分步相乘；组数注意0不能作首位",
        "利润率=利润÷成本；浓度=溶质÷溶液"
      ],
      "answerIndex": 0,
      "answer": "船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2",
      "category": "formula",
      "lesson": "核心关系：船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2。易错点：逆水速度必须为正；往返平均速度不是顺逆平均。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-area-transform-1",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "rootKnowledgePointId": "o-area-transform",
      "stem": "做「几何：割补与等积变形」这类题，第一步最关键的是（　）",
      "options": [
        "先找同底等高或可平移的部分",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "先找同底等高或可平移的部分",
      "category": "method",
      "lesson": "思维方法：先找同底等高或可平移的部分。【割补法/等积变形】面积不变形可变：同底等高的三角形面积相等；把图形剪开平移、旋转拼成长方形。先找公共底和高，再决定割还是补，阴影题常靠等积转化绕开未知边长。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-area-transform-2",
      "kpId": "o-area-transform",
      "knowledgePointId": "o-area-transform",
      "rootKnowledgePointId": "o-area-transform",
      "stem": "「几何：割补与等积变形」的核心公式或关系是（　）",
      "options": [
        "阴影=总面积−空白；圆面积=πr²（π取3.14）",
        "同底等高三角形面积相等；三角形面积=底×高÷2",
        "握手次数=n(n−1)÷2；单循环场次同理",
        "(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2"
      ],
      "answerIndex": 1,
      "answer": "同底等高三角形面积相等；三角形面积=底×高÷2",
      "category": "formula",
      "lesson": "核心关系：同底等高三角形面积相等；三角形面积=底×高÷2。易错点：等积变形要求底和高都不变，只同底不够。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-area-shaded-1",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "rootKnowledgePointId": "o-area-shaded",
      "stem": "做「几何：阴影面积」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "先判断用相减、割补还是等积代换",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "先判断用相减、割补还是等积代换",
      "category": "method",
      "lesson": "思维方法：先判断用相减、割补还是等积代换。【转化法】阴影面积常用三种思路：总面积减空白、割补拼凑、等积代换。先观察阴影与空白的关系，圆与扇形题先找半径，π取3.14。画图并给每块编号，避免重复或漏算。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-area-shaded-2",
      "kpId": "o-area-shaded",
      "knowledgePointId": "o-area-shaded",
      "rootKnowledgePointId": "o-area-shaded",
      "stem": "「几何：阴影面积」的核心公式或关系是（　）",
      "options": [
        "平移后周长=2×(长+宽)（凹口深度另加）",
        "假设→推导→矛盾则排除；列表记录线索",
        "阴影=总面积−空白；圆面积=πr²（π取3.14）",
        "乘除负数变号；a²+b²≥2ab"
      ],
      "answerIndex": 2,
      "answer": "阴影=总面积−空白；圆面积=πr²（π取3.14）",
      "category": "formula",
      "lesson": "核心关系：阴影=总面积−空白；圆面积=πr²（π取3.14）。易错点：扇形面积按圆心角占整圆的比例算。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-perimeter-1",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "rootKnowledgePointId": "o-perimeter",
      "stem": "做「几何：周长巧算」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把边按方向平移拼成长方形",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "把边按方向平移拼成长方形",
      "category": "method",
      "lesson": "思维方法：把边按方向平移拼成长方形。【平移法】把凹凸图形的边平移，拼成长方形求周长；楼梯形路线横平竖直分别求和。先数清每条边朝哪个方向，再平移，别逐边硬加还漏边。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-perimeter-2",
      "kpId": "o-perimeter",
      "knowledgePointId": "o-perimeter",
      "rootKnowledgePointId": "o-perimeter",
      "stem": "「几何：周长巧算」的核心公式或关系是（　）",
      "options": [
        "试除到√n为止；1既非质数也非合数",
        "等差：第n项=首项+(n−1)×公差",
        "全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等",
        "平移后周长=2×(长+宽)（凹口深度另加）"
      ],
      "answerIndex": 3,
      "answer": "平移后周长=2×(长+宽)（凹口深度另加）",
      "category": "formula",
      "lesson": "核心关系：平移后周长=2×(长+宽)（凹口深度另加）。易错点：凹口向内的两条边平移后还要额外加上。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-prime-1",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "rootKnowledgePointId": "o-prime",
      "stem": "做「数论：质数与合数」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "用小质数逐个试除到平方根"
      ],
      "answerIndex": 3,
      "answer": "用小质数逐个试除到平方根",
      "category": "method",
      "lesson": "思维方法：用小质数逐个试除到平方根。【枚举筛选法】质数只有1和本身两个因数。判断一个数是否质数，只需试除不超过它平方根的质数。1既不是质数也不是合数；2是唯一的偶质数。列表筛法能系统找出一段内的质数。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-prime-2",
      "kpId": "o-prime",
      "knowledgePointId": "o-prime",
      "rootKnowledgePointId": "o-prime",
      "stem": "「数论：质数与合数」的核心公式或关系是（　）",
      "options": [
        "试除到√n为止；1既非质数也非合数",
        "3的倍数：各位和是3的倍数；lcm×gcd=两数之积",
        "至少数=物体数÷抽屉数向上取整",
        "奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余"
      ],
      "answerIndex": 0,
      "answer": "试除到√n为止；1既非质数也非合数",
      "category": "formula",
      "lesson": "核心关系：试除到√n为止；1既非质数也非合数。易错点：1不是质数；奇数不一定是质数（如9、15、21）。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-divisibility-1",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "rootKnowledgePointId": "o-divisibility",
      "stem": "做「数论：整除、因数与倍数」这类题，第一步最关键的是（　）",
      "options": [
        "先分解质因数，再取公共/并集",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "先分解质因数，再取公共/并集",
      "category": "method",
      "lesson": "思维方法：先分解质因数，再取公共/并集。【特征判断法】2、5看个位，3、9看各位数字和，4、25看末两位。最大公因数与最小公倍数用分解质因数：公因数取公共部分，公倍数取并集。先分解，再比较指数。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-divisibility-2",
      "kpId": "o-divisibility",
      "knowledgePointId": "o-divisibility",
      "rootKnowledgePointId": "o-divisibility",
      "stem": "「数论：整除、因数与倍数」的核心公式或关系是（　）",
      "options": [
        "位置=总数÷周期……余数（余0取周期末位）",
        "3的倍数：各位和是3的倍数；lcm×gcd=两数之积",
        "效率=1÷完成天数；合作时间=1÷效率和",
        "ax+by=c：先定界，再枚举，先枚举系数大的变量"
      ],
      "answerIndex": 1,
      "answer": "3的倍数：各位和是3的倍数；lcm×gcd=两数之积",
      "category": "formula",
      "lesson": "核心关系：3的倍数：各位和是3的倍数；lcm×gcd=两数之积。易错点：各位和判断只适用于3和9，别套到7。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-remainder-1",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "rootKnowledgePointId": "o-remainder",
      "stem": "做「数论：余数与周期」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "先找周期长度，再用余数定位",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "先找周期长度，再用余数定位",
      "category": "method",
      "lesson": "思维方法：先找周期长度，再用余数定位。【周期法】余数问题先找周期：除以几余数循环长度至多几；日期、彩灯、数列末位都按周期定位。用总数除以周期，余几就取周期中第几个，余0取最后一个。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-remainder-2",
      "kpId": "o-remainder",
      "knowledgePointId": "o-remainder",
      "rootKnowledgePointId": "o-remainder",
      "stem": "「数论：余数与周期」的核心公式或关系是（　）",
      "options": [
        "分类相加、分步相乘；组数注意0不能作首位",
        "利润率=利润÷成本；浓度=溶质÷溶液",
        "位置=总数÷周期……余数（余0取周期末位）",
        "a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c"
      ],
      "answerIndex": 2,
      "answer": "位置=总数÷周期……余数（余0取周期末位）",
      "category": "formula",
      "lesson": "核心关系：位置=总数÷周期……余数（余0取周期末位）。易错点：余数为0时对应周期最后一个，不是第0个。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-count-enum-1",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "rootKnowledgePointId": "o-count-enum",
      "stem": "做「组合计数：枚举与加乘原理」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "先分清是分类还是分步，画树状图",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "先分清是分类还是分步，画树状图",
      "category": "method",
      "lesson": "思维方法：先分清是分类还是分步，画树状图。【枚举法/树状图】分类用加法、分步用乘法。枚举要按顺序不重不漏：先固定第一位，再列其余。画树状图能把每一步选择数看清楚，适合搭配、组数问题。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-count-enum-2",
      "kpId": "o-count-enum",
      "knowledgePointId": "o-count-enum",
      "rootKnowledgePointId": "o-count-enum",
      "stem": "「组合计数：枚举与加乘原理」的核心公式或关系是（　）",
      "options": [
        "握手次数=n(n−1)÷2；单循环场次同理",
        "(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2",
        "项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2",
        "分类相加、分步相乘；组数注意0不能作首位"
      ],
      "answerIndex": 3,
      "answer": "分类相加、分步相乘；组数注意0不能作首位",
      "category": "formula",
      "lesson": "核心关系：分类相加、分步相乘；组数注意0不能作首位。易错点：组数时0不能放首位；重复数字要去重。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-count-pair-1",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "rootKnowledgePointId": "o-count-pair",
      "stem": "做「组合计数：握手与线段」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "先想每对只算一次，再除以2去重"
      ],
      "answerIndex": 3,
      "answer": "先想每对只算一次，再除以2去重",
      "category": "method",
      "lesson": "思维方法：先想每对只算一次，再除以2去重。【配对法】n个人两两握手，每人握n−1次，总次数除以2去重；线段条数、比赛场次同理。也可以递增相加：1+2+…+(n−1)。先想清“每对只算一次”。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-count-pair-2",
      "kpId": "o-count-pair",
      "knowledgePointId": "o-count-pair",
      "rootKnowledgePointId": "o-count-pair",
      "stem": "「组合计数：握手与线段」的核心公式或关系是（　）",
      "options": [
        "握手次数=n(n−1)÷2；单循环场次同理",
        "假设→推导→矛盾则排除；列表记录线索",
        "乘除负数变号；a²+b²≥2ab",
        "1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))"
      ],
      "answerIndex": 0,
      "answer": "握手次数=n(n−1)÷2；单循环场次同理",
      "category": "formula",
      "lesson": "核心关系：握手次数=n(n−1)÷2；单循环场次同理。易错点：双循环（主客场）不除以2。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-logic-1",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "rootKnowledgePointId": "o-logic",
      "stem": "做「逻辑推理：真假话与排除」这类题，第一步最关键的是（　）",
      "options": [
        "逐个假设并列表记录，找矛盾",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "逐个假设并列表记录，找矛盾",
      "category": "method",
      "lesson": "思维方法：逐个假设并列表记录，找矛盾。【假设排除法】真假话问题逐个假设“某人说真话”，推出矛盾就排除；列表打勾叉记录每条线索。比赛名次、座位问题用排除法逐格缩小范围，结论必须唯一。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-logic-2",
      "kpId": "o-logic",
      "knowledgePointId": "o-logic",
      "rootKnowledgePointId": "o-logic",
      "stem": "「逻辑推理：真假话与排除」的核心公式或关系是（　）",
      "options": [
        "等差：第n项=首项+(n−1)×公差",
        "假设→推导→矛盾则排除；列表记录线索",
        "全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等",
        "大数=(和+差)÷2；小数=(和−差)÷2"
      ],
      "answerIndex": 1,
      "answer": "假设→推导→矛盾则排除；列表记录线索",
      "category": "formula",
      "lesson": "核心关系：假设→推导→矛盾则排除；列表记录线索。易错点：假设后要检查全部条件，不能只看一条。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-pattern-1",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "rootKnowledgePointId": "o-pattern",
      "stem": "做「找规律：数列与图形」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "列表写出前几项，看差与倍数",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "列表写出前几项，看差与倍数",
      "category": "method",
      "lesson": "思维方法：列表写出前几项，看差与倍数。【观察递推法】先看相邻差、倍数关系，再看奇偶位分开的规律；图形题数清每增加一图多几根火柴、多几个点。写出前几项列表对比，找到递推式再求第n项。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-pattern-2",
      "kpId": "o-pattern",
      "knowledgePointId": "o-pattern",
      "rootKnowledgePointId": "o-pattern",
      "stem": "「找规律：数列与图形」的核心公式或关系是（　）",
      "options": [
        "至少数=物体数÷抽屉数向上取整",
        "奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余",
        "等差：第n项=首项+(n−1)×公差",
        "小数=和÷(倍数+1)；小数=差÷(倍数−1)"
      ],
      "answerIndex": 2,
      "answer": "等差：第n项=首项+(n−1)×公差",
      "category": "formula",
      "lesson": "核心关系：等差：第n项=首项+(n−1)×公差。易错点：规律要能解释每一项，不能只对上前两项。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-pigeonhole-1",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "rootKnowledgePointId": "o-pigeonhole",
      "stem": "做「组合：鸽巢原理」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "先构造抽屉，再想最坏情况加1",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "先构造抽屉，再想最坏情况加1",
      "category": "method",
      "lesson": "思维方法：先构造抽屉，再想最坏情况加1。【极端原理】把多于n个物体放进n个抽屉，必有一个抽屉至少2个。解题关键是构造抽屉：按颜色、余数、区间分组。保证性问题先想最坏情况，再加1。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-pigeonhole-2",
      "kpId": "o-pigeonhole",
      "knowledgePointId": "o-pigeonhole",
      "rootKnowledgePointId": "o-pigeonhole",
      "stem": "「组合：鸽巢原理」的核心公式或关系是（　）",
      "options": [
        "效率=1÷完成天数；合作时间=1÷效率和",
        "ax+by=c：先定界，再枚举，先枚举系数大的变量",
        "兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数",
        "至少数=物体数÷抽屉数向上取整"
      ],
      "answerIndex": 3,
      "answer": "至少数=物体数÷抽屉数向上取整",
      "category": "formula",
      "lesson": "核心关系：至少数=物体数÷抽屉数向上取整。易错点：“保证”要按最不利情况算，不是平均情况。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-work-1",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "rootKnowledgePointId": "o-work",
      "stem": "做「应用题：工程问题」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "把总量设为1，先求每人效率"
      ],
      "answerIndex": 3,
      "answer": "把总量设为1，先求每人效率",
      "category": "method",
      "lesson": "思维方法：把总量设为1，先求每人效率。【设总量为1】把工作总量看作单位1，效率=1÷天数；合作效率相加。先求各自效率，再求合作时间。注水排水一正一负，符号先定清。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-work-2",
      "kpId": "o-work",
      "knowledgePointId": "o-work",
      "rootKnowledgePointId": "o-work",
      "stem": "「应用题：工程问题」的核心公式或关系是（　）",
      "options": [
        "效率=1÷完成天数；合作时间=1÷效率和",
        "利润率=利润÷成本；浓度=溶质÷溶液",
        "a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c",
        "份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）"
      ],
      "answerIndex": 0,
      "answer": "效率=1÷完成天数；合作时间=1÷效率和",
      "category": "formula",
      "lesson": "核心关系：效率=1÷完成天数；合作时间=1÷效率和。易错点：效率相加、时间不能直接相加。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-economy-1",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "rootKnowledgePointId": "o-economy",
      "stem": "做「应用题：利润与浓度」这类题，第一步最关键的是（　）",
      "options": [
        "先圈出基准量（成本/溶液总量）",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "先圈出基准量（成本/溶液总量）",
      "category": "method",
      "lesson": "思维方法：先圈出基准量（成本/溶液总量）。【设元法/抓不变量】利润=售价−成本，利润率以成本为基准；浓度问题中溶质质量不变，加水只变总量。列表写清成本、售价、溶质、溶液四量，基准量先圈出来。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-economy-2",
      "kpId": "o-economy",
      "knowledgePointId": "o-economy",
      "rootKnowledgePointId": "o-economy",
      "stem": "「应用题：利润与浓度」的核心公式或关系是（　）",
      "options": [
        "(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2",
        "利润率=利润÷成本；浓度=溶质÷溶液",
        "项数=(末项−首项)÷公差+1；和=(首项+末项)×项数÷2",
        "年龄差不变；几年后年龄=现在年龄+年数"
      ],
      "answerIndex": 1,
      "answer": "利润率=利润÷成本；浓度=溶质÷溶液",
      "category": "formula",
      "lesson": "核心关系：利润率=利润÷成本；浓度=溶质÷溶液。易错点：打折以原价为基准，利润率以成本为基准，别混。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-algebra-transform-1",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "rootKnowledgePointId": "o-algebra-transform",
      "stem": "做「初中竞赛入门：代数变形」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "先找整体结构，用公式变形不硬展开",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "先找整体结构，用公式变形不硬展开",
      "category": "method",
      "lesson": "思维方法：先找整体结构，用公式变形不硬展开。【整体代入法】乘法公式正用逆用：平方差、完全平方、立方和差。已知x+1/x求x²+1/x²，先平方再减2。竞赛变形不硬展开，先找整体结构，配方法把二次式化为平方加常数。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-algebra-transform-2",
      "kpId": "o-algebra-transform",
      "knowledgePointId": "o-algebra-transform",
      "rootKnowledgePointId": "o-algebra-transform",
      "stem": "「初中竞赛入门：代数变形」的核心公式或关系是（　）",
      "options": [
        "乘除负数变号；a²+b²≥2ab",
        "1/(n(n+1))=1/n−1/(n+1)；1/(n(n+k))=(1/k)(1/n−1/(n+k))",
        "(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2",
        "两端栽：棵数=全长÷间距+1；环形：棵数=全长÷间距"
      ],
      "answerIndex": 2,
      "answer": "(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2",
      "category": "formula",
      "lesson": "核心关系：(a±b)²=a²±2ab+b²；a²−b²=(a+b)(a−b)；x²+1/x²=(x+1/x)²−2。易错点：完全平方中间项是2ab，符号随括号内符号。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-inequality-1",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "rootKnowledgePointId": "o-inequality",
      "stem": "做「初中竞赛入门：不等式」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "先画数轴，乘除负数记得变号",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 2,
      "answer": "先画数轴，乘除负数记得变号",
      "category": "method",
      "lesson": "思维方法：先画数轴，乘除负数记得变号。【数轴法】不等式两边乘除负数要变号；解集画在数轴上看清开闭。竞赛入门常用放缩：分母变大分数变小，逐项放缩求和的范围；非负数平方和为零则各项为零。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-inequality-2",
      "kpId": "o-inequality",
      "knowledgePointId": "o-inequality",
      "rootKnowledgePointId": "o-inequality",
      "stem": "「初中竞赛入门：不等式」的核心公式或关系是（　）",
      "options": [
        "全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等",
        "大数=(和+差)÷2；小数=(和−差)÷2",
        "相遇时间=总路程÷(甲速+乙速)",
        "乘除负数变号；a²+b²≥2ab"
      ],
      "answerIndex": 3,
      "answer": "乘除负数变号；a²+b²≥2ab",
      "category": "formula",
      "lesson": "核心关系：乘除负数变号；a²+b²≥2ab。易错点：不等号方向最易错；等号成立条件要检查。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-geo-proof-1",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "rootKnowledgePointId": "o-geo-proof",
      "stem": "做「初中竞赛入门：几何证明」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试",
        "从结论倒推所需条件，标记相等边角"
      ],
      "answerIndex": 3,
      "answer": "从结论倒推所需条件，标记相等边角",
      "category": "method",
      "lesson": "思维方法：从结论倒推所需条件，标记相等边角。【分析法】证明先从结论倒推需要什么条件，再从已知正推，两头碰上。全等判定SSS/SAS/ASA/AAS/HL，平行线用内错角同位角。画图标记相等边角，辅助线常作中线、垂线、延长线。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-geo-proof-2",
      "kpId": "o-geo-proof",
      "knowledgePointId": "o-geo-proof",
      "rootKnowledgePointId": "o-geo-proof",
      "stem": "「初中竞赛入门：几何证明」的核心公式或关系是（　）",
      "options": [
        "全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等",
        "奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余",
        "小数=和÷(倍数+1)；小数=差÷(倍数−1)",
        "追及时间=距离差÷(快速度−慢速度)；过桥路程=桥长+车长"
      ],
      "answerIndex": 0,
      "answer": "全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等",
      "category": "formula",
      "lesson": "核心关系：全等判定：SSS、SAS、ASA、AAS、HL；平行⇒内错角相等。易错点：SSA不能判定全等；对应边角要对准。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-nt-junior-1",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "rootKnowledgePointId": "o-nt-junior",
      "stem": "做「初中竞赛入门：数论初步」这类题，第一步最关键的是（　）",
      "options": [
        "先按奇偶或余数分类讨论",
        "先套一个眼熟的公式再说",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 0,
      "answer": "先按奇偶或余数分类讨论",
      "category": "method",
      "lesson": "思维方法：先按奇偶或余数分类讨论。【同余与奇偶分析】整除证明把数写成倍数加余数形式；奇偶性看加减乘的奇偶规则。末位数字按周期循环。证明“不能”常用反证：假设成立推出奇偶或余数矛盾。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-nt-junior-2",
      "kpId": "o-nt-junior",
      "knowledgePointId": "o-nt-junior",
      "rootKnowledgePointId": "o-nt-junior",
      "stem": "「初中竞赛入门：数论初步」的核心公式或关系是（　）",
      "options": [
        "ax+by=c：先定界，再枚举，先枚举系数大的变量",
        "奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余",
        "兔数=(实际脚数−2×总头数)÷2；鸡数=总头数−兔数",
        "船速=(顺速+逆速)÷2；水速=(顺速−逆速)÷2"
      ],
      "answerIndex": 1,
      "answer": "奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余",
      "category": "formula",
      "lesson": "核心关系：奇±奇=偶，奇×奇=奇；a≡b (mod m) 表示同余。易错点：同余相乘可以，相除一般不可以。",
      "drillOnWrong": false
    },
    {
      "id": "pr-o-diophantine-1",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "rootKnowledgePointId": "o-diophantine",
      "stem": "做「初中竞赛入门：不定方程整数解」这类题，第一步最关键的是（　）",
      "options": [
        "先套一个眼熟的公式再说",
        "先用不等式定范围，再逐个枚举",
        "从最后一个条件往前硬算",
        "把题目中的数全部加起来试试"
      ],
      "answerIndex": 1,
      "answer": "先用不等式定范围，再逐个枚举",
      "category": "method",
      "lesson": "思维方法：先用不等式定范围，再逐个枚举。【枚举加范围限定】二元一次不定方程先用整除或奇偶缩小可能，再用不等式限定范围，最后逐个枚举验证。正整数解问题先估界：系数大的变量取值范围小，先枚举它。",
      "drillOnWrong": true
    },
    {
      "id": "pr-o-diophantine-2",
      "kpId": "o-diophantine",
      "knowledgePointId": "o-diophantine",
      "rootKnowledgePointId": "o-diophantine",
      "stem": "「初中竞赛入门：不定方程整数解」的核心公式或关系是（　）",
      "options": [
        "a+(b+c)=(a+b)+c；25×4=100，125×8=1000；a×(b±c)=a×b±a×c",
        "份数=(盈+亏)÷两次每份差（双盈/双亏用盈差或亏差）",
        "ax+by=c：先定界，再枚举，先枚举系数大的变量",
        "同底等高三角形面积相等；三角形面积=底×高÷2"
      ],
      "answerIndex": 2,
      "answer": "ax+by=c：先定界，再枚举，先枚举系数大的变量",
      "category": "formula",
      "lesson": "核心关系：ax+by=c：先定界，再枚举，先枚举系数大的变量。易错点：枚举要查完整个范围，漏一个解就不完整。",
      "drillOnWrong": false
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-draw",
      "title": "画图法",
      "formula": "线段图：和、差、倍数一图看清",
      "definition": "把数量关系画成线段、图形或数轴，用长度表示大小。",
      "why": "抽象关系变成可见的长度比较，和差倍、行程位置、间隔问题都能直接读图。",
      "example": "和50差10：画两段，差是多出的一截，去掉差剩两倍小数。",
      "misconception": "画图不是装饰：比例可以不准，但谁长谁短、差在哪必须标对。",
      "relatedKpIds": [
        "o-sum-diff",
        "o-meet",
        "o-planting"
      ],
      "secs": [
        [
          "定义",
          "把数量关系画成线段、图形或数轴，用长度表示大小。"
        ],
        [
          "为什么成立",
          "抽象关系变成可见的长度比较，和差倍、行程位置、间隔问题都能直接读图。"
        ],
        [
          "例子",
          "和50差10：画两段，差是多出的一截，去掉差剩两倍小数。"
        ],
        [
          "常见误解",
          "画图不是装饰：比例可以不准，但谁长谁短、差在哪必须标对。"
        ]
      ]
    },
    {
      "id": "dd-reverse",
      "title": "倒推法",
      "formula": "从结果出发，逆运算还原",
      "definition": "已知最后结果，倒着一步步撤销每一步操作。",
      "why": "每步操作可逆时，倒推比设未知数更直接。",
      "example": "某数加5乘2得26：26÷2−5=8。",
      "misconception": "乘除、加减逆序撤销，顺序不能颠倒。",
      "relatedKpIds": [
        "o-age",
        "o-work"
      ],
      "secs": [
        [
          "定义",
          "已知最后结果，倒着一步步撤销每一步操作。"
        ],
        [
          "为什么成立",
          "每步操作可逆时，倒推比设未知数更直接。"
        ],
        [
          "例子",
          "某数加5乘2得26：26÷2−5=8。"
        ],
        [
          "常见误解",
          "乘除、加减逆序撤销，顺序不能颠倒。"
        ]
      ]
    },
    {
      "id": "dd-enum",
      "title": "枚举法",
      "formula": "按顺序列全，不重不漏",
      "definition": "把所有可能按固定顺序逐个列出。",
      "why": "范围不大时枚举最可靠，关键是定顺序、先固定一位。",
      "example": "1、2、3组三位数：先固定百位逐个列，共6个。",
      "misconception": "乱列必漏；先定分类标准再列。",
      "relatedKpIds": [
        "o-count-enum",
        "o-diophantine"
      ],
      "secs": [
        [
          "定义",
          "把所有可能按固定顺序逐个列出。"
        ],
        [
          "为什么成立",
          "范围不大时枚举最可靠，关键是定顺序、先固定一位。"
        ],
        [
          "例子",
          "1、2、3组三位数：先固定百位逐个列，共6个。"
        ],
        [
          "常见误解",
          "乱列必漏；先定分类标准再列。"
        ]
      ]
    },
    {
      "id": "dd-assume",
      "title": "假设法",
      "formula": "先假设全同，再按差调整",
      "definition": "先假设全部是同一种情况，算出与实际的差，再逐个替换调整。",
      "why": "基准定下来后，差只来自替换，每换一个差变固定量。",
      "example": "鸡兔同笼假设全是鸡，脚差÷2得兔数。",
      "misconception": "每换一个的变化量要算对，如鸡换兔脚多2不是4。",
      "relatedKpIds": [
        "o-chicken-rabbit",
        "o-logic"
      ],
      "secs": [
        [
          "定义",
          "先假设全部是同一种情况，算出与实际的差，再逐个替换调整。"
        ],
        [
          "为什么成立",
          "基准定下来后，差只来自替换，每换一个差变固定量。"
        ],
        [
          "例子",
          "鸡兔同笼假设全是鸡，脚差÷2得兔数。"
        ],
        [
          "常见误解",
          "每换一个的变化量要算对，如鸡换兔脚多2不是4。"
        ]
      ]
    },
    {
      "id": "dd-table",
      "title": "列表法",
      "formula": "条件逐格记录，排除缩小",
      "definition": "把对象与属性做成表格，逐条线索打勾打叉。",
      "why": "线索多时列表能防漏，排除过程一目了然。",
      "example": "三位老师教三科，逐格排除定下每人科目。",
      "misconception": "每条线索都要用上，漏一条结论可能不唯一。",
      "relatedKpIds": [
        "o-logic",
        "o-surplus"
      ],
      "secs": [
        [
          "定义",
          "把对象与属性做成表格，逐条线索打勾打叉。"
        ],
        [
          "为什么成立",
          "线索多时列表能防漏，排除过程一目了然。"
        ],
        [
          "例子",
          "三位老师教三科，逐格排除定下每人科目。"
        ],
        [
          "常见误解",
          "每条线索都要用上，漏一条结论可能不唯一。"
        ]
      ]
    },
    {
      "id": "dd-transform",
      "title": "转化与割补",
      "formula": "面积/数量不变，形式改变",
      "definition": "把图形剪拼、把问题换成等价的熟悉问题。",
      "why": "同底等高面积相等、平移不改变长度，转化后未知量消失。",
      "example": "阴影面积用总面积减空白，或等积代换。",
      "misconception": "转化必须保持所求量不变，只变样子。",
      "relatedKpIds": [
        "o-area-transform",
        "o-area-shaded",
        "o-perimeter"
      ],
      "secs": [
        [
          "定义",
          "把图形剪拼、把问题换成等价的熟悉问题。"
        ],
        [
          "为什么成立",
          "同底等高面积相等、平移不改变长度，转化后未知量消失。"
        ],
        [
          "例子",
          "阴影面积用总面积减空白，或等积代换。"
        ],
        [
          "常见误解",
          "转化必须保持所求量不变，只变样子。"
        ]
      ]
    },
    {
      "id": "dd-whole",
      "title": "整体代入",
      "formula": "把一串式子看作一个整体",
      "definition": "不求单个未知数，直接把已知组合代入目标式。",
      "why": "竞赛变形常只需整体值，硬求根反而繁琐。",
      "example": "x+1/x=3，平方得x²+1/x²=7。",
      "misconception": "平方时中间项2不能漏。",
      "relatedKpIds": [
        "o-algebra-transform"
      ],
      "secs": [
        [
          "定义",
          "不求单个未知数，直接把已知组合代入目标式。"
        ],
        [
          "为什么成立",
          "竞赛变形常只需整体值，硬求根反而繁琐。"
        ],
        [
          "例子",
          "x+1/x=3，平方得x²+1/x²=7。"
        ],
        [
          "常见误解",
          "平方时中间项2不能漏。"
        ]
      ]
    },
    {
      "id": "dd-classify",
      "title": "分类讨论",
      "formula": "按标准分情况，逐类求解",
      "definition": "把问题按奇偶、符号、位置等标准分成几类分别讨论。",
      "why": "标准选得好，每类内部规律一致，合起来不重不漏。",
      "example": "证明连续整数乘积为偶数：分奇偶两类。",
      "misconception": "分类标准要互斥且穷尽。",
      "relatedKpIds": [
        "o-nt-junior",
        "o-count-enum"
      ],
      "secs": [
        [
          "定义",
          "把问题按奇偶、符号、位置等标准分成几类分别讨论。"
        ],
        [
          "为什么成立",
          "标准选得好，每类内部规律一致，合起来不重不漏。"
        ],
        [
          "例子",
          "证明连续整数乘积为偶数：分奇偶两类。"
        ],
        [
          "常见误解",
          "分类标准要互斥且穷尽。"
        ]
      ]
    },
    {
      "id": "dd-exclude",
      "title": "排除与反证",
      "formula": "假设成立推出矛盾则假设错",
      "definition": "先假设结论不成立，推出与已知矛盾，从而结论成立。",
      "why": "直接证明难时，反证把“不能”变成矛盾。",
      "example": "真假话问题逐个假设找矛盾。",
      "misconception": "矛盾必须与已知条件冲突，不能与猜测冲突。",
      "relatedKpIds": [
        "o-logic",
        "o-nt-junior"
      ],
      "secs": [
        [
          "定义",
          "先假设结论不成立，推出与已知矛盾，从而结论成立。"
        ],
        [
          "为什么成立",
          "直接证明难时，反证把“不能”变成矛盾。"
        ],
        [
          "例子",
          "真假话问题逐个假设找矛盾。"
        ],
        [
          "常见误解",
          "矛盾必须与已知条件冲突，不能与猜测冲突。"
        ]
      ]
    },
    {
      "id": "dd-invariant",
      "title": "找不变量",
      "formula": "变化中抓住不变的量",
      "definition": "在年龄、浓度、面积变化中找出始终不变的量作突破口。",
      "why": "不变量把前后两个状态连起来，方程由此建立。",
      "example": "年龄差不变、加水盐不变。",
      "misconception": "先确认真的不变：年龄和会变，差不变。",
      "relatedKpIds": [
        "o-age",
        "o-economy"
      ],
      "secs": [
        [
          "定义",
          "在年龄、浓度、面积变化中找出始终不变的量作突破口。"
        ],
        [
          "为什么成立",
          "不变量把前后两个状态连起来，方程由此建立。"
        ],
        [
          "例子",
          "年龄差不变、加水盐不变。"
        ],
        [
          "常见误解",
          "先确认真的不变：年龄和会变，差不变。"
        ]
      ]
    },
    {
      "id": "dd-cycle",
      "title": "周期法",
      "formula": "找周期，用余数定位",
      "definition": "重复出现的规律先求周期长度，再用总数除以周期看余数。",
      "why": "余数决定落在周期第几个，与总数大小无关。",
      "example": "彩灯4色循环，第50盏看50÷4余2。",
      "misconception": "余0对应周期最后一个，不是第0个。",
      "relatedKpIds": [
        "o-remainder",
        "o-nt-junior"
      ],
      "secs": [
        [
          "定义",
          "重复出现的规律先求周期长度，再用总数除以周期看余数。"
        ],
        [
          "为什么成立",
          "余数决定落在周期第几个，与总数大小无关。"
        ],
        [
          "例子",
          "彩灯4色循环，第50盏看50÷4余2。"
        ],
        [
          "常见误解",
          "余0对应周期最后一个，不是第0个。"
        ]
      ]
    },
    {
      "id": "dd-pair",
      "title": "配对求和",
      "formula": "首尾配对，每对和相等",
      "definition": "把数列首尾两两配对，或计数时每对只算一次再去重。",
      "why": "等差数列首尾和相等；握手问题每对被数两次除以2。",
      "example": "1+…+50=(1+50)×50÷2。",
      "misconception": "项数为奇数时中间项单独处理。",
      "relatedKpIds": [
        "o-calc-series",
        "o-count-pair"
      ],
      "secs": [
        [
          "定义",
          "把数列首尾两两配对，或计数时每对只算一次再去重。"
        ],
        [
          "为什么成立",
          "等差数列首尾和相等；握手问题每对被数两次除以2。"
        ],
        [
          "例子",
          "1+…+50=(1+50)×50÷2。"
        ],
        [
          "常见误解",
          "项数为奇数时中间项单独处理。"
        ]
      ]
    },
    {
      "id": "dd-setvar",
      "title": "设元法",
      "formula": "设未知数，列等量关系",
      "definition": "把未知量设为x，用等量关系列方程求解。",
      "why": "关系复杂时方程比算术法更系统，设小量为x更简便。",
      "example": "流水行船设船速v，往返路程相等列方程。",
      "misconception": "等量关系要找准，设元后单位要统一。",
      "relatedKpIds": [
        "o-boat",
        "o-diophantine"
      ],
      "secs": [
        [
          "定义",
          "把未知量设为x，用等量关系列方程求解。"
        ],
        [
          "为什么成立",
          "关系复杂时方程比算术法更系统，设小量为x更简便。"
        ],
        [
          "例子",
          "流水行船设船速v，往返路程相等列方程。"
        ],
        [
          "常见误解",
          "等量关系要找准，设元后单位要统一。"
        ]
      ]
    },
    {
      "id": "dd-extreme",
      "title": "极端原理与鸽巢",
      "formula": "想最坏情况，再加一保证",
      "definition": "保证性问题先构造最不利情形，再多一个就必然满足。",
      "why": "最坏情况定下界，加一即保证，结论最紧。",
      "example": "两种颜色袜子摸3只必同色。",
      "misconception": "抽屉要自己构造对，如按余数、颜色分组。",
      "relatedKpIds": [
        "o-pigeonhole"
      ],
      "secs": [
        [
          "定义",
          "保证性问题先构造最不利情形，再多一个就必然满足。"
        ],
        [
          "为什么成立",
          "最坏情况定下界，加一即保证，结论最紧。"
        ],
        [
          "例子",
          "两种颜色袜子摸3只必同色。"
        ],
        [
          "常见误解",
          "抽屉要自己构造对，如按余数、颜色分组。"
        ]
      ]
    },
    {
      "id": "dd-recursion",
      "title": "递推法",
      "formula": "后项由前项推出",
      "definition": "找出相邻项关系，逐项推出或归纳出通项。",
      "why": "找规律、图形计数都靠递推，先算前几项再归纳。",
      "example": "火柴摆三角形每多一个多2根。",
      "misconception": "规律须解释每一项，只对上前两项不算。",
      "relatedKpIds": [
        "o-pattern",
        "o-calc-series"
      ],
      "secs": [
        [
          "定义",
          "找出相邻项关系，逐项推出或归纳出通项。"
        ],
        [
          "为什么成立",
          "找规律、图形计数都靠递推，先算前几项再归纳。"
        ],
        [
          "例子",
          "火柴摆三角形每多一个多2根。"
        ],
        [
          "常见误解",
          "规律须解释每一项，只对上前两项不算。"
        ]
      ]
    }
  ]
};
