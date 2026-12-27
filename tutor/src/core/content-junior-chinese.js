// 初中语文题库
// 内容均为自研；教材仅做人教版目录对齐，不复制教材原文/课后题。
// choice 题 answer 为正确选项原文，answerIndex 为其下标；fill/solve 题 options 为空数组。
export const JUNIOR_CHINESE = {
  "subject": "语文",
  "stage": "初中",
  "knowledgePoints": [
    {
      "id": "jc-ziyin-zixing",
      "name": "字音字形",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第一单元·四季美景",
      "prerequisites": [],
      "summary": "辨析常见易读错字、多音字与易写错字，结合语境定音定形。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-ciyu",
      "name": "词语运用与辨析",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第二单元·至爱亲情",
      "prerequisites": [
        "jc-ziyin-zixing"
      ],
      "summary": "根据语境、搭配与感情色彩选用词语，辨析近义词细微差别。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-chengyu",
      "name": "成语理解与运用",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第一单元·群星闪耀",
      "prerequisites": [
        "jc-ciyu"
      ],
      "summary": "理解成语本义与比喻义，辨析望文生义、对象误用、褒贬误用。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-bingju",
      "name": "病句辨析与修改",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第四单元·情感哲思",
      "prerequisites": [
        "jc-ciyu"
      ],
      "summary": "识别成分残缺、搭配不当、语序不当、前后矛盾、重复啰嗦等语病。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-biaodian",
      "name": "标点符号运用",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第四单元·修身正己",
      "prerequisites": [
        "jc-bingju"
      ],
      "summary": "掌握句号、问号、引号、书名号、顿号、分号等常用标点用法。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "jc-yufa",
      "name": "句子成分与短语",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第三单元·怡情养性",
      "prerequisites": [
        "jc-bingju"
      ],
      "summary": "划分主谓宾定状补，辨别短语类型与词性在句中的作用。",
      "formula": "主语+谓语+宾语；定语修饰名词，状语修饰动词/形容词",
      "examFreq": "中"
    },
    {
      "id": "jc-xiuci",
      "name": "修辞手法辨析",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第一单元·四季美景",
      "prerequisites": [
        "jc-ciyu"
      ],
      "summary": "辨析比喻、拟人、夸张、排比、对偶、反问等修辞及其表达效果。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-jixu-gaikuo",
      "name": "记叙文阅读·概括与主旨",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第二单元·家国情怀",
      "prerequisites": [
        "jc-ciyu"
      ],
      "summary": "抓时间、地点、人物、事件概括内容，联系结尾与议论句把握主旨。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-jixu-renwu",
      "name": "记叙文阅读·人物描写",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第二单元·回忆往事",
      "prerequisites": [
        "jc-jixu-gaikuo"
      ],
      "summary": "辨析外貌、语言、动作、心理、神态描写及其刻画人物、推动情节的作用。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-shuoming",
      "name": "说明文阅读",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第五单元·文明的印记",
      "prerequisites": [
        "jc-ciyu"
      ],
      "summary": "辨析说明方法、说明顺序，体会说明文语言的准确性与严密性。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-yilun",
      "name": "议论文阅读·论点论据",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第二单元·砥砺思想",
      "prerequisites": [
        "jc-shuoming"
      ],
      "summary": "找中心论点，区分事实论据与道理论据，辨析举例、道理论证、对比论证。",
      "formula": "论点+论据+论证",
      "examFreq": "高"
    },
    {
      "id": "jc-gushi-moxie",
      "name": "古诗文默写",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第一单元·四季美景",
      "prerequisites": [
        "jc-ziyin-zixing"
      ],
      "summary": "准确默写公版古诗名句，注意易错字与上下句对应。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-gushi-yixiang",
      "name": "古诗赏析·意象与情感",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第三单元·山水之美",
      "prerequisites": [
        "jc-gushi-moxie"
      ],
      "summary": "把握明月、柳、落花、鸿雁等常见意象蕴含的情感。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-gushi-lianzi",
      "name": "古诗赏析·炼字与手法",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第三单元·怡情养性",
      "prerequisites": [
        "jc-gushi-yixiang"
      ],
      "summary": "品味炼字之妙，辨析动静结合、借景抒情、托物言志等手法。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "jc-wenyan-shici",
      "name": "文言文基础·实词",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第六单元·品格与志趣",
      "prerequisites": [
        "jc-gushi-moxie"
      ],
      "summary": "掌握古今异义、一词多义、词类活用等常见文言实词现象。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-wenyan-xuci",
      "name": "文言文基础·虚词",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第三单元·游目骋怀",
      "prerequisites": [
        "jc-wenyan-shici"
      ],
      "summary": "辨析之、而、以、于、其等常见虚词的用法。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-wenyan-jushi",
      "name": "文言句式与翻译",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第三单元·家国之思",
      "prerequisites": [
        "jc-wenyan-xuci"
      ],
      "summary": "识别判断句、省略句、倒装句、被动句，翻译做到信达雅、字字落实。",
      "formula": "留、删、补、换、调、变",
      "examFreq": "高"
    },
    {
      "id": "jc-mingzhu-1",
      "name": "名著常识·西游记与朝花夕拾",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "第六单元·想象之翼",
      "prerequisites": [
        "jc-jixu-gaikuo"
      ],
      "summary": "掌握名著作者、主要人物、经典情节等常识（只记事实，不抄原文）。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "jc-mingzhu-2",
      "name": "名著常识·水浒与现代名著",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "第六单元·小说之林",
      "prerequisites": [
        "jc-mingzhu-1"
      ],
      "summary": "掌握水浒传、骆驼祥子、钢铁是怎样炼成的、简·爱等名著常识。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "jc-zuowen-shenti",
      "name": "作文指导·审题立意",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "第二单元·家国情怀",
      "prerequisites": [
        "jc-jixu-gaikuo"
      ],
      "summary": "审清题意、抓住题眼，立意明确、积极、切合题旨。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-zuowen-jiegou",
      "name": "作文指导·选材与结构",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第二单元·回忆往事",
      "prerequisites": [
        "jc-zuowen-shenti"
      ],
      "summary": "选材真实典型，详略得当，开头点题、结尾升华、过渡自然。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "jc-zuowen-yuyan",
      "name": "作文指导·语言与细节描写",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第一单元·民风民俗",
      "prerequisites": [
        "jc-zuowen-jiegou",
        "jc-jixu-renwu"
      ],
      "summary": "运用细节描写、修辞与准确动词，使语言具体生动、有画面感。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "jc-sanwen",
      "name": "散文阅读·主旨与情感",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第五单元·江山多娇",
      "prerequisites": [
        "jc-jixu-gaikuo",
        "jc-xiuci"
      ],
      "summary": "抓线索、品语言，体会散文形散神聚与作者情感。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "jc-zonghe",
      "name": "综合性学习·信息提取",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "第二单元·岁月如歌",
      "prerequisites": [
        "jc-shuoming",
        "jc-yilun"
      ],
      "summary": "从材料、图表中提取关键信息，概括、比较并得出结论。",
      "formula": "",
      "examFreq": "中"
    }
  ],
  "questions": [
    {
      "id": "jc-ziyin-zixing-q1",
      "kpId": "jc-ziyin-zixing",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列词语中加点字注音全部正确的一项是（　）",
      "options": [
        "倔强（juéjiàng） 惩罚（chěngfá）",
        "哺育（bǔyù） 酝酿（yùnniàng）",
        "静谧（mì） 澄清（dèngqīng）",
        "棱镜（léngjìng） 着落（zháoluò）"
      ],
      "answer": "哺育（bǔyù） 酝酿（yùnniàng）",
      "answerIndex": 1,
      "explanation": "惩罚读 chéngfá，澄清读 chéngqīng，着落读 zhuóluò；只有 B 组全对。",
      "rootCauseHint": "形近字、声旁误读，未逐字核对读音。"
    },
    {
      "id": "jc-ziyin-zixing-q2",
      "kpId": "jc-ziyin-zixing",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列词语书写全部正确的一项是（　）",
      "options": [
        "再接再厉 迫不及待",
        "一筹莫展 走头无路",
        "世外桃园 滥竽充数",
        "按步就班 川流不息"
      ],
      "answer": "再接再厉 迫不及待",
      "answerIndex": 0,
      "explanation": "走投无路、世外桃源、按部就班为正确写法，A 组无误。",
      "rootCauseHint": "同音字替代，不明词义来源。"
    },
    {
      "id": "jc-ziyin-zixing-q3",
      "kpId": "jc-ziyin-zixing",
      "type": "fill",
      "difficulty": 1,
      "stem": "“一丝不苟”中“苟”的意思是____。",
      "options": [],
      "answer": "马虎",
      "answerIndex": -1,
      "explanation": "苟在此处指随便、马虎，一丝不苟即做事认真不马虎。",
      "rootCauseHint": "只记成语整体，不拆解关键字义。"
    },
    {
      "id": "jc-ziyin-zixing-q4",
      "kpId": "jc-ziyin-zixing",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列词语中没有错别字的一项是（　）",
      "options": [
        "兴高彩烈",
        "语无伦次",
        "滥竽冲数",
        "穿流不息"
      ],
      "answer": "语无伦次",
      "answerIndex": 1,
      "explanation": "兴高采烈、滥竽充数、川流不息为正确写法。",
      "rootCauseHint": "同音形近字混淆。"
    },
    {
      "id": "jc-ziyin-zixing-q5",
      "kpId": "jc-ziyin-zixing",
      "type": "solve",
      "difficulty": 2,
      "stem": "改正句中错别字：他凭着坚韧不拨的意志，终于登上了山顶。",
      "options": [],
      "answer": "“拨”改为“拔”",
      "answerIndex": -1,
      "explanation": "坚韧不拔的“拔”指动摇、改变，与意志不可动摇之义相合。",
      "rootCauseHint": "不理解“拔”在成语中的含义。"
    },
    {
      "id": "jc-ciyu-q1",
      "kpId": "jc-ciyu",
      "type": "choice",
      "difficulty": 1,
      "stem": "依次填入横线最恰当的一项是：这件文物十分____，搬运时要格外小心；他____地走进考场，神情镇定。（　）",
      "options": [
        "珍贵 从容",
        "宝贵 匆忙",
        "珍贵 慌张",
        "贵重 从容不迫地"
      ],
      "answer": "珍贵 从容",
      "answerIndex": 0,
      "explanation": "文物用“珍贵”；“从容地”作状语搭配得当。",
      "rootCauseHint": "未同时核对两处语境与搭配。"
    },
    {
      "id": "jc-ciyu-q2",
      "kpId": "jc-ciyu",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列句子中应填“爱惜”的一项是（　）",
      "options": [
        "我们要____公共财物",
        "他很____自己的身体",
        "节约用水，____粮食",
        "____花草，人人有责"
      ],
      "answer": "节约用水，____粮食",
      "answerIndex": 2,
      "explanation": "爱惜多用于不浪费珍贵之物，如粮食、时间；其余宜用爱护。",
      "rootCauseHint": "近义词使用对象未分清。"
    },
    {
      "id": "jc-ciyu-q3",
      "kpId": "jc-ciyu",
      "type": "fill",
      "difficulty": 1,
      "stem": "“谦虚”的反义词是____。",
      "options": [],
      "answer": "骄傲",
      "answerIndex": -1,
      "explanation": "谦虚指虚心不自满，反义为骄傲。",
      "rootCauseHint": "词义理解停留在表面。"
    },
    {
      "id": "jc-ciyu-q4",
      "kpId": "jc-ciyu",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列词语中感情色彩为褒义的一项是（　）",
      "options": [
        "贪生怕死",
        "夸夸其谈",
        "奋不顾身",
        "见风使舵"
      ],
      "answer": "奋不顾身",
      "answerIndex": 2,
      "explanation": "奋不顾身含赞许之义，其余为贬义。",
      "rootCauseHint": "未辨词语感情色彩。"
    },
    {
      "id": "jc-ciyu-q5",
      "kpId": "jc-ciyu",
      "type": "solve",
      "difficulty": 2,
      "stem": "判断“这座小山屹立在村口”中“屹立”用得是否恰当，并说明理由。",
      "options": [],
      "answer": "不恰当。“屹立”多形容高大雄伟之物如山峰、建筑，小山用“矗立”或“立”更贴切，语体分量过重。",
      "answerIndex": -1,
      "explanation": "屹立适用对象有分量要求，不能见山就用。",
      "rootCauseHint": "忽略词语的适用对象与分量。"
    },
    {
      "id": "jc-chengyu-q1",
      "kpId": "jc-chengyu",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列句子中成语使用恰当的一项是（　）",
      "options": [
        "运动会上他首当其冲，第一个冲过终点",
        "老师的一席话让我如醍醐灌顶，豁然开朗",
        "他对数学一窍不通，却在课堂上侃侃而谈解题方法",
        "他说话总是信口雌黄，十分值得信赖"
      ],
      "answer": "老师的一席话让我如醍醐灌顶，豁然开朗",
      "answerIndex": 1,
      "explanation": "首当其冲指最先受到冲击；一窍不通与侃侃而谈矛盾；信口雌黄为贬义。B 恰当。",
      "rootCauseHint": "望文生义，未核成语确切含义。"
    },
    {
      "id": "jc-chengyu-q2",
      "kpId": "jc-chengyu",
      "type": "choice",
      "difficulty": 2,
      "stem": "“守株待兔”比喻的是（　）",
      "options": [
        "做事有耐心",
        "不主动努力，存侥幸心理等待意外收获",
        "善于观察",
        "守信守时"
      ],
      "answer": "不主动努力，存侥幸心理等待意外收获",
      "answerIndex": 1,
      "explanation": "该成语出自寓言，比喻死守狭隘经验、妄想不劳而获。",
      "rootCauseHint": "只看字面，未记比喻义。"
    },
    {
      "id": "jc-chengyu-q3",
      "kpId": "jc-chengyu",
      "type": "fill",
      "difficulty": 1,
      "stem": "形容读书入迷、舍不得放下书的成语是“手不释____”。",
      "options": [],
      "answer": "卷",
      "answerIndex": -1,
      "explanation": "手不释卷，卷指书卷。",
      "rootCauseHint": "成语关键字记忆不牢。"
    },
    {
      "id": "jc-chengyu-q4",
      "kpId": "jc-chengyu",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列句子中成语使用不恰当的一项是（　）",
      "options": [
        "这幅画中的骏马栩栩如生",
        "集市上人来人往，络绎不绝",
        "教室里学生汗牛充栋，坐得满满当当",
        "他做事一丝不苟，从不出错"
      ],
      "answer": "教室里学生汗牛充栋，坐得满满当当",
      "answerIndex": 2,
      "explanation": "汗牛充栋形容藏书极多，不能形容人多。",
      "rootCauseHint": "成语适用对象误用。"
    },
    {
      "id": "jc-chengyu-q5",
      "kpId": "jc-chengyu",
      "type": "solve",
      "difficulty": 2,
      "stem": "解释“亡羊补牢”的比喻义。",
      "options": [],
      "answer": "出了问题后及时补救，防止继续受损失",
      "answerIndex": -1,
      "explanation": "亡羊补牢比喻事后补救、为时不晚。",
      "rootCauseHint": "只知故事不知比喻义。"
    },
    {
      "id": "jc-bingju-q1",
      "kpId": "jc-bingju",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列句子没有语病的一项是（　）",
      "options": [
        "通过努力学习，使我的成绩提高了",
        "他不但学习好，而且乐于助人",
        "这本书大约有三百页左右",
        "我们要防止不发生安全事故"
      ],
      "answer": "他不但学习好，而且乐于助人",
      "answerIndex": 1,
      "explanation": "A 缺主语，C“大约”与“左右”重复，D 否定不当。B 无语病。",
      "rootCauseHint": "未逐项排查常见语病类型。"
    },
    {
      "id": "jc-bingju-q2",
      "kpId": "jc-bingju",
      "type": "choice",
      "difficulty": 2,
      "stem": "“我估计他肯定会来参加比赛”一语的语病类型是（　）",
      "options": [
        "成分残缺",
        "前后矛盾",
        "语序不当",
        "搭配不当"
      ],
      "answer": "前后矛盾",
      "answerIndex": 1,
      "explanation": "“估计”表不确定，“肯定”表确定，前后矛盾。",
      "rootCauseHint": "未注意表意是否自相矛盾。"
    },
    {
      "id": "jc-bingju-q3",
      "kpId": "jc-bingju",
      "type": "fill",
      "difficulty": 1,
      "stem": "“他的作文水平明显改进了”中搭配不当的词语应改为____。",
      "options": [],
      "answer": "提高",
      "answerIndex": -1,
      "explanation": "水平与“提高”搭配，改进多与方法、工作搭配。",
      "rootCauseHint": "动宾搭配凭感觉。"
    },
    {
      "id": "jc-bingju-q4",
      "kpId": "jc-bingju",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列句子没有语病的一项是（注意两面词与语序）（　）",
      "options": [
        "能否坚持锻炼，是身体健康的重要保证",
        "他的家乡是山西太原人",
        "我们讨论并听取了校长的报告",
        "这件衣服的价格很便宜，质量也不错"
      ],
      "answer": "这件衣服的价格很便宜，质量也不错",
      "answerIndex": 3,
      "explanation": "A 一面与两面不照应，B 句式杂糅，C 语序应先听取后讨论。D 无语病。",
      "rootCauseHint": "两面词照应与语序意识弱。"
    },
    {
      "id": "jc-bingju-q5",
      "kpId": "jc-bingju",
      "type": "solve",
      "difficulty": 2,
      "stem": "修改病句：我们要发扬和继承中华民族的优良传统。",
      "options": [],
      "answer": "我们要继承和发扬中华民族的优良传统。",
      "answerIndex": -1,
      "explanation": "先继承、后发扬，逻辑顺序不能颠倒。",
      "rootCauseHint": "并列成分未按逻辑排序。"
    },
    {
      "id": "jc-biaodian-q1",
      "kpId": "jc-biaodian",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列句子标点使用正确的一项是（　）",
      "options": [
        "他问：“你明天去图书馆吗？”",
        "他问：“你明天去图书馆吗”。",
        "他问“你明天去图书馆吗？”",
        "他问：你明天去图书馆吗？"
      ],
      "answer": "他问：“你明天去图书馆吗？”",
      "answerIndex": 0,
      "explanation": "直接引语用引号，引语为问句，问号在引号内。",
      "rootCauseHint": "引号与句末标点位置不清。"
    },
    {
      "id": "jc-biaodian-q2",
      "kpId": "jc-biaodian",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列句子中顿号使用正确的一项是（　）",
      "options": [
        "他喜欢苹果、香蕉、和橘子",
        "他喜欢苹果、香蕉和橘子",
        "他喜欢、苹果香蕉和橘子",
        "他喜欢苹果香蕉、和橘子"
      ],
      "answer": "他喜欢苹果、香蕉和橘子",
      "answerIndex": 1,
      "explanation": "并列词语间用顿号，最后两项用“和”连接时其前不用顿号。",
      "rootCauseHint": "顿号与连词重复使用。"
    },
    {
      "id": "jc-biaodian-q3",
      "kpId": "jc-biaodian",
      "type": "fill",
      "difficulty": 1,
      "stem": "写出《西游记》所用的标点名称：____。",
      "options": [],
      "answer": "书名号",
      "answerIndex": -1,
      "explanation": "书名、篇名用书名号。",
      "rootCauseHint": "标点名称与用途对应不牢。"
    },
    {
      "id": "jc-biaodian-q4",
      "kpId": "jc-biaodian",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列句子标点使用不正确的一项是（　）",
      "options": [
        "“好！”他高兴地说。",
        "他高兴地说：“好！”",
        "他说他明天来。",
        "他说：“他明天来。”"
      ],
      "answer": "他说：“他明天来。”",
      "answerIndex": 3,
      "explanation": "D 中引语人称应为“我明天来”，转述与直引混杂。",
      "rootCauseHint": "直接引语与间接转述未分清。"
    },
    {
      "id": "jc-biaodian-q5",
      "kpId": "jc-biaodian",
      "type": "solve",
      "difficulty": 2,
      "stem": "给句子加标点：小明说我明天去北京",
      "options": [],
      "answer": "小明说：“我明天去北京。”",
      "answerIndex": -1,
      "explanation": "直接引语加引号，句末用句号且在引号内。",
      "rootCauseHint": "引语范围判断不清。"
    },
    {
      "id": "jc-yufa-q1",
      "kpId": "jc-yufa",
      "type": "choice",
      "difficulty": 1,
      "stem": "“勤劳的农民在田里耕作”一句的主语是（　）",
      "options": [
        "勤劳",
        "农民",
        "田里",
        "耕作"
      ],
      "answer": "农民",
      "answerIndex": 1,
      "explanation": "“勤劳的”是定语，中心词“农民”作主语。",
      "rootCauseHint": "把修饰语当主语中心词。"
    },
    {
      "id": "jc-yufa-q2",
      "kpId": "jc-yufa",
      "type": "choice",
      "difficulty": 2,
      "stem": "“学习语文”这一短语的类型是（　）",
      "options": [
        "偏正短语",
        "动宾短语",
        "主谓短语",
        "并列短语"
      ],
      "answer": "动宾短语",
      "answerIndex": 1,
      "explanation": "“学习”是动词，“语文”是宾语，构成动宾短语。",
      "rootCauseHint": "短语内部关系判断不清。"
    },
    {
      "id": "jc-yufa-q3",
      "kpId": "jc-yufa",
      "type": "fill",
      "difficulty": 1,
      "stem": "“他跑得很快”中“很快”作____语。",
      "options": [],
      "answer": "补",
      "answerIndex": -1,
      "explanation": "“得”后成分补充说明跑的程度，作补语。",
      "rootCauseHint": "状语与补语位置混淆。"
    },
    {
      "id": "jc-yufa-q4",
      "kpId": "jc-yufa",
      "type": "choice",
      "difficulty": 3,
      "stem": "“这本书很有趣”中“有趣”的词性是（　）",
      "options": [
        "名词",
        "动词",
        "形容词",
        "副词"
      ],
      "answer": "形容词",
      "answerIndex": 2,
      "explanation": "有趣表示性质状态，是形容词。",
      "rootCauseHint": "词性判断未看表义功能。"
    },
    {
      "id": "jc-yufa-q5",
      "kpId": "jc-yufa",
      "type": "solve",
      "difficulty": 2,
      "stem": "划分句子成分：小鸟在枝头唱歌。（写出主语、谓语、宾语）",
      "options": [],
      "answer": "主语：小鸟；谓语：唱；宾语：歌",
      "answerIndex": -1,
      "explanation": "“在枝头”是状语，谓语中心是“唱”，宾语是“歌”。",
      "rootCauseHint": "把状语误作谓语成分。"
    },
    {
      "id": "jc-xiuci-q1",
      "kpId": "jc-xiuci",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列句子运用比喻修辞的一项是（　）",
      "options": [
        "月亮像一艘小船挂在天边",
        "花儿在风中点头微笑",
        "他的嗓门大得能震碎玻璃",
        "难道我们不该努力吗"
      ],
      "answer": "月亮像一艘小船挂在天边",
      "answerIndex": 0,
      "explanation": "把月亮比作小船，有本体、喻体和比喻词。B 拟人，C 夸张，D 反问。",
      "rootCauseHint": "修辞类型特征未分清。"
    },
    {
      "id": "jc-xiuci-q2",
      "kpId": "jc-xiuci",
      "type": "choice",
      "difficulty": 2,
      "stem": "“小草偷偷地从土里钻出来”运用的修辞是（　）",
      "options": [
        "比喻",
        "拟人",
        "夸张",
        "对偶"
      ],
      "answer": "拟人",
      "answerIndex": 1,
      "explanation": "“偷偷地钻”是人的情态动作，赋予小草以人性，为拟人。",
      "rootCauseHint": "把拟人误判为比喻。"
    },
    {
      "id": "jc-xiuci-q3",
      "kpId": "jc-xiuci",
      "type": "fill",
      "difficulty": 1,
      "stem": "用三个或三个以上结构相同、语气一致的句子排列起来的修辞叫____。",
      "options": [],
      "answer": "排比",
      "answerIndex": -1,
      "explanation": "排比重在结构相同、语气一致、意义相关。",
      "rootCauseHint": "修辞定义记忆不准。"
    },
    {
      "id": "jc-xiuci-q4",
      "kpId": "jc-xiuci",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列句子运用夸张修辞的一项是（　）",
      "options": [
        "他的心像石头一样硬",
        "教室里静得连针掉在地上都听得见",
        "春风拂面，令人陶醉",
        "书是人类进步的阶梯"
      ],
      "answer": "教室里静得连针掉在地上都听得见",
      "answerIndex": 1,
      "explanation": "针落可闻是极度夸大安静程度，为夸张。",
      "rootCauseHint": "夸张与比喻界限不清。"
    },
    {
      "id": "jc-xiuci-q5",
      "kpId": "jc-xiuci",
      "type": "solve",
      "difficulty": 2,
      "stem": "指出修辞并简述作用：时间像流水，一去不复返。",
      "options": [],
      "answer": "比喻。把抽象的时间比作流水，生动形象地写出时间流逝之快、不可挽回。",
      "answerIndex": -1,
      "explanation": "比喻使抽象事物具体可感。",
      "rootCauseHint": "只判修辞不答表达效果。"
    },
    {
      "id": "jc-jixu-gaikuo-q1",
      "kpId": "jc-jixu-gaikuo",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：“清晨，卖早点的王奶奶在摊前拾到一个钱包，里面有学生证和几百元钱。她把钱包压在钱箱下，一边卖早点一边留意来找的人。半小时后，一个中学生气喘吁吁跑回来，王奶奶核对姓名后把钱包还给他，只说：‘下次仔细些。’”这段文字主要写了（　）",
      "options": [
        "王奶奶卖早点生意很好",
        "王奶奶拾到钱包并归还失主",
        "中学生上学迟到",
        "钱包里有几百元钱"
      ],
      "answer": "王奶奶拾到钱包并归还失主",
      "answerIndex": 1,
      "explanation": "主要事件是拾金不昧、归还钱包，其余为细节。",
      "rootCauseHint": "抓细节丢主要事件。"
    },
    {
      "id": "jc-jixu-gaikuo-q2",
      "kpId": "jc-jixu-gaikuo",
      "type": "choice",
      "difficulty": 2,
      "stem": "阅读短文：“清晨，卖早点的王奶奶在摊前拾到一个钱包，里面有学生证和几百元钱。她把钱包压在钱箱下，一边卖早点一边留意来找的人。半小时后，一个中学生气喘吁吁跑回来，王奶奶核对姓名后把钱包还给他，只说：‘下次仔细些。’”最能表现王奶奶品质的细节是（　）",
      "options": [
        "清晨出摊",
        "把钱包压在钱箱下并留意失主、核对后归还",
        "卖早点",
        "说下次仔细些"
      ],
      "answer": "把钱包压在钱箱下并留意失主、核对后归还",
      "answerIndex": 1,
      "explanation": "保管、等待、核对、归还一连串动作表现诚实守信。",
      "rootCauseHint": "未用行为细节推断品质。"
    },
    {
      "id": "jc-jixu-gaikuo-q3",
      "kpId": "jc-jixu-gaikuo",
      "type": "fill",
      "difficulty": 1,
      "stem": "概括记叙文事件常用要素：时间、地点、人物和____。",
      "options": [],
      "answer": "事件",
      "answerIndex": -1,
      "explanation": "记叙六要素中事件是核心。",
      "rootCauseHint": "概括要素不全。"
    },
    {
      "id": "jc-jixu-gaikuo-q4",
      "kpId": "jc-jixu-gaikuo",
      "type": "choice",
      "difficulty": 3,
      "stem": "阅读自研短文：“他每天放学后先去医院陪爷爷说话，再回家写作业。期末考试前一周，他仍坚持如此。成绩出来，他排在年级前列。老师问他秘诀，他说：‘陪爷爷时心里踏实，学习反而更专心。’”文章主旨最恰当的是（　）",
      "options": [
        "考试成绩最重要",
        "孝亲与学习可以相互促进",
        "医院环境好",
        "放学后应先玩耍"
      ],
      "answer": "孝亲与学习可以相互促进",
      "answerIndex": 1,
      "explanation": "陪护与成绩并进，结尾点明孝心使内心踏实、学习专注。",
      "rootCauseHint": "主旨脱离结尾点题句。"
    },
    {
      "id": "jc-jixu-gaikuo-q5",
      "kpId": "jc-jixu-gaikuo",
      "type": "solve",
      "difficulty": 2,
      "stem": "用一句话概括：李华发现同桌没带午饭钱，把自己的饭分了一半给他；下午同桌把家里带来的橘子塞进李华书包。",
      "options": [],
      "answer": "李华与同桌互相关心、分享食物。",
      "answerIndex": -1,
      "explanation": "概括要合并两个相互关联的事件，点明人物关系。",
      "rootCauseHint": "只概括一半事件。"
    },
    {
      "id": "jc-jixu-renwu-q1",
      "kpId": "jc-jixu-renwu",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：“他攥紧车票，指节发白，眼睛一眨不眨地盯着站台尽头。”这句主要运用了（　）",
      "options": [
        "外貌描写",
        "动作和神态描写",
        "语言描写",
        "环境描写"
      ],
      "answer": "动作和神态描写",
      "answerIndex": 1,
      "explanation": "攥紧是动作，指节发白、盯着看是神态，表现紧张期待。",
      "rootCauseHint": "描写类型特征混淆。"
    },
    {
      "id": "jc-jixu-renwu-q2",
      "kpId": "jc-jixu-renwu",
      "type": "choice",
      "difficulty": 2,
      "stem": "“他攥紧车票，指节发白，眼睛一眨不眨地盯着站台尽头。”这句描写表现人物当时怎样的心理（　）",
      "options": [
        "悠闲自在",
        "紧张期待",
        "愤怒不满",
        "漫不经心"
      ],
      "answer": "紧张期待",
      "answerIndex": 1,
      "explanation": "攥紧、发白、紧盯都指向紧张与期待。",
      "rootCauseHint": "未由细节推断心理。"
    },
    {
      "id": "jc-jixu-renwu-q3",
      "kpId": "jc-jixu-renwu",
      "type": "fill",
      "difficulty": 1,
      "stem": "“他心想：这次一定要成功。”属于____描写。",
      "options": [],
      "answer": "心理",
      "answerIndex": -1,
      "explanation": "直接写内心活动为心理描写。",
      "rootCauseHint": "描写分类不牢。"
    },
    {
      "id": "jc-jixu-renwu-q4",
      "kpId": "jc-jixu-renwu",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列句子属于语言描写的一项是（　）",
      "options": [
        "他个子高高的，眉毛很浓",
        "“别怕，有我在。”他轻声说",
        "他飞快地跑向终点",
        "夕阳把河面染成了金色"
      ],
      "answer": "“别怕，有我在。”他轻声说",
      "answerIndex": 1,
      "explanation": "直接引人物话语为语言描写。",
      "rootCauseHint": "描写对象判断不清。"
    },
    {
      "id": "jc-jixu-renwu-q5",
      "kpId": "jc-jixu-renwu",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述动作描写的作用（结合一句自拟或文中例子）。",
      "options": [],
      "answer": "动作描写能具体表现人物性格与心理，使人物形象生动可感，并推动情节发展。",
      "answerIndex": -1,
      "explanation": "答作用要落到刻画人物、推动情节两点。",
      "rootCauseHint": "只说生动，不联系人物与情节。"
    },
    {
      "id": "jc-shuoming-q1",
      "kpId": "jc-shuoming",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：“蜜蜂飞行时翅膀每秒振动约二百次，远高于蝴蝶的每秒约十次，因此发出的声音更尖细。”句中运用的说明方法是（　）",
      "options": [
        "打比方",
        "列数字、作比较",
        "举例子",
        "下定义"
      ],
      "answer": "列数字、作比较",
      "answerIndex": 1,
      "explanation": "给出具体数字并与蝴蝶对比，为列数字、作比较。",
      "rootCauseHint": "说明方法特征未分清。"
    },
    {
      "id": "jc-shuoming-q2",
      "kpId": "jc-shuoming",
      "type": "choice",
      "difficulty": 2,
      "stem": "说明文语言要求准确，句中“约二百次”的“约”能否删去（　）",
      "options": [
        "能，删去更简洁",
        "不能，删去后变成确切数值，与事实不符",
        "能，意思不变",
        "不能，因为字数不够"
      ],
      "answer": "不能，删去后变成确切数值，与事实不符",
      "answerIndex": 1,
      "explanation": "约表估计，删去则断言确切数值，违背准确性。",
      "rootCauseHint": "忽视限制性词语的作用。"
    },
    {
      "id": "jc-shuoming-q3",
      "kpId": "jc-shuoming",
      "type": "fill",
      "difficulty": 1,
      "stem": "“桥是架在水上或空中以便通行的建筑物”运用的说明方法是____。",
      "options": [],
      "answer": "下定义",
      "answerIndex": -1,
      "explanation": "用简明语言揭示事物本质特征为下定义。",
      "rootCauseHint": "下定义与作诠释混淆。"
    },
    {
      "id": "jc-shuoming-q4",
      "kpId": "jc-shuoming",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列属于打比方说明方法的一项是（　）",
      "options": [
        "地球像一个大水球",
        "地球直径约一万二千多千米",
        "例如长江、黄河",
        "地球比月球大得多"
      ],
      "answer": "地球像一个大水球",
      "answerIndex": 0,
      "explanation": "把地球比作水球，形象说明其外形含水特点。",
      "rootCauseHint": "打比方与比喻修辞界限不清。"
    },
    {
      "id": "jc-shuoming-q5",
      "kpId": "jc-shuoming",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述说明文使用列数字方法的好处。",
      "options": [],
      "answer": "用具体数据说明事物特征，使说明准确、科学、有说服力。",
      "answerIndex": -1,
      "explanation": "列数字重在准确可信。",
      "rootCauseHint": "只答具体，不答准确科学。"
    },
    {
      "id": "jc-yilun-q1",
      "kpId": "jc-yilun",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：“读书贵在坚持。古人囊萤映雪，靠的是日积月累；今人利用碎片时间阅读，同样能聚沙成塔。可见，持之以恒是读书有所收获的关键。”中心论点是（　）",
      "options": [
        "古人读书很刻苦",
        "读书贵在坚持",
        "碎片时间很有用",
        "读书能聚沙成塔"
      ],
      "answer": "读书贵在坚持",
      "answerIndex": 1,
      "explanation": "首句提出观点，结尾重申，中间为论据。",
      "rootCauseHint": "把论据当论点。"
    },
    {
      "id": "jc-yilun-q2",
      "kpId": "jc-yilun",
      "type": "choice",
      "difficulty": 2,
      "stem": "议论文中“古人囊萤映雪，靠的是日积月累”这一材料属于（　）",
      "options": [
        "道理论据",
        "事实论据",
        "中心论点",
        "结论"
      ],
      "answer": "事实论据",
      "answerIndex": 1,
      "explanation": "具体事例为事实论据。",
      "rootCauseHint": "论据类型未分清。"
    },
    {
      "id": "jc-yilun-q3",
      "kpId": "jc-yilun",
      "type": "fill",
      "difficulty": 1,
      "stem": "引用名言警句作论据，属于____论据。",
      "options": [],
      "answer": "道理",
      "answerIndex": -1,
      "explanation": "名言、原理等为道理论据。",
      "rootCauseHint": "论据分类不牢。"
    },
    {
      "id": "jc-yilun-q4",
      "kpId": "jc-yilun",
      "type": "choice",
      "difficulty": 3,
      "stem": "把正反两方面事例对照来证明观点的方法是（　）",
      "options": [
        "举例论证",
        "对比论证",
        "比喻论证",
        "道理论证"
      ],
      "answer": "对比论证",
      "answerIndex": 1,
      "explanation": "正反对照即对比论证。",
      "rootCauseHint": "论证方法特征混淆。"
    },
    {
      "id": "jc-yilun-q5",
      "kpId": "jc-yilun",
      "type": "solve",
      "difficulty": 2,
      "stem": "为论点“诚信是立身之本”补一个事实论据（简述即可）。",
      "options": [],
      "answer": "示例：商鞅立木取信，树立了法令的威信，变法得以推行。（事例真实、能证明诚信重要即可）",
      "answerIndex": -1,
      "explanation": "事实论据须真实典型且与论点对应。",
      "rootCauseHint": "论据与论点脱节。"
    },
    {
      "id": "jc-gushi-moxie-q1",
      "kpId": "jc-gushi-moxie",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列诗句默写正确的一项是（　）",
      "options": [
        "海内存知己，天涯若比临",
        "海内存知己，天涯若比邻",
        "海内纯知己，天涯若比邻",
        "海内存知己，天崖若比邻"
      ],
      "answer": "海内存知己，天涯若比邻",
      "answerIndex": 1,
      "explanation": "王勃《送杜少府之任蜀州》原句为天涯若比邻。",
      "rootCauseHint": "同音字误写。"
    },
    {
      "id": "jc-gushi-moxie-q2",
      "kpId": "jc-gushi-moxie",
      "type": "choice",
      "difficulty": 2,
      "stem": "“会当凌绝顶，____。”下句是（　）",
      "options": [
        "一览众山小",
        "一览众山底",
        "一览群山小",
        "一览众山高"
      ],
      "answer": "一览众山小",
      "answerIndex": 0,
      "explanation": "杜甫《望岳》名句：一览众山小。",
      "rootCauseHint": "名句记忆不准。"
    },
    {
      "id": "jc-gushi-moxie-q3",
      "kpId": "jc-gushi-moxie",
      "type": "fill",
      "difficulty": 1,
      "stem": "补写：欲穷千里目，____。",
      "options": [],
      "answer": "更上一层楼",
      "answerIndex": -1,
      "explanation": "王之涣《登鹳雀楼》名句。",
      "rootCauseHint": "上下句对应不牢。"
    },
    {
      "id": "jc-gushi-moxie-q4",
      "kpId": "jc-gushi-moxie",
      "type": "choice",
      "difficulty": 3,
      "stem": "“采菊东篱下，悠然见南山”出自（　）",
      "options": [
        "李白",
        "杜甫",
        "陶渊明",
        "王维"
      ],
      "answer": "陶渊明",
      "answerIndex": 2,
      "explanation": "出自陶渊明《饮酒（其五）》。",
      "rootCauseHint": "作者与作品对应不清。"
    },
    {
      "id": "jc-gushi-moxie-q5",
      "kpId": "jc-gushi-moxie",
      "type": "solve",
      "difficulty": 2,
      "stem": "默写李白《静夜思》后两句。",
      "options": [],
      "answer": "举头望明月，低头思故乡。",
      "answerIndex": -1,
      "explanation": "注意“举头”“低头”顺序。",
      "rootCauseHint": "诗句顺序颠倒。"
    },
    {
      "id": "jc-gushi-yixiang-q1",
      "kpId": "jc-gushi-yixiang",
      "type": "choice",
      "difficulty": 1,
      "stem": "古诗中“明月”意象最常寄托的情感是（　）",
      "options": [
        "思乡怀人",
        "建功立业",
        "田园闲适",
        "边塞豪情"
      ],
      "answer": "思乡怀人",
      "answerIndex": 0,
      "explanation": "明月千里共，常用以寄托思乡怀人之情。",
      "rootCauseHint": "意象与情感对应不牢。"
    },
    {
      "id": "jc-gushi-yixiang-q2",
      "kpId": "jc-gushi-yixiang",
      "type": "choice",
      "difficulty": 2,
      "stem": "“昔我往矣，杨柳依依”中杨柳意象关联的情感是（　）",
      "options": [
        "喜悦",
        "离别不舍",
        "愤怒",
        "闲适"
      ],
      "answer": "离别不舍",
      "answerIndex": 1,
      "explanation": "柳谐音留，古人折柳送别，表离别不舍。",
      "rootCauseHint": "不知折柳送别典故。"
    },
    {
      "id": "jc-gushi-yixiang-q3",
      "kpId": "jc-gushi-yixiang",
      "type": "fill",
      "difficulty": 1,
      "stem": "杜鹃（子规）在古诗中常寄托____之情。",
      "options": [],
      "answer": "思乡",
      "answerIndex": -1,
      "explanation": "杜鹃啼声凄切，常表思乡、悲切之情。",
      "rootCauseHint": "意象情感积累不足。"
    },
    {
      "id": "jc-gushi-yixiang-q4",
      "kpId": "jc-gushi-yixiang",
      "type": "choice",
      "difficulty": 3,
      "stem": "“落花”意象在古诗中多表现（　）",
      "options": [
        "春光烂漫",
        "时光流逝、美好易逝的感伤",
        "丰收喜悦",
        "战争残酷"
      ],
      "answer": "时光流逝、美好易逝的感伤",
      "answerIndex": 1,
      "explanation": "落花象征美好事物消逝，引发惜春伤时之情。",
      "rootCauseHint": "只看字面不解象征义。"
    },
    {
      "id": "jc-gushi-yixiang-q5",
      "kpId": "jc-gushi-yixiang",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述“鸿雁”在古诗中的常见含义。",
      "options": [],
      "answer": "鸿雁南来北往，古人托雁传书，故常借鸿雁寄托思乡怀人、盼望音信之情。",
      "answerIndex": -1,
      "explanation": "由雁的习性与传书典故理解意象。",
      "rootCauseHint": "意象典故积累不足。"
    },
    {
      "id": "jc-gushi-lianzi-q1",
      "kpId": "jc-gushi-lianzi",
      "type": "choice",
      "difficulty": 1,
      "stem": "“春风又绿江南岸”中“绿”字妙在（　）",
      "options": [
        "写出江南多绿色植物",
        "化静为动，生动写出春风吹拂、草木变绿的过程",
        "交代地点",
        "点明季节"
      ],
      "answer": "化静为动，生动写出春风吹拂、草木变绿的过程",
      "answerIndex": 1,
      "explanation": "绿本为形容词，此处活用为动词，写出变化过程。",
      "rootCauseHint": "未注意词性活用。"
    },
    {
      "id": "jc-gushi-lianzi-q2",
      "kpId": "jc-gushi-lianzi",
      "type": "choice",
      "difficulty": 2,
      "stem": "“僧敲月下门”中用“敲”不用“推”的原因最恰当的是（　）",
      "options": [
        "敲字笔画多",
        "敲更显夜深人静、以声衬静",
        "推门不礼貌",
        "敲门声音大"
      ],
      "answer": "敲更显夜深人静、以声衬静",
      "answerIndex": 1,
      "explanation": "敲声打破寂静，反衬夜之静，意境更佳。",
      "rootCauseHint": "炼字未结合意境。"
    },
    {
      "id": "jc-gushi-lianzi-q3",
      "kpId": "jc-gushi-lianzi",
      "type": "fill",
      "difficulty": 1,
      "stem": "通过描写具体事物来寄托志向情操的手法叫____。",
      "options": [],
      "answer": "托物言志",
      "answerIndex": -1,
      "explanation": "托物言志重在物与志的契合。",
      "rootCauseHint": "手法名称混淆。"
    },
    {
      "id": "jc-gushi-lianzi-q4",
      "kpId": "jc-gushi-lianzi",
      "type": "choice",
      "difficulty": 3,
      "stem": "“蝉噪林逾静，鸟鸣山更幽”运用的手法是（　）",
      "options": [
        "夸张",
        "以动衬静",
        "比喻",
        "排比"
      ],
      "answer": "以动衬静",
      "answerIndex": 1,
      "explanation": "以蝉噪鸟鸣反衬林山之幽静。",
      "rootCauseHint": "动静关系判断不清。"
    },
    {
      "id": "jc-gushi-lianzi-q5",
      "kpId": "jc-gushi-lianzi",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述借景抒情与托物言志的区别。",
      "options": [],
      "answer": "借景抒情借自然景物抒发情感，重在情景交融；托物言志借具体事物寄托志向品格，重在物与志的对应。",
      "answerIndex": -1,
      "explanation": "区别在寄托的是情感还是志向品格。",
      "rootCauseHint": "两种手法混为一谈。"
    },
    {
      "id": "jc-wenyan-shici-q1",
      "kpId": "jc-wenyan-shici",
      "type": "choice",
      "difficulty": 1,
      "stem": "“走”在文言文中常见的意思是（　）",
      "options": [
        "行走",
        "跑",
        "离开",
        "走向"
      ],
      "answer": "跑",
      "answerIndex": 1,
      "explanation": "古义走指跑，如弃甲曳兵而走；行走古称行。",
      "rootCauseHint": "古今异义未区分。"
    },
    {
      "id": "jc-wenyan-shici-q2",
      "kpId": "jc-wenyan-shici",
      "type": "choice",
      "difficulty": 2,
      "stem": "“妻子”在文言文中常指（　）",
      "options": [
        "妻子一人",
        "妻子和儿女",
        "儿女",
        "家人"
      ],
      "answer": "妻子和儿女",
      "answerIndex": 1,
      "explanation": "古义妻子为妻与子，今义仅指配偶。",
      "rootCauseHint": "古今词义范围变化不清。"
    },
    {
      "id": "jc-wenyan-shici-q3",
      "kpId": "jc-wenyan-shici",
      "type": "fill",
      "difficulty": 1,
      "stem": "文言文中“河”常专指____。",
      "options": [],
      "answer": "黄河",
      "answerIndex": -1,
      "explanation": "古代河多专指黄河，江专指长江。",
      "rootCauseHint": "专名泛化现象不清。"
    },
    {
      "id": "jc-wenyan-shici-q4",
      "kpId": "jc-wenyan-shici",
      "type": "choice",
      "difficulty": 3,
      "stem": "“去国怀乡”中“去”的意思是（　）",
      "options": [
        "前往",
        "离开",
        "除去",
        "距离"
      ],
      "answer": "离开",
      "answerIndex": 1,
      "explanation": "去国即离开国都。",
      "rootCauseHint": "以今义套古义。"
    },
    {
      "id": "jc-wenyan-shici-q5",
      "kpId": "jc-wenyan-shici",
      "type": "solve",
      "difficulty": 2,
      "stem": "解释句中加点词：日中不至，则是无信。（信）",
      "options": [],
      "answer": "信用、讲信用",
      "answerIndex": -1,
      "explanation": "无信指不讲信用。",
      "rootCauseHint": "实词义项选择未结合语境。"
    },
    {
      "id": "jc-wenyan-xuci-q1",
      "kpId": "jc-wenyan-xuci",
      "type": "choice",
      "difficulty": 1,
      "stem": "“水陆草木之花”中“之”的用法是（　）",
      "options": [
        "代词",
        "助词，的",
        "动词，到",
        "取消句子独立性"
      ],
      "answer": "助词，的",
      "answerIndex": 1,
      "explanation": "之花即的花，之作结构助词。",
      "rootCauseHint": "之的用法未按位置判断。"
    },
    {
      "id": "jc-wenyan-xuci-q2",
      "kpId": "jc-wenyan-xuci",
      "type": "choice",
      "difficulty": 2,
      "stem": "“学而时习之”中“而”表（　）",
      "options": [
        "转折",
        "并列、顺承",
        "假设",
        "因果"
      ],
      "answer": "并列、顺承",
      "answerIndex": 1,
      "explanation": "学习并且时常温习，而表顺承并列。",
      "rootCauseHint": "而的逻辑关系判断不清。"
    },
    {
      "id": "jc-wenyan-xuci-q3",
      "kpId": "jc-wenyan-xuci",
      "type": "fill",
      "difficulty": 1,
      "stem": "“以刀劈狼首”中“以”的意思是____。",
      "options": [],
      "answer": "用",
      "answerIndex": -1,
      "explanation": "以表凭借、用。",
      "rootCauseHint": "以的介词用法不清。"
    },
    {
      "id": "jc-wenyan-xuci-q4",
      "kpId": "jc-wenyan-xuci",
      "type": "choice",
      "difficulty": 3,
      "stem": "“战于长勺”中“于”的意思是（　）",
      "options": [
        "比",
        "在",
        "对",
        "向"
      ],
      "answer": "在",
      "answerIndex": 1,
      "explanation": "战于长勺即在长勺作战，于表处所。",
      "rootCauseHint": "于的义项选择未看语境。"
    },
    {
      "id": "jc-wenyan-xuci-q5",
      "kpId": "jc-wenyan-xuci",
      "type": "solve",
      "difficulty": 2,
      "stem": "解释句中“其”的意思：其真无马邪？",
      "options": [],
      "answer": "难道、表反问语气",
      "answerIndex": -1,
      "explanation": "其在此表反问，可译为难道。",
      "rootCauseHint": "其的语气用法积累不足。"
    },
    {
      "id": "jc-wenyan-jushi-q1",
      "kpId": "jc-wenyan-jushi",
      "type": "choice",
      "difficulty": 1,
      "stem": "“何陋之有”属于（　）",
      "options": [
        "判断句",
        "宾语前置句",
        "被动句",
        "省略句"
      ],
      "answer": "宾语前置句",
      "answerIndex": 1,
      "explanation": "疑问代词何作宾语前置，正常语序为有何陋。",
      "rootCauseHint": "倒装类型判断不清。"
    },
    {
      "id": "jc-wenyan-jushi-q2",
      "kpId": "jc-wenyan-jushi",
      "type": "choice",
      "difficulty": 2,
      "stem": "“陈胜者，阳城人也”属于（　）",
      "options": [
        "判断句",
        "被动句",
        "倒装句",
        "省略句"
      ],
      "answer": "判断句",
      "answerIndex": 0,
      "explanation": "……者，……也为典型判断句式。",
      "rootCauseHint": "判断句标志未掌握。"
    },
    {
      "id": "jc-wenyan-jushi-q3",
      "kpId": "jc-wenyan-jushi",
      "type": "fill",
      "difficulty": 1,
      "stem": "翻译文言文的原则是信、达、____。",
      "options": [],
      "answer": "雅",
      "answerIndex": -1,
      "explanation": "信达雅为翻译三原则。",
      "rootCauseHint": "翻译原则记忆不牢。"
    },
    {
      "id": "jc-wenyan-jushi-q4",
      "kpId": "jc-wenyan-jushi",
      "type": "choice",
      "difficulty": 3,
      "stem": "“为天下笑者”中“为”表（　）",
      "options": [
        "为了",
        "被",
        "做",
        "因为"
      ],
      "answer": "被",
      "answerIndex": 1,
      "explanation": "为……所/者表被动，被天下人耻笑。",
      "rootCauseHint": "被动标志未识别。"
    },
    {
      "id": "jc-wenyan-jushi-q5",
      "kpId": "jc-wenyan-jushi",
      "type": "solve",
      "difficulty": 2,
      "stem": "翻译：学而不思则罔，思而不学则殆。",
      "options": [],
      "answer": "只学习不思考就会迷惑无所得，只思考不学习就会疑惑不解。",
      "answerIndex": -1,
      "explanation": "罔指迷惑，殆指疑惑，须字字落实。",
      "rootCauseHint": "关键字义未落实。"
    },
    {
      "id": "jc-mingzhu-1-q1",
      "kpId": "jc-mingzhu-1",
      "type": "choice",
      "difficulty": 1,
      "stem": "《西游记》的作者是（　）",
      "options": [
        "罗贯中",
        "吴承恩",
        "施耐庵",
        "曹雪芹"
      ],
      "answer": "吴承恩",
      "answerIndex": 1,
      "explanation": "明代吴承恩著《西游记》。",
      "rootCauseHint": "作者与作品对应混淆。"
    },
    {
      "id": "jc-mingzhu-1-q2",
      "kpId": "jc-mingzhu-1",
      "type": "choice",
      "difficulty": 2,
      "stem": "孙悟空的师父（取经师父）是（　）",
      "options": [
        "菩提祖师",
        "唐僧",
        "观音菩萨",
        "如来佛祖"
      ],
      "answer": "唐僧",
      "answerIndex": 1,
      "explanation": "取经路上师父为唐僧；菩提祖师是其学艺师父。",
      "rootCauseHint": "人物关系未分清。"
    },
    {
      "id": "jc-mingzhu-1-q3",
      "kpId": "jc-mingzhu-1",
      "type": "fill",
      "difficulty": 1,
      "stem": "《朝花夕拾》的作者原名是____。",
      "options": [],
      "answer": "周树人",
      "answerIndex": -1,
      "explanation": "鲁迅原名周树人。",
      "rootCauseHint": "作者常识不牢。"
    },
    {
      "id": "jc-mingzhu-1-q4",
      "kpId": "jc-mingzhu-1",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列情节出自《西游记》的是（　）",
      "options": [
        "三打白骨精",
        "武松打虎",
        "草船借箭",
        "黛玉葬花"
      ],
      "answer": "三打白骨精",
      "answerIndex": 0,
      "explanation": "三打白骨精为西游经典情节，其余分属水浒、三国、红楼。",
      "rootCauseHint": "名著情节张冠李戴。"
    },
    {
      "id": "jc-mingzhu-1-q5",
      "kpId": "jc-mingzhu-1",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述《朝花夕拾》中藤野先生这一人物的特点（一点即可）。",
      "options": [],
      "answer": "藤野先生治学严谨、待人真诚，对中国学生没有民族偏见。（答出一点即可）",
      "answerIndex": -1,
      "explanation": "人物特点须结合具体事例。",
      "rootCauseHint": "只记人名不记形象。"
    },
    {
      "id": "jc-mingzhu-2-q1",
      "kpId": "jc-mingzhu-2",
      "type": "choice",
      "difficulty": 1,
      "stem": "《水浒传》中倒拔垂杨柳的人物是（　）",
      "options": [
        "武松",
        "鲁智深",
        "林冲",
        "李逵"
      ],
      "answer": "鲁智深",
      "answerIndex": 1,
      "explanation": "鲁智深倒拔垂杨柳为经典情节。",
      "rootCauseHint": "人物与情节对应混淆。"
    },
    {
      "id": "jc-mingzhu-2-q2",
      "kpId": "jc-mingzhu-2",
      "type": "choice",
      "difficulty": 2,
      "stem": "《骆驼祥子》中祥子最大的愿望是（　）",
      "options": [
        "开饭馆",
        "拥有一辆自己的洋车",
        "当官",
        "回农村"
      ],
      "answer": "拥有一辆自己的洋车",
      "answerIndex": 1,
      "explanation": "祥子一心想买一辆属于自己的洋车。",
      "rootCauseHint": "主旨与人物愿望不清。"
    },
    {
      "id": "jc-mingzhu-2-q3",
      "kpId": "jc-mingzhu-2",
      "type": "fill",
      "difficulty": 1,
      "stem": "《钢铁是怎样炼成的》主人公是____。",
      "options": [],
      "answer": "保尔·柯察金",
      "answerIndex": -1,
      "explanation": "主人公保尔·柯察金。",
      "rootCauseHint": "外国名著人物记忆不牢。"
    },
    {
      "id": "jc-mingzhu-2-q4",
      "kpId": "jc-mingzhu-2",
      "type": "choice",
      "difficulty": 3,
      "stem": "《简·爱》的作者是（　）",
      "options": [
        "夏洛蒂·勃朗特",
        "简·奥斯汀",
        "狄更斯",
        "托尔斯泰"
      ],
      "answer": "夏洛蒂·勃朗特",
      "answerIndex": 0,
      "explanation": "英国作家夏洛蒂·勃朗特著《简·爱》。",
      "rootCauseHint": "作者对应混淆。"
    },
    {
      "id": "jc-mingzhu-2-q5",
      "kpId": "jc-mingzhu-2",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述祥子悲剧的社会原因（一点即可）。",
      "options": [],
      "answer": "旧社会黑暗动荡，底层劳动者即使勤劳也难以改变命运，军阀混战、剥削压迫使他一次次失去洋车。（答出一点即可）",
      "answerIndex": -1,
      "explanation": "悲剧成因须联系社会背景。",
      "rootCauseHint": "只归因于个人。"
    },
    {
      "id": "jc-zuowen-shenti-q1",
      "kpId": "jc-zuowen-shenti",
      "type": "choice",
      "difficulty": 1,
      "stem": "命题作文《难忘的瞬间》审题关键是（　）",
      "options": [
        "写很多件事",
        "抓住瞬间二字，写短暂而难忘的片刻",
        "写难忘的人",
        "写一天的经历"
      ],
      "answer": "抓住瞬间二字，写短暂而难忘的片刻",
      "answerIndex": 1,
      "explanation": "题眼是瞬间，须聚焦短暂片刻及其意义。",
      "rootCauseHint": "未抓题眼。"
    },
    {
      "id": "jc-zuowen-shenti-q2",
      "kpId": "jc-zuowen-shenti",
      "type": "choice",
      "difficulty": 2,
      "stem": "半命题作文《我学会了____》补题时最应考虑（　）",
      "options": [
        "越难越好",
        "自己有真实经历可写",
        "字数越多越好",
        "别人写什么写什么"
      ],
      "answer": "自己有真实经历可写",
      "answerIndex": 1,
      "explanation": "补题要选有真情实感、素材充足的内容。",
      "rootCauseHint": "补题脱离自身素材。"
    },
    {
      "id": "jc-zuowen-shenti-q3",
      "kpId": "jc-zuowen-shenti",
      "type": "fill",
      "difficulty": 1,
      "stem": "作文立意要求明确、集中，还要____（填一词：新颖/空洞）。",
      "options": [],
      "answer": "新颖",
      "answerIndex": -1,
      "explanation": "立意在正确基础上力求新颖深刻。",
      "rootCauseHint": "立意要求记忆不全。"
    },
    {
      "id": "jc-zuowen-shenti-q4",
      "kpId": "jc-zuowen-shenti",
      "type": "choice",
      "difficulty": 3,
      "stem": "材料作文审题最忌（　）",
      "options": [
        "抓关键词",
        "多角度思考",
        "只看材料一角、偏离主旨",
        "联系生活"
      ],
      "answer": "只看材料一角、偏离主旨",
      "answerIndex": 2,
      "explanation": "偏离材料主旨是材料作文大忌。",
      "rootCauseHint": "审题方法未掌握。"
    },
    {
      "id": "jc-zuowen-shenti-q5",
      "kpId": "jc-zuowen-shenti",
      "type": "solve",
      "difficulty": 2,
      "stem": "为题目《那一次，我真勇敢》拟一个立意（一句话）。",
      "options": [],
      "answer": "示例：写自己克服恐惧帮助他人的经历，表现勇敢源于责任与善良。（立意明确、切题即可）",
      "answerIndex": -1,
      "explanation": "立意须回答写什么、表现什么。",
      "rootCauseHint": "立意空泛不切题。"
    },
    {
      "id": "jc-zuowen-jiegou-q1",
      "kpId": "jc-zuowen-jiegou",
      "type": "choice",
      "difficulty": 1,
      "stem": "记叙文详略安排的原则是（　）",
      "options": [
        "平均用力",
        "与中心密切相关的内容详写，无关的略写或不写",
        "越长越好",
        "开头最长"
      ],
      "answer": "与中心密切相关的内容详写，无关的略写或不写",
      "answerIndex": 1,
      "explanation": "详略服从中心表达。",
      "rootCauseHint": "详略与中心关系不清。"
    },
    {
      "id": "jc-zuowen-jiegou-q2",
      "kpId": "jc-zuowen-jiegou",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列开头方式最能吸引读者的是（　）",
      "options": [
        "今天天气晴朗",
        "设置悬念或直接点题切入",
        "抄名言凑字数",
        "介绍自己年龄"
      ],
      "answer": "设置悬念或直接点题切入",
      "answerIndex": 1,
      "explanation": "悬念、点题式开头简洁有力。",
      "rootCauseHint": "开头作用未理解。"
    },
    {
      "id": "jc-zuowen-jiegou-q3",
      "kpId": "jc-zuowen-jiegou",
      "type": "fill",
      "difficulty": 1,
      "stem": "文章结尾点明中心、深化主题的写法叫____。",
      "options": [],
      "answer": "卒章显志",
      "answerIndex": -1,
      "explanation": "卒章显志即结尾点明主旨。",
      "rootCauseHint": "写作手法名称不牢。"
    },
    {
      "id": "jc-zuowen-jiegou-q4",
      "kpId": "jc-zuowen-jiegou",
      "type": "choice",
      "difficulty": 3,
      "stem": "段落之间承上启下的句子叫（　）",
      "options": [
        "中心句",
        "过渡句",
        "总结句",
        "抒情句"
      ],
      "answer": "过渡句",
      "answerIndex": 1,
      "explanation": "过渡句起承上启下作用。",
      "rootCauseHint": "句段功能混淆。"
    },
    {
      "id": "jc-zuowen-jiegou-q5",
      "kpId": "jc-zuowen-jiegou",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述选材真实典型的含义。",
      "options": [],
      "answer": "材料来自真实生活，能以一当十地表现中心，具有代表性。",
      "answerIndex": -1,
      "explanation": "真实与典型缺一不可。",
      "rootCauseHint": "选材只求新奇不求典型。"
    },
    {
      "id": "jc-zuowen-yuyan-q1",
      "kpId": "jc-zuowen-yuyan",
      "type": "choice",
      "difficulty": 1,
      "stem": "把“他很生气”改得更具体，最恰当的是（　）",
      "options": [
        "他非常非常生气",
        "他攥紧拳头，脸涨得通红，一句话也不说",
        "他生气极了",
        "他真的很生气"
      ],
      "answer": "他攥紧拳头，脸涨得通红，一句话也不说",
      "answerIndex": 1,
      "explanation": "用动作神态细节表现生气，比副词堆砌具体。",
      "rootCauseHint": "只会加程度副词。"
    },
    {
      "id": "jc-zuowen-yuyan-q2",
      "kpId": "jc-zuowen-yuyan",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列句子语言最生动的一项是（　）",
      "options": [
        "花开了",
        "花儿像小姑娘的笑脸，在春风里绽放",
        "花是红色的",
        "花开了很多"
      ],
      "answer": "花儿像小姑娘的笑脸，在春风里绽放",
      "answerIndex": 1,
      "explanation": "比喻使描写形象可感。",
      "rootCauseHint": "修辞运用意识弱。"
    },
    {
      "id": "jc-zuowen-yuyan-q3",
      "kpId": "jc-zuowen-yuyan",
      "type": "fill",
      "difficulty": 1,
      "stem": "描写人物细微动作、神态以表现性格的写法叫____描写。",
      "options": [],
      "answer": "细节",
      "answerIndex": -1,
      "explanation": "细节描写重在细微处见精神。",
      "rootCauseHint": "描写类型名称不牢。"
    },
    {
      "id": "jc-zuowen-yuyan-q4",
      "kpId": "jc-zuowen-yuyan",
      "type": "choice",
      "difficulty": 3,
      "stem": "环境描写烘托心情，写离别悲伤宜选（　）",
      "options": [
        "阳光明媚、鸟语花香",
        "细雨绵绵、落叶纷飞",
        "锣鼓喧天",
        "晴空万里"
      ],
      "answer": "细雨绵绵、落叶纷飞",
      "answerIndex": 1,
      "explanation": "哀景衬哀情，细雨落叶烘托离别悲伤。",
      "rootCauseHint": "景情关系未对应。"
    },
    {
      "id": "jc-zuowen-yuyan-q5",
      "kpId": "jc-zuowen-yuyan",
      "type": "solve",
      "difficulty": 2,
      "stem": "用细节描写改写：妈妈很累。",
      "options": [],
      "answer": "示例：妈妈一进门就瘫坐在椅子上，揉着发酸的肩膀，连鞋都忘了换。（有具体动作神态即可）",
      "answerIndex": -1,
      "explanation": "化抽象感受为具体细节。",
      "rootCauseHint": "停留在抽象概括。"
    },
    {
      "id": "jc-sanwen-q1",
      "kpId": "jc-sanwen",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：“老屋的枣树又结果了。红枣压弯枝头，像小时候奶奶塞进我口袋的那些。奶奶去世多年，可每到秋天，我总觉得她还站在树下，笑着招手。”文章情感主要是（　）",
      "options": [
        "喜爱枣子",
        "怀念奶奶与故乡",
        "赞美秋天",
        "埋怨老屋破旧"
      ],
      "answer": "怀念奶奶与故乡",
      "answerIndex": 1,
      "explanation": "枣树是线索，寄托对奶奶与故乡的怀念。",
      "rootCauseHint": "未抓情感寄托物。"
    },
    {
      "id": "jc-sanwen-q2",
      "kpId": "jc-sanwen",
      "type": "choice",
      "difficulty": 2,
      "stem": "散文“形散神聚”中“神”指（　）",
      "options": [
        "神仙",
        "中心思想与情感",
        "形式",
        "神态"
      ],
      "answer": "中心思想与情感",
      "answerIndex": 1,
      "explanation": "神指贯穿全文的中心与情感。",
      "rootCauseHint": "散文特点理解不清。"
    },
    {
      "id": "jc-sanwen-q3",
      "kpId": "jc-sanwen",
      "type": "fill",
      "difficulty": 1,
      "stem": "散文常见的线索有物线、事线、情线和____线。",
      "options": [],
      "answer": "时间",
      "answerIndex": -1,
      "explanation": "时间、地点也可作线索。",
      "rootCauseHint": "线索类型积累不足。"
    },
    {
      "id": "jc-sanwen-q4",
      "kpId": "jc-sanwen",
      "type": "choice",
      "difficulty": 3,
      "stem": "散文“老屋的枣树又结果了……奶奶去世多年，可每到秋天，我总觉得她还站在树下”以枣树为线索的作用是（　）",
      "options": [
        "介绍枣树种植",
        "串联回忆、寄托情感",
        "说明枣的功效",
        "交代季节"
      ],
      "answer": "串联回忆、寄托情感",
      "answerIndex": 1,
      "explanation": "物线串联今昔、承载情感。",
      "rootCauseHint": "线索作用未理解。"
    },
    {
      "id": "jc-sanwen-q5",
      "kpId": "jc-sanwen",
      "type": "solve",
      "difficulty": 2,
      "stem": "简述散文语言的特点（一点即可）。",
      "options": [],
      "answer": "散文语言优美凝练、富有感染力，常运用修辞与细节描写。（答出一点即可）",
      "answerIndex": -1,
      "explanation": "语言特点须结合文本体会。",
      "rootCauseHint": "文体特点记忆空泛。"
    },
    {
      "id": "jc-zonghe-q1",
      "kpId": "jc-zonghe",
      "type": "choice",
      "difficulty": 1,
      "stem": "材料：某校调查显示，学生日均阅读时长由去年的二十分钟增至今年的三十五分钟，借阅量增长四成。由此可得出的结论是（　）",
      "options": [
        "学生不爱阅读",
        "学生阅读时长与借阅量均明显增长",
        "图书馆藏书不足",
        "阅读与成绩无关"
      ],
      "answer": "学生阅读时长与借阅量均明显增长",
      "answerIndex": 1,
      "explanation": "数据表明阅读时长和借阅量双增长。",
      "rootCauseHint": "信息提取与数据对应不准。"
    },
    {
      "id": "jc-zonghe-q2",
      "kpId": "jc-zonghe",
      "type": "choice",
      "difficulty": 2,
      "stem": "从图表中提取信息首先应看（　）",
      "options": [
        "颜色",
        "标题、图例与数据",
        "边框",
        "字体"
      ],
      "answer": "标题、图例与数据",
      "answerIndex": 1,
      "explanation": "标题图例决定数据含义。",
      "rootCauseHint": "读图顺序未建立。"
    },
    {
      "id": "jc-zonghe-q3",
      "kpId": "jc-zonghe",
      "type": "fill",
      "difficulty": 1,
      "stem": "概括材料观点时应抓住____句。",
      "options": [],
      "answer": "中心",
      "answerIndex": -1,
      "explanation": "中心句承载材料核心信息。",
      "rootCauseHint": "概括方法不牢。"
    },
    {
      "id": "jc-zonghe-q4",
      "kpId": "jc-zonghe",
      "type": "choice",
      "difficulty": 3,
      "stem": "下列不属于信息提取要求的是（　）",
      "options": [
        "准确",
        "全面",
        "添油加醋",
        "简洁"
      ],
      "answer": "添油加醋",
      "answerIndex": 2,
      "explanation": "提取信息须忠于材料，不得夸大添加。",
      "rootCauseHint": "信息处理原则不清。"
    },
    {
      "id": "jc-zonghe-q5",
      "kpId": "jc-zonghe",
      "type": "solve",
      "difficulty": 2,
      "stem": "用一句话概括：城市绿地面积逐年增加，空气优良天数随之增多，市民满意度提升。",
      "options": [],
      "answer": "城市绿地增加改善了空气质量，提升了市民满意度。",
      "answerIndex": -1,
      "explanation": "概括须呈现因果链条。",
      "rootCauseHint": "只罗列不概括关系。"
    }
  ],
  "probes": [
    {
      "id": "jc-ziyin-zixing-p1",
      "kpId": "jc-ziyin-zixing",
      "stem": "“参差不齐”中“差”的读音是（　）",
      "options": [
        "chā",
        "chà",
        "cī",
        "chāi"
      ],
      "answer": "cī",
      "answerIndex": 2,
      "diagnoses": "答错说明多音字未结合固定词语记忆。"
    },
    {
      "id": "jc-ziyin-zixing-p2",
      "kpId": "jc-ziyin-zixing",
      "stem": "下列书写正确的是（　）",
      "options": [
        "重蹈复辙",
        "再接再励",
        "迫不急待",
        "一愁莫展"
      ],
      "answer": "重蹈复辙",
      "answerIndex": 0,
      "diagnoses": "答错说明同音字辨形薄弱，需按词义记字。"
    },
    {
      "id": "jc-ciyu-p1",
      "kpId": "jc-ciyu",
      "stem": "“他____地完成了任务”填入最恰当的是（　）",
      "options": [
        "圆满",
        "圆滑",
        "圆润",
        "圆通"
      ],
      "answer": "圆满",
      "answerIndex": 0,
      "diagnoses": "答错说明搭配意识弱。"
    },
    {
      "id": "jc-ciyu-p2",
      "kpId": "jc-ciyu",
      "stem": "下列为贬义词的是（　）",
      "options": [
        "谦逊",
        "狡猾",
        "勤奋",
        "诚实"
      ],
      "answer": "狡猾",
      "answerIndex": 1,
      "diagnoses": "答错说明感情色彩辨析不清。"
    },
    {
      "id": "jc-chengyu-p1",
      "kpId": "jc-chengyu",
      "stem": "“画蛇添足”比喻（　）",
      "options": [
        "多此一举",
        "精益求精",
        "画技高超",
        "做事周全"
      ],
      "answer": "多此一举",
      "answerIndex": 0,
      "diagnoses": "答错说明成语比喻义未掌握。"
    },
    {
      "id": "jc-chengyu-p2",
      "kpId": "jc-chengyu",
      "stem": "下列成语使用恰当的是（　）",
      "options": [
        "他把房间收拾得井井有条",
        "这道题他一目十行地算错了",
        "他对朋友漠不关心，十分热情",
        "雨下得络绎不绝"
      ],
      "answer": "他把房间收拾得井井有条",
      "answerIndex": 0,
      "diagnoses": "答错说明对象与语境搭配未核对。"
    },
    {
      "id": "jc-bingju-p1",
      "kpId": "jc-bingju",
      "stem": "“通过这次活动，使我受到了教育”语病是（　）",
      "options": [
        "缺主语",
        "搭配不当",
        "重复",
        "语序不当"
      ],
      "answer": "缺主语",
      "answerIndex": 0,
      "diagnoses": "答错说明成分残缺识别弱。"
    },
    {
      "id": "jc-bingju-p2",
      "kpId": "jc-bingju",
      "stem": "下列无语病的是（　）",
      "options": [
        "他大约十岁左右",
        "我一定要改掉不好的坏毛病",
        "她唱歌很好听",
        "防止不要迟到"
      ],
      "answer": "她唱歌很好听",
      "answerIndex": 2,
      "diagnoses": "答错说明重复与否定误用未分清。"
    },
    {
      "id": "jc-biaodian-p1",
      "kpId": "jc-biaodian",
      "stem": "表示声音延长或语意未尽常用（　）",
      "options": [
        "省略号",
        "顿号",
        "分号",
        "破折号"
      ],
      "answer": "省略号",
      "answerIndex": 0,
      "diagnoses": "答错说明标点功能对应不牢。"
    },
    {
      "id": "jc-biaodian-p2",
      "kpId": "jc-biaodian",
      "stem": "下列标点正确的是（　）",
      "options": [
        "他买了笔、纸、墨水。",
        "他买了笔，纸，墨水。",
        "他买了笔、纸、墨水？",
        "他买了《笔》、纸。"
      ],
      "answer": "他买了笔、纸、墨水。",
      "answerIndex": 0,
      "diagnoses": "答错说明并列词语标点规则不清。"
    },
    {
      "id": "jc-yufa-p1",
      "kpId": "jc-yufa",
      "stem": "“美丽的花朵”中“美丽”作（　）",
      "options": [
        "主语",
        "定语",
        "状语",
        "宾语"
      ],
      "answer": "定语",
      "answerIndex": 1,
      "diagnoses": "答错说明定语位置未掌握。"
    },
    {
      "id": "jc-yufa-p2",
      "kpId": "jc-yufa",
      "stem": "“他慢慢地走”中“慢慢地”作（　）",
      "options": [
        "定语",
        "状语",
        "补语",
        "谓语"
      ],
      "answer": "状语",
      "answerIndex": 1,
      "diagnoses": "答错说明状语修饰动词这一规则不清。"
    },
    {
      "id": "jc-xiuci-p1",
      "kpId": "jc-xiuci",
      "stem": "“难道你不明白吗”运用的修辞是（　）",
      "options": [
        "设问",
        "反问",
        "疑问",
        "排比"
      ],
      "answer": "反问",
      "answerIndex": 1,
      "diagnoses": "答错说明反问与设问未区分。"
    },
    {
      "id": "jc-xiuci-p2",
      "kpId": "jc-xiuci",
      "stem": "对偶句的特点是（　）",
      "options": [
        "字数相等、结构相同、意义相关",
        "三句以上排列",
        "把物当人写",
        "故意夸大"
      ],
      "answer": "字数相等、结构相同、意义相关",
      "answerIndex": 0,
      "diagnoses": "答错说明对偶形式特征不清。"
    },
    {
      "id": "jc-jixu-gaikuo-p1",
      "kpId": "jc-jixu-gaikuo",
      "stem": "概括事件时最先应抓住（　）",
      "options": [
        "修辞手法",
        "主要人物和主要事件",
        "标点符号",
        "生字词"
      ],
      "answer": "主要人物和主要事件",
      "answerIndex": 1,
      "diagnoses": "答错说明概括方法未建立。"
    },
    {
      "id": "jc-jixu-gaikuo-p2",
      "kpId": "jc-jixu-gaikuo",
      "stem": "文章结尾的议论抒情句通常作用是（　）",
      "options": [
        "凑字数",
        "点明主旨",
        "介绍背景",
        "埋下伏笔"
      ],
      "answer": "点明主旨",
      "answerIndex": 1,
      "diagnoses": "答错说明主旨定位方法不清。"
    },
    {
      "id": "jc-jixu-renwu-p1",
      "kpId": "jc-jixu-renwu",
      "stem": "“她脸红了，低下头”属于（　）",
      "options": [
        "神态描写",
        "语言描写",
        "外貌描写",
        "心理描写"
      ],
      "answer": "神态描写",
      "answerIndex": 0,
      "diagnoses": "答错说明神态与外貌未区分。"
    },
    {
      "id": "jc-jixu-renwu-p2",
      "kpId": "jc-jixu-renwu",
      "stem": "环境描写的主要作用不包括（　）",
      "options": [
        "烘托气氛",
        "交代背景",
        "直接交代人物年龄",
        "衬托心情"
      ],
      "answer": "直接交代人物年龄",
      "answerIndex": 2,
      "diagnoses": "答错说明环境描写作用不清。"
    },
    {
      "id": "jc-shuoming-p1",
      "kpId": "jc-shuoming",
      "stem": "按时间先后介绍事物发展过程的说明顺序是（　）",
      "options": [
        "空间顺序",
        "时间顺序",
        "逻辑顺序",
        "插叙"
      ],
      "answer": "时间顺序",
      "answerIndex": 1,
      "diagnoses": "答错说明说明顺序分类不清。"
    },
    {
      "id": "jc-shuoming-p2",
      "kpId": "jc-shuoming",
      "stem": "“主要”“大约”等词体现说明文语言的（　）",
      "options": [
        "生动性",
        "准确性",
        "抒情性",
        "含蓄性"
      ],
      "answer": "准确性",
      "answerIndex": 1,
      "diagnoses": "答错说明语言特点未掌握。"
    },
    {
      "id": "jc-yilun-p1",
      "kpId": "jc-yilun",
      "stem": "议论文三要素是（　）",
      "options": [
        "论点、论据、论证",
        "时间、地点、人物",
        "起因、经过、结果",
        "论点、抒情、描写"
      ],
      "answer": "论点、论据、论证",
      "answerIndex": 0,
      "diagnoses": "答错说明议论文基本构成不清。"
    },
    {
      "id": "jc-yilun-p2",
      "kpId": "jc-yilun",
      "stem": "中心论点通常出现在（　）",
      "options": [
        "只能在结尾",
        "题目、开头或结尾等醒目处",
        "只能在中间",
        "注释里"
      ],
      "answer": "题目、开头或结尾等醒目处",
      "answerIndex": 1,
      "diagnoses": "答错说明论点定位方法弱。"
    },
    {
      "id": "jc-gushi-moxie-p1",
      "kpId": "jc-gushi-moxie",
      "stem": "“春眠不觉晓”的下一句是（　）",
      "options": [
        "处处闻啼鸟",
        "夜来风雨声",
        "花落知多少",
        "低头思故乡"
      ],
      "answer": "处处闻啼鸟",
      "answerIndex": 0,
      "diagnoses": "答错说明名句上下句未成对记忆。"
    },
    {
      "id": "jc-gushi-moxie-p2",
      "kpId": "jc-gushi-moxie",
      "stem": "“白日依山尽”出自王之涣的（　）",
      "options": [
        "《登鹳雀楼》",
        "《望岳》",
        "《春望》",
        "《饮酒》"
      ],
      "answer": "《登鹳雀楼》",
      "answerIndex": 0,
      "diagnoses": "答错说明篇目对应不清。"
    },
    {
      "id": "jc-gushi-yixiang-p1",
      "kpId": "jc-gushi-yixiang",
      "stem": "“梅花”意象常象征（　）",
      "options": [
        "高洁坚贞",
        "富贵荣华",
        "离别",
        "思乡"
      ],
      "answer": "高洁坚贞",
      "answerIndex": 0,
      "diagnoses": "答错说明梅花象征义不清。"
    },
    {
      "id": "jc-gushi-yixiang-p2",
      "kpId": "jc-gushi-yixiang",
      "stem": "借景抒情中景物与情感的关系是（　）",
      "options": [
        "毫无关系",
        "景为情设，情寓景中",
        "景多情少",
        "只写景不抒情"
      ],
      "answer": "景为情设，情寓景中",
      "answerIndex": 1,
      "diagnoses": "答错说明情景关系未理解。"
    },
    {
      "id": "jc-gushi-lianzi-p1",
      "kpId": "jc-gushi-lianzi",
      "stem": "“红杏枝头春意闹”中“闹”字写出了（　）",
      "options": [
        "吵闹",
        "春意盎然、生机勃勃",
        "烦躁",
        "人多"
      ],
      "answer": "春意盎然、生机勃勃",
      "answerIndex": 1,
      "diagnoses": "答错说明炼字未联系画面。"
    },
    {
      "id": "jc-gushi-lianzi-p2",
      "kpId": "jc-gushi-lianzi",
      "stem": "用典的作用主要是（　）",
      "options": [
        "增加字数",
        "含蓄表达情感、丰富内涵",
        "炫耀学识",
        "交代时间"
      ],
      "answer": "含蓄表达情感、丰富内涵",
      "answerIndex": 1,
      "diagnoses": "答错说明用典作用不清。"
    },
    {
      "id": "jc-wenyan-shici-p1",
      "kpId": "jc-wenyan-shici",
      "stem": "“汤”在文言文中常指（　）",
      "options": [
        "菜汤",
        "热水",
        "药",
        "河流"
      ],
      "answer": "热水",
      "answerIndex": 1,
      "diagnoses": "答错说明古今异义积累不足。"
    },
    {
      "id": "jc-wenyan-shici-p2",
      "kpId": "jc-wenyan-shici",
      "stem": "“但手熟尔”中“但”的意思是（　）",
      "options": [
        "但是",
        "只、不过",
        "然而",
        "只要"
      ],
      "answer": "只、不过",
      "answerIndex": 1,
      "diagnoses": "答错说明虚实词义项混淆。"
    },
    {
      "id": "jc-wenyan-xuci-p1",
      "kpId": "jc-wenyan-xuci",
      "stem": "“何陋之有”中“之”的作用是（　）",
      "options": [
        "代词",
        "宾语前置标志",
        "的",
        "到"
      ],
      "answer": "宾语前置标志",
      "answerIndex": 1,
      "diagnoses": "答错说明特殊句式标志不清。"
    },
    {
      "id": "jc-wenyan-xuci-p2",
      "kpId": "jc-wenyan-xuci",
      "stem": "“而”表转折的一句是（　）",
      "options": [
        "学而时习之",
        "人不知而不愠",
        "温故而知新",
        "择其善者而从之"
      ],
      "answer": "人不知而不愠",
      "answerIndex": 1,
      "diagnoses": "答错说明而的转折用法未辨。"
    },
    {
      "id": "jc-wenyan-jushi-p1",
      "kpId": "jc-wenyan-jushi",
      "stem": "翻译时人名、地名一般采用的方法是（　）",
      "options": [
        "删去",
        "保留",
        "改写",
        "意译"
      ],
      "answer": "保留",
      "answerIndex": 1,
      "diagnoses": "答错说明翻译方法不清。"
    },
    {
      "id": "jc-wenyan-jushi-p2",
      "kpId": "jc-wenyan-jushi",
      "stem": "“一鼓作气”中省略的成分主要是（　）",
      "options": [
        "主语",
        "宾语",
        "谓语",
        "定语"
      ],
      "answer": "主语",
      "answerIndex": 0,
      "diagnoses": "答错说明省略成分判断弱。"
    },
    {
      "id": "jc-mingzhu-1-p1",
      "kpId": "jc-mingzhu-1",
      "stem": "《西游记》中猪八戒的兵器是（　）",
      "options": [
        "金箍棒",
        "九齿钉耙",
        "降妖宝杖",
        "芭蕉扇"
      ],
      "answer": "九齿钉耙",
      "answerIndex": 1,
      "diagnoses": "答错说明人物标志物对应不清。"
    },
    {
      "id": "jc-mingzhu-1-p2",
      "kpId": "jc-mingzhu-1",
      "stem": "《朝花夕拾》是鲁迅的（　）",
      "options": [
        "小说集",
        "散文集",
        "诗集",
        "杂文集"
      ],
      "answer": "散文集",
      "answerIndex": 1,
      "diagnoses": "答错说明文体常识不清。"
    },
    {
      "id": "jc-mingzhu-2-p1",
      "kpId": "jc-mingzhu-2",
      "stem": "《水浒传》的作者一般认为是（　）",
      "options": [
        "施耐庵",
        "吴承恩",
        "罗贯中",
        "曹雪芹"
      ],
      "answer": "施耐庵",
      "answerIndex": 0,
      "diagnoses": "答错说明作者对应不清。"
    },
    {
      "id": "jc-mingzhu-2-p2",
      "kpId": "jc-mingzhu-2",
      "stem": "保尔·柯察金身上最突出的精神是（　）",
      "options": [
        "享乐",
        "坚韧顽强、为理想奋斗",
        "投机",
        "自私"
      ],
      "answer": "坚韧顽强、为理想奋斗",
      "answerIndex": 1,
      "diagnoses": "答错说明人物精神把握不准。"
    },
    {
      "id": "jc-zuowen-shenti-p1",
      "kpId": "jc-zuowen-shenti",
      "stem": "审题时首先要找的是（　）",
      "options": [
        "好词好句",
        "题眼和限制条件",
        "字数",
        "开头"
      ],
      "answer": "题眼和限制条件",
      "answerIndex": 1,
      "diagnoses": "答错说明审题步骤不清。"
    },
    {
      "id": "jc-zuowen-shenti-p2",
      "kpId": "jc-zuowen-shenti",
      "stem": "立意最基本的要求是（　）",
      "options": [
        "标新立异",
        "正确、明确",
        "越深奥越好",
        "与众不同"
      ],
      "answer": "正确、明确",
      "answerIndex": 1,
      "diagnoses": "答错说明立意底线不清。"
    },
    {
      "id": "jc-zuowen-jiegou-p1",
      "kpId": "jc-zuowen-jiegou",
      "stem": "记叙顺序不包括（　）",
      "options": [
        "顺叙",
        "倒叙",
        "插叙",
        "议叙"
      ],
      "answer": "议叙",
      "answerIndex": 3,
      "diagnoses": "答错说明记叙顺序分类不清。"
    },
    {
      "id": "jc-zuowen-jiegou-p2",
      "kpId": "jc-zuowen-jiegou",
      "stem": "中心句的作用是（　）",
      "options": [
        "概括段落主要内容",
        "凑字数",
        "修饰语言",
        "交代时间"
      ],
      "answer": "概括段落主要内容",
      "answerIndex": 0,
      "diagnoses": "答错说明段落结构意识弱。"
    },
    {
      "id": "jc-zuowen-yuyan-p1",
      "kpId": "jc-zuowen-yuyan",
      "stem": "准确的动词能使描写（　）",
      "options": [
        "更具体生动",
        "更长",
        "更难懂",
        "更空洞"
      ],
      "answer": "更具体生动",
      "answerIndex": 0,
      "diagnoses": "答错说明炼字意识弱。"
    },
    {
      "id": "jc-zuowen-yuyan-p2",
      "kpId": "jc-zuowen-yuyan",
      "stem": "心理描写的作用是（　）",
      "options": [
        "展现内心世界",
        "交代背景",
        "介绍外貌",
        "推动天气变化"
      ],
      "answer": "展现内心世界",
      "answerIndex": 0,
      "diagnoses": "答错说明描写作用不清。"
    },
    {
      "id": "jc-sanwen-p1",
      "kpId": "jc-sanwen",
      "stem": "散文按内容可分为叙事、抒情和（　）",
      "options": [
        "哲理散文",
        "小说",
        "诗歌",
        "戏剧"
      ],
      "answer": "哲理散文",
      "answerIndex": 0,
      "diagnoses": "答错说明散文分类不清。"
    },
    {
      "id": "jc-sanwen-p2",
      "kpId": "jc-sanwen",
      "stem": "品味散文语言应关注（　）",
      "options": [
        "修辞与用词",
        "字数",
        "标点个数",
        "段落数"
      ],
      "answer": "修辞与用词",
      "answerIndex": 0,
      "diagnoses": "答错说明赏析角度不清。"
    },
    {
      "id": "jc-zonghe-p1",
      "kpId": "jc-zonghe",
      "stem": "比较两组数据时应注意（　）",
      "options": [
        "单位与时间是否一致",
        "颜色是否相同",
        "字号大小",
        "纸张大小"
      ],
      "answer": "单位与时间是否一致",
      "answerIndex": 0,
      "diagnoses": "答错说明数据比较规范不清。"
    },
    {
      "id": "jc-zonghe-p2",
      "kpId": "jc-zonghe",
      "stem": "得出结论必须（　）",
      "options": [
        "凭想象",
        "有材料依据",
        "越夸张越好",
        "与材料无关"
      ],
      "answer": "有材料依据",
      "answerIndex": 1,
      "diagnoses": "答错说明结论依据意识弱。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "jc-d-yixiang",
      "title": "意象：诗的情感密码",
      "formula": "意象=物象+情感",
      "definition": "诗人借具体物象寄托情感，物象与情感结合即意象。",
      "why": "情感抽象难言，借可感之物寄托，读者由物及情。",
      "example": "明月寄思乡，杨柳表离别，落花伤时光。",
      "misconception": "意象不是物象本身，同一物象在不同诗中情感可不同。",
      "kpId": "jc-gushi-yixiang"
    },
    {
      "id": "jc-d-lianzi",
      "title": "炼字：一字传神",
      "formula": "炼字=选最贴切的字",
      "definition": "反复推敲动词、形容词，使画面与情感最准确传神。",
      "why": "一个字可化静为动、点活全诗。",
      "example": "春风又绿江南岸，绿字写出变化过程。",
      "misconception": "炼字不只看字面美，要看与意境的契合。",
      "kpId": "jc-gushi-lianzi"
    },
    {
      "id": "jc-d-shici",
      "title": "文言实词：古今异义",
      "formula": "古义≠今义时以古义为准",
      "definition": "许多词古今意义不同，须按古代义项理解。",
      "why": "词义随时代演变，以今释古必然误读。",
      "example": "走古义为跑，妻子古义为妻与子。",
      "misconception": "不能望文生义用现代义套古文。",
      "kpId": "jc-wenyan-shici"
    },
    {
      "id": "jc-d-xuci",
      "title": "文言虚词：之而以于",
      "formula": "虚词表关系与语气",
      "definition": "之、而、以、于等虚词表结构关系、逻辑关系或语气。",
      "why": "虚词决定句子结构，错解虚词则整句误读。",
      "example": "何陋之有，之表宾语前置。",
      "misconception": "虚词一词多用，须结合位置与语境判断。",
      "kpId": "jc-wenyan-xuci"
    },
    {
      "id": "jc-d-jushi",
      "title": "宾语前置",
      "formula": "疑问代词作宾语常前置",
      "definition": "疑问句中疑问代词作宾语时置于动词之前。",
      "why": "这是古代汉语的语序规则，翻译时要调回现代语序。",
      "example": "何陋之有即有何陋。",
      "misconception": "不是所有倒装都是宾语前置，要看成分。",
      "kpId": "jc-wenyan-jushi"
    },
    {
      "id": "jc-d-bingju",
      "title": "病句排查法",
      "formula": "成分—搭配—语序—逻辑",
      "definition": "依次查成分残缺、搭配不当、语序不当、前后矛盾。",
      "why": "按类型逐项排查，不漏检。",
      "example": "通过努力使我进步，缺主语。",
      "misconception": "语感顺不等于无语病，要逐项查。",
      "kpId": "jc-bingju"
    },
    {
      "id": "jc-d-chengyu",
      "title": "成语误用三坑",
      "formula": "望文生义/对象误用/褒贬误用",
      "definition": "成语误用多因望文生义、用错对象或褒贬颠倒。",
      "why": "成语有固定含义与适用范围。",
      "example": "汗牛充栋只能形容藏书多。",
      "misconception": "字面意思不等于成语含义。",
      "kpId": "jc-chengyu"
    },
    {
      "id": "jc-d-xiuci",
      "title": "比喻与拟人",
      "formula": "比喻重相似，拟人重人格化",
      "definition": "比喻有本体喻体相似点，拟人把物当人写。",
      "why": "两者都使语言生动，但机制不同。",
      "example": "月亮像小船是比喻，花儿微笑是拟人。",
      "misconception": "有像字不一定是比喻，要看是否构成比喻关系。",
      "kpId": "jc-xiuci"
    },
    {
      "id": "jc-d-shuoming",
      "title": "说明方法辨析",
      "formula": "举例/列数/比较/分类/打比方/下定义",
      "definition": "用不同方法把事物特征说清楚。",
      "why": "方法服务于说明目的，各有特征标志。",
      "example": "约二百次为列数字，像水球为打比方。",
      "misconception": "打比方与比喻修辞目的不同。",
      "kpId": "jc-shuoming"
    },
    {
      "id": "jc-d-yilun",
      "title": "论点与论据",
      "formula": "论点是观点，论据是证据",
      "definition": "论点回答证明什么，论据提供事实或道理证据。",
      "why": "无证据的观点站不住，证据须与论点对应。",
      "example": "读书贵在坚持是论点，囊萤映雪是论据。",
      "misconception": "事例本身不是论点。",
      "kpId": "jc-yilun"
    },
    {
      "id": "jc-d-shenti",
      "title": "审题立意",
      "formula": "抓题眼—明限制—定中心",
      "definition": "审题先抓题眼与限制条件，再确定中心立意。",
      "why": "偏题则全盘皆输，立意决定选材。",
      "example": "难忘的瞬间题眼在瞬间。",
      "misconception": "立意新颖不能以偏题为代价。",
      "kpId": "jc-zuowen-shenti"
    },
    {
      "id": "jc-d-xijie",
      "title": "细节描写",
      "formula": "细微处见精神",
      "definition": "通过细微动作神态表现人物性格与情感。",
      "why": "抽象感受不如具体细节可感可信。",
      "example": "攥紧车票、指节发白写紧张。",
      "misconception": "细节不是流水账，要为中心服务。",
      "kpId": "jc-zuowen-yuyan"
    }
  ]
};
