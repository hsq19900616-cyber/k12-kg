// 高中政治题库（自研）：仅按人教版教材目录对齐知识点，不复制教材原文、插图或课后题。
// 结构：knowledgePoints / questions（每点5题：3选择+1填空+1材料分析）/ probes（每点2）/ deepdiveNodes。
export const SENIOR_POLITICS = {
  "subject": "政治",
  "stage": "高中",
  "knowledgePoints": [
    {
      "id": "pol-01",
      "name": "社会形态更替与中国特色社会主义的开创",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 中国特色社会主义",
      "prerequisites": [],
      "summary": "生产力与生产关系矛盾推动社会形态更替；新中国成立、社会主义制度确立、改革开放是中国特色社会主义开创发展的关键节点。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-02",
      "name": "中国特色社会主义道路、理论、制度、文化",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 中国特色社会主义",
      "prerequisites": [
        "pol-01"
      ],
      "summary": "道路是实现途径，理论是行动指南，制度是根本保障，文化是精神力量，四者统一于中国特色社会主义伟大实践。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-03",
      "name": "我国的基本经济制度",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 经济与社会",
      "prerequisites": [],
      "summary": "公有制为主体、多种所有制经济共同发展；按劳分配为主体、多种分配方式并存；社会主义市场经济体制。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-04",
      "name": "社会主义市场经济体制与政府作用",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 经济与社会",
      "prerequisites": [
        "pol-03"
      ],
      "summary": "市场在资源配置中起决定性作用，政府实行科学宏观调控、有效治理，更好发挥政府作用。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-05",
      "name": "新发展理念与高质量发展",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 经济与社会",
      "prerequisites": [
        "pol-04"
      ],
      "summary": "创新、协调、绿色、开放、共享的新发展理念引领高质量发展，建设现代化经济体系。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-06",
      "name": "个人收入分配与社会保障",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 经济与社会",
      "prerequisites": [
        "pol-03"
      ],
      "summary": "按劳分配为主体、多种分配方式并存；初次分配、再分配、三次分配协调配套；多层次社会保障体系。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-07",
      "name": "中国共产党的领导与执政方式",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修3 政治与法治",
      "prerequisites": [],
      "summary": "党的领导是人民当家作主和依法治国的根本保证；科学执政、民主执政、依法执政。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-08",
      "name": "人民代表大会制度",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修3 政治与法治",
      "prerequisites": [
        "pol-07"
      ],
      "summary": "人民代表大会制度是我国根本政治制度，民主集中制为组织活动原则，人大行使立法、决定、任免、监督权。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-09",
      "name": "基层群众自治与协商民主",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修3 政治与法治",
      "prerequisites": [
        "pol-08"
      ],
      "summary": "村（居）民自治是基层群众自治制度，自我管理、自我教育、自我服务、自我监督；协商民主是重要形式。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-10",
      "name": "全面依法治国",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修3 政治与法治",
      "prerequisites": [
        "pol-07"
      ],
      "summary": "科学立法、严格执法、公正司法、全民守法；法治国家、法治政府、法治社会一体建设。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-11",
      "name": "哲学基本问题与基本派别",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修4 哲学与文化",
      "prerequisites": [],
      "summary": "思维和存在的关系是哲学基本问题；唯物主义与唯心主义、辩证法与形而上学。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-12",
      "name": "物质、意识与规律",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修4 哲学与文化",
      "prerequisites": [
        "pol-11"
      ],
      "summary": "物质决定意识，意识对物质有能动反作用；规律客观普遍，尊重规律与发挥主观能动性结合。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-13",
      "name": "实践与认识、真理",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修4 哲学与文化",
      "prerequisites": [
        "pol-12"
      ],
      "summary": "实践是认识的基础，真理是主观同客观相符合的认识，具有客观性、具体性、条件性。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-14",
      "name": "唯物辩证法：联系、发展、矛盾",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修4 哲学与文化",
      "prerequisites": [
        "pol-12"
      ],
      "summary": "联系普遍客观多样，发展是前进上升运动，矛盾是事物发展的源泉动力，具体问题具体分析是活的灵魂。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-15",
      "name": "历史唯物主义与人民群众",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修4 哲学与文化",
      "prerequisites": [
        "pol-14"
      ],
      "summary": "社会存在决定社会意识，生产力与生产关系、经济基础与上层建筑矛盾推动社会发展；人民群众是历史创造者。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-16",
      "name": "文化传承、创新与文化自信",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修4 哲学与文化",
      "prerequisites": [
        "pol-15"
      ],
      "summary": "文化在继承中发展，在交流借鉴中丰富；弘扬中华优秀传统文化、革命文化、社会主义先进文化。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-17",
      "name": "国家主权与国际组织",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修1 当代国际政治与经济",
      "prerequisites": [],
      "summary": "主权是国家统一不可分割的最高权力；联合国宗旨原则、安理会职责；国际组织作用。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-18",
      "name": "经济全球化与世界经济发展",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修1 当代国际政治与经济",
      "prerequisites": [
        "pol-17"
      ],
      "summary": "经济全球化表现为贸易、生产、金融全球化；机遇与挑战并存，建设开放型世界经济。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-19",
      "name": "民事权利、合同与侵权责任",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修2 法律与生活",
      "prerequisites": [],
      "summary": "民事主体、物权、人身权、合同订立履行、侵权责任构成与承担。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-20",
      "name": "婚姻家庭、继承与劳动就业",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修2 法律与生活",
      "prerequisites": [
        "pol-19"
      ],
      "summary": "结婚离婚条件、夫妻财产、法定继承与遗嘱继承、劳动合同与劳动者权益。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-21",
      "name": "逻辑思维：概念、判断、推理",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修3 逻辑与思维",
      "prerequisites": [],
      "summary": "概念内涵外延、判断真假、演绎推理规则、归纳与类比。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-22",
      "name": "辩证思维与科学思维方法",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修3 逻辑与思维",
      "prerequisites": [
        "pol-14",
        "pol-21"
      ],
      "summary": "分析综合、抽象具体、量变质变、矛盾分析、历史与逻辑统一；创新思维。",
      "formula": null,
      "examFreq": 4
    },
    {
      "id": "pol-23",
      "name": "我国的外交政策与人类命运共同体",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修1 当代国际政治与经济",
      "prerequisites": [
        "pol-17"
      ],
      "summary": "独立自主和平外交政策，和平共处五项原则，推动构建人类命运共同体。",
      "formula": null,
      "examFreq": 5
    },
    {
      "id": "pol-24",
      "name": "民族区域自治与宗教工作",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修3 政治与法治",
      "prerequisites": [
        "pol-08"
      ],
      "summary": "民族区域自治制度，民族平等团结共同繁荣，宗教信仰自由政策与依法管理。",
      "formula": null,
      "examFreq": 3
    }
  ],
  "questions": [
    {
      "id": "pol-q01-1",
      "kpId": "pol-01",
      "type": "choice",
      "difficulty": 1,
      "stem": "决定社会形态更替的根本动力是（　）",
      "options": [
        "生产力与生产关系的矛盾运动",
        "阶级斗争的激烈程度",
        "思想文化的先进程度",
        "人口数量的增减"
      ],
      "answer": "生产力与生产关系的矛盾运动",
      "answerIndex": 0,
      "explanation": "生产关系适应或阻碍生产力发展，推动社会形态更替。",
      "rootCauseHint": "把直接动力或表现当根本动力。"
    },
    {
      "id": "pol-q01-2",
      "kpId": "pol-01",
      "type": "choice",
      "difficulty": 2,
      "stem": "1956年我国社会主义改造基本完成，标志着（　）",
      "options": [
        "新民主主义革命取得胜利",
        "社会主义制度在我国基本确立",
        "改革开放正式启动",
        "社会主义现代化强国建成"
      ],
      "answer": "社会主义制度在我国基本确立",
      "answerIndex": 1,
      "explanation": "三大改造基本完成，公有制占主体，社会主义制度基本确立。",
      "rootCauseHint": "混淆1949建国、1956制度确立、1978改革开放。"
    },
    {
      "id": "pol-q01-3",
      "kpId": "pol-01",
      "type": "choice",
      "difficulty": 2,
      "stem": "中国特色社会主义道路的开创始于（　）",
      "options": [
        "新中国成立",
        "社会主义改造完成",
        "改革开放的伟大实践",
        "党的十九大召开"
      ],
      "answer": "改革开放的伟大实践",
      "answerIndex": 2,
      "explanation": "改革开放开创并发展了中国特色社会主义。",
      "rootCauseHint": "把制度确立与道路开创混为一谈。"
    },
    {
      "id": "pol-q01-4",
      "kpId": "pol-01",
      "type": "fill",
      "difficulty": 2,
      "stem": "科学社会主义从理论到现实的飞跃，标志是1917年____的胜利。",
      "options": [],
      "answer": "俄国十月革命",
      "explanation": "十月革命建立第一个社会主义国家。",
      "rootCauseHint": "年代与事件错位。"
    },
    {
      "id": "pol-q01-5",
      "kpId": "pol-01",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某展览以1949年、1956年、1978年三个年份为轴，展示国家面貌的变化。\n结合材料与所学知识，说明三个年份分别对应的历史意义。",
      "options": [],
      "answer": "1949年新中国成立，民族独立、人民解放，为发展奠基；1956年社会主义制度基本确立，中国进入社会主义社会；1978年改革开放，开创中国特色社会主义，解放和发展生产力。",
      "explanation": "答题要点：年份—事件—意义一一对应，不能只罗列事件。",
      "rootCauseHint": "只写事件不写意义，或年份错位。"
    },
    {
      "id": "pol-q02-1",
      "kpId": "pol-02",
      "type": "choice",
      "difficulty": 1,
      "stem": "中国特色社会主义的根本保障是（　）",
      "options": [
        "道路",
        "制度",
        "理论",
        "文化"
      ],
      "answer": "制度",
      "answerIndex": 1,
      "explanation": "制度是根本保障，道路是实现途径，理论是行动指南，文化是精神力量。",
      "rootCauseHint": "四个定位张冠李戴。"
    },
    {
      "id": "pol-q02-2",
      "kpId": "pol-02",
      "type": "choice",
      "difficulty": 2,
      "stem": "“行动指南”指的是（　）",
      "options": [
        "中国特色社会主义道路",
        "中国特色社会主义制度",
        "中国特色社会主义理论体系",
        "中华优秀传统文化"
      ],
      "answer": "中国特色社会主义理论体系",
      "answerIndex": 2,
      "explanation": "理论体系是行动指南。",
      "rootCauseHint": "把理论与道路作用混淆。"
    },
    {
      "id": "pol-q02-3",
      "kpId": "pol-02",
      "type": "choice",
      "difficulty": 2,
      "stem": "坚定文化自信，归根到底要坚持（　）",
      "options": [
        "盲目崇拜外来文化",
        "全盘复古传统文化",
        "抛弃革命文化",
        "中国特色社会主义文化自信"
      ],
      "answer": "中国特色社会主义文化自信",
      "answerIndex": 3,
      "explanation": "文化自信是对中国特色社会主义文化的自信。",
      "rootCauseHint": "把文化自信等同于复古或排外。"
    },
    {
      "id": "pol-q02-4",
      "kpId": "pol-02",
      "type": "fill",
      "difficulty": 2,
      "stem": "中国特色社会主义最本质的特征是____。",
      "options": [],
      "answer": "中国共产党领导",
      "explanation": "党的领导是中国特色社会主义最本质特征。",
      "rootCauseHint": "与制度优势、根本保证混淆。"
    },
    {
      "id": "pol-q02-5",
      "kpId": "pol-02",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某地把脱贫经验总结为：方向对、思想明、制度稳、精神足。\n结合材料与所学知识，用四者定位解释材料中的“方向对、思想明、制度稳、精神足”。",
      "options": [],
      "answer": "方向对指坚持中国特色社会主义道路这一实现途径；思想明指以中国特色社会主义理论体系为行动指南；制度稳指制度提供根本保障；精神足指文化提供精神力量。四者统一于伟大实践。",
      "explanation": "要点：逐句对应定位，最后落到统一于实践。",
      "rootCauseHint": "只解释一句或定位错位。"
    },
    {
      "id": "pol-q03-1",
      "kpId": "pol-03",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列属于公有制经济的是（　）",
      "options": [
        "个体经济",
        "私营经济",
        "国有经济和集体经济",
        "外资经济"
      ],
      "answer": "国有经济和集体经济",
      "answerIndex": 2,
      "explanation": "公有制包括国有、集体及混合所有制中的国有和集体成分。",
      "rootCauseHint": "把混合所有制整体算公有或把个体算公有。"
    },
    {
      "id": "pol-q03-2",
      "kpId": "pol-03",
      "type": "choice",
      "difficulty": 2,
      "stem": "非公有制经济的地位是（　）",
      "options": [
        "社会主义经济的重要组成部分",
        "国民经济的主导力量",
        "公有制经济的补充且可有可无",
        "社会主义市场经济的重要组成部分"
      ],
      "answer": "社会主义市场经济的重要组成部分",
      "answerIndex": 3,
      "explanation": "注意“社会主义市场经济”与“社会主义经济”一词之差。",
      "rootCauseHint": "概念辨析题最常见的偷换。"
    },
    {
      "id": "pol-q03-3",
      "kpId": "pol-03",
      "type": "choice",
      "difficulty": 2,
      "stem": "国有经济在国民经济中的作用是（　）",
      "options": [
        "发挥主导作用",
        "在数量上占绝对优势",
        "只存在于竞争性行业",
        "与民营经济是替代关系"
      ],
      "answer": "发挥主导作用",
      "answerIndex": 0,
      "explanation": "国有经济控制国民经济命脉，对经济发展起主导作用。",
      "rootCauseHint": "把主导理解为数量最多。"
    },
    {
      "id": "pol-q03-4",
      "kpId": "pol-03",
      "type": "fill",
      "difficulty": 2,
      "stem": "我国基本经济制度中，所有制结构是____为主体、多种所有制经济共同发展。",
      "options": [],
      "answer": "公有制",
      "explanation": "主体是公有制，不是单指国有经济。",
      "rootCauseHint": "主体概念缩小。"
    },
    {
      "id": "pol-q03-5",
      "kpId": "pol-03",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某市国企牵头建产业园，民营配套企业入驻，个体商户提供生活服务，园区产值连年增长。\n结合材料与所学知识，分析材料体现的所有制结构及其作用。",
      "options": [],
      "answer": "国企属国有经济、民营属私营经济、个体商户属个体经济，体现公有制为主体、多种所有制共同发展；各类主体优势互补、公平竞争，共同促进生产力发展和就业。",
      "explanation": "要点：先判主体成分，再写共同发展作用。",
      "rootCauseHint": "成分判断错或只写一种所有制。"
    },
    {
      "id": "pol-q04-1",
      "kpId": "pol-04",
      "type": "choice",
      "difficulty": 1,
      "stem": "市场在资源配置中起（　）",
      "options": [
        "基础性作用",
        "辅助性作用",
        "决定一切的作用",
        "决定性作用"
      ],
      "answer": "决定性作用",
      "answerIndex": 3,
      "explanation": "决定性作用不等于决定一切。",
      "rootCauseHint": "夸大市场作用。"
    },
    {
      "id": "pol-q04-2",
      "kpId": "pol-04",
      "type": "choice",
      "difficulty": 2,
      "stem": "市场调节的弊端包括（　）",
      "options": [
        "自发性、盲目性、滞后性",
        "计划性、强制性",
        "公平性、公开性",
        "无任何弊端"
      ],
      "answer": "自发性、盲目性、滞后性",
      "answerIndex": 0,
      "explanation": "市场失灵需要宏观调控弥补。",
      "rootCauseHint": "把政府干预弊端安到市场头上。"
    },
    {
      "id": "pol-q04-3",
      "kpId": "pol-04",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列属于宏观调控经济手段的是（　）",
      "options": [
        "查处假冒伪劣商品",
        "调整存款准备金率",
        "颁布反垄断法",
        "领导干部发表讲话"
      ],
      "answer": "调整存款准备金率",
      "answerIndex": 1,
      "explanation": "财政、货币政策属经济手段；查处属行政，立法属法律。",
      "rootCauseHint": "手段类型混淆。"
    },
    {
      "id": "pol-q04-4",
      "kpId": "pol-04",
      "type": "fill",
      "difficulty": 2,
      "stem": "社会主义市场经济体制把社会主义制度与____有机结合。",
      "options": [],
      "answer": "市场经济",
      "explanation": "这是其基本特征。",
      "rootCauseHint": "概念填空记混。"
    },
    {
      "id": "pol-q04-5",
      "kpId": "pol-04",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某地生鲜价格短期大涨，政府投放储备、打击囤积居奇，同时引导商户扩大进货渠道。\n结合材料与所学知识，分析政府做法体现的道理。",
      "options": [],
      "answer": "价格信号引导商户扩大供给，体现市场决定资源配置；政府投放储备、打击囤积是宏观调控与市场监管，弥补市场自发盲目滞后，维护公平竞争和民生，二者有机统一。",
      "explanation": "要点：市场与政府两面都写，落到有机统一。",
      "rootCauseHint": "只写政府调控，漏市场作用。"
    },
    {
      "id": "pol-q05-1",
      "kpId": "pol-05",
      "type": "choice",
      "difficulty": 1,
      "stem": "新发展理念中，解决发展动力问题的是（　）",
      "options": [
        "创新发展",
        "协调发展",
        "绿色发展",
        "共享发展"
      ],
      "answer": "创新发展",
      "answerIndex": 0,
      "explanation": "创新是引领发展的第一动力。",
      "rootCauseHint": "五大理念各自针对问题记混。"
    },
    {
      "id": "pol-q05-2",
      "kpId": "pol-05",
      "type": "choice",
      "difficulty": 2,
      "stem": "解决发展不平衡问题的是（　）",
      "options": [
        "创新发展",
        "协调发展",
        "开放发展",
        "绿色发展"
      ],
      "answer": "协调发展",
      "answerIndex": 1,
      "explanation": "协调解决不平衡，绿色解决人与自然和谐，开放解决内外联动，共享解决公平正义。",
      "rootCauseHint": "对应关系错位。"
    },
    {
      "id": "pol-q05-3",
      "kpId": "pol-05",
      "type": "choice",
      "difficulty": 2,
      "stem": "全面建设社会主义现代化国家的首要任务是（　）",
      "options": [
        "高速增长",
        "扩大出口规模",
        "高质量发展",
        "增加货币投放"
      ],
      "answer": "高质量发展",
      "answerIndex": 2,
      "explanation": "党的二十大明确：高质量发展是全面建设社会主义现代化国家的首要任务。",
      "rootCauseHint": "把速度当质量。"
    },
    {
      "id": "pol-q05-4",
      "kpId": "pol-05",
      "type": "fill",
      "difficulty": 2,
      "stem": "新发展格局是____为主体、国内国际双循环相互促进。",
      "options": [],
      "answer": "国内大循环",
      "explanation": "以国内大循环为主体。",
      "rootCauseHint": "主体记反。"
    },
    {
      "id": "pol-q05-5",
      "kpId": "pol-05",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某县发展光伏产业带动农户增收，产品出口海外，同时修复矿山生态，城乡公共服务逐步均等。\n结合材料与所学知识，用新发展理念分析材料。",
      "options": [],
      "answer": "光伏创新属创新与绿色发展；修复生态体现绿色；产品出口体现开放；农户增收、公共服务均等体现共享；城乡均等体现协调。五者共同推动高质量发展。",
      "explanation": "要点：材料信息逐条对应理念。",
      "rootCauseHint": "只堆理念名词不扣材料。"
    },
    {
      "id": "pol-q06-1",
      "kpId": "pol-06",
      "type": "choice",
      "difficulty": 1,
      "stem": "国企职工按劳动贡献获得的工资属于（　）",
      "options": [
        "按生产要素分配",
        "按劳分配",
        "按资本分配",
        "福利性分配"
      ],
      "answer": "按劳分配",
      "answerIndex": 1,
      "explanation": "公有制范围内按劳动数量质量分配。",
      "rootCauseHint": "不看所有制范围就判按劳。"
    },
    {
      "id": "pol-q06-2",
      "kpId": "pol-06",
      "type": "choice",
      "difficulty": 2,
      "stem": "提高低保标准属于（　）",
      "options": [
        "初次分配",
        "第三次分配",
        "再分配",
        "按劳分配"
      ],
      "answer": "再分配",
      "answerIndex": 2,
      "explanation": "政府通过税收、转移支付调节属再分配。",
      "rootCauseHint": "三次分配主体混淆。"
    },
    {
      "id": "pol-q06-3",
      "kpId": "pol-06",
      "type": "choice",
      "difficulty": 2,
      "stem": "企业家自愿捐资助学属于（　）",
      "options": [
        "初次分配",
        "再分配",
        "按劳分配",
        "第三次分配"
      ],
      "answer": "第三次分配",
      "answerIndex": 3,
      "explanation": "社会力量自愿捐赠属第三次分配。",
      "rootCauseHint": "把慈善当政府再分配。"
    },
    {
      "id": "pol-q06-4",
      "kpId": "pol-06",
      "type": "fill",
      "difficulty": 2,
      "stem": "社会保障体系以____为基础，发挥兜底作用。",
      "options": [],
      "answer": "社会救助",
      "explanation": "社会保险是核心，社会救助兜底。",
      "rootCauseHint": "基础与核心混淆。"
    },
    {
      "id": "pol-q06-5",
      "kpId": "pol-06",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某国企职工工资与绩效挂钩；政府提高低保标准；企业家捐资助学。\n结合材料与所学知识，区分材料中三种分配方式。",
      "options": [],
      "answer": "国企绩效工资是公有制内按劳分配，属初次分配；低保由政府转移支付，属再分配；捐资助学是自愿捐赠，属第三次分配。三者协调配套促进共同富裕。",
      "explanation": "要点：主体+方式双判断。",
      "rootCauseHint": "只写名称不说明主体。"
    },
    {
      "id": "pol-q07-1",
      "kpId": "pol-07",
      "type": "choice",
      "difficulty": 1,
      "stem": "党的执政方式包括（　）",
      "options": [
        "科学执政、依法行政、民主监督",
        "民主执政、依法治国、从严治党",
        "科学执政、民主执政、依法执政",
        "科学决策、民主管理、依法行政"
      ],
      "answer": "科学执政、民主执政、依法执政",
      "answerIndex": 2,
      "explanation": "依法行政是政府，依法治国是方略。",
      "rootCauseHint": "主体错位。"
    },
    {
      "id": "pol-q07-2",
      "kpId": "pol-07",
      "type": "choice",
      "difficulty": 2,
      "stem": "党执政的基本方式是（　）",
      "options": [
        "科学执政",
        "民主执政",
        "依规治党",
        "依法执政"
      ],
      "answer": "依法执政",
      "answerIndex": 3,
      "explanation": "依法执政是基本方式。",
      "rootCauseHint": "三种方式地位混淆。"
    },
    {
      "id": "pol-q07-3",
      "kpId": "pol-07",
      "type": "choice",
      "difficulty": 2,
      "stem": "材料中听取专家群众意见体现（　）",
      "options": [
        "民主执政与科学执政",
        "依法行政",
        "司法公正",
        "基层自治"
      ],
      "answer": "民主执政与科学执政",
      "answerIndex": 0,
      "explanation": "集思广益、尊重规律。",
      "rootCauseHint": "主体判断错。"
    },
    {
      "id": "pol-q07-4",
      "kpId": "pol-07",
      "type": "fill",
      "difficulty": 2,
      "stem": "中国共产党领导是中国特色社会主义最本质的特征，也是中国特色社会主义制度的____。",
      "options": [],
      "answer": "最大优势",
      "explanation": "最大优势是制度优势表述。",
      "rootCauseHint": "相近表述混淆。"
    },
    {
      "id": "pol-q07-5",
      "kpId": "pol-07",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某市党委在重大决策前听取专家和群众意见，决策后通过人大法定程序转化为地方性法规。\n结合材料与所学知识，分析材料体现的执政方式。",
      "options": [],
      "answer": "听取意见、尊重规律体现科学执政和民主执政；经人大法定程序转化为法规，体现依法执政，党在宪法法律范围内活动，善于使党的主张通过法定程序上升为国家意志。",
      "explanation": "要点：行为—方式对应。",
      "rootCauseHint": "漏依法执政。"
    },
    {
      "id": "pol-q08-1",
      "kpId": "pol-08",
      "type": "choice",
      "difficulty": 1,
      "stem": "从我国制度体系看，根本政治制度是（　）",
      "options": [
        "人民代表大会",
        "民主集中制",
        "多党合作制度",
        "人民代表大会制度"
      ],
      "answer": "人民代表大会制度",
      "answerIndex": 3,
      "explanation": "制度与机关名称辨析。",
      "rootCauseHint": "少“制度”二字即错。"
    },
    {
      "id": "pol-q08-2",
      "kpId": "pol-08",
      "type": "choice",
      "difficulty": 2,
      "stem": "最高国家权力机关是（　）",
      "options": [
        "全国人民代表大会",
        "国务院",
        "全国政协",
        "最高人民法院"
      ],
      "answer": "全国人民代表大会",
      "answerIndex": 0,
      "explanation": "全国人大及其常委会行使国家立法权。",
      "rootCauseHint": "机关性质混淆。"
    },
    {
      "id": "pol-q08-3",
      "kpId": "pol-08",
      "type": "choice",
      "difficulty": 2,
      "stem": "审议通过政府工作报告体现人大行使（　）",
      "options": [
        "立法权",
        "监督权和决定权",
        "任免权",
        "司法权"
      ],
      "answer": "监督权和决定权",
      "answerIndex": 1,
      "explanation": "听取审议报告是监督，批准是决定。",
      "rootCauseHint": "职权对应错。"
    },
    {
      "id": "pol-q08-4",
      "kpId": "pol-08",
      "type": "fill",
      "difficulty": 2,
      "stem": "人民代表大会制度的组织和活动原则是____。",
      "options": [],
      "answer": "民主集中制",
      "explanation": "民主基础上的集中和集中指导下的民主相结合。",
      "rootCauseHint": "原则记混。"
    },
    {
      "id": "pol-q08-5",
      "kpId": "pol-08",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：全国人大审议通过政府工作报告，选举产生国家监察委员会主任，并听取最高人民法院工作报告。\n结合材料与所学知识，分析材料体现的人大职权与地位。",
      "options": [],
      "answer": "选举产生监察委主任是任免权，审议报告是监督权与决定权；其他国家机关由人大产生、对它负责、受它监督，体现全国人大最高国家权力机关地位和民主集中制。",
      "explanation": "要点：职权+地位+原则。",
      "rootCauseHint": "职权判断错误。"
    },
    {
      "id": "pol-q09-1",
      "kpId": "pol-09",
      "type": "choice",
      "difficulty": 1,
      "stem": "居民委员会的性质是（　）",
      "options": [
        "基层群众性自治组织",
        "基层国家权力机关",
        "政府派出机关",
        "司法机关"
      ],
      "answer": "基层群众性自治组织",
      "answerIndex": 0,
      "explanation": "居委会不是国家机关。",
      "rootCauseHint": "自治组织与政权机关混淆。"
    },
    {
      "id": "pol-q09-2",
      "kpId": "pol-09",
      "type": "choice",
      "difficulty": 2,
      "stem": "基层群众自治的内容是（　）",
      "options": [
        "立法、执法、司法、守法",
        "自我管理、自我教育、自我服务、自我监督",
        "选举、决策、管理、监督国家事务",
        "科学、民主、依法执政"
      ],
      "answer": "自我管理、自我教育、自我服务、自我监督",
      "answerIndex": 1,
      "explanation": "四个自我。",
      "rootCauseHint": "把国家治理内容套到基层。"
    },
    {
      "id": "pol-q09-3",
      "kpId": "pol-09",
      "type": "choice",
      "difficulty": 2,
      "stem": "议事会协商体现（　）",
      "options": [
        "选举民主代替一切",
        "直接行使国家权力",
        "协商民主",
        "行政命令"
      ],
      "answer": "协商民主",
      "answerIndex": 2,
      "explanation": "有事好商量，众人的事众人商量。",
      "rootCauseHint": "协商与选举关系误判。"
    },
    {
      "id": "pol-q09-4",
      "kpId": "pol-09",
      "type": "fill",
      "difficulty": 2,
      "stem": "我国的根本政治制度是人民代表大会制度，基本政治制度包括中国共产党领导的多党合作和政治协商制度、民族区域自治制度和____。",
      "options": [],
      "answer": "基层群众自治制度",
      "explanation": "三大基本政治制度。",
      "rootCauseHint": "根本与基本混淆。"
    },
    {
      "id": "pol-q09-5",
      "kpId": "pol-09",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某社区就加装电梯多次召开居民议事会，居委会组织投票，最终形成方案报相关部门审批。\n结合材料与所学知识，分析社区做法的意义。",
      "options": [],
      "answer": "议事协商、投票表决保障居民知情权参与权表达权监督权，体现协商民主与基层自治，有利于化解矛盾、提高治理效能；方案仍需依法审批，自治在法律框架内进行。",
      "explanation": "要点：权利、民主形式、法治边界。",
      "rootCauseHint": "把自治说成不受法律约束。"
    },
    {
      "id": "pol-q10-1",
      "kpId": "pol-10",
      "type": "choice",
      "difficulty": 1,
      "stem": "依法行政的主体是（　）",
      "options": [
        "中国共产党",
        "政府",
        "人民法院",
        "人民代表大会"
      ],
      "answer": "政府",
      "answerIndex": 1,
      "explanation": "党依法执政，政府依法行政。",
      "rootCauseHint": "主体辨析高频错。"
    },
    {
      "id": "pol-q10-2",
      "kpId": "pol-10",
      "type": "choice",
      "difficulty": 2,
      "stem": "全面推进依法治国要实现的总目标是（　）",
      "options": [
        "建成法治政府",
        "实现全民守法",
        "建设中国特色社会主义法治体系、建设社会主义法治国家",
        "完善法律体系"
      ],
      "answer": "建设中国特色社会主义法治体系、建设社会主义法治国家",
      "answerIndex": 2,
      "explanation": "总目标两句话。",
      "rootCauseHint": "把环节当总目标。"
    },
    {
      "id": "pol-q10-3",
      "kpId": "pol-10",
      "type": "choice",
      "difficulty": 2,
      "stem": "执法全过程记录体现（　）",
      "options": [
        "科学立法",
        "公正司法",
        "全民守法",
        "严格执法"
      ],
      "answer": "严格执法",
      "answerIndex": 3,
      "explanation": "规范执法行为。",
      "rootCauseHint": "四个环节对应错。"
    },
    {
      "id": "pol-q10-4",
      "kpId": "pol-10",
      "type": "fill",
      "difficulty": 2,
      "stem": "法治国家、法治政府、____一体建设。",
      "options": [],
      "answer": "法治社会",
      "explanation": "三位一体。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "pol-q10-5",
      "kpId": "pol-10",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某地立法前公开征求意见，执法全过程记录，法院公开审理行政诉讼，社区开展普法宣传。\n结合材料与所学知识，分析材料体现的依法治国环节。",
      "options": [],
      "answer": "征求意见是科学立法、民主立法；执法记录是严格执法；公开审理是公正司法；普法宣传促进全民守法。四环节共同推进法治国家、法治政府、法治社会一体建设。",
      "explanation": "要点：逐条对应四环节。",
      "rootCauseHint": "环节张冠李戴。"
    },
    {
      "id": "pol-q11-1",
      "kpId": "pol-11",
      "type": "choice",
      "difficulty": 1,
      "stem": "哲学的基本问题是（　）",
      "options": [
        "人与自然的关系问题",
        "物质和运动的关系问题",
        "思维和存在的关系问题",
        "实践和认识的关系问题"
      ],
      "answer": "思维和存在的关系问题",
      "answerIndex": 2,
      "explanation": "包括何者第一性与有无同一性两方面。",
      "rootCauseHint": "把具体问题当基本问题。"
    },
    {
      "id": "pol-q11-2",
      "kpId": "pol-11",
      "type": "choice",
      "difficulty": 2,
      "stem": "“心外无物”属于（　）",
      "options": [
        "客观唯心主义",
        "古代朴素唯物主义",
        "辩证唯物主义",
        "主观唯心主义"
      ],
      "answer": "主观唯心主义",
      "answerIndex": 3,
      "explanation": "把人的主观精神当本原。",
      "rootCauseHint": "主客观唯心混淆。"
    },
    {
      "id": "pol-q11-3",
      "kpId": "pol-11",
      "type": "choice",
      "difficulty": 2,
      "stem": "“绝对精神外化为世界”属于（　）",
      "options": [
        "客观唯心主义",
        "主观唯心主义",
        "形而上学唯物主义",
        "不可知论"
      ],
      "answer": "客观唯心主义",
      "answerIndex": 0,
      "explanation": "把客观精神当本原。",
      "rootCauseHint": "本原判断错。"
    },
    {
      "id": "pol-q11-4",
      "kpId": "pol-11",
      "type": "fill",
      "difficulty": 2,
      "stem": "马克思主义哲学的直接理论来源包括德国古典哲学、英国古典政治经济学和____。",
      "options": [],
      "answer": "英法空想社会主义",
      "explanation": "三大来源。",
      "rootCauseHint": "来源记混。"
    },
    {
      "id": "pol-q11-5",
      "kpId": "pol-11",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：有人认为“心外无物”，有人认为“气者理之依也”，还有人认为世界是绝对精神的外化。\n结合材料与所学知识，区分材料三种观点。",
      "options": [],
      "answer": "心外无物以主观意识为本原，是主观唯心主义；气为理依承认物质第一性，属唯物主义；绝对精神外化以客观精神为本原，是客观唯心主义。划分标准是何者为第一性。",
      "explanation": "要点：本原+标准。",
      "rootCauseHint": "只贴标签不说本原。"
    },
    {
      "id": "pol-q12-1",
      "kpId": "pol-12",
      "type": "choice",
      "difficulty": 1,
      "stem": "物质的唯一特性是（　）",
      "options": [
        "运动",
        "可感知性",
        "具体形态",
        "客观实在性"
      ],
      "answer": "客观实在性",
      "answerIndex": 3,
      "explanation": "客观实在性是物质唯一特性，运动是根本属性。",
      "rootCauseHint": "唯一特性与根本属性混淆。"
    },
    {
      "id": "pol-q12-2",
      "kpId": "pol-12",
      "type": "choice",
      "difficulty": 2,
      "stem": "意识的本质是（　）",
      "options": [
        "人脑对客观存在的反映",
        "人脑分泌的特殊物质",
        "客观世界的主观映像之外的独立实体",
        "上帝赋予的精神"
      ],
      "answer": "人脑对客观存在的反映",
      "answerIndex": 0,
      "explanation": "意识是人脑机能、客观存在反映。",
      "rootCauseHint": "把意识物质化。"
    },
    {
      "id": "pol-q12-3",
      "kpId": "pol-12",
      "type": "choice",
      "difficulty": 2,
      "stem": "治理先测土再选种体现（　）",
      "options": [
        "只强调意识决定物质",
        "尊重客观规律与发挥主观能动性相结合",
        "规律可以被创造",
        "主观能动性不受条件制约"
      ],
      "answer": "尊重客观规律与发挥主观能动性相结合",
      "answerIndex": 1,
      "explanation": "一切从实际出发，实事求是。",
      "rootCauseHint": "只写一面。"
    },
    {
      "id": "pol-q12-4",
      "kpId": "pol-12",
      "type": "fill",
      "difficulty": 2,
      "stem": "规律是事物运动过程中固有的、本质的、必然的、____的联系。",
      "options": [],
      "answer": "稳定",
      "explanation": "规律四特征。",
      "rootCauseHint": "特征记混。"
    },
    {
      "id": "pol-q12-5",
      "kpId": "pol-12",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某地治理盐碱地先测土配方，再选育耐盐品种，三年后粮食增产。\n结合材料与所学知识，用物质意识关系分析材料。",
      "options": [],
      "answer": "土壤盐碱状况是客观物质条件，决定治理方案；测土配方、选育品种是意识能动作用，正确意识指导实践促进增产；全过程尊重规律与发挥能动性结合。",
      "explanation": "要点：决定与反作用两面。",
      "rootCauseHint": "只写能动作用。"
    },
    {
      "id": "pol-q13-1",
      "kpId": "pol-13",
      "type": "choice",
      "difficulty": 1,
      "stem": "实践是认识的基础，表现为实践是认识的（　）",
      "options": [
        "来源、发展动力、检验标准和目的",
        "唯一内容",
        "全部形式",
        "主观愿望"
      ],
      "answer": "来源、发展动力、检验标准和目的",
      "answerIndex": 0,
      "explanation": "四句话。",
      "rootCauseHint": "漏项或偷换。"
    },
    {
      "id": "pol-q13-2",
      "kpId": "pol-13",
      "type": "choice",
      "difficulty": 2,
      "stem": "真理最基本的属性是（　）",
      "options": [
        "有用性",
        "客观性",
        "主观性",
        "阶级性"
      ],
      "answer": "客观性",
      "answerIndex": 1,
      "explanation": "主观同客观相符合。",
      "rootCauseHint": "把有用当真理标准。"
    },
    {
      "id": "pol-q13-3",
      "kpId": "pol-13",
      "type": "choice",
      "difficulty": 2,
      "stem": "结论不断修正说明（　）",
      "options": [
        "真理不存在",
        "认识可以一次完成",
        "认识具有反复性、无限性和上升性",
        "实践与认识无关"
      ],
      "answer": "认识具有反复性、无限性和上升性",
      "answerIndex": 2,
      "explanation": "追求真理是永无止境的过程。",
      "rootCauseHint": "把修正理解为无真理。"
    },
    {
      "id": "pol-q13-4",
      "kpId": "pol-13",
      "type": "fill",
      "difficulty": 2,
      "stem": "检验认识真理性的唯一标准是____。",
      "options": [],
      "answer": "实践",
      "explanation": "实践是唯一标准。",
      "rootCauseHint": "标准记混。"
    },
    {
      "id": "pol-q13-5",
      "kpId": "pol-13",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某药物经实验室研究、临床试验、上市后监测，疗效结论不断修正完善。\n结合材料与所学知识，用实践认识关系分析材料。",
      "options": [],
      "answer": "临床试验等实践产生并检验疗效认识，推动认识发展；认识指导用药实践并在监测中修正，体现实践决定认识、认识反作用于实践，真理是具体的有条件的。",
      "explanation": "要点：实践四作用扣材料。",
      "rootCauseHint": "只写认识发展。"
    },
    {
      "id": "pol-q14-1",
      "kpId": "pol-14",
      "type": "choice",
      "difficulty": 1,
      "stem": "联系的特点包括（　）",
      "options": [
        "主观性、偶然性",
        "普遍性、客观性、多样性",
        "孤立性、静止性",
        "随意性、无条件性"
      ],
      "answer": "普遍性、客观性、多样性",
      "answerIndex": 1,
      "explanation": "联系不以人的意志为转移。",
      "rootCauseHint": "把人为联系当客观联系。"
    },
    {
      "id": "pol-q14-2",
      "kpId": "pol-14",
      "type": "choice",
      "difficulty": 2,
      "stem": "事物发展的源泉和动力是（　）",
      "options": [
        "联系",
        "量变",
        "矛盾",
        "外部条件"
      ],
      "answer": "矛盾",
      "answerIndex": 2,
      "explanation": "内因是根据，外因是条件。",
      "rootCauseHint": "源泉动力记混。"
    },
    {
      "id": "pol-q14-3",
      "kpId": "pol-14",
      "type": "choice",
      "difficulty": 2,
      "stem": "抓芯片短板这一主要制约体现（　）",
      "options": [
        "忽视次要矛盾",
        "只看矛盾主要方面",
        "平均用力",
        "集中力量解决主要矛盾"
      ],
      "answer": "集中力量解决主要矛盾",
      "answerIndex": 3,
      "explanation": "两点论与重点论统一。",
      "rootCauseHint": "主要矛盾与主要方面混淆。"
    },
    {
      "id": "pol-q14-4",
      "kpId": "pol-14",
      "type": "fill",
      "difficulty": 2,
      "stem": "量变达到一定程度必然引起____。",
      "options": [],
      "answer": "质变",
      "explanation": "量变质变辩证关系。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "pol-q14-5",
      "kpId": "pol-14",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某企业既看到芯片短板这一主要制约，又统筹人才、资金、市场，最终实现突破。\n结合材料与所学知识，用矛盾观点分析材料。",
      "options": [],
      "answer": "企业统筹各要素看到矛盾普遍性与联系，又抓主要矛盾芯片短板，坚持两点论与重点论统一；针对自身实际具体问题具体分析，推动事物发展。",
      "explanation": "要点：主要矛盾+具体分析。",
      "rootCauseHint": "只堆术语不扣材料。"
    },
    {
      "id": "pol-q15-1",
      "kpId": "pol-15",
      "type": "choice",
      "difficulty": 1,
      "stem": "社会存在与社会意识的关系是（　）",
      "options": [
        "社会意识决定社会存在",
        "二者互不相关",
        "社会存在决定社会意识，社会意识反作用于社会存在",
        "社会意识永远同步于社会存在"
      ],
      "answer": "社会存在决定社会意识，社会意识反作用于社会存在",
      "answerIndex": 2,
      "explanation": "社会意识有相对独立性。",
      "rootCauseHint": "决定方向记反。"
    },
    {
      "id": "pol-q15-2",
      "kpId": "pol-15",
      "type": "choice",
      "difficulty": 2,
      "stem": "社会发展的根本动力是（　）",
      "options": [
        "阶级斗争",
        "改革",
        "科技革命",
        "社会基本矛盾运动"
      ],
      "answer": "社会基本矛盾运动",
      "answerIndex": 3,
      "explanation": "基本矛盾是根本动力，阶级斗争是直接动力。",
      "rootCauseHint": "根本与直接混淆。"
    },
    {
      "id": "pol-q15-3",
      "kpId": "pol-15",
      "type": "choice",
      "difficulty": 2,
      "stem": "村民创造财富改变村貌说明（　）",
      "options": [
        "人民群众是历史的创造者",
        "个人英雄决定历史",
        "群众只是历史旁观者",
        "历史由神意决定"
      ],
      "answer": "人民群众是历史的创造者",
      "answerIndex": 0,
      "explanation": "群众观点与群众路线。",
      "rootCauseHint": "主体判断错。"
    },
    {
      "id": "pol-q15-4",
      "kpId": "pol-15",
      "type": "fill",
      "difficulty": 2,
      "stem": "经济基础是社会中占统治地位的生产关系的____。",
      "options": [],
      "answer": "总和",
      "explanation": "经济基础定义。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "pol-q15-5",
      "kpId": "pol-15",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某村村民自发修路、发展电商，村集体修订村规民约，村容村貌焕然一新。\n结合材料与所学知识，用历史唯物主义分析材料。",
      "options": [],
      "answer": "村民劳动发展生产力、创造物质财富，体现人民群众主体地位；村规民约属上层建筑与社会意识，适应并反作用于经济基础与社会存在，促进乡村发展。",
      "explanation": "要点：群众+社会存在意识。",
      "rootCauseHint": "只写群众作用。"
    },
    {
      "id": "pol-q16-1",
      "kpId": "pol-16",
      "type": "choice",
      "difficulty": 1,
      "stem": "文化发展的实质是（　）",
      "options": [
        "文化复制",
        "文化隔离",
        "文化复古",
        "文化创新"
      ],
      "answer": "文化创新",
      "answerIndex": 3,
      "explanation": "继承与发展统一于创新。",
      "rootCauseHint": "实质记混。"
    },
    {
      "id": "pol-q16-2",
      "kpId": "pol-16",
      "type": "choice",
      "difficulty": 2,
      "stem": "对待传统文化的正确态度是（　）",
      "options": [
        "取其精华、去其糟粕，推陈出新",
        "全盘继承",
        "全盘否定",
        "只保留形式"
      ],
      "answer": "取其精华、去其糟粕，推陈出新",
      "answerIndex": 0,
      "explanation": "批判继承。",
      "rootCauseHint": "态度极端化。"
    },
    {
      "id": "pol-q16-3",
      "kpId": "pol-16",
      "type": "choice",
      "difficulty": 2,
      "stem": "数字复原古画体现（　）",
      "options": [
        "传统文化失去价值",
        "科技与文化融合推动文化创新",
        "文化只能靠进口",
        "创新就是抛弃传统"
      ],
      "answer": "科技与文化融合推动文化创新",
      "answerIndex": 1,
      "explanation": "创造性转化创新性发展。",
      "rootCauseHint": "创新与继承对立。"
    },
    {
      "id": "pol-q16-4",
      "kpId": "pol-16",
      "type": "fill",
      "difficulty": 2,
      "stem": "社会主义核心价值观国家层面的要求是富强、民主、文明、____。",
      "options": [],
      "answer": "和谐",
      "explanation": "国家社会公民三层面。",
      "rootCauseHint": "层面记混。"
    },
    {
      "id": "pol-q16-5",
      "kpId": "pol-16",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某博物馆用数字技术复原古画，并与海外博物馆合作办展，吸引大量年轻人。\n结合材料与所学知识，分析材料体现的文化道理。",
      "options": [],
      "answer": "数字技术使古画创造性转化，体现继承中创新；海外合作办展体现文化交流借鉴；吸引年轻人增强文化认同与自信，坚持以我为主为我所用。",
      "explanation": "要点：继承创新交流自信。",
      "rootCauseHint": "只写科技作用。"
    },
    {
      "id": "pol-q17-1",
      "kpId": "pol-17",
      "type": "choice",
      "difficulty": 1,
      "stem": "主权的基本特征是（　）",
      "options": [
        "对内最高性、对外独立性",
        "可分割性",
        "可转让性",
        "依附性"
      ],
      "answer": "对内最高性、对外独立性",
      "answerIndex": 0,
      "explanation": "主权统一不可分割。",
      "rootCauseHint": "特征记混。"
    },
    {
      "id": "pol-q17-2",
      "kpId": "pol-17",
      "type": "choice",
      "difficulty": 2,
      "stem": "联合国安理会的主要职责是（　）",
      "options": [
        "管理全球贸易",
        "维护国际和平与安全",
        "审判所有国际纠纷",
        "制定各国法律"
      ],
      "answer": "维护国际和平与安全",
      "answerIndex": 1,
      "explanation": "安理会负主要责任。",
      "rootCauseHint": "机构职责混淆。"
    },
    {
      "id": "pol-q17-3",
      "kpId": "pol-17",
      "type": "choice",
      "difficulty": 2,
      "stem": "世界贸易组织属于（　）",
      "options": [
        "非政府组织",
        "区域军事同盟",
        "政府间国际组织",
        "联合国专门机构"
      ],
      "answer": "政府间国际组织",
      "answerIndex": 2,
      "explanation": "WTO是政府间、世界性、专门性组织。",
      "rootCauseHint": "分类标准混淆。"
    },
    {
      "id": "pol-q17-4",
      "kpId": "pol-17",
      "type": "fill",
      "difficulty": 2,
      "stem": "联合国的宗旨是维护国际和平与安全，促进国际合作与____。",
      "options": [],
      "answer": "发展",
      "explanation": "宗旨两句。",
      "rootCauseHint": "宗旨记混。"
    },
    {
      "id": "pol-q17-5",
      "kpId": "pol-17",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某国在联合国大会重申尊重各国主权和领土完整，反对干涉内政，并支持联合国维和行动。\n结合材料与所学知识，分析材料立场依据。",
      "options": [],
      "answer": "尊重主权领土完整、不干涉内政是《联合国宪章》原则和国际关系基本准则；支持维和是维护国际和平安全，发挥联合国作用。",
      "explanation": "要点：主权+宪章原则。",
      "rootCauseHint": "只写和平愿望。"
    },
    {
      "id": "pol-q18-1",
      "kpId": "pol-18",
      "type": "choice",
      "difficulty": 1,
      "stem": "经济全球化的主要表现是（　）",
      "options": [
        "政治一体化",
        "生产、贸易、金融全球化",
        "文化完全同化",
        "军事同盟化"
      ],
      "answer": "生产、贸易、金融全球化",
      "answerIndex": 1,
      "explanation": "三全球化。",
      "rootCauseHint": "表现记混。"
    },
    {
      "id": "pol-q18-2",
      "kpId": "pol-18",
      "type": "choice",
      "difficulty": 2,
      "stem": "全球设厂采购体现（　）",
      "options": [
        "贸易保护",
        "金融投机",
        "生产全球化",
        "区域封闭"
      ],
      "answer": "生产全球化",
      "answerIndex": 2,
      "explanation": "跨国公司全球配置资源。",
      "rootCauseHint": "表现对应错。"
    },
    {
      "id": "pol-q18-3",
      "kpId": "pol-18",
      "type": "choice",
      "difficulty": 2,
      "stem": "面对关税壁垒，正确态度是（　）",
      "options": [
        "全面闭关锁国",
        "以邻为壑加倍报复",
        "放弃国际市场",
        "坚持多边主义，推动贸易自由化便利化"
      ],
      "answer": "坚持多边主义，推动贸易自由化便利化",
      "answerIndex": 3,
      "explanation": "建设开放型世界经济。",
      "rootCauseHint": "态度极端。"
    },
    {
      "id": "pol-q18-4",
      "kpId": "pol-18",
      "type": "fill",
      "difficulty": 2,
      "stem": "经济全球化的载体主要是____。",
      "options": [],
      "answer": "跨国公司",
      "explanation": "跨国公司全球经营。",
      "rootCauseHint": "载体记混。"
    },
    {
      "id": "pol-q18-5",
      "kpId": "pol-18",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某新能源车企在多国设厂，零部件全球采购，产品销往欧洲，同时面临关税壁垒。\n结合材料与所学知识，分析材料体现的全球化机遇挑战。",
      "options": [],
      "answer": "全球设厂采购销售优化资源配置、扩大市场是机遇；关税壁垒增加成本风险是挑战。应坚持开放合作、多边主义，引导全球化普惠共赢。",
      "explanation": "要点：机遇挑战双面。",
      "rootCauseHint": "只写一面。"
    },
    {
      "id": "pol-q19-1",
      "kpId": "pol-19",
      "type": "choice",
      "difficulty": 1,
      "stem": "商家不发货，小李可主张（　）",
      "options": [
        "商家侵权且必须坐牢",
        "合同自动无效",
        "商家违约，承担继续履行或赔偿损失等责任",
        "只能自认倒霉"
      ],
      "answer": "商家违约，承担继续履行或赔偿损失等责任",
      "answerIndex": 2,
      "explanation": "违约责任承担方式。",
      "rootCauseHint": "违约与侵权混淆。"
    },
    {
      "id": "pol-q19-2",
      "kpId": "pol-19",
      "type": "choice",
      "difficulty": 2,
      "stem": "捏造欠债信息侵犯小李的（　）",
      "options": [
        "物权",
        "专利权",
        "选举权",
        "名誉权"
      ],
      "answer": "名誉权",
      "answerIndex": 3,
      "explanation": "捏造事实贬损人格。",
      "rootCauseHint": "权利类型错。"
    },
    {
      "id": "pol-q19-3",
      "kpId": "pol-19",
      "type": "choice",
      "difficulty": 2,
      "stem": "合同订立的两个阶段是（　）",
      "options": [
        "要约与承诺",
        "起诉与判决",
        "登记与备案",
        "公证与见证"
      ],
      "answer": "要约与承诺",
      "answerIndex": 0,
      "explanation": "承诺生效合同成立。",
      "rootCauseHint": "阶段记混。"
    },
    {
      "id": "pol-q19-4",
      "kpId": "pol-19",
      "type": "fill",
      "difficulty": 2,
      "stem": "一般侵权责任构成要件包括损害事实、违法行为、因果关系和____。",
      "options": [],
      "answer": "主观过错",
      "explanation": "过错责任原则。",
      "rootCauseHint": "要件漏项。"
    },
    {
      "id": "pol-q19-5",
      "kpId": "pol-19",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：小李网购手机，商家迟迟不发货；小王在社交平台捏造小李欠债不还，引发围观。\n结合材料与所学知识，分别分析两个行为的法律责任。",
      "options": [],
      "answer": "商家不履行合同构成违约，应继续履行、采取补救或赔偿损失；小王捏造事实侵犯名誉权，应停止侵害、消除影响、赔礼道歉并赔偿损失。",
      "explanation": "要点：违约侵权分开。",
      "rootCauseHint": "责任类型混为一谈。"
    },
    {
      "id": "pol-q20-1",
      "kpId": "pol-20",
      "type": "choice",
      "difficulty": 1,
      "stem": "房产继承顺序上，第一顺序继承人包括（　）",
      "options": [
        "兄弟姐妹",
        "祖父母",
        "侄子",
        "配偶、儿子、母亲"
      ],
      "answer": "配偶、儿子、母亲",
      "answerIndex": 3,
      "explanation": "配偶子女父母第一顺序。",
      "rootCauseHint": "顺序记混。"
    },
    {
      "id": "pol-q20-2",
      "kpId": "pol-20",
      "type": "choice",
      "difficulty": 2,
      "stem": "未签书面劳动合同，女儿可（　）",
      "options": [
        "要求签订合同、支付拖欠工资并依法维权",
        "只能忍气吞声",
        "直接占有公司财产",
        "要求公司负责人坐牢"
      ],
      "answer": "要求签订合同、支付拖欠工资并依法维权",
      "answerIndex": 0,
      "explanation": "劳动法保护劳动者权益。",
      "rootCauseHint": "维权途径错。"
    },
    {
      "id": "pol-q20-3",
      "kpId": "pol-20",
      "type": "choice",
      "difficulty": 2,
      "stem": "结婚的法定条件不包括（　）",
      "options": [
        "达到法定婚龄",
        "必须举办婚礼",
        "双方自愿",
        "符合一夫一妻制"
      ],
      "answer": "必须举办婚礼",
      "answerIndex": 1,
      "explanation": "登记是法定程序。",
      "rootCauseHint": "条件记混。"
    },
    {
      "id": "pol-q20-4",
      "kpId": "pol-20",
      "type": "fill",
      "difficulty": 2,
      "stem": "遗嘱继承优先于____继承。",
      "options": [],
      "answer": "法定",
      "explanation": "合法遗嘱优先。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "pol-q20-5",
      "kpId": "pol-20",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：老张去世留下房产，未立遗嘱，其配偶、儿子和母亲均在世；女儿在某公司工作未签书面合同被拖欠工资。\n结合材料与所学知识，分析继承与劳动问题。",
      "options": [],
      "answer": "无遗嘱按法定继承，配偶子女父母同为第一顺序原则上均等分配；女儿与公司存在劳动关系，公司应签合同、及时足额支付工资，拖欠应承担法律责任，可协商调解仲裁诉讼维权。",
      "explanation": "要点：继承顺序+维权途径。",
      "rootCauseHint": "只答一半。"
    },
    {
      "id": "pol-q21-1",
      "kpId": "pol-21",
      "type": "choice",
      "difficulty": 1,
      "stem": "前一推理属于（　）",
      "options": [
        "演绎推理（三段论）",
        "归纳推理",
        "类比推理",
        "或然推理"
      ],
      "answer": "演绎推理（三段论）",
      "answerIndex": 0,
      "explanation": "一般到个别。",
      "rootCauseHint": "推理类型混淆。"
    },
    {
      "id": "pol-q21-2",
      "kpId": "pol-21",
      "type": "choice",
      "difficulty": 2,
      "stem": "后一断言的问题是（　）",
      "options": [
        "演绎形式错误",
        "不完全归纳结论或然，可能被黑天鹅推翻",
        "概念内涵不清",
        "判断无真假"
      ],
      "answer": "不完全归纳结论或然，可能被黑天鹅推翻",
      "answerIndex": 1,
      "explanation": "归纳或然性。",
      "rootCauseHint": "必然与或然混淆。"
    },
    {
      "id": "pol-q21-3",
      "kpId": "pol-21",
      "type": "choice",
      "difficulty": 2,
      "stem": "概念内涵与外延的关系是（　）",
      "options": [
        "内涵越丰富，外延越大",
        "二者无关",
        "内涵越丰富，外延越小",
        "外延决定内涵全部"
      ],
      "answer": "内涵越丰富，外延越小",
      "answerIndex": 2,
      "explanation": "反变关系。",
      "rootCauseHint": "关系记反。"
    },
    {
      "id": "pol-q21-4",
      "kpId": "pol-21",
      "type": "fill",
      "difficulty": 2,
      "stem": "三段论由大前提、小前提和____构成。",
      "options": [],
      "answer": "结论",
      "explanation": "三段论结构。",
      "rootCauseHint": "结构记混。"
    },
    {
      "id": "pol-q21-5",
      "kpId": "pol-21",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：有人说：所有金属都导电，铜是金属，所以铜导电；又观察多只天鹅是白的，断言所有天鹅都白。\n结合材料与所学知识，比较两种推理的可靠性。",
      "options": [],
      "answer": "三段论前提真、形式正确，结论必然真；由部分天鹅归纳全体是不完全归纳，结论或然，需更多考察和科学方法提高可靠性。",
      "explanation": "要点：必然或然对比。",
      "rootCauseHint": "只判类型不说可靠性。"
    },
    {
      "id": "pol-q22-1",
      "kpId": "pol-22",
      "type": "choice",
      "difficulty": 1,
      "stem": "拆解再整合体现（　）",
      "options": [
        "只分析不综合",
        "分析与综合相结合",
        "形而上学孤立观点",
        "主观臆断"
      ],
      "answer": "分析与综合相结合",
      "answerIndex": 1,
      "explanation": "分析综合辩证统一。",
      "rootCauseHint": "方法对应错。"
    },
    {
      "id": "pol-q22-2",
      "kpId": "pol-22",
      "type": "choice",
      "difficulty": 2,
      "stem": "借鉴其他行业做法体现创新思维的（　）",
      "options": [
        "完全复制",
        "否定一切",
        "联想思维与迁移",
        "机械模仿"
      ],
      "answer": "联想思维与迁移",
      "answerIndex": 2,
      "explanation": "跨界联想。",
      "rootCauseHint": "创新方法混淆。"
    },
    {
      "id": "pol-q22-3",
      "kpId": "pol-22",
      "type": "choice",
      "difficulty": 2,
      "stem": "科学思维要求（　）",
      "options": [
        "只凭灵感",
        "拒绝逻辑",
        "脱离实践",
        "尊重客观规律，坚持实事求是"
      ],
      "answer": "尊重客观规律，坚持实事求是",
      "answerIndex": 3,
      "explanation": "科学思维特征。",
      "rootCauseHint": "特征记混。"
    },
    {
      "id": "pol-q22-4",
      "kpId": "pol-22",
      "type": "fill",
      "difficulty": 2,
      "stem": "从抽象上升到具体是辩证思维的重要方法，与之相对的思维过程是____。",
      "options": [],
      "answer": "从具体到抽象（感性具体到思维抽象）",
      "explanation": "两个阶段。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "pol-q22-5",
      "kpId": "pol-22",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某团队先拆解用户需求各环节，再整合为整体方案，并借鉴其他行业做法做出新产品。\n结合材料与所学知识，分析材料体现的思维方法。",
      "options": [],
      "answer": "拆解需求是分析，整合方案是综合；借鉴跨界是联想迁移的创新思维；方案立足用户实际，体现科学思维尊重规律。",
      "explanation": "要点：方法逐条对应。",
      "rootCauseHint": "只写创新二字。"
    },
    {
      "id": "pol-q23-1",
      "kpId": "pol-23",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国外交政策的基本立场是（　）",
      "options": [
        "结盟",
        "中立不参与",
        "独立自主",
        "依附大国"
      ],
      "answer": "独立自主",
      "answerIndex": 2,
      "explanation": "独立自主和平外交。",
      "rootCauseHint": "立场宗旨混淆。"
    },
    {
      "id": "pol-q23-2",
      "kpId": "pol-23",
      "type": "choice",
      "difficulty": 2,
      "stem": "和平共处五项原则的核心是（　）",
      "options": [
        "互不侵犯",
        "平等互利",
        "和平共处",
        "互相尊重主权和领土完整"
      ],
      "answer": "互相尊重主权和领土完整",
      "answerIndex": 3,
      "explanation": "核心是主权。",
      "rootCauseHint": "五项内容记混。"
    },
    {
      "id": "pol-q23-3",
      "kpId": "pol-23",
      "type": "choice",
      "difficulty": 2,
      "stem": "合作减贫应对气候体现（　）",
      "options": [
        "推动构建人类命运共同体",
        "单边主义",
        "霸权主义",
        "零和博弈"
      ],
      "answer": "推动构建人类命运共同体",
      "answerIndex": 0,
      "explanation": "共商共建共享。",
      "rootCauseHint": "理念判断错。"
    },
    {
      "id": "pol-q23-4",
      "kpId": "pol-23",
      "type": "fill",
      "difficulty": 2,
      "stem": "我国外交政策的宗旨是维护世界和平、促进____。",
      "options": [],
      "answer": "共同发展",
      "explanation": "宗旨两句。",
      "rootCauseHint": "宗旨记混。"
    },
    {
      "id": "pol-q23-5",
      "kpId": "pol-23",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：中国提出全球发展倡议，与多国合作减贫、应对气候变化，坚持通过对话协商解决分歧。\n结合材料与所学知识，分析材料体现的外交理念。",
      "options": [],
      "answer": "合作发展、对话协商体现独立自主和平外交与和平共处五项原则；共同应对全球问题体现人类命运共同体和共商共建共享的全球治理观。",
      "explanation": "要点：政策+理念。",
      "rootCauseHint": "只写合作。"
    },
    {
      "id": "pol-q24-1",
      "kpId": "pol-24",
      "type": "choice",
      "difficulty": 1,
      "stem": "民族区域自治的前提是（　）",
      "options": [
        "民族独立建国",
        "地方完全自治",
        "取消中央领导",
        "国家统一领导"
      ],
      "answer": "国家统一领导",
      "answerIndex": 3,
      "explanation": "统一与自治结合。",
      "rootCauseHint": "自治含义误解。"
    },
    {
      "id": "pol-q24-2",
      "kpId": "pol-24",
      "type": "choice",
      "difficulty": 2,
      "stem": "自治机关是（　）",
      "options": [
        "自治地方的人民代表大会和人民政府",
        "自治地方党委",
        "法院检察院",
        "村委会"
      ],
      "answer": "自治地方的人民代表大会和人民政府",
      "answerIndex": 0,
      "explanation": "两机关。",
      "rootCauseHint": "机关范围错。"
    },
    {
      "id": "pol-q24-3",
      "kpId": "pol-24",
      "type": "choice",
      "difficulty": 2,
      "stem": "宗教信仰自由政策的实质是（　）",
      "options": [
        "鼓励全民信教",
        "使宗教信仰成为公民个人自由选择的问题",
        "禁止一切宗教活动",
        "宗教干预政治"
      ],
      "answer": "使宗教信仰成为公民个人自由选择的问题",
      "answerIndex": 1,
      "explanation": "信不信、信什么自由。",
      "rootCauseHint": "政策实质误解。"
    },
    {
      "id": "pol-q24-4",
      "kpId": "pol-24",
      "type": "fill",
      "difficulty": 2,
      "stem": "处理民族关系的基本原则是民族平等、民族团结和____。",
      "options": [],
      "answer": "各民族共同繁荣",
      "explanation": "三原则。",
      "rootCauseHint": "原则记混。"
    },
    {
      "id": "pol-q24-5",
      "kpId": "pol-24",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某自治州人大制定自治条例促进当地发展，州内各族群众共同参与建设，宗教活动在依法登记场所进行。\n结合材料与所学知识，分析材料体现的制度与政策。",
      "options": [],
      "answer": "自治条例体现自治机关行使自治权，在国家统一领导下管理本民族内部事务；各族共同建设体现平等团结共同繁荣；依法登记活动体现宗教信仰自由与依法管理统一。",
      "explanation": "要点：制度原则政策分开。",
      "rootCauseHint": "把自治说成独立。"
    }
  ],
  "probes": [
    {
      "id": "pol-pr01-1",
      "kpId": "pol-01",
      "knowledgePointId": "pol-01",
      "stem": "关于「社会形态更替与中国特色社会主义的开创」，下列说法正确的是（　）",
      "options": [
        "社会主义代替资本主义是历史必然，但实现道路可以多样，中国走的是符合国情的中国特色社会主义道路。",
        "社会形态更替完全由人的主观愿望决定",
        "中国特色社会主义就是照搬其他国家的社会主义模式",
        "改革开放后中国改变了社会主义性质"
      ],
      "answerIndex": 0,
      "answer": "社会主义代替资本主义是历史必然，但实现道路可以多样，中国走的是符合国情的中国特色社会主义道路。",
      "category": "concept",
      "lesson": "社会主义代替资本主义是历史必然，但实现道路可以多样，中国走的是符合国情的中国特色社会主义道路。",
      "explanation": "社会主义代替资本主义是历史必然，但实现道路可以多样，中国走的是符合国情的中国特色社会主义道路。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr01-2",
      "kpId": "pol-01",
      "knowledgePointId": "pol-01",
      "stem": "科学社会主义从理论到现实的飞跃，标志是1917年（　）的胜利。",
      "options": [
        "法国大革命",
        "巴黎公社",
        "俄国十月革命",
        "中国辛亥革命"
      ],
      "answerIndex": 2,
      "answer": "俄国十月革命",
      "category": "concept",
      "lesson": "十月革命建立第一个社会主义国家。",
      "explanation": "十月革命建立第一个社会主义国家。",
      "rootCauseHint": "年代与事件错位。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr02-1",
      "kpId": "pol-02",
      "knowledgePointId": "pol-02",
      "stem": "关于「中国特色社会主义道路、理论、制度、文化」，下列说法正确的是（　）",
      "options": [
        "中国特色社会主义文化是根本保障",
        "道路、理论、制度、文化四者各有定位、相互支撑，统一于中国特色社会主义伟大实践。",
        "中国特色社会主义理论是实现途径",
        "四者中只要坚持道路，其他可以不要"
      ],
      "answerIndex": 1,
      "answer": "道路、理论、制度、文化四者各有定位、相互支撑，统一于中国特色社会主义伟大实践。",
      "category": "concept",
      "lesson": "道路、理论、制度、文化四者各有定位、相互支撑，统一于中国特色社会主义伟大实践。",
      "explanation": "道路、理论、制度、文化四者各有定位、相互支撑，统一于中国特色社会主义伟大实践。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr02-2",
      "kpId": "pol-02",
      "knowledgePointId": "pol-02",
      "stem": "中国特色社会主义最本质的特征是（　）。",
      "options": [
        "人民当家作主",
        "依法治国",
        "共同富裕",
        "中国共产党领导"
      ],
      "answerIndex": 3,
      "answer": "中国共产党领导",
      "category": "concept",
      "lesson": "党的领导是中国特色社会主义最本质特征。",
      "explanation": "党的领导是中国特色社会主义最本质特征。",
      "rootCauseHint": "与制度优势、根本保证混淆。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr03-1",
      "kpId": "pol-03",
      "knowledgePointId": "pol-03",
      "stem": "关于「我国的基本经济制度」，下列说法正确的是（　）",
      "options": [
        "非公有制经济是社会主义经济的重要组成部分",
        "公有制为主体就是公有制经济在所有行业占绝对多数",
        "公有制为主体、多种所有制经济共同发展是基本经济制度的重要内容，各种所有制经济依法平等使用生产要素、公平参与竞争。",
        "个体经济属于公有制经济"
      ],
      "answerIndex": 2,
      "answer": "公有制为主体、多种所有制经济共同发展是基本经济制度的重要内容，各种所有制经济依法平等使用生产要素、公平参与竞争。",
      "category": "concept",
      "lesson": "公有制为主体、多种所有制经济共同发展是基本经济制度的重要内容，各种所有制经济依法平等使用生产要素、公平参与竞争。",
      "explanation": "公有制为主体、多种所有制经济共同发展是基本经济制度的重要内容，各种所有制经济依法平等使用生产要素、公平参与竞争。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr03-2",
      "kpId": "pol-03",
      "knowledgePointId": "pol-03",
      "stem": "我国基本经济制度中，所有制结构是（　）为主体、多种所有制经济共同发展。",
      "options": [
        "公有制",
        "国有经济",
        "混合所有制",
        "非公有制"
      ],
      "answerIndex": 0,
      "answer": "公有制",
      "category": "concept",
      "lesson": "主体是公有制，不是单指国有经济。",
      "explanation": "主体是公有制，不是单指国有经济。",
      "rootCauseHint": "主体概念缩小。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr04-1",
      "kpId": "pol-04",
      "knowledgePointId": "pol-04",
      "stem": "关于「社会主义市场经济体制与政府作用」，下列说法正确的是（　）",
      "options": [
        "市场起决定性作用意味着政府什么都不管",
        "宏观调控就是政府直接定价一切商品",
        "市场调节能自发实现共同富裕",
        "市场决定资源配置与更好发挥政府作用不是对立的，二者有机统一。"
      ],
      "answerIndex": 3,
      "answer": "市场决定资源配置与更好发挥政府作用不是对立的，二者有机统一。",
      "category": "concept",
      "lesson": "市场决定资源配置与更好发挥政府作用不是对立的，二者有机统一。",
      "explanation": "市场决定资源配置与更好发挥政府作用不是对立的，二者有机统一。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr04-2",
      "kpId": "pol-04",
      "knowledgePointId": "pol-04",
      "stem": "社会主义市场经济体制把社会主义制度与（　）有机结合。",
      "options": [
        "计划经济",
        "市场经济",
        "自然经济",
        "产品经济"
      ],
      "answerIndex": 1,
      "answer": "市场经济",
      "category": "concept",
      "lesson": "这是其基本特征。",
      "explanation": "这是其基本特征。",
      "rootCauseHint": "概念填空记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr05-1",
      "kpId": "pol-05",
      "knowledgePointId": "pol-05",
      "stem": "关于「新发展理念与高质量发展」，下列说法正确的是（　）",
      "options": [
        "新发展理念是创新、协调、绿色、开放、共享，五者相互贯通、相互促进。",
        "共享发展就是平均分配一切财富",
        "绿色发展就是停止一切工业生产",
        "开放发展就是只引进不走出去"
      ],
      "answerIndex": 0,
      "answer": "新发展理念是创新、协调、绿色、开放、共享，五者相互贯通、相互促进。",
      "category": "concept",
      "lesson": "新发展理念是创新、协调、绿色、开放、共享，五者相互贯通、相互促进。",
      "explanation": "新发展理念是创新、协调、绿色、开放、共享，五者相互贯通、相互促进。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr05-2",
      "kpId": "pol-05",
      "knowledgePointId": "pol-05",
      "stem": "新发展格局是（　）为主体、国内国际双循环相互促进。",
      "options": [
        "国际大循环",
        "出口导向",
        "国内大循环",
        "投资拉动"
      ],
      "answerIndex": 2,
      "answer": "国内大循环",
      "category": "concept",
      "lesson": "以国内大循环为主体。",
      "explanation": "以国内大循环为主体。",
      "rootCauseHint": "主体记反。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr06-1",
      "kpId": "pol-06",
      "knowledgePointId": "pol-06",
      "stem": "关于「个人收入分配与社会保障」，下列说法正确的是（　）",
      "options": [
        "私营企业工人工资属于按劳分配",
        "按劳分配在公有制范围内实行，生产要素按贡献参与分配属于多种分配方式。",
        "社会保障水平越高越好、与经济发展无关",
        "第三次分配是政府强制征收"
      ],
      "answerIndex": 1,
      "answer": "按劳分配在公有制范围内实行，生产要素按贡献参与分配属于多种分配方式。",
      "category": "concept",
      "lesson": "按劳分配在公有制范围内实行，生产要素按贡献参与分配属于多种分配方式。",
      "explanation": "按劳分配在公有制范围内实行，生产要素按贡献参与分配属于多种分配方式。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr06-2",
      "kpId": "pol-06",
      "knowledgePointId": "pol-06",
      "stem": "社会保障体系以（　）为基础，发挥兜底作用。",
      "options": [
        "社会保险",
        "社会福利",
        "社会优抚",
        "社会救助"
      ],
      "answerIndex": 3,
      "answer": "社会救助",
      "category": "concept",
      "lesson": "社会保险是核心，社会救助兜底。",
      "explanation": "社会保险是核心，社会救助兜底。",
      "rootCauseHint": "基础与核心混淆。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr07-1",
      "kpId": "pol-07",
      "knowledgePointId": "pol-07",
      "stem": "关于「中国共产党的领导与执政方式」，下列说法正确的是（　）",
      "options": [
        "党可以直接代替国家机关行使行政权",
        "依法执政意味着党不受法律约束",
        "依法执政是党执政的基本方式，党必须在宪法和法律范围内活动。",
        "民主执政就是一切决策全民投票"
      ],
      "answerIndex": 2,
      "answer": "依法执政是党执政的基本方式，党必须在宪法和法律范围内活动。",
      "category": "concept",
      "lesson": "依法执政是党执政的基本方式，党必须在宪法和法律范围内活动。",
      "explanation": "依法执政是党执政的基本方式，党必须在宪法和法律范围内活动。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr07-2",
      "kpId": "pol-07",
      "knowledgePointId": "pol-07",
      "stem": "中国共产党领导是中国特色社会主义最本质的特征，也是中国特色社会主义制度的（　）。",
      "options": [
        "最大优势",
        "根本保障",
        "基本方式",
        "根本制度"
      ],
      "answerIndex": 0,
      "answer": "最大优势",
      "category": "concept",
      "lesson": "最大优势是制度优势表述。",
      "explanation": "最大优势是制度优势表述。",
      "rootCauseHint": "相近表述混淆。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr08-1",
      "kpId": "pol-08",
      "knowledgePointId": "pol-08",
      "stem": "关于「人民代表大会制度」，下列说法正确的是（　）",
      "options": [
        "人民代表大会是我国的根本政治制度这一表述与人民代表大会制度相同",
        "人大代表可以直接行使行政权",
        "国务院是最高国家权力机关",
        "全国人民代表大会是最高国家权力机关，其他国家机关由它产生、对它负责、受它监督。"
      ],
      "answerIndex": 3,
      "answer": "全国人民代表大会是最高国家权力机关，其他国家机关由它产生、对它负责、受它监督。",
      "category": "concept",
      "lesson": "全国人民代表大会是最高国家权力机关，其他国家机关由它产生、对它负责、受它监督。",
      "explanation": "全国人民代表大会是最高国家权力机关，其他国家机关由它产生、对它负责、受它监督。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr08-2",
      "kpId": "pol-08",
      "knowledgePointId": "pol-08",
      "stem": "人民代表大会制度的组织和活动原则是（　）。",
      "options": [
        "首长负责制",
        "民主集中制",
        "分权制衡",
        "协商民主"
      ],
      "answerIndex": 1,
      "answer": "民主集中制",
      "category": "concept",
      "lesson": "民主基础上的集中和集中指导下的民主相结合。",
      "explanation": "民主基础上的集中和集中指导下的民主相结合。",
      "rootCauseHint": "原则记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr09-1",
      "kpId": "pol-09",
      "knowledgePointId": "pol-09",
      "stem": "关于「基层群众自治与协商民主」，下列说法正确的是（　）",
      "options": [
        "村民委员会、居民委员会是基层群众性自治组织，不是国家机关。",
        "村委会是乡镇政府的派出机关",
        "基层自治就是基层政权机关自治",
        "协商民主可以代替选举民主"
      ],
      "answerIndex": 0,
      "answer": "村民委员会、居民委员会是基层群众性自治组织，不是国家机关。",
      "category": "concept",
      "lesson": "村民委员会、居民委员会是基层群众性自治组织，不是国家机关。",
      "explanation": "村民委员会、居民委员会是基层群众性自治组织，不是国家机关。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr09-2",
      "kpId": "pol-09",
      "knowledgePointId": "pol-09",
      "stem": "我国的根本政治制度是人民代表大会制度，基本政治制度包括中国共产党领导的多党合作和政治协商制度、民族区域自治制度和（　）。",
      "options": [
        "社会主义市场经济体制",
        "民主集中制",
        "基层群众自治制度",
        "依法治国方略"
      ],
      "answerIndex": 2,
      "answer": "基层群众自治制度",
      "category": "concept",
      "lesson": "三大基本政治制度。",
      "explanation": "三大基本政治制度。",
      "rootCauseHint": "根本与基本混淆。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr10-1",
      "kpId": "pol-10",
      "knowledgePointId": "pol-10",
      "stem": "关于「全面依法治国」，下列说法正确的是（　）",
      "options": [
        "依法执政与依法行政主体相同",
        "依法治国是党领导人民治理国家的基本方略，依法行政的主体是政府。",
        "法治政府建设就是法院严格审判",
        "全民守法就是公民只有义务没有权利"
      ],
      "answerIndex": 1,
      "answer": "依法治国是党领导人民治理国家的基本方略，依法行政的主体是政府。",
      "category": "concept",
      "lesson": "依法治国是党领导人民治理国家的基本方略，依法行政的主体是政府。",
      "explanation": "依法治国是党领导人民治理国家的基本方略，依法行政的主体是政府。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr10-2",
      "kpId": "pol-10",
      "knowledgePointId": "pol-10",
      "stem": "法治国家、法治政府、（　）一体建设。",
      "options": [
        "法治军队",
        "法治市场",
        "法治学校",
        "法治社会"
      ],
      "answerIndex": 3,
      "answer": "法治社会",
      "category": "concept",
      "lesson": "三位一体。",
      "explanation": "三位一体。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr11-1",
      "kpId": "pol-11",
      "knowledgePointId": "pol-11",
      "stem": "关于「哲学基本问题与基本派别」，下列说法正确的是（　）",
      "options": [
        "承认意识能动作用就是唯心主义",
        "唯物主义都认为世界是静止不变的",
        "划分唯物主义与唯心主义的唯一标准是思维和存在何者为第一性。",
        "哲学基本问题是人与自然的关系"
      ],
      "answerIndex": 2,
      "answer": "划分唯物主义与唯心主义的唯一标准是思维和存在何者为第一性。",
      "category": "concept",
      "lesson": "划分唯物主义与唯心主义的唯一标准是思维和存在何者为第一性。",
      "explanation": "划分唯物主义与唯心主义的唯一标准是思维和存在何者为第一性。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr11-2",
      "kpId": "pol-11",
      "knowledgePointId": "pol-11",
      "stem": "马克思主义哲学的直接理论来源包括德国古典哲学、英国古典政治经济学和（　）。",
      "options": [
        "英法空想社会主义",
        "古希腊哲学",
        "中国儒家思想",
        "现代西方哲学"
      ],
      "answerIndex": 0,
      "answer": "英法空想社会主义",
      "category": "concept",
      "lesson": "三大来源。",
      "explanation": "三大来源。",
      "rootCauseHint": "来源记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr12-1",
      "kpId": "pol-12",
      "knowledgePointId": "pol-12",
      "stem": "关于「物质、意识与规律」，下列说法正确的是（　）",
      "options": [
        "意识可以创造物质",
        "规律可以被人的意志改变",
        "发挥主观能动性可以不顾客观条件",
        "物质决定意识，意识活动具有目的性、自觉选择性和能动创造性，正确意识促进客观事物发展。"
      ],
      "answerIndex": 3,
      "answer": "物质决定意识，意识活动具有目的性、自觉选择性和能动创造性，正确意识促进客观事物发展。",
      "category": "concept",
      "lesson": "物质决定意识，意识活动具有目的性、自觉选择性和能动创造性，正确意识促进客观事物发展。",
      "explanation": "物质决定意识，意识活动具有目的性、自觉选择性和能动创造性，正确意识促进客观事物发展。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr12-2",
      "kpId": "pol-12",
      "knowledgePointId": "pol-12",
      "stem": "规律是事物运动过程中固有的、本质的、必然的、（　）的联系。",
      "options": [
        "偶然",
        "稳定",
        "表面",
        "主观"
      ],
      "answerIndex": 1,
      "answer": "稳定",
      "category": "concept",
      "lesson": "规律四特征。",
      "explanation": "规律四特征。",
      "rootCauseHint": "特征记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr13-1",
      "kpId": "pol-13",
      "knowledgePointId": "pol-13",
      "stem": "关于「实践与认识、真理」，下列说法正确的是（　）",
      "options": [
        "实践是认识的来源、发展动力、检验标准和目的，真理在实践中检验和发展。",
        "真理可以脱离条件适用于一切场合",
        "认识一旦形成就不再发展",
        "有用就是真理"
      ],
      "answerIndex": 0,
      "answer": "实践是认识的来源、发展动力、检验标准和目的，真理在实践中检验和发展。",
      "category": "concept",
      "lesson": "实践是认识的来源、发展动力、检验标准和目的，真理在实践中检验和发展。",
      "explanation": "实践是认识的来源、发展动力、检验标准和目的，真理在实践中检验和发展。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr13-2",
      "kpId": "pol-13",
      "knowledgePointId": "pol-13",
      "stem": "检验认识真理性的唯一标准是（　）。",
      "options": [
        "权威",
        "多数人意见",
        "实践",
        "逻辑自洽"
      ],
      "answerIndex": 2,
      "answer": "实践",
      "category": "concept",
      "lesson": "实践是唯一标准。",
      "explanation": "实践是唯一标准。",
      "rootCauseHint": "标准记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr14-1",
      "kpId": "pol-14",
      "knowledgePointId": "pol-14",
      "stem": "关于「唯物辩证法：联系、发展、矛盾」，下列说法正确的是（　）",
      "options": [
        "任何两个事物之间都存在直接联系",
        "矛盾的普遍性与特殊性相互联结，具体问题具体分析是马克思主义活的灵魂。",
        "发展就是数量增加",
        "主要矛盾与矛盾主要方面是一回事"
      ],
      "answerIndex": 1,
      "answer": "矛盾的普遍性与特殊性相互联结，具体问题具体分析是马克思主义活的灵魂。",
      "category": "concept",
      "lesson": "矛盾的普遍性与特殊性相互联结，具体问题具体分析是马克思主义活的灵魂。",
      "explanation": "矛盾的普遍性与特殊性相互联结，具体问题具体分析是马克思主义活的灵魂。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr14-2",
      "kpId": "pol-14",
      "knowledgePointId": "pol-14",
      "stem": "量变达到一定程度必然引起（　）。",
      "options": [
        "倒退",
        "静止",
        "循环",
        "质变"
      ],
      "answerIndex": 3,
      "answer": "质变",
      "category": "concept",
      "lesson": "量变质变辩证关系。",
      "explanation": "量变质变辩证关系。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr15-1",
      "kpId": "pol-15",
      "knowledgePointId": "pol-15",
      "stem": "关于「历史唯物主义与人民群众」，下列说法正确的是（　）",
      "options": [
        "社会意识决定社会存在",
        "英雄人物单独创造历史",
        "人民群众是社会物质财富、精神财富的创造者和变革社会的决定力量。",
        "生产关系永远适应生产力"
      ],
      "answerIndex": 2,
      "answer": "人民群众是社会物质财富、精神财富的创造者和变革社会的决定力量。",
      "category": "concept",
      "lesson": "人民群众是社会物质财富、精神财富的创造者和变革社会的决定力量。",
      "explanation": "人民群众是社会物质财富、精神财富的创造者和变革社会的决定力量。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr15-2",
      "kpId": "pol-15",
      "knowledgePointId": "pol-15",
      "stem": "经济基础是社会中占统治地位的生产关系的（　）。",
      "options": [
        "总和",
        "数量",
        "形式",
        "上层建筑"
      ],
      "answerIndex": 0,
      "answer": "总和",
      "category": "concept",
      "lesson": "经济基础定义。",
      "explanation": "经济基础定义。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr16-1",
      "kpId": "pol-16",
      "knowledgePointId": "pol-16",
      "stem": "关于「文化传承、创新与文化自信」，下列说法正确的是（　）",
      "options": [
        "传统文化都是精华应全盘继承",
        "文化交流就是用外来文化取代本民族文化",
        "文化自信就是拒绝一切外来文化",
        "文化创新要立足时代、面向世界，坚持以我为主、为我所用，不搞全盘西化或文化复古。"
      ],
      "answerIndex": 3,
      "answer": "文化创新要立足时代、面向世界，坚持以我为主、为我所用，不搞全盘西化或文化复古。",
      "category": "concept",
      "lesson": "文化创新要立足时代、面向世界，坚持以我为主、为我所用，不搞全盘西化或文化复古。",
      "explanation": "文化创新要立足时代、面向世界，坚持以我为主、为我所用，不搞全盘西化或文化复古。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr16-2",
      "kpId": "pol-16",
      "knowledgePointId": "pol-16",
      "stem": "社会主义核心价值观国家层面的要求是富强、民主、文明、（　）。",
      "options": [
        "自由",
        "和谐",
        "平等",
        "爱国"
      ],
      "answerIndex": 1,
      "answer": "和谐",
      "category": "concept",
      "lesson": "国家社会公民三层面。",
      "explanation": "国家社会公民三层面。",
      "rootCauseHint": "层面记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr17-1",
      "kpId": "pol-17",
      "knowledgePointId": "pol-17",
      "stem": "关于「国家主权与国际组织」，下列说法正确的是（　）",
      "options": [
        "主权是一个国家的生命和灵魂，不干涉内政是国际关系基本准则。",
        "主权可以有条件让渡给别国行使内政",
        "联合国可以凌驾于成员国主权之上任意干预",
        "所有国际组织都是政府间组织"
      ],
      "answerIndex": 0,
      "answer": "主权是一个国家的生命和灵魂，不干涉内政是国际关系基本准则。",
      "category": "concept",
      "lesson": "主权是一个国家的生命和灵魂，不干涉内政是国际关系基本准则。",
      "explanation": "主权是一个国家的生命和灵魂，不干涉内政是国际关系基本准则。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr17-2",
      "kpId": "pol-17",
      "knowledgePointId": "pol-17",
      "stem": "联合国的宗旨是维护国际和平与安全，促进国际合作与（　）。",
      "options": [
        "称霸",
        "结盟",
        "发展",
        "干预"
      ],
      "answerIndex": 2,
      "answer": "发展",
      "category": "concept",
      "lesson": "宗旨两句。",
      "explanation": "宗旨两句。",
      "rootCauseHint": "宗旨记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr18-1",
      "kpId": "pol-18",
      "knowledgePointId": "pol-18",
      "stem": "关于「经济全球化与世界经济发展」，下列说法正确的是（　）",
      "options": [
        "经济全球化对所有国家只有好处没有风险",
        "经济全球化是不可逆转的历史大势，要引导其朝着开放、包容、普惠、平衡、共赢方向发展。",
        "逆全球化能解决一切国内问题",
        "贸易保护主义有利于世界经济长期发展"
      ],
      "answerIndex": 1,
      "answer": "经济全球化是不可逆转的历史大势，要引导其朝着开放、包容、普惠、平衡、共赢方向发展。",
      "category": "concept",
      "lesson": "经济全球化是不可逆转的历史大势，要引导其朝着开放、包容、普惠、平衡、共赢方向发展。",
      "explanation": "经济全球化是不可逆转的历史大势，要引导其朝着开放、包容、普惠、平衡、共赢方向发展。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr18-2",
      "kpId": "pol-18",
      "knowledgePointId": "pol-18",
      "stem": "经济全球化的载体主要是（　）。",
      "options": [
        "联合国",
        "各国政府",
        "非政府组织",
        "跨国公司"
      ],
      "answerIndex": 3,
      "answer": "跨国公司",
      "category": "concept",
      "lesson": "跨国公司全球经营。",
      "explanation": "跨国公司全球经营。",
      "rootCauseHint": "载体记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr19-1",
      "kpId": "pol-19",
      "knowledgePointId": "pol-19",
      "stem": "关于「民事权利、合同与侵权责任」，下列说法正确的是（　）",
      "options": [
        "口头合同一律无效",
        "侵犯名誉权只要是事实就无需担责且可任意传播隐私",
        "合同成立不等于生效，侵权责任一般以过错为归责原则，法律另有规定的除外。",
        "未成年人签订的任何合同都有效"
      ],
      "answerIndex": 2,
      "answer": "合同成立不等于生效，侵权责任一般以过错为归责原则，法律另有规定的除外。",
      "category": "concept",
      "lesson": "合同成立不等于生效，侵权责任一般以过错为归责原则，法律另有规定的除外。",
      "explanation": "合同成立不等于生效，侵权责任一般以过错为归责原则，法律另有规定的除外。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr19-2",
      "kpId": "pol-19",
      "knowledgePointId": "pol-19",
      "stem": "一般侵权责任构成要件包括损害事实、违法行为、因果关系和（　）。",
      "options": [
        "主观过错",
        "合同关系",
        "行政处罚",
        "刑事判决"
      ],
      "answerIndex": 0,
      "answer": "主观过错",
      "category": "concept",
      "lesson": "过错责任原则。",
      "explanation": "过错责任原则。",
      "rootCauseHint": "要件漏项。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr20-1",
      "kpId": "pol-20",
      "knowledgePointId": "pol-20",
      "stem": "关于「婚姻家庭、继承与劳动就业」，下列说法正确的是（　）",
      "options": [
        "口头遗嘱在任何情况下都有效",
        "夫妻个人财产婚后自动全部变为共同财产",
        "用人单位可以随意克扣工资不签合同",
        "法定继承第一顺序为配偶、子女、父母，遗嘱继承优先于法定继承但须合法有效。"
      ],
      "answerIndex": 3,
      "answer": "法定继承第一顺序为配偶、子女、父母，遗嘱继承优先于法定继承但须合法有效。",
      "category": "concept",
      "lesson": "法定继承第一顺序为配偶、子女、父母，遗嘱继承优先于法定继承但须合法有效。",
      "explanation": "法定继承第一顺序为配偶、子女、父母，遗嘱继承优先于法定继承但须合法有效。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr20-2",
      "kpId": "pol-20",
      "knowledgePointId": "pol-20",
      "stem": "遗嘱继承优先于（　）继承。",
      "options": [
        "遗赠",
        "法定",
        "赠与",
        "买卖"
      ],
      "answerIndex": 1,
      "answer": "法定",
      "category": "concept",
      "lesson": "合法遗嘱优先。",
      "explanation": "合法遗嘱优先。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr21-1",
      "kpId": "pol-21",
      "knowledgePointId": "pol-21",
      "stem": "关于「逻辑思维：概念、判断、推理」，下列说法正确的是（　）",
      "options": [
        "演绎推理前提真且形式正确结论才必然真，归纳推理结论具有或然性。",
        "归纳推理结论必然为真",
        "概念外延越大内涵越丰富",
        "所有判断都是简单判断"
      ],
      "answerIndex": 0,
      "answer": "演绎推理前提真且形式正确结论才必然真，归纳推理结论具有或然性。",
      "category": "concept",
      "lesson": "演绎推理前提真且形式正确结论才必然真，归纳推理结论具有或然性。",
      "explanation": "演绎推理前提真且形式正确结论才必然真，归纳推理结论具有或然性。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr21-2",
      "kpId": "pol-21",
      "knowledgePointId": "pol-21",
      "stem": "三段论由大前提、小前提和（　）构成。",
      "options": [
        "假设",
        "证据",
        "结论",
        "疑问"
      ],
      "answerIndex": 2,
      "answer": "结论",
      "category": "concept",
      "lesson": "三段论结构。",
      "explanation": "三段论结构。",
      "rootCauseHint": "结构记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr22-1",
      "kpId": "pol-22",
      "knowledgePointId": "pol-22",
      "stem": "关于「辩证思维与科学思维方法」，下列说法正确的是（　）",
      "options": [
        "辩证思维就是折中调和",
        "辩证思维用联系发展矛盾观点看问题，创新思维具有思路多向性、步骤跨越性、结果独特性。",
        "创新就是脱离实际胡思乱想",
        "分析与综合可以完全割裂"
      ],
      "answerIndex": 1,
      "answer": "辩证思维用联系发展矛盾观点看问题，创新思维具有思路多向性、步骤跨越性、结果独特性。",
      "category": "concept",
      "lesson": "辩证思维用联系发展矛盾观点看问题，创新思维具有思路多向性、步骤跨越性、结果独特性。",
      "explanation": "辩证思维用联系发展矛盾观点看问题，创新思维具有思路多向性、步骤跨越性、结果独特性。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr22-2",
      "kpId": "pol-22",
      "knowledgePointId": "pol-22",
      "stem": "从抽象上升到具体是辩证思维的重要方法，与之相对的思维过程是（　）。",
      "options": [
        "从主观到客观",
        "从部分到整体",
        "从量变到质变",
        "从具体到抽象（感性具体到思维抽象）"
      ],
      "answerIndex": 3,
      "answer": "从具体到抽象（感性具体到思维抽象）",
      "category": "concept",
      "lesson": "两个阶段。",
      "explanation": "两个阶段。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr23-1",
      "kpId": "pol-23",
      "knowledgePointId": "pol-23",
      "stem": "关于「我国的外交政策与人类命运共同体」，下列说法正确的是（　）",
      "options": [
        "我国外交政策基本立场是结盟",
        "和平共处五项原则只适用于社会主义国家",
        "维护世界和平、促进共同发展是我国外交政策宗旨，独立自主是基本立场。",
        "人类命运共同体就是建立世界政府"
      ],
      "answerIndex": 2,
      "answer": "维护世界和平、促进共同发展是我国外交政策宗旨，独立自主是基本立场。",
      "category": "concept",
      "lesson": "维护世界和平、促进共同发展是我国外交政策宗旨，独立自主是基本立场。",
      "explanation": "维护世界和平、促进共同发展是我国外交政策宗旨，独立自主是基本立场。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr23-2",
      "kpId": "pol-23",
      "knowledgePointId": "pol-23",
      "stem": "我国外交政策的宗旨是维护世界和平、促进（　）。",
      "options": [
        "共同发展",
        "自身称霸",
        "军事扩张",
        "贸易垄断"
      ],
      "answerIndex": 0,
      "answer": "共同发展",
      "category": "concept",
      "lesson": "宗旨两句。",
      "explanation": "宗旨两句。",
      "rootCauseHint": "宗旨记混。",
      "drillOnWrong": false
    },
    {
      "id": "pol-pr24-1",
      "kpId": "pol-24",
      "knowledgePointId": "pol-24",
      "stem": "关于「民族区域自治与宗教工作」，下列说法正确的是（　）",
      "options": [
        "民族自治地方可以脱离国家统一领导",
        "宗教信仰自由就是宗教活动不受任何法律约束",
        "民族平等就是各民族发展水平完全相同",
        "民族区域自治是在国家统一领导下，各少数民族聚居地方实行区域自治，设立自治机关行使自治权。"
      ],
      "answerIndex": 3,
      "answer": "民族区域自治是在国家统一领导下，各少数民族聚居地方实行区域自治，设立自治机关行使自治权。",
      "category": "concept",
      "lesson": "民族区域自治是在国家统一领导下，各少数民族聚居地方实行区域自治，设立自治机关行使自治权。",
      "explanation": "民族区域自治是在国家统一领导下，各少数民族聚居地方实行区域自治，设立自治机关行使自治权。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "pol-pr24-2",
      "kpId": "pol-24",
      "knowledgePointId": "pol-24",
      "stem": "处理民族关系的基本原则是民族平等、民族团结和（　）。",
      "options": [
        "民族同化",
        "各民族共同繁荣",
        "民族分离",
        "民族优待一切"
      ],
      "answerIndex": 1,
      "answer": "各民族共同繁荣",
      "category": "concept",
      "lesson": "三原则。",
      "explanation": "三原则。",
      "rootCauseHint": "原则记混。",
      "drillOnWrong": false
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-pol-01",
      "title": "市场决定作用与政府作用",
      "kpId": "pol-04",
      "knowledgePointId": "pol-04",
      "definition": "市场决定资源配置，政府科学调控有效治理。",
      "why": "市场有效配置，政府弥补失灵，二者统一。",
      "example": "价格涨引导扩产，政府保供稳价。",
      "misconception": "把二者对立起来。",
      "secs": [
        [
          "定义",
          "市场决定资源配置，政府科学调控有效治理。"
        ],
        [
          "为什么",
          "市场有效配置，政府弥补失灵，二者统一。"
        ],
        [
          "例子",
          "价格涨引导扩产，政府保供稳价。"
        ],
        [
          "常见误解",
          "把二者对立起来。"
        ]
      ]
    },
    {
      "id": "dd-pol-02",
      "title": "公有制主体与国有经济主导",
      "kpId": "pol-03",
      "knowledgePointId": "pol-03",
      "definition": "主体指公有制，主导指国有经济作用。",
      "why": "主体看所有制结构，主导看控制力影响力。",
      "example": "国企在能源交通发挥主导。",
      "misconception": "主体等于国有经济数量最多。",
      "secs": [
        [
          "定义",
          "主体指公有制，主导指国有经济作用。"
        ],
        [
          "为什么",
          "主体看所有制结构，主导看控制力影响力。"
        ],
        [
          "例子",
          "国企在能源交通发挥主导。"
        ],
        [
          "常见误解",
          "主体等于国有经济数量最多。"
        ]
      ]
    },
    {
      "id": "dd-pol-03",
      "title": "按劳分配与按要素分配",
      "kpId": "pol-06",
      "knowledgePointId": "pol-06",
      "definition": "按劳在公有制内，按要素看贡献。",
      "why": "所有制范围决定分配性质。",
      "example": "国企绩效工资与股息红利不同。",
      "misconception": "私企工资也叫按劳分配。",
      "secs": [
        [
          "定义",
          "按劳在公有制内，按要素看贡献。"
        ],
        [
          "为什么",
          "所有制范围决定分配性质。"
        ],
        [
          "例子",
          "国企绩效工资与股息红利不同。"
        ],
        [
          "常见误解",
          "私企工资也叫按劳分配。"
        ]
      ]
    },
    {
      "id": "dd-pol-04",
      "title": "依法执政与依法行政",
      "kpId": "pol-07",
      "knowledgePointId": "pol-07",
      "definition": "党依法执政，政府依法行政。",
      "why": "主体不同，方式不同。",
      "example": "党委依法决策，政府依法执法。",
      "misconception": "主体张冠李戴。",
      "secs": [
        [
          "定义",
          "党依法执政，政府依法行政。"
        ],
        [
          "为什么",
          "主体不同，方式不同。"
        ],
        [
          "例子",
          "党委依法决策，政府依法执法。"
        ],
        [
          "常见误解",
          "主体张冠李戴。"
        ]
      ]
    },
    {
      "id": "dd-pol-05",
      "title": "根本政治制度与基本政治制度",
      "kpId": "pol-08",
      "knowledgePointId": "pol-08",
      "definition": "人大制度根本，其他三项基本。",
      "why": "根本决定国家性质方向。",
      "example": "人大制度与基层自治层级不同。",
      "misconception": "少制度二字。",
      "secs": [
        [
          "定义",
          "人大制度根本，其他三项基本。"
        ],
        [
          "为什么",
          "根本决定国家性质方向。"
        ],
        [
          "例子",
          "人大制度与基层自治层级不同。"
        ],
        [
          "常见误解",
          "少制度二字。"
        ]
      ]
    },
    {
      "id": "dd-pol-06",
      "title": "唯物主义与唯心主义划分",
      "kpId": "pol-11",
      "knowledgePointId": "pol-11",
      "definition": "看思维存在何者第一性。",
      "why": "本原问题是唯一标准。",
      "example": "心外无物与气为理依。",
      "misconception": "承认能动作用就是唯心。",
      "secs": [
        [
          "定义",
          "看思维存在何者第一性。"
        ],
        [
          "为什么",
          "本原问题是唯一标准。"
        ],
        [
          "例子",
          "心外无物与气为理依。"
        ],
        [
          "常见误解",
          "承认能动作用就是唯心。"
        ]
      ]
    },
    {
      "id": "dd-pol-07",
      "title": "规律客观性与能动性",
      "kpId": "pol-12",
      "knowledgePointId": "pol-12",
      "definition": "规律不以意志转移，人可认识利用。",
      "why": "尊重规律是发挥能动前提。",
      "example": "测土配方治理盐碱。",
      "misconception": "能动性可以改变规律。",
      "secs": [
        [
          "定义",
          "规律不以意志转移，人可认识利用。"
        ],
        [
          "为什么",
          "尊重规律是发挥能动前提。"
        ],
        [
          "例子",
          "测土配方治理盐碱。"
        ],
        [
          "常见误解",
          "能动性可以改变规律。"
        ]
      ]
    },
    {
      "id": "dd-pol-08",
      "title": "真理客观性具体性条件性",
      "kpId": "pol-13",
      "knowledgePointId": "pol-13",
      "definition": "真理主观同客观符合，随条件发展。",
      "why": "实践检验发展真理。",
      "example": "药物疗效结论修正。",
      "misconception": "有用就是真理。",
      "secs": [
        [
          "定义",
          "真理主观同客观符合，随条件发展。"
        ],
        [
          "为什么",
          "实践检验发展真理。"
        ],
        [
          "例子",
          "药物疗效结论修正。"
        ],
        [
          "常见误解",
          "有用就是真理。"
        ]
      ]
    },
    {
      "id": "dd-pol-09",
      "title": "主要矛盾与矛盾主要方面",
      "kpId": "pol-14",
      "knowledgePointId": "pol-14",
      "definition": "主要矛盾在事物发展中居支配地位，矛盾主要方面决定事物性质。",
      "why": "一个讲矛盾地位，一个讲方面地位。",
      "example": "抓芯片短板与看成绩主流。",
      "misconception": "二者混为一谈。",
      "secs": [
        [
          "定义",
          "主要矛盾在事物发展中居支配地位，矛盾主要方面决定事物性质。"
        ],
        [
          "为什么",
          "一个讲矛盾地位，一个讲方面地位。"
        ],
        [
          "例子",
          "抓芯片短板与看成绩主流。"
        ],
        [
          "常见误解",
          "二者混为一谈。"
        ]
      ]
    },
    {
      "id": "dd-pol-10",
      "title": "社会存在与社会意识",
      "kpId": "pol-15",
      "knowledgePointId": "pol-15",
      "definition": "社会存在决定社会意识，后者反作用。",
      "why": "物质生活条件是根源。",
      "example": "村规民约适应乡村发展。",
      "misconception": "意识决定存在。",
      "secs": [
        [
          "定义",
          "社会存在决定社会意识，后者反作用。"
        ],
        [
          "为什么",
          "物质生活条件是根源。"
        ],
        [
          "例子",
          "村规民约适应乡村发展。"
        ],
        [
          "常见误解",
          "意识决定存在。"
        ]
      ]
    },
    {
      "id": "dd-pol-11",
      "title": "经济全球化双面性",
      "kpId": "pol-18",
      "knowledgePointId": "pol-18",
      "definition": "机遇挑战并存，引导普惠共赢。",
      "why": "资源全球配置也带来风险传导。",
      "example": "全球设厂与关税壁垒。",
      "misconception": "全球化只有好处或只有坏处。",
      "secs": [
        [
          "定义",
          "机遇挑战并存，引导普惠共赢。"
        ],
        [
          "为什么",
          "资源全球配置也带来风险传导。"
        ],
        [
          "例子",
          "全球设厂与关税壁垒。"
        ],
        [
          "常见误解",
          "全球化只有好处或只有坏处。"
        ]
      ]
    },
    {
      "id": "dd-pol-12",
      "title": "违约责任与侵权责任",
      "kpId": "pol-19",
      "knowledgePointId": "pol-19",
      "definition": "违约违合同义务，侵权侵害民事权益。",
      "why": "责任来源不同。",
      "example": "不发货与捏造名誉。",
      "misconception": "二者混同。",
      "secs": [
        [
          "定义",
          "违约违合同义务，侵权侵害民事权益。"
        ],
        [
          "为什么",
          "责任来源不同。"
        ],
        [
          "例子",
          "不发货与捏造名誉。"
        ],
        [
          "常见误解",
          "二者混同。"
        ]
      ]
    }
  ]
};
