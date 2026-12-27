// 初中英语题库
// 内容均为自研；教材仅做人教版目录对齐，不复制教材原文/课后题。
// choice 题 answer 为正确选项原文，answerIndex 为其下标；fill/solve 题 options 为空数组。
export const JUNIOR_ENGLISH = {
  "subject": "英语",
  "stage": "初中",
  "knowledgePoints": [
    {
      "id": "je-vocab-basic",
      "name": "词汇·日常名词与动词",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "Unit 1-3 日常生活",
      "prerequisites": [],
      "summary": "掌握学校、家庭、日常活动等核心名词与动词的词义与搭配。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-vocab-adj",
      "name": "词汇·形容词与副词辨析",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "Unit 5-6 描述事物",
      "prerequisites": [
        "je-vocab-basic"
      ],
      "summary": "辨析近义形容词、副词及 -ing/-ed 形容词的用法。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "je-word-form",
      "name": "词形变化·派生与构词",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "Unit 2 课外活动",
      "prerequisites": [
        "je-vocab-adj"
      ],
      "summary": "掌握名词、动词、形容词、副词之间的常见派生变化。",
      "formula": "-tion/-ness/-ly/-ful/-less",
      "examFreq": "中"
    },
    {
      "id": "je-pronoun",
      "name": "代词",
      "grade": "七年级",
      "semester": "上学期",
      "unit": "Unit 3 家庭成员",
      "prerequisites": [
        "je-vocab-basic"
      ],
      "summary": "人称代词、物主代词、反身代词、不定代词的用法。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-article-prep",
      "name": "冠词与介词",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "Unit 1 能力与活动",
      "prerequisites": [
        "je-pronoun"
      ],
      "summary": "a/an/the/零冠词及 in/on/at 等介词的用法。",
      "formula": "a/an 表泛指，the 表特指",
      "examFreq": "高"
    },
    {
      "id": "je-noun-number",
      "name": "名词单复数与量词",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "Unit 10 食物",
      "prerequisites": [
        "je-vocab-basic"
      ],
      "summary": "可数名词复数规则、不可数名词及量词搭配。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "je-present-simple",
      "name": "一般现在时",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "Unit 2 日常作息",
      "prerequisites": [
        "je-vocab-basic"
      ],
      "summary": "一般现在时的构成、第三人称单数与频率副词。",
      "formula": "主语+动词原形；三单加 -s/-es",
      "examFreq": "高"
    },
    {
      "id": "je-past-simple",
      "name": "一般过去时",
      "grade": "七年级",
      "semester": "下学期",
      "unit": "Unit 11 学校旅行",
      "prerequisites": [
        "je-present-simple"
      ],
      "summary": "一般过去时的构成、规则与不规则动词过去式、时间标志词。",
      "formula": "主语+动词过去式",
      "examFreq": "高"
    },
    {
      "id": "je-continuous",
      "name": "现在进行时与过去进行时",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "Unit 1 假期",
      "prerequisites": [
        "je-past-simple"
      ],
      "summary": "be doing 表正在进行，过去进行时表过去某时正在发生。",
      "formula": "am/is/are+doing；was/were+doing",
      "examFreq": "高"
    },
    {
      "id": "je-future",
      "name": "一般将来时",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "Unit 6 未来计划",
      "prerequisites": [
        "je-continuous"
      ],
      "summary": "will 与 be going to 表将来，there be 将来时。",
      "formula": "will+原形；be going to+原形",
      "examFreq": "高"
    },
    {
      "id": "je-present-perfect",
      "name": "现在完成时",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "Unit 8 文学与音乐",
      "prerequisites": [
        "je-past-simple"
      ],
      "summary": "have/has done 表过去动作对现在的影响或持续到现在。",
      "formula": "have/has+过去分词",
      "examFreq": "高"
    },
    {
      "id": "je-perfect-vs-past",
      "name": "现在完成时与一般过去时辨析",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "Unit 9 博物馆",
      "prerequisites": [
        "je-present-perfect"
      ],
      "summary": "区分具体过去时间与对现在影响，for/since 与 ago 的搭配。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-passive",
      "name": "被动语态",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "Unit 5 科技与生活",
      "prerequisites": [
        "je-present-perfect"
      ],
      "summary": "be+过去分词构成被动，各时态被动形式。",
      "formula": "be+done；will be done；have been done",
      "examFreq": "高"
    },
    {
      "id": "je-modal",
      "name": "情态动词",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "Unit 3 朋友比较",
      "prerequisites": [
        "je-present-simple"
      ],
      "summary": "can/could/may/must/should 的含义与用法，must 与 have to 区别。",
      "formula": "情态动词+动词原形",
      "examFreq": "高"
    },
    {
      "id": "je-comparison",
      "name": "比较级与最高级",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "Unit 3 朋友比较",
      "prerequisites": [
        "je-vocab-adj"
      ],
      "summary": "形容词副词比较级最高级构成，as...as 与比较结构。",
      "formula": "-er/-est；more/most",
      "examFreq": "高"
    },
    {
      "id": "je-nonfinite",
      "name": "非谓语动词 to do 与 doing",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "Unit 3 志愿服务",
      "prerequisites": [
        "je-modal"
      ],
      "summary": "to do 表目的将来，doing 作主语宾语，固定搭配。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-object-clause",
      "name": "宾语从句",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "Unit 2 节日",
      "prerequisites": [
        "je-nonfinite"
      ],
      "summary": "宾语从句的引导词、语序（陈述语序）与时态呼应。",
      "formula": "that/if/whether/wh- + 主语+谓语",
      "examFreq": "高"
    },
    {
      "id": "je-relative-clause",
      "name": "定语从句",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "Unit 9 音乐与电影",
      "prerequisites": [
        "je-object-clause"
      ],
      "summary": "关系代词 who/which/that 的选择与先行词判断。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-adverbial-clause",
      "name": "状语从句",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "Unit 5 暴风雨",
      "prerequisites": [
        "je-object-clause"
      ],
      "summary": "时间、条件、原因状语从句，if 条件句主将从现。",
      "formula": "主将从现",
      "examFreq": "高"
    },
    {
      "id": "je-agreement",
      "name": "主谓一致与 there be",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "Unit 6 发明",
      "prerequisites": [
        "je-present-simple"
      ],
      "summary": "主谓一致就近原则，there be 句型与数量对应。",
      "formula": "",
      "examFreq": "中"
    },
    {
      "id": "je-reading-detail",
      "name": "阅读理解·细节理解",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "Unit 4 城镇比较",
      "prerequisites": [
        "je-vocab-basic"
      ],
      "summary": "定位原文细节，辨析同义替换与细节干扰项。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-reading-main",
      "name": "阅读理解·主旨与推断",
      "grade": "九年级",
      "semester": "上学期",
      "unit": "Unit 7 规则",
      "prerequisites": [
        "je-reading-detail"
      ],
      "summary": "把握段落主旨，根据上下文推断词义与作者意图。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-cloze",
      "name": "完形填空",
      "grade": "九年级",
      "semester": "下学期",
      "unit": "Unit 11 情绪",
      "prerequisites": [
        "je-reading-main",
        "je-nonfinite"
      ],
      "summary": "结合上下文逻辑、固定搭配与词义完成完形填空。",
      "formula": "",
      "examFreq": "高"
    },
    {
      "id": "je-listening-text",
      "name": "听力文本题",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "Unit 2 志愿服务",
      "prerequisites": [
        "je-reading-detail"
      ],
      "summary": "根据听力文本（自研）抓时间、地点、人物、数字等关键信息。",
      "formula": "",
      "examFreq": "中"
    }
  ],
  "questions": [
    {
      "id": "je-vocab-basic-q1",
      "kpId": "je-vocab-basic",
      "type": "choice",
      "difficulty": 1,
      "stem": "—What do you usually do after school? —I ____ my homework first.（　）",
      "options": [
        "make",
        "do",
        "play",
        "take"
      ],
      "answer": "do",
      "answerIndex": 1,
      "explanation": "do homework 为固定搭配。",
      "rootCauseHint": "动词搭配凭中文直译。"
    },
    {
      "id": "je-vocab-basic-q2",
      "kpId": "je-vocab-basic",
      "type": "choice",
      "difficulty": 2,
      "stem": "She is good at ____. She draws very well.（　）",
      "options": [
        "music",
        "art",
        "math",
        "sport"
      ],
      "answer": "art",
      "answerIndex": 1,
      "explanation": "画画好说明擅长美术 art。",
      "rootCauseHint": "词义与语境对应不准。"
    },
    {
      "id": "je-vocab-basic-q3",
      "kpId": "je-vocab-basic",
      "type": "fill",
      "difficulty": 1,
      "stem": "写出 library 的中文意思：____。",
      "options": [],
      "answer": "图书馆",
      "answerIndex": -1,
      "explanation": "library 意为图书馆。",
      "rootCauseHint": "核心词汇记忆不牢。"
    },
    {
      "id": "je-vocab-basic-q4",
      "kpId": "je-vocab-basic",
      "type": "choice",
      "difficulty": 3,
      "stem": "—____ is your father? —He is a doctor.（　）",
      "options": [
        "What",
        "Who",
        "Where",
        "How"
      ],
      "answer": "What",
      "answerIndex": 0,
      "explanation": "询问职业用 What。",
      "rootCauseHint": "疑问词用法混淆。"
    },
    {
      "id": "je-vocab-basic-q5",
      "kpId": "je-vocab-basic",
      "type": "solve",
      "difficulty": 2,
      "stem": "用英语写出：我每天乘公交车上学。",
      "options": [],
      "answer": "I go to school by bus every day.",
      "answerIndex": -1,
      "explanation": "by bus 表交通方式，every day 用一般现在时。",
      "rootCauseHint": "交通方式介词误用。"
    },
    {
      "id": "je-vocab-adj-q1",
      "kpId": "je-vocab-adj",
      "type": "choice",
      "difficulty": 1,
      "stem": "The film is ____ and we are all ____ in it.（　）",
      "options": [
        "interesting; interested",
        "interested; interesting",
        "interesting; interesting",
        "interested; interested"
      ],
      "answer": "interesting; interested",
      "answerIndex": 0,
      "explanation": "物用 interesting，人感到有兴趣用 interested。",
      "rootCauseHint": "-ing 与 -ed 形容词混淆。"
    },
    {
      "id": "je-vocab-adj-q2",
      "kpId": "je-vocab-adj",
      "type": "choice",
      "difficulty": 2,
      "stem": "He runs very ____.（　）",
      "options": [
        "fast",
        "fastly",
        "quick",
        "slow"
      ],
      "answer": "fast",
      "answerIndex": 0,
      "explanation": "fast 既是形容词也是副词，修饰 runs。",
      "rootCauseHint": "副词形式误加 -ly。"
    },
    {
      "id": "je-vocab-adj-q3",
      "kpId": "je-vocab-adj",
      "type": "fill",
      "difficulty": 1,
      "stem": "写出 careful 的副词形式：____。",
      "options": [],
      "answer": "carefully",
      "answerIndex": -1,
      "explanation": "形容词加 -ly 变副词。",
      "rootCauseHint": "词形变化规则不清。"
    },
    {
      "id": "je-vocab-adj-q4",
      "kpId": "je-vocab-adj",
      "type": "choice",
      "difficulty": 3,
      "stem": "This problem is too ____ for me. I can't work it out.（　）",
      "options": [
        "easy",
        "difficult",
        "interesting",
        "important"
      ],
      "answer": "difficult",
      "answerIndex": 1,
      "explanation": "做不出说明题目难 difficult。",
      "rootCauseHint": "词义与语境逻辑脱节。"
    },
    {
      "id": "je-vocab-adj-q5",
      "kpId": "je-vocab-adj",
      "type": "solve",
      "difficulty": 2,
      "stem": "用 hard 的两种词性各造一句（写出两句）。",
      "options": [],
      "answer": "示例：The stone is hard. / He works hard.（形容词表坚硬，副词表努力）",
      "answerIndex": -1,
      "explanation": "hard 作形容词与副词义不同。",
      "rootCauseHint": "一词多性未分清。"
    },
    {
      "id": "je-word-form-q1",
      "kpId": "je-word-form",
      "type": "choice",
      "difficulty": 1,
      "stem": "His ____ (decide) surprised everyone. 括号词的正确形式是（　）",
      "options": [
        "decide",
        "decision",
        "decided",
        "deciding"
      ],
      "answer": "decision",
      "answerIndex": 1,
      "explanation": "His 后需名词 decision。",
      "rootCauseHint": "句法位置决定词性意识弱。"
    },
    {
      "id": "je-word-form-q2",
      "kpId": "je-word-form",
      "type": "choice",
      "difficulty": 2,
      "stem": "Be ____ (care) when you cross the street. 正确形式是（　）",
      "options": [
        "care",
        "careful",
        "carefully",
        "careless"
      ],
      "answer": "careful",
      "answerIndex": 1,
      "explanation": "Be 后用形容词 careful。",
      "rootCauseHint": "系动词后词性判断不清。"
    },
    {
      "id": "je-word-form-q3",
      "kpId": "je-word-form",
      "type": "fill",
      "difficulty": 1,
      "stem": "写出 happy 的名词形式：____。",
      "options": [],
      "answer": "happiness",
      "answerIndex": -1,
      "explanation": "happy 去 y 变 i 加 ness。",
      "rootCauseHint": "派生拼写规则不牢。"
    },
    {
      "id": "je-word-form-q4",
      "kpId": "je-word-form",
      "type": "choice",
      "difficulty": 3,
      "stem": "The little girl is ____ (help) and often helps others.（　）",
      "options": [
        "help",
        "helpful",
        "helpless",
        "helpfully"
      ],
      "answer": "helpful",
      "answerIndex": 1,
      "explanation": "乐于助人用 helpful。",
      "rootCauseHint": "后缀含义混淆。"
    },
    {
      "id": "je-word-form-q5",
      "kpId": "je-word-form",
      "type": "solve",
      "difficulty": 2,
      "stem": "写出 teach 的名词形式（指人）和过去式。",
      "options": [],
      "answer": "teacher；taught",
      "answerIndex": -1,
      "explanation": "teach 的指人名词 teacher，过去式 taught。",
      "rootCauseHint": "不规则变化记忆不牢。"
    },
    {
      "id": "je-pronoun-q1",
      "kpId": "je-pronoun",
      "type": "choice",
      "difficulty": 1,
      "stem": "This is ____ book. ____ is new.（　）",
      "options": [
        "my; It",
        "mine; It",
        "my; Its",
        "me; It"
      ],
      "answer": "my; It",
      "answerIndex": 0,
      "explanation": "名词前用形容词性物主代词 my，指物用 It。",
      "rootCauseHint": "物主代词形式混淆。"
    },
    {
      "id": "je-pronoun-q2",
      "kpId": "je-pronoun",
      "type": "choice",
      "difficulty": 2,
      "stem": "—Whose pen is this? —It's ____.（　）",
      "options": [
        "her",
        "hers",
        "she",
        "herself"
      ],
      "answer": "hers",
      "answerIndex": 1,
      "explanation": "名词后独立使用用名词性物主代词 hers。",
      "rootCauseHint": "形容词性与名词性物主代词未分。"
    },
    {
      "id": "je-pronoun-q3",
      "kpId": "je-pronoun",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：He hurt ____ (him) when playing football.",
      "options": [],
      "answer": "himself",
      "answerIndex": -1,
      "explanation": "主宾同指用反身代词 himself。",
      "rootCauseHint": "反身代词使用条件不清。"
    },
    {
      "id": "je-pronoun-q4",
      "kpId": "je-pronoun",
      "type": "choice",
      "difficulty": 3,
      "stem": "There is ____ in the room. It's empty.（　）",
      "options": [
        "something",
        "anything",
        "nothing",
        "everything"
      ],
      "answer": "nothing",
      "answerIndex": 2,
      "explanation": "房间空无一人/物用 nothing。",
      "rootCauseHint": "不定代词极性混淆。"
    },
    {
      "id": "je-pronoun-q5",
      "kpId": "je-pronoun",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：Me and Tom are good friends.（写出正确句子）",
      "options": [],
      "answer": "Tom and I are good friends.",
      "answerIndex": -1,
      "explanation": "作主语用 I，且礼貌顺序他人在前。",
      "rootCauseHint": "主格宾格混淆。"
    },
    {
      "id": "je-article-prep-q1",
      "kpId": "je-article-prep",
      "type": "choice",
      "difficulty": 1,
      "stem": "He is ____ honest boy.（　）",
      "options": [
        "a",
        "an",
        "the",
        "/"
      ],
      "answer": "an",
      "answerIndex": 1,
      "explanation": "honest 以元音音素开头，用 an。",
      "rootCauseHint": "只看字母不看发音。"
    },
    {
      "id": "je-article-prep-q2",
      "kpId": "je-article-prep",
      "type": "choice",
      "difficulty": 2,
      "stem": "We have classes ____ Monday morning.（　）",
      "options": [
        "in",
        "on",
        "at",
        "for"
      ],
      "answer": "on",
      "answerIndex": 1,
      "explanation": "具体某天上午用 on。",
      "rootCauseHint": "时间介词搭配混淆。"
    },
    {
      "id": "je-article-prep-q3",
      "kpId": "je-article-prep",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：The book is ____ the desk.（在桌子上）",
      "options": [],
      "answer": "on",
      "answerIndex": -1,
      "explanation": "表面接触用 on。",
      "rootCauseHint": "方位介词不清。"
    },
    {
      "id": "je-article-prep-q4",
      "kpId": "je-article-prep",
      "type": "choice",
      "difficulty": 3,
      "stem": "She goes to school ____ bus every day.（　）",
      "options": [
        "by",
        "on",
        "in",
        "with"
      ],
      "answer": "by",
      "answerIndex": 0,
      "explanation": "by+交通工具表方式。",
      "rootCauseHint": "交通方式表达误用。"
    },
    {
      "id": "je-article-prep-q5",
      "kpId": "je-article-prep",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：I play the basketball every day.（写出正确句子）",
      "options": [],
      "answer": "I play basketball every day.",
      "answerIndex": -1,
      "explanation": "球类运动前不用 the，乐器前用 the。",
      "rootCauseHint": "冠词特殊规则混淆。"
    },
    {
      "id": "je-noun-number-q1",
      "kpId": "je-noun-number",
      "type": "choice",
      "difficulty": 1,
      "stem": "There are two ____ in the box.（　）",
      "options": [
        "knife",
        "knives",
        "knifes",
        "knife's"
      ],
      "answer": "knives",
      "answerIndex": 1,
      "explanation": "knife 变 f 为 v 加 es。",
      "rootCauseHint": "复数拼写规则不牢。"
    },
    {
      "id": "je-noun-number-q2",
      "kpId": "je-noun-number",
      "type": "choice",
      "difficulty": 2,
      "stem": "I'd like some ____.（　）",
      "options": [
        "bread",
        "breads",
        "a bread",
        "two bread"
      ],
      "answer": "bread",
      "answerIndex": 0,
      "explanation": "bread 为不可数名词。",
      "rootCauseHint": "可数不可数未分清。"
    },
    {
      "id": "je-noun-number-q3",
      "kpId": "je-noun-number",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：a ____ of water（一杯水）",
      "options": [],
      "answer": "glass",
      "answerIndex": -1,
      "explanation": "a glass of water 为常用量词搭配。",
      "rootCauseHint": "量词搭配积累不足。"
    },
    {
      "id": "je-noun-number-q4",
      "kpId": "je-noun-number",
      "type": "choice",
      "difficulty": 3,
      "stem": "How ____ milk do you need?（　）",
      "options": [
        "many",
        "much",
        "few",
        "little"
      ],
      "answer": "much",
      "answerIndex": 1,
      "explanation": "milk 不可数，用 much 提问。",
      "rootCauseHint": "疑问词与名词可数性对应不清。"
    },
    {
      "id": "je-noun-number-q5",
      "kpId": "je-noun-number",
      "type": "solve",
      "difficulty": 2,
      "stem": "写出 child、foot、sheep 的复数形式。",
      "options": [],
      "answer": "children；feet；sheep",
      "answerIndex": -1,
      "explanation": "三者为不规则复数，sheep 单复数同形。",
      "rootCauseHint": "不规则复数记忆不牢。"
    },
    {
      "id": "je-present-simple-q1",
      "kpId": "je-present-simple",
      "type": "choice",
      "difficulty": 1,
      "stem": "She ____ to school by bike every day.（　）",
      "options": [
        "go",
        "goes",
        "going",
        "went"
      ],
      "answer": "goes",
      "answerIndex": 1,
      "explanation": "主语三单，动词加 es。",
      "rootCauseHint": "三单变化遗漏。"
    },
    {
      "id": "je-present-simple-q2",
      "kpId": "je-present-simple",
      "type": "choice",
      "difficulty": 2,
      "stem": "—____ he like English? —Yes, he does.（　）",
      "options": [
        "Do",
        "Does",
        "Is",
        "Are"
      ],
      "answer": "Does",
      "answerIndex": 1,
      "explanation": "三单疑问句用 Does。",
      "rootCauseHint": "助动词与主语一致性不清。"
    },
    {
      "id": "je-present-simple-q3",
      "kpId": "je-present-simple",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：My father ____ (work) in a hospital.",
      "options": [],
      "answer": "works",
      "answerIndex": -1,
      "explanation": "三单加 s。",
      "rootCauseHint": "三单规则未落实。"
    },
    {
      "id": "je-present-simple-q4",
      "kpId": "je-present-simple",
      "type": "choice",
      "difficulty": 3,
      "stem": "Water ____ at 100℃.（　）",
      "options": [
        "boil",
        "boils",
        "boiled",
        "boiling"
      ],
      "answer": "boils",
      "answerIndex": 1,
      "explanation": "客观真理用一般现在时，三单 boils。",
      "rootCauseHint": "真理句时态误用。"
    },
    {
      "id": "je-present-simple-q5",
      "kpId": "je-present-simple",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：He don't like apples.（写出正确句子）",
      "options": [],
      "answer": "He doesn't like apples.",
      "answerIndex": -1,
      "explanation": "三单否定用 doesn't，后接原形。",
      "rootCauseHint": "否定助动词形式错误。"
    },
    {
      "id": "je-past-simple-q1",
      "kpId": "je-past-simple",
      "type": "choice",
      "difficulty": 1,
      "stem": "We ____ to the zoo yesterday.（　）",
      "options": [
        "go",
        "goes",
        "went",
        "going"
      ],
      "answer": "went",
      "answerIndex": 2,
      "explanation": "yesterday 用过去式 went。",
      "rootCauseHint": "时间标志与时态对应不清。"
    },
    {
      "id": "je-past-simple-q2",
      "kpId": "je-past-simple",
      "type": "choice",
      "difficulty": 2,
      "stem": "—Did you ____ TV last night? —Yes, I did.（　）",
      "options": [
        "watch",
        "watched",
        "watches",
        "watching"
      ],
      "answer": "watch",
      "answerIndex": 0,
      "explanation": "Did 后用动词原形。",
      "rootCauseHint": "助动词后动词形式错误。"
    },
    {
      "id": "je-past-simple-q3",
      "kpId": "je-past-simple",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：She ____ (buy) a new dress last week.",
      "options": [],
      "answer": "bought",
      "answerIndex": -1,
      "explanation": "buy 过去式 bought。",
      "rootCauseHint": "不规则过去式不牢。"
    },
    {
      "id": "je-past-simple-q4",
      "kpId": "je-past-simple",
      "type": "choice",
      "difficulty": 3,
      "stem": "He ____ his homework an hour ago.（　）",
      "options": [
        "finish",
        "finishes",
        "finished",
        "finishing"
      ],
      "answer": "finished",
      "answerIndex": 2,
      "explanation": "ago 用过去时 finished。",
      "rootCauseHint": "时态标志识别弱。"
    },
    {
      "id": "je-past-simple-q5",
      "kpId": "je-past-simple",
      "type": "solve",
      "difficulty": 2,
      "stem": "写出 go、see、take 的过去式。",
      "options": [],
      "answer": "went；saw；took",
      "answerIndex": -1,
      "explanation": "三者均为不规则变化。",
      "rootCauseHint": "不规则动词表未熟记。"
    },
    {
      "id": "je-continuous-q1",
      "kpId": "je-continuous",
      "type": "choice",
      "difficulty": 1,
      "stem": "Look! The boys ____ football over there.（　）",
      "options": [
        "play",
        "plays",
        "are playing",
        "played"
      ],
      "answer": "are playing",
      "answerIndex": 2,
      "explanation": "Look 提示正在进行。",
      "rootCauseHint": "进行时标志识别弱。"
    },
    {
      "id": "je-continuous-q2",
      "kpId": "je-continuous",
      "type": "choice",
      "difficulty": 2,
      "stem": "I ____ TV at eight last night.（　）",
      "options": [
        "watch",
        "watched",
        "was watching",
        "am watching"
      ],
      "answer": "was watching",
      "answerIndex": 2,
      "explanation": "过去某时刻正在做用过去进行时。",
      "rootCauseHint": "过去进行时使用条件不清。"
    },
    {
      "id": "je-continuous-q3",
      "kpId": "je-continuous",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：She is ____ (run) in the park now.",
      "options": [],
      "answer": "running",
      "answerIndex": -1,
      "explanation": "run 双写 n 加 ing。",
      "rootCauseHint": "-ing 拼写规则不牢。"
    },
    {
      "id": "je-continuous-q4",
      "kpId": "je-continuous",
      "type": "choice",
      "difficulty": 3,
      "stem": "While mother ____ dinner, father came home.（　）",
      "options": [
        "cooks",
        "cooked",
        "was cooking",
        "cook"
      ],
      "answer": "was cooking",
      "answerIndex": 2,
      "explanation": "while 引导持续动作，用过去进行时。",
      "rootCauseHint": "while 与 when 用法混淆。"
    },
    {
      "id": "je-continuous-q5",
      "kpId": "je-continuous",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：He is play basketball now.（写出正确句子）",
      "options": [],
      "answer": "He is playing basketball now.",
      "answerIndex": -1,
      "explanation": "进行时须 be+doing。",
      "rootCauseHint": "进行时构成遗漏 -ing。"
    },
    {
      "id": "je-future-q1",
      "kpId": "je-future",
      "type": "choice",
      "difficulty": 1,
      "stem": "There ____ a sports meeting next week.（　）",
      "options": [
        "will have",
        "will be",
        "has",
        "have"
      ],
      "answer": "will be",
      "answerIndex": 1,
      "explanation": "there be 将来时用 will be。",
      "rootCauseHint": "there be 与 have 混淆。"
    },
    {
      "id": "je-future-q2",
      "kpId": "je-future",
      "type": "choice",
      "difficulty": 2,
      "stem": "—Look at the clouds! —It ____ rain.（　）",
      "options": [
        "will",
        "is going to",
        "rains",
        "rained"
      ],
      "answer": "is going to",
      "answerIndex": 1,
      "explanation": "有迹象的预测用 be going to。",
      "rootCauseHint": "will 与 be going to 区别不清。"
    },
    {
      "id": "je-future-q3",
      "kpId": "je-future",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：I ____ (visit) my grandparents tomorrow.",
      "options": [],
      "answer": "will visit",
      "answerIndex": -1,
      "explanation": "tomorrow 用将来时。",
      "rootCauseHint": "将来时构成不牢。"
    },
    {
      "id": "je-future-q4",
      "kpId": "je-future",
      "type": "choice",
      "difficulty": 3,
      "stem": "He ____ free tomorrow afternoon.（　）",
      "options": [
        "will be",
        "will is",
        "is will",
        "be will"
      ],
      "answer": "will be",
      "answerIndex": 0,
      "explanation": "will 后接动词原形 be。",
      "rootCauseHint": "will 后动词形式错误。"
    },
    {
      "id": "je-future-q5",
      "kpId": "je-future",
      "type": "solve",
      "difficulty": 2,
      "stem": "用英语写出：我们下周将去野餐。",
      "options": [],
      "answer": "We will go for a picnic next week.",
      "answerIndex": -1,
      "explanation": "next week 用将来时。",
      "rootCauseHint": "时间状语与时态对应不清。"
    },
    {
      "id": "je-present-perfect-q1",
      "kpId": "je-present-perfect",
      "type": "choice",
      "difficulty": 1,
      "stem": "I ____ this film twice.（　）",
      "options": [
        "see",
        "saw",
        "have seen",
        "am seeing"
      ],
      "answer": "have seen",
      "answerIndex": 2,
      "explanation": "经历用现在完成时。",
      "rootCauseHint": "完成时与过去时区别不清。"
    },
    {
      "id": "je-present-perfect-q2",
      "kpId": "je-present-perfect",
      "type": "choice",
      "difficulty": 2,
      "stem": "She ____ in Beijing since 2020.（　）",
      "options": [
        "lives",
        "lived",
        "has lived",
        "live"
      ],
      "answer": "has lived",
      "answerIndex": 2,
      "explanation": "since+过去时间点用现在完成时。",
      "rootCauseHint": "since 用法不清。"
    },
    {
      "id": "je-present-perfect-q3",
      "kpId": "je-present-perfect",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：He has ____ (finish) his homework already.",
      "options": [],
      "answer": "finished",
      "answerIndex": -1,
      "explanation": "has 后用过去分词。",
      "rootCauseHint": "过去分词形式不牢。"
    },
    {
      "id": "je-present-perfect-q4",
      "kpId": "je-present-perfect",
      "type": "choice",
      "difficulty": 3,
      "stem": "—Have you ever ____ to Shanghai? —Yes, twice.（　）",
      "options": [
        "go",
        "went",
        "been",
        "gone"
      ],
      "answer": "been",
      "answerIndex": 2,
      "explanation": "去过并回来用 have been to。",
      "rootCauseHint": "been to 与 gone to 混淆。"
    },
    {
      "id": "je-present-perfect-q5",
      "kpId": "je-present-perfect",
      "type": "solve",
      "difficulty": 2,
      "stem": "写出 go、see、write 的过去分词。",
      "options": [],
      "answer": "gone；seen；written",
      "answerIndex": -1,
      "explanation": "三者为不规则过去分词。",
      "rootCauseHint": "动词三态记忆不牢。"
    },
    {
      "id": "je-perfect-vs-past-q1",
      "kpId": "je-perfect-vs-past",
      "type": "choice",
      "difficulty": 1,
      "stem": "I ____ him yesterday.（　）",
      "options": [
        "have met",
        "met",
        "meet",
        "am meeting"
      ],
      "answer": "met",
      "answerIndex": 1,
      "explanation": "yesterday 为具体过去时间，用一般过去时。",
      "rootCauseHint": "完成时误加具体过去时间。"
    },
    {
      "id": "je-perfect-vs-past-q2",
      "kpId": "je-perfect-vs-past",
      "type": "choice",
      "difficulty": 2,
      "stem": "He ____ here for ten years.（　）",
      "options": [
        "lives",
        "lived",
        "has lived",
        "live"
      ],
      "answer": "has lived",
      "answerIndex": 2,
      "explanation": "for+时间段且持续至今用完成时。",
      "rootCauseHint": "for 用法不清。"
    },
    {
      "id": "je-perfect-vs-past-q3",
      "kpId": "je-perfect-vs-past",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：She has been a teacher ____ 2015.（填 since/for）",
      "options": [],
      "answer": "since",
      "answerIndex": -1,
      "explanation": "2015 为时间点，用 since。",
      "rootCauseHint": "since 与 for 混淆。"
    },
    {
      "id": "je-perfect-vs-past-q4",
      "kpId": "je-perfect-vs-past",
      "type": "choice",
      "difficulty": 3,
      "stem": "The train ____ ten minutes ago.（　）",
      "options": [
        "has left",
        "left",
        "leaves",
        "leave"
      ],
      "answer": "left",
      "answerIndex": 1,
      "explanation": "ago 用一般过去时。",
      "rootCauseHint": "ago 与完成时误搭。"
    },
    {
      "id": "je-perfect-vs-past-q5",
      "kpId": "je-perfect-vs-past",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：I have seen him yesterday.（写出正确句子）",
      "options": [],
      "answer": "I saw him yesterday.",
      "answerIndex": -1,
      "explanation": "yesterday 须用一般过去时。",
      "rootCauseHint": "时态与时间状语矛盾。"
    },
    {
      "id": "je-passive-q1",
      "kpId": "je-passive",
      "type": "choice",
      "difficulty": 1,
      "stem": "English ____ in many countries.（　）",
      "options": [
        "speaks",
        "is spoken",
        "spoke",
        "speaking"
      ],
      "answer": "is spoken",
      "answerIndex": 1,
      "explanation": "英语被说，用一般现在时被动。",
      "rootCauseHint": "主被动判断不清。"
    },
    {
      "id": "je-passive-q2",
      "kpId": "je-passive",
      "type": "choice",
      "difficulty": 2,
      "stem": "The bridge ____ last year.（　）",
      "options": [
        "built",
        "was built",
        "builds",
        "is building"
      ],
      "answer": "was built",
      "answerIndex": 1,
      "explanation": "桥被建且过去时间，用 was built。",
      "rootCauseHint": "被动时态对应不清。"
    },
    {
      "id": "je-passive-q3",
      "kpId": "je-passive",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：The work will ____ (finish) tomorrow.",
      "options": [],
      "answer": "be finished",
      "answerIndex": -1,
      "explanation": "将来时被动 will be done。",
      "rootCauseHint": "被动构成遗漏 be。"
    },
    {
      "id": "je-passive-q4",
      "kpId": "je-passive",
      "type": "choice",
      "difficulty": 3,
      "stem": "Trees ____ every spring.（　）",
      "options": [
        "plant",
        "are planted",
        "planted",
        "planting"
      ],
      "answer": "are planted",
      "answerIndex": 1,
      "explanation": "树被种，用 are planted。",
      "rootCauseHint": "主谓一致与被动混淆。"
    },
    {
      "id": "je-passive-q5",
      "kpId": "je-passive",
      "type": "solve",
      "difficulty": 2,
      "stem": "改为主动语态：The window was broken by Tom.",
      "options": [],
      "answer": "Tom broke the window.",
      "answerIndex": -1,
      "explanation": "by 后为动作执行者，时态保持过去时。",
      "rootCauseHint": "语态转换时态丢失。"
    },
    {
      "id": "je-modal-q1",
      "kpId": "je-modal",
      "type": "choice",
      "difficulty": 1,
      "stem": "—Must I finish it today? —No, you ____.（　）",
      "options": [
        "mustn't",
        "needn't",
        "can't",
        "may not"
      ],
      "answer": "needn't",
      "answerIndex": 1,
      "explanation": "Must 提问否定回答用 needn't。",
      "rootCauseHint": "must 否定回答规则不清。"
    },
    {
      "id": "je-modal-q2",
      "kpId": "je-modal",
      "type": "choice",
      "difficulty": 2,
      "stem": "You ____ smoke here. It's a hospital.（　）",
      "options": [
        "needn't",
        "mustn't",
        "may",
        "should"
      ],
      "answer": "mustn't",
      "answerIndex": 1,
      "explanation": "医院禁止吸烟用 mustn't。",
      "rootCauseHint": "情态动词含义混淆。"
    },
    {
      "id": "je-modal-q3",
      "kpId": "je-modal",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：____ you help me, please?（表请求）",
      "options": [],
      "answer": "Could",
      "answerIndex": -1,
      "explanation": "请求帮助用 Can/Could。",
      "rootCauseHint": "请求句式不牢。"
    },
    {
      "id": "je-modal-q4",
      "kpId": "je-modal",
      "type": "choice",
      "difficulty": 3,
      "stem": "He ____ swim when he was five.（　）",
      "options": [
        "can",
        "could",
        "may",
        "must"
      ],
      "answer": "could",
      "answerIndex": 1,
      "explanation": "过去能力用 could。",
      "rootCauseHint": "情态动词时态对应不清。"
    },
    {
      "id": "je-modal-q5",
      "kpId": "je-modal",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：He must to go now.（写出正确句子）",
      "options": [],
      "answer": "He must go now.",
      "answerIndex": -1,
      "explanation": "情态动词后直接接原形，不加 to。",
      "rootCauseHint": "情态动词后误加 to。"
    },
    {
      "id": "je-comparison-q1",
      "kpId": "je-comparison",
      "type": "choice",
      "difficulty": 1,
      "stem": "Tom is ____ than Jack.（　）",
      "options": [
        "tall",
        "taller",
        "tallest",
        "more tall"
      ],
      "answer": "taller",
      "answerIndex": 1,
      "explanation": "than 前用比较级 taller。",
      "rootCauseHint": "比较级构成错误。"
    },
    {
      "id": "je-comparison-q2",
      "kpId": "je-comparison",
      "type": "choice",
      "difficulty": 2,
      "stem": "This is the ____ book in the library.（　）",
      "options": [
        "interesting",
        "more interesting",
        "most interesting",
        "interestinger"
      ],
      "answer": "most interesting",
      "answerIndex": 2,
      "explanation": "the 与范围 in the library 提示最高级。",
      "rootCauseHint": "最高级使用条件不清。"
    },
    {
      "id": "je-comparison-q3",
      "kpId": "je-comparison",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：She runs as ____ (fast) as her brother.",
      "options": [],
      "answer": "fast",
      "answerIndex": -1,
      "explanation": "as...as 中间用原级。",
      "rootCauseHint": "同级比较结构不清。"
    },
    {
      "id": "je-comparison-q4",
      "kpId": "je-comparison",
      "type": "choice",
      "difficulty": 3,
      "stem": "The ____ you study, the better grades you will get.（　）",
      "options": [
        "hard",
        "harder",
        "hardest",
        "hardly"
      ],
      "answer": "harder",
      "answerIndex": 1,
      "explanation": "the+比较级，the+比较级结构。",
      "rootCauseHint": "固定比较结构不牢。"
    },
    {
      "id": "je-comparison-q5",
      "kpId": "je-comparison",
      "type": "solve",
      "difficulty": 2,
      "stem": "写出 good、bad、many 的比较级和最高级。",
      "options": [],
      "answer": "good: better, best；bad: worse, worst；many: more, most",
      "answerIndex": -1,
      "explanation": "三者为不规则变化。",
      "rootCauseHint": "不规则比较级记忆不牢。"
    },
    {
      "id": "je-nonfinite-q1",
      "kpId": "je-nonfinite",
      "type": "choice",
      "difficulty": 1,
      "stem": "I want ____ a teacher in the future.（　）",
      "options": [
        "be",
        "to be",
        "being",
        "am"
      ],
      "answer": "to be",
      "answerIndex": 1,
      "explanation": "want to do 为固定搭配。",
      "rootCauseHint": "动词搭配记忆不牢。"
    },
    {
      "id": "je-nonfinite-q2",
      "kpId": "je-nonfinite",
      "type": "choice",
      "difficulty": 2,
      "stem": "____ English well is important.（　）",
      "options": [
        "Learn",
        "Learning",
        "Learns",
        "Learned"
      ],
      "answer": "Learning",
      "answerIndex": 1,
      "explanation": "动名词作主语。",
      "rootCauseHint": "非谓语作主语形式不清。"
    },
    {
      "id": "je-nonfinite-q3",
      "kpId": "je-nonfinite",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：He enjoys ____ (read) story books.",
      "options": [],
      "answer": "reading",
      "answerIndex": -1,
      "explanation": "enjoy doing 为固定搭配。",
      "rootCauseHint": "enjoy 后形式错误。"
    },
    {
      "id": "je-nonfinite-q4",
      "kpId": "je-nonfinite",
      "type": "choice",
      "difficulty": 3,
      "stem": "She stopped ____ to the teacher when he came in.（　）",
      "options": [
        "talk",
        "to talk",
        "talking",
        "talks"
      ],
      "answer": "talking",
      "answerIndex": 2,
      "explanation": "stop doing 表停止正在做的事。",
      "rootCauseHint": "stop to do 与 stop doing 混淆。"
    },
    {
      "id": "je-nonfinite-q5",
      "kpId": "je-nonfinite",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：I am looking forward to see you.（写出正确句子）",
      "options": [],
      "answer": "I am looking forward to seeing you.",
      "answerIndex": -1,
      "explanation": "look forward to 中 to 为介词，后接 doing。",
      "rootCauseHint": "to 的词性判断错误。"
    },
    {
      "id": "je-object-clause-q1",
      "kpId": "je-object-clause",
      "type": "choice",
      "difficulty": 1,
      "stem": "I don't know ____ he will come tomorrow.（　）",
      "options": [
        "that",
        "if",
        "what",
        "which"
      ],
      "answer": "if",
      "answerIndex": 1,
      "explanation": "不确定是否来用 if 引导。",
      "rootCauseHint": "引导词选择不清。"
    },
    {
      "id": "je-object-clause-q2",
      "kpId": "je-object-clause",
      "type": "choice",
      "difficulty": 2,
      "stem": "Can you tell me where ____?（　）",
      "options": [
        "is the station",
        "the station is",
        "the station was",
        "was the station"
      ],
      "answer": "the station is",
      "answerIndex": 1,
      "explanation": "宾语从句用陈述语序。",
      "rootCauseHint": "从句语序误用疑问语序。"
    },
    {
      "id": "je-object-clause-q3",
      "kpId": "je-object-clause",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：He said that he ____ (be) busy yesterday.",
      "options": [],
      "answer": "was",
      "answerIndex": -1,
      "explanation": "主句过去时，从句时态呼应后移。",
      "rootCauseHint": "时态呼应规则不清。"
    },
    {
      "id": "je-object-clause-q4",
      "kpId": "je-object-clause",
      "type": "choice",
      "difficulty": 3,
      "stem": "I wonder ____ she likes music.（　）",
      "options": [
        "that",
        "whether",
        "what",
        "who"
      ],
      "answer": "whether",
      "answerIndex": 1,
      "explanation": "wonder 后表是否用 whether/if。",
      "rootCauseHint": "whether 用法不清。"
    },
    {
      "id": "je-object-clause-q5",
      "kpId": "je-object-clause",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：Do you know where does he live?（写出正确句子）",
      "options": [],
      "answer": "Do you know where he lives?",
      "answerIndex": -1,
      "explanation": "宾语从句用陈述语序，不用助动词提前。",
      "rootCauseHint": "从句语序错误。"
    },
    {
      "id": "je-relative-clause-q1",
      "kpId": "je-relative-clause",
      "type": "choice",
      "difficulty": 1,
      "stem": "The man ____ is talking to my father is my uncle.（　）",
      "options": [
        "which",
        "who",
        "whom",
        "whose"
      ],
      "answer": "who",
      "answerIndex": 1,
      "explanation": "先行词指人且作主语用 who。",
      "rootCauseHint": "关系代词选择不清。"
    },
    {
      "id": "je-relative-clause-q2",
      "kpId": "je-relative-clause",
      "type": "choice",
      "difficulty": 2,
      "stem": "This is the book ____ I bought yesterday.（　）",
      "options": [
        "who",
        "which",
        "whom",
        "whose"
      ],
      "answer": "which",
      "answerIndex": 1,
      "explanation": "先行词指物用 which/that。",
      "rootCauseHint": "先行词性质判断不清。"
    },
    {
      "id": "je-relative-clause-q3",
      "kpId": "je-relative-clause",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：The girl ____ (who/which) sings well is my sister.",
      "options": [],
      "answer": "who",
      "answerIndex": -1,
      "explanation": "先行词 girl 指人，用 who。",
      "rootCauseHint": "关系代词与先行词对应弱。"
    },
    {
      "id": "je-relative-clause-q4",
      "kpId": "je-relative-clause",
      "type": "choice",
      "difficulty": 3,
      "stem": "I like the house ____ windows face south.（　）",
      "options": [
        "who",
        "which",
        "whose",
        "that"
      ],
      "answer": "whose",
      "answerIndex": 2,
      "explanation": "表所属关系用 whose。",
      "rootCauseHint": "whose 用法不清。"
    },
    {
      "id": "je-relative-clause-q5",
      "kpId": "je-relative-clause",
      "type": "solve",
      "difficulty": 2,
      "stem": "用定语从句合并：This is the pen. I lost it yesterday.",
      "options": [],
      "answer": "This is the pen (which/that) I lost yesterday.",
      "answerIndex": -1,
      "explanation": "先行词 pen 指物，关系代词作宾语可省略。",
      "rootCauseHint": "合并句子时成分重复。"
    },
    {
      "id": "je-adverbial-clause-q1",
      "kpId": "je-adverbial-clause",
      "type": "choice",
      "difficulty": 1,
      "stem": "If it ____ tomorrow, we will stay at home.（　）",
      "options": [
        "rains",
        "will rain",
        "rained",
        "rain"
      ],
      "answer": "rains",
      "answerIndex": 0,
      "explanation": "if 条件句主将从现。",
      "rootCauseHint": "主将从现规则不清。"
    },
    {
      "id": "je-adverbial-clause-q2",
      "kpId": "je-adverbial-clause",
      "type": "choice",
      "difficulty": 2,
      "stem": "I will call you as soon as I ____ there.（　）",
      "options": [
        "arrive",
        "will arrive",
        "arrived",
        "arrives"
      ],
      "answer": "arrive",
      "answerIndex": 0,
      "explanation": "as soon as 引导时间从句，主将从现。",
      "rootCauseHint": "时间从句时态错误。"
    },
    {
      "id": "je-adverbial-clause-q3",
      "kpId": "je-adverbial-clause",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：____ he was ill, he didn't go to school.（表原因）",
      "options": [],
      "answer": "Because",
      "answerIndex": -1,
      "explanation": "表原因用 Because。",
      "rootCauseHint": "连词含义混淆。"
    },
    {
      "id": "je-adverbial-clause-q4",
      "kpId": "je-adverbial-clause",
      "type": "choice",
      "difficulty": 3,
      "stem": "He was reading ____ his mother was cooking.（　）",
      "options": [
        "when",
        "while",
        "because",
        "if"
      ],
      "answer": "while",
      "answerIndex": 1,
      "explanation": "两个持续动作同时进行用 while。",
      "rootCauseHint": "while 与 when 区别不清。"
    },
    {
      "id": "je-adverbial-clause-q5",
      "kpId": "je-adverbial-clause",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：If you will study hard, you will pass.（写出正确句子）",
      "options": [],
      "answer": "If you study hard, you will pass.",
      "answerIndex": -1,
      "explanation": "if 从句用一般现在时表将来。",
      "rootCauseHint": "主将从现未落实。"
    },
    {
      "id": "je-agreement-q1",
      "kpId": "je-agreement",
      "type": "choice",
      "difficulty": 1,
      "stem": "There ____ a book and two pens on the desk.（　）",
      "options": [
        "is",
        "are",
        "has",
        "have"
      ],
      "answer": "is",
      "answerIndex": 0,
      "explanation": "there be 就近原则，靠近 a book 用 is。",
      "rootCauseHint": "就近原则不清。"
    },
    {
      "id": "je-agreement-q2",
      "kpId": "je-agreement",
      "type": "choice",
      "difficulty": 2,
      "stem": "Neither he nor I ____ wrong.（　）",
      "options": [
        "is",
        "are",
        "am",
        "be"
      ],
      "answer": "am",
      "answerIndex": 2,
      "explanation": "neither...nor 就近原则，靠近 I 用 am。",
      "rootCauseHint": "就近原则应用错误。"
    },
    {
      "id": "je-agreement-q3",
      "kpId": "je-agreement",
      "type": "fill",
      "difficulty": 1,
      "stem": "填空：Each of the students ____ (have) a dictionary.",
      "options": [],
      "answer": "has",
      "answerIndex": -1,
      "explanation": "each 作主语谓语用单数。",
      "rootCauseHint": "each 主谓一致不清。"
    },
    {
      "id": "je-agreement-q4",
      "kpId": "je-agreement",
      "type": "choice",
      "difficulty": 3,
      "stem": "The number of students in our school ____ 2000.（　）",
      "options": [
        "is",
        "are",
        "have",
        "has"
      ],
      "answer": "is",
      "answerIndex": 0,
      "explanation": "the number of 作主语谓语单数。",
      "rootCauseHint": "the number of 与 a number of 混淆。"
    },
    {
      "id": "je-agreement-q5",
      "kpId": "je-agreement",
      "type": "solve",
      "difficulty": 2,
      "stem": "改错：There have many people in the park.（写出正确句子）",
      "options": [],
      "answer": "There are many people in the park.",
      "answerIndex": -1,
      "explanation": "there be 表存在，不用 have。",
      "rootCauseHint": "there be 与 have 混淆。"
    },
    {
      "id": "je-reading-detail-q1",
      "kpId": "je-reading-detail",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：Tom gets up at six every day. He runs for twenty minutes, then has breakfast. He goes to school by bus and arrives at seven thirty. What time does Tom arrive at school?（　）",
      "options": [
        "At six",
        "At seven",
        "At seven thirty",
        "At eight"
      ],
      "answer": "At seven thirty",
      "answerIndex": 2,
      "explanation": "原文 arrives at seven thirty。",
      "rootCauseHint": "细节定位不准。"
    },
    {
      "id": "je-reading-detail-q2",
      "kpId": "je-reading-detail",
      "type": "choice",
      "difficulty": 2,
      "stem": "阅读短文：Tom gets up at six every day. He runs for twenty minutes, then has breakfast. He goes to school by bus and arrives at seven thirty. Tom 早餐前做什么（　）",
      "options": [
        "Runs for twenty minutes",
        "Reads books",
        "Plays football",
        "Watches TV"
      ],
      "answer": "Runs for twenty minutes",
      "answerIndex": 0,
      "explanation": "原文 runs for twenty minutes, then has breakfast。",
      "rootCauseHint": "顺序细节未抓准。"
    },
    {
      "id": "je-reading-detail-q3",
      "kpId": "je-reading-detail",
      "type": "fill",
      "difficulty": 1,
      "stem": "阅读短文：Tom gets up at six every day. He runs for twenty minutes, then has breakfast. He goes to school by bus and arrives at seven thirty. 填空：Tom goes to school by ____.",
      "options": [],
      "answer": "bus",
      "answerIndex": -1,
      "explanation": "原文 by bus。",
      "rootCauseHint": "细节提取不准。"
    },
    {
      "id": "je-reading-detail-q4",
      "kpId": "je-reading-detail",
      "type": "choice",
      "difficulty": 3,
      "stem": "阅读自研短文：The library opens at 8 a.m. and closes at 9 p.m. on weekdays. On Sundays it opens at 10 a.m. When does the library open on Sundays?（　）",
      "options": [
        "At 8 a.m.",
        "At 9 p.m.",
        "At 10 a.m.",
        "At 10 p.m."
      ],
      "answer": "At 10 a.m.",
      "answerIndex": 2,
      "explanation": "周日十点开馆。",
      "rootCauseHint": "条件细节未区分。"
    },
    {
      "id": "je-reading-detail-q5",
      "kpId": "je-reading-detail",
      "type": "solve",
      "difficulty": 2,
      "stem": "阅读短文：The library opens at 8 a.m. and closes at 9 p.m. on weekdays. On Sundays it opens at 10 a.m. 回答：How long is the library open on weekdays?（用英语）",
      "options": [],
      "answer": "13 hours.（from 8 a.m. to 9 p.m.）",
      "answerIndex": -1,
      "explanation": "21-8=13 小时。",
      "rootCauseHint": "时间计算与细节结合弱。"
    },
    {
      "id": "je-reading-main-q1",
      "kpId": "je-reading-main",
      "type": "choice",
      "difficulty": 1,
      "stem": "阅读自研短文：Reading every day helps us learn new words. It also opens our eyes to the world and makes us think deeply. So make reading a daily habit. The main idea is（　）",
      "options": [
        "Reading is difficult",
        "Reading every day is good for us",
        "New words are important",
        "The world is big"
      ],
      "answer": "Reading every day is good for us",
      "answerIndex": 1,
      "explanation": "全文围绕每日阅读的好处展开。",
      "rootCauseHint": "主旨与细节混淆。"
    },
    {
      "id": "je-reading-main-q2",
      "kpId": "je-reading-main",
      "type": "choice",
      "difficulty": 2,
      "stem": "阅读短文：Reading every day helps us learn new words. It also opens our eyes to the world and makes us think deeply. So make reading a daily habit. 句中 habit 的意思最接近（　）",
      "options": [
        "习惯",
        "爱好",
        "任务",
        "游戏"
      ],
      "answer": "习惯",
      "answerIndex": 0,
      "explanation": "daily habit 即日常习惯。",
      "rootCauseHint": "词义推断未结合语境。"
    },
    {
      "id": "je-reading-main-q3",
      "kpId": "je-reading-main",
      "type": "fill",
      "difficulty": 1,
      "stem": "阅读短文：Reading every day helps us learn new words. It also opens our eyes to the world and makes us think deeply. So make reading a daily habit. 填空：Reading helps us learn new ____.",
      "options": [],
      "answer": "words",
      "answerIndex": -1,
      "explanation": "原文 learn new words。",
      "rootCauseHint": "细节与主旨结合弱。"
    },
    {
      "id": "je-reading-main-q4",
      "kpId": "je-reading-main",
      "type": "choice",
      "difficulty": 3,
      "stem": "阅读自研短文：Jack used to be shy. Now he often speaks in front of the class and helps new students. We can infer Jack（　）",
      "options": [
        "is still shy",
        "has become more outgoing",
        "dislikes school",
        "is a teacher"
      ],
      "answer": "has become more outgoing",
      "answerIndex": 1,
      "explanation": "由害羞到主动发言助人，推断变外向。",
      "rootCauseHint": "推断过度或不足。"
    },
    {
      "id": "je-reading-main-q5",
      "kpId": "je-reading-main",
      "type": "solve",
      "difficulty": 2,
      "stem": "阅读短文：Reading every day helps us learn new words. It also opens our eyes to the world and makes us think deeply. So make reading a daily habit. 用英语给这篇短文拟一个标题。",
      "options": [],
      "answer": "示例：Jack's Change（或 From Shy to Outgoing）",
      "answerIndex": -1,
      "explanation": "标题须概括主要变化。",
      "rootCauseHint": "标题偏离主旨。"
    },
    {
      "id": "je-cloze-q1",
      "kpId": "je-cloze",
      "type": "choice",
      "difficulty": 1,
      "stem": "完形：Last Sunday, we went to the park. The weather was fine, ____ we had a picnic there.（　）",
      "options": [
        "but",
        "so",
        "or",
        "because"
      ],
      "answer": "so",
      "answerIndex": 1,
      "explanation": "天气好所以野餐，因果用 so。",
      "rootCauseHint": "上下文逻辑关系判断弱。"
    },
    {
      "id": "je-cloze-q2",
      "kpId": "je-cloze",
      "type": "choice",
      "difficulty": 2,
      "stem": "完形：He was very tired, ____ he kept working.（　）",
      "options": [
        "and",
        "so",
        "but",
        "or"
      ],
      "answer": "but",
      "answerIndex": 2,
      "explanation": "累却坚持，转折用 but。",
      "rootCauseHint": "转折关系识别不清。"
    },
    {
      "id": "je-cloze-q3",
      "kpId": "je-cloze",
      "type": "fill",
      "difficulty": 1,
      "stem": "完形填空：She is good ____ English.（填介词）",
      "options": [],
      "answer": "at",
      "answerIndex": -1,
      "explanation": "be good at 为固定搭配。",
      "rootCauseHint": "固定搭配不牢。"
    },
    {
      "id": "je-cloze-q4",
      "kpId": "je-cloze",
      "type": "choice",
      "difficulty": 3,
      "stem": "完形：The box is too heavy for me to ____.（　）",
      "options": [
        "carry",
        "take",
        "bring",
        "fetch"
      ],
      "answer": "carry",
      "answerIndex": 0,
      "explanation": "搬重箱子用 carry。",
      "rootCauseHint": "近义动词辨析不清。"
    },
    {
      "id": "je-cloze-q5",
      "kpId": "je-cloze",
      "type": "solve",
      "difficulty": 2,
      "stem": "完形填空并说明理由：I got up late, ____ I missed the bus.（填连词）",
      "options": [],
      "answer": "so。起床晚导致错过公交，前后为因果关系。",
      "answerIndex": -1,
      "explanation": "先判断逻辑关系再选连词。",
      "rootCauseHint": "只看词义不看逻辑。"
    },
    {
      "id": "je-listening-text-q1",
      "kpId": "je-listening-text",
      "type": "choice",
      "difficulty": 1,
      "stem": "听力文本：W: Excuse me, when does the train to Beijing leave? M: At half past nine. 问：火车几点出发（　）",
      "options": [
        "9:00",
        "9:30",
        "10:30",
        "8:30"
      ],
      "answer": "9:30",
      "answerIndex": 1,
      "explanation": "half past nine 为九点半。",
      "rootCauseHint": "时间表达听辨不清。"
    },
    {
      "id": "je-listening-text-q2",
      "kpId": "je-listening-text",
      "type": "choice",
      "difficulty": 2,
      "stem": "听力文本：M: How much is the shirt? W: It was 80 yuan, but now it's half price. 问：衬衫现价多少（　）",
      "options": [
        "80 yuan",
        "40 yuan",
        "18 yuan",
        "60 yuan"
      ],
      "answer": "40 yuan",
      "answerIndex": 1,
      "explanation": "八十元半价为四十元。",
      "rootCauseHint": "数字计算与听辨结合弱。"
    },
    {
      "id": "je-listening-text-q3",
      "kpId": "je-listening-text",
      "type": "fill",
      "difficulty": 1,
      "stem": "听力文本：W: Where are you going? M: To the ____ to borrow some books.",
      "options": [],
      "answer": "library",
      "answerIndex": -1,
      "explanation": "借书去图书馆。",
      "rootCauseHint": "地点信息抓取不准。"
    },
    {
      "id": "je-listening-text-q4",
      "kpId": "je-listening-text",
      "type": "choice",
      "difficulty": 3,
      "stem": "听力文本：M: It's raining heavily. W: Let's stay at home and watch a film. 问：他们决定做什么（　）",
      "options": [
        "Go out",
        "Stay at home",
        "Go shopping",
        "Play football"
      ],
      "answer": "Stay at home",
      "answerIndex": 1,
      "explanation": "下大雨决定待在家看电影。",
      "rootCauseHint": "意图信息抓取不准。"
    },
    {
      "id": "je-listening-text-q5",
      "kpId": "je-listening-text",
      "type": "solve",
      "difficulty": 2,
      "stem": "听力文本：W: I called you at seven, but you were out. M: I was playing basketball then. 问：男士七点在做什么（用英语回答）",
      "options": [],
      "answer": "He was playing basketball.",
      "answerIndex": -1,
      "explanation": "过去进行时表当时正在打篮球。",
      "rootCauseHint": "时态信息未抓准。"
    }
  ],
  "probes": [
    {
      "id": "je-vocab-basic-p1",
      "kpId": "je-vocab-basic",
      "stem": "apple 的复数是（　）",
      "options": [
        "apples",
        "applees",
        "appls",
        "apple"
      ],
      "answer": "apples",
      "answerIndex": 0,
      "diagnoses": "答错说明名词复数规则不清。"
    },
    {
      "id": "je-vocab-basic-p2",
      "kpId": "je-vocab-basic",
      "stem": "“老师”的英语是（　）",
      "options": [
        "student",
        "teacher",
        "doctor",
        "farmer"
      ],
      "answer": "teacher",
      "answerIndex": 1,
      "diagnoses": "答错说明基础词汇未过关。"
    },
    {
      "id": "je-vocab-adj-p1",
      "kpId": "je-vocab-adj",
      "stem": "“高兴的”英语是（　）",
      "options": [
        "happy",
        "happily",
        "happiness",
        "happier"
      ],
      "answer": "happy",
      "answerIndex": 0,
      "diagnoses": "答错说明词性对应不清。"
    },
    {
      "id": "je-vocab-adj-p2",
      "kpId": "je-vocab-adj",
      "stem": "She sings ____.（　）",
      "options": [
        "beautiful",
        "beautifully",
        "beauty",
        "beauties"
      ],
      "answer": "beautifully",
      "answerIndex": 1,
      "diagnoses": "答错说明动词后用副词修饰。"
    },
    {
      "id": "je-word-form-p1",
      "kpId": "je-word-form",
      "stem": "quick 的副词是（　）",
      "options": [
        "quickly",
        "quickness",
        "quickful",
        "quickless"
      ],
      "answer": "quickly",
      "answerIndex": 0,
      "diagnoses": "答错说明副词派生不清。"
    },
    {
      "id": "je-word-form-p2",
      "kpId": "je-word-form",
      "stem": "use 的形容词（有用的）是（　）",
      "options": [
        "useless",
        "useful",
        "used",
        "using"
      ],
      "answer": "useful",
      "answerIndex": 1,
      "diagnoses": "答错说明 -ful 与 -less 混淆。"
    },
    {
      "id": "je-pronoun-p1",
      "kpId": "je-pronoun",
      "stem": "____ name is Lucy.（　）",
      "options": [
        "Her",
        "Hers",
        "She",
        "Herself"
      ],
      "answer": "Her",
      "answerIndex": 0,
      "diagnoses": "答错说明名词前用形容词性物主代词。"
    },
    {
      "id": "je-pronoun-p2",
      "kpId": "je-pronoun",
      "stem": "I can do it by ____.（　）",
      "options": [
        "me",
        "my",
        "myself",
        "mine"
      ],
      "answer": "myself",
      "answerIndex": 2,
      "diagnoses": "答错说明 by oneself 结构不清。"
    },
    {
      "id": "je-article-prep-p1",
      "kpId": "je-article-prep",
      "stem": "____ sun rises in the east.（　）",
      "options": [
        "A",
        "An",
        "The",
        "/"
      ],
      "answer": "The",
      "answerIndex": 2,
      "diagnoses": "答错说明独一无二事物用 the。"
    },
    {
      "id": "je-article-prep-p2",
      "kpId": "je-article-prep",
      "stem": "He arrived ____ 8 o'clock.（　）",
      "options": [
        "in",
        "on",
        "at",
        "to"
      ],
      "answer": "at",
      "answerIndex": 2,
      "diagnoses": "答错说明时刻前用 at。"
    },
    {
      "id": "je-noun-number-p1",
      "kpId": "je-noun-number",
      "stem": "tomato 的复数是（　）",
      "options": [
        "tomatos",
        "tomatoes",
        "tomato",
        "tomato's"
      ],
      "answer": "tomatoes",
      "answerIndex": 1,
      "diagnoses": "答错说明 -o 结尾复数规则不清。"
    },
    {
      "id": "je-noun-number-p2",
      "kpId": "je-noun-number",
      "stem": "information 是（　）",
      "options": [
        "可数名词",
        "不可数名词",
        "动词",
        "形容词"
      ],
      "answer": "不可数名词",
      "answerIndex": 1,
      "diagnoses": "答错说明不可数名词判断弱。"
    },
    {
      "id": "je-present-simple-p1",
      "kpId": "je-present-simple",
      "stem": "They ____ football on Sundays.（　）",
      "options": [
        "plays",
        "play",
        "playing",
        "played"
      ],
      "answer": "play",
      "answerIndex": 1,
      "diagnoses": "答错说明复数主语用原形。"
    },
    {
      "id": "je-present-simple-p2",
      "kpId": "je-present-simple",
      "stem": "always 表示频率为（　）",
      "options": [
        "从不",
        "总是",
        "有时",
        "很少"
      ],
      "answer": "总是",
      "answerIndex": 1,
      "diagnoses": "答错说明频率副词词义不清。"
    },
    {
      "id": "je-past-simple-p1",
      "kpId": "je-past-simple",
      "stem": "study 的过去式是（　）",
      "options": [
        "studyed",
        "studied",
        "studies",
        "studying"
      ],
      "answer": "studied",
      "answerIndex": 1,
      "diagnoses": "答错说明辅音+y 变 i 加 ed。"
    },
    {
      "id": "je-past-simple-p2",
      "kpId": "je-past-simple",
      "stem": "last night 提示时态为（　）",
      "options": [
        "一般现在时",
        "一般过去时",
        "将来时",
        "进行时"
      ],
      "answer": "一般过去时",
      "answerIndex": 1,
      "diagnoses": "答错说明时间标志不清。"
    },
    {
      "id": "je-continuous-p1",
      "kpId": "je-continuous",
      "stem": "Listen! Someone ____.（　）",
      "options": [
        "sing",
        "sings",
        "is singing",
        "sang"
      ],
      "answer": "is singing",
      "answerIndex": 2,
      "diagnoses": "答错说明 Listen 提示进行时。"
    },
    {
      "id": "je-continuous-p2",
      "kpId": "je-continuous",
      "stem": "swim 的 -ing 形式是（　）",
      "options": [
        "swiming",
        "swimming",
        "swims",
        "swam"
      ],
      "answer": "swimming",
      "answerIndex": 1,
      "diagnoses": "答错说明双写规则不清。"
    },
    {
      "id": "je-future-p1",
      "kpId": "je-future",
      "stem": "tomorrow 提示时态为（　）",
      "options": [
        "过去时",
        "将来时",
        "现在时",
        "进行时"
      ],
      "answer": "将来时",
      "answerIndex": 1,
      "diagnoses": "答错说明时间标志不清。"
    },
    {
      "id": "je-future-p2",
      "kpId": "je-future",
      "stem": "will 后接动词的（　）",
      "options": [
        "过去式",
        "原形",
        "-ing 形式",
        "三单形式"
      ],
      "answer": "原形",
      "answerIndex": 1,
      "diagnoses": "答错说明情态动词后用原形。"
    },
    {
      "id": "je-present-perfect-p1",
      "kpId": "je-present-perfect",
      "stem": "already 常用于（　）",
      "options": [
        "一般过去时",
        "现在完成时",
        "将来时",
        "进行时"
      ],
      "answer": "现在完成时",
      "answerIndex": 1,
      "diagnoses": "答错说明完成时标志词不清。"
    },
    {
      "id": "je-present-perfect-p2",
      "kpId": "je-present-perfect",
      "stem": "has 后接动词的（　）",
      "options": [
        "原形",
        "过去式",
        "过去分词",
        "-ing 形式"
      ],
      "answer": "过去分词",
      "answerIndex": 2,
      "diagnoses": "答错说明完成时构成不清。"
    },
    {
      "id": "je-perfect-vs-past-p1",
      "kpId": "je-perfect-vs-past",
      "stem": "for 后接（　）",
      "options": [
        "时间点",
        "时间段",
        "时刻",
        "日期"
      ],
      "answer": "时间段",
      "answerIndex": 1,
      "diagnoses": "答错说明 for 与 since 未分。"
    },
    {
      "id": "je-perfect-vs-past-p2",
      "kpId": "je-perfect-vs-past",
      "stem": "since 后接（　）",
      "options": [
        "时间段",
        "过去时间点",
        "将来时间",
        "现在"
      ],
      "answer": "过去时间点",
      "answerIndex": 1,
      "diagnoses": "答错说明 since 用法不清。"
    },
    {
      "id": "je-passive-p1",
      "kpId": "je-passive",
      "stem": "被动语态的基本构成是（　）",
      "options": [
        "be+doing",
        "be+done",
        "have+doing",
        "will+do"
      ],
      "answer": "be+done",
      "answerIndex": 1,
      "diagnoses": "答错说明被动构成不清。"
    },
    {
      "id": "je-passive-p2",
      "kpId": "je-passive",
      "stem": "The room ____ every day.（　）",
      "options": [
        "cleans",
        "is cleaned",
        "cleaned",
        "cleaning"
      ],
      "answer": "is cleaned",
      "answerIndex": 1,
      "diagnoses": "答错说明主被动判断弱。"
    },
    {
      "id": "je-modal-p1",
      "kpId": "je-modal",
      "stem": "should 表示（　）",
      "options": [
        "必须",
        "应该",
        "可以",
        "可能"
      ],
      "answer": "应该",
      "answerIndex": 1,
      "diagnoses": "答错说明情态词义不清。"
    },
    {
      "id": "je-modal-p2",
      "kpId": "je-modal",
      "stem": "may 表示（　）",
      "options": [
        "许可或可能",
        "必须",
        "应该",
        "能力"
      ],
      "answer": "许可或可能",
      "answerIndex": 0,
      "diagnoses": "答错说明 may 含义不清。"
    },
    {
      "id": "je-comparison-p1",
      "kpId": "je-comparison",
      "stem": "big 的比较级是（　）",
      "options": [
        "biger",
        "bigger",
        "biggest",
        "more big"
      ],
      "answer": "bigger",
      "answerIndex": 1,
      "diagnoses": "答错说明双写规则不清。"
    },
    {
      "id": "je-comparison-p2",
      "kpId": "je-comparison",
      "stem": "than 前通常用（　）",
      "options": [
        "原级",
        "比较级",
        "最高级",
        "副词"
      ],
      "answer": "比较级",
      "answerIndex": 1,
      "diagnoses": "答错说明比较结构不清。"
    },
    {
      "id": "je-nonfinite-p1",
      "kpId": "je-nonfinite",
      "stem": "decide 后接（　）",
      "options": [
        "doing",
        "to do",
        "do",
        "does"
      ],
      "answer": "to do",
      "answerIndex": 1,
      "diagnoses": "答错说明 decide to do 搭配不清。"
    },
    {
      "id": "je-nonfinite-p2",
      "kpId": "je-nonfinite",
      "stem": "finish 后接（　）",
      "options": [
        "to do",
        "doing",
        "do",
        "done"
      ],
      "answer": "doing",
      "answerIndex": 1,
      "diagnoses": "答错说明 finish doing 搭配不清。"
    },
    {
      "id": "je-object-clause-p1",
      "kpId": "je-object-clause",
      "stem": "宾语从句的语序是（　）",
      "options": [
        "疑问语序",
        "陈述语序",
        "倒装语序",
        "任意语序"
      ],
      "answer": "陈述语序",
      "answerIndex": 1,
      "diagnoses": "答错说明从句语序规则不清。"
    },
    {
      "id": "je-object-clause-p2",
      "kpId": "je-object-clause",
      "stem": "that 引导宾语从句时可否省略（　）",
      "options": [
        "可省略",
        "不可省略",
        "必须省略",
        "看心情"
      ],
      "answer": "可省略",
      "answerIndex": 0,
      "diagnoses": "答错说明 that 省略规则不清。"
    },
    {
      "id": "je-relative-clause-p1",
      "kpId": "je-relative-clause",
      "stem": "先行词指人作主语用（　）",
      "options": [
        "which",
        "who",
        "whose",
        "whom"
      ],
      "answer": "who",
      "answerIndex": 1,
      "diagnoses": "答错说明 who 用法不清。"
    },
    {
      "id": "je-relative-clause-p2",
      "kpId": "je-relative-clause",
      "stem": "先行词指物用（　）",
      "options": [
        "who",
        "which",
        "whom",
        "whose"
      ],
      "answer": "which",
      "answerIndex": 1,
      "diagnoses": "答错说明 which 用法不清。"
    },
    {
      "id": "je-adverbial-clause-p1",
      "kpId": "je-adverbial-clause",
      "stem": "because 表（　）",
      "options": [
        "时间",
        "原因",
        "条件",
        "结果"
      ],
      "answer": "原因",
      "answerIndex": 1,
      "diagnoses": "答错说明连词含义不清。"
    },
    {
      "id": "je-adverbial-clause-p2",
      "kpId": "je-adverbial-clause",
      "stem": "if 条件句从句时态为（　）",
      "options": [
        "将来时",
        "一般现在时",
        "过去时",
        "进行时"
      ],
      "answer": "一般现在时",
      "answerIndex": 1,
      "diagnoses": "答错说明主将从现不清。"
    },
    {
      "id": "je-agreement-p1",
      "kpId": "je-agreement",
      "stem": "There ____ some milk in the glass.（　）",
      "options": [
        "is",
        "are",
        "have",
        "has"
      ],
      "answer": "is",
      "answerIndex": 0,
      "diagnoses": "答错说明不可数名词谓语单数。"
    },
    {
      "id": "je-agreement-p2",
      "kpId": "je-agreement",
      "stem": "A number of students ____ here.（　）",
      "options": [
        "is",
        "are",
        "has",
        "have"
      ],
      "answer": "are",
      "answerIndex": 1,
      "diagnoses": "答错说明 a number of 谓语复数。"
    },
    {
      "id": "je-reading-detail-p1",
      "kpId": "je-reading-detail",
      "stem": "细节题的答题方法是（　）",
      "options": [
        "凭印象",
        "回原文定位",
        "猜最长选项",
        "看标题"
      ],
      "answer": "回原文定位",
      "answerIndex": 1,
      "diagnoses": "答错说明细节题方法未建立。"
    },
    {
      "id": "je-reading-detail-p2",
      "kpId": "je-reading-detail",
      "stem": "同义替换指（　）",
      "options": [
        "原文原词",
        "意思相同说法不同",
        "完全无关",
        "反义词"
      ],
      "answer": "意思相同说法不同",
      "answerIndex": 1,
      "diagnoses": "答错说明同义替换概念不清。"
    },
    {
      "id": "je-reading-main-p1",
      "kpId": "je-reading-main",
      "stem": "主旨题应关注（　）",
      "options": [
        "首尾句与高频词",
        "生词个数",
        "标点",
        "段落长度"
      ],
      "answer": "首尾句与高频词",
      "answerIndex": 0,
      "diagnoses": "答错说明主旨定位方法不清。"
    },
    {
      "id": "je-reading-main-p2",
      "kpId": "je-reading-main",
      "stem": "推断题的依据是（　）",
      "options": [
        "想象",
        "原文线索",
        "常识乱猜",
        "选项长度"
      ],
      "answer": "原文线索",
      "answerIndex": 1,
      "diagnoses": "答错说明推断依据意识弱。"
    },
    {
      "id": "je-cloze-p1",
      "kpId": "je-cloze",
      "stem": "完形填空首先应（　）",
      "options": [
        "通读全文把握大意",
        "逐空猜",
        "看选项长度",
        "查词典"
      ],
      "answer": "通读全文把握大意",
      "answerIndex": 0,
      "diagnoses": "答错说明完形方法未建立。"
    },
    {
      "id": "je-cloze-p2",
      "kpId": "je-cloze",
      "stem": "but 表示（　）",
      "options": [
        "因果",
        "转折",
        "并列",
        "选择"
      ],
      "answer": "转折",
      "answerIndex": 1,
      "diagnoses": "答错说明连词逻辑不清。"
    },
    {
      "id": "je-listening-text-p1",
      "kpId": "je-listening-text",
      "stem": "听力抓数字题应注意（　）",
      "options": [
        "只听第一个数字",
        "听清单位与变化",
        "忽略数字",
        "猜最大数"
      ],
      "answer": "听清单位与变化",
      "answerIndex": 1,
      "diagnoses": "答错说明数字听辨方法不清。"
    },
    {
      "id": "je-listening-text-p2",
      "kpId": "je-listening-text",
      "stem": "half past seven 是（　）",
      "options": [
        "7:15",
        "7:30",
        "7:45",
        "8:30"
      ],
      "answer": "7:30",
      "answerIndex": 1,
      "diagnoses": "答错说明时间表达不清。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "je-d-tense",
      "title": "时态：时间轴定位",
      "formula": "过去—现在—将来",
      "definition": "动词形式随时间与状态变化，先定位时间再选形式。",
      "why": "英语靠动词变形表时间，标志词是定位线索。",
      "example": "yesterday 用过去式，tomorrow 用 will。",
      "misconception": "不能只看中文意思选时态。",
      "kpId": "je-past-simple"
    },
    {
      "id": "je-d-perfect",
      "title": "现在完成时",
      "formula": "have/has+done",
      "definition": "过去动作对现在有影响或持续到现在。",
      "why": "它连接过去与现在，不同于单纯过去。",
      "example": "has lived since 2020 持续至今。",
      "misconception": "不能与 yesterday 等具体过去时间连用。",
      "kpId": "je-present-perfect"
    },
    {
      "id": "je-d-passive",
      "title": "被动语态",
      "formula": "be+done",
      "definition": "主语是动作承受者时用被动。",
      "why": "强调承受者或不知执行者时用被动。",
      "example": "English is spoken in many countries.",
      "misconception": "不及物动词无被动。",
      "kpId": "je-passive"
    },
    {
      "id": "je-d-object",
      "title": "宾语从句语序",
      "formula": "引导词+主语+谓语",
      "definition": "宾语从句一律用陈述语序。",
      "why": "从句是句子成分，不是独立问句。",
      "example": "where he lives 而非 where does he live。",
      "misconception": "不能保留疑问语序。",
      "kpId": "je-object-clause"
    },
    {
      "id": "je-d-relative",
      "title": "定语从句",
      "formula": "先行词+关系代词+从句",
      "definition": "关系代词指代先行词并在从句中作成分。",
      "why": "先判断先行词指人还是指物。",
      "example": "the man who..., the book which...",
      "misconception": "关系代词不能与代词重复使用。",
      "kpId": "je-relative-clause"
    },
    {
      "id": "je-d-if",
      "title": "条件句主将从现",
      "formula": "If+现在时，主句 will",
      "definition": "条件状语从句用现在时表将来。",
      "why": "将来意义由主句承担，从句用现在时。",
      "example": "If it rains, we will stay home.",
      "misconception": "if 从句不能用 will。",
      "kpId": "je-adverbial-clause"
    },
    {
      "id": "je-d-modal",
      "title": "情态动词",
      "formula": "情态动词+原形",
      "definition": "表能力、许可、必须、应该等，后接原形。",
      "why": "情态动词无三单变化。",
      "example": "must go 而非 must to go。",
      "misconception": "must 提问否定回答用 needn't。",
      "kpId": "je-modal"
    },
    {
      "id": "je-d-compare",
      "title": "比较级",
      "formula": "than 前用比较级",
      "definition": "两者比较用比较级，三者以上用最高级。",
      "why": "比较范围决定形式。",
      "example": "taller than, the tallest in class。",
      "misconception": "不能 more 与 -er 重复使用。",
      "kpId": "je-comparison"
    },
    {
      "id": "je-d-nonfinite",
      "title": "to do 与 doing",
      "formula": "want to do / enjoy doing",
      "definition": "不同动词后接不同非谓语形式，靠搭配记忆。",
      "why": "to do 偏将来目的，doing 偏已发生或抽象。",
      "example": "stop to talk 与 stop talking 义不同。",
      "misconception": "look forward to 中 to 是介词。",
      "kpId": "je-nonfinite"
    },
    {
      "id": "je-d-article",
      "title": "冠词",
      "formula": "a/an 泛指，the 特指",
      "definition": "冠词表名词的指称范围。",
      "why": "听者能确定所指用 the，不能用 a/an。",
      "example": "an honest boy 看发音不看字母。",
      "misconception": "球类前不用 the，乐器前用 the。",
      "kpId": "je-article-prep"
    },
    {
      "id": "je-d-agreement",
      "title": "主谓一致就近原则",
      "formula": "there be / neither...nor 就近",
      "definition": "谓语与最靠近的主语保持一致。",
      "why": "并列主语中就近决定单复数。",
      "example": "There is a book and two pens.",
      "misconception": "the number of 谓语单数，a number of 复数。",
      "kpId": "je-agreement"
    },
    {
      "id": "je-d-reading",
      "title": "阅读主旨与细节",
      "formula": "细节定位，主旨看首尾",
      "definition": "细节题回原文定位，主旨题抓首尾与高频词。",
      "why": "不同题型用不同定位方法。",
      "example": "main idea 看全文中心，detail 看具体句。",
      "misconception": "推断不能脱离原文线索。",
      "kpId": "je-reading-main"
    }
  ]
};
