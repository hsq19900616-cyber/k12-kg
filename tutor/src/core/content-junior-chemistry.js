// 初中化学题库（九年级上下册，人教版目录对齐）：方程式配平、实验安全、物质分类、溶液计算为重。
// 合法说明：仅对齐人教版教材目录（年级/学期/单元），知识点讲解、题目、探针、深挖节点均为自研，
// 不复制教材原文、插图与课后题。结构：{subject, stage, knowledgePoints, questions, probes, deepdiveNodes}。
// choice 题 answer 为选项原文；fill/solve 题 options 为空数组、answer 为参考答案。
// deepdiveNodes 正文 [[节点id|显示文字]] 为可点击深挖引用。

export const JUNIOR_CHEMISTRY = {
  "subject": "化学",
  "stage": "初中",
  "knowledgePoints": [
    {
      "id": "jc-change",
      "name": "物质的变化和性质、物质分类入门",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第一单元 走进化学世界",
      "prerequisites": [],
      "summary": "有新物质生成的是化学变化，没有的是物理变化；物质分混合物与纯净物，纯净物分单质与化合物。",
      "formula": "化学变化：有新物质生成；物理变化：无新物质生成",
      "examFreq": 5
    },
    {
      "id": "jc-lab-safety",
      "name": "实验安全与基本操作",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第一单元 走进化学世界",
      "prerequisites": [
        "jc-change"
      ],
      "summary": "闻气味用扇闻法；酒精灯用灯帽盖灭、不能对点；加热试管液体不超过容积三分之一；稀释浓硫酸把酸倒入水。",
      "formula": "量筒读数视线与凹液面最低处相平；天平左物右码",
      "examFreq": 5
    },
    {
      "id": "jc-air-oxygen",
      "name": "空气的成分与氧气的性质",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第二单元 我们周围的空气",
      "prerequisites": [],
      "summary": "空气中氧气约占体积 21%、氮气 78%；氧气能支持燃烧、供给呼吸，化学性质比较活泼。",
      "formula": "空气成分（体积）：氮气约 78%，氧气约 21%",
      "examFreq": 4
    },
    {
      "id": "jc-oxygen-prep",
      "name": "氧气的实验室制取",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第二单元 我们周围的空气",
      "prerequisites": [
        "jc-lab-safety",
        "jc-air-oxygen"
      ],
      "summary": "加热高锰酸钾或过氧化氢加二氧化锰催化制氧气；排水法或向上排空气法收集，带火星木条验满。",
      "formula": "2H₂O₂ —MnO₂→ 2H₂O + O₂↑",
      "examFreq": 5
    },
    {
      "id": "jc-molecule-atom",
      "name": "分子和原子",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第三单元 物质构成的奥秘",
      "prerequisites": [],
      "summary": "分子原子都在不断运动、之间有间隔；分子是保持化学性质的最小粒子，化学变化中分子可分、原子不可分。",
      "formula": "化学变化中：分子可分，原子不可分",
      "examFreq": 4
    },
    {
      "id": "jc-element",
      "name": "元素与元素周期表",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第三单元 物质构成的奥秘",
      "prerequisites": [
        "jc-molecule-atom"
      ],
      "summary": "元素是质子数相同的一类原子的总称；地壳中含量最多的是氧，其次硅、铝、铁；周期表按质子数递增排列。",
      "formula": "元素种类由质子数决定；地壳含量：O > Si > Al > Fe",
      "examFreq": 4
    },
    {
      "id": "jc-ion-valence",
      "name": "原子结构、离子与化合价",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第三单元 物质构成的奥秘",
      "prerequisites": [
        "jc-element"
      ],
      "summary": "原子中质子数=核电荷数=电子数；得失电子形成离子；化合物中各元素化合价代数和为零。",
      "formula": "质子数 = 核电荷数 = 电子数；化合价代数和 = 0",
      "examFreq": 5
    },
    {
      "id": "jc-formula",
      "name": "化学式与相对分子质量",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第三单元 物质构成的奥秘",
      "prerequisites": [
        "jc-ion-valence"
      ],
      "summary": "化学式表示物质组成；相对分子质量等于各原子相对原子质量之和；据此可算元素质量比和质量分数。",
      "formula": "Mr = 各原子相对原子质量之和；元素质量分数 = 该元素质量 / Mr",
      "examFreq": 5
    },
    {
      "id": "jc-water",
      "name": "水的组成、净化与硬水软水",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第四单元 自然界的水",
      "prerequisites": [
        "jc-formula"
      ],
      "summary": "电解水生成氢气氧气体积比 2∶1，说明水由氢氧元素组成；净水经沉淀、过滤、吸附、消毒，蒸馏净化程度最高。",
      "formula": "电解水：2H₂O —通电→ 2H₂↑ + O₂↑（体积比 2∶1）",
      "examFreq": 5
    },
    {
      "id": "jc-conservation",
      "name": "质量守恒定律",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第五单元 化学方程式",
      "prerequisites": [
        "jc-molecule-atom"
      ],
      "summary": "参加反应的各物质质量总和等于生成的各物质质量总和；原因是原子种类、数目、质量都不变。",
      "formula": "反应前后：原子种类、数目、质量不变",
      "examFreq": 5
    },
    {
      "id": "jc-equation-balance",
      "name": "化学方程式的书写与配平",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第五单元 化学方程式",
      "prerequisites": [
        "jc-conservation",
        "jc-formula"
      ],
      "summary": "写方程式要以客观事实为基础、遵守质量守恒：配平使每种原子个数相等，并注明条件和气体沉淀符号。",
      "formula": "配平原则：每种原子反应前后个数相等",
      "examFreq": 5
    },
    {
      "id": "jc-equation-calc",
      "name": "根据化学方程式的计算",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第五单元 化学方程式",
      "prerequisites": [
        "jc-equation-balance"
      ],
      "summary": "按方程式中物质的质量比列比例式计算；代入的必须是纯净物的质量，不纯要先换算。",
      "formula": "质量比 = 相对分子质量 × 化学计量数之比",
      "examFreq": 5
    },
    {
      "id": "jc-carbon",
      "name": "碳单质与碳的氧化物",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第六单元 碳和碳的氧化物",
      "prerequisites": [],
      "summary": "金刚石、石墨、C₆₀ 都是碳单质，性质差异源于结构不同；一氧化碳有毒且有还原性，二氧化碳能灭火、是光合作用原料。",
      "formula": "CO 有毒、有还原性；CO₂ 能使澄清石灰水变浑浊",
      "examFreq": 4
    },
    {
      "id": "jc-co2-prep",
      "name": "二氧化碳的制取与性质",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第六单元 碳和碳的氧化物",
      "prerequisites": [
        "jc-lab-safety",
        "jc-carbon"
      ],
      "summary": "大理石与稀盐酸制二氧化碳，向上排空气法收集；燃着木条放瓶口验满，澄清石灰水检验。",
      "formula": "CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑",
      "examFreq": 5
    },
    {
      "id": "jc-combustion",
      "name": "燃烧与灭火",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第七单元 燃料及其利用",
      "prerequisites": [
        "jc-air-oxygen"
      ],
      "summary": "燃烧需可燃物、氧气、温度达到着火点三条件同时具备；灭火就是破坏任一条件。",
      "formula": "燃烧三条件：可燃物 + 氧气 + 达到着火点",
      "examFreq": 4
    },
    {
      "id": "jc-fuel-energy",
      "name": "化石燃料与能源利用",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第七单元 燃料及其利用",
      "prerequisites": [
        "jc-combustion"
      ],
      "summary": "煤、石油、天然气是化石燃料，不可再生；天然气主要成分甲烷，燃烧生成二氧化碳和水；开发新能源减少污染。",
      "formula": "CH₄ + 2O₂ —点燃→ CO₂ + 2H₂O",
      "examFreq": 3
    },
    {
      "id": "jc-metal",
      "name": "金属材料与金属活动性顺序",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第八单元 金属和金属材料",
      "prerequisites": [],
      "summary": "金属活动性：K Ca Na Mg Al Zn Fe Sn Pb（H）Cu Hg Ag Pt Au；排在氢前的能置换酸中的氢，前面的能置换出后面的金属。",
      "formula": "活动性顺序：K Ca Na Mg Al Zn Fe Sn Pb (H) Cu Hg Ag Pt Au",
      "examFreq": 5
    },
    {
      "id": "jc-metal-reaction",
      "name": "金属的化学性质与冶炼",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第八单元 金属和金属材料",
      "prerequisites": [
        "jc-metal"
      ],
      "summary": "铁与硫酸铜溶液反应生成铜；工业炼铁用一氧化碳还原氧化铁；铁生锈是与氧气和水共同作用。",
      "formula": "Fe + CuSO₄ = FeSO₄ + Cu；Fe₂O₃ + 3CO —高温→ 2Fe + 3CO₂",
      "examFreq": 5
    },
    {
      "id": "jc-solution",
      "name": "溶液的形成",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第九单元 溶液",
      "prerequisites": [],
      "summary": "溶液是均一、稳定的混合物；溶质可以是固体、液体或气体；溶解时有的吸热有的放热。",
      "formula": "溶液特征：均一、稳定、混合物",
      "examFreq": 4
    },
    {
      "id": "jc-solubility",
      "name": "溶解度与结晶",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第九单元 溶液",
      "prerequisites": [
        "jc-solution"
      ],
      "summary": "溶解度是某温度下 100 g 溶剂中最多溶解的溶质克数；大多数固体溶解度随温度升高增大，结晶分降温结晶和蒸发结晶。",
      "formula": "溶解度三要素：一定温度、100 g 溶剂、饱和状态",
      "examFreq": 5
    },
    {
      "id": "jc-concentration",
      "name": "溶质质量分数及溶液计算",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第九单元 溶液",
      "prerequisites": [
        "jc-solubility"
      ],
      "summary": "溶质质量分数=溶质质量/溶液质量；稀释前后溶质质量不变；配制溶液步骤：计算、称量、溶解。",
      "formula": "溶质质量分数 = 溶质质量 / 溶液质量 × 100%",
      "examFreq": 5
    },
    {
      "id": "jc-acid-base",
      "name": "酸和碱的性质",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第十单元 酸和碱",
      "prerequisites": [
        "jc-change"
      ],
      "summary": "酸能使紫色石蕊变红、与活泼金属、金属氧化物、碱、碳酸盐反应；碱能使石蕊变蓝、酚酞变红；浓硫酸有腐蚀性和吸水性。",
      "formula": "酸：石蕊变红；碱：石蕊变蓝、酚酞变红",
      "examFreq": 5
    },
    {
      "id": "jc-ph-neutralization",
      "name": "pH 与酸碱中和反应",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第十单元 酸和碱",
      "prerequisites": [
        "jc-acid-base"
      ],
      "summary": "pH<7 酸性、=7 中性、>7 碱性，pH 越小酸性越强；酸碱中和生成盐和水，可用于改良酸性土壤。",
      "formula": "pH<7 酸性；pH=7 中性；pH>7 碱性",
      "examFreq": 5
    },
    {
      "id": "jc-salt",
      "name": "盐、化肥与化学物质分类",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第十一单元 盐 化肥",
      "prerequisites": [
        "jc-ph-neutralization"
      ],
      "summary": "盐由金属离子和酸根离子构成；碳酸盐遇酸放二氧化碳；氮肥促叶、磷肥促果、钾肥抗倒伏，铵态氮肥不能与碱性物质混用。",
      "formula": "碳酸盐 + 酸 → CO₂↑；铵盐 + 碱 → NH₃↑",
      "examFreq": 5
    }
  ],
  "questions": [
    {
      "id": "jc-change-q1",
      "kpId": "jc-change",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列变化中，属于化学变化的是（　）",
      "options": [
        "冰雪融化",
        "铁钉生锈",
        "酒精挥发",
        "玻璃破碎"
      ],
      "answer": "铁钉生锈",
      "explanation": "生锈生成新物质铁锈，是化学变化；其余无新物质。",
      "rootCauseHint": "看有没有新物质生成。"
    },
    {
      "id": "jc-change-q2",
      "kpId": "jc-change",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列物质中，属于纯净物的是（　）",
      "options": [
        "空气",
        "海水",
        "蒸馏水",
        "石灰水"
      ],
      "answer": "蒸馏水",
      "explanation": "蒸馏水只含水一种物质；其余都是混合物。",
      "rootCauseHint": "纯净物只有一种物质。"
    },
    {
      "id": "jc-change-q3",
      "kpId": "jc-change",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列物质中，属于氧化物的是（　）",
      "options": [
        "氧气 O₂",
        "水 H₂O",
        "高锰酸钾 KMnO₄",
        "氯化钠 NaCl"
      ],
      "answer": "水 H₂O",
      "explanation": "氧化物是含氧元素且只有两种元素的化合物，水符合。",
      "rootCauseHint": "氧化物：两种元素、一种是氧。"
    },
    {
      "id": "jc-change-q4",
      "kpId": "jc-change",
      "type": "fill",
      "difficulty": 2,
      "stem": "由同种元素组成的纯净物叫____；由不同种元素组成的纯净物叫____。",
      "options": [],
      "answer": "单质；化合物",
      "explanation": "如氧气是单质，水是化合物。",
      "rootCauseHint": "单质一种元素，化合物多种。"
    },
    {
      "id": "jc-change-q5",
      "kpId": "jc-change",
      "type": "solve",
      "difficulty": 3,
      "stem": "把下列物质分类（混合物/单质/化合物）：空气、氧气、二氧化碳、食盐水，并说明理由。",
      "options": [],
      "answer": "空气、食盐水是混合物；氧气是单质；二氧化碳是化合物",
      "explanation": "空气和食盐水含多种物质是混合物；氧气一种元素组成的纯净物是单质；二氧化碳两种元素组成的纯净物是化合物。",
      "rootCauseHint": "先分混合/纯净，再看元素种数。"
    },
    {
      "id": "jc-lab-safety-q1",
      "kpId": "jc-lab-safety",
      "type": "choice",
      "difficulty": 1,
      "stem": "闻气体气味的正确方法是（　）",
      "options": [
        "凑到瓶口深吸",
        "用手扇闻",
        "直接用鼻子闻",
        "倒出来闻"
      ],
      "answer": "用手扇闻",
      "explanation": "扇闻法：手在瓶口轻轻扇动，使少量气体飘入鼻孔。",
      "rootCauseHint": "扇闻，不要凑近闻。"
    },
    {
      "id": "jc-lab-safety-q2",
      "kpId": "jc-lab-safety",
      "type": "choice",
      "difficulty": 2,
      "stem": "熄灭酒精灯的正确方法是（　）",
      "options": [
        "用嘴吹灭",
        "用灯帽盖灭",
        "用水浇灭",
        "用手扇灭"
      ],
      "answer": "用灯帽盖灭",
      "explanation": "用灯帽盖灭，吹灭可能引燃灯内酒精蒸气。",
      "rootCauseHint": "灯帽盖灭，不能吹。"
    },
    {
      "id": "jc-lab-safety-q3",
      "kpId": "jc-lab-safety",
      "type": "choice",
      "difficulty": 2,
      "stem": "稀释浓硫酸的正确操作是（　）",
      "options": [
        "把水倒入浓硫酸",
        "把浓硫酸沿器壁慢慢倒入水并搅拌",
        "两者同时倒",
        "在量筒中稀释"
      ],
      "answer": "把浓硫酸沿器壁慢慢倒入水并搅拌",
      "explanation": "酸入水、沿壁、搅拌；水入酸会沸腾飞溅。",
      "rootCauseHint": "酸入水，不能反。"
    },
    {
      "id": "jc-lab-safety-q4",
      "kpId": "jc-lab-safety",
      "type": "fill",
      "difficulty": 2,
      "stem": "给试管里的液体加热，液体体积不超过试管容积的____，试管口不能对着____。",
      "options": [],
      "answer": "三分之一；人（自己或他人）",
      "explanation": "防液体沸腾喷出伤人。",
      "rootCauseHint": "三分之一、口不对人。"
    },
    {
      "id": "jc-lab-safety-q5",
      "kpId": "jc-lab-safety",
      "type": "solve",
      "difficulty": 3,
      "stem": "小明用托盘天平称 10 g 食盐：他把食盐放右盘、砝码放左盘。做法对吗？称量时药品能不能直接放在托盘上？",
      "options": [],
      "answer": "不对，应左物右码；不能直接放，要垫称量纸",
      "explanation": "天平左物右码；食盐有腐蚀吸潮，要垫纸称量。",
      "rootCauseHint": "左物右码、垫纸。"
    },
    {
      "id": "jc-air-oxygen-q1",
      "kpId": "jc-air-oxygen",
      "type": "choice",
      "difficulty": 1,
      "stem": "空气中体积分数约 21% 的气体是（　）",
      "options": [
        "氮气",
        "氧气",
        "二氧化碳",
        "稀有气体"
      ],
      "answer": "氧气",
      "explanation": "氧气约 21%，氮气约 78%。",
      "rootCauseHint": "氧气 21%，氮气 78%。"
    },
    {
      "id": "jc-air-oxygen-q2",
      "kpId": "jc-air-oxygen",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列关于氧气的说法错误的是（　）",
      "options": [
        "能支持燃烧",
        "能供给呼吸",
        "本身能燃烧",
        "化学性质比较活泼"
      ],
      "answer": "本身能燃烧",
      "explanation": "氧气助燃但本身不燃烧。",
      "rootCauseHint": "氧气助燃不自燃。"
    },
    {
      "id": "jc-air-oxygen-q3",
      "kpId": "jc-air-oxygen",
      "type": "choice",
      "difficulty": 2,
      "stem": "测定空气中氧气含量时，红磷燃烧后冷却打开弹簧夹，水进入集气瓶约占容积的（　）",
      "options": [
        "一半",
        "五分之一",
        "四分之三",
        "全部"
      ],
      "answer": "五分之一",
      "explanation": "氧气约占空气体积五分之一，被消耗后水补入约五分之一。",
      "rootCauseHint": "水进五分之一。"
    },
    {
      "id": "jc-air-oxygen-q4",
      "kpId": "jc-air-oxygen",
      "type": "fill",
      "difficulty": 2,
      "stem": "空气污染物主要包括有害气体和____；二氧化碳____（填“属于/不属于”）空气污染物。",
      "options": [],
      "answer": "烟尘（粉尘）；不属于",
      "explanation": "二氧化碳是空气成分，不是污染物；污染物如 SO₂、CO、氮氧化物和烟尘。",
      "rootCauseHint": "CO₂ 不是污染物。"
    },
    {
      "id": "jc-air-oxygen-q5",
      "kpId": "jc-air-oxygen",
      "type": "solve",
      "difficulty": 3,
      "stem": "一间教室空气体积约 200 m³，其中氧气体积约多少？氮气体积约多少？",
      "options": [],
      "answer": "氧气约 42 m³；氮气约 156 m³",
      "explanation": "氧气 200×21%=42 m³；氮气 200×78%=156 m³。",
      "rootCauseHint": "体积分数乘总体积。"
    },
    {
      "id": "jc-oxygen-prep-q1",
      "kpId": "jc-oxygen-prep",
      "type": "choice",
      "difficulty": 1,
      "stem": "实验室用过氧化氢制氧气时，二氧化锰的作用是（　）",
      "options": [
        "反应物",
        "催化剂",
        "生成物",
        "干燥剂"
      ],
      "answer": "催化剂",
      "explanation": "二氧化锰是催化剂，加快分解、本身质量和化学性质不变。",
      "rootCauseHint": "催化剂只改速率。"
    },
    {
      "id": "jc-oxygen-prep-q2",
      "kpId": "jc-oxygen-prep",
      "type": "choice",
      "difficulty": 2,
      "stem": "检验一瓶气体是氧气的方法是（　）",
      "options": [
        "闻气味",
        "带火星木条伸入瓶中复燃",
        "澄清石灰水变浑浊",
        "燃着木条熄灭"
      ],
      "answer": "带火星木条伸入瓶中复燃",
      "explanation": "带火星木条复燃是氧气的检验方法。",
      "rootCauseHint": "氧气使带火星木条复燃。"
    },
    {
      "id": "jc-oxygen-prep-q3",
      "kpId": "jc-oxygen-prep",
      "type": "choice",
      "difficulty": 2,
      "stem": "用排水法收集氧气的原因是氧气（　）",
      "options": [
        "密度比空气大",
        "不易溶于水",
        "易溶于水",
        "能与水反应"
      ],
      "answer": "不易溶于水",
      "explanation": "氧气不易溶于水，可用排水法收集且较纯净。",
      "rootCauseHint": "排水法看溶解性。"
    },
    {
      "id": "jc-oxygen-prep-q4",
      "kpId": "jc-oxygen-prep",
      "type": "fill",
      "difficulty": 2,
      "stem": "加热高锰酸钾制氧气时，试管口要放一团____，防止____。",
      "options": [],
      "answer": "棉花；高锰酸钾粉末进入导管",
      "explanation": "棉花挡住粉末进入导管。",
      "rootCauseHint": "试管口放棉花。"
    },
    {
      "id": "jc-oxygen-prep-q5",
      "kpId": "jc-oxygen-prep",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出用过氧化氢溶液和二氧化锰制氧气的化学方程式，并指出催化剂和收集方法（一种即可）。",
      "options": [],
      "answer": "2H₂O₂ —MnO₂→ 2H₂O + O₂↑；催化剂二氧化锰；排水法（或向上排空气法）",
      "explanation": "过氧化氢在二氧化锰催化下分解为水和氧气；氧气不易溶于水可用排水法，密度比空气大可用向上排空气法。",
      "rootCauseHint": "配平后气体加↑。"
    },
    {
      "id": "jc-molecule-atom-q1",
      "kpId": "jc-molecule-atom",
      "type": "choice",
      "difficulty": 1,
      "stem": "湿衣服在阳光下干得快，说明分子（　）",
      "options": [
        "体积变大",
        "运动速率与温度有关，温度高运动快",
        "停止运动",
        "变成原子"
      ],
      "answer": "运动速率与温度有关，温度高运动快",
      "explanation": "温度越高分子运动越剧烈，蒸发越快。",
      "rootCauseHint": "温度高分子动得快。"
    },
    {
      "id": "jc-molecule-atom-q2",
      "kpId": "jc-molecule-atom",
      "type": "choice",
      "difficulty": 2,
      "stem": "保持水的化学性质的最小粒子是（　）",
      "options": [
        "氢原子",
        "氧原子",
        "水分子",
        "氢分子"
      ],
      "answer": "水分子",
      "explanation": "分子是保持物质化学性质的最小粒子，水分子保持水的化学性质。",
      "rootCauseHint": "分子保化学性质。"
    },
    {
      "id": "jc-molecule-atom-q3",
      "kpId": "jc-molecule-atom",
      "type": "choice",
      "difficulty": 2,
      "stem": "化学变化中，一定不变的是（　）",
      "options": [
        "分子种类",
        "原子种类",
        "物质种类",
        "分子个数"
      ],
      "answer": "原子种类",
      "explanation": "化学变化中原子不可分，原子种类不变；分子种类一定变。",
      "rootCauseHint": "原子不变，分子变。"
    },
    {
      "id": "jc-molecule-atom-q4",
      "kpId": "jc-molecule-atom",
      "type": "fill",
      "difficulty": 2,
      "stem": "分子和原子都在不断____，粒子之间有____。",
      "options": [],
      "answer": "运动；间隔（间隙）",
      "explanation": "这是分子原子的基本性质，热胀冷缩就是间隔变化。",
      "rootCauseHint": "运动、间隔。"
    },
    {
      "id": "jc-molecule-atom-q5",
      "kpId": "jc-molecule-atom",
      "type": "solve",
      "difficulty": 3,
      "stem": "用分子观点解释：①水蒸发变成水蒸气；②水通电分解成氢气和氧气。两者有什么不同？",
      "options": [],
      "answer": "①水分子间隔变大，分子本身不变，是物理变化；②水分子破裂成氢氧原子再重组，是化学变化",
      "explanation": "蒸发只是分子间隔改变；电解水分子本身破裂生成新分子。",
      "rootCauseHint": "分子变不变分物理化学。"
    },
    {
      "id": "jc-element-q1",
      "kpId": "jc-element",
      "type": "choice",
      "difficulty": 1,
      "stem": "地壳中含量最多的元素是（　）",
      "options": [
        "硅",
        "氧",
        "铝",
        "铁"
      ],
      "answer": "氧",
      "explanation": "地壳含量：氧>硅>铝>铁。",
      "rootCauseHint": "地壳氧最多。"
    },
    {
      "id": "jc-element-q2",
      "kpId": "jc-element",
      "type": "choice",
      "difficulty": 2,
      "stem": "决定元素种类的是原子的（　）",
      "options": [
        "中子数",
        "电子数",
        "质子数",
        "相对原子质量"
      ],
      "answer": "质子数",
      "explanation": "质子数相同就是同种元素。",
      "rootCauseHint": "质子数定元素。"
    },
    {
      "id": "jc-element-q3",
      "kpId": "jc-element",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列元素符号书写正确的是（　）",
      "options": [
        "CL（氯）",
        "Cu（铜）",
        "FE（铁）",
        "MG（镁）"
      ],
      "answer": "Cu（铜）",
      "explanation": "元素符号一大写二小写：Cl、Cu、Fe、Mg。",
      "rootCauseHint": "一大二小。"
    },
    {
      "id": "jc-element-q4",
      "kpId": "jc-element",
      "type": "fill",
      "difficulty": 2,
      "stem": "元素周期表中，元素按____递增的顺序排列；同一横行叫一个____。",
      "options": [],
      "answer": "质子数（原子序数）；周期",
      "explanation": "周期表横行是周期，纵列是族。",
      "rootCauseHint": "横周期纵族。"
    },
    {
      "id": "jc-element-q5",
      "kpId": "jc-element",
      "type": "solve",
      "difficulty": 3,
      "stem": "水（H₂O）和过氧化氢（H₂O₂）都含氢氧元素，为什么性质不同？这说明什么？",
      "options": [],
      "answer": "分子构成不同（每个分子中氧原子个数不同），说明物质性质由分子构成决定，元素相同不等于物质相同",
      "explanation": "两种物质分子结构不同，所以化学性质不同；同种元素可组成不同物质。",
      "rootCauseHint": "元素同、分子异、性质异。"
    },
    {
      "id": "jc-ion-valence-q1",
      "kpId": "jc-ion-valence",
      "type": "choice",
      "difficulty": 1,
      "stem": "钠原子（质子数 11）失去一个电子后形成（　）",
      "options": [
        "Na⁺",
        "Na⁻",
        "Na²⁺",
        "Cl⁻"
      ],
      "answer": "Na⁺",
      "explanation": "失电子带正电，钠离子 Na⁺。",
      "rootCauseHint": "失电子带正电。"
    },
    {
      "id": "jc-ion-valence-q2",
      "kpId": "jc-ion-valence",
      "type": "choice",
      "difficulty": 2,
      "stem": "某原子质子数 12、中子数 12、电子数 12，它的核电荷数是（　）",
      "options": [
        "24",
        "12",
        "0",
        "36"
      ],
      "answer": "12",
      "explanation": "核电荷数=质子数=12。",
      "rootCauseHint": "核电荷数=质子数。"
    },
    {
      "id": "jc-ion-valence-q3",
      "kpId": "jc-ion-valence",
      "type": "choice",
      "difficulty": 3,
      "stem": "化合物 Al₂O₃ 中铝元素的化合价是（氧为 −2 价）（　）",
      "options": [
        "+2",
        "+3",
        "−3",
        "+1"
      ],
      "answer": "+3",
      "explanation": "设铝 x 价：2x+3×(−2)=0，x=+3。",
      "rootCauseHint": "化合价代数和为零。"
    },
    {
      "id": "jc-ion-valence-q4",
      "kpId": "jc-ion-valence",
      "type": "fill",
      "difficulty": 2,
      "stem": "氯化镁的化学式是____；氧化铁（铁 +3 价）的化学式是____。",
      "options": [],
      "answer": "MgCl₂；Fe₂O₃",
      "explanation": "Mg +2、Cl −1 交叉得 MgCl₂；Fe +3、O −2 得 Fe₂O₃。",
      "rootCauseHint": "正价在前交叉约简。"
    },
    {
      "id": "jc-ion-valence-q5",
      "kpId": "jc-ion-valence",
      "type": "solve",
      "difficulty": 3,
      "stem": "已知钙 +2 价、氧 −2 价、碳 +4 价，写出碳酸钙的化学式并说明碳酸根的化合价。",
      "options": [],
      "answer": "CaCO₃；碳酸根 CO₃²⁻ 为 −2 价",
      "explanation": "碳酸根整体 −2 价，与 Ca²⁺ 结合成 CaCO₃；验算 +2+4+3×(−2)=0。",
      "rootCauseHint": "原子团整体看价。"
    },
    {
      "id": "jc-formula-q1",
      "kpId": "jc-formula",
      "type": "choice",
      "difficulty": 1,
      "stem": "二氧化碳 CO₂ 的相对分子质量是（C=12，O=16）（　）",
      "options": [
        "28",
        "44",
        "32",
        "12"
      ],
      "answer": "44",
      "explanation": "Mr=12+16×2=44。",
      "rootCauseHint": "Mr 各原子相加。"
    },
    {
      "id": "jc-formula-q2",
      "kpId": "jc-formula",
      "type": "choice",
      "difficulty": 2,
      "stem": "水中氢、氧元素的质量比是（H=1，O=16）（　）",
      "options": [
        "2∶1",
        "1∶8",
        "1∶16",
        "8∶1"
      ],
      "answer": "1∶8",
      "explanation": "氢质量 1×2=2，氧 16，比 2∶16=1∶8。",
      "rootCauseHint": "质量比要乘原子个数。"
    },
    {
      "id": "jc-formula-q3",
      "kpId": "jc-formula",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列物质中，氮元素质量分数最高的是（　）",
      "options": [
        "NH₄NO₃",
        "NH₄Cl",
        "CO(NH₂)₂（尿素）",
        "KNO₃"
      ],
      "answer": "CO(NH₂)₂（尿素）",
      "explanation": "尿素 Mr=60，含氮 28，分数约 46.7%，最高；硝酸铵 35%、氯化铵约 26%、硝酸钾约 13.9%。",
      "rootCauseHint": "先算 Mr 再比。"
    },
    {
      "id": "jc-formula-q4",
      "kpId": "jc-formula",
      "type": "fill",
      "difficulty": 2,
      "stem": "化学式 H₂SO₄ 表示硫酸由____种元素组成，一个硫酸分子含____个原子。",
      "options": [],
      "answer": "3；7",
      "explanation": "H、S、O 三种元素；原子数 2+1+4=7。",
      "rootCauseHint": "数元素种数和原子个数。"
    },
    {
      "id": "jc-formula-q5",
      "kpId": "jc-formula",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算碳酸钙 CaCO₃ 的相对分子质量和钙元素的质量分数（Ca=40，C=12，O=16）。",
      "options": [],
      "answer": "Mr=40+12+48=100；钙质量分数=40/100=40%",
      "explanation": "Mr=40+12+16×3=100；钙占 40÷100=40%。",
      "rootCauseHint": "Mr=100 记牢。"
    },
    {
      "id": "jc-water-q1",
      "kpId": "jc-water",
      "type": "choice",
      "difficulty": 1,
      "stem": "电解水实验中，正极产生的气体是（　）",
      "options": [
        "氢气",
        "氧气",
        "二氧化碳",
        "水蒸气"
      ],
      "answer": "氧气",
      "explanation": "正极氧气、负极氢气，体积比氧∶氢=1∶2。",
      "rootCauseHint": "正氧负氢。"
    },
    {
      "id": "jc-water-q2",
      "kpId": "jc-water",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列净水方法中，净化程度最高的是（　）",
      "options": [
        "沉淀",
        "过滤",
        "吸附",
        "蒸馏"
      ],
      "answer": "蒸馏",
      "explanation": "蒸馏得到蒸馏水，净化程度最高。",
      "rootCauseHint": "蒸馏最纯。"
    },
    {
      "id": "jc-water-q3",
      "kpId": "jc-water",
      "type": "choice",
      "difficulty": 2,
      "stem": "区分硬水和软水可用（　）",
      "options": [
        "石蕊试液",
        "肥皂水",
        "澄清石灰水",
        "食盐水"
      ],
      "answer": "肥皂水",
      "explanation": "肥皂水在软水中泡沫多、硬水中浮渣多。",
      "rootCauseHint": "肥皂水分硬软。"
    },
    {
      "id": "jc-water-q4",
      "kpId": "jc-water",
      "type": "fill",
      "difficulty": 2,
      "stem": "活性炭净水利用了它的____性；过滤操作中玻璃棒的作用是____。",
      "options": [],
      "answer": "吸附；引流",
      "explanation": "活性炭吸附色素异味；玻璃棒引流防液体溅出。",
      "rootCauseHint": "吸附、引流。"
    },
    {
      "id": "jc-water-q5",
      "kpId": "jc-water",
      "type": "solve",
      "difficulty": 3,
      "stem": "电解水得到氢气 20 mL，同时得到氧气约多少毫升？该实验说明水由什么组成？",
      "options": [],
      "answer": "氧气约 10 mL；水由氢元素和氧元素组成",
      "explanation": "氢氧体积比 2∶1，氧气 10 mL；生成氢气氧气说明水含氢氧元素。",
      "rootCauseHint": "氢氧体积 2 比 1。"
    },
    {
      "id": "jc-conservation-q1",
      "kpId": "jc-conservation",
      "type": "choice",
      "difficulty": 1,
      "stem": "化学反应前后，一定不变的是（　）",
      "options": [
        "物质种类",
        "分子种类",
        "原子数目",
        "分子数目"
      ],
      "answer": "原子数目",
      "explanation": "原子种类数目质量不变，物质和分子种类一定变。",
      "rootCauseHint": "原子三不变。"
    },
    {
      "id": "jc-conservation-q2",
      "kpId": "jc-conservation",
      "type": "choice",
      "difficulty": 2,
      "stem": "3 g 碳与 8 g 氧气恰好完全反应生成二氧化碳（　）",
      "options": [
        "3 g",
        "8 g",
        "11 g",
        "5 g"
      ],
      "answer": "11 g",
      "explanation": "质量守恒：3+8=11 g。",
      "rootCauseHint": "生成物质量=反应物总和。"
    },
    {
      "id": "jc-conservation-q3",
      "kpId": "jc-conservation",
      "type": "choice",
      "difficulty": 3,
      "stem": "镁条在空气中燃烧后固体质量增加，增加的质量来自（　）",
      "options": [
        "镁本身变重",
        "参加反应的氧气质量",
        "氮气质量",
        "无法解释"
      ],
      "answer": "参加反应的氧气质量",
      "explanation": "镁与氧气化合生成氧化镁，增加的是氧的质量，符合质量守恒。",
      "rootCauseHint": "增加的是氧的质量。"
    },
    {
      "id": "jc-conservation-q4",
      "kpId": "jc-conservation",
      "type": "fill",
      "difficulty": 2,
      "stem": "质量守恒定律的微观原因是化学反应前后原子的____、____和____都不变。",
      "options": [],
      "answer": "种类；数目；质量",
      "explanation": "原子三不变，所以总质量不变。",
      "rootCauseHint": "种类数目质量。"
    },
    {
      "id": "jc-conservation-q5",
      "kpId": "jc-conservation",
      "type": "solve",
      "difficulty": 3,
      "stem": "在密闭容器中加热高锰酸钾，反应前后容器总质量不变；若敞口加热，固体质量减少。两种现象是否违背质量守恒？为什么？",
      "options": [],
      "answer": "都不违背；敞口时生成的氧气逸出，固体减少的质量等于氧气质量，总质量仍守恒",
      "explanation": "质量守恒适用于所有化学反应；敞口体系要把逸出气体算进去。",
      "rootCauseHint": "气体逸出也要算。"
    },
    {
      "id": "jc-equation-balance-q1",
      "kpId": "jc-equation-balance",
      "type": "choice",
      "difficulty": 1,
      "stem": "配平化学方程式的依据是（　）",
      "options": [
        "化合价规则",
        "质量守恒定律",
        "元素周期律",
        "溶解度规则"
      ],
      "answer": "质量守恒定律",
      "explanation": "配平使原子个数相等，依据质量守恒。",
      "rootCauseHint": "配平靠质量守恒。"
    },
    {
      "id": "jc-equation-balance-q2",
      "kpId": "jc-equation-balance",
      "type": "choice",
      "difficulty": 2,
      "stem": "甲烷燃烧方程式 CH₄+O₂—点燃→CO₂+H₂O 配平后氧气前的计量数是（　）",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": "2",
      "explanation": "CH₄+2O₂=CO₂+2H₂O，氧原子两边都是 4 个。",
      "rootCauseHint": "先配碳氢再配氧。"
    },
    {
      "id": "jc-equation-balance-q3",
      "kpId": "jc-equation-balance",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列方程式书写正确的是（　）",
      "options": [
        "2H₂+O₂=2H₂O（无条件）",
        "2H₂+O₂ —点燃→ 2H₂O",
        "H₂+O₂ —点燃→ H₂O₂",
        "2H₂+O₂ —点燃→ 2H₂O↑"
      ],
      "answer": "2H₂+O₂ —点燃→ 2H₂O",
      "explanation": "氢气燃烧需点燃条件，生成水不是气体不加↑。",
      "rootCauseHint": "条件和符号都要对。"
    },
    {
      "id": "jc-equation-balance-q4",
      "kpId": "jc-equation-balance",
      "type": "fill",
      "difficulty": 2,
      "stem": "配平：____Fe + ____O₂ —点燃→ ____Fe₃O₄。",
      "options": [],
      "answer": "3；2；1",
      "explanation": "3Fe+2O₂=Fe₃O₄，铁 3、氧 4 两边相等。",
      "rootCauseHint": "铁 3 氧 2。"
    },
    {
      "id": "jc-equation-balance-q5",
      "kpId": "jc-equation-balance",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出并配平：①过氧化氢分解制氧气；②铁与硫酸铜溶液反应。注明条件和符号。",
      "options": [],
      "answer": "①2H₂O₂ —MnO₂→ 2H₂O+O₂↑；②Fe+CuSO₄=FeSO₄+Cu",
      "explanation": "①二氧化锰催化、氧气加↑；②置换反应，无气体沉淀符号（铜是固体附着）。",
      "rootCauseHint": "气体↑沉淀↓看状态。"
    },
    {
      "id": "jc-equation-calc-q1",
      "kpId": "jc-equation-calc",
      "type": "choice",
      "difficulty": 1,
      "stem": "根据方程式计算时，代入的质量必须是（　）",
      "options": [
        "混合物质量",
        "纯净物质量",
        "溶液质量",
        "任意质量"
      ],
      "answer": "纯净物质量",
      "explanation": "方程式质量比对应纯净物，不纯先换算。",
      "rootCauseHint": "代纯净物质量。"
    },
    {
      "id": "jc-equation-calc-q2",
      "kpId": "jc-equation-calc",
      "type": "choice",
      "difficulty": 2,
      "stem": "2H₂+O₂—点燃→2H₂O 中，氢气、氧气、水的质量比是（　）",
      "options": [
        "2∶1∶2",
        "1∶8∶9",
        "2∶32∶36",
        "1∶16∶18"
      ],
      "answer": "1∶8∶9",
      "explanation": "2×2∶32∶2×18=4∶32∶36=1∶8∶9。",
      "rootCauseHint": "计量数乘相对分子质量。"
    },
    {
      "id": "jc-equation-calc-q3",
      "kpId": "jc-equation-calc",
      "type": "choice",
      "difficulty": 3,
      "stem": "10 g 碳酸钙与足量盐酸反应生成二氧化碳（CaCO₃+2HCl=CaCl₂+H₂O+CO₂↑）（　）",
      "options": [
        "10 g",
        "4.4 g",
        "44 g",
        "2.2 g"
      ],
      "answer": "4.4 g",
      "explanation": "CaCO₃ 100 对应 CO₂ 44，10 g 生成 4.4 g。",
      "rootCauseHint": "100 对 44 列比例。"
    },
    {
      "id": "jc-equation-calc-q4",
      "kpId": "jc-equation-calc",
      "type": "fill",
      "difficulty": 2,
      "stem": "6.5 g 锌与足量稀硫酸反应（Zn+H₂SO₄=ZnSO₄+H₂↑，Zn=65）生成氢气____ g。",
      "options": [],
      "answer": "0.2",
      "explanation": "65 g 锌生成 2 g 氢气，6.5 g 生成 0.2 g。",
      "rootCauseHint": "65 对 2。"
    },
    {
      "id": "jc-equation-calc-q5",
      "kpId": "jc-equation-calc",
      "type": "solve",
      "difficulty": 3,
      "stem": "实验室用 10 g 含碳酸钙 80% 的石灰石与足量稀盐酸反应，生成二氧化碳多少克？（杂质不反应）",
      "options": [],
      "answer": "纯碳酸钙 8 g，生成 CO₂ 3.52 g",
      "explanation": "纯 CaCO₃=10×80%=8 g；100∶44=8∶x，x=3.52 g。",
      "rootCauseHint": "先算纯物质质量。"
    },
    {
      "id": "jc-carbon-q1",
      "kpId": "jc-carbon",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列物质中，属于碳单质的是（　）",
      "options": [
        "一氧化碳",
        "石墨",
        "二氧化碳",
        "碳酸钙"
      ],
      "answer": "石墨",
      "explanation": "石墨、金刚石、C₆₀ 都是碳单质。",
      "rootCauseHint": "石墨金刚石是碳单质。"
    },
    {
      "id": "jc-carbon-q2",
      "kpId": "jc-carbon",
      "type": "choice",
      "difficulty": 2,
      "stem": "一氧化碳使人中毒的原因是它（　）",
      "options": [
        "有臭味",
        "与血红蛋白结合使人缺氧",
        "能燃烧",
        "密度大"
      ],
      "answer": "与血红蛋白结合使人缺氧",
      "explanation": "CO 与血红蛋白结合能力强，造成组织缺氧。",
      "rootCauseHint": "CO 抢血红蛋白。"
    },
    {
      "id": "jc-carbon-q3",
      "kpId": "jc-carbon",
      "type": "choice",
      "difficulty": 2,
      "stem": "活性炭能除去水中的异味，是因为它有（　）",
      "options": [
        "还原性",
        "吸附性",
        "可燃性",
        "稳定性"
      ],
      "answer": "吸附性",
      "explanation": "活性炭疏松多孔，有吸附性。",
      "rootCauseHint": "活性炭吸附。"
    },
    {
      "id": "jc-carbon-q4",
      "kpId": "jc-carbon",
      "type": "fill",
      "difficulty": 2,
      "stem": "干冰是固态____，升华时____热，可用作制冷剂。",
      "options": [],
      "answer": "二氧化碳；吸",
      "explanation": "干冰升华吸热降温。",
      "rootCauseHint": "干冰升华吸热。"
    },
    {
      "id": "jc-carbon-q5",
      "kpId": "jc-carbon",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出一氧化碳还原氧化铜的方程式，并说明该反应中一氧化碳表现的性质和实验尾气处理方法。",
      "options": [],
      "answer": "CO+CuO —加热→ Cu+CO₂；还原性；尾气点燃（或收集）处理防中毒",
      "explanation": "CO 夺取氧化铜中的氧，表现还原性；剩余 CO 有毒，要点燃处理。",
      "rootCauseHint": "CO 还原、尾气点燃。"
    },
    {
      "id": "jc-co2-prep-q1",
      "kpId": "jc-co2-prep",
      "type": "choice",
      "difficulty": 1,
      "stem": "实验室制二氧化碳常用的药品是（　）",
      "options": [
        "大理石和稀硫酸",
        "大理石和稀盐酸",
        "碳酸钠和稀盐酸",
        "大理石和浓盐酸"
      ],
      "answer": "大理石和稀盐酸",
      "explanation": "稀硫酸生成微溶硫酸钙阻碍反应；浓盐酸挥发使气体不纯；碳酸钠反应太快。",
      "rootCauseHint": "大理石加稀盐酸。"
    },
    {
      "id": "jc-co2-prep-q2",
      "kpId": "jc-co2-prep",
      "type": "choice",
      "difficulty": 2,
      "stem": "检验二氧化碳的方法是（　）",
      "options": [
        "带火星木条复燃",
        "通入澄清石灰水变浑浊",
        "闻气味",
        "燃着木条熄灭"
      ],
      "answer": "通入澄清石灰水变浑浊",
      "explanation": "CO₂+Ca(OH)₂=CaCO₃↓+H₂O，石灰水变浑浊。",
      "rootCauseHint": "石灰水验 CO₂。"
    },
    {
      "id": "jc-co2-prep-q3",
      "kpId": "jc-co2-prep",
      "type": "choice",
      "difficulty": 2,
      "stem": "收集二氧化碳用向上排空气法，是因为它（　）",
      "options": [
        "难溶于水",
        "密度比空气大",
        "能与水反应",
        "无色"
      ],
      "answer": "密度比空气大",
      "explanation": "CO₂ 密度大于空气，向上排空气法收集。",
      "rootCauseHint": "密度大向上排。"
    },
    {
      "id": "jc-co2-prep-q4",
      "kpId": "jc-co2-prep",
      "type": "fill",
      "difficulty": 2,
      "stem": "验满二氧化碳：把燃着的木条放在集气瓶____，木条熄灭说明已满。",
      "options": [],
      "answer": "口（瓶口）",
      "explanation": "验满放瓶口，检验才伸入瓶内。",
      "rootCauseHint": "验满在瓶口。"
    },
    {
      "id": "jc-co2-prep-q5",
      "kpId": "jc-co2-prep",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出实验室制二氧化碳的方程式；为什么不能用稀硫酸代替稀盐酸？",
      "options": [],
      "answer": "CaCO₃+2HCl=CaCl₂+H₂O+CO₂↑；稀硫酸与碳酸钙生成微溶硫酸钙覆盖在大理石表面，阻碍反应继续",
      "explanation": "硫酸钙微溶成膜，反应很快停止，所以用稀盐酸。",
      "rootCauseHint": "硫酸钙成膜阻反应。"
    },
    {
      "id": "jc-combustion-q1",
      "kpId": "jc-combustion",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列灭火方法中，利用隔绝氧气原理的是（　）",
      "options": [
        "用水浇灭木柴",
        "用锅盖盖灭油锅火",
        "砍掉火场周围树木",
        "吹灭蜡烛"
      ],
      "answer": "用锅盖盖灭油锅火",
      "explanation": "锅盖隔绝空气灭火；砍树是隔离可燃物，吹蜡烛是降温。",
      "rootCauseHint": "盖盖子隔氧气。"
    },
    {
      "id": "jc-combustion-q2",
      "kpId": "jc-combustion",
      "type": "choice",
      "difficulty": 2,
      "stem": "白磷在热水中通入氧气才燃烧，说明燃烧需要（　）",
      "options": [
        "可燃物",
        "氧气（或空气）",
        "着火点",
        "催化剂"
      ],
      "answer": "氧气（或空气）",
      "explanation": "热水提供温度达到着火点，通氧气后燃烧，说明需要氧气。",
      "rootCauseHint": "控制变量看缺什么。"
    },
    {
      "id": "jc-combustion-q3",
      "kpId": "jc-combustion",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列关于着火点的说法正确的是（　）",
      "options": [
        "用水能降低可燃物着火点",
        "着火点是物质固有属性，一般不变",
        "温度越高着火点越低",
        "灭火就是降低着火点"
      ],
      "answer": "着火点是物质固有属性，一般不变",
      "explanation": "着火点一般不变，灭火是使温度降到着火点以下。",
      "rootCauseHint": "降的是温度不是着火点。"
    },
    {
      "id": "jc-combustion-q4",
      "kpId": "jc-combustion",
      "type": "fill",
      "difficulty": 2,
      "stem": "燃烧的三个条件是：____、____、温度达到____。",
      "options": [],
      "answer": "可燃物；氧气（或空气）；着火点",
      "explanation": "三条件缺一不可，灭火破坏其一。",
      "rootCauseHint": "三条件同时具备。"
    },
    {
      "id": "jc-combustion-q5",
      "kpId": "jc-combustion",
      "type": "solve",
      "difficulty": 3,
      "stem": "油锅着火不能用水浇，为什么？应该怎么办？",
      "options": [],
      "answer": "油密度比水小浮在水面，水沸腾飞溅使火势扩大；应盖锅盖或放蔬菜隔绝氧气",
      "explanation": "水沉到油下沸腾把油溅出扩大火势；盖盖子隔绝氧气灭火。",
      "rootCauseHint": "油锅盖盖子。"
    },
    {
      "id": "jc-fuel-energy-q1",
      "kpId": "jc-fuel-energy",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列能源中，属于不可再生能源的是（　）",
      "options": [
        "太阳能",
        "风能",
        "天然气",
        "水能"
      ],
      "answer": "天然气",
      "explanation": "煤、石油、天然气是化石燃料，不可再生。",
      "rootCauseHint": "化石燃料不可再生。"
    },
    {
      "id": "jc-fuel-energy-q2",
      "kpId": "jc-fuel-energy",
      "type": "choice",
      "difficulty": 2,
      "stem": "天然气的主要成分是（　）",
      "options": [
        "一氧化碳",
        "甲烷",
        "氢气",
        "乙醇"
      ],
      "answer": "甲烷",
      "explanation": "天然气主要成分甲烷 CH₄。",
      "rootCauseHint": "天然气是甲烷。"
    },
    {
      "id": "jc-fuel-energy-q3",
      "kpId": "jc-fuel-energy",
      "type": "choice",
      "difficulty": 2,
      "stem": "煤燃烧产生的二氧化硫会造成（　）",
      "options": [
        "温室效应",
        "酸雨",
        "臭氧层破坏",
        "水体富营养化"
      ],
      "answer": "酸雨",
      "explanation": "SO₂ 是形成酸雨的主要气体。",
      "rootCauseHint": "二氧化硫致酸雨。"
    },
    {
      "id": "jc-fuel-energy-q4",
      "kpId": "jc-fuel-energy",
      "type": "fill",
      "difficulty": 2,
      "stem": "化石燃料包括____、____和天然气；乙醇汽油中乙醇属于____能源（填“可再生/不可再生”）。",
      "options": [],
      "answer": "煤；石油；可再生",
      "explanation": "乙醇可由粮食发酵制得，是可再生能源。",
      "rootCauseHint": "煤石油天然气。"
    },
    {
      "id": "jc-fuel-energy-q5",
      "kpId": "jc-fuel-energy",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出甲烷完全燃烧的方程式；使用天然气作燃料比煤更清洁的原因是什么？",
      "options": [],
      "answer": "CH₄+2O₂ —点燃→ CO₂+2H₂O；燃烧产物主要是二氧化碳和水，含硫杂质少，污染小",
      "explanation": "甲烷燃烧生成 CO₂ 和水，几乎不产生 SO₂ 等污染物。",
      "rootCauseHint": "甲烷燃烧产物干净。"
    },
    {
      "id": "jc-metal-q1",
      "kpId": "jc-metal",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列金属中，活动性最强的是（　）",
      "options": [
        "铜",
        "铁",
        "镁",
        "银"
      ],
      "answer": "镁",
      "explanation": "顺序中镁在铁、铜、银之前，活动性最强。",
      "rootCauseHint": "背活动性顺序。"
    },
    {
      "id": "jc-metal-q2",
      "kpId": "jc-metal",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列金属能与稀盐酸反应放出氢气的是（　）",
      "options": [
        "铜",
        "银",
        "锌",
        "金"
      ],
      "answer": "锌",
      "explanation": "锌排在氢前，能置换酸中的氢。",
      "rootCauseHint": "氢前金属放氢气。"
    },
    {
      "id": "jc-metal-q3",
      "kpId": "jc-metal",
      "type": "choice",
      "difficulty": 3,
      "stem": "把铁片放入硫酸铜溶液中，现象是（　）",
      "options": [
        "无变化",
        "铁片表面有红色物质析出，溶液蓝色变浅",
        "产生大量气泡",
        "溶液变红色"
      ],
      "answer": "铁片表面有红色物质析出，溶液蓝色变浅",
      "explanation": "Fe+CuSO₄=FeSO₄+Cu，析出红色铜，蓝色变浅。",
      "rootCauseHint": "铁置换铜。"
    },
    {
      "id": "jc-metal-q4",
      "kpId": "jc-metal",
      "type": "fill",
      "difficulty": 2,
      "stem": "金属活动性顺序中，排在____前面的金属能置换出酸中的氢；____的金属能把排在它后面的金属从其盐溶液中置换出来。",
      "options": [],
      "answer": "氢（H）；活动性强（排在前面）",
      "explanation": "这是活动性顺序的两条应用。",
      "rootCauseHint": "氢前放氢，前置换后。"
    },
    {
      "id": "jc-metal-q5",
      "kpId": "jc-metal",
      "type": "solve",
      "difficulty": 3,
      "stem": "有 X、Y、Z 三种金属：X 能与稀硫酸反应放氢气，Y 不能；把 Z 放入 X 的盐溶液中，Z 表面有 X 析出。比较三者活动性强弱。",
      "options": [],
      "answer": "Z > X > Y",
      "explanation": "X 在氢前、Y 在氢后，故 X>Y；Z 能置换 X，故 Z>X。合得 Z>X>Y。",
      "rootCauseHint": "置换关系定顺序。"
    },
    {
      "id": "jc-metal-reaction-q1",
      "kpId": "jc-metal-reaction",
      "type": "choice",
      "difficulty": 1,
      "stem": "铁生锈的条件是铁与（　）",
      "options": [
        "氧气接触",
        "水接触",
        "氧气和水同时接触",
        "二氧化碳接触"
      ],
      "answer": "氧气和水同时接触",
      "explanation": "铁锈蚀是铁与氧气、水共同作用。",
      "rootCauseHint": "氧气加水才生锈。"
    },
    {
      "id": "jc-metal-reaction-q2",
      "kpId": "jc-metal-reaction",
      "type": "choice",
      "difficulty": 2,
      "stem": "工业炼铁的主要反应是（　）",
      "options": [
        "Fe₂O₃+3CO —高温→ 2Fe+3CO₂",
        "Fe+CuSO₄=FeSO₄+Cu",
        "3Fe+2O₂ —点燃→ Fe₃O₄",
        "Fe+2HCl=FeCl₂+H₂↑"
      ],
      "answer": "Fe₂O₃+3CO —高温→ 2Fe+3CO₂",
      "explanation": "高炉炼铁用一氧化碳还原氧化铁。",
      "rootCauseHint": "CO 还原氧化铁。"
    },
    {
      "id": "jc-metal-reaction-q3",
      "kpId": "jc-metal-reaction",
      "type": "choice",
      "difficulty": 3,
      "stem": "56 g 铁与足量硫酸铜溶液完全反应，析出铜的质量是（Fe=56，Cu=64）（　）",
      "options": [
        "56 g",
        "64 g",
        "32 g",
        "120 g"
      ],
      "answer": "64 g",
      "explanation": "Fe+CuSO₄=FeSO₄+Cu，56 g 铁对应 64 g 铜。",
      "rootCauseHint": "56 对 64。"
    },
    {
      "id": "jc-metal-reaction-q4",
      "kpId": "jc-metal-reaction",
      "type": "fill",
      "difficulty": 2,
      "stem": "防止铁制品锈蚀的方法有____、____等（写两种）。",
      "options": [],
      "answer": "涂油（刷漆）；保持干燥（镀铬/制成不锈钢）",
      "explanation": "隔绝氧气和水即可防锈。",
      "rootCauseHint": "隔绝氧气和水。"
    },
    {
      "id": "jc-metal-reaction-q5",
      "kpId": "jc-metal-reaction",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出一氧化碳还原氧化铁的方程式，并指出氧化剂和还原剂。",
      "options": [],
      "answer": "Fe₂O₃+3CO —高温→ 2Fe+3CO₂；氧化铁是氧化剂，一氧化碳是还原剂",
      "explanation": "CO 夺氧被氧化是还原剂，氧化铁失氧被还原是氧化剂。",
      "rootCauseHint": "夺氧者还原剂。"
    },
    {
      "id": "jc-solution-q1",
      "kpId": "jc-solution",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列物质放入水中，能形成溶液的是（　）",
      "options": [
        "泥沙",
        "植物油",
        "食盐",
        "面粉"
      ],
      "answer": "食盐",
      "explanation": "食盐溶于水形成均一稳定的溶液。",
      "rootCauseHint": "溶液均一稳定。"
    },
    {
      "id": "jc-solution-q2",
      "kpId": "jc-solution",
      "type": "choice",
      "difficulty": 2,
      "stem": "碘酒中溶剂是（　）",
      "options": [
        "碘",
        "酒精",
        "水",
        "无法判断"
      ],
      "answer": "酒精",
      "explanation": "碘酒是碘的酒精溶液，酒精是溶剂。",
      "rootCauseHint": "碘酒溶剂酒精。"
    },
    {
      "id": "jc-solution-q3",
      "kpId": "jc-solution",
      "type": "choice",
      "difficulty": 2,
      "stem": "硝酸铵溶于水时溶液温度（　）",
      "options": [
        "升高",
        "降低",
        "不变",
        "先升后降"
      ],
      "answer": "降低",
      "explanation": "硝酸铵溶解吸热，温度降低；氢氧化钠溶解温度升高。",
      "rootCauseHint": "硝铵吸热降温。"
    },
    {
      "id": "jc-solution-q4",
      "kpId": "jc-solution",
      "type": "fill",
      "difficulty": 2,
      "stem": "溶液由____和____组成；溶液的特征是____、____。",
      "options": [],
      "answer": "溶质；溶剂；均一；稳定",
      "explanation": "溶液是均一稳定的混合物。",
      "rootCauseHint": "均一稳定混合物。"
    },
    {
      "id": "jc-solution-q5",
      "kpId": "jc-solution",
      "type": "solve",
      "difficulty": 3,
      "stem": "把少量下列物质分别加入水中充分搅拌：①蔗糖 ②植物油 ③泥沙。哪些形成溶液、哪些是悬浊液/乳浊液？",
      "options": [],
      "answer": "①蔗糖形成溶液；②植物油形成乳浊液；③泥沙形成悬浊液",
      "explanation": "蔗糖溶解均一稳定；油不溶形成乳浊液；泥沙不溶沉降形成悬浊液。",
      "rootCauseHint": "溶不溶看均一稳定。"
    },
    {
      "id": "jc-solubility-q1",
      "kpId": "jc-solubility",
      "type": "choice",
      "difficulty": 1,
      "stem": "20℃ 时硝酸钾溶解度 31.6 g，含义是（　）",
      "options": [
        "20℃ 时 100 g 水中最多溶解 31.6 g 硝酸钾",
        "31.6 g 硝酸钾溶于 100 g 水一定饱和",
        "硝酸钾溶液含 31.6%",
        "温度无关"
      ],
      "answer": "20℃ 时 100 g 水中最多溶解 31.6 g 硝酸钾",
      "explanation": "溶解度三要素：温度、100 g 溶剂、饱和。",
      "rootCauseHint": "100 g 水最多溶多少。"
    },
    {
      "id": "jc-solubility-q2",
      "kpId": "jc-solubility",
      "type": "choice",
      "difficulty": 2,
      "stem": "大多数固体物质的溶解度随温度升高而（　）",
      "options": [
        "减小",
        "增大",
        "不变",
        "先增后减"
      ],
      "answer": "增大",
      "explanation": "多数固体溶解度随温度升高增大，熟石灰相反。",
      "rootCauseHint": "多数升温溶更多。"
    },
    {
      "id": "jc-solubility-q3",
      "kpId": "jc-solubility",
      "type": "choice",
      "difficulty": 3,
      "stem": "从硝酸钾热饱和溶液中得到较纯的硝酸钾晶体，适宜的方法是（　）",
      "options": [
        "蒸发结晶",
        "降温结晶（冷却热饱和溶液）",
        "过滤",
        "蒸馏"
      ],
      "answer": "降温结晶（冷却热饱和溶液）",
      "explanation": "硝酸钾溶解度受温度影响大，降温结晶；食盐受温度影响小，蒸发结晶。",
      "rootCauseHint": "影响大降温，小蒸发。"
    },
    {
      "id": "jc-solubility-q4",
      "kpId": "jc-solubility",
      "type": "fill",
      "difficulty": 2,
      "stem": "饱和溶液____（填“一定/不一定”）是浓溶液；把饱和石灰水加热，会变____（填“浑浊/澄清”）。",
      "options": [],
      "answer": "不一定；浑浊",
      "explanation": "溶解度小的饱和溶液可以很稀；石灰溶解度随温度升高减小，加热析出变浑浊。",
      "rootCauseHint": "饱和不等于浓。"
    },
    {
      "id": "jc-solubility-q5",
      "kpId": "jc-solubility",
      "type": "solve",
      "difficulty": 3,
      "stem": "20℃ 时氯化钠溶解度 36 g。20℃ 时把 50 g 氯化钠放入 100 g 水中充分溶解，溶液质量是多少？是否饱和？",
      "options": [],
      "answer": "最多溶解 36 g，溶液质量 136 g，饱和溶液，有 14 g 未溶解",
      "explanation": "100 g 水最多溶 36 g，溶液=100+36=136 g，剩余 14 g 固体，溶液饱和。",
      "rootCauseHint": "先看最多溶多少。"
    },
    {
      "id": "jc-concentration-q1",
      "kpId": "jc-concentration",
      "type": "choice",
      "difficulty": 1,
      "stem": "10 g 食盐溶于 90 g 水，溶质质量分数是（　）",
      "options": [
        "10%",
        "11.1%",
        "90%",
        "9%"
      ],
      "answer": "10%",
      "explanation": "10/(10+90)=10%。",
      "rootCauseHint": "分母是溶液质量。"
    },
    {
      "id": "jc-concentration-q2",
      "kpId": "jc-concentration",
      "type": "choice",
      "difficulty": 2,
      "stem": "把 50 g 10% 的盐水加 50 g 水稀释，质量分数变为（　）",
      "options": [
        "10%",
        "5%",
        "20%",
        "2.5%"
      ],
      "answer": "5%",
      "explanation": "溶质 5 g 不变，溶液 100 g，分数 5%。",
      "rootCauseHint": "稀释溶质不变。"
    },
    {
      "id": "jc-concentration-q3",
      "kpId": "jc-concentration",
      "type": "choice",
      "difficulty": 3,
      "stem": "配制 100 g 5% 的氯化钠溶液，需要氯化钠和水各（　）",
      "options": [
        "5 g、95 g",
        "5 g、100 g",
        "95 g、5 g",
        "10 g、90 g"
      ],
      "answer": "5 g、95 g",
      "explanation": "溶质 100×5%=5 g，水 100−5=95 g。",
      "rootCauseHint": "溶质先算，水相减。"
    },
    {
      "id": "jc-concentration-q4",
      "kpId": "jc-concentration",
      "type": "fill",
      "difficulty": 2,
      "stem": "稀释溶液时，____的质量不变；配制一定质量分数溶液的步骤是计算、____、溶解。",
      "options": [],
      "answer": "溶质；称量（量取）",
      "explanation": "稀释只加溶剂，溶质不变。",
      "rootCauseHint": "稀释溶质不变。"
    },
    {
      "id": "jc-concentration-q5",
      "kpId": "jc-concentration",
      "type": "solve",
      "difficulty": 3,
      "stem": "把 100 g 20% 的盐酸稀释成 10%，需要加水多少克？",
      "options": [],
      "answer": "溶质 20 g 不变，稀释后溶液 200 g，需加水 100 g",
      "explanation": "溶质=100×20%=20 g；稀释后溶液=20÷10%=200 g；加水=200−100=100 g。",
      "rootCauseHint": "抓溶质不变列式。"
    },
    {
      "id": "jc-acid-base-q1",
      "kpId": "jc-acid-base",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列物质中，属于碱的是（　）",
      "options": [
        "盐酸 HCl",
        "氢氧化钠 NaOH",
        "氯化钠 NaCl",
        "氧化钙 CaO"
      ],
      "answer": "氢氧化钠 NaOH",
      "explanation": "NaOH 是碱；HCl 是酸，NaCl 是盐，CaO 是氧化物。",
      "rootCauseHint": "OH 结尾多是碱。"
    },
    {
      "id": "jc-acid-base-q2",
      "kpId": "jc-acid-base",
      "type": "choice",
      "difficulty": 2,
      "stem": "紫色石蕊溶液遇酸性溶液变（　）",
      "options": [
        "蓝",
        "红",
        "无色",
        "绿"
      ],
      "answer": "红",
      "explanation": "酸使石蕊变红，碱使石蕊变蓝、酚酞变红。",
      "rootCauseHint": "酸红碱蓝。"
    },
    {
      "id": "jc-acid-base-q3",
      "kpId": "jc-acid-base",
      "type": "choice",
      "difficulty": 2,
      "stem": "浓硫酸敞口放置质量增加，是因为它有（　）",
      "options": [
        "腐蚀性",
        "吸水性",
        "脱水性",
        "挥发性"
      ],
      "answer": "吸水性",
      "explanation": "浓硫酸吸水性强，吸收空气中水分质量增加，常用作干燥剂。",
      "rootCauseHint": "浓硫酸吸水。"
    },
    {
      "id": "jc-acid-base-q4",
      "kpId": "jc-acid-base",
      "type": "fill",
      "difficulty": 2,
      "stem": "酸的通性源于酸溶液中都含有____；碱的通性源于碱溶液中都含有____。",
      "options": [],
      "answer": "氢离子 H⁺；氢氧根离子 OH⁻",
      "explanation": "H⁺ 决定酸性，OH⁻ 决定碱性。",
      "rootCauseHint": "酸 H⁺ 碱 OH⁻。"
    },
    {
      "id": "jc-acid-base-q5",
      "kpId": "jc-acid-base",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出稀盐酸与下列物质反应的方程式：①锌；②氧化铜；③碳酸钙。",
      "options": [],
      "answer": "①Zn+2HCl=ZnCl₂+H₂↑；②CuO+2HCl=CuCl₂+H₂O；③CaCO₃+2HCl=CaCl₂+H₂O+CO₂↑",
      "explanation": "酸与活泼金属放氢气、与金属氧化物生成盐和水、与碳酸盐放二氧化碳。",
      "rootCauseHint": "酸的通性逐条套。"
    },
    {
      "id": "jc-ph-neutralization-q1",
      "kpId": "jc-ph-neutralization",
      "type": "choice",
      "difficulty": 1,
      "stem": "某溶液 pH=3，该溶液（　）",
      "options": [
        "呈碱性",
        "呈酸性",
        "呈中性",
        "无法判断"
      ],
      "answer": "呈酸性",
      "explanation": "pH<7 酸性，越小酸性越强。",
      "rootCauseHint": "小于 7 酸性。"
    },
    {
      "id": "jc-ph-neutralization-q2",
      "kpId": "jc-ph-neutralization",
      "type": "choice",
      "difficulty": 2,
      "stem": "酸雨是指 pH 小于（　）",
      "options": [
        "7",
        "5.6",
        "4",
        "3"
      ],
      "answer": "5.6",
      "explanation": "正常雨水 pH 约 5.6（溶有 CO₂），小于 5.6 是酸雨。",
      "rootCauseHint": "酸雨界限 5.6。"
    },
    {
      "id": "jc-ph-neutralization-q3",
      "kpId": "jc-ph-neutralization",
      "type": "choice",
      "difficulty": 2,
      "stem": "改良酸性土壤常用（　）",
      "options": [
        "食盐",
        "熟石灰",
        "浓硫酸",
        "氢氧化钠"
      ],
      "answer": "熟石灰",
      "explanation": "熟石灰 Ca(OH)₂ 中和酸性，便宜易得。",
      "rootCauseHint": "熟石灰改酸土。"
    },
    {
      "id": "jc-ph-neutralization-q4",
      "kpId": "jc-ph-neutralization",
      "type": "fill",
      "difficulty": 2,
      "stem": "酸与碱作用生成____和____的反应叫中和反应；盐酸与氢氧化钠反应的方程式是____。",
      "options": [],
      "answer": "盐；水；HCl+NaOH=NaCl+H₂O",
      "explanation": "中和反应生成盐和水。",
      "rootCauseHint": "中和生盐和水。"
    },
    {
      "id": "jc-ph-neutralization-q5",
      "kpId": "jc-ph-neutralization",
      "type": "solve",
      "difficulty": 3,
      "stem": "胃酸过多可服用含氢氧化铝的药物，写出反应方程式并说明原理。",
      "options": [],
      "answer": "Al(OH)₃+3HCl=AlCl₃+3H₂O；氢氧化铝中和过多的胃酸（盐酸）",
      "explanation": "碱与酸中和，降低胃酸酸性。",
      "rootCauseHint": "中和胃酸。"
    },
    {
      "id": "jc-salt-q1",
      "kpId": "jc-salt",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列化肥中，属于钾肥的是（　）",
      "options": [
        "尿素 CO(NH₂)₂",
        "硫酸钾 K₂SO₄",
        "磷矿粉",
        "硝酸铵 NH₄NO₃"
      ],
      "answer": "硫酸钾 K₂SO₄",
      "explanation": "含钾元素的是钾肥，促抗倒伏。",
      "rootCauseHint": "看含哪种营养元素。"
    },
    {
      "id": "jc-salt-q2",
      "kpId": "jc-salt",
      "type": "choice",
      "difficulty": 2,
      "stem": "检验碳酸盐的方法是加稀盐酸，产生的气体能使（　）",
      "options": [
        "带火星木条复燃",
        "澄清石灰水变浑浊",
        "石蕊变蓝",
        "燃着木条燃烧更旺"
      ],
      "answer": "澄清石灰水变浑浊",
      "explanation": "碳酸盐遇酸放 CO₂，使石灰水变浑浊。",
      "rootCauseHint": "碳酸盐遇酸放 CO₂。"
    },
    {
      "id": "jc-salt-q3",
      "kpId": "jc-salt",
      "type": "choice",
      "difficulty": 3,
      "stem": "铵态氮肥不能与碱性物质混用的原因是（　）",
      "options": [
        "生成沉淀",
        "放出氨气降低肥效",
        "发生爆炸",
        "生成酸"
      ],
      "answer": "放出氨气降低肥效",
      "explanation": "铵盐与碱反应放出氨气，氮元素损失。",
      "rootCauseHint": "铵盐遇碱放氨。"
    },
    {
      "id": "jc-salt-q4",
      "kpId": "jc-salt",
      "type": "fill",
      "difficulty": 2,
      "stem": "氮肥能促进植物____生长；钾肥能增强植物____能力。",
      "options": [],
      "answer": "枝叶（茎叶）；抗倒伏（抗病虫害）",
      "explanation": "氮促叶、磷促果、钾抗倒。",
      "rootCauseHint": "氮叶磷果钾倒。"
    },
    {
      "id": "jc-salt-q5",
      "kpId": "jc-salt",
      "type": "solve",
      "difficulty": 3,
      "stem": "现有失去标签的氯化铵和氯化钾两种化肥，如何用化学方法鉴别？写出有关方程式。",
      "options": [],
      "answer": "各取少量加熟石灰研磨，有刺激性气味气体的是氯化铵；2NH₄Cl+Ca(OH)₂=CaCl₂+2NH₃↑+2H₂O",
      "explanation": "铵盐与碱放氨气，氯化钾无此现象。",
      "rootCauseHint": "加碱闻氨气鉴铵盐。"
    }
  ],
  "probes": [
    {
      "id": "jc-change-p1",
      "kpId": "jc-change",
      "stem": "下列属于物理变化的是（　）",
      "options": [
        "蜡烛燃烧",
        "水结冰",
        "食物腐烂",
        "铁生锈"
      ],
      "answer": "水结冰",
      "explanation": "水结冰无新物质，是物理变化。"
    },
    {
      "id": "jc-change-p2",
      "kpId": "jc-change",
      "stem": "氧气 O₂ 属于（　）",
      "options": [
        "混合物",
        "单质",
        "化合物",
        "氧化物"
      ],
      "answer": "单质",
      "explanation": "一种元素组成的纯净物是单质。"
    },
    {
      "id": "jc-lab-safety-p1",
      "kpId": "jc-lab-safety",
      "stem": "取用粉末状药品用（　）",
      "options": [
        "镊子",
        "药匙（或纸槽）",
        "滴管",
        "量筒"
      ],
      "answer": "药匙（或纸槽）",
      "explanation": "粉末用药匙，块状用镊子。"
    },
    {
      "id": "jc-lab-safety-p2",
      "kpId": "jc-lab-safety",
      "stem": "量筒读数时视线应（　）",
      "options": [
        "俯视",
        "仰视",
        "与凹液面最低处相平",
        "任意"
      ],
      "answer": "与凹液面最低处相平",
      "explanation": "视线与凹液面最低处相平。"
    },
    {
      "id": "jc-air-oxygen-p1",
      "kpId": "jc-air-oxygen",
      "stem": "氮气约占空气体积的（　）",
      "options": [
        "21%",
        "78%",
        "1%",
        "50%"
      ],
      "answer": "78%",
      "explanation": "氮气约 78%。"
    },
    {
      "id": "jc-air-oxygen-p2",
      "kpId": "jc-air-oxygen",
      "stem": "氧气能使带火星木条（　）",
      "options": [
        "熄灭",
        "复燃",
        "无变化",
        "变蓝"
      ],
      "answer": "复燃",
      "explanation": "氧气助燃使带火星木条复燃。"
    },
    {
      "id": "jc-oxygen-prep-p1",
      "kpId": "jc-oxygen-prep",
      "stem": "催化剂在反应前后（　）",
      "options": [
        "质量减少",
        "质量和化学性质不变",
        "变成生成物",
        "性质改变"
      ],
      "answer": "质量和化学性质不变",
      "explanation": "催化剂一变两不变。"
    },
    {
      "id": "jc-oxygen-prep-p2",
      "kpId": "jc-oxygen-prep",
      "stem": "氧气验满时带火星木条应放在（　）",
      "options": [
        "瓶内",
        "瓶口",
        "瓶底",
        "导管口"
      ],
      "answer": "瓶口",
      "explanation": "验满放瓶口。"
    },
    {
      "id": "jc-molecule-atom-p1",
      "kpId": "jc-molecule-atom",
      "stem": "气体容易被压缩是因为分子间（　）",
      "options": [
        "无间隔",
        "间隔大",
        "停止运动",
        "体积小"
      ],
      "answer": "间隔大",
      "explanation": "气体分子间隔大，易压缩。"
    },
    {
      "id": "jc-molecule-atom-p2",
      "kpId": "jc-molecule-atom",
      "stem": "原子中带正电的粒子是（　）",
      "options": [
        "电子",
        "质子",
        "中子",
        "分子"
      ],
      "answer": "质子",
      "explanation": "质子带正电，电子带负电，中子不带电。"
    },
    {
      "id": "jc-element-p1",
      "kpId": "jc-element",
      "stem": "铁的元素符号是（　）",
      "options": [
        "Fe",
        "F",
        "Ir",
        "Pb"
      ],
      "answer": "Fe",
      "explanation": "铁 Fe，氟 F，铅 Pb。"
    },
    {
      "id": "jc-element-p2",
      "kpId": "jc-element",
      "stem": "人体中含量最多的元素是（　）",
      "options": [
        "碳",
        "氧",
        "氢",
        "钙"
      ],
      "answer": "氧",
      "explanation": "人体含量最多氧元素。"
    },
    {
      "id": "jc-ion-valence-p1",
      "kpId": "jc-ion-valence",
      "stem": "氯离子符号是（　）",
      "options": [
        "Cl⁺",
        "Cl⁻",
        "Cl²⁻",
        "Cl"
      ],
      "answer": "Cl⁻",
      "explanation": "氯原子得一个电子成 Cl⁻。"
    },
    {
      "id": "jc-ion-valence-p2",
      "kpId": "jc-ion-valence",
      "stem": "化合物中氧元素通常显（　）",
      "options": [
        "+2 价",
        "−2 价",
        "0 价",
        "+1 价"
      ],
      "answer": "−2 价",
      "explanation": "氧通常 −2 价，氢 +1 价。"
    },
    {
      "id": "jc-formula-p1",
      "kpId": "jc-formula",
      "stem": "H₂O 中数字 2 表示（　）",
      "options": [
        "2 个水分子",
        "一个水分子含 2 个氢原子",
        "2 种元素",
        "相对分子质量"
      ],
      "answer": "一个水分子含 2 个氢原子",
      "explanation": "化学式右下角数字表示原子个数。"
    },
    {
      "id": "jc-formula-p2",
      "kpId": "jc-formula",
      "stem": "2CO₂ 表示（　）",
      "options": [
        "2 个二氧化碳分子",
        "2 个碳原子",
        "2 种物质",
        "4 个氧分子"
      ],
      "answer": "2 个二氧化碳分子",
      "explanation": "化学式前数字表示分子个数。"
    },
    {
      "id": "jc-water-p1",
      "kpId": "jc-water",
      "stem": "过滤能除去水中的（　）",
      "options": [
        "可溶性杂质",
        "不溶性杂质",
        "细菌病毒",
        "硬度"
      ],
      "answer": "不溶性杂质",
      "explanation": "过滤除不溶性杂质。"
    },
    {
      "id": "jc-water-p2",
      "kpId": "jc-water",
      "stem": "硬水加热后易形成（　）",
      "options": [
        "水垢",
        "氧气",
        "氢气",
        "食盐"
      ],
      "answer": "水垢",
      "explanation": "硬水含较多钙镁化合物，易结水垢。"
    },
    {
      "id": "jc-conservation-p1",
      "kpId": "jc-conservation",
      "stem": "化学反应前后元素种类（　）",
      "options": [
        "改变",
        "不变",
        "增加",
        "减少"
      ],
      "answer": "不变",
      "explanation": "元素种类不变。"
    },
    {
      "id": "jc-conservation-p2",
      "kpId": "jc-conservation",
      "stem": "蜡烛燃烧后质量减小，原因是（　）",
      "options": [
        "不守恒",
        "生成气体逸散到空气中",
        "蜡消失了",
        "生成水蒸发"
      ],
      "answer": "生成气体逸散到空气中",
      "explanation": "生成 CO₂ 和水蒸气逸散，总质量守恒。"
    },
    {
      "id": "jc-equation-balance-p1",
      "kpId": "jc-equation-balance",
      "stem": "方程式中“↑”表示（　）",
      "options": [
        "加热",
        "生成气体",
        "沉淀",
        "催化剂"
      ],
      "answer": "生成气体",
      "explanation": "↑ 标生成气体，↓ 标生成沉淀。"
    },
    {
      "id": "jc-equation-balance-p2",
      "kpId": "jc-equation-balance",
      "stem": "配平时能不能改动化学式右下角数字？（　）",
      "options": [
        "能",
        "不能，只能改计量数",
        "有时能",
        "看情况"
      ],
      "answer": "不能，只能改计量数",
      "explanation": "改右下角就改变物质，只能改计量数。"
    },
    {
      "id": "jc-equation-calc-p1",
      "kpId": "jc-equation-calc",
      "stem": "方程式计算的依据是（　）",
      "options": [
        "化合价",
        "各物质质量比恒定",
        "溶解度",
        "密度"
      ],
      "answer": "各物质质量比恒定",
      "explanation": "质量比恒定，可列比例。"
    },
    {
      "id": "jc-equation-calc-p2",
      "kpId": "jc-equation-calc",
      "stem": "不纯物质参加反应计算前要先求（　）",
      "options": [
        "总体积",
        "纯物质质量",
        "温度",
        "密度"
      ],
      "answer": "纯物质质量",
      "explanation": "先换算纯物质质量。"
    },
    {
      "id": "jc-carbon-p1",
      "kpId": "jc-carbon",
      "stem": "金刚石和石墨性质不同是因为（　）",
      "options": [
        "元素不同",
        "碳原子排列方式不同",
        "质量不同",
        "颜色不同"
      ],
      "answer": "碳原子排列方式不同",
      "explanation": "结构不同性质不同。"
    },
    {
      "id": "jc-carbon-p2",
      "kpId": "jc-carbon",
      "stem": "二氧化碳能灭火是因为它（　）",
      "options": [
        "可燃",
        "密度比空气大且不燃烧不支持燃烧",
        "有毒",
        "能溶于水"
      ],
      "answer": "密度比空气大且不燃烧不支持燃烧",
      "explanation": "CO₂ 密度大、不助燃。"
    },
    {
      "id": "jc-co2-prep-p1",
      "kpId": "jc-co2-prep",
      "stem": "二氧化碳的验满用（　）",
      "options": [
        "带火星木条",
        "燃着木条放瓶口",
        "澄清石灰水",
        "石蕊试液"
      ],
      "answer": "燃着木条放瓶口",
      "explanation": "燃着木条放瓶口熄灭说明满。"
    },
    {
      "id": "jc-co2-prep-p2",
      "kpId": "jc-co2-prep",
      "stem": "制 CO₂ 不能用碳酸钠粉末的主要原因是（　）",
      "options": [
        "不反应",
        "反应太快不易收集",
        "生成物不同",
        "太贵"
      ],
      "answer": "反应太快不易收集",
      "explanation": "粉末反应太剧烈。"
    },
    {
      "id": "jc-combustion-p1",
      "kpId": "jc-combustion",
      "stem": "灭火的根本原理是（　）",
      "options": [
        "降低着火点",
        "破坏燃烧条件之一",
        "增加氧气",
        "提高温度"
      ],
      "answer": "破坏燃烧条件之一",
      "explanation": "破坏任一燃烧条件。"
    },
    {
      "id": "jc-combustion-p2",
      "kpId": "jc-combustion",
      "stem": "森林灭火砍隔离带是（　）",
      "options": [
        "隔绝氧气",
        "隔离可燃物",
        "降低温度",
        "降低着火点"
      ],
      "answer": "隔离可燃物",
      "explanation": "隔离带移走可燃物。"
    },
    {
      "id": "jc-fuel-energy-p1",
      "kpId": "jc-fuel-energy",
      "stem": "石油加工主要利用各成分什么不同（　）",
      "options": [
        "密度",
        "沸点",
        "颜色",
        "溶解性"
      ],
      "answer": "沸点",
      "explanation": "分馏利用沸点不同。"
    },
    {
      "id": "jc-fuel-energy-p2",
      "kpId": "jc-fuel-energy",
      "stem": "下列属于新能源的是（　）",
      "options": [
        "煤",
        "太阳能",
        "石油",
        "天然气"
      ],
      "answer": "太阳能",
      "explanation": "太阳能是新能源。"
    },
    {
      "id": "jc-metal-p1",
      "kpId": "jc-metal",
      "stem": "铜不能与稀盐酸反应是因为铜（　）",
      "options": [
        "太硬",
        "排在氢后",
        "密度大",
        "不导电"
      ],
      "answer": "排在氢后",
      "explanation": "氢后金属不置换酸中氢。"
    },
    {
      "id": "jc-metal-p2",
      "kpId": "jc-metal",
      "stem": "黄铜是铜锌合金，合金的硬度一般比纯金属（　）",
      "options": [
        "小",
        "大",
        "相同",
        "无法判断"
      ],
      "answer": "大",
      "explanation": "合金硬度大、熔点低。"
    },
    {
      "id": "jc-metal-reaction-p1",
      "kpId": "jc-metal-reaction",
      "stem": "铝制品耐腐蚀是因为表面形成（　）",
      "options": [
        "铁锈",
        "致密氧化铝薄膜",
        "铜绿",
        "油污"
      ],
      "answer": "致密氧化铝薄膜",
      "explanation": "氧化铝薄膜保护内部。"
    },
    {
      "id": "jc-metal-reaction-p2",
      "kpId": "jc-metal-reaction",
      "stem": "炼铁高炉中还原氧化铁的是（　）",
      "options": [
        "碳",
        "一氧化碳",
        "氧气",
        "二氧化碳"
      ],
      "answer": "一氧化碳",
      "explanation": "CO 还原氧化铁。"
    },
    {
      "id": "jc-solution-p1",
      "kpId": "jc-solution",
      "stem": "溶液一定是（　）",
      "options": [
        "无色的",
        "混合物",
        "纯净物",
        "液体"
      ],
      "answer": "混合物",
      "explanation": "溶液是混合物，可以有色。"
    },
    {
      "id": "jc-solution-p2",
      "kpId": "jc-solution",
      "stem": "氢氧化钠溶于水温度（　）",
      "options": [
        "降低",
        "升高",
        "不变",
        "先降后升"
      ],
      "answer": "升高",
      "explanation": "氢氧化钠溶解温度升高。"
    },
    {
      "id": "jc-solubility-p1",
      "kpId": "jc-solubility",
      "stem": "气体溶解度随温度升高而（　）",
      "options": [
        "增大",
        "减小",
        "不变",
        "先增后减"
      ],
      "answer": "减小",
      "explanation": "气体溶解度随温度升高减小、随压强增大增大。"
    },
    {
      "id": "jc-solubility-p2",
      "kpId": "jc-solubility",
      "stem": "饱和溶液降温后（　）",
      "options": [
        "一定析出晶体",
        "不一定，看溶解度变化",
        "一定变不饱和",
        "质量不变"
      ],
      "answer": "不一定，看溶解度变化",
      "explanation": "溶解度随温度降低减小才析出。"
    },
    {
      "id": "jc-concentration-p1",
      "kpId": "jc-concentration",
      "stem": "溶质质量分数公式分母是（　）",
      "options": [
        "溶剂质量",
        "溶液质量",
        "溶质质量",
        "水质量"
      ],
      "answer": "溶液质量",
      "explanation": "分母是溶液质量。"
    },
    {
      "id": "jc-concentration-p2",
      "kpId": "jc-concentration",
      "stem": "配制溶液时量筒量水仰视读数，配出溶液浓度（　）",
      "options": [
        "偏大",
        "偏小",
        "不变",
        "无法判断"
      ],
      "answer": "偏小",
      "explanation": "仰视实际水量偏多，浓度偏小。"
    },
    {
      "id": "jc-acid-base-p1",
      "kpId": "jc-acid-base",
      "stem": "能使无色酚酞变红的溶液是（　）",
      "options": [
        "酸性",
        "碱性",
        "中性",
        "盐溶液"
      ],
      "answer": "碱性",
      "explanation": "酚酞遇碱变红。"
    },
    {
      "id": "jc-acid-base-p2",
      "kpId": "jc-acid-base",
      "stem": "胃液中含有的酸是（　）",
      "options": [
        "硫酸",
        "盐酸",
        "硝酸",
        "醋酸"
      ],
      "answer": "盐酸",
      "explanation": "胃酸主要成分盐酸。"
    },
    {
      "id": "jc-ph-neutralization-p1",
      "kpId": "jc-ph-neutralization",
      "stem": "pH 试纸使用时能不能先用水润湿？（　）",
      "options": [
        "能",
        "不能，会使结果不准",
        "看情况",
        "必须润湿"
      ],
      "answer": "不能，会使结果不准",
      "explanation": "润湿会稀释待测液。"
    },
    {
      "id": "jc-ph-neutralization-p2",
      "kpId": "jc-ph-neutralization",
      "stem": "中和反应属于（　）",
      "options": [
        "化合反应",
        "分解反应",
        "复分解反应",
        "置换反应"
      ],
      "answer": "复分解反应",
      "explanation": "酸碱中和是复分解反应。"
    },
    {
      "id": "jc-salt-p1",
      "kpId": "jc-salt",
      "stem": "食盐的主要成分是（　）",
      "options": [
        "碳酸钠",
        "氯化钠",
        "碳酸钙",
        "硫酸铜"
      ],
      "answer": "氯化钠",
      "explanation": "食盐主要成分氯化钠。"
    },
    {
      "id": "jc-salt-p2",
      "kpId": "jc-salt",
      "stem": "碳酸钠俗称（　）",
      "options": [
        "烧碱",
        "纯碱",
        "熟石灰",
        "生石灰"
      ],
      "answer": "纯碱",
      "explanation": "碳酸钠俗称纯碱、苏打；烧碱是氢氧化钠。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "jc-dd-change",
      "kpId": "jc-change",
      "title": "物理变化与化学变化",
      "formula": "化学变化：有新物质生成",
      "definition": "有没有新物质生成是分界线；物质分类见[[jc-dd-classify|物质分类]]。",
      "why": "化学变化中分子破裂重组生成新分子，所以有新物质；物理变化分子本身不变。",
      "example": "水结冰是物理变化，水电解是化学变化。",
      "misconception": "发光放热不一定是化学变化，如电灯发光。"
    },
    {
      "id": "jc-dd-classify",
      "kpId": "jc-salt",
      "title": "物质分类：混合物、单质、化合物、氧化物、酸碱盐",
      "formula": "氧化物：两种元素、一种是氧",
      "definition": "先分混合物与纯净物，纯净物再分单质与化合物；酸、碱、盐的性质见[[jc-dd-acidbase|酸碱通性]]。",
      "why": "分类依据是组成：元素种数和离子构成决定类别与性质。",
      "example": "空气混合物、氧气单质、水是化合物也是氧化物、NaCl 是盐。",
      "misconception": "含氧的化合物不一定是氧化物，如 KMnO₄ 含三种元素。"
    },
    {
      "id": "jc-dd-safety",
      "kpId": "jc-lab-safety",
      "title": "实验安全红线",
      "formula": "酸入水；灯帽盖灭；扇闻气味",
      "definition": "安全操作是所有实验的前提，制取气体见[[jc-dd-gasprep|气体制取]]。",
      "why": "浓硫酸稀释放大量热，水入酸会沸腾飞溅；吹灭酒精灯可能引燃灯内蒸气。",
      "example": "稀释浓硫酸：酸沿器壁慢慢倒入水并不断搅拌。",
      "misconception": "剩余药品不能放回原瓶，也不能随意丢弃。"
    },
    {
      "id": "jc-dd-gasprep",
      "kpId": "jc-oxygen-prep",
      "title": "氧气与二氧化碳的制取",
      "formula": "O₂：2H₂O₂ —MnO₂→ 2H₂O+O₂↑；CO₂：CaCO₃+2HCl=CaCl₂+H₂O+CO₂↑",
      "definition": "选药品看反应速率与纯度，收集看密度与溶解性，操作安全见[[jc-dd-safety|实验安全]]。",
      "why": "排水法要求气体不易溶于水；向上排空气法要求密度比空气大。",
      "example": "氧气排水法收集较纯；二氧化碳向上排空气法，燃着木条瓶口验满。",
      "misconception": "制 CO₂ 不能用稀硫酸（生成微溶硫酸钙成膜）也不能用浓盐酸（挥发不纯）。"
    },
    {
      "id": "jc-dd-atom",
      "kpId": "jc-molecule-atom",
      "title": "分子、原子与元素",
      "formula": "质子数决定元素种类",
      "definition": "分子保持化学性质，原子是化学变化最小粒子；元素是质子数相同一类原子的总称，离子与化合价见[[jc-dd-valence|化合价]]。",
      "why": "化学变化中原子不破裂，所以元素种类和原子数目不变，这是[[jc-dd-conservation|质量守恒]]的微观原因。",
      "example": "水与过氧化氢元素相同、分子不同，性质不同。",
      "misconception": "原子不一定比分子小，如氢原子比氧分子小但比氢分子小。"
    },
    {
      "id": "jc-dd-valence",
      "kpId": "jc-ion-valence",
      "title": "化合价与化学式书写",
      "formula": "化合物中化合价代数和为零",
      "definition": "正价在前、负价在后，交叉约简写化学式；相对分子质量计算见[[jc-dd-mr|相对分子质量]]。",
      "why": "化合物整体不带电，所以正负化合价代数和为零。",
      "example": "Al +3、O −2 写成 Al₂O₃；Mg +2、Cl −1 写成 MgCl₂。",
      "misconception": "原子团如碳酸根要整体看价，CO₃²⁻ 为 −2 价。"
    },
    {
      "id": "jc-dd-mr",
      "kpId": "jc-formula",
      "title": "相对分子质量与元素质量分数",
      "formula": "Mr = 各原子相对原子质量之和",
      "definition": "化学式给出原子个数，乘相对原子质量求和；方程式计算的质量比由此而来，见[[jc-dd-eqcalc|方程式计算]]。",
      "why": "相对原子质量以碳-12 为标准，分子质量是各原子质量之和。",
      "example": "CaCO₃ 的 Mr=100，钙质量分数 40%。",
      "misconception": "元素质量比要乘原子个数，如水中氢氧比 1∶8 不是 1∶16。"
    },
    {
      "id": "jc-dd-conservation",
      "kpId": "jc-conservation",
      "title": "质量守恒定律",
      "formula": "反应前后原子种类、数目、质量不变",
      "definition": "参加反应物质总质量等于生成物质总质量，微观原因见[[jc-dd-atom|分子原子]]，配平应用见[[jc-dd-balance|方程式配平]]。",
      "why": "原子只是重新组合，种类数目质量都不变，总质量守恒。",
      "example": "3 g 碳与 8 g 氧气恰好反应生成 11 g 二氧化碳。",
      "misconception": "敞口反应固体质量减少不违背守恒，要算逸出气体。"
    },
    {
      "id": "jc-dd-balance",
      "kpId": "jc-equation-balance",
      "title": "化学方程式配平",
      "formula": "每种原子反应前后个数相等",
      "definition": "配平只能改计量数不能改化学式，依据[[jc-dd-conservation|质量守恒]]，计算应用见[[jc-dd-eqcalc|方程式计算]]。",
      "why": "原子个数相等才能保证质量守恒。",
      "example": "CH₄+2O₂ —点燃→ CO₂+2H₂O，先配碳氢再配氧。",
      "misconception": "别忘条件和↑↓符号；生成物中有气体且反应物无气体才标↑。"
    },
    {
      "id": "jc-dd-eqcalc",
      "kpId": "jc-equation-calc",
      "title": "根据方程式计算",
      "formula": "质量比 = 相对分子质量 × 计量数之比",
      "definition": "按恒定质量比列比例，代入纯净物质量；相对分子质量见[[jc-dd-mr|Mr 计算]]，配平见[[jc-dd-balance|配平]]。",
      "why": "方程式中各物质质量比恒定，已知一种可求另一种。",
      "example": "10 g 碳酸钙生成二氧化碳 4.4 g；含杂质先算纯物质。",
      "misconception": "溶液或混合物质量不能直接代入。"
    },
    {
      "id": "jc-dd-solution",
      "kpId": "jc-concentration",
      "title": "溶液、溶解度与质量分数",
      "formula": "质量分数 = 溶质 / 溶液；稀释溶质不变",
      "definition": "溶解度讲最多能溶多少，质量分数讲实际浓度；配制与稀释都抓溶质质量不变。",
      "why": "稀释只加溶剂，溶质质量守恒，所以前后溶质相等列式。",
      "example": "100 g 20% 盐酸稀释到 10% 需加水 100 g。",
      "misconception": "饱和溶液不一定浓，浓溶液不一定饱和；分母是溶液不是溶剂。"
    },
    {
      "id": "jc-dd-acidbase",
      "kpId": "jc-acid-base",
      "title": "酸碱通性、pH 与中和",
      "formula": "酸含 H⁺，碱含 OH⁻；pH<7 酸性",
      "definition": "酸碱通性源于 H⁺ 与 OH⁻；中和生成盐和水，分类见[[jc-dd-classify|物质分类]]。",
      "why": "不同酸都含 H⁺ 所以性质相似；中和实质 H⁺+OH⁻=H₂O。",
      "example": "熟石灰改良酸性土壤、氢氧化铝中和胃酸。",
      "misconception": "pH 试纸不能用水润湿；酸雨界限 pH<5.6 不是 <7。"
    }
  ]
};
