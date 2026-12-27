// 初中生物题库（七、八年级上下册，人教版目录对齐）：细胞、人体、遗传、生态为重。
// 合法说明：仅对齐人教版教材目录（年级/学期/单元），知识点讲解、题目、探针、深挖节点均为自研，
// 不复制教材原文、插图与课后题。结构：{subject, stage, knowledgePoints, questions, probes, deepdiveNodes}。
// choice 题 answer 为选项原文；fill/solve 题 options 为空数组、answer 为参考答案。
// deepdiveNodes 正文 [[节点id|显示文字]] 为可点击深挖引用。

export const JUNIOR_BIOLOGY = {
  "subject": "生物",
  "stage": "初中",
  "knowledgePoints": [
    {
      "id": "jb-cell",
      "name": "细胞的结构与功能",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第二单元 生物体的结构层次",
      "prerequisites": [],
      "summary": "细胞是生物体结构和功能的基本单位；植物细胞有细胞壁、叶绿体、液泡，动物细胞没有；细胞核是遗传信息库。",
      "formula": "植物细胞特有：细胞壁、叶绿体、液泡",
      "examFreq": 5
    },
    {
      "id": "jb-cell-life",
      "name": "细胞的生活：膜、能量转换与细胞核",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第二单元 生物体的结构层次",
      "prerequisites": [
        "jb-cell"
      ],
      "summary": "细胞膜控制物质进出；叶绿体把光能变化学能，线粒体分解有机物释放能量；细胞核控制生物发育和遗传。",
      "formula": "叶绿体：光能→化学能；线粒体：化学能→生命活动能量",
      "examFreq": 5
    },
    {
      "id": "jb-division",
      "name": "细胞分裂、分化与结构层次",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第二单元 生物体的结构层次",
      "prerequisites": [
        "jb-cell-life"
      ],
      "summary": "细胞分裂时染色体复制后平均分配，新细胞遗传物质相同；分化形成组织；动物体结构层次：细胞→组织→器官→系统→动物体。",
      "formula": "动物体：细胞→组织→器官→系统→个体；植物体无系统",
      "examFreq": 4
    },
    {
      "id": "jb-plant-body",
      "name": "被子植物的一生",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第三单元 生物圈中的绿色植物",
      "prerequisites": [],
      "summary": "种子萌发需适宜温度、一定水分、充足空气和完整活胚；传粉受精后子房发育成果实，胚珠发育成种子。",
      "formula": "子房→果实；胚珠→种子；受精卵→胚",
      "examFreq": 5
    },
    {
      "id": "jb-photosynthesis",
      "name": "光合作用",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第三单元 生物圈中的绿色植物",
      "prerequisites": [
        "jb-cell-life"
      ],
      "summary": "绿色植物在叶绿体中利用光能，把二氧化碳和水合成有机物并释放氧气；光合作用维持碳氧平衡。",
      "formula": "二氧化碳 + 水 —光能/叶绿体→ 有机物（淀粉）+ 氧气",
      "examFreq": 5
    },
    {
      "id": "jb-plant-respiration",
      "name": "呼吸作用与蒸腾作用",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第三单元 生物圈中的绿色植物",
      "prerequisites": [
        "jb-photosynthesis"
      ],
      "summary": "呼吸作用分解有机物释放能量，全天进行、主要在线粒体；蒸腾作用拉动水分和无机盐向上运输、降低叶面温度。",
      "formula": "有机物 + 氧气 → 二氧化碳 + 水 + 能量",
      "examFreq": 5
    },
    {
      "id": "jb-ecosystem",
      "name": "生态系统与生物圈",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第一单元 生物和生物圈",
      "prerequisites": [],
      "summary": "生态系统由生物部分和非生物部分组成；生产者、消费者、分解者缺一不可；能量沿食物链单向流动、逐级递减。",
      "formula": "食物链起点是生产者；能量流动单向、逐级递减",
      "examFreq": 5
    },
    {
      "id": "jb-nutrition",
      "name": "人体的营养与消化",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元 生物圈中的人",
      "prerequisites": [],
      "summary": "淀粉在口腔初步消化，蛋白质在胃初步消化，脂肪在小肠被胆汁乳化；小肠是消化吸收的主要场所。",
      "formula": "小肠：消化和吸收的主要场所",
      "examFreq": 5
    },
    {
      "id": "jb-circulation",
      "name": "血液、血管与心脏",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元 生物圈中的人",
      "prerequisites": [
        "jb-nutrition"
      ],
      "summary": "红细胞运输氧，白细胞防御，血小板凝血；动脉离心、静脉回心、毛细血管交换；心脏四腔，左心室壁最厚。",
      "formula": "体循环：左心室→全身→右心房；肺循环：右心室→肺→左心房",
      "examFreq": 5
    },
    {
      "id": "jb-breathing",
      "name": "人体的呼吸",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元 生物圈中的人",
      "prerequisites": [
        "jb-circulation"
      ],
      "summary": "肺是呼吸系统主要器官，肺泡与血液之间通过扩散进行气体交换；吸气时膈肌收缩、胸廓扩大。",
      "formula": "吸气：膈肌收缩、胸腔扩大、肺扩张",
      "examFreq": 4
    },
    {
      "id": "jb-excretion",
      "name": "尿液的形成与排泄",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元 生物圈中的人",
      "prerequisites": [
        "jb-circulation"
      ],
      "summary": "肾是形成尿液的器官，肾单位是基本单位；肾小球过滤、肾小管重吸收形成尿液。",
      "formula": "原尿经肾小球过滤；尿液经肾小管重吸收后形成",
      "examFreq": 5
    },
    {
      "id": "jb-nervous",
      "name": "神经调节与反射",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元 生物圈中的人",
      "prerequisites": [],
      "summary": "神经系统结构功能基本单位是神经元；反射弧由感受器、传入神经、神经中枢、传出神经、效应器组成。",
      "formula": "反射弧五部分，缺一不可",
      "examFreq": 5
    },
    {
      "id": "jb-hormone",
      "name": "激素调节",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元 生物圈中的人",
      "prerequisites": [
        "jb-nervous"
      ],
      "summary": "胰岛素降低血糖，甲状腺激素促进生长发育，生长激素由垂体分泌；神经调节和激素调节共同协调生命活动。",
      "formula": "胰岛素↓血糖；甲状腺激素促发育；生长激素促生长",
      "examFreq": 4
    },
    {
      "id": "jb-animal-move",
      "name": "动物的运动",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第五单元 生物圈中的其他生物",
      "prerequisites": [],
      "summary": "运动系统由骨、关节、肌肉组成；骨骼肌收缩牵拉骨绕关节活动；关节软骨和滑液减少摩擦。",
      "formula": "骨起杠杆作用，关节起支点作用，肌肉提供动力",
      "examFreq": 4
    },
    {
      "id": "jb-behavior",
      "name": "动物的行为",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第五单元 生物圈中的其他生物",
      "prerequisites": [
        "jb-animal-move"
      ],
      "summary": "先天性行为由遗传物质决定，学习行为在遗传基础上通过经验获得；社会行为有明确分工和信息交流。",
      "formula": "先天性：遗传决定；学习：经验获得",
      "examFreq": 3
    },
    {
      "id": "jb-microbe",
      "name": "细菌、真菌和病毒",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第五单元 生物圈中的其他生物",
      "prerequisites": [
        "jb-cell"
      ],
      "summary": "细菌无成形细胞核、分裂生殖；真菌有细胞核、孢子生殖；病毒无细胞结构、只能寄生在活细胞中。",
      "formula": "细菌无成形核；真菌有核；病毒无细胞结构",
      "examFreq": 5
    },
    {
      "id": "jb-reproduction",
      "name": "生物的生殖和发育",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第七单元 生物圈中生命的延续和发展",
      "prerequisites": [],
      "summary": "昆虫有完全变态和不完全变态，两栖动物变态发育；植物无性生殖有扦插、嫁接、组织培养，能保持母本优良性状。",
      "formula": "无性生殖：保持母本性状；有性生殖：产生变异",
      "examFreq": 4
    },
    {
      "id": "jb-heredity",
      "name": "基因控制生物的性状与显隐性",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第七单元 生物圈中生命的延续和发展",
      "prerequisites": [
        "jb-cell-life"
      ],
      "summary": "性状由基因控制，基因是 DNA 上有遗传效应的片段；显性基因控制显性性状，隐性性状只在 aa 时表现。",
      "formula": "AA、Aa 表现显性；aa 表现隐性；Aa×Aa 后代显隐比约 3∶1",
      "examFreq": 5
    },
    {
      "id": "jb-sex-variation",
      "name": "性别决定与生物的变异",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第七单元 生物圈中生命的延续和发展",
      "prerequisites": [
        "jb-heredity"
      ],
      "summary": "女性性染色体 XX、男性 XY，生男生女机会均等；变异分可遗传变异和不可遗传变异。",
      "formula": "XX 女性，XY 男性；生男生女各约 50%",
      "examFreq": 5
    },
    {
      "id": "jb-evolution",
      "name": "生命起源与生物的进化",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第七单元 生物圈中生命的延续和发展",
      "prerequisites": [
        "jb-heredity"
      ],
      "summary": "化石是进化最直接证据；自然选择学说核心是适者生存；生物进化总趋势由简单到复杂、由低等到高等。",
      "formula": "自然选择：适者生存、不适者淘汰",
      "examFreq": 4
    },
    {
      "id": "jb-immunity",
      "name": "传染病与免疫",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第八单元 健康地生活",
      "prerequisites": [
        "jb-microbe"
      ],
      "summary": "传染病流行需传染源、传播途径、易感人群三环节；免疫分非特异性免疫和特异性免疫，疫苗使人体产生抗体。",
      "formula": "传染病三环节；疫苗→抗体→特异性免疫",
      "examFreq": 5
    },
    {
      "id": "jb-health",
      "name": "用药、急救与健康生活",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第八单元 健康地生活",
      "prerequisites": [
        "jb-immunity"
      ],
      "summary": "处方药凭医师处方购买，非处方药标 OTC；动脉出血在近心端止血；健康包括身体、心理和社会适应良好。",
      "formula": "动脉出血：近心端止血；静脉出血：远心端止血",
      "examFreq": 3
    },
    {
      "id": "jb-classification",
      "name": "生物的分类与多样性保护",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第六单元 生物的多样性及其保护",
      "prerequisites": [],
      "summary": "分类等级界门纲目科属种，种是最基本单位；生物多样性包括基因、物种、生态系统多样性，保护以就地保护为主。",
      "formula": "界门纲目科属种，种最基本；等级越小共同特征越多",
      "examFreq": 4
    },
    {
      "id": "jb-environment",
      "name": "生物与环境、人类活动的影响",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第一单元 生物和生物圈",
      "prerequisites": [
        "jb-ecosystem"
      ],
      "summary": "生物既适应环境又影响环境；生物圈是地球上所有生物与其环境的总和；人类活动对生态环境影响最大。",
      "formula": "生物圈范围：大气圈底部、水圈大部、岩石圈表面",
      "examFreq": 3
    }
  ],
  "questions": [
    {
      "id": "jb-cell-q1",
      "kpId": "jb-cell",
      "type": "choice",
      "difficulty": 1,
      "stem": "植物细胞特有、动物细胞没有的结构是（　）",
      "options": [
        "细胞膜",
        "细胞质",
        "叶绿体",
        "细胞核"
      ],
      "answer": "叶绿体",
      "explanation": "叶绿体、细胞壁、液泡是植物细胞特有。",
      "rootCauseHint": "植物特有壁绿泡。"
    },
    {
      "id": "jb-cell-q2",
      "kpId": "jb-cell",
      "type": "choice",
      "difficulty": 2,
      "stem": "细胞的遗传信息库是（　）",
      "options": [
        "细胞膜",
        "细胞质",
        "细胞核",
        "线粒体"
      ],
      "answer": "细胞核",
      "explanation": "细胞核内有 DNA，是遗传信息库。",
      "rootCauseHint": "核管遗传。"
    },
    {
      "id": "jb-cell-q3",
      "kpId": "jb-cell",
      "type": "choice",
      "difficulty": 2,
      "stem": "用显微镜观察时，物像在视野左上方，要移到中央应把玻片向（　）",
      "options": [
        "右下方",
        "左上方",
        "左下方",
        "右上方"
      ],
      "answer": "左上方",
      "explanation": "物像偏哪边玻片向哪边移：左上方。",
      "rootCauseHint": "偏哪移哪。"
    },
    {
      "id": "jb-cell-q4",
      "kpId": "jb-cell",
      "type": "fill",
      "difficulty": 2,
      "stem": "细胞是生物体____和____的基本单位。",
      "options": [],
      "answer": "结构；功能",
      "explanation": "除病毒外，生物都由细胞构成。",
      "rootCauseHint": "结构功能基本单位。"
    },
    {
      "id": "jb-cell-q5",
      "kpId": "jb-cell",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较洋葱表皮细胞和人的口腔上皮细胞：共同结构有哪些？洋葱细胞特有的有哪些？",
      "options": [],
      "answer": "共同：细胞膜、细胞质、细胞核；洋葱特有：细胞壁、液泡（无叶绿体，因表皮细胞不见光）",
      "explanation": "两者都有膜质核；洋葱表皮细胞有细胞壁和液泡，但不见光不含叶绿体。",
      "rootCauseHint": "表皮细胞无叶绿体。"
    },
    {
      "id": "jb-cell-life-q1",
      "kpId": "jb-cell-life",
      "type": "choice",
      "difficulty": 1,
      "stem": "控制物质进出细胞的结构是（　）",
      "options": [
        "细胞壁",
        "细胞膜",
        "细胞核",
        "液泡"
      ],
      "answer": "细胞膜",
      "explanation": "细胞膜控制物质进出。",
      "rootCauseHint": "膜管进出。"
    },
    {
      "id": "jb-cell-life-q2",
      "kpId": "jb-cell-life",
      "type": "choice",
      "difficulty": 2,
      "stem": "为细胞生命活动提供能量的主要场所是（　）",
      "options": [
        "叶绿体",
        "线粒体",
        "细胞核",
        "液泡"
      ],
      "answer": "线粒体",
      "explanation": "线粒体分解有机物释放能量，是动力车间。",
      "rootCauseHint": "线粒体供能。"
    },
    {
      "id": "jb-cell-life-q3",
      "kpId": "jb-cell-life",
      "type": "choice",
      "difficulty": 2,
      "stem": "叶绿体中进行的能量转换是（　）",
      "options": [
        "化学能变光能",
        "光能变化学能",
        "化学能变热能",
        "光能变电能"
      ],
      "answer": "光能变化学能",
      "explanation": "光合作用把光能储存在有机物中。",
      "rootCauseHint": "叶绿体储能。"
    },
    {
      "id": "jb-cell-life-q4",
      "kpId": "jb-cell-life",
      "type": "fill",
      "difficulty": 2,
      "stem": "细胞中的能量转换器是____和____。",
      "options": [],
      "answer": "叶绿体；线粒体",
      "explanation": "叶绿体储能、线粒体放能。",
      "rootCauseHint": "绿储线放。"
    },
    {
      "id": "jb-cell-life-q5",
      "kpId": "jb-cell-life",
      "type": "solve",
      "difficulty": 3,
      "stem": "克隆羊多莉的长相像提供细胞核的母羊还是提供去核卵细胞的母羊？说明什么？",
      "options": [],
      "answer": "像提供细胞核的母羊；说明细胞核控制生物的发育和遗传",
      "explanation": "遗传信息在细胞核中，多莉性状由供核母羊决定。",
      "rootCauseHint": "核定性状。"
    },
    {
      "id": "jb-division-q1",
      "kpId": "jb-division",
      "type": "choice",
      "difficulty": 1,
      "stem": "细胞分化的结果是形成（　）",
      "options": [
        "新细胞",
        "组织",
        "器官",
        "系统"
      ],
      "answer": "组织",
      "explanation": "分化形成形态结构功能不同的细胞群即组织。",
      "rootCauseHint": "分化成组织。"
    },
    {
      "id": "jb-division-q2",
      "kpId": "jb-division",
      "type": "choice",
      "difficulty": 2,
      "stem": "细胞分裂后，新细胞与原细胞相比染色体（　）",
      "options": [
        "减半",
        "加倍",
        "形态数目相同",
        "消失"
      ],
      "answer": "形态数目相同",
      "explanation": "染色体复制后平均分配，新细胞遗传物质相同。",
      "rootCauseHint": "分裂染色体不变。"
    },
    {
      "id": "jb-division-q3",
      "kpId": "jb-division",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列属于器官的是（　）",
      "options": [
        "血液",
        "心脏",
        "神经元",
        "肌肉组织"
      ],
      "answer": "心脏",
      "explanation": "心脏由多种组织构成，是器官；血液是结缔组织。",
      "rootCauseHint": "器官多组织。"
    },
    {
      "id": "jb-division-q4",
      "kpId": "jb-division",
      "type": "fill",
      "difficulty": 2,
      "stem": "动物体的结构层次是：细胞→____→____→系统→动物体。",
      "options": [],
      "answer": "组织；器官",
      "explanation": "植物体没有系统这一层次。",
      "rootCauseHint": "植物无系统。"
    },
    {
      "id": "jb-division-q5",
      "kpId": "jb-division",
      "type": "solve",
      "difficulty": 3,
      "stem": "一粒种子长成大树，靠细胞的哪些变化？分别起什么作用？",
      "options": [],
      "answer": "细胞分裂使细胞数目增多，细胞生长使体积增大，细胞分化形成不同组织",
      "explanation": "分裂增数、生长增体、分化成组织，共同使生物体长大。",
      "rootCauseHint": "分裂生长分化。"
    },
    {
      "id": "jb-plant-body-q1",
      "kpId": "jb-plant-body",
      "type": "choice",
      "difficulty": 1,
      "stem": "种子萌发不需要的外界条件是（　）",
      "options": [
        "适宜温度",
        "一定水分",
        "充足空气",
        "阳光"
      ],
      "answer": "阳光",
      "explanation": "萌发需温度水分空气，阳光不是必需。",
      "rootCauseHint": "萌发不要光。"
    },
    {
      "id": "jb-plant-body-q2",
      "kpId": "jb-plant-body",
      "type": "choice",
      "difficulty": 2,
      "stem": "桃子的果肉和种子分别由什么发育而来（　）",
      "options": [
        "子房壁、胚珠",
        "胚珠、子房壁",
        "子房、胚珠",
        "花瓣、胚珠"
      ],
      "answer": "子房壁、胚珠",
      "explanation": "子房壁发育成果皮，胚珠发育成种子。",
      "rootCauseHint": "房壁果皮珠种子。"
    },
    {
      "id": "jb-plant-body-q3",
      "kpId": "jb-plant-body",
      "type": "choice",
      "difficulty": 2,
      "stem": "植物根尖吸收水分的主要部位是（　）",
      "options": [
        "根冠",
        "分生区",
        "伸长区",
        "成熟区"
      ],
      "answer": "成熟区",
      "explanation": "成熟区有大量根毛，吸收水分无机盐。",
      "rootCauseHint": "成熟区根毛吸收。"
    },
    {
      "id": "jb-plant-body-q4",
      "kpId": "jb-plant-body",
      "type": "fill",
      "difficulty": 2,
      "stem": "受精完成后，____发育成果实，____发育成种子。",
      "options": [],
      "answer": "子房；胚珠",
      "explanation": "子房成果实，胚珠成种子。",
      "rootCauseHint": "子房果胚珠种。"
    },
    {
      "id": "jb-plant-body-q5",
      "kpId": "jb-plant-body",
      "type": "solve",
      "difficulty": 3,
      "stem": "把大米种到地里不能发芽，为什么？种子萌发自身需要什么条件？",
      "options": [],
      "answer": "大米胚已破坏（只剩胚乳）；种子萌发需要完整且活的胚、度过休眠期",
      "explanation": "胚是新植物幼体，胚不完整或死亡不能萌发。",
      "rootCauseHint": "胚活完整才发芽。"
    },
    {
      "id": "jb-photosynthesis-q1",
      "kpId": "jb-photosynthesis",
      "type": "choice",
      "difficulty": 1,
      "stem": "光合作用的场所是（　）",
      "options": [
        "线粒体",
        "叶绿体",
        "细胞核",
        "液泡"
      ],
      "answer": "叶绿体",
      "explanation": "叶绿体是光合作用场所。",
      "rootCauseHint": "绿体光合。"
    },
    {
      "id": "jb-photosynthesis-q2",
      "kpId": "jb-photosynthesis",
      "type": "choice",
      "difficulty": 2,
      "stem": "验证光合作用产生淀粉，滴加的试剂是（　）",
      "options": [
        "酒精",
        "碘液",
        "石灰水",
        "肥皂水"
      ],
      "answer": "碘液",
      "explanation": "淀粉遇碘变蓝。",
      "rootCauseHint": "淀粉遇碘蓝。"
    },
    {
      "id": "jb-photosynthesis-q3",
      "kpId": "jb-photosynthesis",
      "type": "choice",
      "difficulty": 2,
      "stem": "光合作用实验前把植物暗处理一昼夜，目的是（　）",
      "options": [
        "消耗叶片中原有淀粉",
        "让植物休息",
        "增加水分",
        "提高温度"
      ],
      "answer": "消耗叶片中原有淀粉",
      "explanation": "耗尽原有淀粉，排除干扰。",
      "rootCauseHint": "暗处理耗淀粉。"
    },
    {
      "id": "jb-photosynthesis-q4",
      "kpId": "jb-photosynthesis",
      "type": "fill",
      "difficulty": 2,
      "stem": "光合作用的原料是____和____，产物是____和____。",
      "options": [],
      "answer": "二氧化碳；水；有机物（淀粉）；氧气",
      "explanation": "光合作用方程式两原料两产物。",
      "rootCauseHint": "碳水进，有机氧出。"
    },
    {
      "id": "jb-photosynthesis-q5",
      "kpId": "jb-photosynthesis",
      "type": "solve",
      "difficulty": 3,
      "stem": "写出光合作用的反应式，并说明它对维持大气碳氧平衡的作用。",
      "options": [],
      "answer": "二氧化碳+水 —光能/叶绿体→ 有机物+氧气；吸收二氧化碳放出氧气，维持碳氧平衡",
      "explanation": "光合作用消耗 CO₂ 产生 O₂，与呼吸作用、燃烧相对平衡。",
      "rootCauseHint": "吸碳放氧。"
    },
    {
      "id": "jb-plant-respiration-q1",
      "kpId": "jb-plant-respiration",
      "type": "choice",
      "difficulty": 1,
      "stem": "呼吸作用的主要场所是（　）",
      "options": [
        "叶绿体",
        "线粒体",
        "细胞壁",
        "液泡"
      ],
      "answer": "线粒体",
      "explanation": "呼吸作用主要在线粒体进行。",
      "rootCauseHint": "线粒体呼吸。"
    },
    {
      "id": "jb-plant-respiration-q2",
      "kpId": "jb-plant-respiration",
      "type": "choice",
      "difficulty": 2,
      "stem": "植物蒸腾作用的意义不包括（　）",
      "options": [
        "拉动水分运输",
        "降低叶面温度",
        "制造有机物",
        "促进无机盐运输"
      ],
      "answer": "制造有机物",
      "explanation": "制造有机物是光合作用；蒸腾拉水降温。",
      "rootCauseHint": "蒸腾拉水降温。"
    },
    {
      "id": "jb-plant-respiration-q3",
      "kpId": "jb-plant-respiration",
      "type": "choice",
      "difficulty": 3,
      "stem": "把新鲜菠菜密封一夜，第二天打开袋子气体能使石灰水变浑浊，说明植物呼吸作用产生（　）",
      "options": [
        "氧气",
        "二氧化碳",
        "水蒸气",
        "有机物"
      ],
      "answer": "二氧化碳",
      "explanation": "呼吸作用分解有机物产生二氧化碳。",
      "rootCauseHint": "呼吸放二氧化碳。"
    },
    {
      "id": "jb-plant-respiration-q4",
      "kpId": "jb-plant-respiration",
      "type": "fill",
      "difficulty": 2,
      "stem": "呼吸作用的反应式：____+氧气→____+水+____。",
      "options": [],
      "answer": "有机物；二氧化碳；能量",
      "explanation": "呼吸作用分解有机物释放能量。",
      "rootCauseHint": "有机加氧放碳能。"
    },
    {
      "id": "jb-plant-respiration-q5",
      "kpId": "jb-plant-respiration",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较光合作用与呼吸作用在条件、场所、物质和能量变化上的区别。",
      "options": [],
      "answer": "光合需光、叶绿体、合成有机物储能；呼吸全天、线粒体、分解有机物放能",
      "explanation": "两者方向相反：光合储能合成，呼吸放能分解，相互依存。",
      "rootCauseHint": "光合合呼吸分。"
    },
    {
      "id": "jb-ecosystem-q1",
      "kpId": "jb-ecosystem",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列属于生态系统的是（　）",
      "options": [
        "一棵树",
        "一片森林",
        "森林里所有动物",
        "一群蚂蚁"
      ],
      "answer": "一片森林",
      "explanation": "生态系统包括生物和环境，一片森林符合。",
      "rootCauseHint": "生态系统含环境。"
    },
    {
      "id": "jb-ecosystem-q2",
      "kpId": "jb-ecosystem",
      "type": "choice",
      "difficulty": 2,
      "stem": "食物链“草→兔→狐”中，狐是（　）",
      "options": [
        "生产者",
        "初级消费者",
        "次级消费者",
        "分解者"
      ],
      "answer": "次级消费者",
      "explanation": "草生产者、兔初级消费者、狐次级消费者。",
      "rootCauseHint": "数消费者级别。"
    },
    {
      "id": "jb-ecosystem-q3",
      "kpId": "jb-ecosystem",
      "type": "choice",
      "difficulty": 2,
      "stem": "生态系统中能量流动的特点是（　）",
      "options": [
        "循环流动",
        "单向流动逐级递减",
        "双向流动",
        "不流动"
      ],
      "answer": "单向流动逐级递减",
      "explanation": "能量单向流动逐级递减，物质循环流动。",
      "rootCauseHint": "能量单向递减。"
    },
    {
      "id": "jb-ecosystem-q4",
      "kpId": "jb-ecosystem",
      "type": "fill",
      "difficulty": 2,
      "stem": "生态系统的生物部分包括生产者、____和____。",
      "options": [],
      "answer": "消费者；分解者",
      "explanation": "三者与非生物部分构成生态系统。",
      "rootCauseHint": "产消分三者。"
    },
    {
      "id": "jb-ecosystem-q5",
      "kpId": "jb-ecosystem",
      "type": "solve",
      "difficulty": 3,
      "stem": "草原上兔子大量减少，草和狐的数量会怎样变化？说明生态系统有什么能力？",
      "options": [],
      "answer": "草增多、狐减少；生态系统有一定的自动调节能力，但这种能力有一定限度",
      "explanation": "食物链相互制约，生态系统能自我调节但限度有限。",
      "rootCauseHint": "调节有限度。"
    },
    {
      "id": "jb-nutrition-q1",
      "kpId": "jb-nutrition",
      "type": "choice",
      "difficulty": 1,
      "stem": "淀粉开始消化的部位是（　）",
      "options": [
        "胃",
        "小肠",
        "口腔",
        "大肠"
      ],
      "answer": "口腔",
      "explanation": "唾液淀粉酶在口腔初步消化淀粉。",
      "rootCauseHint": "淀粉口腔始。"
    },
    {
      "id": "jb-nutrition-q2",
      "kpId": "jb-nutrition",
      "type": "choice",
      "difficulty": 2,
      "stem": "消化吸收的主要场所是（　）",
      "options": [
        "胃",
        "小肠",
        "大肠",
        "口腔"
      ],
      "answer": "小肠",
      "explanation": "小肠长、有绒毛、消化液多，是主要场所。",
      "rootCauseHint": "小肠主消化吸收。"
    },
    {
      "id": "jb-nutrition-q3",
      "kpId": "jb-nutrition",
      "type": "choice",
      "difficulty": 2,
      "stem": "缺乏维生素 C 会患（　）",
      "options": [
        "夜盲症",
        "坏血病",
        "佝偻病",
        "贫血"
      ],
      "answer": "坏血病",
      "explanation": "缺维 C 坏血病，缺维 A 夜盲，缺维 D 佝偻。",
      "rootCauseHint": "C 坏血 A 夜盲。"
    },
    {
      "id": "jb-nutrition-q4",
      "kpId": "jb-nutrition",
      "type": "fill",
      "difficulty": 2,
      "stem": "胆汁由____分泌，能____脂肪（填作用），但不含消化酶。",
      "options": [],
      "answer": "肝脏；乳化",
      "explanation": "胆汁乳化脂肪成小颗粒，增大与酶接触面积。",
      "rootCauseHint": "胆汁乳化无酶。"
    },
    {
      "id": "jb-nutrition-q5",
      "kpId": "jb-nutrition",
      "type": "solve",
      "difficulty": 3,
      "stem": "一块肥肉在消化道中最终被消化成什么？依次经过哪些主要消化液作用？",
      "options": [],
      "answer": "最终消化成甘油和脂肪酸；胆汁乳化后，胰液和肠液中的脂肪酶将其分解",
      "explanation": "脂肪在小肠经胆汁乳化、脂肪酶分解为甘油和脂肪酸。",
      "rootCauseHint": "脂肪小肠终消化。"
    },
    {
      "id": "jb-circulation-q1",
      "kpId": "jb-circulation",
      "type": "choice",
      "difficulty": 1,
      "stem": "运输氧气的主要血细胞是（　）",
      "options": [
        "白细胞",
        "红细胞",
        "血小板",
        "血浆"
      ],
      "answer": "红细胞",
      "explanation": "红细胞含血红蛋白运输氧。",
      "rootCauseHint": "红细胞运氧。"
    },
    {
      "id": "jb-circulation-q2",
      "kpId": "jb-circulation",
      "type": "choice",
      "difficulty": 2,
      "stem": "心脏四腔中壁最厚的是（　）",
      "options": [
        "左心房",
        "右心房",
        "左心室",
        "右心室"
      ],
      "answer": "左心室",
      "explanation": "左心室输送血液到全身，壁最厚。",
      "rootCauseHint": "左室壁最厚。"
    },
    {
      "id": "jb-circulation-q3",
      "kpId": "jb-circulation",
      "type": "choice",
      "difficulty": 3,
      "stem": "体循环中血液成分的变化是（　）",
      "options": [
        "静脉血变动脉血",
        "动脉血变静脉血",
        "不变",
        "氧气增多"
      ],
      "answer": "动脉血变静脉血",
      "explanation": "体循环组织细胞耗氧产二氧化碳，动脉血变静脉血。",
      "rootCauseHint": "体循环耗氧。"
    },
    {
      "id": "jb-circulation-q4",
      "kpId": "jb-circulation",
      "type": "fill",
      "difficulty": 2,
      "stem": "输血应以输____型血为原则；O 型血可少量输给其他血型的人。",
      "options": [],
      "answer": "同",
      "explanation": "同型输血最安全。",
      "rootCauseHint": "输血同型。"
    },
    {
      "id": "jb-circulation-q5",
      "kpId": "jb-circulation",
      "type": "solve",
      "difficulty": 3,
      "stem": "小明手臂静脉注射药物，药物最先到达心脏的哪个腔？简述路径。",
      "options": [],
      "answer": "右心房；药物经静脉→上腔静脉→右心房",
      "explanation": "静脉血回流到右心房。",
      "rootCauseHint": "静脉回右房。"
    },
    {
      "id": "jb-breathing-q1",
      "kpId": "jb-breathing",
      "type": "choice",
      "difficulty": 1,
      "stem": "呼吸系统的主要器官是（　）",
      "options": [
        "鼻",
        "气管",
        "肺",
        "膈"
      ],
      "answer": "肺",
      "explanation": "肺是气体交换场所，主要器官。",
      "rootCauseHint": "肺主呼吸。"
    },
    {
      "id": "jb-breathing-q2",
      "kpId": "jb-breathing",
      "type": "choice",
      "difficulty": 2,
      "stem": "肺泡适于气体交换的特点不包括（　）",
      "options": [
        "数目多",
        "壁薄",
        "外包毛细血管",
        "有软骨支撑"
      ],
      "answer": "有软骨支撑",
      "explanation": "肺泡数目多壁薄血管多；软骨是气管特点。",
      "rootCauseHint": "肺泡多薄血管。"
    },
    {
      "id": "jb-breathing-q3",
      "kpId": "jb-breathing",
      "type": "choice",
      "difficulty": 2,
      "stem": "吸气时膈肌的状态是（　）",
      "options": [
        "舒张上升",
        "收缩下降",
        "不变",
        "先升后降"
      ],
      "answer": "收缩下降",
      "explanation": "吸气膈肌收缩下降，胸腔扩大。",
      "rootCauseHint": "吸气膈下降。"
    },
    {
      "id": "jb-breathing-q4",
      "kpId": "jb-breathing",
      "type": "fill",
      "difficulty": 2,
      "stem": "人体呼出的气体与吸入空气相比，____减少、____增多。",
      "options": [],
      "answer": "氧气；二氧化碳",
      "explanation": "组织细胞呼吸耗氧产二氧化碳。",
      "rootCauseHint": "呼出氧少碳多。"
    },
    {
      "id": "jb-breathing-q5",
      "kpId": "jb-breathing",
      "type": "solve",
      "difficulty": 3,
      "stem": "氧气从肺泡进入血液、再到组织细胞，靠什么方式移动？为什么能这样移动？",
      "options": [],
      "answer": "扩散作用；肺泡中氧浓度高于血液、血液中高于组织细胞，气体由高浓度向低浓度扩散",
      "explanation": "气体交换靠扩散，方向由浓度差决定。",
      "rootCauseHint": "气体扩散看浓度。"
    },
    {
      "id": "jb-excretion-q1",
      "kpId": "jb-excretion",
      "type": "choice",
      "difficulty": 1,
      "stem": "形成尿液的器官是（　）",
      "options": [
        "肝脏",
        "肾脏",
        "膀胱",
        "输尿管"
      ],
      "answer": "肾脏",
      "explanation": "肾形成尿液，膀胱储存。",
      "rootCauseHint": "肾造尿膀胱存。"
    },
    {
      "id": "jb-excretion-q2",
      "kpId": "jb-excretion",
      "type": "choice",
      "difficulty": 2,
      "stem": "肾单位的组成是（　）",
      "options": [
        "肾小球、肾小囊、肾小管",
        "肾皮质、肾髓质",
        "输尿管、膀胱",
        "肾动脉、肾静脉"
      ],
      "answer": "肾小球、肾小囊、肾小管",
      "explanation": "肾单位由肾小球、肾小囊、肾小管组成。",
      "rootCauseHint": "球囊管成单位。"
    },
    {
      "id": "jb-excretion-q3",
      "kpId": "jb-excretion",
      "type": "choice",
      "difficulty": 3,
      "stem": "健康人尿液中不含葡萄糖，是因为（　）",
      "options": [
        "肾小球不过滤葡萄糖",
        "肾小管重吸收了全部葡萄糖",
        "葡萄糖被分解",
        "血液无葡萄糖"
      ],
      "answer": "肾小管重吸收了全部葡萄糖",
      "explanation": "原尿中葡萄糖被肾小管全部重吸收。",
      "rootCauseHint": "葡萄糖全重吸收。"
    },
    {
      "id": "jb-excretion-q4",
      "kpId": "jb-excretion",
      "type": "fill",
      "difficulty": 2,
      "stem": "尿液形成包括肾小球的____作用和肾小管的____作用。",
      "options": [],
      "answer": "过滤；重吸收",
      "explanation": "先过滤成原尿，再重吸收成尿液。",
      "rootCauseHint": "过滤加重吸收。"
    },
    {
      "id": "jb-excretion-q5",
      "kpId": "jb-excretion",
      "type": "solve",
      "difficulty": 3,
      "stem": "某人尿液中出现蛋白质和红细胞，病变部位可能在哪里？为什么？",
      "options": [],
      "answer": "肾小球；肾小球病变通透性增大，大分子蛋白质和血细胞被过滤到原尿中",
      "explanation": "正常肾小球不滤过蛋白质和血细胞。",
      "rootCauseHint": "尿蛋白查肾小球。"
    },
    {
      "id": "jb-nervous-q1",
      "kpId": "jb-nervous",
      "type": "choice",
      "difficulty": 1,
      "stem": "神经系统结构和功能的基本单位是（　）",
      "options": [
        "神经纤维",
        "神经元",
        "反射弧",
        "大脑"
      ],
      "answer": "神经元",
      "explanation": "神经元是神经系统基本单位。",
      "rootCauseHint": "神经元基本单位。"
    },
    {
      "id": "jb-nervous-q2",
      "kpId": "jb-nervous",
      "type": "choice",
      "difficulty": 2,
      "stem": "膝跳反射的神经中枢位于（　）",
      "options": [
        "大脑",
        "小脑",
        "脊髓",
        "脑干"
      ],
      "answer": "脊髓",
      "explanation": "膝跳反射是简单反射，中枢在脊髓。",
      "rootCauseHint": "膝跳中枢脊髓。"
    },
    {
      "id": "jb-nervous-q3",
      "kpId": "jb-nervous",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列属于条件反射的是（　）",
      "options": [
        "眨眼反射",
        "望梅止渴",
        "缩手反射",
        "排尿反射"
      ],
      "answer": "望梅止渴",
      "explanation": "望梅止渴是后天学习形成的条件反射。",
      "rootCauseHint": "望梅止渴条件反射。"
    },
    {
      "id": "jb-nervous-q4",
      "kpId": "jb-nervous",
      "type": "fill",
      "difficulty": 2,
      "stem": "反射弧的组成依次是感受器、____、神经中枢、____、效应器。",
      "options": [],
      "answer": "传入神经；传出神经",
      "explanation": "反射弧五部分缺一反射不能完成。",
      "rootCauseHint": "传入传出别颠倒。"
    },
    {
      "id": "jb-nervous-q5",
      "kpId": "jb-nervous",
      "type": "solve",
      "difficulty": 3,
      "stem": "手摸到烫东西先缩手后感到烫，为什么？这有什么意义？",
      "options": [],
      "answer": "缩手反射中枢在脊髓，路径短先完成；痛觉传到大脑皮层较慢；先缩手可避免烫伤加重",
      "explanation": "脊髓反射快，大脑感知慢，保护身体。",
      "rootCauseHint": "先缩后痛护身体。"
    },
    {
      "id": "jb-hormone-q1",
      "kpId": "jb-hormone",
      "type": "choice",
      "difficulty": 1,
      "stem": "胰岛素分泌不足会患（　）",
      "options": [
        "侏儒症",
        "糖尿病",
        "巨人症",
        "呆小症"
      ],
      "answer": "糖尿病",
      "explanation": "胰岛素不足血糖高，患糖尿病。",
      "rootCauseHint": "胰岛素治糖尿病。"
    },
    {
      "id": "jb-hormone-q2",
      "kpId": "jb-hormone",
      "type": "choice",
      "difficulty": 2,
      "stem": "幼年甲状腺激素分泌不足会患（　）",
      "options": [
        "侏儒症",
        "呆小症",
        "巨人症",
        "糖尿病"
      ],
      "answer": "呆小症",
      "explanation": "甲状腺激素促发育，幼年不足患呆小症（智力低下）。",
      "rootCauseHint": "甲状腺呆小症。"
    },
    {
      "id": "jb-hormone-q3",
      "kpId": "jb-hormone",
      "type": "choice",
      "difficulty": 2,
      "stem": "生长激素由哪个腺体分泌（　）",
      "options": [
        "甲状腺",
        "垂体",
        "胰岛",
        "肾上腺"
      ],
      "answer": "垂体",
      "explanation": "垂体分泌生长激素。",
      "rootCauseHint": "垂体生长激素。"
    },
    {
      "id": "jb-hormone-q4",
      "kpId": "jb-hormone",
      "type": "fill",
      "difficulty": 2,
      "stem": "人体生命活动主要受____调节，也受____调节的影响。",
      "options": [],
      "answer": "神经系统；激素",
      "explanation": "神经调节为主，激素调节为辅。",
      "rootCauseHint": "神经主激素辅。"
    },
    {
      "id": "jb-hormone-q5",
      "kpId": "jb-hormone",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较侏儒症和呆小症：病因和智力表现有何不同？",
      "options": [],
      "answer": "侏儒症幼年生长激素不足，智力正常；呆小症幼年甲状腺激素不足，智力低下",
      "explanation": "两者都身材矮小，但智力不同。",
      "rootCauseHint": "侏儒智正呆小智低。"
    },
    {
      "id": "jb-animal-move-q1",
      "kpId": "jb-animal-move",
      "type": "choice",
      "difficulty": 1,
      "stem": "运动系统不包括（　）",
      "options": [
        "骨",
        "关节",
        "肌肉",
        "神经"
      ],
      "answer": "神经",
      "explanation": "运动系统由骨关节肌肉组成，神经起调节作用。",
      "rootCauseHint": "骨关节肌肉。"
    },
    {
      "id": "jb-animal-move-q2",
      "kpId": "jb-animal-move",
      "type": "choice",
      "difficulty": 2,
      "stem": "屈肘时肱二头肌和肱三头肌状态是（　）",
      "options": [
        "都收缩",
        "都舒张",
        "二头肌收缩三头肌舒张",
        "二头肌舒张三头肌收缩"
      ],
      "answer": "二头肌收缩三头肌舒张",
      "explanation": "屈肘肱二头肌收缩、肱三头肌舒张。",
      "rootCauseHint": "屈肘二缩三舒。"
    },
    {
      "id": "jb-animal-move-q3",
      "kpId": "jb-animal-move",
      "type": "choice",
      "difficulty": 2,
      "stem": "关节中减少摩擦的结构是（　）",
      "options": [
        "关节囊",
        "关节软骨和滑液",
        "韧带",
        "关节头"
      ],
      "answer": "关节软骨和滑液",
      "explanation": "软骨和滑液减少骨间摩擦。",
      "rootCauseHint": "软骨滑液减摩擦。"
    },
    {
      "id": "jb-animal-move-q4",
      "kpId": "jb-animal-move",
      "type": "fill",
      "difficulty": 2,
      "stem": "骨骼肌由____和____组成，肌腱附着在相邻的骨上。",
      "options": [],
      "answer": "肌腹；肌腱",
      "explanation": "肌肉收缩牵拉骨绕关节活动。",
      "rootCauseHint": "肌腹肌腱。"
    },
    {
      "id": "jb-animal-move-q5",
      "kpId": "jb-animal-move",
      "type": "solve",
      "difficulty": 3,
      "stem": "为什么一块骨骼肌的两端要分别附着在不同的骨上？",
      "options": [],
      "answer": "肌肉收缩牵拉骨绕关节活动，若附着在同一块骨上无法产生运动",
      "explanation": "肌肉只能收缩牵拉，不能推，跨关节附着才能带动骨运动。",
      "rootCauseHint": "肌肉只拉不推。"
    },
    {
      "id": "jb-behavior-q1",
      "kpId": "jb-behavior",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列属于先天性行为的是（　）",
      "options": [
        "小狗算算术",
        "蜜蜂采蜜",
        "鹦鹉学舌",
        "黑猩猩钓白蚁"
      ],
      "answer": "蜜蜂采蜜",
      "explanation": "蜜蜂采蜜由遗传物质决定，是先天性行为。",
      "rootCauseHint": "采蜜先天。"
    },
    {
      "id": "jb-behavior-q2",
      "kpId": "jb-behavior",
      "type": "choice",
      "difficulty": 2,
      "stem": "学习行为的特点是（　）",
      "options": [
        "生来就有",
        "由经验获得",
        "与遗传无关",
        "不会遗忘"
      ],
      "answer": "由经验获得",
      "explanation": "学习行为在遗传基础上由生活经验获得。",
      "rootCauseHint": "学习靠经验。"
    },
    {
      "id": "jb-behavior-q3",
      "kpId": "jb-behavior",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列动物中具有社会行为的是（　）",
      "options": [
        "蝗虫",
        "蚂蚁",
        "鲫鱼",
        "青蛙"
      ],
      "answer": "蚂蚁",
      "explanation": "蚂蚁有分工和信息交流，是社会行为。",
      "rootCauseHint": "蚂蚁社会行为。"
    },
    {
      "id": "jb-behavior-q4",
      "kpId": "jb-behavior",
      "type": "fill",
      "difficulty": 2,
      "stem": "动物的行为可分为____行为和____行为。",
      "options": [],
      "answer": "先天性；学习",
      "explanation": "先天性遗传决定，学习后天获得。",
      "rootCauseHint": "先天与学习。"
    },
    {
      "id": "jb-behavior-q5",
      "kpId": "jb-behavior",
      "type": "solve",
      "difficulty": 3,
      "stem": "失去雏鸟的红雀喂养金鱼，属什么行为？对红雀生存有什么意义和局限？",
      "options": [],
      "answer": "先天性行为（育雏本能）；有利于繁衍后代，但不能适应环境变化",
      "explanation": "育雏本能由遗传决定，适应相对稳定的环境。",
      "rootCauseHint": "本能适应稳定环境。"
    },
    {
      "id": "jb-microbe-q1",
      "kpId": "jb-microbe",
      "type": "choice",
      "difficulty": 1,
      "stem": "细菌区别于真菌的主要结构特点是（　）",
      "options": [
        "无细胞壁",
        "无成形细胞核",
        "无细胞质",
        "无遗传物质"
      ],
      "answer": "无成形细胞核",
      "explanation": "细菌只有 DNA 集中区，无成形细胞核。",
      "rootCauseHint": "细菌无成形核。"
    },
    {
      "id": "jb-microbe-q2",
      "kpId": "jb-microbe",
      "type": "choice",
      "difficulty": 2,
      "stem": "病毒的生活方式是（　）",
      "options": [
        "腐生",
        "寄生在活细胞中",
        "自养",
        "分解有机物"
      ],
      "answer": "寄生在活细胞中",
      "explanation": "病毒无细胞结构，只能寄生在活细胞中。",
      "rootCauseHint": "病毒寄生。"
    },
    {
      "id": "jb-microbe-q3",
      "kpId": "jb-microbe",
      "type": "choice",
      "difficulty": 2,
      "stem": "制作馒头利用的微生物是（　）",
      "options": [
        "乳酸菌",
        "酵母菌",
        "醋酸菌",
        "青霉"
      ],
      "answer": "酵母菌",
      "explanation": "酵母菌发酵产生二氧化碳使面团膨松。",
      "rootCauseHint": "酵母发面。"
    },
    {
      "id": "jb-microbe-q4",
      "kpId": "jb-microbe",
      "type": "fill",
      "difficulty": 2,
      "stem": "细菌靠____生殖，真菌主要靠____生殖。",
      "options": [],
      "answer": "分裂；孢子",
      "explanation": "细菌分裂快，真菌产孢子。",
      "rootCauseHint": "细菌分裂真菌孢子。"
    },
    {
      "id": "jb-microbe-q5",
      "kpId": "jb-microbe",
      "type": "solve",
      "difficulty": 3,
      "stem": "为什么病毒不能独立生活？它由什么构成？",
      "options": [],
      "answer": "病毒无细胞结构，由蛋白质外壳和内部遗传物质构成，只能寄生在活细胞中靠宿主细胞繁殖",
      "explanation": "病毒结构简单，必须寄生。",
      "rootCauseHint": "病毒无细胞结构。"
    },
    {
      "id": "jb-reproduction-q1",
      "kpId": "jb-reproduction",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列昆虫发育属于完全变态的是（　）",
      "options": [
        "蝗虫",
        "蝴蝶",
        "蟋蟀",
        "螳螂"
      ],
      "answer": "蝴蝶",
      "explanation": "蝴蝶经卵幼虫蛹成虫，完全变态。",
      "rootCauseHint": "蝴蝶完全变态。"
    },
    {
      "id": "jb-reproduction-q2",
      "kpId": "jb-reproduction",
      "type": "choice",
      "difficulty": 2,
      "stem": "嫁接成功的关键是（　）",
      "options": [
        "接穗与砧木形成层紧密结合",
        "多浇水",
        "选粗枝条",
        "去掉叶子"
      ],
      "answer": "接穗与砧木形成层紧密结合",
      "explanation": "形成层结合才能愈合生长。",
      "rootCauseHint": "形成层对齐。"
    },
    {
      "id": "jb-reproduction-q3",
      "kpId": "jb-reproduction",
      "type": "choice",
      "difficulty": 2,
      "stem": "鸟卵中为胚胎发育提供主要营养的是（　）",
      "options": [
        "卵白",
        "卵黄",
        "卵壳",
        "气室"
      ],
      "answer": "卵黄",
      "explanation": "卵黄是主要营养物质。",
      "rootCauseHint": "卵黄供营养。"
    },
    {
      "id": "jb-reproduction-q4",
      "kpId": "jb-reproduction",
      "type": "fill",
      "difficulty": 2,
      "stem": "无性生殖的后代只具有____的遗传特性；有性生殖后代具有____的遗传特性。",
      "options": [],
      "answer": "母本（亲本）；双亲",
      "explanation": "无性保持母本优良性状。",
      "rootCauseHint": "无性保母本。"
    },
    {
      "id": "jb-reproduction-q5",
      "kpId": "jb-reproduction",
      "type": "solve",
      "difficulty": 3,
      "stem": "青蛙生殖发育有什么特点？这对环境有什么要求？",
      "options": [],
      "answer": "体外受精、变态发育（蝌蚪用鳃呼吸、水中生活）；生殖发育离不开水",
      "explanation": "两栖动物生殖发育在水中进行。",
      "rootCauseHint": "青蛙离不开水。"
    },
    {
      "id": "jb-heredity-q1",
      "kpId": "jb-heredity",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列属于相对性状的是（　）",
      "options": [
        "人的身高和体重",
        "豌豆的高茎和矮茎",
        "兔的白毛和狗的黑毛",
        "苹果的大小和颜色"
      ],
      "answer": "豌豆的高茎和矮茎",
      "explanation": "同种生物同一性状不同表现形式是相对性状。",
      "rootCauseHint": "同种同性状。"
    },
    {
      "id": "jb-heredity-q2",
      "kpId": "jb-heredity",
      "type": "choice",
      "difficulty": 2,
      "stem": "基因组成 Aa 的个体表现的性状是（　）",
      "options": [
        "隐性性状",
        "显性性状",
        "中间性状",
        "无法判断"
      ],
      "answer": "显性性状",
      "explanation": "Aa 中显性基因 A 控制显性性状表现。",
      "rootCauseHint": "Aa 显显性。"
    },
    {
      "id": "jb-heredity-q3",
      "kpId": "jb-heredity",
      "type": "choice",
      "difficulty": 3,
      "stem": "父母都是双眼皮（Aa×Aa），孩子是单眼皮的概率是（　）",
      "options": [
        "0",
        "25%",
        "50%",
        "75%"
      ],
      "answer": "25%",
      "explanation": "Aa×Aa 后代 aa 占 1/4，单眼皮概率 25%。",
      "rootCauseHint": "Aa 杂交四分之一隐。"
    },
    {
      "id": "jb-heredity-q4",
      "kpId": "jb-heredity",
      "type": "fill",
      "difficulty": 2,
      "stem": "生物的性状是由____控制的；基因是____上有遗传效应的片段。",
      "options": [],
      "answer": "基因；DNA",
      "explanation": "染色体由 DNA 和蛋白质组成。",
      "rootCauseHint": "基因在 DNA 上。"
    },
    {
      "id": "jb-heredity-q5",
      "kpId": "jb-heredity",
      "type": "solve",
      "difficulty": 3,
      "stem": "一对双眼皮夫妇生了一个单眼皮孩子。判断双眼皮显隐性，并写出父母和孩子的基因组成。",
      "options": [],
      "answer": "双眼皮显性；父母都是 Aa，孩子 aa",
      "explanation": "亲代显性、子代出现隐性，说明双眼皮显性，父母均为杂合子。",
      "rootCauseHint": "无中生有为隐性。"
    },
    {
      "id": "jb-sex-variation-q1",
      "kpId": "jb-sex-variation",
      "type": "choice",
      "difficulty": 1,
      "stem": "男性体细胞中的性染色体组成是（　）",
      "options": [
        "XX",
        "XY",
        "X",
        "Y"
      ],
      "answer": "XY",
      "explanation": "女性 XX，男性 XY。",
      "rootCauseHint": "男 XY 女 XX。"
    },
    {
      "id": "jb-sex-variation-q2",
      "kpId": "jb-sex-variation",
      "type": "choice",
      "difficulty": 2,
      "stem": "生男生女主要取决于（　）",
      "options": [
        "母亲",
        "父亲提供的精子类型",
        "环境",
        "营养"
      ],
      "answer": "父亲提供的精子类型",
      "explanation": "含 X 或 Y 精子与卵细胞结合决定性别。",
      "rootCauseHint": "精子定性别。"
    },
    {
      "id": "jb-sex-variation-q3",
      "kpId": "jb-sex-variation",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列属于可遗传变异的是（　）",
      "options": [
        "晒黑的皮肤",
        "太空育种的辣椒",
        "营养不良长得矮",
        "锻炼出的肌肉"
      ],
      "answer": "太空育种的辣椒",
      "explanation": "太空育种遗传物质改变，可遗传。",
      "rootCauseHint": "遗传物质变才遗传。"
    },
    {
      "id": "jb-sex-variation-q4",
      "kpId": "jb-sex-variation",
      "type": "fill",
      "difficulty": 2,
      "stem": "正常女性卵细胞含____条染色体，其中性染色体是____。",
      "options": [],
      "answer": "23；X",
      "explanation": "生殖细胞染色体减半，卵细胞只含 X。",
      "rootCauseHint": "卵细胞 23 条 X。"
    },
    {
      "id": "jb-sex-variation-q5",
      "kpId": "jb-sex-variation",
      "type": "solve",
      "difficulty": 3,
      "stem": "一对夫妇生了一个男孩，他们再生一个孩子是女孩的概率是多少？为什么？",
      "options": [],
      "answer": "约 50%；每次受精含 X、Y 精子与卵细胞结合机会均等，与已生孩子性别无关",
      "explanation": "生男生女机会均等，每次独立。",
      "rootCauseHint": "每次各半。"
    },
    {
      "id": "jb-evolution-q1",
      "kpId": "jb-evolution",
      "type": "choice",
      "difficulty": 1,
      "stem": "研究生物进化最直接的证据是（　）",
      "options": [
        "比较解剖",
        "化石",
        "胚胎发育",
        "分子生物学"
      ],
      "answer": "化石",
      "explanation": "化石是进化最直接证据。",
      "rootCauseHint": "化石最直接。"
    },
    {
      "id": "jb-evolution-q2",
      "kpId": "jb-evolution",
      "type": "choice",
      "difficulty": 2,
      "stem": "自然选择学说的提出者是（　）",
      "options": [
        "拉马克",
        "达尔文",
        "孟德尔",
        "巴斯德"
      ],
      "answer": "达尔文",
      "explanation": "达尔文提出自然选择学说。",
      "rootCauseHint": "达尔文自然选择。"
    },
    {
      "id": "jb-evolution-q3",
      "kpId": "jb-evolution",
      "type": "choice",
      "difficulty": 2,
      "stem": "生物进化的总趋势不包括（　）",
      "options": [
        "简单到复杂",
        "低等到高等",
        "水生到陆生",
        "小型到大型"
      ],
      "answer": "小型到大型",
      "explanation": "总趋势简单到复杂、低等到高等、水生到陆生。",
      "rootCauseHint": "进化三趋势。"
    },
    {
      "id": "jb-evolution-q4",
      "kpId": "jb-evolution",
      "type": "fill",
      "difficulty": 2,
      "stem": "原始大气中没有____；米勒实验说明原始地球能形成____。",
      "options": [],
      "answer": "氧气；有机小分子（氨基酸等）",
      "explanation": "原始大气无氧气，闪电等提供能量合成有机物。",
      "rootCauseHint": "原始大气无氧。"
    },
    {
      "id": "jb-evolution-q5",
      "kpId": "jb-evolution",
      "type": "solve",
      "difficulty": 3,
      "stem": "用自然选择观点解释长颈鹿脖子长的原因。",
      "options": [],
      "answer": "祖先脖子有长有短变异，食物短缺时脖子长的能吃到高处树叶生存繁殖，逐代选择形成长脖子",
      "explanation": "变异在先、环境选择、适者生存遗传积累。",
      "rootCauseHint": "变异加选择。"
    },
    {
      "id": "jb-immunity-q1",
      "kpId": "jb-immunity",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列属于传染源的是（　）",
      "options": [
        "患流感的病人",
        "流感病毒",
        "飞沫",
        "健康儿童"
      ],
      "answer": "患流感的病人",
      "explanation": "传染源是能散播病原体的人或动物。",
      "rootCauseHint": "病人是传染源。"
    },
    {
      "id": "jb-immunity-q2",
      "kpId": "jb-immunity",
      "type": "choice",
      "difficulty": 2,
      "stem": "接种疫苗预防疾病属于（　）",
      "options": [
        "非特异性免疫",
        "特异性免疫",
        "切断传播途径",
        "消灭传染源"
      ],
      "answer": "特异性免疫",
      "explanation": "疫苗刺激产生抗体，是特异性免疫。",
      "rootCauseHint": "疫苗特异性免疫。"
    },
    {
      "id": "jb-immunity-q3",
      "kpId": "jb-immunity",
      "type": "choice",
      "difficulty": 2,
      "stem": "皮肤和黏膜的屏障作用属于（　）",
      "options": [
        "特异性免疫",
        "非特异性免疫第一道防线",
        "第二道防线",
        "第三道防线"
      ],
      "answer": "非特异性免疫第一道防线",
      "explanation": "皮肤黏膜是第一道防线，非特异性。",
      "rootCauseHint": "皮肤第一道。"
    },
    {
      "id": "jb-immunity-q4",
      "kpId": "jb-immunity",
      "type": "fill",
      "difficulty": 2,
      "stem": "传染病流行的三个基本环节是____、____和易感人群。",
      "options": [],
      "answer": "传染源；传播途径",
      "explanation": "切断任一环节可控制流行。",
      "rootCauseHint": "三环节缺一不可。"
    },
    {
      "id": "jb-immunity-q5",
      "kpId": "jb-immunity",
      "type": "solve",
      "difficulty": 3,
      "stem": "为什么患过水痘的人一般不再患水痘？这属于哪种免疫？",
      "options": [],
      "answer": "体内产生了抵抗水痘病毒的抗体并长期存留；特异性免疫",
      "explanation": "抗体只对特定病原体起作用。",
      "rootCauseHint": "抗体特异性。"
    },
    {
      "id": "jb-health-q1",
      "kpId": "jb-health",
      "type": "choice",
      "difficulty": 1,
      "stem": "非处方药的标志是（　）",
      "options": [
        "Rx",
        "OTC",
        "SOS",
        "DNA"
      ],
      "answer": "OTC",
      "explanation": "OTC 是非处方药标志。",
      "rootCauseHint": "OTC 非处方。"
    },
    {
      "id": "jb-health-q2",
      "kpId": "jb-health",
      "type": "choice",
      "difficulty": 2,
      "stem": "动脉出血的止血部位是（　）",
      "options": [
        "伤口远心端",
        "伤口近心端",
        "伤口处任意",
        "不用止血"
      ],
      "answer": "伤口近心端",
      "explanation": "动脉血从心脏流出，近心端止血。",
      "rootCauseHint": "动脉近心止血。"
    },
    {
      "id": "jb-health-q3",
      "kpId": "jb-health",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列属于健康生活方式的是（　）",
      "options": [
        "熬夜打游戏",
        "合理膳食适量运动",
        "吸烟饮酒",
        "不吃早餐"
      ],
      "answer": "合理膳食适量运动",
      "explanation": "合理膳食、适量运动、规律作息是健康生活。",
      "rootCauseHint": "吃动平衡作息规律。"
    },
    {
      "id": "jb-health-q4",
      "kpId": "jb-health",
      "type": "fill",
      "difficulty": 2,
      "stem": "健康的含义包括身体健康、____健康和____良好。",
      "options": [],
      "answer": "心理；社会适应",
      "explanation": "健康不只是没病。",
      "rootCauseHint": "身心社三健康。"
    },
    {
      "id": "jb-health-q5",
      "kpId": "jb-health",
      "type": "solve",
      "difficulty": 3,
      "stem": "有人溺水被救上岸后呼吸心跳停止，应立即采取什么急救措施？顺序如何？",
      "options": [],
      "answer": "立即心肺复苏：先胸外心脏按压，后开放气道、人工呼吸，并拨打 120",
      "explanation": "心肺复苏先按压维持血液循环，再人工呼吸。",
      "rootCauseHint": "先按压后呼吸。"
    },
    {
      "id": "jb-classification-q1",
      "kpId": "jb-classification",
      "type": "choice",
      "difficulty": 1,
      "stem": "生物分类的最基本单位是（　）",
      "options": [
        "属",
        "种",
        "科",
        "目"
      ],
      "answer": "种",
      "explanation": "种是最基本分类单位。",
      "rootCauseHint": "种最基本。"
    },
    {
      "id": "jb-classification-q2",
      "kpId": "jb-classification",
      "type": "choice",
      "difficulty": 2,
      "stem": "分类等级越小，生物之间（　）",
      "options": [
        "共同特征越多",
        "共同特征越少",
        "亲缘越远",
        "差别越大"
      ],
      "answer": "共同特征越多",
      "explanation": "等级越小共同特征越多亲缘越近。",
      "rootCauseHint": "小等级多共同。"
    },
    {
      "id": "jb-classification-q3",
      "kpId": "jb-classification",
      "type": "choice",
      "difficulty": 2,
      "stem": "保护生物多样性最有效的措施是（　）",
      "options": [
        "迁地保护",
        "就地保护（建立自然保护区）",
        "法制管理",
        "宣传教育"
      ],
      "answer": "就地保护（建立自然保护区）",
      "explanation": "就地保护保护生态系统，最有效。",
      "rootCauseHint": "就地保护最有效。"
    },
    {
      "id": "jb-classification-q4",
      "kpId": "jb-classification",
      "type": "fill",
      "difficulty": 2,
      "stem": "生物多样性包括____多样性、____多样性和生态系统多样性。",
      "options": [],
      "answer": "基因（遗传）；物种",
      "explanation": "三个层次多样性。",
      "rootCauseHint": "基因物种生态。"
    },
    {
      "id": "jb-classification-q5",
      "kpId": "jb-classification",
      "type": "solve",
      "difficulty": 3,
      "stem": "大熊猫和熊同科不同属，狼和狗同属不同种。哪一对亲缘关系更近？为什么？",
      "options": [],
      "answer": "狼和狗更近；分类等级越小共同特征越多、亲缘越近，同属比同科等级小",
      "explanation": "属比科等级小。",
      "rootCauseHint": "等级小亲缘近。"
    },
    {
      "id": "jb-environment-q1",
      "kpId": "jb-environment",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列属于生物影响环境的是（　）",
      "options": [
        "沙漠骆驼尿少",
        "蚯蚓疏松土壤",
        "仙人掌叶变刺",
        "北极熊白毛"
      ],
      "answer": "蚯蚓疏松土壤",
      "explanation": "蚯蚓活动改良土壤，是生物影响环境。",
      "rootCauseHint": "蚯蚓改土。"
    },
    {
      "id": "jb-environment-q2",
      "kpId": "jb-environment",
      "type": "choice",
      "difficulty": 2,
      "stem": "生物圈的范围不包括（　）",
      "options": [
        "大气圈底部",
        "水圈大部",
        "岩石圈表面",
        "地心"
      ],
      "answer": "地心",
      "explanation": "生物圈是地球表面薄层，不含地心。",
      "rootCauseHint": "生物圈薄层。"
    },
    {
      "id": "jb-environment-q3",
      "kpId": "jb-environment",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列人类活动对环境有利的是（　）",
      "options": [
        "乱砍滥伐",
        "退耕还林",
        "排放污水",
        "过度放牧"
      ],
      "answer": "退耕还林",
      "explanation": "退耕还林恢复植被，保护环境。",
      "rootCauseHint": "退耕还林护环境。"
    },
    {
      "id": "jb-environment-q4",
      "kpId": "jb-environment",
      "type": "fill",
      "difficulty": 2,
      "stem": "生物既能____环境，也能____环境。",
      "options": [],
      "answer": "适应；影响",
      "explanation": "如骆驼适应沙漠、蚯蚓影响土壤。",
      "rootCauseHint": "适应又影响。"
    },
    {
      "id": "jb-environment-q5",
      "kpId": "jb-environment",
      "type": "solve",
      "difficulty": 3,
      "stem": "调查发现某湖泊鱼类大量死亡，藻类疯长。可能原因是什么？应采取什么措施？",
      "options": [],
      "answer": "生活污水含氮磷导致水体富营养化，藻类疯长耗氧鱼类死亡；控制污水排放、减少化肥使用",
      "explanation": "富营养化是主因，治源头。",
      "rootCauseHint": "富营养化耗氧。"
    }
  ],
  "probes": [
    {
      "id": "jb-cell-p1",
      "kpId": "jb-cell",
      "stem": "细胞壁的作用主要是（　）",
      "options": [
        "控制进出",
        "支持保护",
        "供能",
        "遗传"
      ],
      "answer": "支持保护",
      "explanation": "细胞壁支持保护。"
    },
    {
      "id": "jb-cell-p2",
      "kpId": "jb-cell",
      "stem": "液泡中含有的液体叫（　）",
      "options": [
        "细胞液",
        "血液",
        "组织液",
        "汗液"
      ],
      "answer": "细胞液",
      "explanation": "液泡内是细胞液。"
    },
    {
      "id": "jb-cell-life-p1",
      "kpId": "jb-cell-life",
      "stem": "线粒体被称作（　）",
      "options": [
        "能量转换站",
        "动力车间",
        "遗传信息库",
        "控制中心"
      ],
      "answer": "动力车间",
      "explanation": "线粒体是动力车间。"
    },
    {
      "id": "jb-cell-life-p2",
      "kpId": "jb-cell-life",
      "stem": "细胞膜能让有用物质进入、废物排出，说明它（　）",
      "options": [
        "全透过",
        "控制物质进出",
        "不透过",
        "只进不出"
      ],
      "answer": "控制物质进出",
      "explanation": "细胞膜选择性控制进出。"
    },
    {
      "id": "jb-division-p1",
      "kpId": "jb-division",
      "stem": "人体四种基本组织不包括（　）",
      "options": [
        "上皮组织",
        "肌肉组织",
        "保护组织",
        "神经组织"
      ],
      "answer": "保护组织",
      "explanation": "保护组织是植物组织。"
    },
    {
      "id": "jb-division-p2",
      "kpId": "jb-division",
      "stem": "细胞分裂中变化最明显的是（　）",
      "options": [
        "细胞壁",
        "染色体",
        "液泡",
        "细胞膜"
      ],
      "answer": "染色体",
      "explanation": "染色体复制均分。"
    },
    {
      "id": "jb-plant-body-p1",
      "kpId": "jb-plant-body",
      "stem": "花的主要结构是（　）",
      "options": [
        "花瓣",
        "雄蕊和雌蕊",
        "花萼",
        "花托"
      ],
      "answer": "雄蕊和雌蕊",
      "explanation": "雄蕊雌蕊与繁殖有关。"
    },
    {
      "id": "jb-plant-body-p2",
      "kpId": "jb-plant-body",
      "stem": "木本植物茎能逐年加粗靠（　）",
      "options": [
        "形成层",
        "韧皮部",
        "木质部",
        "髓"
      ],
      "answer": "形成层",
      "explanation": "形成层细胞分裂使茎加粗。"
    },
    {
      "id": "jb-photosynthesis-p1",
      "kpId": "jb-photosynthesis",
      "stem": "光合作用释放的氧气来自（　）",
      "options": [
        "二氧化碳",
        "水",
        "有机物",
        "空气"
      ],
      "answer": "水",
      "explanation": "氧气来自水分解。"
    },
    {
      "id": "jb-photosynthesis-p2",
      "kpId": "jb-photosynthesis",
      "stem": "大棚种植增施二氧化碳气肥是为了（　）",
      "options": [
        "降温",
        "增强光合作用",
        "杀虫",
        "保湿"
      ],
      "answer": "增强光合作用",
      "explanation": "二氧化碳是光合原料。"
    },
    {
      "id": "jb-plant-respiration-p1",
      "kpId": "jb-plant-respiration",
      "stem": "呼吸作用的实质是（　）",
      "options": [
        "合成有机物",
        "分解有机物释放能量",
        "吸收水分",
        "释放氧气"
      ],
      "answer": "分解有机物释放能量",
      "explanation": "呼吸分解放能。"
    },
    {
      "id": "jb-plant-respiration-p2",
      "kpId": "jb-plant-respiration",
      "stem": "叶片气孔的功能是（　）",
      "options": [
        "吸收水分",
        "气体交换和蒸腾失水门户",
        "制造有机物",
        "支持叶片"
      ],
      "answer": "气体交换和蒸腾失水门户",
      "explanation": "气孔是气体门户。"
    },
    {
      "id": "jb-ecosystem-p1",
      "kpId": "jb-ecosystem",
      "stem": "生态系统中的分解者主要是（　）",
      "options": [
        "绿色植物",
        "细菌真菌",
        "食草动物",
        "食肉动物"
      ],
      "answer": "细菌真菌",
      "explanation": "细菌真菌分解有机物。"
    },
    {
      "id": "jb-ecosystem-p2",
      "kpId": "jb-ecosystem",
      "stem": "食物链中数量最多的通常是（　）",
      "options": [
        "生产者",
        "初级消费者",
        "次级消费者",
        "顶级消费者"
      ],
      "answer": "生产者",
      "explanation": "能量递减，生产者最多。"
    },
    {
      "id": "jb-nutrition-p1",
      "kpId": "jb-nutrition",
      "stem": "人体最主要的供能物质是（　）",
      "options": [
        "蛋白质",
        "糖类",
        "脂肪",
        "维生素"
      ],
      "answer": "糖类",
      "explanation": "糖类主要供能。"
    },
    {
      "id": "jb-nutrition-p2",
      "kpId": "jb-nutrition",
      "stem": "缺铁易患（　）",
      "options": [
        "佝偻病",
        "贫血",
        "夜盲症",
        "坏血病"
      ],
      "answer": "贫血",
      "explanation": "铁是血红蛋白成分。"
    },
    {
      "id": "jb-circulation-p1",
      "kpId": "jb-circulation",
      "stem": "血小板的功能是（　）",
      "options": [
        "运氧",
        "防御",
        "止血凝血",
        "运营养"
      ],
      "answer": "止血凝血",
      "explanation": "血小板止血凝血。"
    },
    {
      "id": "jb-circulation-p2",
      "kpId": "jb-circulation",
      "stem": "静脉的特点是（　）",
      "options": [
        "管壁厚弹性大",
        "把血液送回心脏",
        "只分布体表",
        "流速最快"
      ],
      "answer": "把血液送回心脏",
      "explanation": "静脉回心。"
    },
    {
      "id": "jb-breathing-p1",
      "kpId": "jb-breathing",
      "stem": "气体交换的原理是（　）",
      "options": [
        "主动运输",
        "扩散作用",
        "呼吸运动",
        "渗透"
      ],
      "answer": "扩散作用",
      "explanation": "气体扩散交换。"
    },
    {
      "id": "jb-breathing-p2",
      "kpId": "jb-breathing",
      "stem": "痰形成的部位是（　）",
      "options": [
        "肺泡",
        "气管支气管",
        "鼻腔",
        "咽"
      ],
      "answer": "气管支气管",
      "explanation": "气管黏液粘灰尘成痰。"
    },
    {
      "id": "jb-excretion-p1",
      "kpId": "jb-excretion",
      "stem": "原尿与血浆相比不含（　）",
      "options": [
        "水",
        "葡萄糖",
        "大分子蛋白质",
        "无机盐"
      ],
      "answer": "大分子蛋白质",
      "explanation": "大分子蛋白质不被过滤。"
    },
    {
      "id": "jb-excretion-p2",
      "kpId": "jb-excretion",
      "stem": "膀胱的作用是（　）",
      "options": [
        "形成尿液",
        "暂时储存尿液",
        "输送尿液",
        "排出尿液"
      ],
      "answer": "暂时储存尿液",
      "explanation": "膀胱储尿。"
    },
    {
      "id": "jb-nervous-p1",
      "kpId": "jb-nervous",
      "stem": "大脑皮层是调节人体生命活动的（　）",
      "options": [
        "低级中枢",
        "最高级中枢",
        "反射弧",
        "感受器"
      ],
      "answer": "最高级中枢",
      "explanation": "大脑皮层最高级中枢。"
    },
    {
      "id": "jb-nervous-p2",
      "kpId": "jb-nervous",
      "stem": "小脑的主要功能是（　）",
      "options": [
        "呼吸心跳",
        "协调运动维持平衡",
        "视觉",
        "语言"
      ],
      "answer": "协调运动维持平衡",
      "explanation": "小脑协调平衡。"
    },
    {
      "id": "jb-hormone-p1",
      "kpId": "jb-hormone",
      "stem": "甲状腺激素分泌过多会患（　）",
      "options": [
        "呆小症",
        "甲亢",
        "糖尿病",
        "侏儒症"
      ],
      "answer": "甲亢",
      "explanation": "甲状腺激素过多甲亢。"
    },
    {
      "id": "jb-hormone-p2",
      "kpId": "jb-hormone",
      "stem": "内分泌腺的特点是分泌物直接进入（　）",
      "options": [
        "导管",
        "血液",
        "消化道",
        "体外"
      ],
      "answer": "血液",
      "explanation": "内分泌腺无导管入血。"
    },
    {
      "id": "jb-animal-move-p1",
      "kpId": "jb-animal-move",
      "stem": "关节的基本结构包括（　）",
      "options": [
        "关节面关节囊关节腔",
        "骨肌肉神经",
        "关节头关节窝韧带",
        "肌腹肌腱"
      ],
      "answer": "关节面关节囊关节腔",
      "explanation": "关节面囊腔三部分。"
    },
    {
      "id": "jb-animal-move-p2",
      "kpId": "jb-animal-move",
      "stem": "哺乳动物运动系统组成是（　）",
      "options": [
        "骨关节肌肉",
        "骨骼肌肉皮肤",
        "关节韧带神经",
        "骨血管肌肉"
      ],
      "answer": "骨关节肌肉",
      "explanation": "骨关节肌肉。"
    },
    {
      "id": "jb-behavior-p1",
      "kpId": "jb-behavior",
      "stem": "动物通讯的方式不包括（　）",
      "options": [
        "声音",
        "气味",
        "动作",
        "光合作用"
      ],
      "answer": "光合作用",
      "explanation": "声气味动作通讯。"
    },
    {
      "id": "jb-behavior-p2",
      "kpId": "jb-behavior",
      "stem": "学习行为越高等的动物（　）",
      "options": [
        "学习能力越强",
        "本能越多",
        "越不适应环境",
        "寿命越短"
      ],
      "answer": "学习能力越强",
      "explanation": "高等动物学习能力强。"
    },
    {
      "id": "jb-microbe-p1",
      "kpId": "jb-microbe",
      "stem": "乳酸菌用于制作（　）",
      "options": [
        "馒头",
        "酸奶",
        "醋",
        "酱油"
      ],
      "answer": "酸奶",
      "explanation": "乳酸菌制酸奶泡菜。"
    },
    {
      "id": "jb-microbe-p2",
      "kpId": "jb-microbe",
      "stem": "青霉素由哪种真菌产生（　）",
      "options": [
        "酵母菌",
        "青霉",
        "曲霉",
        "蘑菇"
      ],
      "answer": "青霉",
      "explanation": "青霉产生青霉素。"
    },
    {
      "id": "jb-reproduction-p1",
      "kpId": "jb-reproduction",
      "stem": "蝗虫发育过程是（　）",
      "options": [
        "卵幼虫蛹成虫",
        "卵若虫成虫",
        "卵蝌蚪成蛙",
        "卵幼虫成虫"
      ],
      "answer": "卵若虫成虫",
      "explanation": "蝗虫不完全变态。"
    },
    {
      "id": "jb-reproduction-p2",
      "kpId": "jb-reproduction",
      "stem": "组织培养属于（　）",
      "options": [
        "有性生殖",
        "无性生殖",
        "分裂生殖",
        "孢子生殖"
      ],
      "answer": "无性生殖",
      "explanation": "组织培养无性生殖。"
    },
    {
      "id": "jb-heredity-p1",
      "kpId": "jb-heredity",
      "stem": "染色体主要由什么组成（　）",
      "options": [
        "DNA 和蛋白质",
        "糖类脂肪",
        "水无机盐",
        "基因细胞膜"
      ],
      "answer": "DNA 和蛋白质",
      "explanation": "染色体 DNA 加蛋白质。"
    },
    {
      "id": "jb-heredity-p2",
      "kpId": "jb-heredity",
      "stem": "人的体细胞染色体数目是（　）",
      "options": [
        "23 条",
        "46 条",
        "22 对",
        "24 条"
      ],
      "answer": "46 条",
      "explanation": "体细胞 46 条 23 对。"
    },
    {
      "id": "jb-sex-variation-p1",
      "kpId": "jb-sex-variation",
      "stem": "变异的意义是（　）",
      "options": [
        "都有害",
        "为进化提供材料",
        "都可遗传",
        "与环境无关"
      ],
      "answer": "为进化提供材料",
      "explanation": "变异提供进化材料。"
    },
    {
      "id": "jb-sex-variation-p2",
      "kpId": "jb-sex-variation",
      "stem": "禁止近亲结婚的原因是（　）",
      "options": [
        "后代必患病",
        "隐性遗传病概率增加",
        "不符合习俗",
        "后代性别失衡"
      ],
      "answer": "隐性遗传病概率增加",
      "explanation": "近亲隐性致病基因相遇概率高。"
    },
    {
      "id": "jb-evolution-p1",
      "kpId": "jb-evolution",
      "stem": "始祖鸟化石证明鸟类可能由什么进化而来（　）",
      "options": [
        "哺乳类",
        "爬行类",
        "两栖类",
        "鱼类"
      ],
      "answer": "爬行类",
      "explanation": "始祖鸟兼具爬行鸟类特征。"
    },
    {
      "id": "jb-evolution-p2",
      "kpId": "jb-evolution",
      "stem": "生物进化的内因是（　）",
      "options": [
        "环境变化",
        "遗传变异",
        "自然选择",
        "生存斗争"
      ],
      "answer": "遗传变异",
      "explanation": "遗传变异是内因。"
    },
    {
      "id": "jb-immunity-p1",
      "kpId": "jb-immunity",
      "stem": "抗体是一种（　）",
      "options": [
        "细胞",
        "蛋白质",
        "病毒",
        "细菌"
      ],
      "answer": "蛋白质",
      "explanation": "抗体是免疫球蛋白。"
    },
    {
      "id": "jb-immunity-p2",
      "kpId": "jb-immunity",
      "stem": "艾滋病病毒主要破坏人体的（　）",
      "options": [
        "消化系统",
        "免疫系统",
        "呼吸系统",
        "神经系统"
      ],
      "answer": "免疫系统",
      "explanation": "HIV 破坏免疫系统。"
    },
    {
      "id": "jb-health-p1",
      "kpId": "jb-health",
      "stem": "吸烟主要危害（　）",
      "options": [
        "呼吸系统",
        "骨骼",
        "皮肤",
        "眼睛"
      ],
      "answer": "呼吸系统",
      "explanation": "烟草危害呼吸系统。"
    },
    {
      "id": "jb-health-p2",
      "kpId": "jb-health",
      "stem": "处方药必须凭什么购买（　）",
      "options": [
        "身份证",
        "医师处方",
        "医保卡",
        "说明书"
      ],
      "answer": "医师处方",
      "explanation": "处方药凭处方。"
    },
    {
      "id": "jb-classification-p1",
      "kpId": "jb-classification",
      "stem": "双名法由哪两部分组成（　）",
      "options": [
        "科名种名",
        "属名种加词",
        "界名门名",
        "纲名目名"
      ],
      "answer": "属名种加词",
      "explanation": "属名加种加词。"
    },
    {
      "id": "jb-classification-p2",
      "kpId": "jb-classification",
      "stem": "我国特有的珍稀动物是（　）",
      "options": [
        "袋鼠",
        "大熊猫",
        "企鹅",
        "北极熊"
      ],
      "answer": "大熊猫",
      "explanation": "大熊猫中国特有。"
    },
    {
      "id": "jb-environment-p1",
      "kpId": "jb-environment",
      "stem": "生物圈是最大的（　）",
      "options": [
        "种群",
        "生态系统",
        "群落",
        "生物个体"
      ],
      "answer": "生态系统",
      "explanation": "生物圈最大生态系统。"
    },
    {
      "id": "jb-environment-p2",
      "kpId": "jb-environment",
      "stem": "温室效应主要由哪种气体增多引起（　）",
      "options": [
        "氧气",
        "二氧化碳",
        "氮气",
        "臭氧"
      ],
      "answer": "二氧化碳",
      "explanation": "二氧化碳增多温室效应。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "jb-dd-cell",
      "kpId": "jb-cell",
      "title": "细胞结构与功能对应",
      "formula": "结构与功能相适应",
      "definition": "细胞膜控制进出、细胞核管遗传、线粒体供能、叶绿体光合；能量转换见[[jb-dd-energy|能量转换器]]。",
      "why": "每种结构承担特定功能，结构特点决定功能。",
      "example": "红细胞无核呈双面凹圆盘状，利于运输氧。",
      "misconception": "洋葱表皮细胞无叶绿体，不是所有植物细胞都有叶绿体。"
    },
    {
      "id": "jb-dd-energy",
      "kpId": "jb-cell-life",
      "title": "叶绿体与线粒体：能量转换器",
      "formula": "叶绿体储能，线粒体放能",
      "definition": "叶绿体光合储能、线粒体呼吸放能，两者关系见[[jb-dd-photo-resp|光合与呼吸]]，结构基础见[[jb-dd-cell|细胞结构]]。",
      "why": "生命活动需要能量，植物先储能再放能，动物直接放能。",
      "example": "植物细胞两种转换器都有，动物细胞只有线粒体。",
      "misconception": "线粒体不是植物特有，动植物细胞都有。"
    },
    {
      "id": "jb-dd-photo-resp",
      "kpId": "jb-photosynthesis",
      "title": "光合作用与呼吸作用",
      "formula": "光合：二氧化碳+水→有机物+氧气；呼吸：有机物+氧气→二氧化碳+水+能量",
      "definition": "两者物质能量变化相反、相互依存；场所见[[jb-dd-energy|能量转换器]]，生态意义见[[jb-dd-ecosystem|生态系统]]。",
      "why": "光合合成储能为呼吸提供原料，呼吸放能为光合提供能量。",
      "example": "白天光合强于呼吸释放氧气，夜晚只进行呼吸。",
      "misconception": "植物白天也进行呼吸作用，只是被光合掩盖。"
    },
    {
      "id": "jb-dd-ecosystem",
      "kpId": "jb-ecosystem",
      "title": "生态系统与食物链",
      "formula": "能量单向流动逐级递减，物质循环流动",
      "definition": "生产者消费者分解者与非生物部分构成生态系统；绿色植物作用见[[jb-dd-photo-resp|光合作用]]。",
      "why": "能量在传递中以热能散失不能循环，物质可被分解者归还环境循环。",
      "example": "草→兔→狐，狐获得能量最少数量最少。",
      "misconception": "食物链不写分解者和非生物部分，箭头指向捕食者。"
    },
    {
      "id": "jb-dd-digestion",
      "kpId": "jb-nutrition",
      "title": "消化与吸收",
      "formula": "小肠是消化吸收主要场所",
      "definition": "淀粉口腔始、蛋白质胃始、脂肪小肠终消化；吸收的营养经[[jb-dd-circulation|血液循环]]运往全身。",
      "why": "小肠长、绒毛多、消化液种类多，结构适应消化吸收功能。",
      "example": "胆汁乳化脂肪但不含消化酶。",
      "misconception": "胃能吸收少量水酒精，小肠吸收绝大部分营养。"
    },
    {
      "id": "jb-dd-circulation",
      "kpId": "jb-circulation",
      "title": "血液循环两条路线",
      "formula": "体循环动脉血变静脉血，肺循环静脉血变动脉血",
      "definition": "心脏四腔两循环同时进行；营养来源见[[jb-dd-digestion|消化吸收]]，气体交换见[[jb-dd-breathing|呼吸]]。",
      "why": "血液在全身毛细血管与组织交换，在肺毛细血管与肺泡交换。",
      "example": "左心室壁最厚，泵血到全身距离最远。",
      "misconception": "动脉里不一定流动脉血，如肺动脉流静脉血。"
    },
    {
      "id": "jb-dd-breathing",
      "kpId": "jb-breathing",
      "title": "肺泡气体交换",
      "formula": "气体扩散：高浓度→低浓度",
      "definition": "肺泡与血液、血液与组织细胞之间都靠扩散交换气体；运输靠[[jb-dd-circulation|血液循环]]。",
      "why": "浓度差是扩散动力，肺泡氧浓度高、二氧化碳浓度低。",
      "example": "呼出气氧减少二氧化碳增多。",
      "misconception": "呼吸运动是胸廓运动，气体交换是扩散，两者不同。"
    },
    {
      "id": "jb-dd-urine",
      "kpId": "jb-excretion",
      "title": "尿液形成：过滤与重吸收",
      "formula": "原尿无大分子蛋白质，尿液无葡萄糖",
      "definition": "肾小球过滤成原尿，肾小管重吸收有用物质成尿液；血液成分见[[jb-dd-circulation|血液]]。",
      "why": "过滤保留血细胞大分子蛋白，重吸收回收葡萄糖大部分水。",
      "example": "尿中出现蛋白质红细胞提示肾小球病变，出现葡萄糖提示肾小管或血糖问题。",
      "misconception": "原尿每天约 180 L，尿液约 1.5 L，差在重吸收。"
    },
    {
      "id": "jb-dd-reflex",
      "kpId": "jb-nervous",
      "title": "反射弧与条件反射",
      "formula": "反射弧五部分缺一不可",
      "definition": "简单反射中枢在脊髓，条件反射中枢在大脑皮层；激素调节配合见[[jb-dd-hormone|激素]]。",
      "why": "反射弧完整是反射发生结构基础，条件反射需大脑皮层参与。",
      "example": "缩手反射先于痛觉，望梅止渴是条件反射。",
      "misconception": "反射不等于应激性，植物无神经系统无反射。"
    },
    {
      "id": "jb-dd-hormone",
      "kpId": "jb-hormone",
      "title": "激素调节",
      "formula": "胰岛素降血糖，甲状腺激素促发育",
      "definition": "激素由内分泌腺分泌入血，量少作用大；与[[jb-dd-reflex|神经调节]]共同协调。",
      "why": "激素随血液运输到全身，作用于特定器官。",
      "example": "糖尿病注射胰岛素不能口服，会被消化分解。",
      "misconception": "侏儒症智力正常，呆小症智力低下，病因不同。"
    },
    {
      "id": "jb-dd-heredity",
      "kpId": "jb-heredity",
      "title": "基因、DNA 与染色体",
      "formula": "基因是 DNA 上有遗传效应的片段",
      "definition": "染色体由 DNA 和蛋白质组成，基因控制性状；性别决定见[[jb-dd-sex|性别决定]]。",
      "why": "亲代通过生殖细胞把基因传给子代，显隐性决定性状表现。",
      "example": "Aa×Aa 后代显隐性状比约 3∶1。",
      "misconception": "隐性基因控制的性状不一定不表现，aa 时表现。"
    },
    {
      "id": "jb-dd-sex",
      "kpId": "jb-sex-variation",
      "title": "性别决定与变异",
      "formula": "XX 女性 XY 男性，生男生女各约 50%",
      "definition": "含 X Y 精子与卵细胞结合机会均等；遗传基础见[[jb-dd-heredity|基因]]。",
      "why": "男性产生两种精子数量相等，受精机会均等。",
      "example": "已生男孩再生女孩概率仍约 50%。",
      "misconception": "生男生女不由母亲决定，取决于精子类型。"
    }
  ]
};
