// 初中历史题库:人教版目录对齐,内容自研,不复制教材原文。史实年代经逐条核对。
// choice 的 answer 为正确选项文本,answerIndex 为其下标。
export const JUNIOR_HISTORY = {
  "subject": "历史",
  "stage": "初中",
  "edition": "人教版目录对齐(自研内容,不复制教材原文)",
  "knowledgePoints": [
    {
      "id": "jh01",
      "name": "史前文明与文明起源",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "史前时期",
      "prerequisites": [],
      "prereqs": [],
      "summary": "元谋人约170万年前、北京人约70万—20万年前使用火与石器;河姆渡(长江下游,水稻,干栏式)与半坡(黄河中游,粟,半地穴式)标志原始农耕;炎帝黄帝为华夏始祖,禅让制到世袭制。",
      "formula": "",
      "examFreq": 3
    },
    {
      "id": "jh02",
      "name": "夏商周与分封宗法",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "夏商周时期",
      "prerequisites": [
        "jh01"
      ],
      "prereqs": [
        "jh01"
      ],
      "summary": "夏约公元前2070年建立,启开启世袭制;商约前1600年,甲骨文与青铜文明;西周前1046年,分封制与宗法制维护统治;东周前770年起春秋战国。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jh03",
      "name": "春秋战国变革与百家争鸣",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "夏商周时期",
      "prerequisites": [
        "jh02"
      ],
      "prereqs": [
        "jh02"
      ],
      "summary": "春秋前770—前476年、战国前475—前221年:铁农具牛耕推广,商鞅变法(前356年)使秦国强大;百家争鸣:儒道墨法等学派奠定思想基础。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh04",
      "name": "秦统一与中央集权",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "秦汉时期",
      "prerequisites": [
        "jh03"
      ],
      "prereqs": [
        "jh03"
      ],
      "summary": "公元前221年秦始皇统一六国,建立中央集权:皇帝制度、三公九卿、郡县制,统一文字货币度量衡,修长城;暴政引发陈胜吴广起义(前209年),秦亡于前207年。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh05",
      "name": "西汉巩固与丝绸之路",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "秦汉时期",
      "prerequisites": [
        "jh04"
      ],
      "prereqs": [
        "jh04"
      ],
      "summary": "西汉前202年建立,文景之治休养生息;汉武帝推恩令削藩、罢黜百家独尊儒术、盐铁官营;张骞前138年出使西域开辟丝绸之路;蔡伦105年改进造纸术。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh06",
      "name": "三国两晋南北朝与民族交融",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "三国两晋南北朝时期",
      "prerequisites": [
        "jh05"
      ],
      "prereqs": [
        "jh05"
      ],
      "summary": "220年曹丕建魏三国鼎立;266年西晋统一短暂;东晋南朝与北方十六国、北朝对峙;北魏孝文帝改革(494年迁都洛阳)促进民族交融;江南开发。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jh07",
      "name": "隋唐统一与制度创新",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "隋唐时期",
      "prerequisites": [
        "jh06"
      ],
      "prereqs": [
        "jh06"
      ],
      "summary": "581年隋建立,589年统一;大运河沟通南北;科举制创立于隋完善于唐;618年唐建立,贞观之治、开元盛世;三省六部制分工制衡。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh08",
      "name": "盛唐气象与安史之乱",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "隋唐时期",
      "prerequisites": [
        "jh07"
      ],
      "prereqs": [
        "jh07"
      ],
      "summary": "开元盛世经济繁荣、文化开放,长安为国际都市;玄奘西行、鉴真东渡;755年安史之乱使唐由盛转衰,藩镇割据,907年唐亡。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jh09",
      "name": "两宋政治与经济重心南移",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "辽宋夏金元时期",
      "prerequisites": [
        "jh08"
      ],
      "prereqs": [
        "jh08"
      ],
      "summary": "960年北宋建立,重文轻武、加强中央集权;澶渊之盟1005年;王安石变法1069年;1127年南宋建立;经济重心南移完成,商业繁荣、纸币交子出现。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh10",
      "name": "元朝统一与行省制度",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "辽宋夏金元时期",
      "prerequisites": [
        "jh09"
      ],
      "prereqs": [
        "jh09"
      ],
      "summary": "1271年忽必烈定国号元,1279年统一全国;行省制度为后世省级行政区划开端;宣政院管西藏,澎湖巡检司管台湾;民族融合与中外交流。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jh11",
      "name": "明清专制与统一多民族国家",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "明清时期",
      "prerequisites": [
        "jh10"
      ],
      "prereqs": [
        "jh10"
      ],
      "summary": "1368年明建立,废丞相设内阁,厂卫特务;郑和1405年下西洋;清军入关,康熙收复台湾(1683年)、平定三藩、抗击沙俄《尼布楚条约》1689年;雍正设军机处专制顶峰。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh12",
      "name": "明清经济文化与闭关锁国",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "明清时期",
      "prerequisites": [
        "jh11"
      ],
      "prereqs": [
        "jh11"
      ],
      "summary": "明清商品经济活跃、资本主义萌芽、市民文化繁荣(小说戏曲科技巨著);1757年清一口通商闭关锁国,使中国落后于世界潮流。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jh13",
      "name": "鸦片战争与近代开端",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中国开始沦为半殖民地半封建社会",
      "prerequisites": [
        "jh12"
      ],
      "prereqs": [
        "jh12"
      ],
      "summary": "1840—1842年鸦片战争,《南京条约》割香港岛、赔款、五口通商,中国开始沦为半殖民地半封建社会;1856—1860年第二次鸦片战争,火烧圆明园;太平天国运动。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh14",
      "name": "近代化探索:洋务戊戌辛亥",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "近代化的早期探索与民族危机的加剧",
      "prerequisites": [
        "jh13"
      ],
      "prereqs": [
        "jh13"
      ],
      "summary": "洋务运动1861年起学技术办企业建海军;甲午战争1894年《马关条约》割台湾;戊戌变法1898年学制度;辛亥革命1911年推翻清朝建立民国1912年。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh15",
      "name": "新文化运动五四与中共成立",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "新民主主义革命的开始",
      "prerequisites": [
        "jh14"
      ],
      "prereqs": [
        "jh14"
      ],
      "summary": "1915年新文化运动提倡民主科学;1919年五四运动是新民主主义革命开端;1921年中共一大召开,中国共产党诞生,革命面貌焕然一新。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh16",
      "name": "国共合作北伐与长征",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "从国共合作到国共对立",
      "prerequisites": [
        "jh15"
      ],
      "prereqs": [
        "jh15"
      ],
      "summary": "1924年国共第一次合作,1926年北伐;1927年南昌起义秋收起义创建红军;1934—1936年长征,1935年遵义会议转危为安;1936年西安事变和平解决。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh17",
      "name": "抗日战争",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "中华民族的抗日战争",
      "prerequisites": [
        "jh16"
      ],
      "prereqs": [
        "jh16"
      ],
      "summary": "1931年九一八事变,1937年七七事变全面抗战;国共第二次合作,平型关台儿庄百团大战;南京大屠杀;1945年9月2日日本签署投降书,抗战胜利。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh18",
      "name": "解放战争与新中国成立",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "人民解放战争",
      "prerequisites": [
        "jh17"
      ],
      "prereqs": [
        "jh17"
      ],
      "summary": "1946年全面内战爆发;1948—1949年三大战役消灭国民党主力;1949年4月渡江战役解放南京;1949年10月1日中华人民共和国成立,中国人民站起来了。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh19",
      "name": "社会主义建设与改革开放",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "社会主义制度的建立与改革开放",
      "prerequisites": [
        "jh18"
      ],
      "prereqs": [
        "jh18"
      ],
      "summary": "1950—1952年土地改革,1953—1957年一五计划,1956年三大改造完成社会主义制度确立;1958年大跃进、1966—1976年文革教训;1978年十一届三中全会改革开放,1992年南方谈话,新时代全面建成小康社会。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh20",
      "name": "古代文明与希腊罗马",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "古代亚非文明与欧洲文明",
      "prerequisites": [
        "jh02"
      ],
      "prereqs": [
        "jh02"
      ],
      "summary": "四大文明古国:古埃及尼罗河、古巴比伦两河流域汉谟拉比法典、古印度、古代中国;希腊雅典民主政治,罗马法与帝国,476年西罗马帝国灭亡。",
      "formula": "",
      "examFreq": 4
    },
    {
      "id": "jh21",
      "name": "文艺复兴与新航路开辟",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "封建时代的欧洲与步入近代",
      "prerequisites": [
        "jh20"
      ],
      "prereqs": [
        "jh20"
      ],
      "summary": "14—16世纪文艺复兴弘扬人文主义;1488年迪亚士达好望角,1492年哥伦布达美洲,1498年达伽马达印度,1519—1522年麦哲伦船队环球航行,世界开始连成整体。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh22",
      "name": "资本主义制度确立与工业革命",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "资本主义制度的初步确立与工业革命",
      "prerequisites": [
        "jh21"
      ],
      "prereqs": [
        "jh21"
      ],
      "summary": "1640年英国资产阶级革命,1689年《权利法案》君主立宪;1776年美国独立宣言,1787年宪法;1789年法国大革命《人权宣言》;工业革命1765年珍妮机,蒸汽机铁路,英国率先完成。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh23",
      "name": "一战与十月革命",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第一次世界大战和战后初期的世界",
      "prerequisites": [
        "jh22"
      ],
      "prereqs": [
        "jh22"
      ],
      "summary": "1914—1918年第一次世界大战,同盟国协约国两大集团,1919年巴黎和会《凡尔赛条约》;1917年俄国十月革命建立第一个社会主义国家;1929—1933年经济大危机。",
      "formula": "",
      "examFreq": 5
    },
    {
      "id": "jh24",
      "name": "二战冷战与世界格局",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第二次世界大战和战后世界的变化",
      "prerequisites": [
        "jh23"
      ],
      "prereqs": [
        "jh23"
      ],
      "summary": "1939—1945年二战,1942—1943年斯大林格勒战役转折,1945年联合国成立;1947年杜鲁门主义冷战开始,1949年北约1955年华约;1991年苏联解体冷战结束,世界多极化趋势。",
      "formula": "",
      "examFreq": 5
    }
  ],
  "questions": [
    {
      "id": "jh-q001",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国境内目前已确认的最早古人类是（　）",
      "explanation": "元谋人距今约170万年,是我国境内目前已确认的最早古人类。",
      "rootCauseHint": "混淆元谋人与北京人年代。",
      "options": [
        "元谋人",
        "北京人",
        "山顶洞人",
        "半坡人"
      ],
      "answer": "元谋人",
      "answerIndex": 0
    },
    {
      "id": "jh-q002",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "type": "choice",
      "difficulty": 1,
      "stem": "河姆渡居民与半坡居民的共同点是（　）",
      "explanation": "河姆渡种水稻住干栏,半坡种粟住半地穴,共同点是原始农耕与定居。",
      "rootCauseHint": "把两地作物与房屋张冠李戴。",
      "options": [
        "都种植水稻",
        "都住干栏式房屋",
        "都使用铁器",
        "都从事原始农耕并定居"
      ],
      "answer": "都从事原始农耕并定居",
      "answerIndex": 3
    },
    {
      "id": "jh-q003",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "type": "choice",
      "difficulty": 2,
      "stem": "北京人使用天然火的意义主要是（　）",
      "explanation": "火的使用改善生活并促进人类进化。",
      "rootCauseHint": "把后世技术提前到旧石器时代。",
      "options": [
        "烧制瓷器",
        "发电照明",
        "驱寒照明、烧烤食物,促进体质与脑发育",
        "冶炼青铜"
      ],
      "answer": "驱寒照明、烧烤食物,促进体质与脑发育",
      "answerIndex": 2
    },
    {
      "id": "jh-q004",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "type": "fill",
      "difficulty": 2,
      "stem": "半坡遗址位于____流域,主要种植的粮食作物是粟。",
      "explanation": "半坡在黄河中游,河姆渡在长江下游,南北农耕各有代表。",
      "rootCauseHint": "南北遗址位置混淆。",
      "options": [],
      "answer": "黄河(中游)"
    },
    {
      "id": "jh-q005",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:河姆渡出土稻谷与干栏式建筑遗迹,半坡出土粟与半地穴房屋。请说明自然环境对原始农耕的影响。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "材料题要把气候地形与作物房屋对应。",
      "options": [],
      "answer": "南方温暖湿润多水,适合水稻,干栏式防潮防兽;北方黄土疏松、气候较干,适合粟,半地穴保暖。因地制宜是原始农耕的特点,也奠定南稻北粟格局。"
    },
    {
      "id": "jh-q006",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国历史上第一个王朝是（　）",
      "explanation": "约公元前2070年禹建立夏朝,是我国第一个王朝。",
      "rootCauseHint": "王朝顺序混淆。",
      "options": [
        "商朝",
        "西周",
        "秦朝",
        "夏朝"
      ],
      "answer": "夏朝",
      "answerIndex": 3
    },
    {
      "id": "jh-q007",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "type": "choice",
      "difficulty": 2,
      "stem": "西周分封制的主要目的是（　）",
      "explanation": "分封诸侯拱卫王室,扩大统治区域。",
      "rootCauseHint": "混淆分封与郡县。",
      "options": [
        "实行郡县",
        "发展商业",
        "巩固统治,开发边远地区",
        "废除贵族"
      ],
      "answer": "巩固统治,开发边远地区",
      "answerIndex": 2
    },
    {
      "id": "jh-q008",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "type": "choice",
      "difficulty": 2,
      "stem": "甲骨文的发现主要证明商朝（　）",
      "explanation": "甲骨文是商朝文字,我国有文字可考历史从商朝开始。",
      "rootCauseHint": "把后世发明提前。",
      "options": [
        "统一了文字",
        "已有比较成熟的文字",
        "发明了造纸术",
        "实行科举制"
      ],
      "answer": "已有比较成熟的文字",
      "answerIndex": 1
    },
    {
      "id": "jh-q009",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "type": "fill",
      "difficulty": 1,
      "stem": "西周建立于公元前____年,都城镐京。",
      "explanation": "公元前1046年武王伐纣灭商建周。",
      "rootCauseHint": "年代记忆。",
      "options": [],
      "answer": "1046"
    },
    {
      "id": "jh-q010",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:周天子把土地人民分给亲属功臣,诸侯定期朝贡并服从调兵。请分析分封制的作用与隐患。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题兼顾积极作用与后期弊端。",
      "options": [],
      "answer": "作用:扩大统治、巩固王权、传播文化;隐患:诸侯势力坐大后王权衰微,春秋战国诸侯争霸,分封制逐步瓦解。"
    },
    {
      "id": "jh-q011",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "type": "choice",
      "difficulty": 1,
      "stem": "商鞅变法开始于（　）",
      "explanation": "公元前356年商鞅在秦孝公支持下变法。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "公元前1046年",
        "公元前770年",
        "公元前356年",
        "公元前221年"
      ],
      "answer": "公元前356年",
      "answerIndex": 2
    },
    {
      "id": "jh-q012",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "type": "choice",
      "difficulty": 2,
      "stem": "春秋战国生产力发展的标志是（　）",
      "explanation": "铁器牛耕提高生产力,推动社会变革。",
      "rootCauseHint": "时代标志错位。",
      "options": [
        "造纸术发明",
        "铁农具和牛耕推广",
        "青铜器出现",
        "甲骨文使用"
      ],
      "answer": "铁农具和牛耕推广",
      "answerIndex": 1
    },
    {
      "id": "jh-q013",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "type": "choice",
      "difficulty": 2,
      "stem": "主张'仁政'、反对苛政的思想家是（　）",
      "explanation": "孟子主张仁政民贵君轻;韩非法家,墨子兼爱非攻,老子无为。",
      "rootCauseHint": "学派主张混淆。",
      "options": [
        "孟子",
        "韩非子",
        "墨子",
        "老子"
      ],
      "answer": "孟子",
      "answerIndex": 0
    },
    {
      "id": "jh-q014",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "type": "fill",
      "difficulty": 2,
      "stem": "百家争鸣中,主张以法治国、中央集权的学派是____家。",
      "explanation": "法家代表韩非主张法治与君主专制中央集权。",
      "rootCauseHint": "学派辨析。",
      "options": [],
      "answer": "法"
    },
    {
      "id": "jh-q015",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:商鞅变法奖励耕战、废除世卿世禄、推行县制。请分析其对秦国的影响。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "材料题逐条对应措施与效果。",
      "options": [],
      "answer": "奖励耕战增强经济军事实力;废除世袭特权打击旧贵族;县制加强中央集权。变法使秦国富强,为后来统一六国奠定基础。"
    },
    {
      "id": "jh-q016",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "type": "choice",
      "difficulty": 1,
      "stem": "秦统一六国的时间是（　）",
      "explanation": "公元前221年秦王嬴政统一六国建立秦朝。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "公元前202年",
        "公元前221年",
        "公元前356年",
        "公元前207年"
      ],
      "answer": "公元前221年",
      "answerIndex": 1
    },
    {
      "id": "jh-q017",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "type": "choice",
      "difficulty": 2,
      "stem": "秦朝在地方实行的制度是（　）",
      "explanation": "秦废分封行郡县,官员由中央任免。",
      "rootCauseHint": "地方制度时代错位。",
      "options": [
        "郡县制",
        "分封制",
        "行省制",
        "三省六部制"
      ],
      "answer": "郡县制",
      "answerIndex": 0
    },
    {
      "id": "jh-q018",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "type": "choice",
      "difficulty": 2,
      "stem": "秦统一文字的标准字体是（　）",
      "explanation": "秦以小篆为标准字体,后隶书流行。",
      "rootCauseHint": "字体演变混淆。",
      "options": [
        "甲骨文",
        "楷书",
        "隶书",
        "小篆"
      ],
      "answer": "小篆",
      "answerIndex": 3
    },
    {
      "id": "jh-q019",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "type": "fill",
      "difficulty": 1,
      "stem": "中国历史上第一次农民大起义是公元前209年的____起义。",
      "explanation": "陈胜吴广起义揭开反秦序幕。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "陈胜、吴广"
    },
    {
      "id": "jh-q020",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:秦统一货币、度量衡、文字,修驰道长城,但徭役繁重、刑罚严酷。请评价秦始皇。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "评价题用功过两分法。",
      "options": [],
      "answer": "功:结束分裂、建立中央集权、统一制度促进交流;过:暴政加重人民负担导致速亡。评价历史人物要一分为二、看主流与影响。"
    },
    {
      "id": "jh-q021",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "type": "choice",
      "difficulty": 1,
      "stem": "张骞第一次出使西域的时间是（　）",
      "explanation": "前138年张骞首使西域,前119年第二次出使。",
      "rootCauseHint": "两次出使年代混淆。",
      "options": [
        "公元前138年",
        "公元前119年",
        "公元前202年",
        "公元105年"
      ],
      "answer": "公元前138年",
      "answerIndex": 0
    },
    {
      "id": "jh-q022",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "type": "choice",
      "difficulty": 2,
      "stem": "汉武帝削弱诸侯王势力的措施是（　）",
      "explanation": "推恩令使诸侯国越分越小,加强中央集权。",
      "rootCauseHint": "措施与目的对应。",
      "options": [
        "分封制",
        "郡县制",
        "科举制",
        "推恩令"
      ],
      "answer": "推恩令",
      "answerIndex": 3
    },
    {
      "id": "jh-q023",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "type": "choice",
      "difficulty": 2,
      "stem": "'罢黜百家,独尊儒术'的影响是（　）",
      "explanation": "董仲舒建议使儒学成为封建正统思想。",
      "rootCauseHint": "思想政策影响。",
      "options": [
        "佛教传入中国",
        "科举制创立",
        "儒学成为正统思想",
        "百家争鸣再现"
      ],
      "answer": "儒学成为正统思想",
      "answerIndex": 2
    },
    {
      "id": "jh-q024",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "type": "fill",
      "difficulty": 2,
      "stem": "东汉蔡伦于公元____年改进造纸术,纸逐渐成为主要书写材料。",
      "explanation": "105年蔡伦改进造纸工艺,史称蔡侯纸。",
      "rootCauseHint": "年代记忆。",
      "options": [],
      "answer": "105"
    },
    {
      "id": "jh-q025",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:丝绸之路把中国丝绸瓷器运往西方,葡萄苜蓿等传入中国。请说明其历史意义。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题兼顾商贸文化与政治意义。",
      "options": [],
      "answer": "丝绸之路是古代东西方商贸与文化交流通道,促进经济文化交流与民族交融,张骞通西域也加强西汉与西域联系,西域都护设置标志纳入版图。"
    },
    {
      "id": "jh-q026",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "type": "choice",
      "difficulty": 1,
      "stem": "三国鼎立局面形成于（　）",
      "explanation": "220年魏、221年蜀、229年吴,三国鼎立。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "221年秦统一",
        "618年唐建立",
        "960年北宋建立",
        "220—229年魏蜀吴相继建立"
      ],
      "answer": "220—229年魏蜀吴相继建立",
      "answerIndex": 3
    },
    {
      "id": "jh-q027",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "type": "choice",
      "difficulty": 2,
      "stem": "北魏孝文帝改革的主要作用是（　）",
      "explanation": "迁都洛阳、汉化政策推动民族交融。",
      "rootCauseHint": "改革作用定位。",
      "options": [
        "废除科举",
        "开辟丝绸之路",
        "促进北方民族交融与封建化",
        "统一全国"
      ],
      "answer": "促进北方民族交融与封建化",
      "answerIndex": 2
    },
    {
      "id": "jh-q028",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "type": "choice",
      "difficulty": 2,
      "stem": "江南地区得到开发的主要原因是（　）",
      "explanation": "永嘉之乱后人口南迁促进江南开发。",
      "rootCauseHint": "因果分析。",
      "options": [
        "气候突然变暖",
        "北方人口南迁带来劳动力与技术",
        "江南自古富庶无需开发",
        "朝廷禁止北方耕作"
      ],
      "answer": "北方人口南迁带来劳动力与技术",
      "answerIndex": 1
    },
    {
      "id": "jh-q029",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "type": "fill",
      "difficulty": 2,
      "stem": "公元383年,东晋在____之战中以少胜多击败前秦。",
      "explanation": "淝水之战前秦瓦解,北方再度分裂。",
      "rootCauseHint": "战役记忆。",
      "options": [],
      "answer": "淝水"
    },
    {
      "id": "jh-q030",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:孝文帝要求鲜卑贵族改汉姓、穿汉服、说汉语、与汉人通婚。请分析其影响。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "材料题落点:民族交融。",
      "options": [],
      "answer": "汉化改革促进鲜卑族与汉族交融,增强北魏实力,推动北方经济恢复与文化发展,为隋唐统一与繁荣奠定基础。"
    },
    {
      "id": "jh-q031",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "type": "choice",
      "difficulty": 1,
      "stem": "隋朝统一全国的时间是（　）",
      "explanation": "581年隋建立,589年灭陈统一全国。",
      "rootCauseHint": "建国与统一混淆。",
      "options": [
        "618年",
        "626年",
        "589年",
        "581年"
      ],
      "answer": "589年",
      "answerIndex": 2
    },
    {
      "id": "jh-q032",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "type": "choice",
      "difficulty": 2,
      "stem": "科举制的创立者与完善者分别是（　）",
      "explanation": "隋炀帝设进士科标志科举诞生,唐代完善。",
      "rootCauseHint": "制度源流混淆。",
      "options": [
        "明太祖创立,清康熙完善",
        "隋炀帝创立进士科,唐太宗武则天完善",
        "秦始皇创立,汉武帝完善",
        "唐太宗创立,宋太祖完善"
      ],
      "answer": "隋炀帝创立进士科,唐太宗武则天完善",
      "answerIndex": 1
    },
    {
      "id": "jh-q033",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "type": "choice",
      "difficulty": 2,
      "stem": "三省六部制中负责审议的是（　）",
      "explanation": "中书决策、门下审议、尚书执行。",
      "rootCauseHint": "三省分工混淆。",
      "options": [
        "门下省",
        "中书省",
        "尚书省",
        "吏部"
      ],
      "answer": "门下省",
      "answerIndex": 0
    },
    {
      "id": "jh-q034",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "type": "fill",
      "difficulty": 1,
      "stem": "唐朝建立于公元____年,开国皇帝是唐高祖李渊。",
      "explanation": "618年李渊建唐,626年李世民即位开贞观之治。",
      "rootCauseHint": "年代记忆。",
      "options": [],
      "answer": "618"
    },
    {
      "id": "jh-q035",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:隋大运河以洛阳为中心,北达涿郡南至余杭。请说明其作用与代价。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "评价题两分法。",
      "options": [],
      "answer": "作用:沟通南北交通、促进经济文化交流与国家统一;代价:征发大量民力,加重负担,加速隋亡。评价工程要兼顾长远效益与当时代价。"
    },
    {
      "id": "jh-q036",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "type": "choice",
      "difficulty": 1,
      "stem": "安史之乱爆发于（　）",
      "explanation": "755年安禄山史思明叛乱,唐由盛转衰。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "960年",
        "755年",
        "618年",
        "907年"
      ],
      "answer": "755年",
      "answerIndex": 1
    },
    {
      "id": "jh-q037",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "type": "choice",
      "difficulty": 2,
      "stem": "玄奘西行的主要贡献是（　）",
      "explanation": "玄奘赴天竺取经,著《大唐西域记》。",
      "rootCauseHint": "人物事迹对应。",
      "options": [
        "促进中印文化交流,带回佛经并翻译",
        "开辟海上丝绸之路",
        "传播伊斯兰教",
        "引进玉米"
      ],
      "answer": "促进中印文化交流,带回佛经并翻译",
      "answerIndex": 0
    },
    {
      "id": "jh-q038",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "type": "choice",
      "difficulty": 2,
      "stem": "唐朝对外开放的表现是（　）",
      "explanation": "唐朝开放包容,中外交流频繁。",
      "rootCauseHint": "时代特征判断。",
      "options": [
        "闭关锁国只开一口",
        "禁止外国人入境",
        "只与日本交往",
        "长安汇聚各国商人留学生,兼容并包"
      ],
      "answer": "长安汇聚各国商人留学生,兼容并包",
      "answerIndex": 3
    },
    {
      "id": "jh-q039",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "type": "fill",
      "difficulty": 2,
      "stem": "鉴真东渡日本传播佛教与唐文化,体现唐朝____的对外政策。",
      "explanation": "鉴真六次东渡终抵日本。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "开放(兼容并包)"
    },
    {
      "id": "jh-q040",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:开元年间长安人口百万、胡商云集;安史之乱后藩镇林立、中央式微。请分析唐朝盛衰转折原因。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题分盛因与衰因。",
      "options": [],
      "answer": "盛:政治清明、经济繁荣、开放包容;衰:玄宗后期怠政、节度使权力过大、安史之乱破坏经济并形成藩镇割据,中央集权削弱直至灭亡。"
    },
    {
      "id": "jh-q041",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "type": "choice",
      "difficulty": 1,
      "stem": "北宋建立的时间与建立者是（　）",
      "explanation": "960年赵匡胤陈桥兵变建立北宋。",
      "rootCauseHint": "年代人物对应。",
      "options": [
        "960年赵匡胤",
        "1127年赵构",
        "1271年忽必烈",
        "1368年朱元璋"
      ],
      "answer": "960年赵匡胤",
      "answerIndex": 0
    },
    {
      "id": "jh-q042",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "type": "choice",
      "difficulty": 2,
      "stem": "北宋加强中央集权的措施包括（　）",
      "explanation": "宋初收兵权、派文官、设通判加强集权。",
      "rootCauseHint": "措施时代对应。",
      "options": [
        "分封诸侯",
        "废除科举",
        "实行行省制",
        "杯酒释兵权、重文轻武、文官任知州"
      ],
      "answer": "杯酒释兵权、重文轻武、文官任知州",
      "answerIndex": 3
    },
    {
      "id": "jh-q043",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "type": "choice",
      "difficulty": 2,
      "stem": "我国经济重心南移完成于（　）",
      "explanation": "南宋时南方经济超过北方,重心南移完成。",
      "rootCauseHint": "经济格局演变。",
      "options": [
        "西汉时期",
        "明朝中期",
        "南宋时期",
        "唐朝前期"
      ],
      "answer": "南宋时期",
      "answerIndex": 2
    },
    {
      "id": "jh-q044",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "type": "fill",
      "difficulty": 2,
      "stem": "世界上最早的纸币是北宋四川地区出现的____。",
      "explanation": "交子是世界最早纸币。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "交子"
    },
    {
      "id": "jh-q045",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:北宋商业繁荣、城市夜市兴盛,但军费开支大、积贫积弱。请分析其成因。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓制度与经济两面。",
      "options": [],
      "answer": "重文轻武与加强集权造成冗官冗兵冗费,财政负担重、军队战斗力弱;商品经济发达带来繁荣,形成富而不强的局面,王安石变法试图富国强兵。"
    },
    {
      "id": "jh-q046",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "type": "choice",
      "difficulty": 1,
      "stem": "元朝统一全国的时间是（　）",
      "explanation": "1271年建元,1279年崖山之战灭南宋完成统一。",
      "rootCauseHint": "建国与统一混淆。",
      "options": [
        "1271年",
        "1276年",
        "1368年",
        "1279年"
      ],
      "answer": "1279年",
      "answerIndex": 3
    },
    {
      "id": "jh-q047",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "type": "choice",
      "difficulty": 2,
      "stem": "元朝在地方实行的制度是（　）",
      "explanation": "行省是元朝地方最高行政机构,影响至今。",
      "rootCauseHint": "地方制度源流。",
      "options": [
        "分封制",
        "三省六部制",
        "行省制度",
        "郡县制"
      ],
      "answer": "行省制度",
      "answerIndex": 2
    },
    {
      "id": "jh-q048",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "type": "choice",
      "difficulty": 2,
      "stem": "元朝管理西藏的机构是（　）",
      "explanation": "宣政院管西藏,澎湖巡检司管台湾。",
      "rootCauseHint": "边疆机构混淆。",
      "options": [
        "都护府",
        "宣政院",
        "澎湖巡检司",
        "理藩院"
      ],
      "answer": "宣政院",
      "answerIndex": 1
    },
    {
      "id": "jh-q049",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "type": "fill",
      "difficulty": 1,
      "stem": "元朝的建立者是____,他定都大都(今北京)。",
      "explanation": "忽必烈1271年定国号元。",
      "rootCauseHint": "人物记忆。",
      "options": [],
      "answer": "忽必烈"
    },
    {
      "id": "jh-q050",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:元朝疆域空前辽阔,设行省、驿站,马可·波罗来华。请说明元朝的历史地位。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题兼顾统一制度交流。",
      "options": [],
      "answer": "元朝结束分裂、疆域辽阔,行省制加强中央对地方管理,驿站促进交流,中外往来频繁,促进民族交融与统一多民族国家发展。"
    },
    {
      "id": "jh-q051",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "type": "choice",
      "difficulty": 1,
      "stem": "明朝废除丞相制度的皇帝是（　）",
      "explanation": "1380年朱元璋废丞相,皇权加强。",
      "rootCauseHint": "人物措施对应。",
      "options": [
        "清康熙帝",
        "唐太宗",
        "明太祖朱元璋",
        "明成祖朱棣"
      ],
      "answer": "明太祖朱元璋",
      "answerIndex": 2
    },
    {
      "id": "jh-q052",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "type": "choice",
      "difficulty": 2,
      "stem": "郑和下西洋开始于（　）",
      "explanation": "1405年郑和首下西洋,前后七次。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "1840年",
        "1405年",
        "1368年",
        "1662年"
      ],
      "answer": "1405年",
      "answerIndex": 1
    },
    {
      "id": "jh-q053",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "type": "choice",
      "difficulty": 2,
      "stem": "清朝设立军机处的影响是（　）",
      "explanation": "雍正设军机处,皇权高度集中。",
      "rootCauseHint": "制度影响。",
      "options": [
        "君主专制达到顶峰",
        "丞相权力扩大",
        "地方割据形成",
        "科举废除"
      ],
      "answer": "君主专制达到顶峰",
      "answerIndex": 0
    },
    {
      "id": "jh-q054",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "type": "fill",
      "difficulty": 2,
      "stem": "1662年____收复台湾,1683年清朝统一台湾设台湾府。",
      "explanation": "郑成功驱逐荷兰殖民者收复台湾。",
      "rootCauseHint": "人物史实。",
      "options": [],
      "answer": "郑成功"
    },
    {
      "id": "jh-q055",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:康熙平三藩、收台湾、签《尼布楚条约》、册封达赖班禅。请说明其贡献。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题归纳统一与边疆治理。",
      "options": [],
      "answer": "康熙维护国家统一与领土完整,加强对边疆管理,巩固统一多民族国家,为康乾盛世奠定基础。"
    },
    {
      "id": "jh-q056",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "type": "choice",
      "difficulty": 1,
      "stem": "清朝实行闭关锁国政策的标志是（　）",
      "explanation": "1757年乾隆下令一口通商,闭关锁国。",
      "rootCauseHint": "政策标志。",
      "options": [
        "玄奘西行",
        "1757年只开广州一口通商",
        "郑和下西洋",
        "张骞通西域"
      ],
      "answer": "1757年只开广州一口通商",
      "answerIndex": 1
    },
    {
      "id": "jh-q057",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "type": "choice",
      "difficulty": 2,
      "stem": "明清时期出现的经济新现象是（　）",
      "explanation": "手工工场雇佣劳动标志资本主义萌芽。",
      "rootCauseHint": "经济形态判断。",
      "options": [
        "资本主义萌芽",
        "机器大工业",
        "计划经济",
        "股份公司遍地"
      ],
      "answer": "资本主义萌芽",
      "answerIndex": 0
    },
    {
      "id": "jh-q058",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列属于明清科技文化成就的是（　）",
      "explanation": "李时珍宋应星著作是明代科技巨著。",
      "rootCauseHint": "成就时代对应。",
      "options": [
        "《史记》",
        "甲骨文",
        "活字印刷发明",
        "《本草纲目》《天工开物》"
      ],
      "answer": "《本草纲目》《天工开物》",
      "answerIndex": 3
    },
    {
      "id": "jh-q059",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "type": "fill",
      "difficulty": 1,
      "stem": "明清小说繁荣,《红楼梦》的作者是____。",
      "explanation": "《红楼梦》是古典小说巅峰。",
      "rootCauseHint": "文学常识。",
      "options": [],
      "answer": "曹雪芹"
    },
    {
      "id": "jh-q060",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:18世纪英国工业革命蓬勃发展,清朝却限制对外贸易。请分析闭关锁国的危害。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓危害与根源。",
      "options": [],
      "answer": "闭关锁国使中国与世隔绝,错失学习先进科技制度机会,经济科技落后于西方,为近代被动挨打埋下隐患;自给自足小农经济是其根源。"
    },
    {
      "id": "jh-q061",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "type": "choice",
      "difficulty": 1,
      "stem": "鸦片战争爆发的时间是（　）",
      "explanation": "1840年英国发动鸦片战争。",
      "rootCauseHint": "近代战争年代。",
      "options": [
        "1840年",
        "1856年",
        "1894年",
        "1900年"
      ],
      "answer": "1840年",
      "answerIndex": 0
    },
    {
      "id": "jh-q062",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "type": "choice",
      "difficulty": 2,
      "stem": "《南京条约》的内容不包括（　）",
      "explanation": "割台湾是《马关条约》内容。",
      "rootCauseHint": "条约内容混淆。",
      "options": [
        "割香港岛",
        "赔款2100万银元",
        "开放五口通商",
        "割让台湾"
      ],
      "answer": "割让台湾",
      "answerIndex": 3
    },
    {
      "id": "jh-q063",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "type": "choice",
      "difficulty": 2,
      "stem": "鸦片战争的影响是（　）",
      "explanation": "鸦片战争是近代史开端,社会性质开始改变。",
      "rootCauseHint": "影响程度判断。",
      "options": [
        "清朝灭亡",
        "中国实现近代化",
        "中国开始沦为半殖民地半封建社会",
        "中国完全沦为殖民地"
      ],
      "answer": "中国开始沦为半殖民地半封建社会",
      "answerIndex": 2
    },
    {
      "id": "jh-q064",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "type": "fill",
      "difficulty": 1,
      "stem": "虎门销烟的民族英雄是____,时间为1839年。",
      "explanation": "林则徐虎门销烟维护民族利益。",
      "rootCauseHint": "人物史实。",
      "options": [],
      "answer": "林则徐"
    },
    {
      "id": "jh-q065",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:战前中国闭关锁国、军备落后;战后被迫开放通商口岸。请分析鸦片战争爆发原因与教训。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题分根本与直接原因。",
      "options": [],
      "answer": "根本原因:英国工业革命后需市场原料,蓄意打开中国市场;直接原因:林则徐禁烟。教训:落后就要挨打,必须改革开放、增强国力。"
    },
    {
      "id": "jh-q066",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "type": "choice",
      "difficulty": 1,
      "stem": "洋务运动的口号是（　）",
      "explanation": "洋务派以自强求富办军事民用工业。",
      "rootCauseHint": "口号对应。",
      "options": [
        "民主、科学",
        "振兴中华",
        "实业救国",
        "自强、求富"
      ],
      "answer": "自强、求富",
      "answerIndex": 3
    },
    {
      "id": "jh-q067",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "type": "choice",
      "difficulty": 2,
      "stem": "甲午战争后签订的条约是（　）",
      "explanation": "1895年《马关条约》割台湾澎湖,赔款2亿两。",
      "rootCauseHint": "条约对应。",
      "options": [
        "《辛丑条约》",
        "《北京条约》",
        "《马关条约》",
        "《南京条约》"
      ],
      "answer": "《马关条约》",
      "answerIndex": 2
    },
    {
      "id": "jh-q068",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "type": "choice",
      "difficulty": 2,
      "stem": "辛亥革命的历史意义是（　）",
      "explanation": "辛亥革命结束帝制建立民国,但未改变社会性质。",
      "rootCauseHint": "意义与局限。",
      "options": [
        "实现民族独立",
        "推翻清朝统治,结束两千多年君主专制",
        "完成反帝反封建任务",
        "建立社会主义制度"
      ],
      "answer": "推翻清朝统治,结束两千多年君主专制",
      "answerIndex": 1
    },
    {
      "id": "jh-q069",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "type": "fill",
      "difficulty": 1,
      "stem": "中华民国成立于1912年1月1日,临时大总统是____。",
      "explanation": "孙中山在南京就任临时大总统。",
      "rootCauseHint": "人物史实。",
      "options": [],
      "answer": "孙中山"
    },
    {
      "id": "jh-q070",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较洋务运动、戊戌变法、辛亥革命的探索层次与共同局限。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "比较题抓层次与局限。",
      "options": [],
      "answer": "洋务学技术、戊戌学制度、辛亥推翻帝制,层次逐步深入;共同局限:未触动或未完成反帝反封建根本任务,民族资产阶级力量弱小,中国仍半殖民地半封建。"
    },
    {
      "id": "jh-q071",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "type": "choice",
      "difficulty": 1,
      "stem": "五四运动爆发的时间与导火线是（　）",
      "explanation": "1919年巴黎和会将山东权益转给日本引发五四运动。",
      "rootCauseHint": "时间导火线对应。",
      "options": [
        "1921年,中共成立",
        "1924年,国共合作",
        "1919年,巴黎和会中国外交失败",
        "1915年,袁世凯称帝"
      ],
      "answer": "1919年,巴黎和会中国外交失败",
      "answerIndex": 2
    },
    {
      "id": "jh-q072",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "type": "choice",
      "difficulty": 2,
      "stem": "五四运动的历史意义是（　）",
      "explanation": "五四是彻底反帝反封建爱国运动,新民主主义革命开端。",
      "rootCauseHint": "意义定位。",
      "options": [
        "结束抗战",
        "新民主主义革命的开端,工人阶级登上政治舞台",
        "推翻清朝",
        "建立新中国"
      ],
      "answer": "新民主主义革命的开端,工人阶级登上政治舞台",
      "answerIndex": 1
    },
    {
      "id": "jh-q073",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "type": "choice",
      "difficulty": 2,
      "stem": "中国共产党第一次全国代表大会召开于（　）",
      "explanation": "1921年7月中共一大在上海召开后转嘉兴。",
      "rootCauseHint": "地点时间对应。",
      "options": [
        "1921年上海(后转嘉兴南湖)",
        "1919年北京",
        "1924年广州",
        "1927年南昌"
      ],
      "answer": "1921年上海(后转嘉兴南湖)",
      "answerIndex": 0
    },
    {
      "id": "jh-q074",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "type": "fill",
      "difficulty": 1,
      "stem": "新文化运动的两面旗帜是____与科学。",
      "explanation": "民主科学即德先生赛先生。",
      "rootCauseHint": "概念记忆。",
      "options": [],
      "answer": "民主"
    },
    {
      "id": "jh-q075",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:五四学生高呼'外争主权,内除国贼',工人罢工声援,北洋政府被迫释放学生拒签和约。请分析五四运动性质与影响。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓性质力量影响。",
      "options": [],
      "answer": "五四是彻底反帝反封建爱国运动,青年学生先锋、工人阶级主力,促进马克思主义传播与中共诞生,是新民主主义革命开端。"
    },
    {
      "id": "jh-q076",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "type": "choice",
      "difficulty": 1,
      "stem": "北伐战争开始的时间是（　）",
      "explanation": "1926年国民革命军誓师北伐。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "1934年",
        "1926年",
        "1924年",
        "1927年"
      ],
      "answer": "1926年",
      "answerIndex": 1
    },
    {
      "id": "jh-q077",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "type": "choice",
      "difficulty": 2,
      "stem": "遵义会议的历史意义是（　）",
      "explanation": "1935年遵义会议挽救党与红军。",
      "rootCauseHint": "会议意义。",
      "options": [
        "确立毛泽东领导地位,党生死攸关转折点",
        "宣布长征开始",
        "建立抗日民族统一战线",
        "推翻国民政府"
      ],
      "answer": "确立毛泽东领导地位,党生死攸关转折点",
      "answerIndex": 0
    },
    {
      "id": "jh-q078",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "type": "choice",
      "difficulty": 2,
      "stem": "南昌起义的意义是（　）",
      "explanation": "1927年8月1日南昌起义建军开端。",
      "rootCauseHint": "起义意义区分。",
      "options": [
        "建立第一个农村革命根据地",
        "长征胜利",
        "抗战开始",
        "打响武装反抗国民党反动派第一枪"
      ],
      "answer": "打响武装反抗国民党反动派第一枪",
      "answerIndex": 3
    },
    {
      "id": "jh-q079",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "type": "fill",
      "difficulty": 1,
      "stem": "1936年____事变和平解决,十年内战基本结束。",
      "explanation": "张学良杨虎城兵谏,促成国共合作抗日。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "西安"
    },
    {
      "id": "jh-q080",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:红军被迫长征,遵义会议后改变行军路线,最终陕北会师。请说明长征胜利意义。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓军事政治精神三层。",
      "options": [],
      "answer": "长征粉碎敌人围追堵截,保存革命力量,确立正确领导,打开中国革命新局面,铸就长征精神。"
    },
    {
      "id": "jh-q081",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "type": "choice",
      "difficulty": 1,
      "stem": "全面抗战爆发的标志是（　）",
      "explanation": "1937年7月7日卢沟桥事变全面抗战开始。",
      "rootCauseHint": "局部与全面区分。",
      "options": [
        "1937年七七事变",
        "1931年九一八事变",
        "1936年西安事变",
        "1945年日本投降"
      ],
      "answer": "1937年七七事变",
      "answerIndex": 0
    },
    {
      "id": "jh-q082",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "type": "choice",
      "difficulty": 2,
      "stem": "抗日战争胜利的时间是（　）",
      "explanation": "1945年8月15日日本宣布投降,9月2日签署投降书。",
      "rootCauseHint": "年代记忆。",
      "options": [
        "1937年",
        "1949年",
        "1953年",
        "1945年"
      ],
      "answer": "1945年",
      "answerIndex": 3
    },
    {
      "id": "jh-q083",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "type": "choice",
      "difficulty": 2,
      "stem": "百团大战的指挥者与意义是（　）",
      "explanation": "1940年彭德怀指挥百团大战。",
      "rootCauseHint": "战役人物对应。",
      "options": [
        "李宗仁指挥台儿庄",
        "毛泽东指挥渡江",
        "彭德怀指挥,振奋抗战信心",
        "林彪指挥平型关"
      ],
      "answer": "彭德怀指挥,振奋抗战信心",
      "answerIndex": 2
    },
    {
      "id": "jh-q084",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "type": "fill",
      "difficulty": 1,
      "stem": "1937年12月日军制造____大屠杀,30多万同胞遇难。",
      "explanation": "南京大屠杀是日军侵华暴行铁证。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "南京"
    },
    {
      "id": "jh-q085",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:正面战场台儿庄大捷,敌后战场游击战牵制日军,全国各界捐款参军。请分析抗战胜利原因。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题多因素归因。",
      "options": [],
      "answer": "国共合作抗日民族统一战线,正面敌后两个战场配合,全民族抗战,中国共产党中流砥柱,世界反法西斯同盟支援,共同赢得胜利。"
    },
    {
      "id": "jh-q086",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "type": "choice",
      "difficulty": 1,
      "stem": "三大战役不包括（　）",
      "explanation": "三大战役是辽沈淮海平津,渡江战役在其后。",
      "rootCauseHint": "战役归类。",
      "options": [
        "辽沈战役",
        "淮海战役",
        "平津战役",
        "渡江战役"
      ],
      "answer": "渡江战役",
      "answerIndex": 3
    },
    {
      "id": "jh-q087",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "type": "choice",
      "difficulty": 2,
      "stem": "中华人民共和国成立的时间是（　）",
      "explanation": "1949年10月1日开国大典。",
      "rootCauseHint": "年代记忆。",
      "options": [
        "1921年7月",
        "1978年12月",
        "1949年10月1日",
        "1912年1月1日"
      ],
      "answer": "1949年10月1日",
      "answerIndex": 2
    },
    {
      "id": "jh-q088",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "type": "choice",
      "difficulty": 2,
      "stem": "新中国成立的历史意义是（　）",
      "explanation": "新中国成立开启中国历史新纪元。",
      "rootCauseHint": "意义定位。",
      "options": [
        "加入联合国",
        "结束半殖民地半封建社会,中国人民站起来了",
        "完成社会主义改造",
        "实现改革开放"
      ],
      "answer": "结束半殖民地半封建社会,中国人民站起来了",
      "answerIndex": 1
    },
    {
      "id": "jh-q089",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "type": "fill",
      "difficulty": 1,
      "stem": "1949年4月解放军渡江战役解放____,国民党统治覆灭。",
      "explanation": "南京解放标志国民党政权垮台。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "南京"
    },
    {
      "id": "jh-q090",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:解放军兵力装备弱于国民党却节节胜利,百姓推车送粮支援前线。请分析解放战争胜利原因。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓领导群众对比。",
      "options": [],
      "answer": "中共正确领导与战略战术,人民群众大力支援,国民党腐败失民心,解放军英勇作战,共同决定胜利。"
    },
    {
      "id": "jh-q091",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国社会主义制度确立的标志是（　）",
      "explanation": "1956年三大改造完成,社会主义制度基本建立。",
      "rootCauseHint": "标志事件。",
      "options": [
        "1978年改革开放",
        "1954年宪法颁布",
        "1956年三大改造基本完成",
        "1949年新中国成立"
      ],
      "answer": "1956年三大改造基本完成",
      "answerIndex": 2
    },
    {
      "id": "jh-q092",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "type": "choice",
      "difficulty": 2,
      "stem": "改革开放的决策会议是（　）",
      "explanation": "十一届三中全会实现伟大转折。",
      "rootCauseHint": "会议对应。",
      "options": [
        "1949年政协会议",
        "1978年十一届三中全会",
        "1956年八大",
        "1992年十四大"
      ],
      "answer": "1978年十一届三中全会",
      "answerIndex": 1
    },
    {
      "id": "jh-q093",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "type": "choice",
      "difficulty": 2,
      "stem": "抗美援朝的时间是（　）",
      "explanation": "1950年入朝,1953年停战协定签订。",
      "rootCauseHint": "年代混淆。",
      "options": [
        "1950—1953年",
        "1937—1945年",
        "1946—1949年",
        "1966—1976年"
      ],
      "answer": "1950—1953年",
      "answerIndex": 0
    },
    {
      "id": "jh-q094",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "type": "fill",
      "difficulty": 1,
      "stem": "1997年7月1日____回归祖国,1999年澳门回归。",
      "explanation": "一国两制成功实践。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "香港"
    },
    {
      "id": "jh-q095",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:1958年大跃进浮夸风,1978年后农村实行家庭联产承包责任制粮食大增。请对比说明启示。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "对比题抓规律与实事求是。",
      "options": [],
      "answer": "大跃进违背经济规律造成损失;改革开放尊重规律、调动农民积极性。启示:实事求是、按规律办事、坚持改革开放。"
    },
    {
      "id": "jh-q096",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "type": "choice",
      "difficulty": 1,
      "stem": "《汉谟拉比法典》出自（　）",
      "explanation": "汉谟拉比是古巴比伦国王,法典约公元前18世纪。",
      "rootCauseHint": "文明对应。",
      "options": [
        "古希腊",
        "古巴比伦",
        "古埃及",
        "古印度"
      ],
      "answer": "古巴比伦",
      "answerIndex": 1
    },
    {
      "id": "jh-q097",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "type": "choice",
      "difficulty": 2,
      "stem": "雅典民主政治的局限是（　）",
      "explanation": "雅典民主是成年男性公民的民主。",
      "rootCauseHint": "民主局限。",
      "options": [
        "妇女奴隶外邦人无民主权利",
        "公民无投票权",
        "实行君主专制",
        "没有议会"
      ],
      "answer": "妇女奴隶外邦人无民主权利",
      "answerIndex": 0
    },
    {
      "id": "jh-q098",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "type": "choice",
      "difficulty": 2,
      "stem": "西罗马帝国灭亡于（　）",
      "explanation": "476年西罗马灭亡,西欧进入中世纪。",
      "rootCauseHint": "年代记忆。",
      "options": [
        "前27年",
        "1453年",
        "1640年",
        "476年"
      ],
      "answer": "476年",
      "answerIndex": 3
    },
    {
      "id": "jh-q099",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "type": "fill",
      "difficulty": 1,
      "stem": "古埃及文明发源于____河流域,金字塔是其象征。",
      "explanation": "尼罗河孕育古埃及文明。",
      "rootCauseHint": "文明发源地。",
      "options": [],
      "answer": "尼罗"
    },
    {
      "id": "jh-q100",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "type": "solve",
      "difficulty": 3,
      "stem": "比较大河流域文明与海洋文明(希腊)的形成条件。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "比较题抓地理条件。",
      "options": [],
      "answer": "大河流域土地肥沃、水源充足,适合农耕,形成中央集权文明;希腊多山临海,航海贸易发达,城邦林立,孕育民主与开放文化。地理环境深刻影响文明形态。"
    },
    {
      "id": "jh-q101",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "type": "choice",
      "difficulty": 1,
      "stem": "哥伦布到达美洲的时间是（　）",
      "explanation": "1492年哥伦布率船队到达美洲。",
      "rootCauseHint": "航海年代。",
      "options": [
        "1492年",
        "1488年",
        "1498年",
        "1519年"
      ],
      "answer": "1492年",
      "answerIndex": 0
    },
    {
      "id": "jh-q102",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "type": "choice",
      "difficulty": 2,
      "stem": "文艺复兴的核心思想是（　）",
      "explanation": "文艺复兴以人为中心,反对神权束缚。",
      "rootCauseHint": "核心思想。",
      "options": [
        "神权至上",
        "君权神授",
        "禁欲主义",
        "人文主义"
      ],
      "answer": "人文主义",
      "answerIndex": 3
    },
    {
      "id": "jh-q103",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "type": "choice",
      "difficulty": 2,
      "stem": "新航路开辟的影响是（　）",
      "explanation": "新航路使世界联系加强,也开启殖民掠夺。",
      "rootCauseHint": "影响两面性。",
      "options": [
        "贸易停止",
        "欧洲衰落",
        "世界开始连成整体,殖民扩张随之开始",
        "各国完全独立"
      ],
      "answer": "世界开始连成整体,殖民扩张随之开始",
      "answerIndex": 2
    },
    {
      "id": "jh-q104",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "type": "fill",
      "difficulty": 1,
      "stem": "率船队完成人类首次环球航行的是____船队(1519—1522年)。",
      "explanation": "麦哲伦船队证明地圆说。",
      "rootCauseHint": "人物史实。",
      "options": [],
      "answer": "麦哲伦"
    },
    {
      "id": "jh-q105",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:但丁、达·芬奇作品歌颂人性,同期航海家开辟新航路。请说明二者共同推动的历史进程。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓思想与空间双解放。",
      "options": [],
      "answer": "文艺复兴解放思想,新航路拓展空间,二者共同推动欧洲摆脱中世纪束缚、走向近代,促进资本主义发展与世界联系。"
    },
    {
      "id": "jh-q106",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "type": "choice",
      "difficulty": 1,
      "stem": "美国独立宣言发表于（　）",
      "explanation": "1776年7月4日《独立宣言》发表。",
      "rootCauseHint": "年代对应。",
      "options": [
        "1789年",
        "1689年",
        "1861年",
        "1776年"
      ],
      "answer": "1776年",
      "answerIndex": 3
    },
    {
      "id": "jh-q107",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "type": "choice",
      "difficulty": 2,
      "stem": "英国君主立宪制确立的标志是（　）",
      "explanation": "《权利法案》限制王权确立议会主权。",
      "rootCauseHint": "制度标志。",
      "options": [
        "1789年法国大革命",
        "1840年鸦片战争",
        "1689年《权利法案》颁布",
        "1640年革命开始"
      ],
      "answer": "1689年《权利法案》颁布",
      "answerIndex": 2
    },
    {
      "id": "jh-q108",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "type": "choice",
      "difficulty": 2,
      "stem": "工业革命首先发生在（　）",
      "explanation": "珍妮机在英国棉纺织业揭开工业革命。",
      "rootCauseHint": "起源定位。",
      "options": [
        "德国化工业",
        "英国棉纺织业",
        "美国钢铁业",
        "法国农业"
      ],
      "answer": "英国棉纺织业",
      "answerIndex": 1
    },
    {
      "id": "jh-q109",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "type": "fill",
      "difficulty": 1,
      "stem": "1789年法国大革命颁布____,宣扬自由平等。",
      "explanation": "《人权宣言》是法国大革命纲领。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "《人权宣言》"
    },
    {
      "id": "jh-q110",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:蒸汽机车、工厂制度、城市化相继出现,工人处境恶劣。请评价工业革命。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "评价题两分法。",
      "options": [],
      "answer": "积极:生产力飞跃、城市化、世界市场形成;消极:环境污染、工人受剥削、殖民扩张加剧。评价要一分为二。"
    },
    {
      "id": "jh-q111",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "type": "choice",
      "difficulty": 1,
      "stem": "第一次世界大战的时间是（　）",
      "explanation": "1914年萨拉热窝事件引发一战,1918年结束。",
      "rootCauseHint": "战争年代。",
      "options": [
        "1917—1921年",
        "1929—1933年",
        "1914—1918年",
        "1939—1945年"
      ],
      "answer": "1914—1918年",
      "answerIndex": 2
    },
    {
      "id": "jh-q112",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "type": "choice",
      "difficulty": 2,
      "stem": "十月革命的历史意义是（　）",
      "explanation": "1917年十月革命开辟社会主义道路。",
      "rootCauseHint": "意义定位;二月革命推翻沙皇。",
      "options": [
        "建立法西斯政权",
        "建立世界上第一个社会主义国家",
        "推翻沙皇专制",
        "结束一战"
      ],
      "answer": "建立世界上第一个社会主义国家",
      "answerIndex": 1
    },
    {
      "id": "jh-q113",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "type": "choice",
      "difficulty": 2,
      "stem": "一战爆发的根本原因是（　）",
      "explanation": "萨拉热窝是导火线,根本原因是帝国主义矛盾。",
      "rootCauseHint": "根本与直接原因。",
      "options": [
        "帝国主义政治经济发展不平衡,争夺殖民地霸权",
        "萨拉热窝刺杀事件",
        "德国统一",
        "美国参战"
      ],
      "answer": "帝国主义政治经济发展不平衡,争夺殖民地霸权",
      "answerIndex": 0
    },
    {
      "id": "jh-q114",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "type": "fill",
      "difficulty": 1,
      "stem": "1919年巴黎和会签订____,处置战败德国。",
      "explanation": "凡尔赛体系形成。",
      "rootCauseHint": "条约记忆。",
      "options": [],
      "answer": "《凡尔赛条约》"
    },
    {
      "id": "jh-q115",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:1929年美国股市崩盘,危机蔓延全球,德国法西斯上台。请分析经济大危机影响。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓危机后果链。",
      "options": [],
      "answer": "危机重创资本主义经济,激化社会矛盾,德国走上法西斯道路,日本加紧侵略,为二战埋下隐患;美国罗斯福新政开创国家干预经济模式。"
    },
    {
      "id": "jh-q116",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "type": "choice",
      "difficulty": 1,
      "stem": "第二次世界大战全面爆发于（　）",
      "explanation": "1939年9月1日德国闪击波兰,二战全面爆发。",
      "rootCauseHint": "年代标志。",
      "options": [
        "1944年诺曼底登陆",
        "1939年德国进攻波兰",
        "1937年七七事变",
        "1941年珍珠港事件"
      ],
      "answer": "1939年德国进攻波兰",
      "answerIndex": 1
    },
    {
      "id": "jh-q117",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "type": "choice",
      "difficulty": 2,
      "stem": "冷战开始的标志是（　）",
      "explanation": "杜鲁门主义标志美苏冷战开始。",
      "rootCauseHint": "标志事件。",
      "options": [
        "1947年杜鲁门主义提出",
        "1945年联合国成立",
        "1949年北约成立",
        "1991年苏联解体"
      ],
      "answer": "1947年杜鲁门主义提出",
      "answerIndex": 0
    },
    {
      "id": "jh-q118",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "type": "choice",
      "difficulty": 2,
      "stem": "1991年苏联解体的直接影响是（　）",
      "explanation": "苏联解体结束两极格局。",
      "rootCauseHint": "格局演变。",
      "options": [
        "冷战开始",
        "二战爆发",
        "联合国解散",
        "两极格局终结,世界多极化趋势加强"
      ],
      "answer": "两极格局终结,世界多极化趋势加强",
      "answerIndex": 3
    },
    {
      "id": "jh-q119",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "type": "fill",
      "difficulty": 1,
      "stem": "1945年成立的维护世界和平与安全的国际组织是____。",
      "explanation": "联合国总部在纽约。",
      "rootCauseHint": "史实记忆。",
      "options": [],
      "answer": "联合国"
    },
    {
      "id": "jh-q120",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "type": "solve",
      "difficulty": 3,
      "stem": "材料:二战后美苏争霸,欧洲联合、日本崛起、中国发展。请分析世界格局演变趋势。",
      "explanation": "材料分析思路:审设问定史实,提取材料时间人物关键词对应史实,分点作答并落到评价或影响。",
      "rootCauseHint": "答题抓格局演变脉络。",
      "options": [],
      "answer": "二战后两极格局形成,多极化力量不断壮大;苏联解体后两极终结,世界呈一超多强、多极化趋势,和平发展是时代主题。"
    }
  ],
  "probes": [
    {
      "id": "jh-pr001",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "rootKnowledgePointId": "jh01",
      "type": "choice",
      "stem": "北京人距今约（　）",
      "options": [
        "170万年",
        "7000年",
        "70万—20万年"
      ],
      "answer": "70万—20万年",
      "answerIndex": 2,
      "explanation": "北京人年代区间。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr002",
      "kpId": "jh01",
      "knowledgePointId": "jh01",
      "rootKnowledgePointId": "jh01",
      "type": "choice",
      "stem": "华夏族形成与哪两位传说人物关系最密切（　）",
      "options": [
        "禹和启",
        "炎帝和黄帝",
        "尧和舜"
      ],
      "answer": "炎帝和黄帝",
      "answerIndex": 1,
      "explanation": "炎黄为华夏始祖。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr003",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "rootKnowledgePointId": "jh02",
      "type": "choice",
      "stem": "世袭制代替禅让制始于（　）",
      "options": [
        "武王伐纣",
        "启继承禹位",
        "禹治水"
      ],
      "answer": "启继承禹位",
      "answerIndex": 1,
      "explanation": "家天下开始。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr004",
      "kpId": "jh02",
      "knowledgePointId": "jh02",
      "rootKnowledgePointId": "jh02",
      "type": "choice",
      "stem": "宗法制的核心是（　）",
      "options": [
        "嫡长子继承制",
        "分封诸侯",
        "郡县管理"
      ],
      "answer": "嫡长子继承制",
      "answerIndex": 0,
      "explanation": "宗法重血缘嫡长。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr005",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "rootKnowledgePointId": "jh03",
      "type": "choice",
      "stem": "孔子思想核心是（　）",
      "options": [
        "仁",
        "兼爱",
        "法治"
      ],
      "answer": "仁",
      "answerIndex": 0,
      "explanation": "儒家重仁礼。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr006",
      "kpId": "jh03",
      "knowledgePointId": "jh03",
      "rootKnowledgePointId": "jh03",
      "type": "choice",
      "stem": "都江堰修建于（　）",
      "options": [
        "西汉",
        "唐朝",
        "战国时期秦国"
      ],
      "answer": "战国时期秦国",
      "answerIndex": 2,
      "explanation": "李冰父子建都江堰。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr007",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "rootKnowledgePointId": "jh04",
      "type": "choice",
      "stem": "皇帝制度创立者是（　）",
      "options": [
        "汉武帝",
        "唐太宗",
        "秦始皇嬴政"
      ],
      "answer": "秦始皇嬴政",
      "answerIndex": 2,
      "explanation": "始皇帝称号。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr008",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "rootKnowledgePointId": "jh04",
      "type": "choice",
      "stem": "秦朝灭亡年份是（　）",
      "options": [
        "公元前202年",
        "公元前207年",
        "公元前221年"
      ],
      "answer": "公元前207年",
      "answerIndex": 1,
      "explanation": "秦亡与汉兴区分。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr009",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "rootKnowledgePointId": "jh05",
      "type": "choice",
      "stem": "文景之治的政策是（　）",
      "options": [
        "严刑峻法",
        "休养生息、轻徭薄赋",
        "大兴土木"
      ],
      "answer": "休养生息、轻徭薄赋",
      "answerIndex": 1,
      "explanation": "汉初恢复经济。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr010",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "rootKnowledgePointId": "jh05",
      "type": "choice",
      "stem": "西域都护设置于（　）",
      "options": [
        "公元前60年",
        "公元前138年",
        "公元105年"
      ],
      "answer": "公元前60年",
      "answerIndex": 0,
      "explanation": "西域纳入版图标志。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr011",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "rootKnowledgePointId": "jh06",
      "type": "choice",
      "stem": "西晋建立者是（　）",
      "options": [
        "司马炎",
        "曹操",
        "刘备"
      ],
      "answer": "司马炎",
      "answerIndex": 0,
      "explanation": "266年司马炎建晋。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr012",
      "kpId": "jh06",
      "knowledgePointId": "jh06",
      "rootKnowledgePointId": "jh06",
      "type": "choice",
      "stem": "南北朝时期南方政权先后是（　）",
      "options": [
        "魏蜀吴",
        "夏商周",
        "宋齐梁陈"
      ],
      "answer": "宋齐梁陈",
      "answerIndex": 2,
      "explanation": "南朝四代。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr013",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "rootKnowledgePointId": "jh07",
      "type": "choice",
      "stem": "贞观之治的皇帝是（　）",
      "options": [
        "唐玄宗",
        "隋文帝",
        "唐太宗李世民"
      ],
      "answer": "唐太宗李世民",
      "answerIndex": 2,
      "explanation": "贞观年号。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr014",
      "kpId": "jh07",
      "knowledgePointId": "jh07",
      "rootKnowledgePointId": "jh07",
      "type": "choice",
      "stem": "武则天的主要贡献之一是（　）",
      "options": [
        "修建长城",
        "完善科举、发展殿试武举",
        "统一六国"
      ],
      "answer": "完善科举、发展殿试武举",
      "answerIndex": 1,
      "explanation": "武则天重科举。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr015",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "rootKnowledgePointId": "jh08",
      "type": "choice",
      "stem": "开元盛世的皇帝是（　）",
      "options": [
        "武则天",
        "唐玄宗",
        "唐太宗"
      ],
      "answer": "唐玄宗",
      "answerIndex": 1,
      "explanation": "开元年号。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr016",
      "kpId": "jh08",
      "knowledgePointId": "jh08",
      "rootKnowledgePointId": "jh08",
      "type": "choice",
      "stem": "唐朝灭亡年份是（　）",
      "options": [
        "907年",
        "755年",
        "960年"
      ],
      "answer": "907年",
      "answerIndex": 0,
      "explanation": "朱温篡唐。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr017",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "rootKnowledgePointId": "jh09",
      "type": "choice",
      "stem": "澶渊之盟订立于（　）",
      "options": [
        "1005年北宋与辽",
        "1127年南宋与金",
        "1279年宋元"
      ],
      "answer": "1005年北宋与辽",
      "answerIndex": 0,
      "explanation": "宋辽盟约。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr018",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "rootKnowledgePointId": "jh09",
      "type": "choice",
      "stem": "王安石变法开始于（　）",
      "options": [
        "960年",
        "1127年",
        "1069年"
      ],
      "answer": "1069年",
      "answerIndex": 2,
      "explanation": "熙宁变法。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr019",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "rootKnowledgePointId": "jh10",
      "type": "choice",
      "stem": "澎湖巡检司管理的是（　）",
      "options": [
        "西藏",
        "新疆",
        "台湾地区"
      ],
      "answer": "台湾地区",
      "answerIndex": 2,
      "explanation": "台湾纳入管辖。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr020",
      "kpId": "jh10",
      "knowledgePointId": "jh10",
      "rootKnowledgePointId": "jh10",
      "type": "choice",
      "stem": "元朝都城大都是今天的（　）",
      "options": [
        "南京",
        "北京",
        "西安"
      ],
      "answer": "北京",
      "answerIndex": 1,
      "explanation": "大都即北京。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr021",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "rootKnowledgePointId": "jh11",
      "type": "choice",
      "stem": "《尼布楚条约》签订于（　）",
      "options": [
        "1901年",
        "1689年",
        "1842年"
      ],
      "answer": "1689年",
      "answerIndex": 1,
      "explanation": "中俄第一个边界条约。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr022",
      "kpId": "jh11",
      "knowledgePointId": "jh11",
      "rootKnowledgePointId": "jh11",
      "type": "choice",
      "stem": "明朝迁都北京的皇帝是（　）",
      "options": [
        "明成祖朱棣",
        "明太祖",
        "崇祯帝"
      ],
      "answer": "明成祖朱棣",
      "answerIndex": 0,
      "explanation": "1421年迁都。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr023",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "rootKnowledgePointId": "jh12",
      "type": "choice",
      "stem": "闭关锁国的根源是（　）",
      "options": [
        "自给自足的小农经济",
        "商品经济发达",
        "科技领先世界"
      ],
      "answer": "自给自足的小农经济",
      "answerIndex": 0,
      "explanation": "经济基础决定政策。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr024",
      "kpId": "jh12",
      "knowledgePointId": "jh12",
      "rootKnowledgePointId": "jh12",
      "type": "choice",
      "stem": "《天工开物》作者是（　）",
      "options": [
        "李时珍",
        "徐光启",
        "宋应星"
      ],
      "answer": "宋应星",
      "answerIndex": 2,
      "explanation": "科技百科。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr025",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "rootKnowledgePointId": "jh13",
      "type": "choice",
      "stem": "第二次鸦片战争火烧的是（　）",
      "options": [
        "故宫",
        "颐和园",
        "圆明园"
      ],
      "answer": "圆明园",
      "answerIndex": 2,
      "explanation": "1860年英法联军。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr026",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "rootKnowledgePointId": "jh13",
      "type": "choice",
      "stem": "太平天国运动的领导人是（　）",
      "options": [
        "李鸿章",
        "洪秀全",
        "曾国藩"
      ],
      "answer": "洪秀全",
      "answerIndex": 1,
      "explanation": "金田起义。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr027",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "rootKnowledgePointId": "jh14",
      "type": "choice",
      "stem": "戊戌变法发生于（　）",
      "options": [
        "1911年",
        "1898年",
        "1861年"
      ],
      "answer": "1898年",
      "answerIndex": 1,
      "explanation": "百日维新。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr028",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "rootKnowledgePointId": "jh14",
      "type": "choice",
      "stem": "八国联军侵华后签订（　）",
      "options": [
        "《辛丑条约》1901年",
        "《马关条约》",
        "《南京条约》"
      ],
      "answer": "《辛丑条约》1901年",
      "answerIndex": 0,
      "explanation": "完全沦为半殖民地半封建。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr029",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "rootKnowledgePointId": "jh15",
      "type": "choice",
      "stem": "新文化运动兴起标志是（　）",
      "options": [
        "1915年《新青年》创办",
        "1919年五四",
        "1921年中共一大"
      ],
      "answer": "1915年《新青年》创办",
      "answerIndex": 0,
      "explanation": "陈独秀创办。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr030",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "rootKnowledgePointId": "jh15",
      "type": "choice",
      "stem": "中共成立的意义是（　）",
      "options": [
        "立即推翻北洋政府",
        "完成土地革命",
        "中国革命面貌焕然一新"
      ],
      "answer": "中国革命面貌焕然一新",
      "answerIndex": 2,
      "explanation": "有了领导核心。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr031",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "rootKnowledgePointId": "jh16",
      "type": "choice",
      "stem": "第一个农村革命根据地是（　）",
      "options": [
        "延安根据地",
        "瑞金中央苏区",
        "井冈山根据地"
      ],
      "answer": "井冈山根据地",
      "answerIndex": 2,
      "explanation": "1927年井冈山。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr032",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "rootKnowledgePointId": "jh16",
      "type": "choice",
      "stem": "长征起止时间是（　）",
      "options": [
        "1937—1945年",
        "1934—1936年",
        "1927—1937年"
      ],
      "answer": "1934—1936年",
      "answerIndex": 1,
      "explanation": "红军长征。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr033",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "rootKnowledgePointId": "jh17",
      "type": "choice",
      "stem": "九一八事变发生于（　）",
      "options": [
        "1941年太平洋",
        "1931年东北",
        "1937年华北"
      ],
      "answer": "1931年东北",
      "answerIndex": 1,
      "explanation": "局部抗战开始。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr034",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "rootKnowledgePointId": "jh17",
      "type": "choice",
      "stem": "平型关大捷的意义是（　）",
      "options": [
        "抗战以来第一次大捷",
        "抗战胜利",
        "解放南京"
      ],
      "answer": "抗战以来第一次大捷",
      "answerIndex": 0,
      "explanation": "林彪指挥。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr035",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "rootKnowledgePointId": "jh18",
      "type": "choice",
      "stem": "重庆谈判发生于（　）",
      "options": [
        "1945年抗战胜利后",
        "1949年",
        "1937年"
      ],
      "answer": "1945年抗战胜利后",
      "answerIndex": 0,
      "explanation": "毛泽东赴重庆。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr036",
      "kpId": "jh18",
      "knowledgePointId": "jh18",
      "rootKnowledgePointId": "jh18",
      "type": "choice",
      "stem": "《中国人民政治协商会议共同纲领》作用是（　）",
      "options": [
        "正式宪法",
        "刑法",
        "临时宪法"
      ],
      "answer": "临时宪法",
      "answerIndex": 2,
      "explanation": "1949年共同纲领。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr037",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "rootKnowledgePointId": "jh19",
      "type": "choice",
      "stem": "一五计划的时间是（　）",
      "options": [
        "1949—1952年",
        "1978—1982年",
        "1953—1957年"
      ],
      "answer": "1953—1957年",
      "answerIndex": 2,
      "explanation": "工业化起步。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr038",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "rootKnowledgePointId": "jh19",
      "type": "choice",
      "stem": "我国恢复联合国合法席位于（　）",
      "options": [
        "2001年",
        "1971年",
        "1949年"
      ],
      "answer": "1971年",
      "answerIndex": 1,
      "explanation": "第26届联大。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr039",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "rootKnowledgePointId": "jh20",
      "type": "choice",
      "stem": "罗马帝国建立于（　）",
      "options": [
        "公元前221年",
        "公元前27年屋大维称帝",
        "476年"
      ],
      "answer": "公元前27年屋大维称帝",
      "answerIndex": 1,
      "explanation": "罗马由共和转帝制。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr040",
      "kpId": "jh20",
      "knowledgePointId": "jh20",
      "rootKnowledgePointId": "jh20",
      "type": "choice",
      "stem": "种姓制度出自（　）",
      "options": [
        "古代印度",
        "古埃及",
        "古希腊"
      ],
      "answer": "古代印度",
      "answerIndex": 0,
      "explanation": "印度等级制度。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr041",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "rootKnowledgePointId": "jh21",
      "type": "choice",
      "stem": "达伽马到达印度于（　）",
      "options": [
        "1498年",
        "1492年",
        "1488年"
      ],
      "answer": "1498年",
      "answerIndex": 0,
      "explanation": "绕好望角到印度。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr042",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "rootKnowledgePointId": "jh21",
      "type": "choice",
      "stem": "文艺复兴发源于（　）",
      "options": [
        "英国",
        "法国",
        "意大利"
      ],
      "answer": "意大利",
      "answerIndex": 2,
      "explanation": "佛罗伦萨。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr043",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "rootKnowledgePointId": "jh22",
      "type": "choice",
      "stem": "明治维新开始于（　）",
      "options": [
        "1861年俄国",
        "1776年美国",
        "1868年日本"
      ],
      "answer": "1868年日本",
      "answerIndex": 2,
      "explanation": "日本近代化。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr044",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "rootKnowledgePointId": "jh22",
      "type": "choice",
      "stem": "美国南北战争废除了（　）",
      "options": [
        "殖民统治",
        "黑人奴隶制",
        "君主制"
      ],
      "answer": "黑人奴隶制",
      "answerIndex": 1,
      "explanation": "1861—1865年内战。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr045",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "rootKnowledgePointId": "jh23",
      "type": "choice",
      "stem": "十月革命领导人是（　）",
      "options": [
        "托洛茨基",
        "列宁",
        "斯大林"
      ],
      "answer": "列宁",
      "answerIndex": 1,
      "explanation": "布尔什维克。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr046",
      "kpId": "jh23",
      "knowledgePointId": "jh23",
      "rootKnowledgePointId": "jh23",
      "type": "choice",
      "stem": "罗斯福新政的特点是（　）",
      "options": [
        "国家干预经济",
        "自由放任",
        "取消市场"
      ],
      "answer": "国家干预经济",
      "answerIndex": 0,
      "explanation": "新政核心。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr047",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "rootKnowledgePointId": "jh24",
      "type": "choice",
      "stem": "斯大林格勒战役的意义是（　）",
      "options": [
        "二战重要转折点",
        "二战结束",
        "冷战开始"
      ],
      "answer": "二战重要转折点",
      "answerIndex": 0,
      "explanation": "1943年结束。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    },
    {
      "id": "jh-pr048",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "rootKnowledgePointId": "jh24",
      "type": "choice",
      "stem": "北大西洋公约组织成立于（　）",
      "options": [
        "1955年",
        "1947年",
        "1949年"
      ],
      "answer": "1949年",
      "answerIndex": 2,
      "explanation": "北约与华约区分。",
      "category": "concept",
      "rootCauseHint": "史实年代或概念对应不清,需回到时间轴与史实卡片。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-jh-01",
      "kpId": "jh04",
      "knowledgePointId": "jh04",
      "title": "分封制与郡县制之别",
      "formula": "",
      "definition": "分封制诸侯世袭有封地,郡县制官员中央任免不得世袭。",
      "why": "郡县制加强中央集权,分封制易导致割据。",
      "example": "秦废分封行郡县。",
      "misconception": "以为郡县长官世袭。",
      "secs": [
        [
          "定义",
          "分封制诸侯世袭有封地,郡县制官员中央任免不得世袭。"
        ],
        [
          "为什么成立",
          "郡县制加强中央集权,分封制易导致割据。"
        ],
        [
          "例子",
          "秦废分封行郡县。"
        ],
        [
          "常见误解",
          "以为郡县长官世袭。"
        ]
      ]
    },
    {
      "id": "dd-jh-02",
      "kpId": "jh05",
      "knowledgePointId": "jh05",
      "title": "丝绸之路为什么重要",
      "formula": "",
      "definition": "张骞通西域后形成的陆上商贸文化通道,连接中国与中亚欧洲。",
      "why": "促进商品技术文化交流与民族交融。",
      "example": "丝绸西传,葡萄苜蓿东来。",
      "misconception": "以为丝路只运丝绸。",
      "secs": [
        [
          "定义",
          "张骞通西域后形成的陆上商贸文化通道,连接中国与中亚欧洲。"
        ],
        [
          "为什么成立",
          "促进商品技术文化交流与民族交融。"
        ],
        [
          "例子",
          "丝绸西传,葡萄苜蓿东来。"
        ],
        [
          "常见误解",
          "以为丝路只运丝绸。"
        ]
      ]
    },
    {
      "id": "dd-jh-03",
      "kpId": "jh09",
      "knowledgePointId": "jh09",
      "title": "经济重心为什么南移",
      "formula": "",
      "definition": "北方战乱人口南迁,南方自然条件优越、统治者重视,南宋完成南移。",
      "why": "南稻北粟、南方赋税占主导。",
      "example": "苏湖熟天下足。",
      "misconception": "以为经济重心一直在南方。",
      "secs": [
        [
          "定义",
          "北方战乱人口南迁,南方自然条件优越、统治者重视,南宋完成南移。"
        ],
        [
          "为什么成立",
          "南稻北粟、南方赋税占主导。"
        ],
        [
          "例子",
          "苏湖熟天下足。"
        ],
        [
          "常见误解",
          "以为经济重心一直在南方。"
        ]
      ]
    },
    {
      "id": "dd-jh-04",
      "kpId": "jh13",
      "knowledgePointId": "jh13",
      "title": "半殖民地半封建是什么意思",
      "formula": "",
      "definition": "形式上独立但主权受侵害,封建经济仍占主导又出现资本主义。",
      "why": "鸦片战争后中国社会性质逐步改变。",
      "example": "割地赔款、自然经济解体。",
      "misconception": "以为中国完全沦为殖民地。",
      "secs": [
        [
          "定义",
          "形式上独立但主权受侵害,封建经济仍占主导又出现资本主义。"
        ],
        [
          "为什么成立",
          "鸦片战争后中国社会性质逐步改变。"
        ],
        [
          "例子",
          "割地赔款、自然经济解体。"
        ],
        [
          "常见误解",
          "以为中国完全沦为殖民地。"
        ]
      ]
    },
    {
      "id": "dd-jh-05",
      "kpId": "jh14",
      "knowledgePointId": "jh14",
      "title": "近代化探索的层次",
      "formula": "",
      "definition": "洋务学技术、戊戌学制度、辛亥推翻帝制,探索逐步深入。",
      "why": "民族危机加深推动探索升级。",
      "example": "从器物到制度。",
      "misconception": "把洋务运动说成改革政治制度。",
      "secs": [
        [
          "定义",
          "洋务学技术、戊戌学制度、辛亥推翻帝制,探索逐步深入。"
        ],
        [
          "为什么成立",
          "民族危机加深推动探索升级。"
        ],
        [
          "例子",
          "从器物到制度。"
        ],
        [
          "常见误解",
          "把洋务运动说成改革政治制度。"
        ]
      ]
    },
    {
      "id": "dd-jh-06",
      "kpId": "jh15",
      "knowledgePointId": "jh15",
      "title": "五四为什么是新民主主义开端",
      "formula": "",
      "definition": "工人阶级登上政治舞台,马克思主义传播,革命领导力量与指导思想变化。",
      "why": "区别于旧民主主义由资产阶级领导。",
      "example": "学生罢课工人罢工。",
      "misconception": "以为五四只是学生运动。",
      "secs": [
        [
          "定义",
          "工人阶级登上政治舞台,马克思主义传播,革命领导力量与指导思想变化。"
        ],
        [
          "为什么成立",
          "区别于旧民主主义由资产阶级领导。"
        ],
        [
          "例子",
          "学生罢课工人罢工。"
        ],
        [
          "常见误解",
          "以为五四只是学生运动。"
        ]
      ]
    },
    {
      "id": "dd-jh-07",
      "kpId": "jh16",
      "knowledgePointId": "jh16",
      "title": "遵义会议为什么是转折点",
      "formula": "",
      "definition": "确立毛泽东领导,纠正错误军事路线,挽救党和红军。",
      "why": "独立自主解决中国革命问题。",
      "example": "四渡赤水。",
      "misconception": "以为遵义会议宣布长征开始。",
      "secs": [
        [
          "定义",
          "确立毛泽东领导,纠正错误军事路线,挽救党和红军。"
        ],
        [
          "为什么成立",
          "独立自主解决中国革命问题。"
        ],
        [
          "例子",
          "四渡赤水。"
        ],
        [
          "常见误解",
          "以为遵义会议宣布长征开始。"
        ]
      ]
    },
    {
      "id": "dd-jh-08",
      "kpId": "jh17",
      "knowledgePointId": "jh17",
      "title": "抗战胜利的原因",
      "formula": "",
      "definition": "全民族抗战、国共合作、两个战场配合、世界反法西斯支援。",
      "why": "中共中流砥柱作用。",
      "example": "台儿庄与敌后游击战。",
      "misconception": "把胜利只归于某一战场。",
      "secs": [
        [
          "定义",
          "全民族抗战、国共合作、两个战场配合、世界反法西斯支援。"
        ],
        [
          "为什么成立",
          "中共中流砥柱作用。"
        ],
        [
          "例子",
          "台儿庄与敌后游击战。"
        ],
        [
          "常见误解",
          "把胜利只归于某一战场。"
        ]
      ]
    },
    {
      "id": "dd-jh-09",
      "kpId": "jh19",
      "knowledgePointId": "jh19",
      "title": "改革开放为什么是关键一招",
      "formula": "",
      "definition": "解放思想、调动积极性、引进技术资本,解放发展生产力。",
      "why": "家庭联产承包与经济特区。",
      "example": "深圳崛起。",
      "misconception": "以为改革开放始于1992年。",
      "secs": [
        [
          "定义",
          "解放思想、调动积极性、引进技术资本,解放发展生产力。"
        ],
        [
          "为什么成立",
          "家庭联产承包与经济特区。"
        ],
        [
          "例子",
          "深圳崛起。"
        ],
        [
          "常见误解",
          "以为改革开放始于1992年。"
        ]
      ]
    },
    {
      "id": "dd-jh-10",
      "kpId": "jh21",
      "knowledgePointId": "jh21",
      "title": "新航路开辟的双重影响",
      "formula": "",
      "definition": "世界连成整体、贸易扩大,同时殖民扩张与掠夺开始。",
      "why": "资本原始积累加速。",
      "example": "美洲白银流入欧洲。",
      "misconception": "只看到积极影响。",
      "secs": [
        [
          "定义",
          "世界连成整体、贸易扩大,同时殖民扩张与掠夺开始。"
        ],
        [
          "为什么成立",
          "资本原始积累加速。"
        ],
        [
          "例子",
          "美洲白银流入欧洲。"
        ],
        [
          "常见误解",
          "只看到积极影响。"
        ]
      ]
    },
    {
      "id": "dd-jh-11",
      "kpId": "jh22",
      "knowledgePointId": "jh22",
      "title": "工业革命的双重影响",
      "formula": "",
      "definition": "生产力飞跃与城市化,同时污染、剥削与殖民加剧。",
      "why": "机器大生产取代手工。",
      "example": "蒸汽机车与工厂。",
      "misconception": "以为工业革命只有好处。",
      "secs": [
        [
          "定义",
          "生产力飞跃与城市化,同时污染、剥削与殖民加剧。"
        ],
        [
          "为什么成立",
          "机器大生产取代手工。"
        ],
        [
          "例子",
          "蒸汽机车与工厂。"
        ],
        [
          "常见误解",
          "以为工业革命只有好处。"
        ]
      ]
    },
    {
      "id": "dd-jh-12",
      "kpId": "jh24",
      "knowledgePointId": "jh24",
      "title": "冷战为什么叫冷战",
      "formula": "",
      "definition": "美苏之间除直接战争外,政治经济军事全面对抗。",
      "why": "两极格局下核威慑避免直接大战。",
      "example": "北约华约对峙。",
      "misconception": "以为冷战没有冲突。",
      "secs": [
        [
          "定义",
          "美苏之间除直接战争外,政治经济军事全面对抗。"
        ],
        [
          "为什么成立",
          "两极格局下核威慑避免直接大战。"
        ],
        [
          "例子",
          "北约华约对峙。"
        ],
        [
          "常见误解",
          "以为冷战没有冲突。"
        ]
      ]
    }
  ]
};
