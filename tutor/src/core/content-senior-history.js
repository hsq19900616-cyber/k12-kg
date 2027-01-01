// 高中历史题库（自研）：仅按人教版教材目录对齐知识点，不复制教材原文、插图或课后题。
// 结构：knowledgePoints / questions（每点5题：3选择+1填空+1材料分析）/ probes（每点2）/ deepdiveNodes。
export const SENIOR_HISTORY = {
  "subject": "历史",
  "stage": "高中",
  "knowledgePoints": [
    {
      "id": "his-01",
      "name": "中华文明起源与早期国家",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [],
      "summary": "新石器时代农业文明、夏商周早期国家、宗法分封制与青铜文明。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "his-02",
      "name": "春秋战国变革与百家争鸣",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-01"
      ],
      "summary": "铁犁牛耕、诸侯争霸、商鞅变法、百家争鸣奠定中国思想文化基础。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-03",
      "name": "秦汉统一多民族国家",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-02"
      ],
      "summary": "秦统一六国建中央集权，汉承秦制、罢黜百家独尊儒术、丝绸之路。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-04",
      "name": "三国两晋南北朝民族交融",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-03"
      ],
      "summary": "政权分立、北方民族交融、江南开发、孝文帝改革。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "his-05",
      "name": "隋唐统一与制度文化繁荣",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-04"
      ],
      "summary": "隋唐大一统、三省六部科举、开元盛世、安史之乱、文化开放。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-06",
      "name": "宋元政治经济文化",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-05"
      ],
      "summary": "宋重文轻武、经济重心南移、元行省制与民族关系、宋词元曲科技。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-07",
      "name": "明清君主专制与疆域治理",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-06"
      ],
      "summary": "明废丞相设内阁，清军机处，郑和下西洋，海禁闭关，统一多民族国家巩固。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-08",
      "name": "晚清内忧外患与救亡探索",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-07"
      ],
      "summary": "鸦片战争、太平天国、洋务运动、甲午战争、戊戌变法。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-09",
      "name": "辛亥革命与中华民国建立",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-08"
      ],
      "summary": "辛亥革命推翻清朝结束帝制，民主共和观念深入人心，但未改变社会性质。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-10",
      "name": "五四运动与中国共产党成立",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-09"
      ],
      "summary": "新文化运动、五四运动、马克思主义传播、中共一大成立。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-11",
      "name": "国共合作与革命道路探索",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-10"
      ],
      "summary": "第一次国共合作、北伐、南昌起义、井冈山道路、红军长征。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-12",
      "name": "全民族抗日战争",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-11"
      ],
      "summary": "九一八、七七事变、正面战场敌后战场、抗战胜利意义。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-13",
      "name": "解放战争与新中国成立",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-12"
      ],
      "summary": "重庆谈判、内战爆发、三大战役、渡江战役、新中国成立。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-14",
      "name": "社会主义建设探索（1949—1978）",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-13"
      ],
      "summary": "土地改革、三大改造、一五计划、大跃进人民公社、文化大革命、两弹一星。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-15",
      "name": "改革开放与中国特色社会主义",
      "grade": "高一",
      "semester": "上学期",
      "unit": "中外历史纲要（上）",
      "prerequisites": [
        "his-14"
      ],
      "summary": "十一届三中全会、家庭联产承包、经济特区、社会主义市场经济、全面小康。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-16",
      "name": "古代文明与希腊罗马",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [],
      "summary": "两河流域、埃及、印度、希腊城邦民主、罗马法。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "his-17",
      "name": "中古世界的多元面貌",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-16"
      ],
      "summary": "欧洲封建庄园、城市自治、伊斯兰文明、日本幕府、美洲文明。",
      "formula": null,
      "examFreq": 3
    },
    {
      "id": "his-18",
      "name": "走向整体世界与全球联系",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-17"
      ],
      "summary": "新航路开辟、殖民扩张、人口物种商品全球流动。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-19",
      "name": "资本主义制度确立与启蒙运动",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-18"
      ],
      "summary": "英法美资产阶级革命、启蒙思想、三权分立社会契约。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-20",
      "name": "工业革命与世界市场",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-19"
      ],
      "summary": "两次工业革命、工厂制度、世界市场形成、城市化与社会问题。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-21",
      "name": "马克思主义诞生与民族民主运动",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-20"
      ],
      "summary": "共产党宣言、巴黎公社、殖民地民族民主运动。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "his-22",
      "name": "一战、十月革命与国际秩序",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-21"
      ],
      "summary": "一战原因过程、十月革命、凡尔赛华盛顿体系。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-23",
      "name": "二战、冷战与两极格局",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-22"
      ],
      "summary": "二战、联合国成立、冷战开始、两极格局形成与瓦解。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "his-24",
      "name": "当代世界多极化与全球化",
      "grade": "高一",
      "semester": "下学期",
      "unit": "中外历史纲要（下）",
      "prerequisites": [
        "his-23"
      ],
      "summary": "多极化趋势、经济全球化、信息技术、社会信息化、人类面临共同问题。",
      "formula": null,
      "examFreq": 5
    }
  ],
  "questions": [
    {
      "id": "his-q01-1",
      "kpId": "his-01",
      "type": "choice",
      "difficulty": 1,
      "stem": "中国历史上第一个王朝是（　）",
      "options": [
        "夏朝",
        "商朝",
        "周朝",
        "秦朝"
      ],
      "answer": "夏朝",
      "answerIndex": 0,
      "explanation": "约公元前2070年禹建立夏朝。",
      "rootCauseHint": "朝代顺序记混。"
    },
    {
      "id": "his-q01-2",
      "kpId": "his-01",
      "type": "choice",
      "difficulty": 2,
      "stem": "西周分封制的主要作用是（　）",
      "options": [
        "废除宗法制",
        "巩固统治、扩大统治区域",
        "实现中央集权",
        "消灭诸侯势力"
      ],
      "answer": "巩固统治、扩大统治区域",
      "answerIndex": 1,
      "explanation": "分封与宗法互为表里。",
      "rootCauseHint": "把分封当中央集权。"
    },
    {
      "id": "his-q01-3",
      "kpId": "his-01",
      "type": "choice",
      "difficulty": 2,
      "stem": "甲骨文主要发现于（　）",
      "options": [
        "夏代二里头",
        "西周镐京",
        "商代晚期都城遗址",
        "春秋洛邑"
      ],
      "answer": "商代晚期都城遗址",
      "answerIndex": 2,
      "explanation": "殷墟甲骨文是商代文字。",
      "rootCauseHint": "年代错位。"
    },
    {
      "id": "his-q01-4",
      "kpId": "his-01",
      "type": "fill",
      "difficulty": 2,
      "stem": "西周政治制度以分封制为核心，以____为纽带。",
      "options": [],
      "answer": "宗法制（血缘关系）",
      "explanation": "宗法制维系分封秩序。",
      "rootCauseHint": "制度记混。"
    },
    {
      "id": "his-q01-5",
      "kpId": "his-01",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：考古发现二里头遗址有宫殿建筑群，商代甲骨文记载祭祀与战争，西周青铜器铭文记录分封。\n结合材料与所学知识，从材料概括早期国家特征。",
      "options": [],
      "answer": "宫殿建筑显示王权与等级，甲骨文青铜铭文显示文字与礼制发展，分封记录显示以血缘宗法维系的政治秩序，早期国家已具王权、等级与礼乐文明特征。",
      "explanation": "要点：材料信息—特征对应。",
      "rootCauseHint": "只复述材料。"
    },
    {
      "id": "his-q02-1",
      "kpId": "his-02",
      "type": "choice",
      "difficulty": 1,
      "stem": "春秋战国变革的根本原因是（　）",
      "options": [
        "诸侯个人野心",
        "生产力发展",
        "外族入侵",
        "气候变化"
      ],
      "answer": "生产力发展",
      "answerIndex": 1,
      "explanation": "铁犁牛耕推动井田制瓦解。",
      "rootCauseHint": "把表象当根本。"
    },
    {
      "id": "his-q02-2",
      "kpId": "his-02",
      "type": "choice",
      "difficulty": 2,
      "stem": "商鞅变法的内容包括（　）",
      "options": [
        "恢复井田制",
        "罢黜百家",
        "奖励耕战、废除世卿世禄、推行县制",
        "实行分封制"
      ],
      "answer": "奖励耕战、废除世卿世禄、推行县制",
      "answerIndex": 2,
      "explanation": "商鞅变法使秦国富强。",
      "rootCauseHint": "变法内容张冠李戴。"
    },
    {
      "id": "his-q02-3",
      "kpId": "his-02",
      "type": "choice",
      "difficulty": 2,
      "stem": "主张“仁”“礼”的思想家是（　）",
      "options": [
        "老子",
        "韩非子",
        "墨子",
        "孔子"
      ],
      "answer": "孔子",
      "answerIndex": 3,
      "explanation": "孔子创立儒家。",
      "rootCauseHint": "学派主张混淆。"
    },
    {
      "id": "his-q02-4",
      "kpId": "his-02",
      "type": "fill",
      "difficulty": 2,
      "stem": "法家集大成者韩非子主张以____治国。",
      "options": [],
      "answer": "法治",
      "explanation": "法术势结合。",
      "rootCauseHint": "主张记混。"
    },
    {
      "id": "his-q02-5",
      "kpId": "his-02",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：战国时期铁农具推广，各国变法图强，儒法道墨等学派著书立说、游说诸侯。\n结合材料与所学知识，分析百家争鸣出现的原因与影响。",
      "options": [],
      "answer": "生产力发展、社会变革、士阶层崛起、诸侯争霸需要治国方案，促成百家争鸣；它奠定中国思想文化基础，各学派主张影响后世政治与社会。",
      "explanation": "要点：经济政治阶层三因+影响。",
      "rootCauseHint": "只写思想家名单。"
    },
    {
      "id": "his-q03-1",
      "kpId": "his-03",
      "type": "choice",
      "difficulty": 1,
      "stem": "秦统一六国的年份是（　）",
      "options": [
        "公元前207年",
        "公元前202年",
        "公元前221年",
        "公元221年"
      ],
      "answer": "公元前221年",
      "answerIndex": 2,
      "explanation": "公元前221年完成统一。",
      "rootCauseHint": "公元前后记反。"
    },
    {
      "id": "his-q03-2",
      "kpId": "his-03",
      "type": "choice",
      "difficulty": 2,
      "stem": "秦朝地方管理制度是（　）",
      "options": [
        "分封制",
        "行省制",
        "三省六部制",
        "郡县制"
      ],
      "answer": "郡县制",
      "answerIndex": 3,
      "explanation": "郡县长官由皇帝任免。",
      "rootCauseHint": "制度年代错位。"
    },
    {
      "id": "his-q03-3",
      "kpId": "his-03",
      "type": "choice",
      "difficulty": 2,
      "stem": "“罢黜百家，独尊儒术”推行于（　）",
      "options": [
        "汉武帝时期",
        "秦始皇时期",
        "汉高祖时期",
        "唐太宗时期"
      ],
      "answer": "汉武帝时期",
      "answerIndex": 0,
      "explanation": "董仲舒建议，儒学成正统。",
      "rootCauseHint": "人物年代错。"
    },
    {
      "id": "his-q03-4",
      "kpId": "his-03",
      "type": "fill",
      "difficulty": 2,
      "stem": "张骞出使西域开通了____，促进中外交流。",
      "options": [],
      "answer": "丝绸之路",
      "explanation": "陆上丝绸之路。",
      "rootCauseHint": "路线记混。"
    },
    {
      "id": "his-q03-5",
      "kpId": "his-03",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：秦始皇统一文字货币度量衡，修驰道；汉武帝派张骞出使西域，丝绸之路开通。\n结合材料与所学知识，概括秦汉统一多民族国家巩固措施。",
      "options": [],
      "answer": "政治上中央集权与郡县制，文化上统一文字、儒学正统，经济交通上统一货币度量衡、修驰道、开通丝绸之路，共同巩固统一多民族国家。",
      "explanation": "要点：政治文化经济分类。",
      "rootCauseHint": "措施罗列无分类。"
    },
    {
      "id": "his-q04-1",
      "kpId": "his-04",
      "type": "choice",
      "difficulty": 1,
      "stem": "孝文帝改革的主要内容是（　）",
      "options": [
        "罢黜百家",
        "推行科举",
        "实行行省制",
        "迁都洛阳、推行汉化"
      ],
      "answer": "迁都洛阳、推行汉化",
      "answerIndex": 3,
      "explanation": "494年迁都洛阳。",
      "rootCauseHint": "改革内容错位。"
    },
    {
      "id": "his-q04-2",
      "kpId": "his-04",
      "type": "choice",
      "difficulty": 2,
      "stem": "江南开发的主要原因包括（　）",
      "options": [
        "北方人口南迁带来劳动力技术",
        "江南气候突变",
        "外国资本输入",
        "工业革命"
      ],
      "answer": "北方人口南迁带来劳动力技术",
      "answerIndex": 0,
      "explanation": "人口南迁与相对安定。",
      "rootCauseHint": "原因判断错。"
    },
    {
      "id": "his-q04-3",
      "kpId": "his-04",
      "type": "choice",
      "difficulty": 2,
      "stem": "220年曹丕称帝建立（　）",
      "options": [
        "蜀",
        "魏",
        "吴",
        "晋"
      ],
      "answer": "魏",
      "answerIndex": 1,
      "explanation": "220魏、221蜀、229吴。",
      "rootCauseHint": "三国建立年份混。"
    },
    {
      "id": "his-q04-4",
      "kpId": "his-04",
      "type": "fill",
      "difficulty": 2,
      "stem": "439年北魏统一____，结束十六国分裂。",
      "options": [],
      "answer": "北方（黄河流域）",
      "explanation": "南北朝对峙形成。",
      "rootCauseHint": "统一范围夸大。"
    },
    {
      "id": "his-q04-5",
      "kpId": "his-04",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：西晋末年北方人口南迁，江南农业手工业发展；北魏孝文帝迁都洛阳，改汉姓、穿汉服、说汉语。\n结合材料与所学知识，分析民族交融的影响。",
      "options": [],
      "answer": "孝文帝汉化与人口迁徙促进民族交融，丰富中华文化，江南开发使经济重心南移趋势出现，为隋唐统一繁荣奠基。",
      "explanation": "要点：交融+江南+奠基。",
      "rootCauseHint": "只写改革内容。"
    },
    {
      "id": "his-q05-1",
      "kpId": "his-05",
      "type": "choice",
      "difficulty": 1,
      "stem": "隋朝统一全国的年份是（　）",
      "options": [
        "589年",
        "581年",
        "618年",
        "626年"
      ],
      "answer": "589年",
      "answerIndex": 0,
      "explanation": "581隋建国，589灭陈统一。",
      "rootCauseHint": "建国与统一混淆。"
    },
    {
      "id": "his-q05-2",
      "kpId": "his-05",
      "type": "choice",
      "difficulty": 2,
      "stem": "唐朝三省六部制中，负责审议封驳的是（　）",
      "options": [
        "中书省",
        "门下省",
        "尚书省",
        "吏部"
      ],
      "answer": "门下省",
      "answerIndex": 1,
      "explanation": "中书决策、门下审议、尚书执行。",
      "rootCauseHint": "三省职责混。"
    },
    {
      "id": "his-q05-3",
      "kpId": "his-05",
      "type": "choice",
      "difficulty": 2,
      "stem": "安史之乱爆发的年份是（　）",
      "options": [
        "626年",
        "690年",
        "755年",
        "907年"
      ],
      "answer": "755年",
      "answerIndex": 2,
      "explanation": "755年安禄山叛乱。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q05-4",
      "kpId": "his-05",
      "type": "fill",
      "difficulty": 2,
      "stem": "唐朝由盛转衰的转折点是____。",
      "options": [],
      "answer": "安史之乱",
      "explanation": "安史之乱后藩镇割据。",
      "rootCauseHint": "事件年代错。"
    },
    {
      "id": "his-q05-5",
      "kpId": "his-05",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：唐太宗纳谏、完善科举，玄宗前期开元盛世，755年安史之乱后藩镇割据。\n结合材料与所学知识，分析唐朝繁荣与衰落原因。",
      "options": [],
      "answer": "统一安定、制度完善、科举选才、开放包容促成盛世；安史之乱后藩镇割据、宦官专权、土地兼并加剧，唐由盛转衰。",
      "explanation": "要点：盛衰对比。",
      "rootCauseHint": "只写繁荣表现。"
    },
    {
      "id": "his-q06-1",
      "kpId": "his-06",
      "type": "choice",
      "difficulty": 1,
      "stem": "北宋初期加强中央集权的措施包括（　）",
      "options": [
        "实行分封制",
        "重文轻武、分割宰相权力",
        "废除科举",
        "重用藩镇"
      ],
      "answer": "重文轻武、分割宰相权力",
      "answerIndex": 1,
      "explanation": "强干弱枝。",
      "rootCauseHint": "措施方向记反。"
    },
    {
      "id": "his-q06-2",
      "kpId": "his-06",
      "type": "choice",
      "difficulty": 2,
      "stem": "世界上最早的纸币是北宋的（　）",
      "options": [
        "会子",
        "宝钞",
        "交子",
        "银票"
      ],
      "answer": "交子",
      "answerIndex": 2,
      "explanation": "四川交子。",
      "rootCauseHint": "纸币名称年代混。"
    },
    {
      "id": "his-q06-3",
      "kpId": "his-06",
      "type": "choice",
      "difficulty": 2,
      "stem": "元朝地方管理制度是（　）",
      "options": [
        "郡县制",
        "分封制",
        "州县制",
        "行省制"
      ],
      "answer": "行省制",
      "answerIndex": 3,
      "explanation": "行省制开端。",
      "rootCauseHint": "制度年代错。"
    },
    {
      "id": "his-q06-4",
      "kpId": "his-06",
      "type": "fill",
      "difficulty": 2,
      "stem": "经济重心南移最终完成于____时期。",
      "options": [],
      "answer": "南宋",
      "explanation": "南宋南方经济超北方。",
      "rootCauseHint": "完成时间记混。"
    },
    {
      "id": "his-q06-5",
      "kpId": "his-06",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：北宋设枢密院分宰相军权，南方水稻产量居首，交子出现；元朝设行中书省管理地方。\n结合材料与所学知识，概括宋元经济文化成就。",
      "options": [],
      "answer": "农业手工业商业繁荣，交子出现，经济重心南移；宋词元曲、活字印刷、指南针火药应用，文化科技领先世界。",
      "explanation": "要点：经济文化分类。",
      "rootCauseHint": "成就罗列无概括。"
    },
    {
      "id": "his-q07-1",
      "kpId": "his-07",
      "type": "choice",
      "difficulty": 1,
      "stem": "废除丞相制度的是（　）",
      "options": [
        "明成祖",
        "清康熙帝",
        "明太祖朱元璋",
        "宋太祖"
      ],
      "answer": "明太祖朱元璋",
      "answerIndex": 2,
      "explanation": "1380年废丞相。",
      "rootCauseHint": "人物年代错。"
    },
    {
      "id": "his-q07-2",
      "kpId": "his-07",
      "type": "choice",
      "difficulty": 2,
      "stem": "军机处设立于（　）",
      "options": [
        "康熙时期",
        "乾隆时期",
        "道光时期",
        "雍正时期"
      ],
      "answer": "雍正时期",
      "answerIndex": 3,
      "explanation": "雍正设军机处。",
      "rootCauseHint": "皇帝记混。"
    },
    {
      "id": "his-q07-3",
      "kpId": "his-07",
      "type": "choice",
      "difficulty": 2,
      "stem": "郑和下西洋的性质是（　）",
      "options": [
        "官方和平交往、宣扬国威",
        "殖民掠夺",
        "商业公司贸易",
        "军事征服世界"
      ],
      "answer": "官方和平交往、宣扬国威",
      "answerIndex": 0,
      "explanation": "和平交往为主。",
      "rootCauseHint": "性质判断错。"
    },
    {
      "id": "his-q07-4",
      "kpId": "his-07",
      "type": "fill",
      "difficulty": 2,
      "stem": "1684年清朝设置____管理台湾。",
      "options": [],
      "answer": "台湾府",
      "explanation": "1683收复台湾，1684设府。",
      "rootCauseHint": "年代机构混。"
    },
    {
      "id": "his-q07-5",
      "kpId": "his-07",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：明成祖派郑和七下西洋，后期海禁趋严；清朝平定三藩、收复台湾、设驻藏大臣，疆域奠定。\n结合材料与所学知识，分析明清专制强化与对外政策影响。",
      "options": [],
      "answer": "废相、内阁、军机处使皇权空前强化，提高决策效率但缺乏制衡；海禁闭关维护统治稳定，却使中国错失交流机遇，逐渐落后于世界潮流。",
      "explanation": "要点：双面评价。",
      "rootCauseHint": "只批判或只肯定。"
    },
    {
      "id": "his-q08-1",
      "kpId": "his-08",
      "type": "choice",
      "difficulty": 1,
      "stem": "中国近代史开端是（　）",
      "options": [
        "1839年虎门销烟",
        "1851年太平天国",
        "1894年甲午战争",
        "1840年鸦片战争"
      ],
      "answer": "1840年鸦片战争",
      "answerIndex": 3,
      "explanation": "鸦片战争改变社会性质。",
      "rootCauseHint": "开端事件记混。"
    },
    {
      "id": "his-q08-2",
      "kpId": "his-08",
      "type": "choice",
      "difficulty": 2,
      "stem": "洋务运动的指导思想是（　）",
      "options": [
        "中体西用",
        "民主共和",
        "全盘西化",
        "平均地权"
      ],
      "answer": "中体西用",
      "answerIndex": 0,
      "explanation": "中学为体西学为用。",
      "rootCauseHint": "思想主张混。"
    },
    {
      "id": "his-q08-3",
      "kpId": "his-08",
      "type": "choice",
      "difficulty": 2,
      "stem": "《马关条约》签订于（　）",
      "options": [
        "1842年",
        "1895年",
        "1860年",
        "1901年"
      ],
      "answer": "1895年",
      "answerIndex": 1,
      "explanation": "甲午战败签约。",
      "rootCauseHint": "条约年代错位。"
    },
    {
      "id": "his-q08-4",
      "kpId": "his-08",
      "type": "fill",
      "difficulty": 2,
      "stem": "太平天国定都____，颁布《天朝田亩制度》。",
      "options": [],
      "answer": "天京（南京）",
      "explanation": "1853年定都天京。",
      "rootCauseHint": "都城记混。"
    },
    {
      "id": "his-q08-5",
      "kpId": "his-08",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1842年《南京条约》割香港岛，1860年代洋务派办军工民用企业，1895年《马关条约》割台湾。\n结合材料与所学知识，比较洋务运动与戊戌变法的异同。",
      "options": [],
      "answer": "同为救亡图存、学习西方；洋务学技术不变制度，戊戌学制度主张君主立宪；都因守旧势力阻挠失败，但促进近代化与思想启蒙。",
      "explanation": "要点：同异+影响。",
      "rootCauseHint": "只写内容不比较。"
    },
    {
      "id": "his-q09-1",
      "kpId": "his-09",
      "type": "choice",
      "difficulty": 1,
      "stem": "武昌起义的日期是（　）",
      "options": [
        "1911年10月10日",
        "1912年1月1日",
        "1919年5月4日",
        "1905年8月20日"
      ],
      "answer": "1911年10月10日",
      "answerIndex": 0,
      "explanation": "辛亥革命爆发。",
      "rootCauseHint": "日期记混。"
    },
    {
      "id": "his-q09-2",
      "kpId": "his-09",
      "type": "choice",
      "difficulty": 2,
      "stem": "中华民国临时政府成立于（　）",
      "options": [
        "1911年10月10日",
        "1912年1月1日",
        "1912年2月12日",
        "1949年10月1日"
      ],
      "answer": "1912年1月1日",
      "answerIndex": 1,
      "explanation": "南京临时政府。",
      "rootCauseHint": "成立与退位混。"
    },
    {
      "id": "his-q09-3",
      "kpId": "his-09",
      "type": "choice",
      "difficulty": 2,
      "stem": "三民主义不包括（　）",
      "options": [
        "民族主义",
        "民权主义",
        "民本主义",
        "民生主义"
      ],
      "answer": "民本主义",
      "answerIndex": 2,
      "explanation": "民族民权民生。",
      "rootCauseHint": "主张记混。"
    },
    {
      "id": "his-q09-4",
      "kpId": "his-09",
      "type": "fill",
      "difficulty": 2,
      "stem": "辛亥革命结束了中国两千多年的____制度。",
      "options": [],
      "answer": "君主专制",
      "explanation": "结束帝制。",
      "rootCauseHint": "概念夸大。"
    },
    {
      "id": "his-q09-5",
      "kpId": "his-09",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1911年10月10日武昌起义，1912年1月1日孙中山就任临时大总统，2月清帝退位。\n结合材料与所学知识，评价辛亥革命的历史意义与局限。",
      "options": [],
      "answer": "推翻清朝、结束帝制、建立共和、传播民主共和观念、促进民族资本主义发展；但未完成反帝反封建任务，未改变社会性质，果实被袁世凯窃取。",
      "explanation": "要点：意义局限双面。",
      "rootCauseHint": "评价绝对化。"
    },
    {
      "id": "his-q10-1",
      "kpId": "his-10",
      "type": "choice",
      "difficulty": 1,
      "stem": "五四运动爆发的直接原因是（　）",
      "options": [
        "袁世凯称帝",
        "巴黎和会中国外交失败",
        "军阀混战",
        "日本侵华全面爆发"
      ],
      "answer": "巴黎和会中国外交失败",
      "answerIndex": 1,
      "explanation": "山东权益转让日本。",
      "rootCauseHint": "原因记混。"
    },
    {
      "id": "his-q10-2",
      "kpId": "his-10",
      "type": "choice",
      "difficulty": 2,
      "stem": "新民主主义革命开端是（　）",
      "options": [
        "辛亥革命",
        "中共成立",
        "五四运动",
        "国民革命"
      ],
      "answer": "五四运动",
      "answerIndex": 2,
      "explanation": "无产阶级登上舞台。",
      "rootCauseHint": "开端事件混。"
    },
    {
      "id": "his-q10-3",
      "kpId": "his-10",
      "type": "choice",
      "difficulty": 2,
      "stem": "中共一大召开年份是（　）",
      "options": [
        "1919年",
        "1923年",
        "1927年",
        "1921年"
      ],
      "answer": "1921年",
      "answerIndex": 3,
      "explanation": "1921年7月。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q10-4",
      "kpId": "his-10",
      "type": "fill",
      "difficulty": 2,
      "stem": "新文化运动高举____与科学两面旗帜。",
      "options": [],
      "answer": "民主",
      "explanation": "德先生赛先生。",
      "rootCauseHint": "旗帜记混。"
    },
    {
      "id": "his-q10-5",
      "kpId": "his-10",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1919年巴黎和会外交失败引发五四运动，工人阶级登上政治舞台；1921年中共一大在上海召开后转移嘉兴南湖。\n结合材料与所学知识，分析五四运动与中共成立关系。",
      "options": [],
      "answer": "五四促进马克思主义传播与工人运动结合，为中共成立准备思想干部条件；中共成立使中国革命面貌焕然一新。",
      "explanation": "要点：准备与开创。",
      "rootCauseHint": "只写事件。"
    },
    {
      "id": "his-q11-1",
      "kpId": "his-11",
      "type": "choice",
      "difficulty": 1,
      "stem": "第一次国共合作正式形成的标志是（　）",
      "options": [
        "1921年中共一大",
        "1927年南昌起义",
        "1924年国民党一大召开",
        "1937年国共合作宣言"
      ],
      "answer": "1924年国民党一大召开",
      "answerIndex": 2,
      "explanation": "国民党一大改组。",
      "rootCauseHint": "合作时间混。"
    },
    {
      "id": "his-q11-2",
      "kpId": "his-11",
      "type": "choice",
      "difficulty": 2,
      "stem": "遵义会议召开于（　）",
      "options": [
        "1934年",
        "1936年",
        "1927年",
        "1935年"
      ],
      "answer": "1935年",
      "answerIndex": 3,
      "explanation": "长征途中1935年1月。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q11-3",
      "kpId": "his-11",
      "type": "choice",
      "difficulty": 2,
      "stem": "长征胜利结束的标志是（　）",
      "options": [
        "1936年三大主力会师",
        "1935年遵义会议",
        "1934年出发",
        "1937年抗战爆发"
      ],
      "answer": "1936年三大主力会师",
      "answerIndex": 0,
      "explanation": "1936年10月会师。",
      "rootCauseHint": "结束标志错。"
    },
    {
      "id": "his-q11-4",
      "kpId": "his-11",
      "type": "fill",
      "difficulty": 2,
      "stem": "1927年8月1日____打响武装反抗国民党反动派第一枪。",
      "options": [],
      "answer": "南昌起义",
      "explanation": "建军节由来。",
      "rootCauseHint": "起义记混。"
    },
    {
      "id": "his-q11-5",
      "kpId": "his-11",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1927年南昌起义、秋收起义后上井冈山，1934—1936年红军长征，1935年遵义会议确立毛泽东领导地位。\n结合材料与所学知识，说明井冈山道路的探索意义。",
      "options": [],
      "answer": "大革命失败后，中国共产党从进攻大城市转向农村，建立革命根据地，农村包围城市武装夺取政权，马克思主义与中国实际结合。",
      "explanation": "要点：转折+结合。",
      "rootCauseHint": "只写地点。"
    },
    {
      "id": "his-q12-1",
      "kpId": "his-12",
      "type": "choice",
      "difficulty": 1,
      "stem": "全民族抗战开始的标志是（　）",
      "options": [
        "1931年九一八事变",
        "1936年西安事变",
        "1941年太平洋战争",
        "1937年七七事变"
      ],
      "answer": "1937年七七事变",
      "answerIndex": 3,
      "explanation": "七七事变后全面抗战。",
      "rootCauseHint": "局部全面混淆。"
    },
    {
      "id": "his-q12-2",
      "kpId": "his-12",
      "type": "choice",
      "difficulty": 2,
      "stem": "台儿庄大捷属于（　）",
      "options": [
        "正面战场",
        "敌后战场",
        "海上战场",
        "远征军战场"
      ],
      "answer": "正面战场",
      "answerIndex": 0,
      "explanation": "国民党正面战场。",
      "rootCauseHint": "战场主体错。"
    },
    {
      "id": "his-q12-3",
      "kpId": "his-12",
      "type": "choice",
      "difficulty": 2,
      "stem": "百团大战发生于（　）",
      "options": [
        "1937年",
        "1940年",
        "1938年",
        "1945年"
      ],
      "answer": "1940年",
      "answerIndex": 1,
      "explanation": "彭德怀指挥敌后战场。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q12-4",
      "kpId": "his-12",
      "type": "fill",
      "difficulty": 2,
      "stem": "1945年____日本宣布无条件投降。",
      "options": [],
      "answer": "8月15日",
      "explanation": "8月15宣布，9月2签降书，9月3胜利纪念日。",
      "rootCauseHint": "日期辨析。"
    },
    {
      "id": "his-q12-5",
      "kpId": "his-12",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1931年九一八，1937年七七事变，台儿庄大捷、百团大战，1945年8月15日日本宣布无条件投降。\n结合材料与所学知识，概括抗战胜利原因与意义。",
      "options": [],
      "answer": "全民族抗战、国共合作、正面敌后配合、国际援助共同取胜；洗雪近代耻辱、促进民族觉醒、提高国际地位、为世界反法西斯胜利作贡献。",
      "explanation": "要点：原因意义分类。",
      "rootCauseHint": "只写一党作用。"
    },
    {
      "id": "his-q13-1",
      "kpId": "his-13",
      "type": "choice",
      "difficulty": 1,
      "stem": "全面内战爆发于（　）",
      "options": [
        "1946年",
        "1945年",
        "1947年",
        "1948年"
      ],
      "answer": "1946年",
      "answerIndex": 0,
      "explanation": "国民党进攻中原解放区。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q13-2",
      "kpId": "his-13",
      "type": "choice",
      "difficulty": 2,
      "stem": "三大战役的顺序是（　）",
      "options": [
        "平津、淮海、辽沈",
        "辽沈、淮海、平津",
        "淮海、辽沈、平津",
        "辽沈、平津、淮海"
      ],
      "answer": "辽沈、淮海、平津",
      "answerIndex": 1,
      "explanation": "1948.9—1949.1。",
      "rootCauseHint": "顺序记混。"
    },
    {
      "id": "his-q13-3",
      "kpId": "his-13",
      "type": "choice",
      "difficulty": 2,
      "stem": "南京解放的时间是（　）",
      "options": [
        "1949年1月",
        "1949年10月",
        "1949年4月",
        "1948年11月"
      ],
      "answer": "1949年4月",
      "answerIndex": 2,
      "explanation": "渡江战役占领南京。",
      "rootCauseHint": "日期错。"
    },
    {
      "id": "his-q13-4",
      "kpId": "his-13",
      "type": "fill",
      "difficulty": 2,
      "stem": "1949年9月____通过《共同纲领》，起临时宪法作用。",
      "options": [],
      "answer": "中国人民政治协商会议第一届全体会议",
      "explanation": "政协会议筹备建国。",
      "rootCauseHint": "会议记混。"
    },
    {
      "id": "his-q13-5",
      "kpId": "his-13",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1946年全面内战爆发，1948—1949年辽沈淮海平津三大战役，1949年4月渡江占领南京，10月1日开国大典。\n结合材料与所学知识，说明新中国成立的历史意义。",
      "options": [],
      "answer": "结束半殖民地半封建社会，民族独立人民解放，国家统一，为向社会主义过渡和现代化建设奠基，改变世界政治格局。",
      "explanation": "要点：国内国际双面。",
      "rootCauseHint": "把制度确立提前。"
    },
    {
      "id": "his-q14-1",
      "kpId": "his-14",
      "type": "choice",
      "difficulty": 1,
      "stem": "一五计划的时间是（　）",
      "options": [
        "1949—1952年",
        "1953—1957年",
        "1958—1962年",
        "1966—1970年"
      ],
      "answer": "1953—1957年",
      "answerIndex": 1,
      "explanation": "优先发展重工业。",
      "rootCauseHint": "计划年代混。"
    },
    {
      "id": "his-q14-2",
      "kpId": "his-14",
      "type": "choice",
      "difficulty": 2,
      "stem": "社会主义制度基本确立标志是（　）",
      "options": [
        "1949年新中国成立",
        "1954年宪法颁布",
        "1956年三大改造基本完成",
        "1978年改革开放"
      ],
      "answer": "1956年三大改造基本完成",
      "answerIndex": 2,
      "explanation": "公有制占主体。",
      "rootCauseHint": "标志记混。"
    },
    {
      "id": "his-q14-3",
      "kpId": "his-14",
      "type": "choice",
      "difficulty": 2,
      "stem": "“两弹一星”中第一颗原子弹爆炸于（　）",
      "options": [
        "1960年",
        "1967年",
        "1970年",
        "1964年"
      ],
      "answer": "1964年",
      "answerIndex": 3,
      "explanation": "1964原子弹、1967氢弹、1970卫星。",
      "rootCauseHint": "成就年代错位。"
    },
    {
      "id": "his-q14-4",
      "kpId": "his-14",
      "type": "fill",
      "difficulty": 2,
      "stem": "1950—1952年____废除封建土地制度。",
      "options": [],
      "answer": "土地改革",
      "explanation": "土改解放农村生产力。",
      "rootCauseHint": "改革记混。"
    },
    {
      "id": "his-q14-5",
      "kpId": "his-14",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1953—1957年一五计划，1956年三大改造完成，1958年大跃进，1964年原子弹、1970年东方红一号。\n结合材料与所学知识，评价这一时期探索成就与失误。",
      "options": [],
      "answer": "建立工业体系、国防科技突破、制度确立是成就；大跃进人民公社、文革违背规律造成损失。探索为改革开放提供经验教训。",
      "explanation": "要点：成就失误双面。",
      "rootCauseHint": "全盘否定或肯定。"
    },
    {
      "id": "his-q15-1",
      "kpId": "his-15",
      "type": "choice",
      "difficulty": 1,
      "stem": "改革开放开启的标志是（　）",
      "options": [
        "1992年南方谈话",
        "1984年城市改革",
        "1978年十一届三中全会",
        "2001年加入WTO"
      ],
      "answer": "1978年十一届三中全会",
      "answerIndex": 2,
      "explanation": "工作中心转移。",
      "rootCauseHint": "开启与深化混。"
    },
    {
      "id": "his-q15-2",
      "kpId": "his-15",
      "type": "choice",
      "difficulty": 2,
      "stem": "最早设立的经济特区包括（　）",
      "options": [
        "上海浦东",
        "海南",
        "天津滨海",
        "深圳、珠海、汕头、厦门"
      ],
      "answer": "深圳、珠海、汕头、厦门",
      "answerIndex": 3,
      "explanation": "1980年四个。",
      "rootCauseHint": "特区批次混。"
    },
    {
      "id": "his-q15-3",
      "kpId": "his-15",
      "type": "choice",
      "difficulty": 2,
      "stem": "社会主义市场经济体制改革目标确立于（　）",
      "options": [
        "1992年中共十四大",
        "1978年十一届三中全会",
        "1987年十三大",
        "2013年十八届三中全会"
      ],
      "answer": "1992年中共十四大",
      "answerIndex": 0,
      "explanation": "十四大确立目标。",
      "rootCauseHint": "会议年代错。"
    },
    {
      "id": "his-q15-4",
      "kpId": "his-15",
      "type": "fill",
      "difficulty": 2,
      "stem": "中国加入世界贸易组织是在____年。",
      "options": [],
      "answer": "2001",
      "explanation": "2001年12月加入。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q15-5",
      "kpId": "his-15",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1978年十一届三中全会，1980年深圳等经济特区，1992年南方谈话，2001年中国加入WTO，2021年全面建成小康社会。\n结合材料与所学知识，概括改革开放的历史意义。",
      "options": [],
      "answer": "解放发展生产力，人民生活显著改善，综合国力增强，开创中国特色社会主义道路，实现民族复兴伟大飞跃。",
      "explanation": "要点：经济生活道路。",
      "rootCauseHint": "只写经济增长。"
    },
    {
      "id": "his-q16-1",
      "kpId": "his-16",
      "type": "choice",
      "difficulty": 1,
      "stem": "雅典民主政治高峰在（　）",
      "options": [
        "梭伦时期",
        "亚历山大时期",
        "罗马帝国时期",
        "伯里克利时期（公元前5世纪）"
      ],
      "answer": "伯里克利时期（公元前5世纪）",
      "answerIndex": 3,
      "explanation": "伯里克利改革。",
      "rootCauseHint": "时期记混。"
    },
    {
      "id": "his-q16-2",
      "kpId": "his-16",
      "type": "choice",
      "difficulty": 2,
      "stem": "罗马成文法开端是（　）",
      "options": [
        "《十二铜表法》",
        "《查士丁尼法典》",
        "《拿破仑法典》",
        "《汉谟拉比法典》"
      ],
      "answer": "《十二铜表法》",
      "answerIndex": 0,
      "explanation": "公元前5世纪。",
      "rootCauseHint": "法典年代错。"
    },
    {
      "id": "his-q16-3",
      "kpId": "his-16",
      "type": "choice",
      "difficulty": 2,
      "stem": "两河流域文明的代表是（　）",
      "options": [
        "古埃及",
        "古巴比伦",
        "古印度",
        "古希腊"
      ],
      "answer": "古巴比伦",
      "answerIndex": 1,
      "explanation": "汉谟拉比法典。",
      "rootCauseHint": "文明地域混。"
    },
    {
      "id": "his-q16-4",
      "kpId": "his-16",
      "type": "fill",
      "difficulty": 2,
      "stem": "希腊城邦的典型特征是____、独立自治。",
      "options": [],
      "answer": "小国寡民",
      "explanation": "城邦特征。",
      "rootCauseHint": "特征记混。"
    },
    {
      "id": "his-q16-5",
      "kpId": "his-16",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：雅典公民大会投票决定城邦事务，罗马《十二铜表法》后法学体系不断完善。\n结合材料与所学知识，评价雅典民主的进步与局限。",
      "options": [],
      "answer": "公民直接参政、轮番而治体现民主精神；但仅成年男性公民享有，妇女奴隶外邦人排除，是奴隶主阶级民主。",
      "explanation": "要点：双面评价。",
      "rootCauseHint": "绝对化评价。"
    },
    {
      "id": "his-q17-1",
      "kpId": "his-17",
      "type": "choice",
      "difficulty": 1,
      "stem": "西欧封建制度的基础是（　）",
      "options": [
        "封君封臣与土地分封",
        "科举选官",
        "行省制度",
        "公民大会"
      ],
      "answer": "封君封臣与土地分封",
      "answerIndex": 0,
      "explanation": "以土地为纽带。",
      "rootCauseHint": "制度混淆。"
    },
    {
      "id": "his-q17-2",
      "kpId": "his-17",
      "type": "choice",
      "difficulty": 2,
      "stem": "伊斯兰教创立的时间约为（　）",
      "options": [
        "公元前7世纪",
        "公元7世纪",
        "公元1世纪",
        "公元15世纪"
      ],
      "answer": "公元7世纪",
      "answerIndex": 1,
      "explanation": "622年穆罕默德迁徙麦地那。",
      "rootCauseHint": "世纪记混。"
    },
    {
      "id": "his-q17-3",
      "kpId": "his-17",
      "type": "choice",
      "difficulty": 2,
      "stem": "日本幕府统治的开始是（　）",
      "options": [
        "645年大化改新",
        "1868年明治维新",
        "1192年镰仓幕府",
        "1603年江户幕府开始全部历史"
      ],
      "answer": "1192年镰仓幕府",
      "answerIndex": 2,
      "explanation": "镰仓幕府开端。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q17-4",
      "kpId": "his-17",
      "type": "fill",
      "difficulty": 2,
      "stem": "中古西欧城市自治运动促进了____阶层的形成。",
      "options": [],
      "answer": "市民",
      "explanation": "市民阶级兴起。",
      "rootCauseHint": "阶层记混。"
    },
    {
      "id": "his-q17-5",
      "kpId": "his-17",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：西欧领主庄园自给自足，城市争取自治；7世纪伊斯兰教创立，阿拉伯帝国促进东西交流。\n结合材料与所学知识，概括中古世界多元特征。",
      "options": [],
      "answer": "欧洲封建分权、伊斯兰文明扩张交流、东亚儒家文化圈、美洲印第安文明独立发展，世界呈现多元并存格局。",
      "explanation": "要点：多区域概括。",
      "rootCauseHint": "只写欧洲。"
    },
    {
      "id": "his-q18-1",
      "kpId": "his-18",
      "type": "choice",
      "difficulty": 1,
      "stem": "到达印度新航路开辟者是（　）",
      "options": [
        "哥伦布",
        "达伽马（1498年）",
        "迪亚士",
        "麦哲伦"
      ],
      "answer": "达伽马（1498年）",
      "answerIndex": 1,
      "explanation": "达伽马绕好望角到印度。",
      "rootCauseHint": "航海家路线混。"
    },
    {
      "id": "his-q18-2",
      "kpId": "his-18",
      "type": "choice",
      "difficulty": 2,
      "stem": "首次环球航行完成于（　）",
      "options": [
        "1492年",
        "1498年",
        "1522年",
        "1488年"
      ],
      "answer": "1522年",
      "answerIndex": 2,
      "explanation": "麦哲伦船队1519—1522。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q18-3",
      "kpId": "his-18",
      "type": "choice",
      "difficulty": 2,
      "stem": "新航路开辟的影响包括（　）",
      "options": [
        "各洲完全隔绝",
        "美洲文明繁荣发展无破坏",
        "欧洲封建制度立即消亡",
        "世界市场开始形成、物种交流、殖民扩张"
      ],
      "answer": "世界市场开始形成、物种交流、殖民扩张",
      "answerIndex": 3,
      "explanation": "全球联系建立。",
      "rootCauseHint": "影响单面。"
    },
    {
      "id": "his-q18-4",
      "kpId": "his-18",
      "type": "fill",
      "difficulty": 2,
      "stem": "玉米、马铃薯等作物由____传入其他大洲，丰富食物种类。",
      "options": [],
      "answer": "美洲",
      "explanation": "美洲作物全球传播。",
      "rootCauseHint": "来源记混。"
    },
    {
      "id": "his-q18-5",
      "kpId": "his-18",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1488年迪亚士到好望角，1492年哥伦布到美洲，1498年达伽马到印度，1519—1522年麦哲伦船队环球航行。\n结合材料与所学知识，分析全球联系建立的双面影响。",
      "options": [],
      "answer": "促进贸易、物种人口流动与文明交流，世界连为整体；同时殖民掠夺、奴隶贸易、疾病传播给美洲非洲带来灾难。",
      "explanation": "要点：双面影响。",
      "rootCauseHint": "只写积极。"
    },
    {
      "id": "his-q19-1",
      "kpId": "his-19",
      "type": "choice",
      "difficulty": 1,
      "stem": "英国君主立宪制确立标志是（　）",
      "options": [
        "1640年议会召开",
        "1688年光荣革命本身即法案",
        "1689年《权利法案》",
        "1832年议会改革"
      ],
      "answer": "1689年《权利法案》",
      "answerIndex": 2,
      "explanation": "法案限制王权。",
      "rootCauseHint": "标志记混。"
    },
    {
      "id": "his-q19-2",
      "kpId": "his-19",
      "type": "choice",
      "difficulty": 2,
      "stem": "提出三权分立学说的是（　）",
      "options": [
        "伏尔泰",
        "卢梭",
        "洛克",
        "孟德斯鸠"
      ],
      "answer": "孟德斯鸠",
      "answerIndex": 3,
      "explanation": "立法行政司法分立。",
      "rootCauseHint": "思想家主张混。"
    },
    {
      "id": "his-q19-3",
      "kpId": "his-19",
      "type": "choice",
      "difficulty": 2,
      "stem": "法国大革命爆发于（　）",
      "options": [
        "1789年",
        "1776年",
        "1689年",
        "1848年"
      ],
      "answer": "1789年",
      "answerIndex": 0,
      "explanation": "攻占巴士底狱。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q19-4",
      "kpId": "his-19",
      "type": "fill",
      "difficulty": 2,
      "stem": "美国《独立宣言》发表于____年。",
      "options": [],
      "answer": "1776",
      "explanation": "1776年7月4日。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q19-5",
      "kpId": "his-19",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1688年光荣革命、1689年权利法案；1776年美国独立宣言；1789年法国人权宣言；孟德斯鸠三权分立、卢梭社会契约。\n结合材料与所学知识，说明启蒙运动与资产阶级革命关系。",
      "options": [],
      "answer": "启蒙批判封建专制、宣传自由平等民主法治，为革命提供思想武器；革命实践又传播启蒙思想，推动资本主义制度确立。",
      "explanation": "要点：思想与实践互动。",
      "rootCauseHint": "单向因果。"
    },
    {
      "id": "his-q20-1",
      "kpId": "his-20",
      "type": "choice",
      "difficulty": 1,
      "stem": "第一次工业革命开始的标志通常是（　）",
      "options": [
        "瓦特蒸汽机1769年专利即全部完成",
        "1825年铁路通车",
        "19世纪电力应用",
        "18世纪60年代珍妮纺纱机发明"
      ],
      "answer": "18世纪60年代珍妮纺纱机发明",
      "answerIndex": 3,
      "explanation": "棉纺织业革新。",
      "rootCauseHint": "标志记混。"
    },
    {
      "id": "his-q20-2",
      "kpId": "his-20",
      "type": "choice",
      "difficulty": 2,
      "stem": "第二次工业革命的标志是（　）",
      "options": [
        "电力与内燃机广泛应用",
        "蒸汽机",
        "纺纱机",
        "活字印刷"
      ],
      "answer": "电力与内燃机广泛应用",
      "answerIndex": 0,
      "explanation": "电进入生产生活。",
      "rootCauseHint": "两次革命混。"
    },
    {
      "id": "his-q20-3",
      "kpId": "his-20",
      "type": "choice",
      "difficulty": 2,
      "stem": "工业革命对世界市场的影响是（　）",
      "options": [
        "各国自给自足",
        "世界市场最终形成",
        "殖民体系瓦解",
        "贸易停止"
      ],
      "answer": "世界市场最终形成",
      "answerIndex": 1,
      "explanation": "商品资本全球流动。",
      "rootCauseHint": "影响判断错。"
    },
    {
      "id": "his-q20-4",
      "kpId": "his-20",
      "type": "fill",
      "difficulty": 2,
      "stem": "工业革命后主要生产组织形式是____制度。",
      "options": [],
      "answer": "工厂",
      "explanation": "机器大生产。",
      "rootCauseHint": "组织记混。"
    },
    {
      "id": "his-q20-5",
      "kpId": "his-20",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1765年珍妮纺纱机、1785年瓦特改良蒸汽机投入使用，19世纪后期电力、内燃机、汽车飞机出现。\n结合材料与所学知识，分析工业革命双面影响。",
      "options": [],
      "answer": "生产力飞跃、城市化、世界市场形成；同时贫富分化、环境污染、工人境遇恶化、殖民扩张加剧。",
      "explanation": "要点：双面影响。",
      "rootCauseHint": "只写进步。"
    },
    {
      "id": "his-q21-1",
      "kpId": "his-21",
      "type": "choice",
      "difficulty": 1,
      "stem": "马克思主义诞生标志是（　）",
      "options": [
        "1848年《共产党宣言》发表",
        "1871年巴黎公社",
        "1917年十月革命",
        "1864年第一国际"
      ],
      "answer": "1848年《共产党宣言》发表",
      "answerIndex": 0,
      "explanation": "宣言阐述科学社会主义。",
      "rootCauseHint": "标志记混。"
    },
    {
      "id": "his-q21-2",
      "kpId": "his-21",
      "type": "choice",
      "difficulty": 2,
      "stem": "巴黎公社发生于（　）",
      "options": [
        "1848年",
        "1871年",
        "1789年",
        "1917年"
      ],
      "answer": "1871年",
      "answerIndex": 1,
      "explanation": "普法战争后。",
      "rootCauseHint": "年代记混。"
    },
    {
      "id": "his-q21-3",
      "kpId": "his-21",
      "type": "choice",
      "difficulty": 2,
      "stem": "亚洲觉醒的代表事件包括（　）",
      "options": [
        "明治维新在20世纪",
        "朝鲜三一运动在19世纪",
        "印度民族解放运动、土耳其革命、辛亥革命",
        "越南八月革命"
      ],
      "answer": "印度民族解放运动、土耳其革命、辛亥革命",
      "answerIndex": 2,
      "explanation": "20世纪初亚洲觉醒。",
      "rootCauseHint": "事件年代混。"
    },
    {
      "id": "his-q21-4",
      "kpId": "his-21",
      "type": "fill",
      "difficulty": 2,
      "stem": "科学社会主义理论基石是唯物史观和____。",
      "options": [],
      "answer": "剩余价值学说",
      "explanation": "两大发现。",
      "rootCauseHint": "基石记混。"
    },
    {
      "id": "his-q21-5",
      "kpId": "his-21",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1848年宣言发表，1871年巴黎公社，1857—1859年印度民族起义，19世纪末20世纪初亚洲觉醒。\n结合材料与所学知识，说明马克思主义诞生的条件。",
      "options": [],
      "answer": "工业革命后资本主义弊端暴露，工人运动兴起，马克思恩格斯批判继承德法英思想成果，创立科学社会主义。",
      "explanation": "要点：经济阶级思想三因。",
      "rootCauseHint": "只写人物。"
    },
    {
      "id": "his-q22-1",
      "kpId": "his-22",
      "type": "choice",
      "difficulty": 1,
      "stem": "一战爆发的导火线是（　）",
      "options": [
        "1939年德国进攻波兰",
        "1914年萨拉热窝事件",
        "1917年十月革命",
        "1929年经济危机"
      ],
      "answer": "1914年萨拉热窝事件",
      "answerIndex": 1,
      "explanation": "奥匈皇储被刺。",
      "rootCauseHint": "导火线记混。"
    },
    {
      "id": "his-q22-2",
      "kpId": "his-22",
      "type": "choice",
      "difficulty": 2,
      "stem": "十月革命的性质是（　）",
      "options": [
        "资产阶级民主革命",
        "民族解放战争",
        "社会主义革命",
        "宫廷政变"
      ],
      "answer": "社会主义革命",
      "answerIndex": 2,
      "explanation": "建立苏维埃政权。",
      "rootCauseHint": "性质判断错。"
    },
    {
      "id": "his-q22-3",
      "kpId": "his-22",
      "type": "choice",
      "difficulty": 2,
      "stem": "凡尔赛体系确立于（　）",
      "options": [
        "1921年华盛顿会议",
        "1945年雅尔塔会议",
        "1914年一战爆发",
        "1919年巴黎和会"
      ],
      "answer": "1919年巴黎和会",
      "answerIndex": 3,
      "explanation": "对德和约体系。",
      "rootCauseHint": "体系会议混。"
    },
    {
      "id": "his-q22-4",
      "kpId": "his-22",
      "type": "fill",
      "difficulty": 2,
      "stem": "1917年____革命推翻沙皇专制。",
      "options": [],
      "answer": "二月",
      "explanation": "二月革命后二月十月区分。",
      "rootCauseHint": "两次革命混。"
    },
    {
      "id": "his-q22-5",
      "kpId": "his-22",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1914年萨拉热窝事件引发一战，1917年俄国二月革命推翻沙皇、十月革命建立苏维埃政权，1919年巴黎和会。\n结合材料与所学知识，分析十月革命的历史意义。",
      "options": [],
      "answer": "建立第一个社会主义国家，开辟人类历史新纪元，鼓舞殖民地半殖民地民族解放，促进马克思主义传播。",
      "explanation": "要点：国内国际意义。",
      "rootCauseHint": "只写俄国影响。"
    },
    {
      "id": "his-q23-1",
      "kpId": "his-23",
      "type": "choice",
      "difficulty": 1,
      "stem": "二战全面爆发的标志是（　）",
      "options": [
        "1941年珍珠港",
        "1937年七七事变",
        "1939年德国进攻波兰",
        "1938年慕尼黑协定"
      ],
      "answer": "1939年德国进攻波兰",
      "answerIndex": 2,
      "explanation": "欧洲战场爆发。",
      "rootCauseHint": "爆发标志辨析。"
    },
    {
      "id": "his-q23-2",
      "kpId": "his-23",
      "type": "choice",
      "difficulty": 2,
      "stem": "二战后美苏冷战开始的标志是（　）",
      "options": [
        "1945年联合国成立",
        "1949年北约成立",
        "1955年华约成立",
        "1947年杜鲁门主义提出"
      ],
      "answer": "1947年杜鲁门主义提出",
      "answerIndex": 3,
      "explanation": "遏制共产主义。",
      "rootCauseHint": "标志记混。"
    },
    {
      "id": "his-q23-3",
      "kpId": "his-23",
      "type": "choice",
      "difficulty": 2,
      "stem": "两极格局正式形成的标志是（　）",
      "options": [
        "1955年华约成立",
        "1947年杜鲁门主义",
        "1949年北约成立",
        "1991年苏联解体"
      ],
      "answer": "1955年华约成立",
      "answerIndex": 0,
      "explanation": "北约华约对峙。",
      "rootCauseHint": "形成标志混。"
    },
    {
      "id": "his-q23-4",
      "kpId": "his-23",
      "type": "fill",
      "difficulty": 2,
      "stem": "1991年____解体，冷战结束。",
      "options": [],
      "answer": "苏联",
      "explanation": "苏联解体。",
      "rootCauseHint": "事件记混。"
    },
    {
      "id": "his-q23-5",
      "kpId": "his-23",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：1939年德国进攻波兰，1941年苏德战争太平洋战争，1945年联合国成立，1949年北约、1955年华约。\n结合材料与所学知识，概括冷战格局的特点与影响。",
      "options": [],
      "answer": "美苏对峙、局部热战、军备竞赛，世界长期分裂紧张；也避免新的世界大战，促进科技竞争与第三世界兴起。",
      "explanation": "要点：特点影响。",
      "rootCauseHint": "把冷战说成全面战争。"
    },
    {
      "id": "his-q24-1",
      "kpId": "his-24",
      "type": "choice",
      "difficulty": 1,
      "stem": "世界多极化趋势加强的主要原因是（　）",
      "options": [
        "美国一家独大",
        "苏联恢复",
        "殖民体系重建",
        "多个力量中心崛起"
      ],
      "answer": "多个力量中心崛起",
      "answerIndex": 3,
      "explanation": "欧盟中国日本俄罗斯等。",
      "rootCauseHint": "原因判断错。"
    },
    {
      "id": "his-q24-2",
      "kpId": "his-24",
      "type": "choice",
      "difficulty": 2,
      "stem": "经济全球化的负面影响包括（　）",
      "options": [
        "风险传导、发展不平衡加剧",
        "贸易完全停止",
        "各国收入自动均等",
        "主权自动消失"
      ],
      "answer": "风险传导、发展不平衡加剧",
      "answerIndex": 0,
      "explanation": "机遇挑战并存。",
      "rootCauseHint": "影响单面。"
    },
    {
      "id": "his-q24-3",
      "kpId": "his-24",
      "type": "choice",
      "difficulty": 2,
      "stem": "欧盟成立的标志是（　）",
      "options": [
        "1951年煤钢共同体",
        "1993年《马斯特里赫特条约》生效",
        "1967年欧共体",
        "2002年欧元流通即欧盟成立"
      ],
      "answer": "1993年《马斯特里赫特条约》生效",
      "answerIndex": 1,
      "explanation": "欧盟正式成立。",
      "rootCauseHint": "一体化进程混。"
    },
    {
      "id": "his-q24-4",
      "kpId": "his-24",
      "type": "fill",
      "difficulty": 2,
      "stem": "当代人类共同问题包括气候变化、环境污染、____等。",
      "options": [],
      "answer": "重大传染病（或恐怖主义、粮食安全）",
      "explanation": "全球治理需求。",
      "rootCauseHint": "问题记混。"
    },
    {
      "id": "his-q24-5",
      "kpId": "his-24",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：欧盟成立、中国崛起、发展中国家群体性崛起，互联网普及，气候变化、疫情等全球问题凸显。\n结合材料与所学知识，分析当代世界发展趋势。",
      "options": [],
      "answer": "政治多极化、经济全球化、社会信息化深入发展，和平发展合作共赢成潮流，同时霸权主义、地区冲突、全球问题挑战治理。",
      "explanation": "要点：趋势+挑战。",
      "rootCauseHint": "只写多极化。"
    }
  ],
  "probes": [
    {
      "id": "his-pr01-1",
      "kpId": "his-01",
      "knowledgePointId": "his-01",
      "stem": "关于「中华文明起源与早期国家」，下列说法正确的是（　）",
      "options": [
        "夏朝约公元前2070年建立，是中国历史上第一个王朝，世袭制代替禅让制。",
        "商朝是中国第一个王朝",
        "分封制下诸侯国完全独立于周天子",
        "甲骨文是西周时期的文字"
      ],
      "answerIndex": 0,
      "answer": "夏朝约公元前2070年建立，是中国历史上第一个王朝，世袭制代替禅让制。",
      "category": "concept",
      "lesson": "夏朝约公元前2070年建立，是中国历史上第一个王朝，世袭制代替禅让制。",
      "explanation": "夏朝约公元前2070年建立，是中国历史上第一个王朝，世袭制代替禅让制。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr01-2",
      "kpId": "his-01",
      "knowledgePointId": "his-01",
      "stem": "西周政治制度以分封制为核心，以（　）为纽带。",
      "options": [
        "科举制",
        "郡县制",
        "宗法制（血缘关系）",
        "行省制"
      ],
      "answerIndex": 2,
      "answer": "宗法制（血缘关系）",
      "category": "concept",
      "lesson": "宗法制维系分封秩序。",
      "explanation": "宗法制维系分封秩序。",
      "rootCauseHint": "制度记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr02-1",
      "kpId": "his-02",
      "knowledgePointId": "his-02",
      "stem": "关于「春秋战国变革与百家争鸣」，下列说法正确的是（　）",
      "options": [
        "百家争鸣发生在秦朝统一之后",
        "春秋战国社会大变革根源是生产力发展、井田制瓦解与新兴地主阶级崛起。",
        "商鞅变法维护了世卿世禄制",
        "孔子主张法治严刑峻法"
      ],
      "answerIndex": 1,
      "answer": "春秋战国社会大变革根源是生产力发展、井田制瓦解与新兴地主阶级崛起。",
      "category": "concept",
      "lesson": "春秋战国社会大变革根源是生产力发展、井田制瓦解与新兴地主阶级崛起。",
      "explanation": "春秋战国社会大变革根源是生产力发展、井田制瓦解与新兴地主阶级崛起。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr02-2",
      "kpId": "his-02",
      "knowledgePointId": "his-02",
      "stem": "法家集大成者韩非子主张以（　）治国。",
      "options": [
        "仁政",
        "无为",
        "兼爱",
        "法治"
      ],
      "answerIndex": 3,
      "answer": "法治",
      "category": "concept",
      "lesson": "法术势结合。",
      "explanation": "法术势结合。",
      "rootCauseHint": "主张记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr03-1",
      "kpId": "his-03",
      "knowledgePointId": "his-03",
      "stem": "关于「秦汉统一多民族国家」，下列说法正确的是（　）",
      "options": [
        "秦朝实行分封制管理全国",
        "汉武帝罢黜百家后儒学被消灭",
        "公元前221年秦统一六国，确立皇帝制度、三公九卿与郡县制，中央集权制度形成。",
        "张骞出使西域在唐朝"
      ],
      "answerIndex": 2,
      "answer": "公元前221年秦统一六国，确立皇帝制度、三公九卿与郡县制，中央集权制度形成。",
      "category": "concept",
      "lesson": "公元前221年秦统一六国，确立皇帝制度、三公九卿与郡县制，中央集权制度形成。",
      "explanation": "公元前221年秦统一六国，确立皇帝制度、三公九卿与郡县制，中央集权制度形成。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr03-2",
      "kpId": "his-03",
      "knowledgePointId": "his-03",
      "stem": "张骞出使西域开通了（　），促进中外交流。",
      "options": [
        "丝绸之路",
        "海上丝绸之路始于张骞",
        "京杭大运河",
        "茶马古道"
      ],
      "answerIndex": 0,
      "answer": "丝绸之路",
      "category": "concept",
      "lesson": "陆上丝绸之路。",
      "explanation": "陆上丝绸之路。",
      "rootCauseHint": "路线记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr04-1",
      "kpId": "his-04",
      "knowledgePointId": "his-04",
      "stem": "关于「三国两晋南北朝民族交融」，下列说法正确的是（　）",
      "options": [
        "三国两晋南北朝中国长期统一",
        "江南开发始于明朝",
        "孝文帝是汉族皇帝推行鲜卑化",
        "孝文帝改革推行汉化政策，促进北方民族交融，为隋唐统一奠定基础。"
      ],
      "answerIndex": 3,
      "answer": "孝文帝改革推行汉化政策，促进北方民族交融，为隋唐统一奠定基础。",
      "category": "concept",
      "lesson": "孝文帝改革推行汉化政策，促进北方民族交融，为隋唐统一奠定基础。",
      "explanation": "孝文帝改革推行汉化政策，促进北方民族交融，为隋唐统一奠定基础。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr04-2",
      "kpId": "his-04",
      "knowledgePointId": "his-04",
      "stem": "439年北魏统一（　），结束十六国分裂。",
      "options": [
        "全国",
        "北方（黄河流域）",
        "江南",
        "西域"
      ],
      "answerIndex": 1,
      "answer": "北方（黄河流域）",
      "category": "concept",
      "lesson": "南北朝对峙形成。",
      "explanation": "南北朝对峙形成。",
      "rootCauseHint": "统一范围夸大。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr05-1",
      "kpId": "his-05",
      "knowledgePointId": "his-05",
      "stem": "关于「隋唐统一与制度文化繁荣」，下列说法正确的是（　）",
      "options": [
        "科举制创立于隋朝、完善于唐朝，以考试选官打破世家大族垄断。",
        "科举制创立于唐朝",
        "安史之乱发生在唐太宗时期",
        "三省六部制是宋朝制度"
      ],
      "answerIndex": 0,
      "answer": "科举制创立于隋朝、完善于唐朝，以考试选官打破世家大族垄断。",
      "category": "concept",
      "lesson": "科举制创立于隋朝、完善于唐朝，以考试选官打破世家大族垄断。",
      "explanation": "科举制创立于隋朝、完善于唐朝，以考试选官打破世家大族垄断。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr05-2",
      "kpId": "his-05",
      "knowledgePointId": "his-05",
      "stem": "唐朝由盛转衰的转折点是（　）。",
      "options": [
        "玄武门之变",
        "黄巢起义",
        "安史之乱",
        "靖康之变"
      ],
      "answerIndex": 2,
      "answer": "安史之乱",
      "category": "concept",
      "lesson": "安史之乱后藩镇割据。",
      "explanation": "安史之乱后藩镇割据。",
      "rootCauseHint": "事件年代错。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr06-1",
      "kpId": "his-06",
      "knowledgePointId": "his-06",
      "stem": "关于「宋元政治经济文化」，下列说法正确的是（　）",
      "options": [
        "宋朝实行三省六部制且武将地位极高",
        "元朝实行行省制度，是中国省制的开端，加强了对全国的统治。",
        "经济重心南移完成于唐朝安史之乱前",
        "元朝首都是南京"
      ],
      "answerIndex": 1,
      "answer": "元朝实行行省制度，是中国省制的开端，加强了对全国的统治。",
      "category": "concept",
      "lesson": "元朝实行行省制度，是中国省制的开端，加强了对全国的统治。",
      "explanation": "元朝实行行省制度，是中国省制的开端，加强了对全国的统治。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr06-2",
      "kpId": "his-06",
      "knowledgePointId": "his-06",
      "stem": "经济重心南移最终完成于（　）时期。",
      "options": [
        "唐朝",
        "北宋初",
        "明朝",
        "南宋"
      ],
      "answerIndex": 3,
      "answer": "南宋",
      "category": "concept",
      "lesson": "南宋南方经济超北方。",
      "explanation": "南宋南方经济超北方。",
      "rootCauseHint": "完成时间记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr07-1",
      "kpId": "his-07",
      "knowledgePointId": "his-07",
      "stem": "关于「明清君主专制与疆域治理」，下列说法正确的是（　）",
      "options": [
        "内阁是明朝法定中央行政机构且权力高于皇帝",
        "军机处设立于康熙时期",
        "明太祖废丞相、清雍正设军机处，君主专制达到顶峰。",
        "郑和下西洋在清朝"
      ],
      "answerIndex": 2,
      "answer": "明太祖废丞相、清雍正设军机处，君主专制达到顶峰。",
      "category": "concept",
      "lesson": "明太祖废丞相、清雍正设军机处，君主专制达到顶峰。",
      "explanation": "明太祖废丞相、清雍正设军机处，君主专制达到顶峰。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr07-2",
      "kpId": "his-07",
      "knowledgePointId": "his-07",
      "stem": "1684年清朝设置（　）管理台湾。",
      "options": [
        "台湾府",
        "台湾省",
        "澎湖巡检司",
        "驻藏大臣"
      ],
      "answerIndex": 0,
      "answer": "台湾府",
      "category": "concept",
      "lesson": "1683收复台湾，1684设府。",
      "explanation": "1683收复台湾，1684设府。",
      "rootCauseHint": "年代机构混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr08-1",
      "kpId": "his-08",
      "knowledgePointId": "his-08",
      "stem": "关于「晚清内忧外患与救亡探索」，下列说法正确的是（　）",
      "options": [
        "鸦片战争发生于1856年",
        "洋务运动主张推翻清朝建立共和",
        "甲午战争中国获胜",
        "1840年鸦片战争是中国近代史开端，中国开始沦为半殖民地半封建社会。"
      ],
      "answerIndex": 3,
      "answer": "1840年鸦片战争是中国近代史开端，中国开始沦为半殖民地半封建社会。",
      "category": "concept",
      "lesson": "1840年鸦片战争是中国近代史开端，中国开始沦为半殖民地半封建社会。",
      "explanation": "1840年鸦片战争是中国近代史开端，中国开始沦为半殖民地半封建社会。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr08-2",
      "kpId": "his-08",
      "knowledgePointId": "his-08",
      "stem": "太平天国定都（　），颁布《天朝田亩制度》。",
      "options": [
        "北京",
        "天京（南京）",
        "武汉",
        "广州"
      ],
      "answerIndex": 1,
      "answer": "天京（南京）",
      "category": "concept",
      "lesson": "1853年定都天京。",
      "explanation": "1853年定都天京。",
      "rootCauseHint": "都城记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr09-1",
      "kpId": "his-09",
      "knowledgePointId": "his-09",
      "stem": "关于「辛亥革命与中华民国建立」，下列说法正确的是（　）",
      "options": [
        "1911年武昌起义、1912年中华民国成立，辛亥革命结束两千多年君主专制制度。",
        "辛亥革命彻底改变了中国半殖民地半封建社会性质",
        "中华民国成立于1911年10月10日",
        "袁世凯是辛亥革命领导者"
      ],
      "answerIndex": 0,
      "answer": "1911年武昌起义、1912年中华民国成立，辛亥革命结束两千多年君主专制制度。",
      "category": "concept",
      "lesson": "1911年武昌起义、1912年中华民国成立，辛亥革命结束两千多年君主专制制度。",
      "explanation": "1911年武昌起义、1912年中华民国成立，辛亥革命结束两千多年君主专制制度。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr09-2",
      "kpId": "his-09",
      "knowledgePointId": "his-09",
      "stem": "辛亥革命结束了中国两千多年的（　）制度。",
      "options": [
        "封建土地",
        "科举",
        "君主专制",
        "分封"
      ],
      "answerIndex": 2,
      "answer": "君主专制",
      "category": "concept",
      "lesson": "结束帝制。",
      "explanation": "结束帝制。",
      "rootCauseHint": "概念夸大。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr10-1",
      "kpId": "his-10",
      "knowledgePointId": "his-10",
      "stem": "关于「五四运动与中国共产党成立」，下列说法正确的是（　）",
      "options": [
        "五四运动发生于1915年",
        "1919年五四运动是中国新民主主义革命开端，1921年中共一大宣告中国共产党成立。",
        "中共一大在北京天安门召开并完成全部议程",
        "新文化运动主张尊孔复古"
      ],
      "answerIndex": 1,
      "answer": "1919年五四运动是中国新民主主义革命开端，1921年中共一大宣告中国共产党成立。",
      "category": "concept",
      "lesson": "1919年五四运动是中国新民主主义革命开端，1921年中共一大宣告中国共产党成立。",
      "explanation": "1919年五四运动是中国新民主主义革命开端，1921年中共一大宣告中国共产党成立。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr10-2",
      "kpId": "his-10",
      "knowledgePointId": "his-10",
      "stem": "新文化运动高举（　）与科学两面旗帜。",
      "options": [
        "君主",
        "复古",
        "迷信",
        "民主"
      ],
      "answerIndex": 3,
      "answer": "民主",
      "category": "concept",
      "lesson": "德先生赛先生。",
      "explanation": "德先生赛先生。",
      "rootCauseHint": "旗帜记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr11-1",
      "kpId": "his-11",
      "knowledgePointId": "his-11",
      "stem": "关于「国共合作与革命道路探索」，下列说法正确的是（　）",
      "options": [
        "南昌起义发生于1926年北伐开始时",
        "长征结束于1935年遵义会议",
        "井冈山道路是农村包围城市、武装夺取政权道路，符合中国国情。",
        "井冈山道路主张先占大城市"
      ],
      "answerIndex": 2,
      "answer": "井冈山道路是农村包围城市、武装夺取政权道路，符合中国国情。",
      "category": "concept",
      "lesson": "井冈山道路是农村包围城市、武装夺取政权道路，符合中国国情。",
      "explanation": "井冈山道路是农村包围城市、武装夺取政权道路，符合中国国情。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr11-2",
      "kpId": "his-11",
      "knowledgePointId": "his-11",
      "stem": "1927年8月1日（　）打响武装反抗国民党反动派第一枪。",
      "options": [
        "南昌起义",
        "秋收起义",
        "广州起义",
        "武昌起义"
      ],
      "answerIndex": 0,
      "answer": "南昌起义",
      "category": "concept",
      "lesson": "建军节由来。",
      "explanation": "建军节由来。",
      "rootCauseHint": "起义记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr12-1",
      "kpId": "his-12",
      "knowledgePointId": "his-12",
      "stem": "关于「全民族抗日战争」，下列说法正确的是（　）",
      "options": [
        "九一八事变标志全民族抗战开始",
        "台儿庄大捷是共产党敌后战场战役",
        "抗战胜利在1946年",
        "1937年七七事变标志全民族抗战开始，1945年日本投降，中国抗战胜利。"
      ],
      "answerIndex": 3,
      "answer": "1937年七七事变标志全民族抗战开始，1945年日本投降，中国抗战胜利。",
      "category": "concept",
      "lesson": "1937年七七事变标志全民族抗战开始，1945年日本投降，中国抗战胜利。",
      "explanation": "1937年七七事变标志全民族抗战开始，1945年日本投降，中国抗战胜利。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr12-2",
      "kpId": "his-12",
      "knowledgePointId": "his-12",
      "stem": "1945年（　）日本宣布无条件投降。",
      "options": [
        "9月2日",
        "8月15日",
        "9月3日",
        "8月6日"
      ],
      "answerIndex": 1,
      "answer": "8月15日",
      "category": "concept",
      "lesson": "8月15宣布，9月2签降书，9月3胜利纪念日。",
      "explanation": "8月15宣布，9月2签降书，9月3胜利纪念日。",
      "rootCauseHint": "日期辨析。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr13-1",
      "kpId": "his-13",
      "knowledgePointId": "his-13",
      "stem": "关于「解放战争与新中国成立」，下列说法正确的是（　）",
      "options": [
        "1949年10月1日中华人民共和国成立，中国人民从此站起来了。",
        "重庆谈判后内战立即全面爆发于1945年",
        "三大战役顺序是平津、淮海、辽沈",
        "新中国成立标志社会主义制度确立"
      ],
      "answerIndex": 0,
      "answer": "1949年10月1日中华人民共和国成立，中国人民从此站起来了。",
      "category": "concept",
      "lesson": "1949年10月1日中华人民共和国成立，中国人民从此站起来了。",
      "explanation": "1949年10月1日中华人民共和国成立，中国人民从此站起来了。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr13-2",
      "kpId": "his-13",
      "knowledgePointId": "his-13",
      "stem": "1949年9月（　）通过《共同纲领》，起临时宪法作用。",
      "options": [
        "中共七大",
        "第一届全国人大",
        "中国人民政治协商会议第一届全体会议",
        "中共八大"
      ],
      "answerIndex": 2,
      "answer": "中国人民政治协商会议第一届全体会议",
      "category": "concept",
      "lesson": "政协会议筹备建国。",
      "explanation": "政协会议筹备建国。",
      "rootCauseHint": "会议记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr14-1",
      "kpId": "his-14",
      "knowledgePointId": "his-14",
      "stem": "关于「社会主义建设探索（1949—1978）」，下列说法正确的是（　）",
      "options": [
        "一五计划完成于1953年",
        "1956年社会主义改造基本完成、制度确立，一五计划奠定工业化初步基础。",
        "大跃进使经济高速健康发展",
        "第一颗原子弹爆炸于1970年"
      ],
      "answerIndex": 1,
      "answer": "1956年社会主义改造基本完成、制度确立，一五计划奠定工业化初步基础。",
      "category": "concept",
      "lesson": "1956年社会主义改造基本完成、制度确立，一五计划奠定工业化初步基础。",
      "explanation": "1956年社会主义改造基本完成、制度确立，一五计划奠定工业化初步基础。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr14-2",
      "kpId": "his-14",
      "knowledgePointId": "his-14",
      "stem": "1950—1952年（　）废除封建土地制度。",
      "options": [
        "三大改造",
        "家庭联产承包",
        "人民公社化",
        "土地改革"
      ],
      "answerIndex": 3,
      "answer": "土地改革",
      "category": "concept",
      "lesson": "土改解放农村生产力。",
      "explanation": "土改解放农村生产力。",
      "rootCauseHint": "改革记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr15-1",
      "kpId": "his-15",
      "knowledgePointId": "his-15",
      "stem": "关于「改革开放与中国特色社会主义」，下列说法正确的是（　）",
      "options": [
        "改革开放始于1992年南方谈话",
        "经济特区最早在上海浦东设立",
        "1978年十一届三中全会开启改革开放，1992年确立社会主义市场经济体制改革目标。",
        "家庭联产承包改变了土地集体所有性质"
      ],
      "answerIndex": 2,
      "answer": "1978年十一届三中全会开启改革开放，1992年确立社会主义市场经济体制改革目标。",
      "category": "concept",
      "lesson": "1978年十一届三中全会开启改革开放，1992年确立社会主义市场经济体制改革目标。",
      "explanation": "1978年十一届三中全会开启改革开放，1992年确立社会主义市场经济体制改革目标。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr15-2",
      "kpId": "his-15",
      "knowledgePointId": "his-15",
      "stem": "中国加入世界贸易组织是在（　）年。",
      "options": [
        "2001",
        "1992",
        "2008",
        "2013"
      ],
      "answerIndex": 0,
      "answer": "2001",
      "category": "concept",
      "lesson": "2001年12月加入。",
      "explanation": "2001年12月加入。",
      "rootCauseHint": "年代记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr16-1",
      "kpId": "his-16",
      "knowledgePointId": "his-16",
      "stem": "关于「古代文明与希腊罗马」，下列说法正确的是（　）",
      "options": [
        "雅典民主是全体居民的民主",
        "罗马法只适用于罗马公民且从未发展",
        "古埃及文明发源于两河流域",
        "雅典民主政治是公民直接参与，但妇女、奴隶、外邦人被排除，具有局限性。"
      ],
      "answerIndex": 3,
      "answer": "雅典民主政治是公民直接参与，但妇女、奴隶、外邦人被排除，具有局限性。",
      "category": "concept",
      "lesson": "雅典民主政治是公民直接参与，但妇女、奴隶、外邦人被排除，具有局限性。",
      "explanation": "雅典民主政治是公民直接参与，但妇女、奴隶、外邦人被排除，具有局限性。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr16-2",
      "kpId": "his-16",
      "knowledgePointId": "his-16",
      "stem": "希腊城邦的典型特征是（　）、独立自治。",
      "options": [
        "大一统",
        "小国寡民",
        "君主专制",
        "中央集权"
      ],
      "answerIndex": 1,
      "answer": "小国寡民",
      "category": "concept",
      "lesson": "城邦特征。",
      "explanation": "城邦特征。",
      "rootCauseHint": "特征记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr17-1",
      "kpId": "his-17",
      "knowledgePointId": "his-17",
      "stem": "关于「中古世界的多元面貌」，下列说法正确的是（　）",
      "options": [
        "中古西欧实行封君封臣制度与庄园经济，教会拥有重要影响。",
        "中古欧洲实行中央集权郡县制",
        "伊斯兰教创立于公元前7世纪",
        "日本幕府统治始于明治维新"
      ],
      "answerIndex": 0,
      "answer": "中古西欧实行封君封臣制度与庄园经济，教会拥有重要影响。",
      "category": "concept",
      "lesson": "中古西欧实行封君封臣制度与庄园经济，教会拥有重要影响。",
      "explanation": "中古西欧实行封君封臣制度与庄园经济，教会拥有重要影响。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr17-2",
      "kpId": "his-17",
      "knowledgePointId": "his-17",
      "stem": "中古西欧城市自治运动促进了（　）阶层的形成。",
      "options": [
        "农民",
        "奴隶",
        "市民",
        "武士"
      ],
      "answerIndex": 2,
      "answer": "市民",
      "category": "concept",
      "lesson": "市民阶级兴起。",
      "explanation": "市民阶级兴起。",
      "rootCauseHint": "阶层记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr18-1",
      "kpId": "his-18",
      "knowledgePointId": "his-18",
      "stem": "关于「走向整体世界与全球联系」，下列说法正确的是（　）",
      "options": [
        "哥伦布首次环球航行",
        "1492年哥伦布到达美洲，1500年前后新航路开辟使世界开始连为整体。",
        "新航路开辟对美洲原住民只有好处",
        "麦哲伦船队1488年完成环球航行"
      ],
      "answerIndex": 1,
      "answer": "1492年哥伦布到达美洲，1500年前后新航路开辟使世界开始连为整体。",
      "category": "concept",
      "lesson": "1492年哥伦布到达美洲，1500年前后新航路开辟使世界开始连为整体。",
      "explanation": "1492年哥伦布到达美洲，1500年前后新航路开辟使世界开始连为整体。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr18-2",
      "kpId": "his-18",
      "knowledgePointId": "his-18",
      "stem": "玉米、马铃薯等作物由（　）传入其他大洲，丰富食物种类。",
      "options": [
        "欧洲",
        "非洲",
        "亚洲",
        "美洲"
      ],
      "answerIndex": 3,
      "answer": "美洲",
      "category": "concept",
      "lesson": "美洲作物全球传播。",
      "explanation": "美洲作物全球传播。",
      "rootCauseHint": "来源记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr19-1",
      "kpId": "his-19",
      "knowledgePointId": "his-19",
      "stem": "关于「资本主义制度确立与启蒙运动」，下列说法正确的是（　）",
      "options": [
        "英国君主立宪制确立于1640年革命爆发时",
        "启蒙运动主张君权神授",
        "1689年英国《权利法案》确立君主立宪制，1789年法国大革命爆发。",
        "美国独立战争发生于18世纪末法国大革命之后"
      ],
      "answerIndex": 2,
      "answer": "1689年英国《权利法案》确立君主立宪制，1789年法国大革命爆发。",
      "category": "concept",
      "lesson": "1689年英国《权利法案》确立君主立宪制，1789年法国大革命爆发。",
      "explanation": "1689年英国《权利法案》确立君主立宪制，1789年法国大革命爆发。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr19-2",
      "kpId": "his-19",
      "knowledgePointId": "his-19",
      "stem": "美国《独立宣言》发表于（　）年。",
      "options": [
        "1776",
        "1787",
        "1789",
        "1861"
      ],
      "answerIndex": 0,
      "answer": "1776",
      "category": "concept",
      "lesson": "1776年7月4日。",
      "explanation": "1776年7月4日。",
      "rootCauseHint": "年代记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr20-1",
      "kpId": "his-20",
      "knowledgePointId": "his-20",
      "stem": "关于「工业革命与世界市场」，下列说法正确的是（　）",
      "options": [
        "工业革命首先发生在法国",
        "第二次工业革命标志是蒸汽机发明",
        "工业革命消除了贫富差距",
        "第一次工业革命始于18世纪60年代英国，蒸汽机广泛应用；第二次以电力内燃机为标志。"
      ],
      "answerIndex": 3,
      "answer": "第一次工业革命始于18世纪60年代英国，蒸汽机广泛应用；第二次以电力内燃机为标志。",
      "category": "concept",
      "lesson": "第一次工业革命始于18世纪60年代英国，蒸汽机广泛应用；第二次以电力内燃机为标志。",
      "explanation": "第一次工业革命始于18世纪60年代英国，蒸汽机广泛应用；第二次以电力内燃机为标志。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr20-2",
      "kpId": "his-20",
      "knowledgePointId": "his-20",
      "stem": "工业革命后主要生产组织形式是（　）制度。",
      "options": [
        "手工工场",
        "工厂",
        "庄园",
        "行会"
      ],
      "answerIndex": 1,
      "answer": "工厂",
      "category": "concept",
      "lesson": "机器大生产。",
      "explanation": "机器大生产。",
      "rootCauseHint": "组织记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr21-1",
      "kpId": "his-21",
      "knowledgePointId": "his-21",
      "stem": "关于「马克思主义诞生与民族民主运动」，下列说法正确的是（　）",
      "options": [
        "1848年《共产党宣言》发表标志马克思主义诞生，1871年巴黎公社是无产阶级政权首次尝试。",
        "马克思主义诞生于1917年十月革命",
        "巴黎公社建立了社会主义国家并长期存在",
        "印度民族起义发生于20世纪"
      ],
      "answerIndex": 0,
      "answer": "1848年《共产党宣言》发表标志马克思主义诞生，1871年巴黎公社是无产阶级政权首次尝试。",
      "category": "concept",
      "lesson": "1848年《共产党宣言》发表标志马克思主义诞生，1871年巴黎公社是无产阶级政权首次尝试。",
      "explanation": "1848年《共产党宣言》发表标志马克思主义诞生，1871年巴黎公社是无产阶级政权首次尝试。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr21-2",
      "kpId": "his-21",
      "knowledgePointId": "his-21",
      "stem": "科学社会主义理论基石是唯物史观和（　）。",
      "options": [
        "阶级斗争学说单独",
        "空想社会主义",
        "剩余价值学说",
        "进化论"
      ],
      "answerIndex": 2,
      "answer": "剩余价值学说",
      "category": "concept",
      "lesson": "两大发现。",
      "explanation": "两大发现。",
      "rootCauseHint": "基石记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr22-1",
      "kpId": "his-22",
      "knowledgePointId": "his-22",
      "stem": "关于「一战、十月革命与国际秩序」，下列说法正确的是（　）",
      "options": [
        "一战爆发于1917年",
        "1914—1918年第一次世界大战，1917年十月革命建立第一个社会主义国家。",
        "十月革命是资产阶级革命",
        "凡尔赛体系维护了中国山东权益"
      ],
      "answerIndex": 1,
      "answer": "1914—1918年第一次世界大战，1917年十月革命建立第一个社会主义国家。",
      "category": "concept",
      "lesson": "1914—1918年第一次世界大战，1917年十月革命建立第一个社会主义国家。",
      "explanation": "1914—1918年第一次世界大战，1917年十月革命建立第一个社会主义国家。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr22-2",
      "kpId": "his-22",
      "knowledgePointId": "his-22",
      "stem": "1917年（　）革命推翻沙皇专制。",
      "options": [
        "十月",
        "法国",
        "辛亥",
        "二月"
      ],
      "answerIndex": 3,
      "answer": "二月",
      "category": "concept",
      "lesson": "二月革命后二月十月区分。",
      "explanation": "二月革命后二月十月区分。",
      "rootCauseHint": "两次革命混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr23-1",
      "kpId": "his-23",
      "knowledgePointId": "his-23",
      "stem": "关于「二战、冷战与两极格局」，下列说法正确的是（　）",
      "options": [
        "二战爆发于1941年珍珠港事件",
        "冷战是美苏直接全面战争",
        "1939—1945年第二次世界大战，1947年杜鲁门主义标志冷战开始，1991年苏联解体两极格局结束。",
        "苏联解体于1989年"
      ],
      "answerIndex": 2,
      "answer": "1939—1945年第二次世界大战，1947年杜鲁门主义标志冷战开始，1991年苏联解体两极格局结束。",
      "category": "concept",
      "lesson": "1939—1945年第二次世界大战，1947年杜鲁门主义标志冷战开始，1991年苏联解体两极格局结束。",
      "explanation": "1939—1945年第二次世界大战，1947年杜鲁门主义标志冷战开始，1991年苏联解体两极格局结束。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr23-2",
      "kpId": "his-23",
      "knowledgePointId": "his-23",
      "stem": "1991年（　）解体，冷战结束。",
      "options": [
        "苏联",
        "南斯拉夫",
        "捷克斯洛伐克",
        "华约组织本身即苏联"
      ],
      "answerIndex": 0,
      "answer": "苏联",
      "category": "concept",
      "lesson": "苏联解体。",
      "explanation": "苏联解体。",
      "rootCauseHint": "事件记混。",
      "drillOnWrong": false
    },
    {
      "id": "his-pr24-1",
      "kpId": "his-24",
      "knowledgePointId": "his-24",
      "stem": "关于「当代世界多极化与全球化」，下列说法正确的是（　）",
      "options": [
        "苏联解体后美国永久单极统治世界",
        "经济全球化使国家主权完全消失",
        "信息技术革命始于18世纪",
        "苏联解体后世界呈现一超多强、多极化趋势加强，经济全球化深入发展。"
      ],
      "answerIndex": 3,
      "answer": "苏联解体后世界呈现一超多强、多极化趋势加强，经济全球化深入发展。",
      "category": "concept",
      "lesson": "苏联解体后世界呈现一超多强、多极化趋势加强，经济全球化深入发展。",
      "explanation": "苏联解体后世界呈现一超多强、多极化趋势加强，经济全球化深入发展。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "his-pr24-2",
      "kpId": "his-24",
      "knowledgePointId": "his-24",
      "stem": "当代人类共同问题包括气候变化、环境污染、（　）等。",
      "options": [
        "封建割据",
        "重大传染病（或恐怖主义、粮食安全）",
        "奴隶贸易合法化",
        "城邦战争"
      ],
      "answerIndex": 1,
      "answer": "重大传染病（或恐怖主义、粮食安全）",
      "category": "concept",
      "lesson": "全球治理需求。",
      "explanation": "全球治理需求。",
      "rootCauseHint": "问题记混。",
      "drillOnWrong": false
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-his-01",
      "title": "分封制与宗法制",
      "kpId": "his-01",
      "knowledgePointId": "his-01",
      "definition": "分封诸侯，宗法维系等级。",
      "why": "血缘政治巩固早期国家。",
      "example": "周天子分封同姓异姓诸侯。",
      "misconception": "分封等于中央集权。",
      "secs": [
        [
          "定义",
          "分封诸侯，宗法维系等级。"
        ],
        [
          "为什么",
          "血缘政治巩固早期国家。"
        ],
        [
          "例子",
          "周天子分封同姓异姓诸侯。"
        ],
        [
          "常见误解",
          "分封等于中央集权。"
        ]
      ]
    },
    {
      "id": "dd-his-02",
      "title": "中央集权制度",
      "kpId": "his-03",
      "knowledgePointId": "his-03",
      "definition": "皇帝集权，郡县任免。",
      "why": "维护统一多民族国家。",
      "example": "秦三公九卿郡县制。",
      "misconception": "分封与郡县混淆。",
      "secs": [
        [
          "定义",
          "皇帝集权，郡县任免。"
        ],
        [
          "为什么",
          "维护统一多民族国家。"
        ],
        [
          "例子",
          "秦三公九卿郡县制。"
        ],
        [
          "常见误解",
          "分封与郡县混淆。"
        ]
      ]
    },
    {
      "id": "dd-his-03",
      "title": "科举制",
      "kpId": "his-05",
      "knowledgePointId": "his-05",
      "definition": "考试选官，隋创唐完善。",
      "why": "打破门阀扩大统治基础。",
      "example": "进士科殿试。",
      "misconception": "科举创立于唐。",
      "secs": [
        [
          "定义",
          "考试选官，隋创唐完善。"
        ],
        [
          "为什么",
          "打破门阀扩大统治基础。"
        ],
        [
          "例子",
          "进士科殿试。"
        ],
        [
          "常见误解",
          "科举创立于唐。"
        ]
      ]
    },
    {
      "id": "dd-his-04",
      "title": "经济重心南移",
      "kpId": "his-06",
      "knowledgePointId": "his-06",
      "definition": "南方经济超北方，南宋完成。",
      "why": "人口南迁江南开发。",
      "example": "南宋水稻交子。",
      "misconception": "完成于唐。",
      "secs": [
        [
          "定义",
          "南方经济超北方，南宋完成。"
        ],
        [
          "为什么",
          "人口南迁江南开发。"
        ],
        [
          "例子",
          "南宋水稻交子。"
        ],
        [
          "常见误解",
          "完成于唐。"
        ]
      ]
    },
    {
      "id": "dd-his-05",
      "title": "近代史开端",
      "kpId": "his-08",
      "knowledgePointId": "his-08",
      "definition": "1840鸦片战争社会性质改变。",
      "why": "半殖民地半封建开端。",
      "example": "南京条约。",
      "misconception": "开端是辛亥革命。",
      "secs": [
        [
          "定义",
          "1840鸦片战争社会性质改变。"
        ],
        [
          "为什么",
          "半殖民地半封建开端。"
        ],
        [
          "例子",
          "南京条约。"
        ],
        [
          "常见误解",
          "开端是辛亥革命。"
        ]
      ]
    },
    {
      "id": "dd-his-06",
      "title": "新民主主义革命开端",
      "kpId": "his-10",
      "knowledgePointId": "his-10",
      "definition": "1919五四无产阶级登台。",
      "why": "领导阶级变化。",
      "example": "工人罢工。",
      "misconception": "开端是中共成立。",
      "secs": [
        [
          "定义",
          "1919五四无产阶级登台。"
        ],
        [
          "为什么",
          "领导阶级变化。"
        ],
        [
          "例子",
          "工人罢工。"
        ],
        [
          "常见误解",
          "开端是中共成立。"
        ]
      ]
    },
    {
      "id": "dd-his-07",
      "title": "井冈山道路",
      "kpId": "his-11",
      "knowledgePointId": "his-11",
      "definition": "农村包围城市武装夺取政权。",
      "why": "符合中国国情。",
      "example": "建立农村根据地。",
      "misconception": "先占大城市。",
      "secs": [
        [
          "定义",
          "农村包围城市武装夺取政权。"
        ],
        [
          "为什么",
          "符合中国国情。"
        ],
        [
          "例子",
          "建立农村根据地。"
        ],
        [
          "常见误解",
          "先占大城市。"
        ]
      ]
    },
    {
      "id": "dd-his-08",
      "title": "抗战胜利日期辨析",
      "kpId": "his-12",
      "knowledgePointId": "his-12",
      "definition": "8.15宣布投降9.2签降9.3纪念日。",
      "why": "三日期含义不同。",
      "example": "日本投降。",
      "misconception": "日期混为一谈。",
      "secs": [
        [
          "定义",
          "8.15宣布投降9.2签降9.3纪念日。"
        ],
        [
          "为什么",
          "三日期含义不同。"
        ],
        [
          "例子",
          "日本投降。"
        ],
        [
          "常见误解",
          "日期混为一谈。"
        ]
      ]
    },
    {
      "id": "dd-his-09",
      "title": "雅典民主局限",
      "kpId": "his-16",
      "knowledgePointId": "his-16",
      "definition": "公民民主排除妇女奴隶。",
      "why": "奴隶主阶级民主。",
      "example": "公民大会。",
      "misconception": "全体居民民主。",
      "secs": [
        [
          "定义",
          "公民民主排除妇女奴隶。"
        ],
        [
          "为什么",
          "奴隶主阶级民主。"
        ],
        [
          "例子",
          "公民大会。"
        ],
        [
          "常见误解",
          "全体居民民主。"
        ]
      ]
    },
    {
      "id": "dd-his-10",
      "title": "新航路双面影响",
      "kpId": "his-18",
      "knowledgePointId": "his-18",
      "definition": "全球联系与殖民灾难并存。",
      "why": "世界市场开始形成。",
      "example": "物种交流奴隶贸易。",
      "misconception": "只有积极影响。",
      "secs": [
        [
          "定义",
          "全球联系与殖民灾难并存。"
        ],
        [
          "为什么",
          "世界市场开始形成。"
        ],
        [
          "例子",
          "物种交流奴隶贸易。"
        ],
        [
          "常见误解",
          "只有积极影响。"
        ]
      ]
    },
    {
      "id": "dd-his-11",
      "title": "两次工业革命标志",
      "kpId": "his-20",
      "knowledgePointId": "his-20",
      "definition": "蒸汽与电力内燃机。",
      "why": "生产力阶段跃升。",
      "example": "珍妮机与电灯汽车。",
      "misconception": "标志混淆。",
      "secs": [
        [
          "定义",
          "蒸汽与电力内燃机。"
        ],
        [
          "为什么",
          "生产力阶段跃升。"
        ],
        [
          "例子",
          "珍妮机与电灯汽车。"
        ],
        [
          "常见误解",
          "标志混淆。"
        ]
      ]
    },
    {
      "id": "dd-his-12",
      "title": "冷战与两极格局",
      "kpId": "his-23",
      "knowledgePointId": "his-23",
      "definition": "美苏对峙非直接全面战争。",
      "why": "北约华约对峙。",
      "example": "杜鲁门主义。",
      "misconception": "冷战即热战。",
      "secs": [
        [
          "定义",
          "美苏对峙非直接全面战争。"
        ],
        [
          "为什么",
          "北约华约对峙。"
        ],
        [
          "例子",
          "杜鲁门主义。"
        ],
        [
          "常见误解",
          "冷战即热战。"
        ]
      ]
    }
  ]
};
