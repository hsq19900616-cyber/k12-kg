// 高中语文题库：人教版目录对齐（只对齐单元目录），讲解与题目均为自研；古诗文为公版作品。
// 结构 {subject, stage, knowledgePoints, questions, probes, deepdiveNodes}
export const SENIOR_CHINESE = {
 "subject": "语文",
 "stage": "高中",
 "knowledgePoints": [
  {
   "id": "sc01",
   "name": "现代文阅读·论述类文本信息筛选",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修上册·学习之道（目录对齐）",
   "prerequisites": [],
   "summary": "论述类文本先抓中心论点与段落主旨，再回原文定位比对选项的范围、程度与因果关系。",
   "formula": "三步：定主旨→找对应句→比对范围/程度/因果/时态",
   "examFreq": 5
  },
  {
   "id": "sc02",
   "name": "文学类阅读·小说叙事与情节",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修上册·青春激扬/小说（目录对齐）",
   "prerequisites": [
    "sc01"
   ],
   "summary": "小说读情节线索、叙事视角与伏笔照应，情节作用答题从人物、主题、结构三角度展开。",
   "formula": "情节作用=对人物+对主题+对结构（铺垫/照应/悬念）",
   "examFreq": 5
  },
  {
   "id": "sc03",
   "name": "诗歌鉴赏·意象与意境",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修上册·生命的诗意（目录对齐）",
   "prerequisites": [],
   "summary": "意象是寄托情感的物象，意境是意象组合营造的整体氛围；答题先描画面再点情感。",
   "formula": "意境题：描画面（意象+修饰）→点氛围→抒情感",
   "examFreq": 5
  },
  {
   "id": "sc04",
   "name": "文言文·实词推断",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修上册·文言文（目录对齐）",
   "prerequisites": [],
   "summary": "实词靠语境推断：字形联想、成语印证、结构对称、代入检验四法。",
   "formula": "实词推断：语境+字形+成语+对称，代入检验",
   "examFreq": 5
  },
  {
   "id": "sc05",
   "name": "文言文·虚词与特殊句式",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修上册·文言文（目录对齐）",
   "prerequisites": [
    "sc04"
   ],
   "summary": "虚词看位置与功能：之/其/而/以/于/为；句式认标志：判断、被动、倒装、省略。",
   "formula": "句式认标志：者…也=判断；见/被/为…所=被动；宾语前置看否定+代词",
   "examFreq": 5
  },
  {
   "id": "sc06",
   "name": "古代诗歌·情感主旨",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修上册·古诗词诵读（目录对齐）",
   "prerequisites": [
    "sc03"
   ],
   "summary": "情感判断抓标题、作者身世、意象色彩与抒情句，常见情感：思乡、忧国、怀才不遇、闲适。",
   "formula": "情感=标题+身世+意象+直抒句，四证互参",
   "examFreq": 4
  },
  {
   "id": "sc07",
   "name": "小说戏剧·人物形象分析",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修下册·观察与批判（目录对齐）",
   "prerequisites": [
    "sc02"
   ],
   "summary": "人物形象从外貌、语言、动作、心理、细节描写概括性格，再点其社会意义。",
   "formula": "形象=描写方法+性格特点+社会意义",
   "examFreq": 5
  },
  {
   "id": "sc08",
   "name": "实用类文本·新闻与演讲",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修下册·使命与抱负（目录对齐）",
   "prerequisites": [
    "sc01"
   ],
   "summary": "新闻抓导语五要素与客观性，演讲抓观点、听众意识与修辞感染力。",
   "formula": "新闻：何时何地何人何事何故；演讲：观点+听众+修辞",
   "examFreq": 3
  },
  {
   "id": "sc09",
   "name": "文言文·翻译方法",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修下册·文言文（目录对齐）",
   "prerequisites": [
    "sc04",
    "sc05"
   ],
   "summary": "翻译守「信达雅」：留（专名）、删（语气词）、补（省略）、换（古今异义）、调（语序）。",
   "formula": "翻译五字：留、删、补、换、调；字字落实",
   "examFreq": 5
  },
  {
   "id": "sc10",
   "name": "古代散文·议论说理",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修下册·责任与担当（目录对齐）",
   "prerequisites": [
    "sc09"
   ],
   "summary": "古代议论散文抓中心论点、论证方法（比喻、对比、举例）与论证思路。",
   "formula": "论证分析：论点→论据→方法（喻/比/例）→思路",
   "examFreq": 4
  },
  {
   "id": "sc11",
   "name": "语言文字运用·成语与病句",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修下册·语言运用（目录对齐）",
   "prerequisites": [],
   "summary": "成语看望文生义、对象误用、褒贬错位；病句查搭配、成分残缺、语序、逻辑。",
   "formula": "成语三查：字面义、适用对象、感情色彩；病句查搭配/残缺/语序/逻辑",
   "examFreq": 5
  },
  {
   "id": "sc12",
   "name": "作文·审题立意",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修下册·写作（目录对齐）",
   "prerequisites": [],
   "summary": "审题抓关键词与限定语，立意求准确、深刻、新颖，材料作文先提炼核心概念再定角度。",
   "formula": "审题：抓关键词+限定语+情感倾向；立意：准确→深刻→新颖",
   "examFreq": 5
  },
  {
   "id": "sc13",
   "name": "现代文阅读·散文赏析",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修上册·散文（目录对齐）",
   "prerequisites": [
    "sc01",
    "sc02"
   ],
   "summary": "散文形散神聚：抓线索、品语言（修辞与用词）、悟情感主旨。",
   "formula": "散文三抓：线索、语言、情感；形散神聚",
   "examFreq": 4
  },
  {
   "id": "sc14",
   "name": "古诗词鉴赏·表现手法",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修上册·古诗词（目录对齐）",
   "prerequisites": [
    "sc03",
    "sc06"
   ],
   "summary": "手法分修辞（比喻拟人夸张）、表现（用典、虚实、衬托、象征）与结构（卒章显志）。",
   "formula": "手法题：指出手法→结合诗句分析→表达效果/情感",
   "examFreq": 5
  },
  {
   "id": "sc15",
   "name": "文言文·断句与文化常识",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修上册·文言文（目录对齐）",
   "prerequisites": [
    "sc09"
   ],
   "summary": "断句抓名词代词、虚词位置、对话标志与对称结构；文化常识积累官职、礼俗、纪年。",
   "formula": "断句四抓：主谓、虚词（也/矣/乎）、曰字、对称结构",
   "examFreq": 4
  },
  {
   "id": "sc16",
   "name": "作文·议论文结构",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修上册·写作（目录对齐）",
   "prerequisites": [
    "sc12"
   ],
   "summary": "议论文三要素论点论据论证；结构常用并列、递进、对照，开头亮观点结尾回扣。",
   "formula": "议论文：亮观点→分论点（并列/递进）→论据+分析→回扣升华",
   "examFreq": 5
  },
  {
   "id": "sc17",
   "name": "语言运用·修辞与表达效果",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修上册·语言运用（目录对齐）",
   "prerequisites": [
    "sc11"
   ],
   "summary": "修辞辨析比喻拟人夸张排比设问反问，答题落到内容与情感效果。",
   "formula": "修辞题：辨修辞→析内容→点效果",
   "examFreq": 4
  },
  {
   "id": "sc18",
   "name": "名篇名句默写（公版）",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修上册·古诗文背诵（目录对齐）",
   "prerequisites": [
    "sc06"
   ],
   "summary": "默写重理解性默写：先理解题意指向的情感/哲理，再写准字形，防同音异形字。",
   "formula": "理解性默写：读懂指向→锁定名句→写准字形",
   "examFreq": 5
  },
  {
   "id": "sc19",
   "name": "小说阅读·主题探究",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修中册·小说（目录对齐）",
   "prerequisites": [
    "sc07"
   ],
   "summary": "主题探究综合人物命运、环境描写与结尾，联系时代背景谈普遍意义。",
   "formula": "主题=人物命运+社会环境+作者态度",
   "examFreq": 4
  },
  {
   "id": "sc20",
   "name": "文言文·史传文阅读",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修中册·史传（目录对齐）",
   "prerequisites": [
    "sc15"
   ],
   "summary": "史传文抓人物事迹与品格，读懂官职升降、事件因果，概括形象要有事迹支撑。",
   "formula": "史传：事迹→品格→评价，官职升降看褒贬",
   "examFreq": 4
  },
  {
   "id": "sc21",
   "name": "古诗词·炼字与诗眼",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修下册·古诗词（目录对齐）",
   "prerequisites": [
    "sc14"
   ],
   "summary": "炼字题释字义、描画面、点效果；诗眼是全诗最传神的字或句。",
   "formula": "炼字：释义→画面→效果（情感/氛围）",
   "examFreq": 4
  },
  {
   "id": "sc22",
   "name": "作文·素材运用与论证",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修中册·写作（目录对齐）",
   "prerequisites": [
    "sc16"
   ],
   "summary": "素材贵在典型、新颖、与论点贴合；论证方法举例、引用、对比、因果层层推进。",
   "formula": "素材三性：典型、新颖、贴合；用后必分析",
   "examFreq": 4
  },
  {
   "id": "sc23",
   "name": "现代文·多文本比较阅读",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修下册·现代文（目录对齐）",
   "prerequisites": [
    "sc13"
   ],
   "summary": "多文本比异同：观点、材料、方法、语言风格，答题分文本定位、逐点对应。",
   "formula": "比较阅读：定比较点→分文本找据→归纳异同",
   "examFreq": 4
  },
  {
   "id": "sc24",
   "name": "作文·任务驱动与思辨",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修下册·写作（目录对齐）",
   "prerequisites": [
    "sc22"
   ],
   "summary": "任务驱动作文先明确任务（身份、对象、文体），思辨作文兼顾两面、避免绝对化。",
   "formula": "任务驱动：身份+对象+文体+观点；思辨：两面看、找平衡",
   "examFreq": 5
  }
 ],
 "questions": [
  {
   "id": "sc01-q1",
   "kpId": "sc01",
   "type": "choice",
   "difficulty": 1,
   "stem": "阅读短文：「读书贵在思考。只记结论而不问来历，知识便是借来的；追问依据、比较异同，知识才成为自己的。」下列说法与原文一致的是（　）",
   "options": [
    "只记结论也能让知识成为自己的",
    "比较异同会妨碍思考",
    "读书不需要记忆任何结论",
    "追问依据有助于把知识变成自己的"
   ],
   "answer": "追问依据有助于把知识变成自己的",
   "answerIndex": 3,
   "explanation": "原文说追问依据、比较异同，知识才成为自己的。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc01-q2",
   "kpId": "sc01",
   "type": "choice",
   "difficulty": 2,
   "stem": "原文：「在一定条件下，适度压力能提高专注度，但压力过大则损害记忆。」下列推断正确的是（　）",
   "options": [
    "适度压力可能提高专注度",
    "压力与记忆无关",
    "压力对记忆只有好处",
    "压力越大专注度越高"
   ],
   "answer": "适度压力可能提高专注度",
   "answerIndex": 0,
   "explanation": "注意「一定条件下」「适度」的限定，A把程度夸大。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc01-q3",
   "kpId": "sc01",
   "type": "choice",
   "difficulty": 2,
   "stem": "原文：「调查显示，多数受访者支持延长图书馆开放时间。」下列说法与原文一致的是（　）",
   "options": [
    "所有受访者都支持",
    "图书馆已经延长了开放时间",
    "受访者反对延长开放时间",
    "多数受访者支持延长开放时间"
   ],
   "answer": "多数受访者支持延长开放时间",
   "answerIndex": 3,
   "explanation": "「多数」不能偷换成「所有」，支持也不等于已经实行。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc01-q4",
   "kpId": "sc01",
   "type": "fill",
   "difficulty": 1,
   "stem": "论述类阅读比对选项时，要特别核对的四个方面是：范围、程度、____和时态。",
   "options": [],
   "answer": "因果",
   "answerIndex": null,
   "explanation": "范围、程度、因果、时态是选项偷换的高频点。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc01-q5",
   "kpId": "sc01",
   "type": "solve",
   "difficulty": 3,
   "stem": "原文：「人工智能能快速生成文本，但它并不理解自己写的内容，其输出的可靠性取决于训练数据与使用者的核查。」请用一句话概括作者观点（不超过40字）。",
   "options": [],
   "answer": "人工智能能生成文本但不理解内容，输出是否可靠取决于数据与人的核查。",
   "answerIndex": null,
   "explanation": "概括要保留转折后的重点：不理解、需核查。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc02-q1",
   "kpId": "sc02",
   "type": "choice",
   "difficulty": 1,
   "stem": "小说以「我」的口吻讲述亲身经历，这种叙事视角是（　）",
   "options": [
    "第二人称视角",
    "第一人称有限视角",
    "全知视角",
    "上帝视角"
   ],
   "answer": "第一人称有限视角",
   "answerIndex": 1,
   "explanation": "「我」讲述亲历之事是第一人称有限视角，真实亲切但受视野限制。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc02-q2",
   "kpId": "sc02",
   "type": "choice",
   "difficulty": 2,
   "stem": "小说开头写老屋门前一棵枯树，结尾枯树抽出新芽。这一安排的主要作用是（　）",
   "options": [
    "拖延情节",
    "前后照应，象征人物境遇与希望的变化",
    "交代地理位置",
    "介绍植物知识"
   ],
   "answer": "前后照应，象征人物境遇与希望的变化",
   "answerIndex": 1,
   "explanation": "枯树到新芽前后照应，象征希望重生。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc02-q3",
   "kpId": "sc02",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列对「悬念」作用的理解正确的是（　）",
   "options": [
    "激发阅读兴趣，推动情节发展",
    "代替人物塑造",
    "与主题无关",
    "让读者放弃阅读"
   ],
   "answer": "激发阅读兴趣，推动情节发展",
   "answerIndex": 0,
   "explanation": "悬念制造期待，推动情节。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc02-q4",
   "kpId": "sc02",
   "type": "fill",
   "difficulty": 2,
   "stem": "情节发展的一般阶段是：开端、发展、____和结局。",
   "options": [],
   "answer": "高潮",
   "answerIndex": null,
   "explanation": "开端—发展—高潮—结局。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc02-q5",
   "kpId": "sc02",
   "type": "solve",
   "difficulty": 3,
   "stem": "微型小说：「他每天给阳台的花浇水，邻居说花早已枯死。他笑笑：『我浇的不是花，是等她回来的日子。』」请分析结尾一句的作用。",
   "options": [],
   "answer": "点明浇水实为寄托对远行亲人的思念与等待，升华主题，使平常行为有了情感重量，出人意料又在情理之中。",
   "answerIndex": null,
   "explanation": "结尾点题：行为背后的情感与主题。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc03-q1",
   "kpId": "sc03",
   "type": "choice",
   "difficulty": 1,
   "stem": "「枯藤老树昏鸦，小桥流水人家」中属于意象的是（　）",
   "options": [
    "的",
    "枯藤、老树、昏鸦",
    "人家以外的全部虚词",
    "小"
   ],
   "answer": "枯藤、老树、昏鸦",
   "answerIndex": 1,
   "explanation": "枯藤、老树、昏鸦等都是寄托情感的物象。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc03-q2",
   "kpId": "sc03",
   "type": "choice",
   "difficulty": 2,
   "stem": "马致远《天净沙·秋思》营造的意境特点是（　）",
   "options": [
    "萧瑟凄凉",
    "清新明丽",
    "雄浑壮阔",
    "热闹欢快"
   ],
   "answer": "萧瑟凄凉",
   "answerIndex": 0,
   "explanation": "枯藤老树昏鸦、古道西风瘦马，萧瑟凄凉，衬游子之悲。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc03-q3",
   "kpId": "sc03",
   "type": "choice",
   "difficulty": 2,
   "stem": "李白「举头望明月，低头思故乡」中「明月」寄托的情感是（　）",
   "options": [
    "建功立业",
    "田园之乐",
    "离别之恨",
    "思乡怀人"
   ],
   "answer": "思乡怀人",
   "answerIndex": 3,
   "explanation": "明月是思乡怀人的典型意象。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc03-q4",
   "kpId": "sc03",
   "type": "fill",
   "difficulty": 1,
   "stem": "诗歌中融入诗人情感的具体物象叫____，由意象组合成的整体艺术境界叫意境。",
   "options": [],
   "answer": "意象",
   "answerIndex": null,
   "explanation": "意象是物象，意境是整体境界。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc03-q5",
   "kpId": "sc03",
   "type": "solve",
   "difficulty": 3,
   "stem": "杜甫《登高》「无边落木萧萧下，不尽长江滚滚来」描绘了怎样的画面？表达了什么情感？",
   "options": [],
   "answer": "画面：无边无际的落叶萧萧而下，奔腾不息的长江滚滚而来，辽阔萧瑟。情感：感慨时光流逝、人生短暂与自身漂泊多病之悲。",
   "answerIndex": null,
   "explanation": "先描画面（落木、长江），再点时光流逝与身世之悲。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc04-q1",
   "kpId": "sc04",
   "type": "choice",
   "difficulty": 1,
   "stem": "「双兔傍地走」中「走」的意思是（　）",
   "options": [
    "离开",
    "奔跑",
    "行走",
    "散步"
   ],
   "answer": "奔跑",
   "answerIndex": 1,
   "explanation": "古汉语「走」是跑，「行」才是走。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc04-q2",
   "kpId": "sc04",
   "type": "choice",
   "difficulty": 2,
   "stem": "「率妻子邑人来此绝境」（《桃花源记》）中「妻子」指（　）",
   "options": [
    "儿女",
    "家人",
    "配偶",
    "妻子和儿女"
   ],
   "answer": "妻子和儿女",
   "answerIndex": 3,
   "explanation": "古义妻子=妻和子，是两个词。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc04-q3",
   "kpId": "sc04",
   "type": "choice",
   "difficulty": 2,
   "stem": "「学而时习之」中「习」的意思是（　）",
   "options": [
    "学习",
    "温习、复习",
    "习惯",
    "练习武艺"
   ],
   "answer": "温习、复习",
   "answerIndex": 1,
   "explanation": "「时习」是按时温习。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc04-q4",
   "kpId": "sc04",
   "type": "fill",
   "difficulty": 2,
   "stem": "「穷则独善其身」中「穷」的意思是____（填：贫穷/不得志）。",
   "options": [],
   "answer": "不得志",
   "answerIndex": null,
   "explanation": "「穷」与「达」相对，指仕途不得志。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc04-q5",
   "kpId": "sc04",
   "type": "solve",
   "difficulty": 3,
   "stem": "翻译：「兵者，国之大事，死生之地，存亡之道，不可不察也。」（《孙子兵法》）",
   "options": [],
   "answer": "战争是国家的大事，关系到军民的生死、国家的存亡，是不能不认真考察研究的。",
   "answerIndex": null,
   "explanation": "「兵」指战争，「察」指考察研究。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc05-q1",
   "kpId": "sc05",
   "type": "choice",
   "difficulty": 1,
   "stem": "「师者，所以传道受业解惑也」（韩愈《师说》）的句式是（　）",
   "options": [
    "被动句",
    "省略句",
    "倒装句",
    "判断句"
   ],
   "answer": "判断句",
   "answerIndex": 3,
   "explanation": "「……者，……也」是判断句标志。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc05-q2",
   "kpId": "sc05",
   "type": "choice",
   "difficulty": 2,
   "stem": "「蚓无爪牙之利」中「之」的作用是（　）",
   "options": [
    "结构助词，定语后置标志",
    "动词，到",
    "助词，无义",
    "代词，代蚯蚓"
   ],
   "answer": "结构助词，定语后置标志",
   "answerIndex": 0,
   "explanation": "「爪牙之利」=锋利的爪牙，之是定语后置标志。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc05-q3",
   "kpId": "sc05",
   "type": "choice",
   "difficulty": 2,
   "stem": "「不吾知也」正常的语序是（　）",
   "options": [
    "也吾不知",
    "知不吾也",
    "吾不知也",
    "不知吾也"
   ],
   "answer": "吾不知也",
   "answerIndex": 2,
   "explanation": "否定句中代词宾语前置：不吾知=不知吾。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc05-q4",
   "kpId": "sc05",
   "type": "fill",
   "difficulty": 2,
   "stem": "「为天下笑者，何也」中「为」表示____（填：被/替）。",
   "options": [],
   "answer": "被",
   "answerIndex": null,
   "explanation": "「为……」表被动：被天下人耻笑。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc05-q5",
   "kpId": "sc05",
   "type": "solve",
   "difficulty": 3,
   "stem": "翻译：「青，取之于蓝，而青于蓝。」（《荀子·劝学》）并指出两个「于」的区别。",
   "options": [],
   "answer": "靛青是从蓝草中提取的，却比蓝草颜色更青。第一个「于」表来源（从），第二个「于」表比较（比）。",
   "answerIndex": null,
   "explanation": "于：来源用「从」，比较用「比」。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc06-q1",
   "kpId": "sc06",
   "type": "choice",
   "difficulty": 1,
   "stem": "杜甫《春望》「感时花溅泪，恨别鸟惊心」表达的情感是（　）",
   "options": [
    "赏春之乐",
    "忧国伤时、思亲念家",
    "隐逸之情",
    "建功之志"
   ],
   "answer": "忧国伤时、思亲念家",
   "answerIndex": 1,
   "explanation": "安史之乱中忧国伤时、恨别思亲。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc06-q2",
   "kpId": "sc06",
   "type": "choice",
   "difficulty": 2,
   "stem": "陶渊明「采菊东篱下，悠然见南山」表达的情感是（　）",
   "options": [
    "忧国",
    "怀才不遇",
    "归隐田园的闲适淡泊",
    "思乡"
   ],
   "answer": "归隐田园的闲适淡泊",
   "answerIndex": 2,
   "explanation": "采菊见山，闲适淡泊的归隐之情。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc06-q3",
   "kpId": "sc06",
   "type": "choice",
   "difficulty": 2,
   "stem": "辛弃疾「了却君王天下事，赢得生前身后名。可怜白发生！」的情感是（　）",
   "options": [
    "思乡怀人",
    "离别不舍",
    "田园之乐",
    "报国无门、壮志难酬"
   ],
   "answer": "报国无门、壮志难酬",
   "answerIndex": 3,
   "explanation": "壮志未酬而白发已生，报国无门之悲。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc06-q4",
   "kpId": "sc06",
   "type": "fill",
   "difficulty": 1,
   "stem": "李清照「生当作人杰，死亦为鬼雄」表达的是____之情（填：爱国/思乡）。",
   "options": [],
   "answer": "爱国",
   "answerIndex": null,
   "explanation": "借项羽讽南宋苟安，抒爱国豪情。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc06-q5",
   "kpId": "sc06",
   "type": "solve",
   "difficulty": 3,
   "stem": "王维《山居秋暝》「明月松间照，清泉石上流」表达了诗人怎样的情感？请简析。",
   "options": [],
   "answer": "明月清泉、松石相映，画面清幽明净，表达诗人对山水田园的喜爱与归隐后宁静闲适的心境。",
   "answerIndex": null,
   "explanation": "清幽画面对应闲适归隐之情。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc07-q1",
   "kpId": "sc07",
   "type": "choice",
   "difficulty": 1,
   "stem": "分析人物形象最直接的依据是（　）",
   "options": [
    "人物的言行与细节描写",
    "小说字数",
    "出版年代",
    "作者生平"
   ],
   "answer": "人物的言行与细节描写",
   "answerIndex": 0,
   "explanation": "言行细节是概括性格的依据。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc07-q2",
   "kpId": "sc07",
   "type": "choice",
   "difficulty": 2,
   "stem": "鲁迅《祝福》中祥林嫂反复讲述阿毛被狼吃的故事，这一细节主要表现她（　）",
   "options": [
    "精神受重创、渴望同情却无人理解",
    "喜欢讲故事",
    "性格开朗",
    "记忆力好"
   ],
   "answer": "精神受重创、渴望同情却无人理解",
   "answerIndex": 0,
   "explanation": "反复诉说显其精神创伤与孤独无助。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc07-q3",
   "kpId": "sc07",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列属于侧面描写的是（　）",
   "options": [
    "通过旁人的惊叹表现他的威严",
    "写他的眼睛",
    "写他的动作",
    "写他的心理"
   ],
   "answer": "通过旁人的惊叹表现他的威严",
   "answerIndex": 0,
   "explanation": "借旁人反应衬托是侧面描写。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc07-q4",
   "kpId": "sc07",
   "type": "fill",
   "difficulty": 1,
   "stem": "通过人物的语言、动作、神态表现性格的描写叫____描写（填：正面/侧面）。",
   "options": [],
   "answer": "正面",
   "answerIndex": null,
   "explanation": "直接写人物本身是正面描写。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc07-q5",
   "kpId": "sc07",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：「老陈把最后一块饼掰成两半，大的塞给孙子，自己啃着小的，嘴里说：『爷爷不饿。』」请概括老陈的形象特点。",
   "options": [],
   "answer": "慈爱无私、疼爱孙辈、甘于牺牲自己：把大块给孙子、谎称不饿，表现长辈的疼爱与克制。",
   "answerIndex": null,
   "explanation": "动作+语言细节概括性格。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc08-q1",
   "kpId": "sc08",
   "type": "choice",
   "difficulty": 1,
   "stem": "新闻导语一般交代的核心要素不包括（　）",
   "options": [
    "何故",
    "何时何地",
    "何人何事",
    "作者的抒情"
   ],
   "answer": "作者的抒情",
   "answerIndex": 3,
   "explanation": "新闻导语客观交代五要素，不抒情。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc08-q2",
   "kpId": "sc08",
   "type": "choice",
   "difficulty": 2,
   "stem": "演讲稿中多次使用排比句的主要作用是（　）",
   "options": [
    "增加字数",
    "交代背景",
    "设置悬念",
    "增强气势与感染力"
   ],
   "answer": "增强气势与感染力",
   "answerIndex": 3,
   "explanation": "排比增强气势，感染听众。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc08-q3",
   "kpId": "sc08",
   "type": "choice",
   "difficulty": 2,
   "stem": "判断一则新闻可靠性，下列做法最合理的是（　）",
   "options": [
    "核对来源与多方印证",
    "看转发量",
    "看评论热度",
    "看标题是否吸引人"
   ],
   "answer": "核对来源与多方印证",
   "answerIndex": 0,
   "explanation": "来源可靠、多方印证才可信。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc08-q4",
   "kpId": "sc08",
   "type": "fill",
   "difficulty": 1,
   "stem": "新闻的生命是____性（填：真实/文学）。",
   "options": [],
   "answer": "真实",
   "answerIndex": null,
   "explanation": "真实性是新闻的生命。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc08-q5",
   "kpId": "sc08",
   "type": "solve",
   "difficulty": 3,
   "stem": "为班级演讲《把时间用在刀刃上》写一句运用排比的开场白。",
   "options": [],
   "answer": "示例：时间给勤奋者以收获，给拖延者以遗憾，给珍惜者以未来——今天我们谈谈如何把时间用在刀刃上。",
   "answerIndex": null,
   "explanation": "排比开场，点明主题。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc09-q1",
   "kpId": "sc09",
   "type": "choice",
   "difficulty": 1,
   "stem": "文言翻译中人名、地名、官职名一般采用的方法是（　）",
   "options": [
    "保留不译",
    "删去",
    "音译改写",
    "意译"
   ],
   "answer": "保留不译",
   "answerIndex": 0,
   "explanation": "专有名词保留不译，即「留」。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc09-q2",
   "kpId": "sc09",
   "type": "choice",
   "difficulty": 2,
   "stem": "「一鼓作气，再而衰，三而竭」中「再」的意思是（　）",
   "options": [
    "又一次次",
    "重新",
    "第二次",
    "再次"
   ],
   "answer": "第二次",
   "answerIndex": 2,
   "explanation": "「再」古义为第二次，与「一、三」对应。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc09-q3",
   "kpId": "sc09",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列翻译正确的是（　）",
   "options": [
    "「妻子」古义：妻子和儿女",
    "「涕」古义：鼻涕",
    "「走马观花」：走着看花",
    "「去国怀乡」：去往国家"
   ],
   "answer": "「妻子」古义：妻子和儿女",
   "answerIndex": 0,
   "explanation": "妻子古义妻与子；涕古义眼泪；去=离开。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc09-q4",
   "kpId": "sc09",
   "type": "fill",
   "difficulty": 2,
   "stem": "「涕泗横流」中「涕」指____（填：眼泪/鼻涕）。",
   "options": [],
   "answer": "眼泪",
   "answerIndex": null,
   "explanation": "古汉语涕=眼泪，泗=鼻涕。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc09-q5",
   "kpId": "sc09",
   "type": "solve",
   "difficulty": 3,
   "stem": "翻译：「不积跬步，无以至千里；不积小流，无以成江海。」（《劝学》）",
   "options": [],
   "answer": "不积累一小步一小步，就没有办法到达千里之外；不汇聚细小的水流，就没有办法形成江河大海。",
   "answerIndex": null,
   "explanation": "跬步=半步/小步，无以=没有办法。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc10-q1",
   "kpId": "sc10",
   "type": "choice",
   "difficulty": 1,
   "stem": "《劝学》「青，取之于蓝，而青于蓝」运用的论证方法是（　）",
   "options": [
    "举例论证",
    "比喻论证",
    "道理论证",
    "引用论证"
   ],
   "answer": "比喻论证",
   "answerIndex": 1,
   "explanation": "以靛青喻学习可超越，属比喻论证。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc10-q2",
   "kpId": "sc10",
   "type": "choice",
   "difficulty": 2,
   "stem": "《师说》「圣人无常师」一句的作用是（　）",
   "options": [
    "交代背景",
    "提出中心论点",
    "为下文举例作铺垫并支撑从师学习的观点",
    "描写人物"
   ],
   "answer": "为下文举例作铺垫并支撑从师学习的观点",
   "answerIndex": 2,
   "explanation": "圣人尚且无常师，支撑人人应从师。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc10-q3",
   "kpId": "sc10",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列属于对比论证的是（　）",
   "options": [
    "君子博学而日参省乎己",
    "学不可以已",
    "骐骥一跃，不能十步；驽马十驾，功在不舍",
    "积土成山"
   ],
   "answer": "骐骥一跃，不能十步；驽马十驾，功在不舍",
   "answerIndex": 2,
   "explanation": "骐骥与驽马对比，突出坚持。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc10-q4",
   "kpId": "sc10",
   "type": "fill",
   "difficulty": 1,
   "stem": "《劝学》的中心论点是「学不可以____」。",
   "options": [],
   "answer": "已",
   "answerIndex": null,
   "explanation": "学不可以已：学习不能停止。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc10-q5",
   "kpId": "sc10",
   "type": "solve",
   "difficulty": 3,
   "stem": "《劝学》用「木受绳则直，金就砺则利」说明什么道理？用了什么方法？",
   "options": [],
   "answer": "说明人经过学习、改造可以改变自己、提升自己；运用比喻论证，以木经墨线、金经磨砺类比学习的作用。",
   "answerIndex": null,
   "explanation": "喻体—本体对应：改造使人进步。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc11-q1",
   "kpId": "sc11",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列成语使用正确的是（　）",
   "options": [
    "面对困难，他首当其冲地冲在最前面受责难",
    "这部电影情节曲折，差强人意，观众大失所望",
    "他首当其冲，第一个报名参加比赛",
    "他的发言抛砖引玉，赢得满堂喝彩"
   ],
   "answer": "面对困难，他首当其冲地冲在最前面受责难",
   "answerIndex": 0,
   "explanation": "首当其冲=首先受到冲击；差强人意=大体令人满意。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc11-q2",
   "kpId": "sc11",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列句子没有语病的是（　）",
   "options": [
    "他的写作水平明显改进了",
    "同学们认真讨论并听取了校长的报告",
    "通过这次活动，使我受到教育",
    "我们要发扬和继承优良传统"
   ],
   "answer": "我们要发扬和继承优良传统",
   "answerIndex": 3,
   "explanation": "A缺主语，B搭配不当（水平提高），D语序不当（先听取后讨论）。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc11-q3",
   "kpId": "sc11",
   "type": "choice",
   "difficulty": 2,
   "stem": "「万人空巷」的意思是（　）",
   "options": [
    "家家户户的人都从巷子里出来，多形容庆祝、欢迎的盛况",
    "无人居住",
    "巷子很空",
    "街上空无一人"
   ],
   "answer": "家家户户的人都从巷子里出来，多形容庆祝、欢迎的盛况",
   "answerIndex": 0,
   "explanation": "万人空巷指人都出来了，形容盛况。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc11-q4",
   "kpId": "sc11",
   "type": "fill",
   "difficulty": 2,
   "stem": "「差强人意」的意思是大体上还能使人____（填：满意/不满意）。",
   "options": [],
   "answer": "满意",
   "answerIndex": null,
   "explanation": "差强人意=大体令人满意。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc11-q5",
   "kpId": "sc11",
   "type": "solve",
   "difficulty": 3,
   "stem": "修改病句：「由于天气的原因，使运动会推迟举行。」并说明病因。",
   "options": [],
   "answer": "改为「由于天气的原因，运动会推迟举行」或「天气的原因使运动会推迟举行」。病因：滥用介词「由于……使」造成主语残缺。",
   "answerIndex": null,
   "explanation": "去掉「由于」或「使」，补主语。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc12-q1",
   "kpId": "sc12",
   "type": "choice",
   "difficulty": 1,
   "stem": "材料作文审题的第一步是（　）",
   "options": [
    "先写开头",
    "凑字数",
    "提炼材料的核心概念与主旨",
    "背范文"
   ],
   "answer": "提炼材料的核心概念与主旨",
   "answerIndex": 2,
   "explanation": "先提炼核心概念再定立意角度。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc12-q2",
   "kpId": "sc12",
   "type": "choice",
   "difficulty": 2,
   "stem": "题目《慢下来的智慧》审题关键词是（　）",
   "options": [
    "的",
    "智慧",
    "慢下来与智慧的关系",
    "下来"
   ],
   "answer": "慢下来与智慧的关系",
   "answerIndex": 2,
   "explanation": "关键词是「慢下来」，落点在「智慧」，须写二者关系。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc12-q3",
   "kpId": "sc12",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列立意最切合材料「老匠人十年只打一把壶，壶成之日，众人惊叹其精」的是（　）",
   "options": [
    "老人的生活",
    "专注与匠心成就精品",
    "壶的制作工艺",
    "惊叹的人很多"
   ],
   "answer": "专注与匠心成就精品",
   "answerIndex": 1,
   "explanation": "核心概念是专注匠心。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc12-q4",
   "kpId": "sc12",
   "type": "fill",
   "difficulty": 1,
   "stem": "立意的基本要求是准确、____和新颖。",
   "options": [],
   "answer": "深刻",
   "answerIndex": null,
   "explanation": "准确、深刻、新颖。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc12-q5",
   "kpId": "sc12",
   "type": "solve",
   "difficulty": 3,
   "stem": "材料：有人说「快」是时代的速度，也有人说「慢」是生活的品质。请拟一个立意并说明理由。",
   "options": [],
   "answer": "示例立意：快慢有度，方得从容。理由：既回应时代对效率的要求，又肯定慢的品质，避免非此即彼，体现思辨。",
   "answerIndex": null,
   "explanation": "立意须兼顾材料两面，体现思辨。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc13-q1",
   "kpId": "sc13",
   "type": "choice",
   "difficulty": 1,
   "stem": "散文「形散神聚」中「神」指（　）",
   "options": [
    "中心思想与情感",
    "神话人物",
    "作者",
    "文章长度"
   ],
   "answer": "中心思想与情感",
   "answerIndex": 0,
   "explanation": "神=主旨情感，形散而神不散。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc13-q2",
   "kpId": "sc13",
   "type": "choice",
   "difficulty": 2,
   "stem": "赏析句子「月光如流水一般，静静地泻在这一片叶子和花上」（朱自清《荷塘月色》）修辞与效果正确的是（　）",
   "options": [
    "夸张，突出月光强烈",
    "拟人，写花会说话",
    "排比，增强气势",
    "比喻兼通感，写出月光的柔和流动之美"
   ],
   "answer": "比喻兼通感，写出月光的柔和流动之美",
   "answerIndex": 3,
   "explanation": "月光如流水是比喻，「泻」写流动感，柔和静美。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc13-q3",
   "kpId": "sc13",
   "type": "choice",
   "difficulty": 2,
   "stem": "散文线索可以是（　）",
   "options": [
    "只有人物",
    "只有时间",
    "人、物、情、事、时间、空间等",
    "只有地点"
   ],
   "answer": "人、物、情、事、时间、空间等",
   "answerIndex": 2,
   "explanation": "线索形式多样，物线、情线常见。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc13-q4",
   "kpId": "sc13",
   "type": "fill",
   "difficulty": 1,
   "stem": "《荷塘月色》的情感基调是淡淡的喜悦与淡淡的____交织。",
   "options": [],
   "answer": "哀愁",
   "answerIndex": null,
   "explanation": "淡淡哀愁与淡淡喜悦交织。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc13-q5",
   "kpId": "sc13",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：「母亲把旧毛衣拆了又织，线还是那些线，只是我长高了，毛衣也跟着长。」请赏析这句话的情感内涵。",
   "options": [],
   "answer": "拆织毛衣写母亲的节俭与用心，「毛衣跟着长」暗含母爱随岁月陪伴成长，平淡叙述中见深情。",
   "answerIndex": null,
   "explanation": "细节见深情：节俭、用心、陪伴。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc14-q1",
   "kpId": "sc14",
   "type": "choice",
   "difficulty": 1,
   "stem": "李商隐「庄生晓梦迷蝴蝶，望帝春心托杜鹃」运用的手法是（　）",
   "options": [
    "排比",
    "设问",
    "夸张",
    "用典"
   ],
   "answer": "用典",
   "answerIndex": 3,
   "explanation": "庄生梦蝶、望帝化鹃都是典故。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc14-q2",
   "kpId": "sc14",
   "type": "choice",
   "difficulty": 2,
   "stem": "「以乐景写哀情」属于（　）",
   "options": [
    "象征",
    "反衬",
    "正衬",
    "用典"
   ],
   "answer": "反衬",
   "answerIndex": 1,
   "explanation": "乐景衬哀情是反衬（哀乐倍增）。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc14-q3",
   "kpId": "sc14",
   "type": "choice",
   "difficulty": 2,
   "stem": "杜甫「会当凌绝顶，一览众山小」表达的情感与手法是（　）",
   "options": [
    "用典写怀古",
    "象征写品格",
    "直抒胸臆，抒登临豪情与抱负",
    "借景抒情写哀伤"
   ],
   "answer": "直抒胸臆，抒登临豪情与抱负",
   "answerIndex": 2,
   "explanation": "直抒胸臆，豪情壮志。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc14-q4",
   "kpId": "sc14",
   "type": "fill",
   "difficulty": 2,
   "stem": "借具体事物寄托抽象情感或品格的手法叫____。",
   "options": [],
   "answer": "象征",
   "answerIndex": null,
   "explanation": "象征：托物言志。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc14-q5",
   "kpId": "sc14",
   "type": "solve",
   "difficulty": 3,
   "stem": "苏轼《念奴娇·赤壁怀古》「人生如梦，一尊还酹江月」用了什么手法？表达什么情感？",
   "options": [],
   "answer": "比喻（人生如梦）兼直抒胸臆；表达功业未成、人生短暂的感慨，以及旷达超脱、以酒祭月的洒脱。",
   "answerIndex": null,
   "explanation": "比喻+直抒：感慨中见旷达。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc15-q1",
   "kpId": "sc15",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列断句正确的是（　）",
   "options": [
    "学不/可以已",
    "学不可以/已",
    "学/不可以已",
    "学不可以已/"
   ],
   "answer": "学/不可以已",
   "answerIndex": 2,
   "explanation": "「学/不可以已」主谓分明。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc15-q2",
   "kpId": "sc15",
   "type": "choice",
   "difficulty": 2,
   "stem": "古代「弱冠」指男子年龄（　）",
   "options": [
    "十五岁",
    "三十岁",
    "二十岁",
    "四十岁"
   ],
   "answer": "二十岁",
   "answerIndex": 2,
   "explanation": "弱冠=二十岁；而立三十，不惑四十。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc15-q3",
   "kpId": "sc15",
   "type": "choice",
   "difficulty": 2,
   "stem": "「臣本布衣，躬耕于南阳」中「布衣」指（　）",
   "options": [
    "平民百姓",
    "官员",
    "商人",
    "布做的衣服"
   ],
   "answer": "平民百姓",
   "answerIndex": 0,
   "explanation": "布衣代指平民。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc15-q4",
   "kpId": "sc15",
   "type": "fill",
   "difficulty": 1,
   "stem": "古代男子三十岁称「而立」，四十岁称「____」。",
   "options": [],
   "answer": "不惑",
   "answerIndex": null,
   "explanation": "三十而立，四十不惑，五十知天命。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc15-q5",
   "kpId": "sc15",
   "type": "solve",
   "difficulty": 3,
   "stem": "给句子断句（用/标示）：「师者所以传道受业解惑也人非生而知之者孰能无惑」",
   "options": [],
   "answer": "师者/所以传道受业解惑也/人非生而知之者/孰能无惑。",
   "answerIndex": null,
   "explanation": "抓判断句标志「者…也」与疑问词「孰」。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc16-q1",
   "kpId": "sc16",
   "type": "choice",
   "difficulty": 1,
   "stem": "议论文的三要素是（　）",
   "options": [
    "论点论据论证",
    "人物情节环境",
    "开头中间结尾",
    "时间地点人物"
   ],
   "answer": "论点论据论证",
   "answerIndex": 0,
   "explanation": "论点、论据、论证。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc16-q2",
   "kpId": "sc16",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列属于递进式结构的是（　）",
   "options": [
    "事例一、事例二、事例三并列",
    "正方观点与反方观点对照",
    "总—分—总",
    "是什么—为什么—怎么办"
   ],
   "answer": "是什么—为什么—怎么办",
   "answerIndex": 3,
   "explanation": "是什么为什么怎么办层层递进。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc16-q3",
   "kpId": "sc16",
   "type": "choice",
   "difficulty": 2,
   "stem": "议论文中举例之后最关键的一步是（　）",
   "options": [
    "再举一例",
    "抒情",
    "结合论点分析事例",
    "描写"
   ],
   "answer": "结合论点分析事例",
   "answerIndex": 2,
   "explanation": "例后分析，把事例与论点勾连。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc16-q4",
   "kpId": "sc16",
   "type": "fill",
   "difficulty": 1,
   "stem": "议论文开头亮明中心论点，结尾要____论点并升华。",
   "options": [],
   "answer": "回扣",
   "answerIndex": null,
   "explanation": "结尾回扣论点。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc16-q5",
   "kpId": "sc16",
   "type": "solve",
   "difficulty": 3,
   "stem": "以「坚持」为中心论点，拟两个并列式分论点。",
   "options": [],
   "answer": "示例：坚持是突破困境的钥匙；坚持是抵达目标的桥梁。（两分论点并列支撑中心论点即可）",
   "answerIndex": null,
   "explanation": "分论点须并列且支撑中心论点。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc17-q1",
   "kpId": "sc17",
   "type": "choice",
   "difficulty": 1,
   "stem": "「弯弯的月亮像小船」运用的修辞是（　）",
   "options": [
    "夸张",
    "排比",
    "拟人",
    "比喻"
   ],
   "answer": "比喻",
   "answerIndex": 3,
   "explanation": "月亮像小船，本体喻体相似，是比喻。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc17-q2",
   "kpId": "sc17",
   "type": "choice",
   "difficulty": 2,
   "stem": "「小草偷偷地从土里钻出来」运用的修辞是（　）",
   "options": [
    "反问",
    "比喻",
    "拟人",
    "夸张"
   ],
   "answer": "拟人",
   "answerIndex": 2,
   "explanation": "「偷偷地钻」把小草当人写，拟人。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc17-q3",
   "kpId": "sc17",
   "type": "choice",
   "difficulty": 2,
   "stem": "「飞流直下三千尺」运用的修辞是（　）",
   "options": [
    "夸张",
    "设问",
    "对偶",
    "比喻"
   ],
   "answer": "夸张",
   "answerIndex": 0,
   "explanation": "三千尺夸张写瀑布之高。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc17-q4",
   "kpId": "sc17",
   "type": "fill",
   "difficulty": 1,
   "stem": "用疑问形式表达确定意思、加强语气的修辞叫____。",
   "options": [],
   "answer": "反问",
   "answerIndex": null,
   "explanation": "反问：问而不答，答案在问句中。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc17-q5",
   "kpId": "sc17",
   "type": "solve",
   "difficulty": 3,
   "stem": "赏析：「时间是一把刻刀，在我们脸上留下痕迹。」的修辞及效果。",
   "options": [],
   "answer": "比喻，把时间比作刻刀，生动写出岁月改变容颜、无情流逝的特点，形象可感。",
   "answerIndex": null,
   "explanation": "比喻：本体时间，喻体刻刀。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc18-q1",
   "kpId": "sc18",
   "type": "choice",
   "difficulty": 1,
   "stem": "下列书写正确的是（　）",
   "options": [
    "沧海一粟",
    "沧海一速",
    "苍海一粟",
    "沧海一栗"
   ],
   "answer": "沧海一粟",
   "answerIndex": 0,
   "explanation": "粟是小米，沧海一粟喻渺小。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc18-q2",
   "kpId": "sc18",
   "type": "choice",
   "difficulty": 2,
   "stem": "「锲而不舍，金石可镂」中「锲」的意思是（　）",
   "options": [
    "放弃",
    "坚持",
    "雕刻",
    "契约"
   ],
   "answer": "雕刻",
   "answerIndex": 2,
   "explanation": "锲=雕刻，锲而不舍指坚持不懈。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc18-q3",
   "kpId": "sc18",
   "type": "choice",
   "difficulty": 2,
   "stem": "表达「学习要专心致志」最贴切的名句是（　）",
   "options": [
    "用心一也",
    "积土成山",
    "青出于蓝",
    "学不可以已"
   ],
   "answer": "用心一也",
   "answerIndex": 0,
   "explanation": "《劝学》：用心一也，专心致志。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc18-q4",
   "kpId": "sc18",
   "type": "fill",
   "difficulty": 1,
   "stem": "补写：不积跬步，____；不积小流，无以成江海。",
   "options": [],
   "answer": "无以至千里",
   "answerIndex": null,
   "explanation": "《劝学》名句。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc18-q5",
   "kpId": "sc18",
   "type": "solve",
   "difficulty": 3,
   "stem": "补写名句：________，________。此情可待成追忆，只是当时已惘然。（李商隐《锦瑟》）",
   "options": [],
   "answer": "锦瑟无端五十弦，一弦一柱思华年",
   "answerIndex": null,
   "explanation": "李商隐《锦瑟》首联。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc19-q1",
   "kpId": "sc19",
   "type": "choice",
   "difficulty": 1,
   "stem": "探究小说主题最可靠的路径是（　）",
   "options": [
    "查作者生日",
    "数字数",
    "看标题猜",
    "综合人物命运、环境与结尾分析"
   ],
   "answer": "综合人物命运、环境与结尾分析",
   "answerIndex": 3,
   "explanation": "综合人物、环境、结尾。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc19-q2",
   "kpId": "sc19",
   "type": "choice",
   "difficulty": 2,
   "stem": "小说结尾「他望着空荡荡的站台，火车早已开走」最可能暗示的主题是（　）",
   "options": [
    "火车很快",
    "站台很空",
    "错过与遗憾",
    "旅行愉快"
   ],
   "answer": "错过与遗憾",
   "answerIndex": 2,
   "explanation": "空站台、车已走，暗示错过与遗憾。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc19-q3",
   "kpId": "sc19",
   "type": "choice",
   "difficulty": 2,
   "stem": "环境描写对主题的作用通常是（　）",
   "options": [
    "拖延情节",
    "凑字数",
    "烘托氛围、暗示社会背景",
    "介绍地理"
   ],
   "answer": "烘托氛围、暗示社会背景",
   "answerIndex": 2,
   "explanation": "环境烘托氛围、暗示背景。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc19-q4",
   "kpId": "sc19",
   "type": "fill",
   "difficulty": 1,
   "stem": "小说三要素是人物、情节和____。",
   "options": [],
   "answer": "环境",
   "answerIndex": null,
   "explanation": "人物、情节、环境。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc19-q5",
   "kpId": "sc19",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：老人守着即将拆迁的老街小店，最后一天仍把招牌擦得发亮。请概括主题。",
   "options": [],
   "answer": "在时代变迁中坚守匠心与尊严，对消逝的生活方式的眷恋与体面告别。",
   "answerIndex": null,
   "explanation": "人物行为+时代背景提炼主题。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc20-q1",
   "kpId": "sc20",
   "type": "choice",
   "difficulty": 1,
   "stem": "史传文阅读的核心任务是（　）",
   "options": [
    "把握人物事迹与品格",
    "数官职",
    "背年代",
    "记地名"
   ],
   "answer": "把握人物事迹与品格",
   "answerIndex": 0,
   "explanation": "事迹与品格是核心。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc20-q2",
   "kpId": "sc20",
   "type": "choice",
   "difficulty": 2,
   "stem": "「迁」在史传文中多表示官职（　）",
   "options": [
    "辞官",
    "调动（多为升迁）",
    "降职",
    "罢免"
   ],
   "answer": "调动（多为升迁）",
   "answerIndex": 1,
   "explanation": "迁多为升迁调动；左迁才是贬谪。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc20-q3",
   "kpId": "sc20",
   "type": "choice",
   "difficulty": 2,
   "stem": "「左迁」的意思是（　）",
   "options": [
    "升官",
    "降职贬谪",
    "调往左边",
    "辞官"
   ],
   "answer": "降职贬谪",
   "answerIndex": 1,
   "explanation": "左迁=贬官，如白居易左迁江州。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc20-q4",
   "kpId": "sc20",
   "type": "fill",
   "difficulty": 2,
   "stem": "古代官员被罢免称「免」，升职称「擢」，降职称「____」。",
   "options": [],
   "answer": "贬",
   "answerIndex": null,
   "explanation": "贬谪降职。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc20-q5",
   "kpId": "sc20",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：「（他）每遇灾年，辄开仓赈济，不待上命，民赖以活者万计。」概括其品格。",
   "options": [],
   "answer": "心系百姓、敢于担当、救灾果断：灾年开仓赈济不等上级命令，救活百姓众多。",
   "answerIndex": null,
   "explanation": "事迹支撑品格概括。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc21-q1",
   "kpId": "sc21",
   "type": "choice",
   "difficulty": 1,
   "stem": "「春风又绿江南岸」中「绿」字妙在（　）",
   "options": [
    "颜色好看",
    "押韵",
    "字数整齐",
    "形容词作动词，写出春风吹绿江南的动态与生机"
   ],
   "answer": "形容词作动词，写出春风吹绿江南的动态与生机",
   "answerIndex": 3,
   "explanation": "绿作动词，动态传神。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc21-q2",
   "kpId": "sc21",
   "type": "choice",
   "difficulty": 2,
   "stem": "「僧敲月下门」中「敲」比「推」好在（　）",
   "options": [
    "声音大",
    "笔画多",
    "字形复杂",
    "以声衬静、显访友礼貌与夜的寂静"
   ],
   "answer": "以声衬静、显访友礼貌与夜的寂静",
   "answerIndex": 3,
   "explanation": "敲门声衬夜静，更有礼貌。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc21-q3",
   "kpId": "sc21",
   "type": "choice",
   "difficulty": 2,
   "stem": "「诗眼」指（　）",
   "options": [
    "诗人的眼睛",
    "诗的最后一句",
    "诗的标题",
    "全诗最传神的字或句"
   ],
   "answer": "全诗最传神的字或句",
   "answerIndex": 3,
   "explanation": "诗眼是最传神处。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc21-q4",
   "kpId": "sc21",
   "type": "fill",
   "difficulty": 2,
   "stem": "「红杏枝头春意闹」中「闹」字以____衬静，写春意盎然。",
   "options": [],
   "answer": "动",
   "answerIndex": null,
   "explanation": "闹以动衬静，春意蓬勃。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc21-q5",
   "kpId": "sc21",
   "type": "solve",
   "difficulty": 3,
   "stem": "赏析杜甫「星垂平野阔，月涌大江流」中「垂」「涌」的妙处。",
   "options": [],
   "answer": "「垂」写星空低垂、平野辽阔的压迫感；「涌」写月光随江水涌动的动态，二字化静为动，境界雄浑阔大。",
   "answerIndex": null,
   "explanation": "炼字：化静为动、境界阔大。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc22-q1",
   "kpId": "sc22",
   "type": "choice",
   "difficulty": 1,
   "stem": "议论文素材选择的首要标准是（　）",
   "options": [
    "越古越好",
    "越多越好",
    "越长越好",
    "典型且与论点贴合"
   ],
   "answer": "典型且与论点贴合",
   "answerIndex": 3,
   "explanation": "典型贴合最重要。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc22-q2",
   "kpId": "sc22",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列论证方法属于引用论证的是（　）",
   "options": [
    "引「天行健，君子以自强不息」",
    "分析原因",
    "举司马迁事例",
    "正反对比"
   ],
   "answer": "引「天行健，君子以自强不息」",
   "answerIndex": 0,
   "explanation": "引用名言属引用论证。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc22-q3",
   "kpId": "sc22",
   "type": "choice",
   "difficulty": 2,
   "stem": "素材运用后分析的作用是（　）",
   "options": [
    "描写",
    "凑字数",
    "揭示素材与论点的内在联系",
    "抒情"
   ],
   "answer": "揭示素材与论点的内在联系",
   "answerIndex": 2,
   "explanation": "分析勾连素材与论点。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc22-q4",
   "kpId": "sc22",
   "type": "fill",
   "difficulty": 1,
   "stem": "论证方法主要有举例论证、引用论证、对比论证和____论证。",
   "options": [],
   "answer": "因果",
   "answerIndex": null,
   "explanation": "因果论证分析事理。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc22-q5",
   "kpId": "sc22",
   "type": "solve",
   "difficulty": 3,
   "stem": "为论点「慢工出细活」选一个素材并写一句分析。",
   "options": [],
   "answer": "示例：故宫文物修复师数年修复一幅古画，终使千年丹青重现——慢不是拖延，而是对品质的敬畏，细活正出于慢工。",
   "answerIndex": null,
   "explanation": "素材+分析勾连论点。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc23-q1",
   "kpId": "sc23",
   "type": "choice",
   "difficulty": 1,
   "stem": "多文本比较阅读的第一步是（　）",
   "options": [
    "先写结论",
    "明确比较点（观点/方法/风格）",
    "背诵",
    "数字数"
   ],
   "answer": "明确比较点（观点/方法/风格）",
   "answerIndex": 1,
   "explanation": "先定比较点再找据。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc23-q2",
   "kpId": "sc23",
   "type": "choice",
   "difficulty": 2,
   "stem": "文本一主张「读书贵精」，文本二主张「读书贵博」。二者关系是（　）",
   "options": [
    "毫无关系",
    "文本二否定读书",
    "完全相同",
    "观点各有侧重，可互补"
   ],
   "answer": "观点各有侧重，可互补",
   "answerIndex": 3,
   "explanation": "精与博侧重不同，可互补。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc23-q3",
   "kpId": "sc23",
   "type": "choice",
   "difficulty": 2,
   "stem": "比较两文语言风格时应关注（　）",
   "options": [
    "用词、句式与修辞特点",
    "字数",
    "发表年份",
    "作者年龄"
   ],
   "answer": "用词、句式与修辞特点",
   "answerIndex": 0,
   "explanation": "语言风格看用词句式修辞。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc23-q4",
   "kpId": "sc23",
   "type": "fill",
   "difficulty": 1,
   "stem": "比较阅读答题要分文本____、逐点对应，避免张冠李戴。",
   "options": [],
   "answer": "定位",
   "answerIndex": null,
   "explanation": "分文本定位找据。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc23-q5",
   "kpId": "sc23",
   "type": "solve",
   "difficulty": 3,
   "stem": "文本一用数据论证城市绿化之效，文本二用亲身见闻写绿化之美。比较二者论证方式的异同。",
   "options": [],
   "answer": "同：都肯定绿化价值。异：文本一用数据，客观理性、说服力强；文本二用见闻，感性生动、感染力强。",
   "answerIndex": null,
   "explanation": "同异分述，结合论证方式。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc24-q1",
   "kpId": "sc24",
   "type": "choice",
   "difficulty": 1,
   "stem": "任务驱动型作文审题首先要明确（　）",
   "options": [
    "范文",
    "任务：身份、对象、文体与观点要求",
    "字数",
    "标题"
   ],
   "answer": "任务：身份、对象、文体与观点要求",
   "answerIndex": 1,
   "explanation": "先明任务再立意。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  },
  {
   "id": "sc24-q2",
   "kpId": "sc24",
   "type": "choice",
   "difficulty": 2,
   "stem": "下列观点最具思辨性的是（　）",
   "options": [
    "科技只有好处",
    "科技与人无关",
    "科技利弊并存，关键在合理运用",
    "科技全是坏处"
   ],
   "answer": "科技利弊并存，关键在合理运用",
   "answerIndex": 2,
   "explanation": "兼顾两面、指出关键，具思辨。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  },
  {
   "id": "sc24-q3",
   "kpId": "sc24",
   "type": "choice",
   "difficulty": 2,
   "stem": "写给校长的建议信，语体应（　）",
   "options": [
    "随意调侃",
    "命令式",
    "得体礼貌、理由充分",
    "只抒情"
   ],
   "answer": "得体礼貌、理由充分",
   "answerIndex": 2,
   "explanation": "对象决定语体：得体礼貌。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  },
  {
   "id": "sc24-q4",
   "kpId": "sc24",
   "type": "fill",
   "difficulty": 1,
   "stem": "思辨作文要避免____化表述，如「一定」「全部」「永远」。",
   "options": [],
   "answer": "绝对",
   "answerIndex": null,
   "explanation": "避免绝对化。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  },
  {
   "id": "sc24-q5",
   "kpId": "sc24",
   "type": "solve",
   "difficulty": 3,
   "stem": "任务：以学生代表身份给学校写一封关于「延长图书馆开放时间」的建议信，拟开头与一条理由。",
   "options": [],
   "answer": "示例开头：尊敬的校领导：您好！我是高二学生代表。理由：晚自习后仍有同学需查阅资料，延长开放可满足学习需求、营造读书氛围。",
   "answerIndex": null,
   "explanation": "身份对象文体齐全，理由具体。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  }
 ],
 "probes": [
  {
   "id": "sc01-p1",
   "kpId": "sc01",
   "stem": "选项把原文的「部分」说成「全部」，属于哪种错误？",
   "options": [
    "范围扩大",
    "无中生有",
    "时态错误",
    "因果倒置"
   ],
   "answer": "范围扩大",
   "answerIndex": 0,
   "explanation": "部分≠全部，是范围偷换。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc01-p2",
   "kpId": "sc01",
   "stem": "做论述类选择题最可靠的方法是？",
   "options": [
    "凭印象选",
    "选最长的",
    "选绝对化表述",
    "回原文定位对应句逐词比对"
   ],
   "answer": "回原文定位对应句逐词比对",
   "answerIndex": 3,
   "explanation": "定位原文、逐词比对最可靠。",
   "rootCauseHint": "选项偷换范围（部分说成全部）、程度（可能说成必然）或因果倒置，未回原文逐词比对。"
  },
  {
   "id": "sc02-p1",
   "kpId": "sc02",
   "stem": "第一人称叙事的优点主要是？",
   "options": [
    "无所不知",
    "能写所有人心理",
    "真实亲切、便于抒情",
    "没有局限"
   ],
   "answer": "真实亲切、便于抒情",
   "answerIndex": 2,
   "explanation": "第一人称真实亲切，但视野有限。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc02-p2",
   "kpId": "sc02",
   "stem": "分析某情节作用时应从哪三方面想？",
   "options": [
    "人物、主题、结构",
    "作者、年代、出版社",
    "字数、段落、标点",
    "开头、中间、结尾"
   ],
   "answer": "人物、主题、结构",
   "answerIndex": 0,
   "explanation": "人物、主题、结构三角度。",
   "rootCauseHint": "只复述情节不分析作用，或把叙事视角与作者混为一谈。"
  },
  {
   "id": "sc03-p1",
   "kpId": "sc03",
   "stem": "「月亮」在古诗中常寄托什么情感？",
   "options": [
    "丰收喜悦",
    "求仙问道",
    "战争胜利",
    "思乡怀人"
   ],
   "answer": "思乡怀人",
   "answerIndex": 3,
   "explanation": "明月多寄思乡怀人之情。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc03-p2",
   "kpId": "sc03",
   "stem": "意境题答题顺序是？",
   "options": [
    "先情感后画面",
    "只翻译诗句",
    "描画面→点氛围→抒情感",
    "只列意象"
   ],
   "answer": "描画面→点氛围→抒情感",
   "answerIndex": 2,
   "explanation": "描画面、点氛围、抒情感。",
   "rootCauseHint": "只罗列意象不描画面，或把意象与意境混为一谈、情感判断无依据。"
  },
  {
   "id": "sc04-p1",
   "kpId": "sc04",
   "stem": "古汉语「走」的意思是？",
   "options": [
    "行走",
    "奔跑",
    "离开"
   ],
   "answer": "奔跑",
   "answerIndex": 1,
   "explanation": "走=跑，行=走。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc04-p2",
   "kpId": "sc04",
   "stem": "推断实词义最可靠的依据是？",
   "options": [
    "字形好看",
    "猜",
    "上下文语境",
    "现代常用义"
   ],
   "answer": "上下文语境",
   "answerIndex": 2,
   "explanation": "语境是第一依据。",
   "rootCauseHint": "用现代汉语常用义硬套古义，如把「走」解成行走、「妻子」解成配偶。"
  },
  {
   "id": "sc05-p1",
   "kpId": "sc05",
   "stem": "「……者，……也」是什么句式？",
   "options": [
    "疑问句",
    "被动句",
    "判断句"
   ],
   "answer": "判断句",
   "answerIndex": 2,
   "explanation": "者…也表判断。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc05-p2",
   "kpId": "sc05",
   "stem": "否定句中代词作宾语，位置常在？",
   "options": [
    "动词前（宾语前置）",
    "动词后",
    "句首"
   ],
   "answer": "动词前（宾语前置）",
   "answerIndex": 0,
   "explanation": "如「不吾知」宾语前置。",
   "rootCauseHint": "虚词只背义项不看位置功能，倒装句按现代语序直译。"
  },
  {
   "id": "sc06-p1",
   "kpId": "sc06",
   "stem": "判断诗歌情感最直接的依据是？",
   "options": [
    "朝代",
    "字数",
    "抒情句与意象",
    "作者名气"
   ],
   "answer": "抒情句与意象",
   "answerIndex": 2,
   "explanation": "抒情句和意象是直接证据。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc06-p2",
   "kpId": "sc06",
   "stem": "「白发」「镜」等意象常引发什么感慨？",
   "options": [
    "喜悦",
    "丰收",
    "时光流逝、壮志未酬",
    "思乡"
   ],
   "answer": "时光流逝、壮志未酬",
   "answerIndex": 2,
   "explanation": "白发多慨叹年华老去、壮志难酬。",
   "rootCauseHint": "套用万能情感词而不结合诗句证据，如见月亮一律答思乡。"
  },
  {
   "id": "sc07-p1",
   "kpId": "sc07",
   "stem": "概括人物性格必须做到？",
   "options": [
    "只用形容词",
    "猜测",
    "联系作者",
    "结合文本证据"
   ],
   "answer": "结合文本证据",
   "answerIndex": 3,
   "explanation": "性格判断要有文本证据。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc07-p2",
   "kpId": "sc07",
   "stem": "心理描写的作用是？",
   "options": [
    "介绍背景",
    "揭示内心世界、推动情节",
    "凑字数"
   ],
   "answer": "揭示内心世界、推动情节",
   "answerIndex": 1,
   "explanation": "心理描写揭示内心。",
   "rootCauseHint": "只贴性格标签不举文本证据，或把人物等同于作者本人。"
  },
  {
   "id": "sc08-p1",
   "kpId": "sc08",
   "stem": "新闻五要素中「何故」指？",
   "options": [
    "地点",
    "原因",
    "人物"
   ],
   "answer": "原因",
   "answerIndex": 1,
   "explanation": "何故即原因。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc08-p2",
   "kpId": "sc08",
   "stem": "演讲要考虑的首要对象是？",
   "options": [
    "听众",
    "作者",
    "出版社"
   ],
   "answer": "听众",
   "answerIndex": 0,
   "explanation": "演讲须有听众意识。",
   "rootCauseHint": "把新闻中的引述观点当作记者观点，或忽略消息来源的可靠性。"
  },
  {
   "id": "sc09-p1",
   "kpId": "sc09",
   "stem": "「再而衰」的「再」是？",
   "options": [
    "第二次",
    "重新",
    "再次"
   ],
   "answer": "第二次",
   "answerIndex": 0,
   "explanation": "再=第二次。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc09-p2",
   "kpId": "sc09",
   "stem": "翻译省略句时要？",
   "options": [
    "补出省略成分",
    "删去",
    "照抄"
   ],
   "answer": "补出省略成分",
   "answerIndex": 0,
   "explanation": "补出省略成分句意才完整。",
   "rootCauseHint": "漏译关键词、专名乱译、省略成分不补导致句意残缺。"
  },
  {
   "id": "sc10-p1",
   "kpId": "sc10",
   "stem": "比喻论证的作用是？",
   "options": [
    "凑字数",
    "描写景物",
    "生动形象地说明道理"
   ],
   "answer": "生动形象地说明道理",
   "answerIndex": 2,
   "explanation": "比喻使道理形象易懂。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc10-p2",
   "kpId": "sc10",
   "stem": "分析论证方法必须结合？",
   "options": [
    "具体内容",
    "作者生平",
    "字数"
   ],
   "answer": "具体内容",
   "answerIndex": 0,
   "explanation": "方法+内容一起答。",
   "rootCauseHint": "把比喻论证的喻体当论点，或只说方法名称不结合内容分析。"
  },
  {
   "id": "sc11-p1",
   "kpId": "sc11",
   "stem": "「首当其冲」的意思是？",
   "options": [
    "冲在前面",
    "首先报名",
    "首先受到冲击"
   ],
   "answer": "首先受到冲击",
   "answerIndex": 2,
   "explanation": "首当其冲=首先受到攻击或遭遇灾难。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc11-p2",
   "kpId": "sc11",
   "stem": "「通过……使……」连用常造成什么语病？",
   "options": [
    "搭配不当",
    "语序不当",
    "主语残缺"
   ],
   "answer": "主语残缺",
   "answerIndex": 2,
   "explanation": "介词连用使主语残缺。",
   "rootCauseHint": "望文生义用成语，如把「首当其冲」当首先、把「差强人意」当不满意。"
  },
  {
   "id": "sc12-p1",
   "kpId": "sc12",
   "stem": "材料作文跑题最常见的原因是？",
   "options": [
    "未提炼核心概念",
    "没写标题",
    "字数不够"
   ],
   "answer": "未提炼核心概念",
   "answerIndex": 0,
   "explanation": "不提炼概念易偏题。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc12-p2",
   "kpId": "sc12",
   "stem": "关系型题目（如《快与慢》）必须写什么？",
   "options": [
    "人物故事",
    "两者的关系",
    "只写一面"
   ],
   "answer": "两者的关系",
   "answerIndex": 1,
   "explanation": "关系型题目重在写关系。",
   "rootCauseHint": "只看材料表面故事不提炼概念，或立意过大过空、偏离限定语。"
  },
  {
   "id": "sc13-p1",
   "kpId": "sc13",
   "stem": "散文的「神聚」指？",
   "options": [
    "主旨情感集中",
    "段落集中",
    "人物集中"
   ],
   "answer": "主旨情感集中",
   "answerIndex": 0,
   "explanation": "神聚=主旨集中。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc13-p2",
   "kpId": "sc13",
   "stem": "赏析语言答题要结合？",
   "options": [
    "只说生动",
    "只翻译",
    "修辞+内容+情感"
   ],
   "answer": "修辞+内容+情感",
   "answerIndex": 2,
   "explanation": "方法、内容、情感三结合。",
   "rootCauseHint": "把散文当小说找情节，或赏析语言只说「生动形象」不结合内容。"
  },
  {
   "id": "sc14-p1",
   "kpId": "sc14",
   "stem": "用典的作用主要是？",
   "options": [
    "描写景物",
    "增加字数",
    "含蓄表达情感、丰富内涵"
   ],
   "answer": "含蓄表达情感、丰富内涵",
   "answerIndex": 2,
   "explanation": "用典含蓄丰富。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc14-p2",
   "kpId": "sc14",
   "stem": "反衬与正衬的区别是？",
   "options": [
    "位置不同",
    "衬托物与主体情感相反为反衬",
    "字数不同"
   ],
   "answer": "衬托物与主体情感相反为反衬",
   "answerIndex": 1,
   "explanation": "相反为反衬，相同为正衬。",
   "rootCauseHint": "手法名称张冠李戴，如把用典说成引用、把衬托说成对比而不分正衬反衬。"
  },
  {
   "id": "sc15-p1",
   "kpId": "sc15",
   "stem": "句末「也」「矣」常提示什么？",
   "options": [
    "一句话结束，可断句",
    "疑问",
    "句中停顿"
   ],
   "answer": "一句话结束，可断句",
   "answerIndex": 0,
   "explanation": "语气词常在句末。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc15-p2",
   "kpId": "sc15",
   "stem": "「布衣」在古文中指？",
   "options": [
    "平民",
    "贵族",
    "衣服"
   ],
   "answer": "平民",
   "answerIndex": 0,
   "explanation": "布衣=平民。",
   "rootCauseHint": "凭语感乱断，忽略「曰」后对话与句末语气词的断句信号。"
  },
  {
   "id": "sc16-p1",
   "kpId": "sc16",
   "stem": "论据的作用是？",
   "options": [
    "抒情",
    "装饰",
    "证明论点"
   ],
   "answer": "证明论点",
   "answerIndex": 2,
   "explanation": "论据证明论点。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc16-p2",
   "kpId": "sc16",
   "stem": "事例堆砌的毛病是？",
   "options": [
    "太生动",
    "无分析、与论点脱节",
    "字数多"
   ],
   "answer": "无分析、与论点脱节",
   "answerIndex": 1,
   "explanation": "有例无析是常见病。",
   "rootCauseHint": "只有事例堆砌没有分析，或分论点与中心论点脱节。"
  },
  {
   "id": "sc17-p1",
   "kpId": "sc17",
   "stem": "比喻与拟人的区别是？",
   "options": [
    "字数",
    "位置",
    "有无喻体相似性"
   ],
   "answer": "有无喻体相似性",
   "answerIndex": 2,
   "explanation": "比喻重相似，拟人重人格化。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc17-p2",
   "kpId": "sc17",
   "stem": "设问与反问的区别是？",
   "options": [
    "都需回答",
    "都不需回答",
    "设问自问自答，反问问而不答"
   ],
   "answer": "设问自问自答，反问问而不答",
   "answerIndex": 2,
   "explanation": "设问自答，反问不答。",
   "rootCauseHint": "比喻与拟人混淆：有本体喻体相似性是比喻，把物当人写是拟人。"
  },
  {
   "id": "sc18-p1",
   "kpId": "sc18",
   "stem": "「沧海一粟」的「粟」指？",
   "options": [
    "速度",
    "栗子",
    "小米"
   ],
   "answer": "小米",
   "answerIndex": 2,
   "explanation": "粟=小米。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc18-p2",
   "kpId": "sc18",
   "stem": "理解性默写第一步是？",
   "options": [
    "猜字",
    "读懂题目指向",
    "背全诗"
   ],
   "answer": "读懂题目指向",
   "answerIndex": 1,
   "explanation": "先理解指向再落笔。",
   "rootCauseHint": "同音字写错，如「沧海一粟」写成「栗」、「锲而不舍」写成「契」。"
  },
  {
   "id": "sc19-p1",
   "kpId": "sc19",
   "stem": "小说主题与情节的关系是？",
   "options": [
    "主题就是情节",
    "主题通过情节与人物命运呈现",
    "无关"
   ],
   "answer": "主题通过情节与人物命运呈现",
   "answerIndex": 1,
   "explanation": "主题寓于情节人物之中。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc19-p2",
   "kpId": "sc19",
   "stem": "结尾留白的作用是？",
   "options": [
    "没写完",
    "引发思考、余味悠长",
    "凑字数"
   ],
   "answer": "引发思考、余味悠长",
   "answerIndex": 1,
   "explanation": "留白引人深思。",
   "rootCauseHint": "主题概括空泛喊口号，不结合人物命运与时代背景。"
  },
  {
   "id": "sc20-p1",
   "kpId": "sc20",
   "stem": "「左迁」是？",
   "options": [
    "调动",
    "升官",
    "贬谪"
   ],
   "answer": "贬谪",
   "answerIndex": 2,
   "explanation": "左迁=贬官。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc20-p2",
   "kpId": "sc20",
   "stem": "概括史传人物品格要依据？",
   "options": [
    "传说",
    "官职大小",
    "具体事迹"
   ],
   "answer": "具体事迹",
   "answerIndex": 2,
   "explanation": "事迹是依据。",
   "rootCauseHint": "只记事件不概括品格，或误读官职升降的褒贬含义。"
  },
  {
   "id": "sc21-p1",
   "kpId": "sc21",
   "stem": "炼字题答题三步是？",
   "options": [
    "释义、画面、效果",
    "翻译、背诵、默写",
    "标题、作者、年代"
   ],
   "answer": "释义、画面、效果",
   "answerIndex": 0,
   "explanation": "释义—画面—效果。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc21-p2",
   "kpId": "sc21",
   "stem": "形容词作动词的效果常是？",
   "options": [
    "押韵",
    "化静为动、传神",
    "更长"
   ],
   "answer": "化静为动、传神",
   "answerIndex": 1,
   "explanation": "活用使画面动起来。",
   "rootCauseHint": "只解释字义不描画面、不点表达效果。"
  },
  {
   "id": "sc22-p1",
   "kpId": "sc22",
   "stem": "素材与论点脱节叫？",
   "options": [
    "典型",
    "两张皮",
    "贴合"
   ],
   "answer": "两张皮",
   "answerIndex": 1,
   "explanation": "两张皮是常见病。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc22-p2",
   "kpId": "sc22",
   "stem": "对比论证的作用是？",
   "options": [
    "凑字数",
    "抒情",
    "突出论点、是非分明"
   ],
   "answer": "突出论点、是非分明",
   "answerIndex": 2,
   "explanation": "对比使是非分明。",
   "rootCauseHint": "素材与论点两张皮，或一例到底、老例滥用无新意。"
  },
  {
   "id": "sc23-p1",
   "kpId": "sc23",
   "stem": "比较阅读最忌？",
   "options": [
    "举例",
    "张冠李戴混淆文本",
    "分点答"
   ],
   "answer": "张冠李戴混淆文本",
   "answerIndex": 1,
   "explanation": "混淆文本是大忌。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc23-p2",
   "kpId": "sc23",
   "stem": "比较点可以是？",
   "options": [
    "观点、方法、风格",
    "字数",
    "页码"
   ],
   "answer": "观点、方法、风格",
   "answerIndex": 0,
   "explanation": "观点方法风格皆可比。",
   "rootCauseHint": "混淆两个文本的观点，张冠李戴；只谈一文不作比较。"
  },
  {
   "id": "sc24-p1",
   "kpId": "sc24",
   "stem": "任务驱动作文忽略指令的后果是？",
   "options": [
    "字数多",
    "偏题",
    "高分"
   ],
   "answer": "偏题",
   "answerIndex": 1,
   "explanation": "忽略任务即偏题。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  },
  {
   "id": "sc24-p2",
   "kpId": "sc24",
   "stem": "思辨的核心是？",
   "options": [
    "只说一面",
    "喊口号",
    "兼顾两面、具体分析"
   ],
   "answer": "兼顾两面、具体分析",
   "answerIndex": 2,
   "explanation": "两面看、具体分析。",
   "rootCauseHint": "忽略任务指令自说自话，或观点绝对化、非此即彼无思辨。"
  }
 ],
 "deepdiveNodes": [
  {
   "id": "sc-dd01",
   "kpId": "sc03",
   "title": "意象",
   "formula": "意象=物象+情感",
   "definition": "融入诗人主观情感的客观物象，如明月、落花、孤雁。",
   "why": "情感抽象难言，借[[sc-dd02|意境]]中的具体物象寄托，读者由象生情。",
   "example": "「举头望明月」明月寄思乡。",
   "misconception": "意象不是随便的景物，必须带情感色彩。",
   "refs": [
    "sc-dd02"
   ]
  },
  {
   "id": "sc-dd02",
   "kpId": "sc03",
   "title": "意境",
   "formula": "意境=意象群+氛围+情感",
   "definition": "多个[[sc-dd01|意象]]组合营造的整体艺术境界。",
   "why": "单个意象点情，意象群成境，氛围与情感浑然一体。",
   "example": "枯藤老树昏鸦营造萧瑟凄凉之境。",
   "misconception": "意境不是意象的简单罗列，要写整体氛围。",
   "refs": [
    "sc-dd01"
   ]
  },
  {
   "id": "sc-dd03",
   "kpId": "sc04",
   "title": "古今异义",
   "formula": "古义≠今义：走=跑，妻子=妻+子",
   "definition": "词义随时代变化，古今意思不同。",
   "why": "用今义套古文必误，须靠[[sc-dd04|语境推断]]还原古义。",
   "example": "「双兔傍地走」走=跑。",
   "misconception": "越是眼熟的词越要警惕古今异义。",
   "refs": [
    "sc-dd04"
   ]
  },
  {
   "id": "sc-dd04",
   "kpId": "sc04",
   "title": "语境推断",
   "formula": "代入检验：义项代入句中通顺否",
   "definition": "结合上下文推断实词义并代入检验。",
   "why": "实词多义，[[sc-dd03|古今异义]]更须语境定夺。",
   "example": "「穷则独善其身」穷与达相对，指不得志。",
   "misconception": "不能脱离语境背义项表。",
   "refs": [
    "sc-dd03"
   ]
  },
  {
   "id": "sc-dd05",
   "kpId": "sc05",
   "title": "判断句",
   "formula": "……者，……也",
   "definition": "以「者…也」表判断的句式。",
   "why": "古汉语无系词「是」，靠语气词表判断，翻译时补「是」。",
   "example": "师者，所以传道受业解惑也。",
   "misconception": "「者」也常作代词，要看是否与「也」搭配。",
   "refs": [
    "sc-dd06"
   ]
  },
  {
   "id": "sc-dd06",
   "kpId": "sc05",
   "title": "宾语前置",
   "formula": "否定句+代词宾语→宾语在动词前",
   "definition": "宾语提到动词或介词之前的倒装句式。",
   "why": "翻译须用[[sc-dd07|调序]]还原现代语序。",
   "example": "不吾知也=不知吾也。",
   "misconception": "疑问代词作宾语也前置，如「何以」。",
   "refs": [
    "sc-dd07"
   ]
  },
  {
   "id": "sc-dd07",
   "kpId": "sc09",
   "title": "翻译五字诀",
   "formula": "留、删、补、换、调",
   "definition": "专名留、语气删、省略补、古今换、倒装调。",
   "why": "字字落实又通顺，处理[[sc-dd06|宾语前置]]等倒装靠「调」。",
   "example": "「不吾知」调为「不知我」。",
   "misconception": "意译过度会漏采分点关键词。",
   "refs": [
    "sc-dd06"
   ]
  },
  {
   "id": "sc-dd08",
   "kpId": "sc14",
   "title": "用典",
   "formula": "借古人古事抒今情",
   "definition": "引用历史故事或前人诗句表达情感。",
   "why": "含蓄丰富，典故与今情互照，胜于直说。",
   "example": "庄生晓梦迷蝴蝶。",
   "misconception": "用典不同于引用论证，前者在诗文抒情。",
   "refs": [
    "sc-dd09"
   ]
  },
  {
   "id": "sc-dd09",
   "kpId": "sc14",
   "title": "反衬",
   "formula": "乐景写哀→哀倍增",
   "definition": "用相反氛围衬托主体情感。",
   "why": "对照强烈，情感在反差中凸显，如[[sc-dd02|意境]]的哀乐对照。",
   "example": "感时花溅泪，恨别鸟惊心。",
   "misconception": "正衬是同向衬托，勿混。",
   "refs": [
    "sc-dd02"
   ]
  },
  {
   "id": "sc-dd10",
   "kpId": "sc16",
   "title": "论点与分论点",
   "formula": "中心论点=分论点之和",
   "definition": "中心论点统领全篇，分论点从不同角度支撑它。",
   "why": "分论点并列或递进，靠[[sc-dd11|论据分析]]落到实处。",
   "example": "坚持：突破困境+抵达目标。",
   "misconception": "分论点不能与中心论点重复或脱节。",
   "refs": [
    "sc-dd11"
   ]
  },
  {
   "id": "sc-dd11",
   "kpId": "sc22",
   "title": "论据分析",
   "formula": "事例+分析勾连=有效论证",
   "definition": "举例后揭示事例与论点的内在联系。",
   "why": "无分析则事例与[[sc-dd10|论点]]两张皮。",
   "example": "修复古画→慢工出细活的分析句。",
   "misconception": "分析不是复述事例。",
   "refs": [
    "sc-dd10"
   ]
  },
  {
   "id": "sc-dd12",
   "kpId": "sc24",
   "title": "思辨",
   "formula": "两面看+具体条件+平衡点",
   "definition": "兼顾对立两面，在具体条件下找平衡。",
   "why": "避免绝对化，观点更周全深刻。",
   "example": "快慢有度，方得从容。",
   "misconception": "思辨不是和稀泥，要有明确立场。",
   "refs": [
    "sc-dd10"
   ]
  }
 ]
};
