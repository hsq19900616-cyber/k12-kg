// 初中地理题库:人教版目录对齐,内容自研,不复制教材原文。重地图气候区域判读。
// choice 的 answer 为正确选项文本,answerIndex 为其下标。
export const JUNIOR_GEOGRAPHY = {
  "subject": "地理",
  "stage": "初中",
  "edition": "人教版目录对齐(自研内容,不复制教材原文)",
  "knowledgePoints": [
    {
      "id": "jg01",
      "name": "地球形状大小与经纬网",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "地球和地图",
      "prerequisites": [],
      "prereqs": [],
      "summary": "地球是两极稍扁赤道略鼓的不规则球体,平均半径6371千米,赤道周长约4万千米,表面积5.1亿平方千米;经线指示南北、纬线指示东西,东西半球以20°W和160°E划分。",
      "formula": "平均半径6371km;赤道周长约4万km",
      "examFreq": 5
    },
    {
      "id": "jg02",
      "name": "地图三要素与等高线地形图",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "地球和地图",
      "prerequisites": [
        "jg01"
      ],
      "prereqs": [
        "jg01"
      ],
      "summary": "地图三要素:比例尺、方向、图例;比例尺=图上距离/实地距离,大比例尺范围小内容详;等高线密陡疏缓,山谷凸向高处、山脊凸向低处。",
      "formula": "比例尺=图上距离÷实地距离",
      "examFreq": 5
    },
    {
      "id": "jg03",
      "name": "海陆分布与板块运动",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "陆地和海洋",
      "prerequisites": [
        "jg01"
      ],
      "prereqs": [
        "jg01"
      ],
      "summary": "地球表面海洋71%陆地29%;七大洲面积亚非北南美南极欧大洋,四大洋太平洋最大;六大板块,板块交界地壳活跃多火山地震,喜马拉雅由亚欧与印度洋板块碰撞形成。",
      "formula": "海洋71%,陆地29%",
      "examFreq": 5
    },
    {
      "id": "jg04",
      "name": "天气与气候及气温降水",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "天气与气候",
      "prerequisites": [
        "jg01"
      ],
      "prereqs": [
        "jg01"
      ],
      "summary": "天气短时间多变,气候多年平均稳定;气温受纬度海陆地形影响,海拔每升100米降约0.6℃;降水分布:赤道多两极少、沿海多内陆少、迎风坡多。",
      "formula": "海拔每升高100m,气温约下降0.6℃",
      "examFreq": 5
    },
    {
      "id": "jg05",
      "name": "世界气候类型与影响因素",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "天气与气候",
      "prerequisites": [
        "jg04"
      ],
      "prereqs": [
        "jg04"
      ],
      "summary": "主要气候:热带雨林全年高温多雨,热带沙漠炎热干燥,地中海夏季炎热干燥冬季温和多雨,温带季风夏季高温多雨冬季寒冷干燥,温带海洋全年温和湿润;因素:纬度海陆地形洋流。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jg06",
      "name": "人口人种语言与宗教",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "居民与聚落",
      "prerequisites": [
        "jg05"
      ],
      "prereqs": [
        "jg05"
      ],
      "summary": "人口分布:中低纬沿海平原稠密,高纬高山沙漠稀疏;人口增长非洲快欧洲慢;三大人种黄白黑;汉语使用人数最多英语分布最广;三大宗教基督教伊斯兰教佛教。",
      "formula": "人口密度=人口数÷面积",
      "examFreq": 3
    },
    {
      "id": "jg07",
      "name": "聚落与发展中国家发达国家",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "发展与合作",
      "prerequisites": [
        "jg06"
      ],
      "prereqs": [
        "jg06"
      ],
      "summary": "聚落分乡村与城市,多分布于平原河流沿岸;发达国家多在北半球,发展中国家多在南半球,南北对话与南南合作;国际合作组织联合国等。",
      "formula": "",
      "examFreq": 3
    },
    {
      "id": "jg08",
      "name": "亚洲位置与自然环境",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "我们生活的大洲——亚洲",
      "prerequisites": [
        "jg03",
        "jg05"
      ],
      "prereqs": [
        "jg03",
        "jg05"
      ],
      "summary": "亚洲面积最大、跨纬度最广、东西距离最长;地势中部高四周低,河流呈放射状;气候复杂多样季风显著大陆性强;人口最多。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg09",
      "name": "日本与东南亚",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "我们邻近的地区和国家",
      "prerequisites": [
        "jg08"
      ],
      "prereqs": [
        "jg08"
      ],
      "summary": "日本岛国多山多火山地震,资源贫乏加工贸易型经济,工业集中太平洋沿岸濑户内海;东南亚十字路口马六甲海峡,热带经济作物,旅游业发达。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg10",
      "name": "印度俄罗斯与中东",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "我们邻近的地区和国家",
      "prerequisites": [
        "jg08"
      ],
      "prereqs": [
        "jg08"
      ],
      "summary": "印度人口大国、软件外包、季风农业水旱灾害;俄罗斯面积最大、资源丰富重工业发达、交通铁路为主;中东石油丰富波斯湾,水资源匮乏,战略位置三洲五海。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg11",
      "name": "欧洲西部非洲与澳大利亚",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "东半球其他的地区和国家",
      "prerequisites": [
        "jg05"
      ],
      "prereqs": [
        "jg05"
      ],
      "summary": "欧洲西部温带海洋性气候畜牧业发达旅游业兴盛;撒哈拉以南非洲黑种人故乡热带草原资源丰富人口粮食环境问题;澳大利亚骑在羊背上坐在矿车上,特有生物多。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg12",
      "name": "美国巴西与极地地区",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "西半球的国家与极地地区",
      "prerequisites": [
        "jg05"
      ],
      "prereqs": [
        "jg05"
      ],
      "summary": "美国本土温带大陆气候,农业专业化,高新技术硅谷;巴西热带面积大,亚马孙雨林地球之肺,咖啡甘蔗,人口东南沿海;南极冰雪高原淡水宝库,北极海洋。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg13",
      "name": "中国疆域人口与民族",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "从世界看中国",
      "prerequisites": [
        "jg01"
      ],
      "prereqs": [
        "jg01"
      ],
      "summary": "中国陆地面积约960万平方千米,34个省级行政区,人口众多;56个民族,汉族最多壮族人口最多少数民族,分布大杂居小聚居交错杂居;邻国众多海陆兼备。",
      "formula": "陆地面积约960万km²",
      "examFreq": 5
    },
    {
      "id": "jg14",
      "name": "中国地形地势",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国的自然环境",
      "prerequisites": [
        "jg02"
      ],
      "prereqs": [
        "jg02"
      ],
      "summary": "地形复杂多样山区面积广大,地势西高东低三级阶梯;四大高原盆地三大平原;阶梯交界落差大水能丰富;山区发展林业牧业旅游但交通不便。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jg15",
      "name": "中国气候",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国的自然环境",
      "prerequisites": [
        "jg05",
        "jg14"
      ],
      "prereqs": [
        "jg05",
        "jg14"
      ],
      "summary": "气候复杂多样季风显著大陆性强;秦岭淮河是1月0℃等温线与800毫米等降水量线;温度带干湿区划分;夏季普遍高温冬季南北温差大。",
      "formula": "秦岭—淮河:1月0℃,800mm降水",
      "examFreq": 5
    },
    {
      "id": "jg16",
      "name": "河流湖泊与长江黄河",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国的自然环境",
      "prerequisites": [
        "jg14",
        "jg15"
      ],
      "prereqs": [
        "jg14",
        "jg15"
      ],
      "summary": "长江6300千米最长水量最大,黄河5464千米含沙量大;外流河内流河分界;长江黄金水道水能宝库,黄河治理关键治沙;珠江汛期长。",
      "formula": "长江6300km,黄河5464km",
      "examFreq": 5
    },
    {
      "id": "jg17",
      "name": "自然灾害与防灾减灾",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国的自然环境",
      "prerequisites": [
        "jg15"
      ],
      "prereqs": [
        "jg15"
      ],
      "summary": "气象灾害干旱洪涝台风寒潮,地质灾害地震滑坡泥石流;分布规律与防灾:监测预警工程防御公众自救;西南多地震滑坡,东南沿海台风。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg18",
      "name": "土地水资源与跨区域调配",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国的自然资源",
      "prerequisites": [
        "jg16"
      ],
      "prereqs": [
        "jg16"
      ],
      "summary": "自然资源总量丰富人均不足;土地类型齐全耕地少后备不足;水资源时空不均南丰北缺夏秋多;南水北调西气东输跨区域调配,节约保护资源。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jg19",
      "name": "农业工业与交通运输",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国的经济发展",
      "prerequisites": [
        "jg18"
      ],
      "prereqs": [
        "jg18"
      ],
      "summary": "农业:东部种植业西部畜牧业,南稻北麦,因地制宜;工业沿海沿江沿铁路,四大工业基地;交通铁路网骨干,青藏铁路;高新技术产业发展。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jg20",
      "name": "北方地区与南方地区",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "中国的地理差异",
      "prerequisites": [
        "jg15",
        "jg19"
      ],
      "prereqs": [
        "jg15",
        "jg19"
      ],
      "summary": "北方温带季风旱地小麦玉米煤铁石油华北春旱东北冷湿;南方亚热带热带季风水田水稻油菜有色金属水能丘陵广布;秦岭淮河为界。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jg21",
      "name": "西北地区与青藏地区",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "中国的地理差异",
      "prerequisites": [
        "jg20"
      ],
      "prereqs": [
        "jg20"
      ],
      "summary": "西北干旱草原荒漠灌溉农业河套宁夏塞上江南绿洲新疆畜牧业;青藏高寒河谷农业牦牛藏绵羊太阳能地热三江源生态屏障。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jg22",
      "name": "认识区域:京津港澳台与典型区域",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "认识区域",
      "prerequisites": [
        "jg20"
      ],
      "prereqs": [
        "jg20"
      ],
      "summary": "北京政治文化国际交往中心;香港国际金融贸易航运中心澳门旅游博彩;台湾宝岛出口导向型经济;黄土高原水土流失治理;长江三角洲江海交汇;新疆三山夹两盆。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg23",
      "name": "区域联系与可持续发展",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "建设永续发展的美丽中国",
      "prerequisites": [
        "jg18",
        "jg22"
      ],
      "prereqs": [
        "jg18",
        "jg22"
      ],
      "summary": "区域联系:南水北调西气东输西电东送;可持续发展节约保护生态文明;区域协调发展乡村振兴;绿水青山就是金山银山。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jg24",
      "name": "地理实践与综合判读",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "地理工具与实践",
      "prerequisites": [
        "jg02",
        "jg05"
      ],
      "prereqs": [
        "jg02",
        "jg05"
      ],
      "summary": "综合运用地图气候资料区域分析:读图步骤看图名图例比例尺方向;气候判读以温定带以水定型;区域分析位置自然人文因果链。",
      "formula": "读图:图名→图例→比例尺→方向→信息",
      "examFreq": 4
    }
  ],
  "questions": [
    {
      "id": "jg-q001",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "type": "choice",
      "difficulty": 1,
      "stem": "地球平均半径约为（　）",
      "explanation": "平均半径6371千米,赤道周长约4万千米,表面积5.1亿平方千米。",
      "rootCauseHint": "混淆半径周长表面积数值。",
      "options": [
        "6371千米",
        "40000千米",
        "5.1亿千米",
        "8848千米"
      ],
      "answer": "6371千米",
      "answerIndex": 0
    },
    {
      "id": "jg-q002",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "type": "choice",
      "difficulty": 2,
      "stem": "划分东西半球的经线圈是（　）",
      "explanation": "东西半球以20°W—160°E经线圈划分,避免把欧洲非洲分开。",
      "rootCauseHint": "误以为0°经线划分东西半球。",
      "options": [
        "0°和180°经线",
        "赤道",
        "回归线",
        "20°W和160°E"
      ],
      "answer": "20°W和160°E",
      "answerIndex": 3
    },
    {
      "id": "jg-q003",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "type": "choice",
      "difficulty": 2,
      "stem": "关于经纬线叙述正确的是（　）",
      "explanation": "经线半圆等长指南北,纬线圆不等长指东西。",
      "rootCauseHint": "经纬线特征互换。",
      "options": [
        "纬线长度都相等",
        "经线长度不等",
        "经线指示南北方向,纬线指示东西方向",
        "经线是圆,纬线是半圆"
      ],
      "answer": "经线指示南北方向,纬线指示东西方向",
      "answerIndex": 2
    },
    {
      "id": "jg-q004",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "type": "fill",
      "difficulty": 2,
      "stem": "南北半球的分界线是____,即0°纬线。",
      "explanation": "赤道以北北半球,以南南半球。",
      "rootCauseHint": "半球分界混淆。",
      "options": [],
      "answer": "赤道"
    },
    {
      "id": "jg-q005",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "type": "solve",
      "difficulty": 3,
      "stem": "某地经纬度为(40°N,116°E)。判断其所在半球与纬度带(低中高纬)。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "判读题先纬后经,注意东西半球界线不是0°经线。",
      "options": [],
      "answer": "40°N在赤道以北属北半球,116°E位于20°W—160°E之间属东半球;40°在30°—60°之间属中纬度。"
    },
    {
      "id": "jg-q006",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "type": "choice",
      "difficulty": 1,
      "stem": "地图上量得两地距离5厘米,比例尺1:100000,实地距离是（　）",
      "explanation": "实地距离=5×100000厘米=500000厘米=5千米。",
      "rootCauseHint": "单位换算错误。",
      "options": [
        "50千米",
        "0.5千米",
        "500千米",
        "5千米"
      ],
      "answer": "5千米",
      "answerIndex": 3
    },
    {
      "id": "jg-q007",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "type": "choice",
      "difficulty": 2,
      "stem": "等高线密集表示（　）",
      "explanation": "等高线越密坡度越陡,越疏越缓。",
      "rootCauseHint": "疏密与坡度关系反了。",
      "options": [
        "平原",
        "山谷",
        "坡度陡",
        "坡度缓"
      ],
      "answer": "坡度陡",
      "answerIndex": 2
    },
    {
      "id": "jg-q008",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "type": "choice",
      "difficulty": 2,
      "stem": "山谷等高线的弯曲特点是（　）",
      "explanation": "山谷凸向高处,山脊凸向低处,陡崖等高线重合。",
      "rootCauseHint": "山谷山脊判读混淆。",
      "options": [
        "重合",
        "凸向高处",
        "凸向低处",
        "闭合圆圈"
      ],
      "answer": "凸向高处",
      "answerIndex": 1
    },
    {
      "id": "jg-q009",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "type": "fill",
      "difficulty": 1,
      "stem": "地图三要素是比例尺、方向和____。",
      "explanation": "图例注记说明地图符号含义。",
      "rootCauseHint": "概念记忆。",
      "options": [],
      "answer": "图例(注记)"
    },
    {
      "id": "jg-q010",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "type": "solve",
      "difficulty": 3,
      "stem": "等高线地形图上甲地海拔800米,乙地300米,两地图上距离2厘米比例尺1:50000。求相对高度与实地距离。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "计算题分清海拔相对高度与比例尺换算。",
      "options": [],
      "answer": "相对高度=800-300=500米;实地距离=2×50000厘米=100000厘米=1千米。"
    },
    {
      "id": "jg-q011",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "type": "choice",
      "difficulty": 1,
      "stem": "面积最大的大洲和大洋分别是（　）",
      "explanation": "亚洲面积最大,太平洋面积最大。",
      "rootCauseHint": "大洲大洋排序混淆。",
      "options": [
        "北美洲和印度洋",
        "欧洲和北冰洋",
        "亚洲和太平洋",
        "非洲和大西洋"
      ],
      "answer": "亚洲和太平洋",
      "answerIndex": 2
    },
    {
      "id": "jg-q012",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "type": "choice",
      "difficulty": 2,
      "stem": "喜马拉雅山脉形成的原因是（　）",
      "explanation": "印度洋板块与亚欧板块碰撞抬升形成喜马拉雅。",
      "rootCauseHint": "碰撞与张裂混淆。",
      "options": [
        "河流冲积",
        "亚欧板块与印度洋板块碰撞挤压",
        "板块张裂",
        "火山喷发堆积"
      ],
      "answer": "亚欧板块与印度洋板块碰撞挤压",
      "answerIndex": 1
    },
    {
      "id": "jg-q013",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "type": "choice",
      "difficulty": 2,
      "stem": "日本多火山地震是因为位于（　）",
      "explanation": "板块交界地壳活跃,日本位于环太平洋火山地震带。",
      "rootCauseHint": "板块位置判断。",
      "options": [
        "亚欧板块与太平洋板块交界处",
        "板块内部",
        "大西洋中脊",
        "非洲板块内部"
      ],
      "answer": "亚欧板块与太平洋板块交界处",
      "answerIndex": 0
    },
    {
      "id": "jg-q014",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "type": "fill",
      "difficulty": 1,
      "stem": "地球表面____面积约占71%,陆地约占29%。",
      "explanation": "三分陆地七分海洋。",
      "rootCauseHint": "数值记忆。",
      "options": [],
      "answer": "海洋"
    },
    {
      "id": "jg-q015",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "type": "solve",
      "difficulty": 3,
      "stem": "红海面积不断扩大,地中海面积不断缩小。用板块构造学说解释。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题对应张裂与碰撞。",
      "options": [],
      "answer": "红海位于非洲板块与印度洋板块张裂处,海底扩张面积变大;地中海位于非洲板块与亚欧板块碰撞挤压处,面积缩小。"
    },
    {
      "id": "jg-q016",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "type": "choice",
      "difficulty": 1,
      "stem": "天气与气候的区别是（　）",
      "explanation": "天气是短时大气状况,气候是多年平均特征。",
      "rootCauseHint": "概念混淆。",
      "options": [
        "气候变化快天气稳定",
        "天气短时多变,气候多年平均稳定",
        "天气指温度气候指降水",
        "二者相同"
      ],
      "answer": "天气短时多变,气候多年平均稳定",
      "answerIndex": 1
    },
    {
      "id": "jg-q017",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "type": "choice",
      "difficulty": 2,
      "stem": "某山脚气温20℃,山顶海拔比山脚高1000米,山顶气温约（　）",
      "explanation": "每升100米降0.6℃,1000米降6℃,20-6=14℃。",
      "rootCauseHint": "计算与规律应用。",
      "options": [
        "14℃",
        "20℃",
        "26℃",
        "10℃"
      ],
      "answer": "14℃",
      "answerIndex": 0
    },
    {
      "id": "jg-q018",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "type": "choice",
      "difficulty": 2,
      "stem": "世界降水分布规律正确的是（　）",
      "explanation": "赤道多雨两极少雨,沿海迎风坡多雨。",
      "rootCauseHint": "规律记反。",
      "options": [
        "内陆多沿海少",
        "背风坡多迎风坡少",
        "回归线大陆东岸少西岸多",
        "赤道地区多,两极地区少"
      ],
      "answer": "赤道地区多,两极地区少",
      "answerIndex": 3
    },
    {
      "id": "jg-q019",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "type": "fill",
      "difficulty": 1,
      "stem": "一天中最高气温通常出现在____时左右。",
      "explanation": "午后14时气温最高,日出前后最低。",
      "rootCauseHint": "常识记忆。",
      "options": [],
      "answer": "14(下午2)"
    },
    {
      "id": "jg-q020",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "type": "solve",
      "difficulty": 3,
      "stem": "甲地位于赤道附近沿海,乙地位于回归线大陆西岸内陆。比较两地降水并说明原因。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题抓气压带与海陆位置。",
      "options": [],
      "answer": "甲地降水多:赤道低气压上升气流多雨且沿海水汽充足;乙地降水少:副热带高气压控制、内陆水汽少,形成热带沙漠。"
    },
    {
      "id": "jg-q021",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "type": "choice",
      "difficulty": 1,
      "stem": "地中海气候的特征是（　）",
      "explanation": "地中海气候雨热不同期,夏干冬雨。",
      "rootCauseHint": "气候特征混淆。",
      "options": [
        "夏季炎热干燥,冬季温和多雨",
        "全年高温多雨",
        "夏季高温多雨冬季寒冷干燥",
        "全年温和湿润"
      ],
      "answer": "夏季炎热干燥,冬季温和多雨",
      "answerIndex": 0
    },
    {
      "id": "jg-q022",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "type": "choice",
      "difficulty": 2,
      "stem": "温带海洋性气候分布最典型的地区是（　）",
      "explanation": "欧洲西部受西风与暖流影响全年温和湿润。",
      "rootCauseHint": "分布对应。",
      "options": [
        "撒哈拉地区",
        "亚马孙平原",
        "西伯利亚",
        "欧洲西部"
      ],
      "answer": "欧洲西部",
      "answerIndex": 3
    },
    {
      "id": "jg-q023",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "type": "choice",
      "difficulty": 2,
      "stem": "青藏高原形成高原山地气候的主要因素是（　）",
      "explanation": "海拔高气温低,地形是主因。",
      "rootCauseHint": "因素判断。",
      "options": [
        "海陆位置",
        "洋流",
        "地形地势",
        "纬度位置"
      ],
      "answer": "地形地势",
      "answerIndex": 2
    },
    {
      "id": "jg-q024",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "type": "fill",
      "difficulty": 2,
      "stem": "热带雨林气候主要分布在____附近,如亚马孙平原。",
      "explanation": "赤道地区全年高温多雨。",
      "rootCauseHint": "分布记忆。",
      "options": [],
      "answer": "赤道"
    },
    {
      "id": "jg-q025",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "type": "solve",
      "difficulty": 3,
      "stem": "某地气候资料:1月均温-5℃降水少,7月均温26℃降水多。判断气候类型并说明特征。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "判读题以温定带以水定型。",
      "options": [],
      "answer": "冬季寒冷干燥、夏季高温多雨,雨热同期,是温带季风气候,分布于亚洲东部中纬度地区。"
    },
    {
      "id": "jg-q026",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "type": "choice",
      "difficulty": 1,
      "stem": "世界人口稠密区主要分布在（　）",
      "explanation": "自然条件优越的中低纬沿海平原人口稠密。",
      "rootCauseHint": "分布规律。",
      "options": [
        "高纬度地区",
        "沙漠地区",
        "高原山地",
        "中低纬度沿海平原"
      ],
      "answer": "中低纬度沿海平原",
      "answerIndex": 3
    },
    {
      "id": "jg-q027",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "type": "choice",
      "difficulty": 2,
      "stem": "使用人数最多的语言和分布最广的语言分别是（　）",
      "explanation": "汉语使用人数最多,英语分布最广。",
      "rootCauseHint": "两者混淆。",
      "options": [
        "西班牙语和法语",
        "阿拉伯语和俄语",
        "汉语和英语",
        "英语和汉语"
      ],
      "answer": "汉语和英语",
      "answerIndex": 2
    },
    {
      "id": "jg-q028",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "type": "choice",
      "difficulty": 2,
      "stem": "人口增长最快的大洲是（　）",
      "explanation": "非洲人口自然增长率最高,欧洲最低。",
      "rootCauseHint": "增长差异。",
      "options": [
        "大洋洲",
        "非洲",
        "欧洲",
        "北美洲"
      ],
      "answer": "非洲",
      "answerIndex": 1
    },
    {
      "id": "jg-q029",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "type": "fill",
      "difficulty": 1,
      "stem": "世界三大宗教是基督教、伊斯兰教和____。",
      "explanation": "三大宗教源于亚洲。",
      "rootCauseHint": "常识记忆。",
      "options": [],
      "answer": "佛教"
    },
    {
      "id": "jg-q030",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "type": "solve",
      "difficulty": 3,
      "stem": "某地区面积10万平方千米人口500万。求人口密度并分析人口分布影响因素。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "计算加因素分析。",
      "options": [],
      "answer": "人口密度=500万÷10万=50人/平方千米。分布受自然(气候地形水源)与社会经济(交通工业历史)因素共同影响。"
    },
    {
      "id": "jg-q031",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "type": "choice",
      "difficulty": 1,
      "stem": "聚落形成的有利条件是（　）",
      "explanation": "平原河流沿岸利于生产生活,聚落密集。",
      "rootCauseHint": "选址条件。",
      "options": [
        "沙漠腹地",
        "极地地区",
        "地形平坦、水源充足、交通便利",
        "高山陡坡"
      ],
      "answer": "地形平坦、水源充足、交通便利",
      "answerIndex": 2
    },
    {
      "id": "jg-q032",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "type": "choice",
      "difficulty": 2,
      "stem": "发达国家主要分布在（　）",
      "explanation": "发达国家多位于北半球,发展中国家多在南半球。",
      "rootCauseHint": "南北半球分布。",
      "options": [
        "南极洲",
        "北半球",
        "南半球",
        "赤道地区"
      ],
      "answer": "北半球",
      "answerIndex": 1
    },
    {
      "id": "jg-q033",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "type": "choice",
      "difficulty": 2,
      "stem": "'南南合作'指的是（　）",
      "explanation": "南南合作是发展中国家互助合作。",
      "rootCauseHint": "概念辨析。",
      "options": [
        "发展中国家之间的合作",
        "南方国家与北方国家合作",
        "南半球国家结盟打仗",
        "发达国家之间合作"
      ],
      "answer": "发展中国家之间的合作",
      "answerIndex": 0
    },
    {
      "id": "jg-q034",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "type": "fill",
      "difficulty": 1,
      "stem": "世界上最大的国际组织是____,总部设在纽约。",
      "explanation": "联合国维护世界和平促进发展。",
      "rootCauseHint": "常识记忆。",
      "options": [],
      "answer": "联合国"
    },
    {
      "id": "jg-q035",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "type": "solve",
      "difficulty": 3,
      "stem": "某村位于河流交汇处平原,后来发展为城镇。请分析其区位优势与城市化影响。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题兼顾优势与问题。",
      "options": [],
      "answer": "平原地形平坦、河流供水航运、交通便利利于聚落发展;城市化带来就业与服务提升,也可能出现交通拥堵、环境污染等问题需合理规划。"
    },
    {
      "id": "jg-q036",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "type": "choice",
      "difficulty": 1,
      "stem": "亚洲之最不包括（　）",
      "explanation": "亚洲面积最大、跨纬度最广、东西距离最长、人口最多。",
      "rootCauseHint": "地理之最。",
      "options": [
        "东西距离最长",
        "人口最少",
        "面积最大",
        "跨纬度最广"
      ],
      "answer": "人口最少",
      "answerIndex": 1
    },
    {
      "id": "jg-q037",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "type": "choice",
      "difficulty": 2,
      "stem": "亚洲河流呈放射状分布的原因是（　）",
      "explanation": "地势决定河流流向,中高周低呈放射状。",
      "rootCauseHint": "地势与河流关系。",
      "options": [
        "地势中部高四周低",
        "气候湿润",
        "面积广大",
        "人口众多"
      ],
      "answer": "地势中部高四周低",
      "answerIndex": 0
    },
    {
      "id": "jg-q038",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "type": "choice",
      "difficulty": 2,
      "stem": "亚洲东部南部季风显著的原因是（　）",
      "explanation": "海陆热力差异形成季风。",
      "rootCauseHint": "季风成因。",
      "options": [
        "纬度低",
        "地形平坦",
        "河流众多",
        "背靠最大大陆面向最大海洋,海陆热力差异大"
      ],
      "answer": "背靠最大大陆面向最大海洋,海陆热力差异大",
      "answerIndex": 3
    },
    {
      "id": "jg-q039",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "type": "fill",
      "difficulty": 1,
      "stem": "亚洲与欧洲的分界线是乌拉尔山、乌拉尔河、里海、大高加索山和____海峡。",
      "explanation": "亚欧分界线需熟记。",
      "rootCauseHint": "分界线记忆。",
      "options": [],
      "answer": "土耳其"
    },
    {
      "id": "jg-q040",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析亚洲地势对河流与气候的影响。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题抓地势的双重影响。",
      "options": [],
      "answer": "中部高原山地隆起,河流自中部向四周放射流入海洋;高原阻挡水汽,内陆干旱大陆性强,东部南部季风显著。"
    },
    {
      "id": "jg-q041",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "type": "choice",
      "difficulty": 1,
      "stem": "日本工业主要集中分布在（　）",
      "explanation": "沿海港口便利进出口,工业临海布局。",
      "rootCauseHint": "工业分布。",
      "options": [
        "太平洋沿岸和濑户内海沿岸",
        "日本海沿岸",
        "内陆山区",
        "北海道北部"
      ],
      "answer": "太平洋沿岸和濑户内海沿岸",
      "answerIndex": 0
    },
    {
      "id": "jg-q042",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "type": "choice",
      "difficulty": 2,
      "stem": "日本经济类型是（　）",
      "explanation": "进口原料燃料加工出口工业品。",
      "rootCauseHint": "经济特征。",
      "options": [
        "资源出口型",
        "自给自足型",
        "农业主导型",
        "加工贸易型"
      ],
      "answer": "加工贸易型",
      "answerIndex": 3
    },
    {
      "id": "jg-q043",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "type": "choice",
      "difficulty": 2,
      "stem": "东南亚被称为十字路口是因为（　）",
      "explanation": "马六甲海峡是重要国际航道。",
      "rootCauseHint": "位置意义。",
      "options": [
        "人口众多",
        "气候炎热",
        "位于亚洲与大洋洲、太平洋与印度洋之间",
        "地形平坦"
      ],
      "answer": "位于亚洲与大洋洲、太平洋与印度洋之间",
      "answerIndex": 2
    },
    {
      "id": "jg-q044",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "type": "fill",
      "difficulty": 1,
      "stem": "连接太平洋与印度洋的重要海峡是____海峡。",
      "explanation": "马六甲海峡扼守航运要道。",
      "rootCauseHint": "海峡记忆。",
      "options": [],
      "answer": "马六甲"
    },
    {
      "id": "jg-q045",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较日本与东南亚发展经济的自然条件差异。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "比较题抓资源与位置。",
      "options": [],
      "answer": "日本资源贫乏但科技劳动力素质高,发展加工贸易;东南亚热带资源丰富、位置优越,发展热带农业旅游与转口贸易,各扬其长。"
    },
    {
      "id": "jg-q046",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "type": "choice",
      "difficulty": 1,
      "stem": "世界上面积最大的国家是（　）",
      "explanation": "俄罗斯面积约1700万平方千米居世界第一。",
      "rootCauseHint": "国家之最。",
      "options": [
        "加拿大",
        "中国",
        "美国",
        "俄罗斯"
      ],
      "answer": "俄罗斯",
      "answerIndex": 3
    },
    {
      "id": "jg-q047",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "type": "choice",
      "difficulty": 2,
      "stem": "中东石油主要分布在（　）",
      "explanation": "波斯湾是世界石油宝库。",
      "rootCauseHint": "资源分布。",
      "options": [
        "红海沿岸",
        "里海沿岸",
        "波斯湾及其沿岸",
        "地中海沿岸"
      ],
      "answer": "波斯湾及其沿岸",
      "answerIndex": 2
    },
    {
      "id": "jg-q048",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "type": "choice",
      "difficulty": 2,
      "stem": "印度发展软件外包的优势是（　）",
      "explanation": "印度被称世界办公室。",
      "rootCauseHint": "产业区位。",
      "options": [
        "气候凉爽",
        "英语普及、劳动力成本低、信息技术人才多",
        "石油丰富",
        "地形平坦"
      ],
      "answer": "英语普及、劳动力成本低、信息技术人才多",
      "answerIndex": 1
    },
    {
      "id": "jg-q049",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "type": "fill",
      "difficulty": 1,
      "stem": "中东地区水资源匮乏,气候以____气候为主。",
      "explanation": "中东干旱缺水矛盾突出。",
      "rootCauseHint": "气候记忆。",
      "options": [],
      "answer": "热带沙漠"
    },
    {
      "id": "jg-q050",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析俄罗斯工业与交通分布特点及原因。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题抓资源与国土形状。",
      "options": [],
      "answer": "工业多分布欧洲部分与资源产地,重工业发达;国土东西绵长,铁路是主要运输方式,西伯利亚大铁路横贯东西。"
    },
    {
      "id": "jg-q051",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "type": "choice",
      "difficulty": 1,
      "stem": "欧洲西部畜牧业发达的自然原因是（　）",
      "explanation": "温和湿润气候利于多汁牧草。",
      "rootCauseHint": "产业与气候。",
      "options": [
        "地形陡峭",
        "降水稀少",
        "温带海洋性气候多汁牧草生长旺盛",
        "热带气候炎热"
      ],
      "answer": "温带海洋性气候多汁牧草生长旺盛",
      "answerIndex": 2
    },
    {
      "id": "jg-q052",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "type": "choice",
      "difficulty": 2,
      "stem": "澳大利亚的别称是（　）",
      "explanation": "澳大利亚羊毛矿产出口量大。",
      "rootCauseHint": "国家别称。",
      "options": [
        "千岛之国",
        "骑在羊背上、坐在矿车上的国家",
        "世界办公室",
        "石油王国"
      ],
      "answer": "骑在羊背上、坐在矿车上的国家",
      "answerIndex": 1
    },
    {
      "id": "jg-q053",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "type": "choice",
      "difficulty": 2,
      "stem": "撒哈拉以南非洲面临的主要问题是（　）",
      "explanation": "人口增长快粮食不足环境恶化。",
      "rootCauseHint": "区域问题。",
      "options": [
        "人口粮食与环境问题",
        "人口老龄化",
        "劳动力短缺",
        "能源过剩"
      ],
      "answer": "人口粮食与环境问题",
      "answerIndex": 0
    },
    {
      "id": "jg-q054",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "type": "fill",
      "difficulty": 1,
      "stem": "澳大利亚首都不是悉尼而是____。",
      "explanation": "悉尼是最大城市,堪培拉是首都。",
      "rootCauseHint": "首都辨析。",
      "options": [],
      "answer": "堪培拉"
    },
    {
      "id": "jg-q055",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较欧洲西部与撒哈拉以南非洲的气候与农业差异。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "比较题抓气候农业对应。",
      "options": [],
      "answer": "欧洲西部温带海洋气候全年温和湿润,畜牧业发达;非洲热带草原气候干湿季分明,畜牧与热带农业为主,易受干旱影响。"
    },
    {
      "id": "jg-q056",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "type": "choice",
      "difficulty": 1,
      "stem": "美国高新技术产业中心硅谷位于（　）",
      "explanation": "硅谷在加利福尼亚州旧金山湾区。",
      "rootCauseHint": "产业中心。",
      "options": [
        "芝加哥",
        "旧金山附近",
        "纽约",
        "华盛顿"
      ],
      "answer": "旧金山附近",
      "answerIndex": 1
    },
    {
      "id": "jg-q057",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "type": "choice",
      "difficulty": 2,
      "stem": "亚马孙热带雨林被称为地球之肺是因为（　）",
      "explanation": "雨林造氧固碳维护生态平衡。",
      "rootCauseHint": "生态功能。",
      "options": [
        "光合作用释放大量氧气调节气候",
        "面积最小",
        "没有生物",
        "只产木材"
      ],
      "answer": "光合作用释放大量氧气调节气候",
      "answerIndex": 0
    },
    {
      "id": "jg-q058",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "type": "choice",
      "difficulty": 2,
      "stem": "南极地区最丰富的资源是（　）",
      "explanation": "南极冰盖储藏大量淡水。",
      "rootCauseHint": "极地资源。",
      "options": [
        "石油",
        "森林",
        "耕地",
        "淡水资源"
      ],
      "answer": "淡水资源",
      "answerIndex": 3
    },
    {
      "id": "jg-q059",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "type": "fill",
      "difficulty": 1,
      "stem": "巴西人口城市主要分布在____沿海地区。",
      "explanation": "东南部气候适宜交通便利开发早。",
      "rootCauseHint": "人口分布。",
      "options": [],
      "answer": "东南"
    },
    {
      "id": "jg-q060",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析美国农业专业化生产的优势条件。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题多因素归因。",
      "options": [],
      "answer": "地形平坦耕地广、气候适宜、科技机械化水平高、市场交通发达,因地制宜形成农业带专业化生产。"
    },
    {
      "id": "jg-q061",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国省级行政区共有（　）",
      "explanation": "23省5自治区4直辖市2特别行政区共34个。",
      "rootCauseHint": "行政区数量。",
      "options": [
        "34个",
        "23个",
        "31个",
        "56个"
      ],
      "answer": "34个",
      "answerIndex": 0
    },
    {
      "id": "jg-q062",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国人口最多少数民族是（　）",
      "explanation": "壮族是人口最多少数民族。",
      "rootCauseHint": "民族常识。",
      "options": [
        "满族",
        "回族",
        "维吾尔族",
        "壮族"
      ],
      "answer": "壮族",
      "answerIndex": 3
    },
    {
      "id": "jg-q063",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国民族分布特点是（　）",
      "explanation": "各民族交错分布利于团结交融。",
      "rootCauseHint": "分布特点。",
      "options": [
        "汉族只在东部少数民族只在西部",
        "只有杂居没有聚居",
        "大杂居小聚居交错杂居",
        "各民族完全分离"
      ],
      "answer": "大杂居小聚居交错杂居",
      "answerIndex": 2
    },
    {
      "id": "jg-q064",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "type": "fill",
      "difficulty": 1,
      "stem": "我国陆地面积约____万平方千米,居世界第三位。",
      "explanation": "仅次于俄罗斯加拿大。",
      "rootCauseHint": "数值记忆。",
      "options": [],
      "answer": "960"
    },
    {
      "id": "jg-q065",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析我国海陆兼备位置的优越性。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题抓海陆与纬度优势。",
      "options": [],
      "answer": "东部临海便于对外交往发展海洋事业,西部深入内陆与多国接壤便于边境贸易,南北跨纬度大气候多样利于农业多样化。"
    },
    {
      "id": "jg-q066",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国地势特征是（　）",
      "explanation": "西高东低阶梯状分布。",
      "rootCauseHint": "地势特征。",
      "options": [
        "东高西低",
        "南北高中间低",
        "地势平坦",
        "西高东低呈三级阶梯"
      ],
      "answer": "西高东低呈三级阶梯",
      "answerIndex": 3
    },
    {
      "id": "jg-q067",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国面积最大的盆地是（　）",
      "explanation": "塔里木盆地面积最大,柴达木海拔最高。",
      "rootCauseHint": "盆地之最。",
      "options": [
        "准噶尔盆地",
        "柴达木盆地",
        "塔里木盆地",
        "四川盆地"
      ],
      "answer": "塔里木盆地",
      "answerIndex": 2
    },
    {
      "id": "jg-q068",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "type": "choice",
      "difficulty": 2,
      "stem": "长江黄河水能丰富的主要原因是（　）",
      "explanation": "阶梯交界落差大水流急水能丰富。",
      "rootCauseHint": "水能成因。",
      "options": [
        "结冰期长",
        "流经阶梯交界处落差大",
        "河流短",
        "水量小"
      ],
      "answer": "流经阶梯交界处落差大",
      "answerIndex": 1
    },
    {
      "id": "jg-q069",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "type": "fill",
      "difficulty": 1,
      "stem": "黄土高原地表特征是____,水土流失严重。",
      "explanation": "黄土疏松暴雨冲刷。",
      "rootCauseHint": "地形特征。",
      "options": [],
      "answer": "千沟万壑"
    },
    {
      "id": "jg-q070",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析我国地势西高东低对气候河流交通的影响。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题多角度影响。",
      "options": [],
      "answer": "利于海洋湿润气流深入内陆形成降水;大河东流入海沟通东西交通;阶梯交界水能丰富但航运受阻。"
    },
    {
      "id": "jg-q071",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "type": "choice",
      "difficulty": 1,
      "stem": "秦岭—淮河一线是（　）",
      "explanation": "秦岭淮河南北气候分界。",
      "rootCauseHint": "地理界线。",
      "options": [
        "热带与亚热带界线",
        "季风区与非季风区界线",
        "1月0℃等温线与800毫米等降水量线",
        "400毫米等降水量线"
      ],
      "answer": "1月0℃等温线与800毫米等降水量线",
      "answerIndex": 2
    },
    {
      "id": "jg-q072",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国冬季南北温差大的主要原因是（　）",
      "explanation": "纬度与冬季风共同作用。",
      "rootCauseHint": "成因分析。",
      "options": [
        "降水差异",
        "纬度跨度大且冬季风加剧北方寒冷",
        "地形平坦",
        "海洋影响"
      ],
      "answer": "纬度跨度大且冬季风加剧北方寒冷",
      "answerIndex": 1
    },
    {
      "id": "jg-q073",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国降水空间分布规律是（　）",
      "explanation": "夏季风带来降水东南向西北递减。",
      "rootCauseHint": "分布规律。",
      "options": [
        "东南多西北少",
        "西北多东南少",
        "均匀分布",
        "西南最少"
      ],
      "answer": "东南多西北少",
      "answerIndex": 0
    },
    {
      "id": "jg-q074",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "type": "fill",
      "difficulty": 1,
      "stem": "我国季风气候显著,夏季盛行偏____风带来丰沛降水。",
      "explanation": "夏季风来自海洋。",
      "rootCauseHint": "季风风向。",
      "options": [],
      "answer": "南(东南西南)"
    },
    {
      "id": "jg-q075",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较哈尔滨与广州冬季气温差异并分析原因,说明对农业的影响。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题抓纬度与熟制。",
      "options": [],
      "answer": "哈尔滨冬季严寒广州温暖,因纬度高低与冬季风影响;北方作物一年一熟南方一年两至三熟,农业熟制南北差异明显。"
    },
    {
      "id": "jg-q076",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国最长河流与含沙量最大河流分别是（　）",
      "explanation": "长江最长,黄河含沙量最大。",
      "rootCauseHint": "河流之最。",
      "options": [
        "黑龙江和黄河",
        "长江和黄河",
        "黄河和长江",
        "珠江和长江"
      ],
      "answer": "长江和黄河",
      "answerIndex": 1
    },
    {
      "id": "jg-q077",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "type": "choice",
      "difficulty": 2,
      "stem": "黄河下游形成地上河的原因是（　）",
      "explanation": "泥沙淤积使河床高于地面。",
      "rootCauseHint": "地上河成因。",
      "options": [
        "中游水土流失泥沙淤积下游河床抬高",
        "下游降水多",
        "上游结冰",
        "支流众多"
      ],
      "answer": "中游水土流失泥沙淤积下游河床抬高",
      "answerIndex": 0
    },
    {
      "id": "jg-q078",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "type": "choice",
      "difficulty": 2,
      "stem": "长江被称为黄金水道是因为（　）",
      "explanation": "长江航运发达客货运量大。",
      "rootCauseHint": "别称由来。",
      "options": [
        "盛产黄金",
        "水能最丰富",
        "流程最短",
        "航运价值大通航里程长"
      ],
      "answer": "航运价值大通航里程长",
      "answerIndex": 3
    },
    {
      "id": "jg-q079",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "type": "fill",
      "difficulty": 1,
      "stem": "长江上中游分界点是湖北____,中下游分界是江西湖口。",
      "explanation": "宜昌湖口分三段。",
      "rootCauseHint": "分界记忆。",
      "options": [],
      "answer": "宜昌"
    },
    {
      "id": "jg-q080",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析黄河治理的根本措施与长江开发利用方向。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题抓治沙与综合开发。",
      "options": [],
      "answer": "黄河治理关键在中游黄土高原水土保持植树造林;长江开发水能航运灌溉,三峡工程防洪发电航运综合效益。"
    },
    {
      "id": "jg-q081",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国东南沿海夏秋季节常见气象灾害是（　）",
      "explanation": "台风登陆东南沿海带来狂风暴雨。",
      "rootCauseHint": "灾害分布。",
      "options": [
        "台风",
        "寒潮",
        "沙尘暴",
        "干旱"
      ],
      "answer": "台风",
      "answerIndex": 0
    },
    {
      "id": "jg-q082",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "type": "choice",
      "difficulty": 2,
      "stem": "西南地区滑坡泥石流多发的原因是（　）",
      "explanation": "山地暴雨地震叠加诱发地质灾害。",
      "rootCauseHint": "成因分析。",
      "options": [
        "地形平坦",
        "气候干旱",
        "人口稀少",
        "地形崎岖降水集中地震频繁"
      ],
      "answer": "地形崎岖降水集中地震频繁",
      "answerIndex": 3
    },
    {
      "id": "jg-q083",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "type": "choice",
      "difficulty": 2,
      "stem": "地震发生时在教室内的正确做法是（　）",
      "explanation": "先避险后撤离,不乘电梯。",
      "rootCauseHint": "防灾常识。",
      "options": [
        "乘坐电梯",
        "站在窗边",
        "躲在课桌下护住头部,震后有序撤离",
        "跳楼逃生"
      ],
      "answer": "躲在课桌下护住头部,震后有序撤离",
      "answerIndex": 2
    },
    {
      "id": "jg-q084",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "type": "fill",
      "difficulty": 1,
      "stem": "华北地区春季多____灾害,影响农作物生长。",
      "explanation": "华北春旱严重。",
      "rootCauseHint": "灾害记忆。",
      "options": [],
      "answer": "干旱(春旱)"
    },
    {
      "id": "jg-q085",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "type": "solve",
      "difficulty": 3,
      "stem": "某山区暴雨后发生泥石流。请分析成因并提出防治措施。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题成因措施对应。",
      "options": [],
      "answer": "成因:山地陡峭岩体破碎暴雨冲刷植被破坏;防治:植树造林修建护坡监测预警搬迁避险加强宣传。"
    },
    {
      "id": "jg-q086",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国水资源空间分布特点是（　）",
      "explanation": "降水东南多西北少决定水资源分布。",
      "rootCauseHint": "分布特点。",
      "options": [
        "北丰南缺",
        "均匀分布",
        "西多东少",
        "南丰北缺东多西少"
      ],
      "answer": "南丰北缺东多西少",
      "answerIndex": 3
    },
    {
      "id": "jg-q087",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "type": "choice",
      "difficulty": 2,
      "stem": "南水北调工程的主要目的是（　）",
      "explanation": "调长江水补北方缺水。",
      "rootCauseHint": "工程目的。",
      "options": [
        "航运",
        "防洪唯一",
        "缓解华北西北水资源短缺",
        "发电"
      ],
      "answer": "缓解华北西北水资源短缺",
      "answerIndex": 2
    },
    {
      "id": "jg-q088",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国土地资源特点是（　）",
      "explanation": "山地多平地少耕地紧张。",
      "rootCauseHint": "资源特点。",
      "options": [
        "土地全部可耕",
        "类型齐全耕地比重小后备不足",
        "耕地广阔后备充足",
        "只有草地"
      ],
      "answer": "类型齐全耕地比重小后备不足",
      "answerIndex": 1
    },
    {
      "id": "jg-q089",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "type": "fill",
      "difficulty": 1,
      "stem": "我国耕地主要分布在东部季风区的____和丘陵地区。",
      "explanation": "平原丘陵是耕地集中区。",
      "rootCauseHint": "分布记忆。",
      "options": [],
      "answer": "平原"
    },
    {
      "id": "jg-q090",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析华北地区缺水原因并提出解决措施。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题自然人为双因。",
      "options": [],
      "answer": "原因:降水少季节分配不均人口工农业用水量大污染浪费;措施:南水北调节约用水防治污染发展节水农业。"
    },
    {
      "id": "jg-q091",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国农业分布格局是（　）",
      "explanation": "季风区种植业非季风区畜牧业。",
      "rootCauseHint": "农业格局。",
      "options": [
        "南麦北稻",
        "全国一致",
        "东耕西牧南稻北麦",
        "西耕东牧"
      ],
      "answer": "东耕西牧南稻北麦",
      "answerIndex": 2
    },
    {
      "id": "jg-q092",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国四大工业基地不包括（　）",
      "explanation": "四大基地辽中南京津唐沪宁杭珠三角。",
      "rootCauseHint": "工业基地。",
      "options": [
        "京津唐",
        "成渝工业基地",
        "辽中南",
        "沪宁杭"
      ],
      "answer": "成渝工业基地",
      "answerIndex": 1
    },
    {
      "id": "jg-q093",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "type": "choice",
      "difficulty": 2,
      "stem": "青藏铁路的修建克服的主要困难是（　）",
      "explanation": "高原冻土是工程难题。",
      "rootCauseHint": "工程难点。",
      "options": [
        "高寒缺氧多年冻土",
        "沙漠广布",
        "台风频繁",
        "河流众多"
      ],
      "answer": "高寒缺氧多年冻土",
      "answerIndex": 0
    },
    {
      "id": "jg-q094",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "type": "fill",
      "difficulty": 1,
      "stem": "糖料作物甘蔗主要分布在____地区,甜菜在北方。",
      "explanation": "南蔗北菜。",
      "rootCauseHint": "作物分布。",
      "options": [],
      "answer": "南方(华南)"
    },
    {
      "id": "jg-q095",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "type": "solve",
      "difficulty": 3,
      "stem": "某地地形平坦水源充足靠近城市市场。建议发展何种农业并说明理由。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题因地制宜原则。",
      "options": [],
      "answer": "适合发展种植业或城郊蔬菜花卉乳畜业,地形水源有利生产,靠近市场便于销售保鲜,因地制宜效益高。"
    },
    {
      "id": "jg-q096",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "type": "choice",
      "difficulty": 1,
      "stem": "北方地区主要粮食作物是（　）",
      "explanation": "北方旱地小麦玉米,南方水田水稻。",
      "rootCauseHint": "作物对应。",
      "options": [
        "椰子",
        "小麦玉米",
        "水稻",
        "甘蔗"
      ],
      "answer": "小麦玉米",
      "answerIndex": 1
    },
    {
      "id": "jg-q097",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "type": "choice",
      "difficulty": 2,
      "stem": "南方地区发展有色金属工业的优势是（　）",
      "explanation": "南方矿产水能组合好。",
      "rootCauseHint": "工业区位。",
      "options": [
        "有色金属矿产丰富水能充足",
        "煤炭丰富",
        "地形平坦",
        "气候寒冷"
      ],
      "answer": "有色金属矿产丰富水能充足",
      "answerIndex": 0
    },
    {
      "id": "jg-q098",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "type": "choice",
      "difficulty": 2,
      "stem": "东北地区农业特点是（　）",
      "explanation": "东北黑土广阔机械化高。",
      "rootCauseHint": "区域特征。",
      "options": [
        "一年三熟",
        "热带作物广布",
        "灌溉农业为主",
        "冷湿气候作物一年一熟商品粮基地"
      ],
      "answer": "冷湿气候作物一年一熟商品粮基地",
      "answerIndex": 3
    },
    {
      "id": "jg-q099",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "type": "fill",
      "difficulty": 1,
      "stem": "北方与南方地区的分界线是____一线。",
      "explanation": "南北分界。",
      "rootCauseHint": "界线记忆。",
      "options": [],
      "answer": "秦岭—淮河"
    },
    {
      "id": "jg-q100",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较华北平原与长江中下游平原农业差异及原因。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "比较题抓水热条件。",
      "options": [],
      "answer": "华北旱地小麦玉米春旱缺水;长江中下游水田水稻油菜水源充足鱼米之乡。差异源于气候降水与水资源条件。"
    },
    {
      "id": "jg-q101",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "type": "choice",
      "difficulty": 1,
      "stem": "西北地区自然环境最显著特征是（　）",
      "explanation": "西北深居内陆降水稀少干旱。",
      "rootCauseHint": "区域特征。",
      "options": [
        "干旱",
        "高寒",
        "湿热",
        "冷湿"
      ],
      "answer": "干旱",
      "answerIndex": 0
    },
    {
      "id": "jg-q102",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "type": "choice",
      "difficulty": 2,
      "stem": "青藏地区农业主要分布在（　）",
      "explanation": "河谷海拔较低热量较好水源充足。",
      "rootCauseHint": "农业分布。",
      "options": [
        "高原顶部",
        "沙漠边缘",
        "沿海平原",
        "河谷地带"
      ],
      "answer": "河谷地带",
      "answerIndex": 3
    },
    {
      "id": "jg-q103",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "type": "choice",
      "difficulty": 2,
      "stem": "河套平原被称为塞上江南是因为（　）",
      "explanation": "引黄灌溉形成灌溉农业区。",
      "rootCauseHint": "别称由来。",
      "options": [
        "森林茂密",
        "临海",
        "黄河灌溉农业发达",
        "气候湿热"
      ],
      "answer": "黄河灌溉农业发达",
      "answerIndex": 2
    },
    {
      "id": "jg-q104",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "type": "fill",
      "difficulty": 1,
      "stem": "青藏高原是长江黄河澜沧江发源地,被称为____。",
      "explanation": "三江源生态重要。",
      "rootCauseHint": "区域记忆。",
      "options": [],
      "answer": "三江源(中华水塔)"
    },
    {
      "id": "jg-q105",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析西北地区畜牧业与灌溉农业分布及生态保护措施。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题分布与保护。",
      "options": [],
      "answer": "草原地区畜牧业,河流绿洲灌溉农业;生态脆弱需退耕还草合理放牧节约用水防土地荒漠化。"
    },
    {
      "id": "jg-q106",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "type": "choice",
      "difficulty": 1,
      "stem": "北京的城市职能是（　）",
      "explanation": "北京是首都政治文化中心,上海是经济中心。",
      "rootCauseHint": "城市职能。",
      "options": [
        "经济中心唯一",
        "军事中心",
        "农业中心",
        "政治文化国际交往中心"
      ],
      "answer": "政治文化国际交往中心",
      "answerIndex": 3
    },
    {
      "id": "jg-q107",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "type": "choice",
      "difficulty": 2,
      "stem": "香港经济发展优势是（　）",
      "explanation": "港湾位置与自由港政策。",
      "rootCauseHint": "区位优势。",
      "options": [
        "耕地广阔",
        "人口稀少",
        "优良港湾自由贸易港国际金融中心",
        "矿产丰富"
      ],
      "answer": "优良港湾自由贸易港国际金融中心",
      "answerIndex": 2
    },
    {
      "id": "jg-q108",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "type": "choice",
      "difficulty": 2,
      "stem": "黄土高原水土流失严重的原因是（　）",
      "explanation": "自然与人为共同作用。",
      "rootCauseHint": "成因分析。",
      "options": [
        "土质坚硬",
        "黄土疏松暴雨集中植被破坏",
        "地形平坦",
        "气候干旱无雨"
      ],
      "answer": "黄土疏松暴雨集中植被破坏",
      "answerIndex": 1
    },
    {
      "id": "jg-q109",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "type": "fill",
      "difficulty": 1,
      "stem": "新疆地形格局被称为____,即三山夹两盆。",
      "explanation": "阿尔泰山天山昆仑山夹准噶尔塔里木盆地。",
      "rootCauseHint": "地形记忆。",
      "options": [],
      "answer": "三山夹两盆"
    },
    {
      "id": "jg-q110",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "type": "solve",
      "difficulty": 3,
      "stem": "分析长江三角洲地区经济发展的区位优势。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题多区位因素。",
      "options": [],
      "answer": "江海交汇交通便利地形平坦气候湿润人口稠密科技人才集中市场广阔,以上海为龙头辐射带动。"
    },
    {
      "id": "jg-q111",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "type": "choice",
      "difficulty": 1,
      "stem": "西电东送的主要意义是（　）",
      "explanation": "跨区域调配优化资源配置。",
      "rootCauseHint": "工程意义。",
      "options": [
        "取消东部工业",
        "增加污染",
        "缓解东部能源短缺促进西部资源开发",
        "只为西部发电"
      ],
      "answer": "缓解东部能源短缺促进西部资源开发",
      "answerIndex": 2
    },
    {
      "id": "jg-q112",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "type": "choice",
      "difficulty": 2,
      "stem": "可持续发展的内涵是（　）",
      "explanation": "可持续发展三协调。",
      "rootCauseHint": "概念辨析。",
      "options": [
        "先污染后治理",
        "经济社会环境协调发展惠及子孙后代",
        "只重经济增长",
        "只保护环境不发展"
      ],
      "answer": "经济社会环境协调发展惠及子孙后代",
      "answerIndex": 1
    },
    {
      "id": "jg-q113",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "type": "choice",
      "difficulty": 2,
      "stem": "建设美丽中国要求（　）",
      "explanation": "生态文明建设要求。",
      "rootCauseHint": "发展理念。",
      "options": [
        "节约资源保护环境绿色发展",
        "大拆大建",
        "过度开发",
        "忽视生态"
      ],
      "answer": "节约资源保护环境绿色发展",
      "answerIndex": 0
    },
    {
      "id": "jg-q114",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "type": "fill",
      "difficulty": 1,
      "stem": "我国实施区域协调发展战略,推动西部大开发、东北振兴与____振兴。",
      "explanation": "区域协调多战略。",
      "rootCauseHint": "战略记忆。",
      "options": [],
      "answer": "乡村"
    },
    {
      "id": "jg-q115",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "type": "solve",
      "difficulty": 3,
      "stem": "某资源型城市矿产枯竭环境污染。请提出可持续发展转型建议。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "答题产业生态双转型。",
      "options": [],
      "answer": "发展接续替代产业与高新技术服务业,治理污染修复生态,节约资源循环利用,加强科技人才培育实现绿色转型。"
    },
    {
      "id": "jg-q116",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读地图的正确步骤首先是（　）",
      "explanation": "先图名图例再提取信息。",
      "rootCauseHint": "读图方法。",
      "options": [
        "只看颜色",
        "看图名图例了解地图主题与符号",
        "直接量距离",
        "猜测结论"
      ],
      "answer": "看图名图例了解地图主题与符号",
      "answerIndex": 1
    },
    {
      "id": "jg-q117",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "type": "choice",
      "difficulty": 2,
      "stem": "判断气候类型的常用方法是（　）",
      "explanation": "气温定温度带降水定类型。",
      "rootCauseHint": "判读方法。",
      "options": [
        "以温定带以水定型",
        "只看降水",
        "只看纬度",
        "只看地形"
      ],
      "answer": "以温定带以水定型",
      "answerIndex": 0
    },
    {
      "id": "jg-q118",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "type": "choice",
      "difficulty": 2,
      "stem": "区域地理分析的一般思路是（　）",
      "explanation": "区域分析因果链完整。",
      "rootCauseHint": "方法思路。",
      "options": [
        "只记地名",
        "只看面积",
        "脱离地图背诵",
        "位置—自然环境—人文活动—问题与对策"
      ],
      "answer": "位置—自然环境—人文活动—问题与对策",
      "answerIndex": 3
    },
    {
      "id": "jg-q119",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "type": "fill",
      "difficulty": 1,
      "stem": "野外考察使用罗盘确定方向,地图定向常用____法。",
      "explanation": "定向方法。",
      "rootCauseHint": "方法记忆。",
      "options": [],
      "answer": "指向标(一般定向)"
    },
    {
      "id": "jg-q120",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "type": "solve",
      "difficulty": 3,
      "stem": "给出某地:位于30°N沿海平原,夏季高温多雨冬季温和少雨,河网密布。判断气候农业与主要灾害。",
      "explanation": "判读思路:先定位区域与地图信息,再联系气候地形等自然条件,最后落到人文活动或对策。",
      "rootCauseHint": "综合判读气候农业灾害链。",
      "options": [],
      "answer": "亚热带季风气候,适合水田水稻油菜种植,夏季易受洪涝台风影响需防洪排涝。"
    }
  ],
  "probes": [
    {
      "id": "jg-pr001",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "rootKnowledgePointId": "jg01",
      "type": "choice",
      "stem": "本初子午线是（　）",
      "options": [
        "0°纬线",
        "180°经线",
        "0°经线"
      ],
      "answer": "0°经线",
      "answerIndex": 2,
      "explanation": "经度起点。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr002",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "rootKnowledgePointId": "jg01",
      "type": "choice",
      "stem": "低纬度范围是（　）",
      "options": [
        "60°—90°",
        "0°—30°",
        "30°—60°"
      ],
      "answer": "0°—30°",
      "answerIndex": 1,
      "explanation": "纬度带划分。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr003",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "rootKnowledgePointId": "jg02",
      "type": "choice",
      "stem": "大比例尺地图特点是（　）",
      "options": [
        "与范围无关",
        "范围小内容详细",
        "范围大内容简略"
      ],
      "answer": "范围小内容详细",
      "answerIndex": 1,
      "explanation": "比例尺大小与范围成反比。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr004",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "rootKnowledgePointId": "jg02",
      "type": "choice",
      "stem": "没有指向标的地图方向判断是（　）",
      "options": [
        "上北下南左西右东",
        "上南下北",
        "左东右西"
      ],
      "answer": "上北下南左西右东",
      "answerIndex": 0,
      "explanation": "一般定向法。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr005",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "rootKnowledgePointId": "jg03",
      "type": "choice",
      "stem": "六大板块中几乎全是海洋的是（　）",
      "options": [
        "太平洋板块",
        "亚欧板块",
        "非洲板块"
      ],
      "answer": "太平洋板块",
      "answerIndex": 0,
      "explanation": "太平洋板块。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr006",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "rootKnowledgePointId": "jg03",
      "type": "choice",
      "stem": "七大洲面积排序第二的是（　）",
      "options": [
        "北美洲",
        "南美洲",
        "非洲"
      ],
      "answer": "非洲",
      "answerIndex": 2,
      "explanation": "亚非北南美南极欧大洋。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr007",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "rootKnowledgePointId": "jg04",
      "type": "choice",
      "stem": "影响气温的主要因素不包括（　）",
      "options": [
        "纬度位置",
        "海陆位置",
        "人口数量"
      ],
      "answer": "人口数量",
      "answerIndex": 2,
      "explanation": "纬度海陆地形。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr008",
      "kpId": "jg04",
      "knowledgePointId": "jg04",
      "rootKnowledgePointId": "jg04",
      "type": "choice",
      "stem": "北半球陆地月均温最高月是（　）",
      "options": [
        "12月",
        "7月",
        "1月"
      ],
      "answer": "7月",
      "answerIndex": 1,
      "explanation": "南北半球季节相反。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr009",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "rootKnowledgePointId": "jg05",
      "type": "choice",
      "stem": "热带沙漠气候特征是（　）",
      "options": [
        "冬冷夏热",
        "全年炎热干燥",
        "全年高温多雨"
      ],
      "answer": "全年炎热干燥",
      "answerIndex": 1,
      "explanation": "撒哈拉典型。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr010",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "rootKnowledgePointId": "jg05",
      "type": "choice",
      "stem": "亚热带季风气候特征是（　）",
      "options": [
        "夏季高温多雨冬季温和少雨",
        "夏季炎热干燥",
        "全年温和湿润"
      ],
      "answer": "夏季高温多雨冬季温和少雨",
      "answerIndex": 0,
      "explanation": "我国南方典型。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr011",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "rootKnowledgePointId": "jg06",
      "type": "choice",
      "stem": "黑种人主要分布在（　）",
      "options": [
        "撒哈拉以南非洲",
        "欧洲",
        "东亚"
      ],
      "answer": "撒哈拉以南非洲",
      "answerIndex": 0,
      "explanation": "人种分布。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr012",
      "kpId": "jg06",
      "knowledgePointId": "jg06",
      "rootKnowledgePointId": "jg06",
      "type": "choice",
      "stem": "人口问题包括（　）",
      "options": [
        "只有增长过快",
        "只有老龄化",
        "增长过快与人口老龄化"
      ],
      "answer": "增长过快与人口老龄化",
      "answerIndex": 2,
      "explanation": "两类问题并存。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr013",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "rootKnowledgePointId": "jg07",
      "type": "choice",
      "stem": "城市聚落与乡村聚落区别在于（　）",
      "options": [
        "城市没有人口",
        "乡村没有建筑",
        "人口产业建筑密度不同"
      ],
      "answer": "人口产业建筑密度不同",
      "answerIndex": 2,
      "explanation": "聚落类型。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr014",
      "kpId": "jg07",
      "knowledgePointId": "jg07",
      "rootKnowledgePointId": "jg07",
      "type": "choice",
      "stem": "保护传统聚落应（　）",
      "options": [
        "禁止居民生活",
        "保护与合理开发并重",
        "全部拆除"
      ],
      "answer": "保护与合理开发并重",
      "answerIndex": 1,
      "explanation": "文化遗产保护。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr015",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "rootKnowledgePointId": "jg08",
      "type": "choice",
      "stem": "亚洲最高峰是（　）",
      "options": [
        "勃朗峰",
        "珠穆朗玛峰",
        "乞力马扎罗山"
      ],
      "answer": "珠穆朗玛峰",
      "answerIndex": 1,
      "explanation": "世界最高峰。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr016",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "rootKnowledgePointId": "jg08",
      "type": "choice",
      "stem": "亚洲气候特点是（　）",
      "options": [
        "复杂多样季风显著大陆性强",
        "单一热带气候",
        "全年严寒"
      ],
      "answer": "复杂多样季风显著大陆性强",
      "answerIndex": 0,
      "explanation": "气候特征。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr017",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "rootKnowledgePointId": "jg09",
      "type": "choice",
      "stem": "日本多火山地震因位于（　）",
      "options": [
        "环太平洋火山地震带",
        "板块内部",
        "大西洋沿岸"
      ],
      "answer": "环太平洋火山地震带",
      "answerIndex": 0,
      "explanation": "板块交界。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr018",
      "kpId": "jg09",
      "knowledgePointId": "jg09",
      "rootKnowledgePointId": "jg09",
      "type": "choice",
      "stem": "东南亚主要热带经济作物是（　）",
      "options": [
        "小麦玉米",
        "棉花大豆",
        "橡胶油棕椰子"
      ],
      "answer": "橡胶油棕椰子",
      "answerIndex": 2,
      "explanation": "热带作物。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr019",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "rootKnowledgePointId": "jg10",
      "type": "choice",
      "stem": "印度农业易受灾害是（　）",
      "options": [
        "台风",
        "寒潮",
        "水旱灾害因季风不稳定"
      ],
      "answer": "水旱灾害因季风不稳定",
      "answerIndex": 2,
      "explanation": "季风农业。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr020",
      "kpId": "jg10",
      "knowledgePointId": "jg10",
      "rootKnowledgePointId": "jg10",
      "type": "choice",
      "stem": "中东战略位置称（　）",
      "options": [
        "世界屋脊",
        "三洲五海之地",
        "十字路口"
      ],
      "answer": "三洲五海之地",
      "answerIndex": 1,
      "explanation": "亚非欧交界。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr021",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "rootKnowledgePointId": "jg11",
      "type": "choice",
      "stem": "非洲最高峰是（　）",
      "options": [
        "阿尔卑斯山",
        "乞力马扎罗山",
        "珠穆朗玛峰"
      ],
      "answer": "乞力马扎罗山",
      "answerIndex": 1,
      "explanation": "非洲之巅。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr022",
      "kpId": "jg11",
      "knowledgePointId": "jg11",
      "rootKnowledgePointId": "jg11",
      "type": "choice",
      "stem": "澳大利亚特有动物多因（　）",
      "options": [
        "大陆长期孤立进化缓慢",
        "气候炎热",
        "面积广大"
      ],
      "answer": "大陆长期孤立进化缓慢",
      "answerIndex": 0,
      "explanation": "生物独特性。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr023",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "rootKnowledgePointId": "jg12",
      "type": "choice",
      "stem": "美国首都是（　）",
      "options": [
        "华盛顿",
        "纽约",
        "洛杉矶"
      ],
      "answer": "华盛顿",
      "answerIndex": 0,
      "explanation": "首都辨析。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr024",
      "kpId": "jg12",
      "knowledgePointId": "jg12",
      "rootKnowledgePointId": "jg12",
      "type": "choice",
      "stem": "极地科考最佳季节南极是（　）",
      "options": [
        "6至8月",
        "全年皆可",
        "11月至次年3月暖季"
      ],
      "answer": "11月至次年3月暖季",
      "answerIndex": 2,
      "explanation": "南北半球季节相反。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr025",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "rootKnowledgePointId": "jg13",
      "type": "choice",
      "stem": "我国面积最大的省级行政区是（　）",
      "options": [
        "西藏自治区",
        "内蒙古自治区",
        "新疆维吾尔自治区"
      ],
      "answer": "新疆维吾尔自治区",
      "answerIndex": 2,
      "explanation": "新疆面积最大。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr026",
      "kpId": "jg13",
      "knowledgePointId": "jg13",
      "rootKnowledgePointId": "jg13",
      "type": "choice",
      "stem": "我国人口分布特点是（　）",
      "options": [
        "南北均匀",
        "东多西少",
        "西多东少"
      ],
      "answer": "东多西少",
      "answerIndex": 1,
      "explanation": "黑河腾冲线。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr027",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "rootKnowledgePointId": "jg14",
      "type": "choice",
      "stem": "青藏高原被称为（　）",
      "options": [
        "紫色盆地",
        "世界屋脊",
        "鱼米之乡"
      ],
      "answer": "世界屋脊",
      "answerIndex": 1,
      "explanation": "海拔最高。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr028",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "rootKnowledgePointId": "jg14",
      "type": "choice",
      "stem": "我国三大平原面积最大的是（　）",
      "options": [
        "东北平原",
        "华北平原",
        "长江中下游平原"
      ],
      "answer": "东北平原",
      "answerIndex": 0,
      "explanation": "平原排序。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr029",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "rootKnowledgePointId": "jg15",
      "type": "choice",
      "stem": "我国干湿区划分依据是（　）",
      "options": [
        "降水量与蒸发量对比",
        "气温高低",
        "纬度位置"
      ],
      "answer": "降水量与蒸发量对比",
      "answerIndex": 0,
      "explanation": "干湿划分。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr030",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "rootKnowledgePointId": "jg15",
      "type": "choice",
      "stem": "火洲吐鲁番夏季炎热因（　）",
      "options": [
        "纬度最高",
        "海拔最高",
        "盆地地形不易散热"
      ],
      "answer": "盆地地形不易散热",
      "answerIndex": 2,
      "explanation": "地形影响气温。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr031",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "rootKnowledgePointId": "jg16",
      "type": "choice",
      "stem": "黄河上中游分界是（　）",
      "options": [
        "桃花峪",
        "宜昌",
        "河口"
      ],
      "answer": "河口",
      "answerIndex": 2,
      "explanation": "河口桃花峪。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr032",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "rootKnowledgePointId": "jg16",
      "type": "choice",
      "stem": "我国汛期最长河流是（　）",
      "options": [
        "黄河",
        "珠江",
        "长江"
      ],
      "answer": "珠江",
      "answerIndex": 1,
      "explanation": "华南降水早。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr033",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "rootKnowledgePointId": "jg17",
      "type": "choice",
      "stem": "寒潮主要影响（　）",
      "options": [
        "西南山区",
        "北方地区冬春季节",
        "东南沿海夏季"
      ],
      "answer": "北方地区冬春季节",
      "answerIndex": 1,
      "explanation": "寒潮路径。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr034",
      "kpId": "jg17",
      "knowledgePointId": "jg17",
      "rootKnowledgePointId": "jg17",
      "type": "choice",
      "stem": "防灾减灾核心是（　）",
      "options": [
        "预防为主监测预警",
        "灾后救援唯一",
        "听天由命"
      ],
      "answer": "预防为主监测预警",
      "answerIndex": 0,
      "explanation": "预防优先。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr035",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "rootKnowledgePointId": "jg18",
      "type": "choice",
      "stem": "西气东输的起点是（　）",
      "options": [
        "新疆塔里木盆地",
        "四川盆地",
        "东北平原"
      ],
      "answer": "新疆塔里木盆地",
      "answerIndex": 0,
      "explanation": "轮南到上海。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr036",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "rootKnowledgePointId": "jg18",
      "type": "choice",
      "stem": "节约资源的基本国策是（　）",
      "options": [
        "先开发后保护",
        "只开发不节约",
        "节约资源保护环境"
      ],
      "answer": "节约资源保护环境",
      "answerIndex": 2,
      "explanation": "基本国策。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr037",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "rootKnowledgePointId": "jg19",
      "type": "choice",
      "stem": "我国油菜主要产区是（　）",
      "options": [
        "东北平原",
        "华北平原",
        "长江流域"
      ],
      "answer": "长江流域",
      "answerIndex": 2,
      "explanation": "油菜分布。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr038",
      "kpId": "jg19",
      "knowledgePointId": "jg19",
      "rootKnowledgePointId": "jg19",
      "type": "choice",
      "stem": "交通运输方式选择运量大运费低的是（　）",
      "options": [
        "公路",
        "水运",
        "航空"
      ],
      "answer": "水运",
      "answerIndex": 1,
      "explanation": "方式比较。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr039",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "rootKnowledgePointId": "jg20",
      "type": "choice",
      "stem": "华北平原主要灾害是（　）",
      "options": [
        "滑坡",
        "春旱",
        "台风"
      ],
      "answer": "春旱",
      "answerIndex": 1,
      "explanation": "华北春旱。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr040",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "rootKnowledgePointId": "jg20",
      "type": "choice",
      "stem": "南方丘陵适合发展（　）",
      "options": [
        "林果业茶园",
        "大牧场",
        "水稻梯田唯一"
      ],
      "answer": "林果业茶园",
      "answerIndex": 0,
      "explanation": "因地制宜。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr041",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "rootKnowledgePointId": "jg21",
      "type": "choice",
      "stem": "新疆绿洲农业水源来自（　）",
      "options": [
        "高山冰雪融水",
        "海洋降水",
        "湖泊"
      ],
      "answer": "高山冰雪融水",
      "answerIndex": 0,
      "explanation": "融水灌溉。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr042",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "rootKnowledgePointId": "jg21",
      "type": "choice",
      "stem": "青藏地区特有畜种是（　）",
      "options": [
        "水牛",
        "骆驼",
        "牦牛"
      ],
      "answer": "牦牛",
      "answerIndex": 2,
      "explanation": "高寒畜种。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr043",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "rootKnowledgePointId": "jg22",
      "type": "choice",
      "stem": "台湾主要经济类型是（　）",
      "options": [
        "资源出口型",
        "自给型",
        "出口导向型"
      ],
      "answer": "出口导向型",
      "answerIndex": 2,
      "explanation": "台湾经济。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr044",
      "kpId": "jg22",
      "knowledgePointId": "jg22",
      "rootKnowledgePointId": "jg22",
      "type": "choice",
      "stem": "澳门主要产业是（　）",
      "options": [
        "农业",
        "博彩旅游业",
        "重工业"
      ],
      "answer": "博彩旅游业",
      "answerIndex": 1,
      "explanation": "澳门产业。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr045",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "rootKnowledgePointId": "jg23",
      "type": "choice",
      "stem": "跨区域调配工程体现（　）",
      "options": [
        "资源浪费",
        "区域优势互补协调发展",
        "各区域孤立"
      ],
      "answer": "区域优势互补协调发展",
      "answerIndex": 1,
      "explanation": "区域联系。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr046",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "rootKnowledgePointId": "jg23",
      "type": "choice",
      "stem": "生态文明理念是（　）",
      "options": [
        "绿水青山就是金山银山",
        "先发展后治理",
        "人定胜天任意开发"
      ],
      "answer": "绿水青山就是金山银山",
      "answerIndex": 0,
      "explanation": "生态理念。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr047",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "rootKnowledgePointId": "jg24",
      "type": "choice",
      "stem": "等高线图判读山峰特征是（　）",
      "options": [
        "闭合曲线中心数值高",
        "数值低",
        "线条重合"
      ],
      "answer": "闭合曲线中心数值高",
      "answerIndex": 0,
      "explanation": "山峰判读。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    },
    {
      "id": "jg-pr048",
      "kpId": "jg24",
      "knowledgePointId": "jg24",
      "rootKnowledgePointId": "jg24",
      "type": "choice",
      "stem": "气候资料图判读先看（　）",
      "options": [
        "图例颜色",
        "比例尺",
        "气温曲线与降水柱状"
      ],
      "answer": "气温曲线与降水柱状",
      "answerIndex": 2,
      "explanation": "气候图读法。",
      "category": "concept",
      "rootCauseHint": "地图判读或区域特征对应不清,需回到地图与分布规律。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-jg-01",
      "kpId": "jg01",
      "knowledgePointId": "jg01",
      "title": "东西半球为什么不用0°经线",
      "formula": "",
      "definition": "20°W—160°E划分避免把欧洲非洲大陆分在两个半球。",
      "why": "0°经线穿过欧洲非洲,20°W多走海洋。",
      "example": "英国在东半球。",
      "misconception": "以为东经都在东半球。",
      "secs": [
        [
          "定义",
          "20°W—160°E划分避免把欧洲非洲大陆分在两个半球。"
        ],
        [
          "为什么成立",
          "0°经线穿过欧洲非洲,20°W多走海洋。"
        ],
        [
          "例子",
          "英国在东半球。"
        ],
        [
          "常见误解",
          "以为东经都在东半球。"
        ]
      ]
    },
    {
      "id": "dd-jg-02",
      "kpId": "jg02",
      "knowledgePointId": "jg02",
      "title": "比例尺大小与范围",
      "formula": "",
      "definition": "比例尺越大范围越小内容越详细,越小范围越大内容越简略。",
      "why": "图幅固定时比例尺与范围成反比。",
      "example": "学校平面图比例尺大。",
      "misconception": "以为比例尺大范围大。",
      "secs": [
        [
          "定义",
          "比例尺越大范围越小内容越详细,越小范围越大内容越简略。"
        ],
        [
          "为什么成立",
          "图幅固定时比例尺与范围成反比。"
        ],
        [
          "例子",
          "学校平面图比例尺大。"
        ],
        [
          "常见误解",
          "以为比例尺大范围大。"
        ]
      ]
    },
    {
      "id": "dd-jg-03",
      "kpId": "jg03",
      "knowledgePointId": "jg03",
      "title": "板块交界为什么多地震",
      "formula": "",
      "definition": "板块碰撞张裂地壳活跃,能量释放形成地震火山。",
      "why": "板块内部相对稳定。",
      "example": "日本环太平洋带。",
      "misconception": "以为地震与板块无关。",
      "secs": [
        [
          "定义",
          "板块碰撞张裂地壳活跃,能量释放形成地震火山。"
        ],
        [
          "为什么成立",
          "板块内部相对稳定。"
        ],
        [
          "例子",
          "日本环太平洋带。"
        ],
        [
          "常见误解",
          "以为地震与板块无关。"
        ]
      ]
    },
    {
      "id": "dd-jg-04",
      "kpId": "jg05",
      "knowledgePointId": "jg05",
      "title": "以温定带以水定型",
      "formula": "",
      "definition": "先看最冷月均温定温度带,再看降水季节分配定气候类型。",
      "why": "气温降水共同决定气候。",
      "example": "地中海夏干冬雨。",
      "misconception": "只看降水判气候。",
      "secs": [
        [
          "定义",
          "先看最冷月均温定温度带,再看降水季节分配定气候类型。"
        ],
        [
          "为什么成立",
          "气温降水共同决定气候。"
        ],
        [
          "例子",
          "地中海夏干冬雨。"
        ],
        [
          "常见误解",
          "只看降水判气候。"
        ]
      ]
    },
    {
      "id": "dd-jg-05",
      "kpId": "jg08",
      "knowledgePointId": "jg08",
      "title": "季风是怎样形成的",
      "formula": "",
      "definition": "海陆热力差异使冬夏风向相反,夏季风带来降水。",
      "why": "陆地升温快海洋慢。",
      "example": "东亚季风显著。",
      "misconception": "以为季风全年同向。",
      "secs": [
        [
          "定义",
          "海陆热力差异使冬夏风向相反,夏季风带来降水。"
        ],
        [
          "为什么成立",
          "陆地升温快海洋慢。"
        ],
        [
          "例子",
          "东亚季风显著。"
        ],
        [
          "常见误解",
          "以为季风全年同向。"
        ]
      ]
    },
    {
      "id": "dd-jg-06",
      "kpId": "jg14",
      "knowledgePointId": "jg14",
      "title": "阶梯交界为什么水能丰富",
      "formula": "",
      "definition": "地势落差大水流急,水能资源集中。",
      "why": "落差与流量决定水能。",
      "example": "三峡位于阶梯交界。",
      "misconception": "以为平原水能最丰富。",
      "secs": [
        [
          "定义",
          "地势落差大水流急,水能资源集中。"
        ],
        [
          "为什么成立",
          "落差与流量决定水能。"
        ],
        [
          "例子",
          "三峡位于阶梯交界。"
        ],
        [
          "常见误解",
          "以为平原水能最丰富。"
        ]
      ]
    },
    {
      "id": "dd-jg-07",
      "kpId": "jg15",
      "knowledgePointId": "jg15",
      "title": "秦岭淮河的地理意义",
      "formula": "",
      "definition": "1月0℃线800毫米线,南北气候农业熟制分界。",
      "why": "水热条件南北差异。",
      "example": "南稻北麦。",
      "misconception": "混淆400毫米线。",
      "secs": [
        [
          "定义",
          "1月0℃线800毫米线,南北气候农业熟制分界。"
        ],
        [
          "为什么成立",
          "水热条件南北差异。"
        ],
        [
          "例子",
          "南稻北麦。"
        ],
        [
          "常见误解",
          "混淆400毫米线。"
        ]
      ]
    },
    {
      "id": "dd-jg-08",
      "kpId": "jg16",
      "knowledgePointId": "jg16",
      "title": "黄河地上河怎样形成",
      "formula": "",
      "definition": "中游水土流失泥沙入河,下游流速减慢淤积抬高河床。",
      "why": "治黄关键治沙。",
      "example": "开封段地上河。",
      "misconception": "以为下游侵蚀形成。",
      "secs": [
        [
          "定义",
          "中游水土流失泥沙入河,下游流速减慢淤积抬高河床。"
        ],
        [
          "为什么成立",
          "治黄关键治沙。"
        ],
        [
          "例子",
          "开封段地上河。"
        ],
        [
          "常见误解",
          "以为下游侵蚀形成。"
        ]
      ]
    },
    {
      "id": "dd-jg-09",
      "kpId": "jg18",
      "knowledgePointId": "jg18",
      "title": "南水北调为什么必要",
      "formula": "",
      "definition": "水资源南丰北缺,华北人口工农业集中缺水严重。",
      "why": "跨流域调水优化配置。",
      "example": "东中西三线。",
      "misconception": "以为北方水源充足。",
      "secs": [
        [
          "定义",
          "水资源南丰北缺,华北人口工农业集中缺水严重。"
        ],
        [
          "为什么成立",
          "跨流域调水优化配置。"
        ],
        [
          "例子",
          "东中西三线。"
        ],
        [
          "常见误解",
          "以为北方水源充足。"
        ]
      ]
    },
    {
      "id": "dd-jg-10",
      "kpId": "jg20",
      "knowledgePointId": "jg20",
      "title": "南稻北麦的原因",
      "formula": "",
      "definition": "南方水热充足水田种稻,北方降水少旱地种麦。",
      "why": "气候决定耕作制度。",
      "example": "鱼米之乡与华北麦田。",
      "misconception": "以为作物分布与气候无关。",
      "secs": [
        [
          "定义",
          "南方水热充足水田种稻,北方降水少旱地种麦。"
        ],
        [
          "为什么成立",
          "气候决定耕作制度。"
        ],
        [
          "例子",
          "鱼米之乡与华北麦田。"
        ],
        [
          "常见误解",
          "以为作物分布与气候无关。"
        ]
      ]
    },
    {
      "id": "dd-jg-11",
      "kpId": "jg21",
      "knowledgePointId": "jg21",
      "title": "西北干旱青藏高寒之别",
      "formula": "",
      "definition": "西北深居内陆降水少干旱,青藏海拔高气温低高寒。",
      "why": "成因不同特征不同。",
      "example": "荒漠与雪山。",
      "misconception": "把西北青藏特征混同。",
      "secs": [
        [
          "定义",
          "西北深居内陆降水少干旱,青藏海拔高气温低高寒。"
        ],
        [
          "为什么成立",
          "成因不同特征不同。"
        ],
        [
          "例子",
          "荒漠与雪山。"
        ],
        [
          "常见误解",
          "把西北青藏特征混同。"
        ]
      ]
    },
    {
      "id": "dd-jg-12",
      "kpId": "jg23",
      "knowledgePointId": "jg23",
      "title": "可持续发展三协调",
      "formula": "",
      "definition": "经济社会环境协调,满足当代不损害后代。",
      "why": "绿色发展长远之计。",
      "example": "生态旅游双赢。",
      "misconception": "只重经济忽视环境。",
      "secs": [
        [
          "定义",
          "经济社会环境协调,满足当代不损害后代。"
        ],
        [
          "为什么成立",
          "绿色发展长远之计。"
        ],
        [
          "例子",
          "生态旅游双赢。"
        ],
        [
          "常见误解",
          "只重经济忽视环境。"
        ]
      ]
    }
  ]
};
