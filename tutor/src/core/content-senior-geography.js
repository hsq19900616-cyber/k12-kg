// 高中地理题库（自研）：仅按人教版教材目录对齐知识点，不复制教材原文、插图或课后题。
// 结构：knowledgePoints / questions（每点5题：3选择+1填空+1材料分析）/ probes（每点2）/ deepdiveNodes。
export const SENIOR_GEOGRAPHY = {
  "subject": "地理",
  "stage": "高中",
  "knowledgePoints": [
    {
      "id": "geo-01",
      "name": "地球的宇宙环境与圈层结构",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [],
      "summary": "天体系统、太阳辐射与活动、地球内部外部圈层。",
      "formula": "地震波波速变化判断界面",
      "examFreq": 3
    },
    {
      "id": "geo-02",
      "name": "大气的组成、垂直分层与受热过程",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [
        "geo-01"
      ],
      "summary": "对流层平流层高层大气，太阳暖大地、大地暖大气、大气还大地。",
      "formula": "地面辐射是近地面大气主要直接热源",
      "examFreq": 5
    },
    {
      "id": "geo-03",
      "name": "热力环流与大气的水平运动",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [
        "geo-02"
      ],
      "summary": "冷热不均形成热力环流，水平气压梯度力是风的直接原因。",
      "formula": "风从高压吹向低压（近地面偏转）",
      "examFreq": 5
    },
    {
      "id": "geo-04",
      "name": "水循环与陆地水体",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [
        "geo-02"
      ],
      "summary": "海陆间、陆地内、海上内循环，河流湖泊地下水相互补给。",
      "formula": "水量平衡：降水=蒸发+径流（多年平均）",
      "examFreq": 4
    },
    {
      "id": "geo-05",
      "name": "海水的性质与运动、洋流",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [
        "geo-04"
      ],
      "summary": "海水温度盐度密度，波浪潮汐洋流，暖流增温增湿寒流降温减湿。",
      "formula": "洋流：暖流增温增湿，寒流降温减湿",
      "examFreq": 5
    },
    {
      "id": "geo-06",
      "name": "常见地貌类型与外力作用",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [],
      "summary": "喀斯特、河流、风沙、海岸地貌，侵蚀搬运堆积。",
      "formula": "上游侵蚀、中游搬运、下游堆积",
      "examFreq": 4
    },
    {
      "id": "geo-07",
      "name": "植被与土壤",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [
        "geo-06"
      ],
      "summary": "森林草原荒漠植被，土壤形成因素与剖面。",
      "formula": "成土母质、气候、生物、地形、时间",
      "examFreq": 3
    },
    {
      "id": "geo-08",
      "name": "自然灾害与防灾减灾",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修1 自然地理基础",
      "prerequisites": [
        "geo-06"
      ],
      "summary": "地震滑坡泥石流洪涝干旱台风寒潮，防灾减灾措施。",
      "formula": "灾害=致灾因子×孕灾环境×承灾体",
      "examFreq": 4
    },
    {
      "id": "geo-09",
      "name": "人口分布、迁移与人口容量",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 人文地理基础",
      "prerequisites": [],
      "summary": "人口分布影响因素、人口迁移推拉力、环境人口容量。",
      "formula": "人口容量受资源科技消费水平制约",
      "examFreq": 4
    },
    {
      "id": "geo-10",
      "name": "乡村和城镇空间结构与城镇化",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 人文地理基础",
      "prerequisites": [
        "geo-09"
      ],
      "summary": "城镇内部空间结构、城镇化进程、地域文化。",
      "formula": "地租：市中心最高向外递减",
      "examFreq": 5
    },
    {
      "id": "geo-11",
      "name": "产业区位因素",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 人文地理基础",
      "prerequisites": [
        "geo-10"
      ],
      "summary": "农业工业服务业区位，自然与社会经济因素变化。",
      "formula": "区位=自然+社会经济+技术",
      "examFreq": 5
    },
    {
      "id": "geo-12",
      "name": "交通运输与区域发展",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 人文地理基础",
      "prerequisites": [
        "geo-11"
      ],
      "summary": "交通方式选择、交通布局影响聚落商业区域发展。",
      "formula": "运量大运费低：水运铁路；灵活：公路",
      "examFreq": 4
    },
    {
      "id": "geo-13",
      "name": "环境与发展、可持续发展",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修2 人文地理基础",
      "prerequisites": [
        "geo-12"
      ],
      "summary": "环境问题、可持续发展内涵原则、中国行动。",
      "formula": "公平性、持续性、共同性原则",
      "examFreq": 4
    },
    {
      "id": "geo-14",
      "name": "自然环境整体性与差异性",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修1 自然地理基础",
      "prerequisites": [
        "geo-07"
      ],
      "summary": "整体性表现、地域分异规律、垂直分异。",
      "formula": "纬度地带性、经度地带性、垂直地带性",
      "examFreq": 5
    },
    {
      "id": "geo-15",
      "name": "地表形态塑造：内力与外力",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修1 自然地理基础",
      "prerequisites": [
        "geo-06"
      ],
      "summary": "板块构造、地质构造、山地形成、河流地貌发育。",
      "formula": "背斜成谷、向斜成山（地形倒置）",
      "examFreq": 5
    },
    {
      "id": "geo-16",
      "name": "气压带风带与气候类型",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修1 自然地理基础",
      "prerequisites": [
        "geo-03"
      ],
      "summary": "三圈环流、气压带风带移动、季风、气候成因分布。",
      "formula": "低纬信风、中纬西风、高纬极地东风",
      "examFreq": 5
    },
    {
      "id": "geo-17",
      "name": "天气系统：锋、气旋、反气旋",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修1 自然地理基础",
      "prerequisites": [
        "geo-16"
      ],
      "summary": "冷锋暖锋准静止锋、低压高压系统天气。",
      "formula": "冷锋过境降温大风，暖锋连续性降水",
      "examFreq": 5
    },
    {
      "id": "geo-18",
      "name": "河流补给与水文特征、流域开发",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修1 自然地理基础",
      "prerequisites": [
        "geo-04"
      ],
      "summary": "补给类型、水文特征、流域综合开发。",
      "formula": "径流量、汛期、含沙量、结冰期",
      "examFreq": 5
    },
    {
      "id": "geo-19",
      "name": "海气相互作用与厄尔尼诺",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修1 自然地理基础",
      "prerequisites": [
        "geo-05",
        "geo-16"
      ],
      "summary": "海气水热交换、厄尔尼诺拉尼娜影响。",
      "formula": "厄尔尼诺：赤道东太平洋异常增温",
      "examFreq": 3
    },
    {
      "id": "geo-20",
      "name": "区域发展、产业转移与资源调配",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修2 区域发展",
      "prerequisites": [
        "geo-11"
      ],
      "summary": "区域差异、产业转移原因影响、跨区域资源调配。",
      "formula": "西气东输、南水北调、西电东送",
      "examFreq": 5
    },
    {
      "id": "geo-21",
      "name": "城市群与区域协调发展",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修2 区域发展",
      "prerequisites": [
        "geo-10",
        "geo-20"
      ],
      "summary": "京津冀长三角粤港澳、区域发展战略、生态保护。",
      "formula": "中心城市辐射带动周边",
      "examFreq": 4
    },
    {
      "id": "geo-22",
      "name": "生态脆弱区治理与流域生态保护",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修2 区域发展",
      "prerequisites": [
        "geo-14"
      ],
      "summary": "荒漠化、水土流失、湿地保护、流域治理。",
      "formula": "因地制宜、生态优先",
      "examFreq": 5
    },
    {
      "id": "geo-23",
      "name": "资源安全：能源、粮食与耕地",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修3 资源环境与国家安全",
      "prerequisites": [
        "geo-13"
      ],
      "summary": "能源安全、粮食安全、耕地保护、矿产资源。",
      "formula": "藏粮于地、藏粮于技",
      "examFreq": 5
    },
    {
      "id": "geo-24",
      "name": "海洋权益、全球气候变化与国家安全",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修3 资源环境与国家安全",
      "prerequisites": [
        "geo-23"
      ],
      "summary": "海洋国土、领海专属经济区、碳达峰碳中和、国际合作。",
      "formula": "领海12海里、专属经济区200海里",
      "examFreq": 4
    }
  ],
  "questions": [
    {
      "id": "geo-q01-1",
      "kpId": "geo-01",
      "type": "choice",
      "difficulty": 1,
      "stem": "太阳活动对地球的影响包括（　）",
      "options": [
        "扰动电离层影响短波通信、产生极光",
        "导致昼夜交替",
        "决定四季更替",
        "使地球自转加快"
      ],
      "answer": "扰动电离层影响短波通信、产生极光",
      "answerIndex": 0,
      "explanation": "太阳活动影响电离层磁场。",
      "rootCauseHint": "把地球运动影响安到太阳活动。"
    },
    {
      "id": "geo-q01-2",
      "kpId": "geo-01",
      "type": "choice",
      "difficulty": 2,
      "stem": "地震波波速突增的界面是（　）",
      "options": [
        "古登堡界面",
        "莫霍界面",
        "地表",
        "软流层顶面"
      ],
      "answer": "莫霍界面",
      "answerIndex": 1,
      "explanation": "大陆地壳平均33km。",
      "rootCauseHint": "界面记混。"
    },
    {
      "id": "geo-q01-3",
      "kpId": "geo-01",
      "type": "choice",
      "difficulty": 2,
      "stem": "地球外部圈层不包括（　）",
      "options": [
        "大气圈",
        "水圈",
        "地幔",
        "生物圈"
      ],
      "answer": "地幔",
      "answerIndex": 2,
      "explanation": "地幔是内部圈层。",
      "rootCauseHint": "内外圈层混。"
    },
    {
      "id": "geo-q01-4",
      "kpId": "geo-01",
      "type": "fill",
      "difficulty": 2,
      "stem": "太阳辐射是地球大气运动、水循环的主要____来源。",
      "options": [],
      "answer": "能量",
      "explanation": "太阳辐射供能。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "geo-q01-5",
      "kpId": "geo-01",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：太阳黑子活动高峰年，某地短波通信多次中断，极地出现极光；地震波在地下33千米附近波速突增。\n结合材料与所学知识，分析材料中太阳活动与圈层证据。",
      "options": [],
      "answer": "通信中断极光是太阳活动扰动电离层地球磁场；波速突增处为莫霍界面，其上为地壳，说明地球内部圈层划分依据地震波。",
      "explanation": "要点：现象—原理对应。",
      "rootCauseHint": "只复述现象。"
    },
    {
      "id": "geo-q02-1",
      "kpId": "geo-02",
      "type": "choice",
      "difficulty": 1,
      "stem": "对流层气温随高度升高而（　）",
      "options": [
        "升高",
        "降低",
        "不变",
        "先升后降"
      ],
      "answer": "降低",
      "answerIndex": 1,
      "explanation": "地面是对流层热源。",
      "rootCauseHint": "分层特征混。"
    },
    {
      "id": "geo-q02-2",
      "kpId": "geo-02",
      "type": "choice",
      "difficulty": 2,
      "stem": "近地面大气主要直接热源是（　）",
      "options": [
        "太阳辐射",
        "大气逆辐射",
        "地面辐射",
        "地核热量"
      ],
      "answer": "地面辐射",
      "answerIndex": 2,
      "explanation": "大地暖大气。",
      "rootCauseHint": "根本与直接混淆。"
    },
    {
      "id": "geo-q02-3",
      "kpId": "geo-02",
      "type": "choice",
      "difficulty": 2,
      "stem": "多云夜晚较温暖是因为（　）",
      "options": [
        "太阳辐射强",
        "地面辐射弱",
        "云层反射地面辐射全部",
        "大气逆辐射强，保温作用强"
      ],
      "answer": "大气逆辐射强，保温作用强",
      "answerIndex": 3,
      "explanation": "云层增强逆辐射。",
      "rootCauseHint": "保温原理错。"
    },
    {
      "id": "geo-q02-4",
      "kpId": "geo-02",
      "type": "fill",
      "difficulty": 2,
      "stem": "平流层中____层吸收紫外线，被称为地球生命保护伞。",
      "options": [],
      "answer": "臭氧",
      "explanation": "臭氧吸收紫外线。",
      "rootCauseHint": "层名记混。"
    },
    {
      "id": "geo-q02-5",
      "kpId": "geo-02",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：青藏高原太阳辐射强但气温低；多云夜晚比晴夜温暖，霜冻多发生在晴朗夜晚。\n结合材料与所学知识，解释青藏高原辐射强气温低。",
      "options": [],
      "answer": "海拔高空气稀薄，大气吸收地面辐射少、保温作用弱，热量散失快，故太阳辐射强但气温低。",
      "explanation": "要点：稀薄—保温弱。",
      "rootCauseHint": "只写海拔高。"
    },
    {
      "id": "geo-q03-1",
      "kpId": "geo-03",
      "type": "choice",
      "difficulty": 1,
      "stem": "形成风的直接原因是（　）",
      "options": [
        "地转偏向力",
        "摩擦力",
        "水平气压梯度力",
        "重力"
      ],
      "answer": "水平气压梯度力",
      "answerIndex": 2,
      "explanation": "气压差推动空气。",
      "rootCauseHint": "力的作用混。"
    },
    {
      "id": "geo-q03-2",
      "kpId": "geo-03",
      "type": "choice",
      "difficulty": 2,
      "stem": "白天海风形成原因是（　）",
      "options": [
        "海洋升温快气压低",
        "陆地气压高",
        "海水蒸发推动",
        "陆地升温快气压低，风从海洋吹向陆地"
      ],
      "answer": "陆地升温快气压低，风从海洋吹向陆地",
      "answerIndex": 3,
      "explanation": "海陆热力差异。",
      "rootCauseHint": "昼夜方向记反。"
    },
    {
      "id": "geo-q03-3",
      "kpId": "geo-03",
      "type": "choice",
      "difficulty": 2,
      "stem": "地转偏向力的作用是（　）",
      "options": [
        "只改变风向，不改变风速",
        "改变风速不改变风向",
        "既不改变方向也不改变速度",
        "使风从低压吹向高压"
      ],
      "answer": "只改变风向，不改变风速",
      "answerIndex": 0,
      "explanation": "偏向力垂直运动方向。",
      "rootCauseHint": "作用记混。"
    },
    {
      "id": "geo-q03-4",
      "kpId": "geo-03",
      "type": "fill",
      "difficulty": 2,
      "stem": "热力环流中，近地面空气由____压区流向低压区。",
      "options": [],
      "answer": "高",
      "explanation": "高压流向低压。",
      "rootCauseHint": "方向记反。"
    },
    {
      "id": "geo-q03-5",
      "kpId": "geo-03",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：海边白天吹海风夜晚吹陆风，城市热岛使郊区风吹向市区。\n结合材料与所学知识，用热力环流解释城市热岛环流。",
      "options": [],
      "answer": "市区气温高气流上升近地面形成低压，郊区气温低气流下沉形成高压，近地面风由郊区吹向市区，高空相反。",
      "explanation": "要点：冷热—气压—风向链。",
      "rootCauseHint": "只写热岛效应。"
    },
    {
      "id": "geo-q04-1",
      "kpId": "geo-04",
      "type": "choice",
      "difficulty": 1,
      "stem": "水量最大的水循环类型是（　）",
      "options": [
        "海陆间循环",
        "陆地内循环",
        "生物循环",
        "海上内循环"
      ],
      "answer": "海上内循环",
      "answerIndex": 3,
      "explanation": "海洋蒸发降水量大。",
      "rootCauseHint": "类型水量混。"
    },
    {
      "id": "geo-q04-2",
      "kpId": "geo-04",
      "type": "choice",
      "difficulty": 2,
      "stem": "对陆地水更新意义最大的是（　）",
      "options": [
        "海陆间循环",
        "海上内循环",
        "陆地内循环",
        "人工循环"
      ],
      "answer": "海陆间循环",
      "answerIndex": 0,
      "explanation": "海洋水汽输送到陆地。",
      "rootCauseHint": "意义判断错。"
    },
    {
      "id": "geo-q04-3",
      "kpId": "geo-04",
      "type": "choice",
      "difficulty": 2,
      "stem": "水循环的主要能量来源是（　）",
      "options": [
        "地热",
        "太阳辐射",
        "潮汐",
        "风力单独"
      ],
      "answer": "太阳辐射",
      "answerIndex": 1,
      "explanation": "太阳辐射与重力。",
      "rootCauseHint": "能量来源混。"
    },
    {
      "id": "geo-q04-4",
      "kpId": "geo-04",
      "type": "fill",
      "difficulty": 2,
      "stem": "河流与地下水补给关系取决于____高低。",
      "options": [],
      "answer": "水位",
      "explanation": "水位高补给低。",
      "rootCauseHint": "条件记混。"
    },
    {
      "id": "geo-q04-5",
      "kpId": "geo-04",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某河汛期河水补给地下水，枯水期地下水补给河水；内陆湖泊水位季节变化明显。\n结合材料与所学知识，分析材料体现的水循环与补给。",
      "options": [],
      "answer": "汛期河水位高补给地下水，枯水期相反，体现陆地水体相互补给；内陆湖参与陆地内循环，蒸发降水影响水位。",
      "explanation": "要点：水位决定补给。",
      "rootCauseHint": "补给方向写反。"
    },
    {
      "id": "geo-q05-1",
      "kpId": "geo-05",
      "type": "choice",
      "difficulty": 1,
      "stem": "西欧气候温和湿润与哪支洋流有关（　）",
      "options": [
        "北大西洋暖流",
        "秘鲁寒流",
        "加利福尼亚寒流",
        "西风漂流寒流"
      ],
      "answer": "北大西洋暖流",
      "answerIndex": 0,
      "explanation": "暖流增温增湿。",
      "rootCauseHint": "洋流名称错。"
    },
    {
      "id": "geo-q05-2",
      "kpId": "geo-05",
      "type": "choice",
      "difficulty": 2,
      "stem": "秘鲁渔场形成原因是（　）",
      "options": [
        "寒暖流交汇",
        "上升流带来营养盐类",
        "河流注入",
        "人工养殖"
      ],
      "answer": "上升流带来营养盐类",
      "answerIndex": 1,
      "explanation": "上升补偿流。",
      "rootCauseHint": "渔场成因混。"
    },
    {
      "id": "geo-q05-3",
      "kpId": "geo-05",
      "type": "choice",
      "difficulty": 2,
      "stem": "海水盐度最高海区是（　）",
      "options": [
        "波罗的海",
        "地中海",
        "红海",
        "黑海"
      ],
      "answer": "红海",
      "answerIndex": 2,
      "explanation": "红海蒸发强降水少河流少。",
      "rootCauseHint": "盐度极值记混。"
    },
    {
      "id": "geo-q05-4",
      "kpId": "geo-05",
      "type": "fill",
      "difficulty": 2,
      "stem": "寒暖流交汇处易形成____，如北海道渔场。",
      "options": [],
      "answer": "渔场",
      "explanation": "饵料丰富。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "geo-q05-5",
      "kpId": "geo-05",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：西欧温带海洋性气候延伸至高纬，秘鲁沿岸形成渔场，北海渔场鱼群丰富。\n结合材料与所学知识，分析洋流对气候与渔业影响。",
      "options": [],
      "answer": "暖流增温增湿使西欧气候延伸高纬；上升流或寒暖交汇带来营养盐浮游生物，形成渔场。",
      "explanation": "要点：气候渔业分开。",
      "rootCauseHint": "成因张冠李戴。"
    },
    {
      "id": "geo-q06-1",
      "kpId": "geo-06",
      "type": "choice",
      "difficulty": 1,
      "stem": "桂林喀斯特地貌成因是（　）",
      "options": [
        "风力侵蚀",
        "流水溶蚀石灰岩",
        "冰川侵蚀",
        "海浪侵蚀"
      ],
      "answer": "流水溶蚀石灰岩",
      "answerIndex": 1,
      "explanation": "可溶性岩石溶蚀。",
      "rootCauseHint": "外力类型混。"
    },
    {
      "id": "geo-q06-2",
      "kpId": "geo-06",
      "type": "choice",
      "difficulty": 2,
      "stem": "长江三角洲属于（　）",
      "options": [
        "河流侵蚀地貌",
        "风力堆积地貌",
        "河流堆积地貌",
        "冰川地貌"
      ],
      "answer": "河流堆积地貌",
      "answerIndex": 2,
      "explanation": "河口泥沙堆积。",
      "rootCauseHint": "侵蚀堆积混。"
    },
    {
      "id": "geo-q06-3",
      "kpId": "geo-06",
      "type": "choice",
      "difficulty": 2,
      "stem": "雅丹地貌主要外力是（　）",
      "options": [
        "流水堆积",
        "冰川堆积",
        "海浪堆积",
        "风力侵蚀"
      ],
      "answer": "风力侵蚀",
      "answerIndex": 3,
      "explanation": "干旱区风蚀。",
      "rootCauseHint": "外力判断错。"
    },
    {
      "id": "geo-q06-4",
      "kpId": "geo-06",
      "type": "fill",
      "difficulty": 2,
      "stem": "河流出山口易形成____扇。",
      "options": [],
      "answer": "冲积（洪积）",
      "explanation": "流速减慢堆积。",
      "rootCauseHint": "地貌名称混。"
    },
    {
      "id": "geo-q06-5",
      "kpId": "geo-06",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：桂林山水峰林林立，长江中下游平原广阔，西北雅丹地貌奇特。\n结合材料与所学知识，比较三地地貌成因。",
      "options": [],
      "answer": "桂林流水溶蚀，三角洲流水堆积，雅丹风力侵蚀；外力类型与气候岩性共同决定地貌。",
      "explanation": "要点：逐地对应外力。",
      "rootCauseHint": "只写地貌名。"
    },
    {
      "id": "geo-q07-1",
      "kpId": "geo-07",
      "type": "choice",
      "difficulty": 1,
      "stem": "东北黑土肥沃主要原因是（　）",
      "options": [
        "高温多雨淋溶强",
        "母质为石灰岩",
        "草原草甸植被有机质积累、气候冷湿分解慢",
        "人工施肥唯一原因"
      ],
      "answer": "草原草甸植被有机质积累、气候冷湿分解慢",
      "answerIndex": 2,
      "explanation": "积累大于分解。",
      "rootCauseHint": "成因判断错。"
    },
    {
      "id": "geo-q07-2",
      "kpId": "geo-07",
      "type": "choice",
      "difficulty": 2,
      "stem": "南方红壤呈酸性主要与（　）有关",
      "options": [
        "气候干旱",
        "植被稀少",
        "母质含盐",
        "高温多雨淋溶作用强"
      ],
      "answer": "高温多雨淋溶作用强",
      "answerIndex": 3,
      "explanation": "淋溶流失碱性物质。",
      "rootCauseHint": "气候影响混。"
    },
    {
      "id": "geo-q07-3",
      "kpId": "geo-07",
      "type": "choice",
      "difficulty": 2,
      "stem": "热带雨林土壤贫瘠是因为（　）",
      "options": [
        "高温多雨有机质分解淋溶快，养分在植被中",
        "植被稀少",
        "母质贫瘠唯一",
        "人类破坏"
      ],
      "answer": "高温多雨有机质分解淋溶快，养分在植被中",
      "answerIndex": 0,
      "explanation": "雨林养分循环快。",
      "rootCauseHint": "表象误判。"
    },
    {
      "id": "geo-q07-4",
      "kpId": "geo-07",
      "type": "fill",
      "difficulty": 2,
      "stem": "土壤剖面自上而下一般为腐殖质层、淋溶层、____层、母质层。",
      "options": [],
      "answer": "淀积",
      "explanation": "淀积层。",
      "rootCauseHint": "剖面顺序混。"
    },
    {
      "id": "geo-q07-5",
      "kpId": "geo-07",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：东北黑土有机质高，南方红壤酸性强，热带雨林植被茂盛但土壤贫瘠。\n结合材料与所学知识，分析黑土与红壤差异成因。",
      "options": [],
      "answer": "黑土冷湿有机质积累多，红壤高温多雨淋溶强有机质少呈酸性，气候生物母质共同作用。",
      "explanation": "要点：气候生物对比。",
      "rootCauseHint": "只写颜色。"
    },
    {
      "id": "geo-q08-1",
      "kpId": "geo-08",
      "type": "choice",
      "difficulty": 1,
      "stem": "西南山区地质灾害多发原因不包括（　）",
      "options": [
        "地形崎岖",
        "降水集中",
        "地壳活动频繁",
        "地形平坦开阔"
      ],
      "answer": "地形平坦开阔",
      "answerIndex": 3,
      "explanation": "陡峭地形加暴雨。",
      "rootCauseHint": "原因判断错。"
    },
    {
      "id": "geo-q08-2",
      "kpId": "geo-08",
      "type": "choice",
      "difficulty": 2,
      "stem": "台风主要影响我国（　）",
      "options": [
        "东南沿海夏秋季节",
        "西北内陆冬季",
        "东北平原春季",
        "青藏高原全年"
      ],
      "answer": "东南沿海夏秋季节",
      "answerIndex": 0,
      "explanation": "西北太平洋台风。",
      "rootCauseHint": "时空分布混。"
    },
    {
      "id": "geo-q08-3",
      "kpId": "geo-08",
      "type": "choice",
      "difficulty": 2,
      "stem": "减轻洪涝灾害的工程措施是（　）",
      "options": [
        "植树造林单独",
        "修建水库、加固堤防",
        "搬迁全部人口",
        "人工增雨"
      ],
      "answer": "修建水库、加固堤防",
      "answerIndex": 1,
      "explanation": "工程与非工程结合。",
      "rootCauseHint": "措施类型混。"
    },
    {
      "id": "geo-q08-4",
      "kpId": "geo-08",
      "type": "fill",
      "difficulty": 2,
      "stem": "寒潮是____空气大规模南下造成的天气过程。",
      "options": [],
      "answer": "强冷",
      "explanation": "冷空气入侵。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "geo-q08-5",
      "kpId": "geo-08",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：西南山区雨季滑坡泥石流频发，长江中下游夏季洪涝，东南沿海夏秋台风。\n结合材料与所学知识，分析西南地质灾害链。",
      "options": [],
      "answer": "地震或暴雨触发滑坡，松散物质随洪水形成泥石流，灾害链叠加；应监测预警、植被恢复、避险搬迁、工程治理。",
      "explanation": "要点：链条+措施。",
      "rootCauseHint": "只列灾害名。"
    },
    {
      "id": "geo-q09-1",
      "kpId": "geo-09",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国人口分布特征是（　）",
      "options": [
        "东多西少",
        "西多东少",
        "南少北多",
        "分布均匀"
      ],
      "answer": "东多西少",
      "answerIndex": 0,
      "explanation": "胡焕庸线。",
      "rootCauseHint": "分布记反。"
    },
    {
      "id": "geo-q09-2",
      "kpId": "geo-09",
      "type": "choice",
      "difficulty": 2,
      "stem": "人口向东部沿海迁移主要拉力是（　）",
      "options": [
        "气候寒冷",
        "就业机会多收入高",
        "土地荒芜",
        "交通闭塞"
      ],
      "answer": "就业机会多收入高",
      "answerIndex": 1,
      "explanation": "经济拉力。",
      "rootCauseHint": "推拉力混。"
    },
    {
      "id": "geo-q09-3",
      "kpId": "geo-09",
      "type": "choice",
      "difficulty": 2,
      "stem": "环境人口容量的首要制约因素是（　）",
      "options": [
        "科技",
        "消费水平",
        "资源",
        "对外开放"
      ],
      "answer": "资源",
      "answerIndex": 2,
      "explanation": "资源基础。",
      "rootCauseHint": "因素排序混。"
    },
    {
      "id": "geo-q09-4",
      "kpId": "geo-09",
      "type": "fill",
      "difficulty": 2,
      "stem": "划分我国人口密度的地理界线是____线。",
      "options": [],
      "answer": "胡焕庸（黑河—腾冲）",
      "explanation": "黑河腾冲线。",
      "rootCauseHint": "界线记混。"
    },
    {
      "id": "geo-q09-5",
      "kpId": "geo-09",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：我国人口东多西少，改革开放后大量人口向东部沿海城市迁移，近年部分人口回流中西部。\n结合材料与所学知识，分析人口迁移变化原因。",
      "options": [],
      "answer": "东部就业收入拉力吸引迁入；中西部产业发展、生活成本、政策扶持增强回流拉力，推拉力变化导致迁移方向调整。",
      "explanation": "要点：推拉力动态。",
      "rootCauseHint": "只写经济因素。"
    },
    {
      "id": "geo-q10-1",
      "kpId": "geo-10",
      "type": "choice",
      "difficulty": 1,
      "stem": "市中心形成商业区主要原因是（　）",
      "options": [
        "地租最低",
        "交通便利、市场广阔、付租能力强",
        "环境最优美",
        "土地最广阔"
      ],
      "answer": "交通便利、市场广阔、付租能力强",
      "answerIndex": 1,
      "explanation": "地租与通达度。",
      "rootCauseHint": "区位因素错。"
    },
    {
      "id": "geo-q10-2",
      "kpId": "geo-10",
      "type": "choice",
      "difficulty": 2,
      "stem": "工业区向郊区迁移有利于（　）",
      "options": [
        "接近市中心市场",
        "提高地租成本",
        "降低地租、减轻污染、保护环境",
        "增加交通拥堵"
      ],
      "answer": "降低地租、减轻污染、保护环境",
      "answerIndex": 2,
      "explanation": "郊区地租低。",
      "rootCauseHint": "目的判断错。"
    },
    {
      "id": "geo-q10-3",
      "kpId": "geo-10",
      "type": "choice",
      "difficulty": 2,
      "stem": "城镇化标志不包括（　）",
      "options": [
        "城镇人口比重上升",
        "城镇用地扩大",
        "产业结构升级",
        "农村人口绝对增加"
      ],
      "answer": "农村人口绝对增加",
      "answerIndex": 3,
      "explanation": "三标志。",
      "rootCauseHint": "标志记混。"
    },
    {
      "id": "geo-q10-4",
      "kpId": "geo-10",
      "type": "fill",
      "difficulty": 2,
      "stem": "城市中面积最大的功能区通常是____区。",
      "options": [],
      "answer": "住宅",
      "explanation": "住宅用地最广。",
      "rootCauseHint": "功能区混。"
    },
    {
      "id": "geo-q10-5",
      "kpId": "geo-10",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某市中心商场林立，外围住宅小区，工业园迁至郊区交通干线旁，城郊农业发展。\n结合材料与所学知识，分析该市空间结构成因。",
      "options": [],
      "answer": "地租通达度决定商业居中心，住宅近商业工业就业，工业因地租环保迁郊区，功能区分化体现地租与环境因素。",
      "explanation": "要点：地租环境交通。",
      "rootCauseHint": "只描述分布。"
    },
    {
      "id": "geo-q11-1",
      "kpId": "geo-11",
      "type": "choice",
      "difficulty": 1,
      "stem": "城郊蔬菜基地主要区位因素是（　）",
      "options": [
        "气候",
        "土壤",
        "市场与交通",
        "地形"
      ],
      "answer": "市场与交通",
      "answerIndex": 2,
      "explanation": "易腐需近市场。",
      "rootCauseHint": "主导因素判断错。"
    },
    {
      "id": "geo-q11-2",
      "kpId": "geo-11",
      "type": "choice",
      "difficulty": 2,
      "stem": "芯片厂属于（　）",
      "options": [
        "原料导向型",
        "劳动力导向型",
        "动力导向型",
        "技术导向型工业"
      ],
      "answer": "技术导向型工业",
      "answerIndex": 3,
      "explanation": "技术人才。",
      "rootCauseHint": "导向类型混。"
    },
    {
      "id": "geo-q11-3",
      "kpId": "geo-11",
      "type": "choice",
      "difficulty": 2,
      "stem": "季风水田农业特点是（　）",
      "options": [
        "小农经营、单产高、商品率低",
        "大农场机械化高",
        "商品率极高",
        "粗放经营"
      ],
      "answer": "小农经营、单产高、商品率低",
      "answerIndex": 0,
      "explanation": "东亚水田。",
      "rootCauseHint": "农业类型混。"
    },
    {
      "id": "geo-q11-4",
      "kpId": "geo-11",
      "type": "fill",
      "difficulty": 2,
      "stem": "工业区位因素中，____进步可改变原料燃料指向。",
      "options": [],
      "answer": "交通运输（科技）",
      "explanation": "运输改善。",
      "rootCauseHint": "因素记混。"
    },
    {
      "id": "geo-q11-5",
      "kpId": "geo-11",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：城郊蔬菜基地靠近城市，芯片厂布局在科技人才密集城市，季风水田农业分布东亚。\n结合材料与所学知识，比较蔬菜基地与芯片厂区位。",
      "options": [],
      "answer": "蔬菜重市场交通保鲜，芯片重技术人才创新环境；产业类型不同主导区位不同，且随科技交通变化。",
      "explanation": "要点：主导因素对比。",
      "rootCauseHint": "因素罗列无主导。"
    },
    {
      "id": "geo-q12-1",
      "kpId": "geo-12",
      "type": "choice",
      "difficulty": 1,
      "stem": "大宗笨重长途运输宜选（　）",
      "options": [
        "航空",
        "公路",
        "管道运固体",
        "水运或铁路"
      ],
      "answer": "水运或铁路",
      "answerIndex": 3,
      "explanation": "运量大运费低。",
      "rootCauseHint": "方式选择错。"
    },
    {
      "id": "geo-q12-2",
      "kpId": "geo-12",
      "type": "choice",
      "difficulty": 2,
      "stem": "山区公路呈之字形主要为（　）",
      "options": [
        "降低坡度、保证行车安全",
        "缩短距离",
        "避开河流全部",
        "美观"
      ],
      "answer": "降低坡度、保证行车安全",
      "answerIndex": 0,
      "explanation": "地形制约。",
      "rootCauseHint": "原因判断错。"
    },
    {
      "id": "geo-q12-3",
      "kpId": "geo-12",
      "type": "choice",
      "difficulty": 2,
      "stem": "高铁对沿线城市影响是（　）",
      "options": [
        "使城市衰落",
        "加强联系、促进旅游产业发展",
        "阻断交流",
        "只增加污染"
      ],
      "answer": "加强联系、促进旅游产业发展",
      "answerIndex": 1,
      "explanation": "交通带动发展。",
      "rootCauseHint": "影响单面。"
    },
    {
      "id": "geo-q12-4",
      "kpId": "geo-12",
      "type": "fill",
      "difficulty": 2,
      "stem": "商业网点密度平原____山区。",
      "options": [],
      "answer": "高于（大于）",
      "explanation": "人口交通密度。",
      "rootCauseHint": "比较记反。"
    },
    {
      "id": "geo-q12-5",
      "kpId": "geo-12",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：高铁开通后沿线城市旅游客流大增，山区公路多沿河谷呈之字形，港口城市贸易繁荣。\n结合材料与所学知识，分析交通对区域发展影响。",
      "options": [],
      "answer": "高铁缩短时空距离扩大市场促进旅游，港口便利贸易，山区公路克服地形加强联系；交通布局需兼顾自然社会经济生态。",
      "explanation": "要点：联系市场产业。",
      "rootCauseHint": "只写便利。"
    },
    {
      "id": "geo-q13-1",
      "kpId": "geo-13",
      "type": "choice",
      "difficulty": 1,
      "stem": "可持续发展原则包括（　）",
      "options": [
        "公平性、持续性、共同性",
        "高速性、扩张性",
        "封闭性、排他性",
        "平均性、强制性"
      ],
      "answer": "公平性、持续性、共同性",
      "answerIndex": 0,
      "explanation": "三原则。",
      "rootCauseHint": "原则记混。"
    },
    {
      "id": "geo-q13-2",
      "kpId": "geo-13",
      "type": "choice",
      "difficulty": 2,
      "stem": "循环经济体现（　）",
      "options": [
        "大量消耗资源",
        "资源高效利用、减少污染排放",
        "先污染后治理",
        "只追求GDP"
      ],
      "answer": "资源高效利用、减少污染排放",
      "answerIndex": 1,
      "explanation": "减量化再利用再循环。",
      "rootCauseHint": "理念判断错。"
    },
    {
      "id": "geo-q13-3",
      "kpId": "geo-13",
      "type": "choice",
      "difficulty": 2,
      "stem": "全球环境问题包括（　）",
      "options": [
        "局部噪声",
        "单户垃圾",
        "气候变化、臭氧层破坏、生物多样性减少",
        "校园绿化"
      ],
      "answer": "气候变化、臭氧层破坏、生物多样性减少",
      "answerIndex": 2,
      "explanation": "全球性问题。",
      "rootCauseHint": "范围判断错。"
    },
    {
      "id": "geo-q13-4",
      "kpId": "geo-13",
      "type": "fill",
      "difficulty": 2,
      "stem": "可持续发展内涵包括生态、经济、____持续发展。",
      "options": [],
      "answer": "社会",
      "explanation": "三系统协调。",
      "rootCauseHint": "内涵漏项。"
    },
    {
      "id": "geo-q13-5",
      "kpId": "geo-13",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某市发展循环经济，工业废水处理回用，垃圾分类，绿地面积增加，GDP保持增长。\n结合材料与所学知识，分析该市做法体现的可持续发展。",
      "options": [],
      "answer": "废水回用垃圾分类减排治污保生态，绿地改善环境，经济增长保发展，生态经济社会协调，符合持续公平原则。",
      "explanation": "要点：三系统对应。",
      "rootCauseHint": "只写环保。"
    },
    {
      "id": "geo-q14-1",
      "kpId": "geo-14",
      "type": "choice",
      "difficulty": 1,
      "stem": "海南到东北植被变化体现（　）",
      "options": [
        "经度地带性",
        "纬度地带性（热量差异）",
        "垂直地带性",
        "非地带性"
      ],
      "answer": "纬度地带性（热量差异）",
      "answerIndex": 1,
      "explanation": "南北热量差异。",
      "rootCauseHint": "分异规律混。"
    },
    {
      "id": "geo-q14-2",
      "kpId": "geo-14",
      "type": "choice",
      "difficulty": 2,
      "stem": "东部森林到西部荒漠体现（　）",
      "options": [
        "纬度地带性",
        "垂直地带性",
        "经度地带性（水分差异）",
        "海陆热力"
      ],
      "answer": "经度地带性（水分差异）",
      "answerIndex": 2,
      "explanation": "东西水分差异。",
      "rootCauseHint": "基础因素混。"
    },
    {
      "id": "geo-q14-3",
      "kpId": "geo-14",
      "type": "choice",
      "difficulty": 2,
      "stem": "珠峰植被垂直变化主要因素是（　）",
      "options": [
        "纬度变化",
        "经度变化",
        "土壤单独",
        "水热条件随海拔变化"
      ],
      "answer": "水热条件随海拔变化",
      "answerIndex": 3,
      "explanation": "海拔水热。",
      "rootCauseHint": "因素判断错。"
    },
    {
      "id": "geo-q14-4",
      "kpId": "geo-14",
      "type": "fill",
      "difficulty": 2,
      "stem": "自然环境整体性表现之一是各要素相互____、相互制约。",
      "options": [],
      "answer": "联系（渗透）",
      "explanation": "牵一发而动全身。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "geo-q14-5",
      "kpId": "geo-14",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：我国从海南热带雨林到东北针叶林，从东部森林到西部荒漠，珠峰山麓到山顶植被变化。\n结合材料与所学知识，比较三种地域分异。",
      "options": [],
      "answer": "纬度分异热量基础南北更替，经度分异水分基础东西更替，垂直分异海拔水热山地更替，共同体现差异性。",
      "explanation": "要点：基础方向对比。",
      "rootCauseHint": "规律张冠李戴。"
    },
    {
      "id": "geo-q15-1",
      "kpId": "geo-15",
      "type": "choice",
      "difficulty": 1,
      "stem": "背斜成谷的原因是（　）",
      "options": [
        "顶部受挤压坚硬",
        "岩层水平",
        "顶部受张力岩石破碎易侵蚀",
        "火山喷发"
      ],
      "answer": "顶部受张力岩石破碎易侵蚀",
      "answerIndex": 2,
      "explanation": "张力侵蚀。",
      "rootCauseHint": "成因记反。"
    },
    {
      "id": "geo-q15-2",
      "kpId": "geo-15",
      "type": "choice",
      "difficulty": 2,
      "stem": "板块张裂边界形成（　）",
      "options": [
        "海沟",
        "褶皱山脉",
        "岛弧",
        "裂谷、海洋"
      ],
      "answer": "裂谷、海洋",
      "answerIndex": 3,
      "explanation": "生长边界。",
      "rootCauseHint": "边界类型混。"
    },
    {
      "id": "geo-q15-3",
      "kpId": "geo-15",
      "type": "choice",
      "difficulty": 2,
      "stem": "找石油天然气应在（　）",
      "options": [
        "背斜构造",
        "向斜构造",
        "断层破碎带",
        "沉积平原任意处"
      ],
      "answer": "背斜构造",
      "answerIndex": 0,
      "explanation": "背斜储油气向斜储水。",
      "rootCauseHint": "构造应用混。"
    },
    {
      "id": "geo-q15-4",
      "kpId": "geo-15",
      "type": "fill",
      "difficulty": 2,
      "stem": "喜马拉雅山脉由亚欧板块与____板块碰撞形成。",
      "options": [],
      "answer": "印度洋",
      "explanation": "板块碰撞。",
      "rootCauseHint": "板块记混。"
    },
    {
      "id": "geo-q15-5",
      "kpId": "geo-15",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某地背斜顶部岩层缺失成谷地，向斜部位形成山岭，断层附近有泉水出露。\n结合材料与所学知识，解释地形倒置现象。",
      "options": [],
      "answer": "背斜顶部张力破碎被侵蚀成谷，向斜槽部挤压坚硬抗侵蚀成山，内力奠基外力改造共同塑造地表。",
      "explanation": "要点：内力外力结合。",
      "rootCauseHint": "只写构造名。"
    },
    {
      "id": "geo-q16-1",
      "kpId": "geo-16",
      "type": "choice",
      "difficulty": 1,
      "stem": "罗马气候类型是（　）",
      "options": [
        "温带海洋性气候",
        "亚热带季风气候",
        "热带草原气候",
        "地中海气候"
      ],
      "answer": "地中海气候",
      "answerIndex": 3,
      "explanation": "夏干冬雨。",
      "rootCauseHint": "气候判断错。"
    },
    {
      "id": "geo-q16-2",
      "kpId": "geo-16",
      "type": "choice",
      "difficulty": 2,
      "stem": "伦敦全年温和湿润原因是（　）",
      "options": [
        "终年受西风与暖流影响",
        "副高控制",
        "季风影响",
        "信风控制"
      ],
      "answer": "终年受西风与暖流影响",
      "answerIndex": 0,
      "explanation": "温带海洋性。",
      "rootCauseHint": "成因记混。"
    },
    {
      "id": "geo-q16-3",
      "kpId": "geo-16",
      "type": "choice",
      "difficulty": 2,
      "stem": "上海夏季高温多雨原因是（　）",
      "options": [
        "西风控制",
        "夏季风带来海洋水汽",
        "副高单独",
        "极地东风"
      ],
      "answer": "夏季风带来海洋水汽",
      "answerIndex": 1,
      "explanation": "亚热带季风。",
      "rootCauseHint": "季风方向错。"
    },
    {
      "id": "geo-q16-4",
      "kpId": "geo-16",
      "type": "fill",
      "difficulty": 2,
      "stem": "气压带风带随____直射点移动而南北移动。",
      "options": [],
      "answer": "太阳",
      "explanation": "季节移动。",
      "rootCauseHint": "移动原因混。"
    },
    {
      "id": "geo-q16-5",
      "kpId": "geo-16",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：罗马夏季炎热干燥冬季温和多雨，伦敦全年温和湿润，上海夏季高温多雨冬季温和少雨。\n结合材料与所学知识，比较三种气候成因。",
      "options": [],
      "answer": "罗马副高西风交替，伦敦西风暖流终年，上海海陆热力差异季风控制；大气环流海陆位置共同决定气候。",
      "explanation": "要点：逐地成因。",
      "rootCauseHint": "只写气候名。"
    },
    {
      "id": "geo-q17-1",
      "kpId": "geo-17",
      "type": "choice",
      "difficulty": 1,
      "stem": "沙尘暴降温天气系统是（　）",
      "options": [
        "冷锋",
        "暖锋",
        "准静止锋",
        "反气旋单独"
      ],
      "answer": "冷锋",
      "answerIndex": 0,
      "explanation": "冷空气南下。",
      "rootCauseHint": "锋面类型混。"
    },
    {
      "id": "geo-q17-2",
      "kpId": "geo-17",
      "type": "choice",
      "difficulty": 2,
      "stem": "江淮梅雨成因是（　）",
      "options": [
        "冷锋快速过境",
        "准静止锋徘徊",
        "台风登陆",
        "高压控制"
      ],
      "answer": "准静止锋徘徊",
      "answerIndex": 1,
      "explanation": "江淮准静止锋。",
      "rootCauseHint": "成因记混。"
    },
    {
      "id": "geo-q17-3",
      "kpId": "geo-17",
      "type": "choice",
      "difficulty": 2,
      "stem": "台风属于（　）",
      "options": [
        "反气旋",
        "冷锋",
        "热带气旋（低压系统）",
        "高压系统"
      ],
      "answer": "热带气旋（低压系统）",
      "answerIndex": 2,
      "explanation": "低压涡旋。",
      "rootCauseHint": "系统性质错。"
    },
    {
      "id": "geo-q17-4",
      "kpId": "geo-17",
      "type": "fill",
      "difficulty": 2,
      "stem": "秋高气爽多受____气旋（高压）控制。",
      "options": [],
      "answer": "反",
      "explanation": "高压晴朗。",
      "rootCauseHint": "概念记混。"
    },
    {
      "id": "geo-q17-5",
      "kpId": "geo-17",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：北方春季沙尘暴后降温，江淮6月梅雨连绵，夏季台风带来狂风暴雨，秋高气爽。\n结合材料与所学知识，比较冷锋与准静止锋天气。",
      "options": [],
      "answer": "冷锋移动快大风降温降水短，准静止锋徘徊降水持续阴雨连绵；锋面移动速度决定天气持续时间。",
      "explanation": "要点：移动速度对比。",
      "rootCauseHint": "只写降水。"
    },
    {
      "id": "geo-q18-1",
      "kpId": "geo-18",
      "type": "choice",
      "difficulty": 1,
      "stem": "塔里木河主要补给是（　）",
      "options": [
        "雨水",
        "高山冰雪融水",
        "湖泊水",
        "地下水单独"
      ],
      "answer": "高山冰雪融水",
      "answerIndex": 1,
      "explanation": "内陆干旱区。",
      "rootCauseHint": "补给类型错。"
    },
    {
      "id": "geo-q18-2",
      "kpId": "geo-18",
      "type": "choice",
      "difficulty": 2,
      "stem": "黄河含沙量大主要原因是（　）",
      "options": [
        "流量最大",
        "流速最慢",
        "流经黄土高原水土流失严重",
        "降水最少"
      ],
      "answer": "流经黄土高原水土流失严重",
      "answerIndex": 2,
      "explanation": "黄土疏松植被少。",
      "rootCauseHint": "成因判断错。"
    },
    {
      "id": "geo-q18-3",
      "kpId": "geo-18",
      "type": "choice",
      "difficulty": 2,
      "stem": "凌汛发生条件是（　）",
      "options": [
        "全年不结冰",
        "高纬流向低纬",
        "流量小",
        "河流有结冰期且低纬流向高纬"
      ],
      "answer": "河流有结冰期且低纬流向高纬",
      "answerIndex": 3,
      "explanation": "冰坝阻塞。",
      "rootCauseHint": "条件记混。"
    },
    {
      "id": "geo-q18-4",
      "kpId": "geo-18",
      "type": "fill",
      "difficulty": 2,
      "stem": "河流水文特征包括流量、汛期、含沙量、____期等。",
      "options": [],
      "answer": "结冰",
      "explanation": "水文要素。",
      "rootCauseHint": "要素漏项。"
    },
    {
      "id": "geo-q18-5",
      "kpId": "geo-18",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：长江夏季汛期流量大，塔里木河夏季水量大冬季断流，黄河含沙量大有凌汛。\n结合材料与所学知识，比较长江与塔里木河水文差异。",
      "options": [],
      "answer": "长江雨水补给汛期夏季流量大无结冰，塔里木冰雪融水补给夏汛冬枯流量小；气候补给决定水文特征。",
      "explanation": "要点：补给—水文链。",
      "rootCauseHint": "只描述现象。"
    },
    {
      "id": "geo-q19-1",
      "kpId": "geo-19",
      "type": "choice",
      "difficulty": 1,
      "stem": "材料现象是（　）",
      "options": [
        "拉尼娜",
        "台风",
        "厄尔尼诺",
        "寒潮"
      ],
      "answer": "厄尔尼诺",
      "answerIndex": 2,
      "explanation": "东太平洋增温。",
      "rootCauseHint": "现象判断错。"
    },
    {
      "id": "geo-q19-2",
      "kpId": "geo-19",
      "type": "choice",
      "difficulty": 2,
      "stem": "海气相互作用交换的是（　）",
      "options": [
        "只热量",
        "只水分",
        "只动量",
        "热量与水分"
      ],
      "answer": "热量与水分",
      "answerIndex": 3,
      "explanation": "水热交换。",
      "rootCauseHint": "交换内容混。"
    },
    {
      "id": "geo-q19-3",
      "kpId": "geo-19",
      "type": "choice",
      "difficulty": 2,
      "stem": "厄尔尼诺对秘鲁渔场影响是（　）",
      "options": [
        "上升流减弱渔业减产",
        "上升流增强增产",
        "无影响",
        "渔场消失永久"
      ],
      "answer": "上升流减弱渔业减产",
      "answerIndex": 0,
      "explanation": "暖水覆盖营养盐减少。",
      "rootCauseHint": "影响方向错。"
    },
    {
      "id": "geo-q19-4",
      "kpId": "geo-19",
      "type": "fill",
      "difficulty": 2,
      "stem": "拉尼娜是赤道中东太平洋海水异常____现象。",
      "options": [],
      "answer": "变冷（降温）",
      "explanation": "与厄尔尼诺相反。",
      "rootCauseHint": "概念记反。"
    },
    {
      "id": "geo-q19-5",
      "kpId": "geo-19",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：某年赤道东太平洋水温异常偏高，秘鲁沿岸暴雨，澳大利亚东部干旱，全球气候异常。\n结合材料与所学知识，分析厄尔尼诺全球影响机制。",
      "options": [],
      "answer": "东太平洋增温改变大气环流与降水分布，秘鲁暴雨、澳东干旱，渔业受损，体现海气相互作用全球性。",
      "explanation": "要点：增温—环流—气候。",
      "rootCauseHint": "只写局部影响。"
    },
    {
      "id": "geo-q20-1",
      "kpId": "geo-20",
      "type": "choice",
      "difficulty": 1,
      "stem": "产业向中西部转移主要原因是（　）",
      "options": [
        "东部市场消失",
        "中西部技术最先进",
        "交通完全中断",
        "东部劳动力成本上升、中西部政策优惠"
      ],
      "answer": "东部劳动力成本上升、中西部政策优惠",
      "answerIndex": 3,
      "explanation": "成本政策驱动。",
      "rootCauseHint": "原因判断错。"
    },
    {
      "id": "geo-q20-2",
      "kpId": "geo-20",
      "type": "choice",
      "difficulty": 2,
      "stem": "南水北调主要解决（　）",
      "options": [
        "华北地区水资源短缺",
        "南方洪涝单独",
        "西北土地荒漠化",
        "东北能源短缺"
      ],
      "answer": "华北地区水资源短缺",
      "answerIndex": 0,
      "explanation": "调长江水北上。",
      "rootCauseHint": "目的记混。"
    },
    {
      "id": "geo-q20-3",
      "kpId": "geo-20",
      "type": "choice",
      "difficulty": 2,
      "stem": "西气东输对东部影响是（　）",
      "options": [
        "加剧污染",
        "缓解能源短缺、优化能源结构、改善大气质量",
        "能源更加短缺",
        "阻碍发展"
      ],
      "answer": "缓解能源短缺、优化能源结构、改善大气质量",
      "answerIndex": 1,
      "explanation": "清洁能源。",
      "rootCauseHint": "影响单面错。"
    },
    {
      "id": "geo-q20-4",
      "kpId": "geo-20",
      "type": "fill",
      "difficulty": 2,
      "stem": "资源跨区域调配根本原因是资源分布与____不匹配。",
      "options": [],
      "answer": "消费（需求）",
      "explanation": "供需空间错位。",
      "rootCauseHint": "原因记混。"
    },
    {
      "id": "geo-q20-5",
      "kpId": "geo-20",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：东部劳动密集产业向中西部转移，西气东输将新疆天然气送东部，南水北调缓解北方缺水。\n结合材料与所学知识，分析产业转移双面影响。",
      "options": [],
      "answer": "转入地就业产业升级但可能污染，转出地产业升级环境改善但就业压力；需因地制宜承接绿色产业。",
      "explanation": "要点：转出转入双面。",
      "rootCauseHint": "只写好处。"
    },
    {
      "id": "geo-q21-1",
      "kpId": "geo-21",
      "type": "choice",
      "difficulty": 1,
      "stem": "雄安新区建设主要目的是（　）",
      "options": [
        "疏解北京非首都功能、推进京津冀协同",
        "取代北京首都地位",
        "扩大北京城区",
        "发展重工业污染产业"
      ],
      "answer": "疏解北京非首都功能、推进京津冀协同",
      "answerIndex": 0,
      "explanation": "非首都功能疏解。",
      "rootCauseHint": "目的判断错。"
    },
    {
      "id": "geo-q21-2",
      "kpId": "geo-21",
      "type": "choice",
      "difficulty": 2,
      "stem": "城市群发展的核心是（　）",
      "options": [
        "城市数量越多越好",
        "中心城市辐射带动",
        "无序蔓延",
        "行政合并全部"
      ],
      "answer": "中心城市辐射带动",
      "answerIndex": 1,
      "explanation": "辐射带动。",
      "rootCauseHint": "核心记混。"
    },
    {
      "id": "geo-q21-3",
      "kpId": "geo-21",
      "type": "choice",
      "difficulty": 2,
      "stem": "区域协调发展要求（　）",
      "options": [
        "各地产业完全相同",
        "发达地区停止发展",
        "优势互补、因地制宜、共同发展",
        "落后地区复制模式"
      ],
      "answer": "优势互补、因地制宜、共同发展",
      "answerIndex": 2,
      "explanation": "协调不等于相同。",
      "rootCauseHint": "理念误解。"
    },
    {
      "id": "geo-q21-4",
      "kpId": "geo-21",
      "type": "fill",
      "difficulty": 2,
      "stem": "粤港澳大湾区建设重点是打造国际科技____中心。",
      "options": [],
      "answer": "创新",
      "explanation": "科技创新中心。",
      "rootCauseHint": "定位记混。"
    },
    {
      "id": "geo-q21-5",
      "kpId": "geo-21",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：京津冀疏解北京非首都功能雄安新区建设，长三角一体化，粤港澳大湾区科技创新。\n结合材料与所学知识，分析京津冀协同发展意义。",
      "options": [],
      "answer": "疏解非首都功能缓解大城市病，天津河北承接产业，优势互补生态共治，促进区域协调高质量发展。",
      "explanation": "要点：疏解承接生态。",
      "rootCauseHint": "只写雄安。"
    },
    {
      "id": "geo-q22-1",
      "kpId": "geo-22",
      "type": "choice",
      "difficulty": 1,
      "stem": "西北荒漠化人为原因包括（　）",
      "options": [
        "气候干旱单独",
        "过度放牧、过度开垦、水资源利用不当",
        "风力大单独",
        "地形平坦"
      ],
      "answer": "过度放牧、过度开垦、水资源利用不当",
      "answerIndex": 1,
      "explanation": "人为加剧。",
      "rootCauseHint": "自然人为混。"
    },
    {
      "id": "geo-q22-2",
      "kpId": "geo-22",
      "type": "choice",
      "difficulty": 2,
      "stem": "黄土高原水土流失治理措施是（　）",
      "options": [
        "只开垦坡地",
        "只放牧",
        "植树种草、修梯田、打坝淤地综合治理",
        "只采矿"
      ],
      "answer": "植树种草、修梯田、打坝淤地综合治理",
      "answerIndex": 2,
      "explanation": "工程生物农业结合。",
      "rootCauseHint": "措施单一。"
    },
    {
      "id": "geo-q22-3",
      "kpId": "geo-22",
      "type": "choice",
      "difficulty": 2,
      "stem": "湿地生态功能包括（　）",
      "options": [
        "只提供耕地",
        "加剧洪涝",
        "污染水源",
        "涵养水源、调节气候、保护生物多样性"
      ],
      "answer": "涵养水源、调节气候、保护生物多样性",
      "answerIndex": 3,
      "explanation": "地球之肾。",
      "rootCauseHint": "功能判断错。"
    },
    {
      "id": "geo-q22-4",
      "kpId": "geo-22",
      "type": "fill",
      "difficulty": 2,
      "stem": "三江源保护重点是保护____、涵养水源。",
      "options": [],
      "answer": "生态环境（湿地草原）",
      "explanation": "中华水塔。",
      "rootCauseHint": "定位记混。"
    },
    {
      "id": "geo-q22-5",
      "kpId": "geo-22",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：西北草原过度放牧土地沙化，黄土高原水土流失，三江源湿地保护水源涵养。\n结合材料与所学知识，比较荒漠化与水土流失治理。",
      "options": [],
      "answer": "荒漠化重恢复植被合理用水控载畜，水土流失重植被梯田坝地保土蓄水；共同坚持因地制宜生态优先。",
      "explanation": "要点：问题—措施对应。",
      "rootCauseHint": "措施张冠李戴。"
    },
    {
      "id": "geo-q23-1",
      "kpId": "geo-23",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国耕地红线是（　）",
      "options": [
        "15亿亩",
        "20亿亩",
        "18亿亩",
        "10亿亩"
      ],
      "answer": "18亿亩",
      "answerIndex": 2,
      "explanation": "18亿亩红线。",
      "rootCauseHint": "数值记混。"
    },
    {
      "id": "geo-q23-2",
      "kpId": "geo-23",
      "type": "choice",
      "difficulty": 2,
      "stem": "保障粮食安全根本途径是（　）",
      "options": [
        "全部进口",
        "开垦湿地草原",
        "减少人口吃饭",
        "保护耕地、提高单产、科技兴农"
      ],
      "answer": "保护耕地、提高单产、科技兴农",
      "answerIndex": 3,
      "explanation": "藏粮于地技。",
      "rootCauseHint": "途径判断错。"
    },
    {
      "id": "geo-q23-3",
      "kpId": "geo-23",
      "type": "choice",
      "difficulty": 2,
      "stem": "能源安全措施包括（　）",
      "options": [
        "开发新能源、进口多元化、节约能源",
        "只依赖进口",
        "只开采煤炭",
        "停止用能"
      ],
      "answer": "开发新能源、进口多元化、节约能源",
      "answerIndex": 0,
      "explanation": "多元保障。",
      "rootCauseHint": "措施单一。"
    },
    {
      "id": "geo-q23-4",
      "kpId": "geo-23",
      "type": "fill",
      "difficulty": 2,
      "stem": "我国粮食安全战略是谷物基本自给、____绝对安全。",
      "options": [],
      "answer": "口粮",
      "explanation": "口粮绝对安全。",
      "rootCauseHint": "表述记混。"
    },
    {
      "id": "geo-q23-5",
      "kpId": "geo-23",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：我国划定18亿亩耕地红线，发展新能源，进口油气多元化，建设高标准农田。\n结合材料与所学知识，分析耕地保护与粮食安全关系。",
      "options": [],
      "answer": "耕地是粮食生产基础，守红线建高标准农田保面积提质量，科技提单产，才能口粮绝对安全。",
      "explanation": "要点：面积质量科技。",
      "rootCauseHint": "只写红线数值。"
    },
    {
      "id": "geo-q24-1",
      "kpId": "geo-24",
      "type": "choice",
      "difficulty": 1,
      "stem": "领海宽度一般为（　）",
      "options": [
        "24海里",
        "200海里",
        "3海里",
        "12海里"
      ],
      "answer": "12海里",
      "answerIndex": 3,
      "explanation": "领海12海里。",
      "rootCauseHint": "数值记混。"
    },
    {
      "id": "geo-q24-2",
      "kpId": "geo-24",
      "type": "choice",
      "difficulty": 2,
      "stem": "专属经济区宽度为（　）",
      "options": [
        "200海里",
        "12海里",
        "24海里",
        "350海里"
      ],
      "answer": "200海里",
      "answerIndex": 0,
      "explanation": "200海里。",
      "rootCauseHint": "数值混淆。"
    },
    {
      "id": "geo-q24-3",
      "kpId": "geo-24",
      "type": "choice",
      "difficulty": 2,
      "stem": "碳中和含义是（　）",
      "options": [
        "完全零排放",
        "碳排放与吸收相抵实现净零排放",
        "停止工业生产",
        "只植树不减排"
      ],
      "answer": "碳排放与吸收相抵实现净零排放",
      "answerIndex": 1,
      "explanation": "净零排放。",
      "rootCauseHint": "概念误解。"
    },
    {
      "id": "geo-q24-4",
      "kpId": "geo-24",
      "type": "fill",
      "difficulty": 2,
      "stem": "我国碳达峰目标年份是____年前。",
      "options": [],
      "answer": "2030",
      "explanation": "2030达峰2060中和。",
      "rootCauseHint": "年份记反。"
    },
    {
      "id": "geo-q24-5",
      "kpId": "geo-24",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料：我国维护南海海洋权益，提出2030年前碳达峰2060年前碳中和，参与全球气候治理。\n结合材料与所学知识，分析海洋权益与气候治理意义。",
      "options": [],
      "answer": "维护海洋权益保障国家安全资源开发，碳达峰中和推动绿色转型参与全球治理，体现总体国家安全观。",
      "explanation": "要点：安全发展双面。",
      "rootCauseHint": "只写环保。"
    }
  ],
  "probes": [
    {
      "id": "geo-pr01-1",
      "kpId": "geo-01",
      "knowledgePointId": "geo-01",
      "stem": "关于「地球的宇宙环境与圈层结构」，下列说法正确的是（　）",
      "options": [
        "地球内部圈层以莫霍界面和古登堡界面为界分为地壳、地幔、地核。",
        "太阳活动增强只会带来好处",
        "地壳厚度各地完全相同",
        "水圈是连续不规则圈层这一说法错误"
      ],
      "answerIndex": 0,
      "answer": "地球内部圈层以莫霍界面和古登堡界面为界分为地壳、地幔、地核。",
      "category": "concept",
      "lesson": "地球内部圈层以莫霍界面和古登堡界面为界分为地壳、地幔、地核。",
      "explanation": "地球内部圈层以莫霍界面和古登堡界面为界分为地壳、地幔、地核。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr01-2",
      "kpId": "geo-01",
      "knowledgePointId": "geo-01",
      "stem": "太阳辐射是地球大气运动、水循环的主要（　）来源。",
      "options": [
        "物质",
        "动力方向",
        "能量",
        "水分"
      ],
      "answerIndex": 2,
      "answer": "能量",
      "category": "concept",
      "lesson": "太阳辐射供能。",
      "explanation": "太阳辐射供能。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr02-1",
      "kpId": "geo-02",
      "knowledgePointId": "geo-02",
      "stem": "关于「大气的组成、垂直分层与受热过程」，下列说法正确的是（　）",
      "options": [
        "大气直接吸收大部分太阳短波辐射而增温",
        "近地面大气主要直接热源是地面长波辐射，太阳辐射是根本能量来源。",
        "平流层气温随高度升高而降低",
        "阴天昼夜温差大是因为大气逆辐射弱"
      ],
      "answerIndex": 1,
      "answer": "近地面大气主要直接热源是地面长波辐射，太阳辐射是根本能量来源。",
      "category": "concept",
      "lesson": "近地面大气主要直接热源是地面长波辐射，太阳辐射是根本能量来源。",
      "explanation": "近地面大气主要直接热源是地面长波辐射，太阳辐射是根本能量来源。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr02-2",
      "kpId": "geo-02",
      "knowledgePointId": "geo-02",
      "stem": "平流层中（　）层吸收紫外线，被称为地球生命保护伞。",
      "options": [
        "电离",
        "对流",
        "水汽",
        "臭氧"
      ],
      "answerIndex": 3,
      "answer": "臭氧",
      "category": "concept",
      "lesson": "臭氧吸收紫外线。",
      "explanation": "臭氧吸收紫外线。",
      "rootCauseHint": "层名记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr03-1",
      "kpId": "geo-03",
      "knowledgePointId": "geo-03",
      "stem": "关于「热力环流与大气的水平运动」，下列说法正确的是（　）",
      "options": [
        "地转偏向力是形成风的根本原因",
        "摩擦力使风速增大",
        "水平气压梯度力是形成风的直接原因，地转偏向力只改变方向不改变风速。",
        "海陆风白天从陆地吹向海洋"
      ],
      "answerIndex": 2,
      "answer": "水平气压梯度力是形成风的直接原因，地转偏向力只改变方向不改变风速。",
      "category": "concept",
      "lesson": "水平气压梯度力是形成风的直接原因，地转偏向力只改变方向不改变风速。",
      "explanation": "水平气压梯度力是形成风的直接原因，地转偏向力只改变方向不改变风速。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr03-2",
      "kpId": "geo-03",
      "knowledgePointId": "geo-03",
      "stem": "热力环流中，近地面空气由（　）压区流向低压区。",
      "options": [
        "高",
        "低",
        "等",
        "零"
      ],
      "answerIndex": 0,
      "answer": "高",
      "category": "concept",
      "lesson": "高压流向低压。",
      "explanation": "高压流向低压。",
      "rootCauseHint": "方向记反。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr04-1",
      "kpId": "geo-04",
      "knowledgePointId": "geo-04",
      "stem": "关于「水循环与陆地水体」，下列说法正确的是（　）",
      "options": [
        "陆地内循环水量最大",
        "水循环只发生在海洋与陆地之间",
        "地下水与河流水永不相互补给",
        "海陆间循环使陆地水不断更新，是水资源可持续利用的基础。"
      ],
      "answerIndex": 3,
      "answer": "海陆间循环使陆地水不断更新，是水资源可持续利用的基础。",
      "category": "concept",
      "lesson": "海陆间循环使陆地水不断更新，是水资源可持续利用的基础。",
      "explanation": "海陆间循环使陆地水不断更新，是水资源可持续利用的基础。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr04-2",
      "kpId": "geo-04",
      "knowledgePointId": "geo-04",
      "stem": "河流与地下水补给关系取决于（　）高低。",
      "options": [
        "温度",
        "水位",
        "盐度",
        "流速"
      ],
      "answerIndex": 1,
      "answer": "水位",
      "category": "concept",
      "lesson": "水位高补给低。",
      "explanation": "水位高补给低。",
      "rootCauseHint": "条件记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr05-1",
      "kpId": "geo-05",
      "knowledgePointId": "geo-05",
      "stem": "关于「海水的性质与运动、洋流」，下列说法正确的是（　）",
      "options": [
        "暖流对沿岸增温增湿，寒流降温减湿，寒暖流交汇形成渔场。",
        "寒流对沿岸增温增湿",
        "洋流只影响海水不影响气候",
        "秘鲁渔场由寒暖流交汇形成"
      ],
      "answerIndex": 0,
      "answer": "暖流对沿岸增温增湿，寒流降温减湿，寒暖流交汇形成渔场。",
      "category": "concept",
      "lesson": "暖流对沿岸增温增湿，寒流降温减湿，寒暖流交汇形成渔场。",
      "explanation": "暖流对沿岸增温增湿，寒流降温减湿，寒暖流交汇形成渔场。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr05-2",
      "kpId": "geo-05",
      "knowledgePointId": "geo-05",
      "stem": "寒暖流交汇处易形成（　），如北海道渔场。",
      "options": [
        "沙漠",
        "冰川",
        "渔场",
        "盐场"
      ],
      "answerIndex": 2,
      "answer": "渔场",
      "category": "concept",
      "lesson": "饵料丰富。",
      "explanation": "饵料丰富。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr06-1",
      "kpId": "geo-06",
      "knowledgePointId": "geo-06",
      "stem": "关于「常见地貌类型与外力作用」，下列说法正确的是（　）",
      "options": [
        "三角洲是河流侵蚀地貌",
        "河流上游以侵蚀为主形成峡谷，下游以堆积为主形成冲积平原三角洲。",
        "喀斯特地貌由风力侵蚀形成",
        "风蚀蘑菇在湿润地区最典型"
      ],
      "answerIndex": 1,
      "answer": "河流上游以侵蚀为主形成峡谷，下游以堆积为主形成冲积平原三角洲。",
      "category": "concept",
      "lesson": "河流上游以侵蚀为主形成峡谷，下游以堆积为主形成冲积平原三角洲。",
      "explanation": "河流上游以侵蚀为主形成峡谷，下游以堆积为主形成冲积平原三角洲。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr06-2",
      "kpId": "geo-06",
      "knowledgePointId": "geo-06",
      "stem": "河流出山口易形成（　）扇。",
      "options": [
        "三角洲",
        "峡谷",
        "瀑布",
        "冲积（洪积）"
      ],
      "answerIndex": 3,
      "answer": "冲积（洪积）",
      "category": "concept",
      "lesson": "流速减慢堆积。",
      "explanation": "流速减慢堆积。",
      "rootCauseHint": "地貌名称混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr07-1",
      "kpId": "geo-07",
      "knowledgePointId": "geo-07",
      "stem": "关于「植被与土壤」，下列说法正确的是（　）",
      "options": [
        "土壤只由岩石风化决定",
        "热带雨林土壤肥力最高且深厚有机质",
        "生物是土壤有机质来源，气候影响风化与淋溶，土壤形成是多因素共同作用。",
        "草原植被都生长在热带"
      ],
      "answerIndex": 2,
      "answer": "生物是土壤有机质来源，气候影响风化与淋溶，土壤形成是多因素共同作用。",
      "category": "concept",
      "lesson": "生物是土壤有机质来源，气候影响风化与淋溶，土壤形成是多因素共同作用。",
      "explanation": "生物是土壤有机质来源，气候影响风化与淋溶，土壤形成是多因素共同作用。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr07-2",
      "kpId": "geo-07",
      "knowledgePointId": "geo-07",
      "stem": "土壤剖面自上而下一般为腐殖质层、淋溶层、（　）层、母质层。",
      "options": [
        "淀积",
        "基岩",
        "冰冻",
        "盐碱"
      ],
      "answerIndex": 0,
      "answer": "淀积",
      "category": "concept",
      "lesson": "淀积层。",
      "explanation": "淀积层。",
      "rootCauseHint": "剖面顺序混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr08-1",
      "kpId": "geo-08",
      "knowledgePointId": "geo-08",
      "stem": "关于「自然灾害与防灾减灾」，下列说法正确的是（　）",
      "options": [
        "地震可以精确预报到具体时刻",
        "台风登陆后危害立即消失",
        "洪涝只与降水有关与地形无关",
        "滑坡泥石流多发生在地形陡峭、降水集中、植被破坏地区。"
      ],
      "answerIndex": 3,
      "answer": "滑坡泥石流多发生在地形陡峭、降水集中、植被破坏地区。",
      "category": "concept",
      "lesson": "滑坡泥石流多发生在地形陡峭、降水集中、植被破坏地区。",
      "explanation": "滑坡泥石流多发生在地形陡峭、降水集中、植被破坏地区。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr08-2",
      "kpId": "geo-08",
      "knowledgePointId": "geo-08",
      "stem": "寒潮是（　）空气大规模南下造成的天气过程。",
      "options": [
        "暖湿",
        "强冷",
        "热带",
        "海洋"
      ],
      "answerIndex": 1,
      "answer": "强冷",
      "category": "concept",
      "lesson": "冷空气入侵。",
      "explanation": "冷空气入侵。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr09-1",
      "kpId": "geo-09",
      "knowledgePointId": "geo-09",
      "stem": "关于「人口分布、迁移与人口容量」，下列说法正确的是（　）",
      "options": [
        "环境人口容量受资源、科技、消费水平制约，资源是首要因素。",
        "人口容量是固定不变数值",
        "人口迁移只受经济因素影响",
        "世界人口分布均匀"
      ],
      "answerIndex": 0,
      "answer": "环境人口容量受资源、科技、消费水平制约，资源是首要因素。",
      "category": "concept",
      "lesson": "环境人口容量受资源、科技、消费水平制约，资源是首要因素。",
      "explanation": "环境人口容量受资源、科技、消费水平制约，资源是首要因素。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr09-2",
      "kpId": "geo-09",
      "knowledgePointId": "geo-09",
      "stem": "划分我国人口密度的地理界线是（　）线。",
      "options": [
        "秦岭—淮河",
        "400毫米等降水量",
        "胡焕庸（黑河—腾冲）",
        "京广"
      ],
      "answerIndex": 2,
      "answer": "胡焕庸（黑河—腾冲）",
      "category": "concept",
      "lesson": "黑河腾冲线。",
      "explanation": "黑河腾冲线。",
      "rootCauseHint": "界线记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr10-1",
      "kpId": "geo-10",
      "knowledgePointId": "geo-10",
      "stem": "关于「乡村和城镇空间结构与城镇化」，下列说法正确的是（　）",
      "options": [
        "工业区多位于市中心地租最高处",
        "商业区多位于市中心交通便利地租高处，住宅区面积最大，工业区向外围迁移。",
        "城镇化就是人口全部进城",
        "住宅区面积最小"
      ],
      "answerIndex": 1,
      "answer": "商业区多位于市中心交通便利地租高处，住宅区面积最大，工业区向外围迁移。",
      "category": "concept",
      "lesson": "商业区多位于市中心交通便利地租高处，住宅区面积最大，工业区向外围迁移。",
      "explanation": "商业区多位于市中心交通便利地租高处，住宅区面积最大，工业区向外围迁移。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr10-2",
      "kpId": "geo-10",
      "knowledgePointId": "geo-10",
      "stem": "城市中面积最大的功能区通常是（　）区。",
      "options": [
        "商业",
        "工业",
        "行政",
        "住宅"
      ],
      "answerIndex": 3,
      "answer": "住宅",
      "category": "concept",
      "lesson": "住宅用地最广。",
      "explanation": "住宅用地最广。",
      "rootCauseHint": "功能区混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr11-1",
      "kpId": "geo-11",
      "knowledgePointId": "geo-11",
      "stem": "关于「产业区位因素」，下列说法正确的是（　）",
      "options": [
        "农业区位只受自然因素决定",
        "工业区位首要因素永远是原料",
        "农业区位受气候地形水源土壤与市场交通政策共同影响，社会经济因素变化快。",
        "服务业区位与人口市场无关"
      ],
      "answerIndex": 2,
      "answer": "农业区位受气候地形水源土壤与市场交通政策共同影响，社会经济因素变化快。",
      "category": "concept",
      "lesson": "农业区位受气候地形水源土壤与市场交通政策共同影响，社会经济因素变化快。",
      "explanation": "农业区位受气候地形水源土壤与市场交通政策共同影响，社会经济因素变化快。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr11-2",
      "kpId": "geo-11",
      "knowledgePointId": "geo-11",
      "stem": "工业区位因素中，（　）进步可改变原料燃料指向。",
      "options": [
        "交通运输（科技）",
        "气候",
        "地形",
        "水源"
      ],
      "answerIndex": 0,
      "answer": "交通运输（科技）",
      "category": "concept",
      "lesson": "运输改善。",
      "explanation": "运输改善。",
      "rootCauseHint": "因素记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr12-1",
      "kpId": "geo-12",
      "knowledgePointId": "geo-12",
      "stem": "关于「交通运输与区域发展」，下列说法正确的是（　）",
      "options": [
        "航空运输运量最大运费最低",
        "交通线选线只考虑自然因素",
        "山区商业网点密度高于平原",
        "交通运输布局影响聚落形成发展、商业网点密度与区域联系。"
      ],
      "answerIndex": 3,
      "answer": "交通运输布局影响聚落形成发展、商业网点密度与区域联系。",
      "category": "concept",
      "lesson": "交通运输布局影响聚落形成发展、商业网点密度与区域联系。",
      "explanation": "交通运输布局影响聚落形成发展、商业网点密度与区域联系。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr12-2",
      "kpId": "geo-12",
      "knowledgePointId": "geo-12",
      "stem": "商业网点密度平原（　）山区。",
      "options": [
        "低于",
        "高于（大于）",
        "等于",
        "无关"
      ],
      "answerIndex": 1,
      "answer": "高于（大于）",
      "category": "concept",
      "lesson": "人口交通密度。",
      "explanation": "人口交通密度。",
      "rootCauseHint": "比较记反。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr13-1",
      "kpId": "geo-13",
      "knowledgePointId": "geo-13",
      "stem": "关于「环境与发展、可持续发展」，下列说法正确的是（　）",
      "options": [
        "可持续发展坚持公平性、持续性、共同性原则，生态经济社会协调。",
        "可持续发展就是停止经济发展",
        "环境问题只发生在发达国家",
        "共同性原则指各国责任完全相同"
      ],
      "answerIndex": 0,
      "answer": "可持续发展坚持公平性、持续性、共同性原则，生态经济社会协调。",
      "category": "concept",
      "lesson": "可持续发展坚持公平性、持续性、共同性原则，生态经济社会协调。",
      "explanation": "可持续发展坚持公平性、持续性、共同性原则，生态经济社会协调。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr13-2",
      "kpId": "geo-13",
      "knowledgePointId": "geo-13",
      "stem": "可持续发展内涵包括生态、经济、（　）持续发展。",
      "options": [
        "军事",
        "政治",
        "社会",
        "文化单独"
      ],
      "answerIndex": 2,
      "answer": "社会",
      "category": "concept",
      "lesson": "三系统协调。",
      "explanation": "三系统协调。",
      "rootCauseHint": "内涵漏项。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr14-1",
      "kpId": "geo-14",
      "knowledgePointId": "geo-14",
      "stem": "关于「自然环境整体性与差异性」，下列说法正确的是（　）",
      "options": [
        "垂直分异与纬度分异规律完全相同",
        "从赤道到两极分异以热量为基础，从沿海到内陆以水分为基础。",
        "自然带只受纬度影响",
        "整体性指各要素互不影响"
      ],
      "answerIndex": 1,
      "answer": "从赤道到两极分异以热量为基础，从沿海到内陆以水分为基础。",
      "category": "concept",
      "lesson": "从赤道到两极分异以热量为基础，从沿海到内陆以水分为基础。",
      "explanation": "从赤道到两极分异以热量为基础，从沿海到内陆以水分为基础。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr14-2",
      "kpId": "geo-14",
      "knowledgePointId": "geo-14",
      "stem": "自然环境整体性表现之一是各要素相互（　）、相互制约。",
      "options": [
        "独立",
        "排斥",
        "无关",
        "联系（渗透）"
      ],
      "answerIndex": 3,
      "answer": "联系（渗透）",
      "category": "concept",
      "lesson": "牵一发而动全身。",
      "explanation": "牵一发而动全身。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr15-1",
      "kpId": "geo-15",
      "knowledgePointId": "geo-15",
      "stem": "关于「地表形态塑造：内力与外力」，下列说法正确的是（　）",
      "options": [
        "背斜一定成山向斜一定成谷",
        "断层处适合建水库大坝",
        "背斜顶部受张力易侵蚀成谷，向斜槽部受挤压不易侵蚀成山。",
        "板块张裂形成海沟"
      ],
      "answerIndex": 2,
      "answer": "背斜顶部受张力易侵蚀成谷，向斜槽部受挤压不易侵蚀成山。",
      "category": "concept",
      "lesson": "背斜顶部受张力易侵蚀成谷，向斜槽部受挤压不易侵蚀成山。",
      "explanation": "背斜顶部受张力易侵蚀成谷，向斜槽部受挤压不易侵蚀成山。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr15-2",
      "kpId": "geo-15",
      "knowledgePointId": "geo-15",
      "stem": "喜马拉雅山脉由亚欧板块与（　）板块碰撞形成。",
      "options": [
        "印度洋",
        "太平洋",
        "非洲",
        "美洲"
      ],
      "answerIndex": 0,
      "answer": "印度洋",
      "category": "concept",
      "lesson": "板块碰撞。",
      "explanation": "板块碰撞。",
      "rootCauseHint": "板块记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr16-1",
      "kpId": "geo-16",
      "knowledgePointId": "geo-16",
      "stem": "关于「气压带风带与气候类型」，下列说法正确的是（　）",
      "options": [
        "地中海气候夏季多雨冬季干燥",
        "热带雨林气候只受季风控制",
        "温带海洋性气候分布在大陆东岸",
        "地中海气候夏季受副热带高气压控制炎热干燥，冬季受西风控制温和多雨。"
      ],
      "answerIndex": 3,
      "answer": "地中海气候夏季受副热带高气压控制炎热干燥，冬季受西风控制温和多雨。",
      "category": "concept",
      "lesson": "地中海气候夏季受副热带高气压控制炎热干燥，冬季受西风控制温和多雨。",
      "explanation": "地中海气候夏季受副热带高气压控制炎热干燥，冬季受西风控制温和多雨。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr16-2",
      "kpId": "geo-16",
      "knowledgePointId": "geo-16",
      "stem": "气压带风带随（　）直射点移动而南北移动。",
      "options": [
        "月球",
        "太阳",
        "地球自转轴单独",
        "洋流"
      ],
      "answerIndex": 1,
      "answer": "太阳",
      "category": "concept",
      "lesson": "季节移动。",
      "explanation": "季节移动。",
      "rootCauseHint": "移动原因混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr17-1",
      "kpId": "geo-17",
      "knowledgePointId": "geo-17",
      "stem": "关于「天气系统：锋、气旋、反气旋」，下列说法正确的是（　）",
      "options": [
        "冷锋过境常出现大风降温雨雪，暖锋过境多连续性降水。",
        "冷锋过境后气温升高",
        "台风是反气旋系统",
        "梅雨是冷锋快速过境形成"
      ],
      "answerIndex": 0,
      "answer": "冷锋过境常出现大风降温雨雪，暖锋过境多连续性降水。",
      "category": "concept",
      "lesson": "冷锋过境常出现大风降温雨雪，暖锋过境多连续性降水。",
      "explanation": "冷锋过境常出现大风降温雨雪，暖锋过境多连续性降水。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr17-2",
      "kpId": "geo-17",
      "knowledgePointId": "geo-17",
      "stem": "秋高气爽多受（　）气旋（高压）控制。",
      "options": [
        "气",
        "低压",
        "反",
        "锋面"
      ],
      "answerIndex": 2,
      "answer": "反",
      "category": "concept",
      "lesson": "高压晴朗。",
      "explanation": "高压晴朗。",
      "rootCauseHint": "概念记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr18-1",
      "kpId": "geo-18",
      "knowledgePointId": "geo-18",
      "stem": "关于「河流补给与水文特征、流域开发」，下列说法正确的是（　）",
      "options": [
        "我国河流都以雨水补给为主且汛期在冬季",
        "河流补给有雨水、冰雪融水、湖泊地下水等，汛期与补给季节一致。",
        "含沙量只与流量有关与植被无关",
        "流域开发只建水库发电"
      ],
      "answerIndex": 1,
      "answer": "河流补给有雨水、冰雪融水、湖泊地下水等，汛期与补给季节一致。",
      "category": "concept",
      "lesson": "河流补给有雨水、冰雪融水、湖泊地下水等，汛期与补给季节一致。",
      "explanation": "河流补给有雨水、冰雪融水、湖泊地下水等，汛期与补给季节一致。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr18-2",
      "kpId": "geo-18",
      "knowledgePointId": "geo-18",
      "stem": "河流水文特征包括流量、汛期、含沙量、（　）期等。",
      "options": [
        "枯水单独",
        "洪水单独",
        "凌汛单独",
        "结冰"
      ],
      "answerIndex": 3,
      "answer": "结冰",
      "category": "concept",
      "lesson": "水文要素。",
      "explanation": "水文要素。",
      "rootCauseHint": "要素漏项。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr19-1",
      "kpId": "geo-19",
      "knowledgePointId": "geo-19",
      "stem": "关于「海气相互作用与厄尔尼诺」，下列说法正确的是（　）",
      "options": [
        "厄尔尼诺是海水异常降温",
        "海气相互作用只交换热量不交换水分",
        "厄尔尼诺是赤道中东太平洋海水异常增温现象，影响全球气候。",
        "拉尼娜与厄尔尼诺影响完全相同"
      ],
      "answerIndex": 2,
      "answer": "厄尔尼诺是赤道中东太平洋海水异常增温现象，影响全球气候。",
      "category": "concept",
      "lesson": "厄尔尼诺是赤道中东太平洋海水异常增温现象，影响全球气候。",
      "explanation": "厄尔尼诺是赤道中东太平洋海水异常增温现象，影响全球气候。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr19-2",
      "kpId": "geo-19",
      "knowledgePointId": "geo-19",
      "stem": "拉尼娜是赤道中东太平洋海水异常（　）现象。",
      "options": [
        "变冷（降温）",
        "增温",
        "结冰",
        "盐度升高"
      ],
      "answerIndex": 0,
      "answer": "变冷（降温）",
      "category": "concept",
      "lesson": "与厄尔尼诺相反。",
      "explanation": "与厄尔尼诺相反。",
      "rootCauseHint": "概念记反。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr20-1",
      "kpId": "geo-20",
      "knowledgePointId": "geo-20",
      "stem": "关于「区域发展、产业转移与资源调配」，下列说法正确的是（　）",
      "options": [
        "产业转移对转入地只有好处",
        "南水北调东线水质最好自流",
        "资源调配只解决资源问题无生态影响",
        "产业转移由劳动力、市场、政策、环境等因素驱动，对转出转入地双面影响。"
      ],
      "answerIndex": 3,
      "answer": "产业转移由劳动力、市场、政策、环境等因素驱动，对转出转入地双面影响。",
      "category": "concept",
      "lesson": "产业转移由劳动力、市场、政策、环境等因素驱动，对转出转入地双面影响。",
      "explanation": "产业转移由劳动力、市场、政策、环境等因素驱动，对转出转入地双面影响。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr20-2",
      "kpId": "geo-20",
      "knowledgePointId": "geo-20",
      "stem": "资源跨区域调配根本原因是资源分布与（　）不匹配。",
      "options": [
        "生产单独",
        "消费（需求）",
        "交通",
        "人口性别"
      ],
      "answerIndex": 1,
      "answer": "消费（需求）",
      "category": "concept",
      "lesson": "供需空间错位。",
      "explanation": "供需空间错位。",
      "rootCauseHint": "原因记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr21-1",
      "kpId": "geo-21",
      "knowledgePointId": "geo-21",
      "stem": "关于「城市群与区域协调发展」，下列说法正确的是（　）",
      "options": [
        "城市群以中心城市为核心辐射带动周边，促进区域协调发展。",
        "城市群就是城市无序扩张连成一片",
        "京津冀协同发展是疏解北京全部功能",
        "区域协调就是各地发展完全相同"
      ],
      "answerIndex": 0,
      "answer": "城市群以中心城市为核心辐射带动周边，促进区域协调发展。",
      "category": "concept",
      "lesson": "城市群以中心城市为核心辐射带动周边，促进区域协调发展。",
      "explanation": "城市群以中心城市为核心辐射带动周边，促进区域协调发展。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr21-2",
      "kpId": "geo-21",
      "knowledgePointId": "geo-21",
      "stem": "粤港澳大湾区建设重点是打造国际科技（　）中心。",
      "options": [
        "制造单独",
        "旅游",
        "创新",
        "金融单独"
      ],
      "answerIndex": 2,
      "answer": "创新",
      "category": "concept",
      "lesson": "科技创新中心。",
      "explanation": "科技创新中心。",
      "rootCauseHint": "定位记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr22-1",
      "kpId": "geo-22",
      "knowledgePointId": "geo-22",
      "stem": "关于「生态脆弱区治理与流域生态保护」，下列说法正确的是（　）",
      "options": [
        "荒漠化只由自然原因造成",
        "荒漠化治理要恢复植被、合理用水、调整产业，生态优先。",
        "湿地是无用土地应全部开垦",
        "水土流失治理只修梯田即可"
      ],
      "answerIndex": 1,
      "answer": "荒漠化治理要恢复植被、合理用水、调整产业，生态优先。",
      "category": "concept",
      "lesson": "荒漠化治理要恢复植被、合理用水、调整产业，生态优先。",
      "explanation": "荒漠化治理要恢复植被、合理用水、调整产业，生态优先。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr22-2",
      "kpId": "geo-22",
      "knowledgePointId": "geo-22",
      "stem": "三江源保护重点是保护（　）、涵养水源。",
      "options": [
        "工业",
        "城市",
        "矿产开发",
        "生态环境（湿地草原）"
      ],
      "answerIndex": 3,
      "answer": "生态环境（湿地草原）",
      "category": "concept",
      "lesson": "中华水塔。",
      "explanation": "中华水塔。",
      "rootCauseHint": "定位记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr23-1",
      "kpId": "geo-23",
      "knowledgePointId": "geo-23",
      "stem": "关于「资源安全：能源、粮食与耕地」，下列说法正确的是（　）",
      "options": [
        "粮食安全只靠进口即可",
        "耕地红线可以随意突破",
        "粮食安全要保耕地、提单产、藏粮于地藏粮于技，确保谷物基本自给口粮绝对安全。",
        "能源安全就是多开采煤炭"
      ],
      "answerIndex": 2,
      "answer": "粮食安全要保耕地、提单产、藏粮于地藏粮于技，确保谷物基本自给口粮绝对安全。",
      "category": "concept",
      "lesson": "粮食安全要保耕地、提单产、藏粮于地藏粮于技，确保谷物基本自给口粮绝对安全。",
      "explanation": "粮食安全要保耕地、提单产、藏粮于地藏粮于技，确保谷物基本自给口粮绝对安全。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr23-2",
      "kpId": "geo-23",
      "knowledgePointId": "geo-23",
      "stem": "我国粮食安全战略是谷物基本自给、（　）绝对安全。",
      "options": [
        "口粮",
        "饲料",
        "油料",
        "水果"
      ],
      "answerIndex": 0,
      "answer": "口粮",
      "category": "concept",
      "lesson": "口粮绝对安全。",
      "explanation": "口粮绝对安全。",
      "rootCauseHint": "表述记混。",
      "drillOnWrong": false
    },
    {
      "id": "geo-pr24-1",
      "kpId": "geo-24",
      "knowledgePointId": "geo-24",
      "stem": "关于「海洋权益、全球气候变化与国家安全」，下列说法正确的是（　）",
      "options": [
        "专属经济区是领土组成部分享有完全主权",
        "碳中和就是完全不排放二氧化碳",
        "全球气候变化只靠一国解决",
        "领海宽度12海里，专属经济区200海里，沿海国享有主权权利与管辖权。"
      ],
      "answerIndex": 3,
      "answer": "领海宽度12海里，专属经济区200海里，沿海国享有主权权利与管辖权。",
      "category": "concept",
      "lesson": "领海宽度12海里，专属经济区200海里，沿海国享有主权权利与管辖权。",
      "explanation": "领海宽度12海里，专属经济区200海里，沿海国享有主权权利与管辖权。",
      "rootCauseHint": "错选多为把相近概念、主体或条件混为一谈，先回到定义划清边界。",
      "drillOnWrong": true
    },
    {
      "id": "geo-pr24-2",
      "kpId": "geo-24",
      "knowledgePointId": "geo-24",
      "stem": "我国碳达峰目标年份是（　）年前。",
      "options": [
        "2025",
        "2030",
        "2040",
        "2060"
      ],
      "answerIndex": 1,
      "answer": "2030",
      "category": "concept",
      "lesson": "2030达峰2060中和。",
      "explanation": "2030达峰2060中和。",
      "rootCauseHint": "年份记反。",
      "drillOnWrong": false
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-geo-01",
      "title": "大气受热过程",
      "kpId": "geo-02",
      "knowledgePointId": "geo-02",
      "definition": "太阳暖大地大地暖大气大气还大地。",
      "why": "地面辐射直接热源逆辐射保温。",
      "example": "多云夜温暖。",
      "misconception": "大气直接吸收太阳辐射增温。",
      "secs": [
        [
          "定义",
          "太阳暖大地大地暖大气大气还大地。"
        ],
        [
          "为什么",
          "地面辐射直接热源逆辐射保温。"
        ],
        [
          "例子",
          "多云夜温暖。"
        ],
        [
          "常见误解",
          "大气直接吸收太阳辐射增温。"
        ]
      ]
    },
    {
      "id": "dd-geo-02",
      "title": "热力环流",
      "kpId": "geo-03",
      "knowledgePointId": "geo-03",
      "definition": "冷热不均气压差风向。",
      "why": "高压流向低压。",
      "example": "海陆风城市风。",
      "misconception": "白天陆风夜晚海风记反。",
      "secs": [
        [
          "定义",
          "冷热不均气压差风向。"
        ],
        [
          "为什么",
          "高压流向低压。"
        ],
        [
          "例子",
          "海陆风城市风。"
        ],
        [
          "常见误解",
          "白天陆风夜晚海风记反。"
        ]
      ]
    },
    {
      "id": "dd-geo-03",
      "title": "洋流影响",
      "kpId": "geo-05",
      "knowledgePointId": "geo-05",
      "definition": "暖流增温增湿寒流降温减湿。",
      "why": "热量水分输送。",
      "example": "西欧气候秘鲁渔场。",
      "misconception": "秘鲁渔场寒暖交汇。",
      "secs": [
        [
          "定义",
          "暖流增温增湿寒流降温减湿。"
        ],
        [
          "为什么",
          "热量水分输送。"
        ],
        [
          "例子",
          "西欧气候秘鲁渔场。"
        ],
        [
          "常见误解",
          "秘鲁渔场寒暖交汇。"
        ]
      ]
    },
    {
      "id": "dd-geo-04",
      "title": "地租与功能区",
      "kpId": "geo-10",
      "knowledgePointId": "geo-10",
      "definition": "市中心地租高商业付租强。",
      "why": "通达度决定地租。",
      "example": "商业中心工业郊区。",
      "misconception": "工业居市中心。",
      "secs": [
        [
          "定义",
          "市中心地租高商业付租强。"
        ],
        [
          "为什么",
          "通达度决定地租。"
        ],
        [
          "例子",
          "商业中心工业郊区。"
        ],
        [
          "常见误解",
          "工业居市中心。"
        ]
      ]
    },
    {
      "id": "dd-geo-05",
      "title": "产业主导区位",
      "kpId": "geo-11",
      "knowledgePointId": "geo-11",
      "definition": "不同产业主导因素不同。",
      "why": "市场技术原料劳动力。",
      "example": "蔬菜近市场芯片近人才。",
      "misconception": "因素罗列无主导。",
      "secs": [
        [
          "定义",
          "不同产业主导因素不同。"
        ],
        [
          "为什么",
          "市场技术原料劳动力。"
        ],
        [
          "例子",
          "蔬菜近市场芯片近人才。"
        ],
        [
          "常见误解",
          "因素罗列无主导。"
        ]
      ]
    },
    {
      "id": "dd-geo-06",
      "title": "地域分异",
      "kpId": "geo-14",
      "knowledgePointId": "geo-14",
      "definition": "纬度热量经度水分垂直海拔。",
      "why": "水热组合差异。",
      "example": "海南东北东西荒漠。",
      "misconception": "规律张冠李戴。",
      "secs": [
        [
          "定义",
          "纬度热量经度水分垂直海拔。"
        ],
        [
          "为什么",
          "水热组合差异。"
        ],
        [
          "例子",
          "海南东北东西荒漠。"
        ],
        [
          "常见误解",
          "规律张冠李戴。"
        ]
      ]
    },
    {
      "id": "dd-geo-07",
      "title": "背斜向斜",
      "kpId": "geo-15",
      "knowledgePointId": "geo-15",
      "definition": "背斜储油向斜储水地形倒置。",
      "why": "张力挤压侵蚀差异。",
      "example": "背斜成谷。",
      "misconception": "背斜一定成山。",
      "secs": [
        [
          "定义",
          "背斜储油向斜储水地形倒置。"
        ],
        [
          "为什么",
          "张力挤压侵蚀差异。"
        ],
        [
          "例子",
          "背斜成谷。"
        ],
        [
          "常见误解",
          "背斜一定成山。"
        ]
      ]
    },
    {
      "id": "dd-geo-08",
      "title": "气候成因",
      "kpId": "geo-16",
      "knowledgePointId": "geo-16",
      "definition": "环流海陆洋流地形共同决定。",
      "why": "气压带风带季风。",
      "example": "罗马伦敦上海。",
      "misconception": "只背气候名。",
      "secs": [
        [
          "定义",
          "环流海陆洋流地形共同决定。"
        ],
        [
          "为什么",
          "气压带风带季风。"
        ],
        [
          "例子",
          "罗马伦敦上海。"
        ],
        [
          "常见误解",
          "只背气候名。"
        ]
      ]
    },
    {
      "id": "dd-geo-09",
      "title": "锋面天气",
      "kpId": "geo-17",
      "knowledgePointId": "geo-17",
      "definition": "冷锋降温暖锋连续雨准静止梅雨。",
      "why": "锋面移动速度。",
      "example": "沙尘暴梅雨。",
      "misconception": "台风是反气旋。",
      "secs": [
        [
          "定义",
          "冷锋降温暖锋连续雨准静止梅雨。"
        ],
        [
          "为什么",
          "锋面移动速度。"
        ],
        [
          "例子",
          "沙尘暴梅雨。"
        ],
        [
          "常见误解",
          "台风是反气旋。"
        ]
      ]
    },
    {
      "id": "dd-geo-10",
      "title": "河流补给水文",
      "kpId": "geo-18",
      "knowledgePointId": "geo-18",
      "definition": "补给决定汛期流量。",
      "why": "雨水冰雪融水差异。",
      "example": "长江塔里木河。",
      "misconception": "汛期季节记反。",
      "secs": [
        [
          "定义",
          "补给决定汛期流量。"
        ],
        [
          "为什么",
          "雨水冰雪融水差异。"
        ],
        [
          "例子",
          "长江塔里木河。"
        ],
        [
          "常见误解",
          "汛期季节记反。"
        ]
      ]
    },
    {
      "id": "dd-geo-11",
      "title": "产业转移双面影响",
      "kpId": "geo-20",
      "knowledgePointId": "geo-20",
      "definition": "转出转入各有利弊。",
      "why": "成本市场政策驱动。",
      "example": "东部向中西部转移。",
      "misconception": "只有好处。",
      "secs": [
        [
          "定义",
          "转出转入各有利弊。"
        ],
        [
          "为什么",
          "成本市场政策驱动。"
        ],
        [
          "例子",
          "东部向中西部转移。"
        ],
        [
          "常见误解",
          "只有好处。"
        ]
      ]
    },
    {
      "id": "dd-geo-12",
      "title": "资源安全",
      "kpId": "geo-23",
      "knowledgePointId": "geo-23",
      "definition": "耕地粮食能源多元保障。",
      "why": "藏粮于地技。",
      "example": "18亿亩红线。",
      "misconception": "靠进口保安全。",
      "secs": [
        [
          "定义",
          "耕地粮食能源多元保障。"
        ],
        [
          "为什么",
          "藏粮于地技。"
        ],
        [
          "例子",
          "18亿亩红线。"
        ],
        [
          "常见误解",
          "靠进口保安全。"
        ]
      ]
    }
  ]
};
