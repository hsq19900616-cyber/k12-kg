// 高中英语题库：人教版目录对齐（只对齐单元目录），讲解与题目均为自研。
// 结构 {subject, stage, knowledgePoints, questions, probes, deepdiveNodes}
export const SENIOR_ENGLISH = {
 "subject": "英语",
 "stage": "高中",
 "knowledgePoints": [
  {
   "id": "se01",
   "name": "词汇·构词法",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·构词法（目录对齐）",
   "prerequisites": [],
   "summary": "前缀改义（un-/re-/dis-），后缀改词性（-ful/-less/-er/-tion），派生词先拆再猜。",
   "formula": "前缀定方向，后缀定词性：care→careful/careless",
   "examFreq": 4
  },
  {
   "id": "se02",
   "name": "时态·一般现在/过去/将来",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·时态（目录对齐）",
   "prerequisites": [],
   "summary": "一般现在表习惯真理，主语三单动词加 s；一般过去表过去发生；将来 will/be going to。",
   "formula": "习惯用现在，过去时间状语用过去时",
   "examFreq": 5
  },
  {
   "id": "se03",
   "name": "时态·进行时与完成时",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·时态（目录对齐）",
   "prerequisites": [
    "se02"
   ],
   "summary": "现在进行 be+doing 表正在；现在完成 have done 表过去动作对现在的影响或持续至今。",
   "formula": "正在：be doing；已完成/持续至今：have done",
   "examFreq": 5
  },
  {
   "id": "se04",
   "name": "情态动词",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·情态动词（目录对齐）",
   "prerequisites": [
    "se02"
   ],
   "summary": "can 表能力许可，must 表必须，should 表建议，may 表可能；情态动词后接动词原形。",
   "formula": "情态动词+动词原形；mustn't 禁止，needn't 不必",
   "examFreq": 4
  },
  {
   "id": "se05",
   "name": "阅读·主旨大意",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·阅读理解（目录对齐）",
   "prerequisites": [],
   "summary": "主旨题看首尾段与主题句，选项须覆盖全文而非局部细节。",
   "formula": "主旨=主题句+覆盖全文，排除以偏概全",
   "examFreq": 5
  },
  {
   "id": "se06",
   "name": "阅读·细节理解",
   "grade": "高一",
   "semester": "上学期",
   "unit": "必修第一册·阅读理解（目录对齐）",
   "prerequisites": [
    "se05"
   ],
   "summary": "细节题定位关键词回原文比对，警惕偷换数字、对象与程度。",
   "formula": "细节题：题干关键词→原文定位→逐项比对",
   "examFreq": 5
  },
  {
   "id": "se07",
   "name": "被动语态",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·被动语态（目录对齐）",
   "prerequisites": [
    "se03"
   ],
   "summary": "被动 be+过去分词，时态体现在 be 上；主语是动作承受者时用被动。",
   "formula": "被动=be+done，时态看 be",
   "examFreq": 5
  },
  {
   "id": "se08",
   "name": "定语从句·关系代词",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·定语从句（目录对齐）",
   "prerequisites": [],
   "summary": "先行词指人用 who/that，指物用 which/that，作宾语可省略，whose 表所属。",
   "formula": "人 who，物 which，人/物 that，所属 whose",
   "examFreq": 5
  },
  {
   "id": "se09",
   "name": "词汇·短语搭配",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·词汇（目录对齐）",
   "prerequisites": [
    "se01"
   ],
   "summary": "动词短语靠搭配记忆：look up 查、take part in 参加、be interested in 对…感兴趣。",
   "formula": "短语整体记：动词+介词/副词不可拆义",
   "examFreq": 4
  },
  {
   "id": "se10",
   "name": "阅读·推理判断",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·阅读理解（目录对齐）",
   "prerequisites": [
    "se06"
   ],
   "summary": "推理题答案不在原文原句，而在字里行间；推断须有依据，不过度推断。",
   "formula": "推理=原文信息+合理推断，不添油加醋",
   "examFreq": 5
  },
  {
   "id": "se11",
   "name": "完形填空·上下文逻辑",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·完形填空（目录对齐）",
   "prerequisites": [
    "se09"
   ],
   "summary": "完形先通读抓主线，再靠上下文逻辑、固定搭配与情感色彩逐空定位。",
   "formula": "完形三靠：上下文、搭配、情感色彩",
   "examFreq": 5
  },
  {
   "id": "se12",
   "name": "写作·应用文",
   "grade": "高一",
   "semester": "下学期",
   "unit": "必修第二册·写作（目录对齐）",
   "prerequisites": [],
   "summary": "应用文格式先行：邮件称呼正文落款，通知时间地点内容；语言得体、要点齐全。",
   "formula": "应用文：格式+要点+得体语气",
   "examFreq": 4
  },
  {
   "id": "se13",
   "name": "非谓语动词·不定式与动名词",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·非谓语动词（目录对齐）",
   "prerequisites": [],
   "summary": "enjoy/finish 后接 doing，want/decide 后接 to do；作主语 doing 与 to do 皆可，介词后 doing。",
   "formula": "enjoy doing；want to do；介词+doing",
   "examFreq": 5
  },
  {
   "id": "se14",
   "name": "非谓语动词·分词",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·非谓语动词（目录对齐）",
   "prerequisites": [
    "se13"
   ],
   "summary": "现在分词表主动进行，过去分词表被动完成；作状语时逻辑主语须与句子主语一致。",
   "formula": "doing 主动，done 被动；状语主语一致",
   "examFreq": 5
  },
  {
   "id": "se15",
   "name": "名词性从句",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·名词性从句（目录对齐）",
   "prerequisites": [
    "se08"
   ],
   "summary": "主语/宾语/表语/同位语从句：that 无义，whether 表是否，what 作成分；从句用陈述语序。",
   "formula": "名词性从句用陈述语序；what 作成分，that 不作成分",
   "examFreq": 5
  },
  {
   "id": "se16",
   "name": "虚拟语气",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·虚拟语气（目录对齐）",
   "prerequisites": [
    "se04"
   ],
   "summary": "与现在事实相反：if+did，主句 would do；与过去相反：if+had done，would have done。",
   "formula": "现在虚拟 did/would do；过去虚拟 had done/would have done",
   "examFreq": 4
  },
  {
   "id": "se17",
   "name": "长难句分析",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·长难句（目录对齐）",
   "prerequisites": [
    "se08",
    "se15"
   ],
   "summary": "长难句先找主干（主谓宾），再剥从句与非谓语修饰，介词短语后置定语逐层拆。",
   "formula": "长难句：找谓语→定主干→剥修饰",
   "examFreq": 5
  },
  {
   "id": "se18",
   "name": "阅读·词义猜测与指代",
   "grade": "高二",
   "semester": "上学期",
   "unit": "选择性必修第一册·阅读理解（目录对齐）",
   "prerequisites": [
    "se10"
   ],
   "summary": "生词靠上下文定义、举例、对比、构词猜测；代词指代找前文最近的名词。",
   "formula": "猜词四靠：定义、举例、对比、构词",
   "examFreq": 4
  },
  {
   "id": "se19",
   "name": "状语从句",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修第二册·状语从句（目录对齐）",
   "prerequisites": [
    "se15"
   ],
   "summary": "时间 when/while，条件 if，让步 although，原因 because，结果 so…that；主将从现。",
   "formula": "主将从现；although 不与 but 连用",
   "examFreq": 5
  },
  {
   "id": "se20",
   "name": "倒装与强调句",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修第二册·倒装与强调（目录对齐）",
   "prerequisites": [
    "se19"
   ],
   "summary": "否定词句首部分倒装；only+状语句首倒装；强调句 It is…that…。",
   "formula": "Never/Hardly 句首倒装；It is…that… 强调",
   "examFreq": 4
  },
  {
   "id": "se21",
   "name": "主谓一致与代词",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修第二册·主谓一致（目录对齐）",
   "prerequisites": [
    "se02"
   ],
   "summary": "就近原则 either…or， 就远原则 with/as well as；不定代词 each/everyone 作主语谓语单数。",
   "formula": "either…or 就近；with 连接就远",
   "examFreq": 4
  },
  {
   "id": "se22",
   "name": "完形填空·词汇辨析",
   "grade": "高二",
   "semester": "下学期",
   "unit": "选择性必修第二册·完形填空（目录对齐）",
   "prerequisites": [
    "se11"
   ],
   "summary": "近义词辨析看搭配、情感色彩与语境：affect/effect，rise/raise 等。",
   "formula": "辨析三看：搭配、色彩、语境",
   "examFreq": 5
  },
  {
   "id": "se23",
   "name": "阅读·七选五篇章结构",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修第二册·阅读理解（目录对齐）",
   "prerequisites": [
    "se05",
    "se10"
   ],
   "summary": "七选五看逻辑衔接词、代词指代与段落主题句，选项与上下文语义连贯。",
   "formula": "七选五：衔接词+指代+主题一致",
   "examFreq": 4
  },
  {
   "id": "se24",
   "name": "写作·读后续写与议论文",
   "grade": "高三",
   "semester": "上学期",
   "unit": "选择性必修第二册·写作（目录对齐）",
   "prerequisites": [
    "se12"
   ],
   "summary": "读后续写紧扣原文人物与情感线索，情节合理、语言生动；议论文观点明确、论据支撑。",
   "formula": "续写：扣线索、合情理、显情感；议论：观点+论据+结论",
   "examFreq": 5
  }
 ],
 "questions": [
  {
   "id": "se01-q1",
   "kpId": "se01",
   "type": "choice",
   "difficulty": 1,
   "stem": "The word \"unhappy\" means（　）",
   "options": [
    "very happy",
    "happy again",
    "happiness",
    "not happy"
   ],
   "answer": "not happy",
   "answerIndex": 3,
   "explanation": "un- 是否定前缀。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se01-q2",
   "kpId": "se01",
   "type": "choice",
   "difficulty": 1,
   "stem": "He is a careful driver. He drives very ____.",
   "options": [
    "care",
    "caring",
    "carefully",
    "careless"
   ],
   "answer": "carefully",
   "answerIndex": 2,
   "explanation": "修饰动词用副词 carefully。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se01-q3",
   "kpId": "se01",
   "type": "choice",
   "difficulty": 2,
   "stem": "\"Rewrite\" means to write ____.",
   "options": [
    "before",
    "wrongly",
    "together",
    "again"
   ],
   "answer": "again",
   "answerIndex": 3,
   "explanation": "re- 表示再次。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se01-q4",
   "kpId": "se01",
   "type": "fill",
   "difficulty": 1,
   "stem": "success 的形容词形式是____。",
   "options": [],
   "answer": "successful",
   "answerIndex": null,
   "explanation": "success→successful。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se01-q5",
   "kpId": "se01",
   "type": "solve",
   "difficulty": 2,
   "stem": "用 care 的派生词填空并说明理由：Be ____! The road is icy.（小心）",
   "options": [],
   "answer": "careful。be 后接形容词作表语，careful 意为小心的。",
   "answerIndex": null,
   "explanation": "be+形容词，careful 小心。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se02-q1",
   "kpId": "se02",
   "type": "choice",
   "difficulty": 1,
   "stem": "She ____ to school by bus every day.",
   "options": [
    "gone",
    "go",
    "goes",
    "going"
   ],
   "answer": "goes",
   "answerIndex": 2,
   "explanation": "every day 习惯，主语三单 goes。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se02-q2",
   "kpId": "se02",
   "type": "choice",
   "difficulty": 1,
   "stem": "We ____ a film last night.",
   "options": [
    "will watch",
    "watch",
    "watches",
    "watched"
   ],
   "answer": "watched",
   "answerIndex": 3,
   "explanation": "last night 用过去时。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se02-q3",
   "kpId": "se02",
   "type": "choice",
   "difficulty": 2,
   "stem": "Look at the clouds. It ____ rain soon.",
   "options": [
    "is going to",
    "went",
    "go",
    "goes"
   ],
   "answer": "is going to",
   "answerIndex": 0,
   "explanation": "迹象表明将要发生用 be going to。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se02-q4",
   "kpId": "se02",
   "type": "fill",
   "difficulty": 1,
   "stem": "The earth ____ (move) around the sun.",
   "options": [],
   "answer": "moves",
   "answerIndex": null,
   "explanation": "客观真理用一般现在，三单加 s。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se02-q5",
   "kpId": "se02",
   "type": "solve",
   "difficulty": 2,
   "stem": "改错并说明：He go to work by bike yesterday.",
   "options": [],
   "answer": "He went to work by bike yesterday。yesterday 表过去，go 改为过去式 went。",
   "answerIndex": null,
   "explanation": "时间状语决定时态。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se03-q1",
   "kpId": "se03",
   "type": "choice",
   "difficulty": 1,
   "stem": "Listen! Someone ____ at the door.",
   "options": [
    "knocks",
    "knocked",
    "is knocking",
    "knock"
   ],
   "answer": "is knocking",
   "answerIndex": 2,
   "explanation": "Listen 提示正在进行。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se03-q2",
   "kpId": "se03",
   "type": "choice",
   "difficulty": 2,
   "stem": "I ____ here since 2020.",
   "options": [
    "live",
    "have lived",
    "lived",
    "am live"
   ],
   "answer": "have lived",
   "answerIndex": 1,
   "explanation": "since+时间点用现在完成时。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se03-q3",
   "kpId": "se03",
   "type": "choice",
   "difficulty": 2,
   "stem": "He has ____ his homework already.",
   "options": [
    "finish",
    "finishing",
    "finished",
    "finishes"
   ],
   "answer": "finished",
   "answerIndex": 2,
   "explanation": "have+过去分词。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se03-q4",
   "kpId": "se03",
   "type": "fill",
   "difficulty": 2,
   "stem": "They have known each other ____ ten years.（填 for/since）",
   "options": [],
   "answer": "for",
   "answerIndex": null,
   "explanation": "for+时间段，since+时间点。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se03-q5",
   "kpId": "se03",
   "type": "solve",
   "difficulty": 3,
   "stem": "改错并说明：He has died for three years.",
   "options": [],
   "answer": "He has been dead for three years。die 是瞬间动词，不能与持续时间 for 连用，改用状态 be dead。",
   "answerIndex": null,
   "explanation": "瞬间动词不接持续时间。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se04-q1",
   "kpId": "se04",
   "type": "choice",
   "difficulty": 1,
   "stem": "You ____ smoke here. It is a hospital.",
   "options": [
    "may",
    "mustn't",
    "needn't",
    "can"
   ],
   "answer": "mustn't",
   "answerIndex": 1,
   "explanation": "医院禁止吸烟用 mustn't。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se04-q2",
   "kpId": "se04",
   "type": "choice",
   "difficulty": 2,
   "stem": "—Must I finish it today? —No, you ____.",
   "options": [
    "needn't",
    "mustn't",
    "won't",
    "can't"
   ],
   "answer": "needn't",
   "answerIndex": 0,
   "explanation": "must 提问否定回答用 needn't（不必）。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se04-q3",
   "kpId": "se04",
   "type": "choice",
   "difficulty": 1,
   "stem": "She can ____ English very well.",
   "options": [
    "speaks",
    "to speak",
    "speaking",
    "speak"
   ],
   "answer": "speak",
   "answerIndex": 3,
   "explanation": "情态动词后接原形。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se04-q4",
   "kpId": "se04",
   "type": "fill",
   "difficulty": 1,
   "stem": "You look tired. You ____ have a rest.（表建议）",
   "options": [],
   "answer": "should",
   "answerIndex": null,
   "explanation": "should 表建议。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se04-q5",
   "kpId": "se04",
   "type": "solve",
   "difficulty": 2,
   "stem": "用 must 的恰当形式填空并说明：You ____ worry about me. I can take care of myself.（不必）",
   "options": [],
   "answer": "needn't / don't have to。不必用 needn't，mustn't 是禁止，语义不合。",
   "answerIndex": null,
   "explanation": "不必≠禁止。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se05-q1",
   "kpId": "se05",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「Reading before bed helps people fall asleep faster. A study shows that readers sleep 30 minutes earlier than non-readers. Books calm the mind.」本文主旨是（　）",
   "options": [
    "睡前阅读有助于睡眠",
    "研究的方法",
    "失眠的危害",
    "如何选择书籍"
   ],
   "answer": "睡前阅读有助于睡眠",
   "answerIndex": 0,
   "explanation": "全文围绕睡前阅读助眠。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se05-q2",
   "kpId": "se05",
   "type": "choice",
   "difficulty": 2,
   "stem": "主旨题选项最常见的陷阱是（　）",
   "options": [
    "以偏概全，只谈局部",
    "覆盖全文",
    "概括性强",
    "与主题句一致"
   ],
   "answer": "以偏概全，只谈局部",
   "answerIndex": 0,
   "explanation": "以偏概全是主旨题大忌。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se05-q3",
   "kpId": "se05",
   "type": "choice",
   "difficulty": 1,
   "stem": "找文章主旨最先看（　）",
   "options": [
    "每个单词",
    "标点",
    "最长句子",
    "首尾段与主题句"
   ],
   "answer": "首尾段与主题句",
   "answerIndex": 3,
   "explanation": "首尾段与主题句定主旨。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se05-q4",
   "kpId": "se05",
   "type": "fill",
   "difficulty": 1,
   "stem": "主旨选项必须覆盖____文，不能只谈局部细节。",
   "options": [],
   "answer": "全",
   "answerIndex": null,
   "explanation": "覆盖全文。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se05-q5",
   "kpId": "se05",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：「Cities are planting more trees. Trees cool streets, clean air and give birds homes. Green cities are healthier cities.」拟一个英文标题。",
   "options": [],
   "answer": "示例：Trees Make Cities Healthier（或 Green Cities, Healthier Lives）",
   "answerIndex": null,
   "explanation": "标题覆盖全文核心：树让城市更健康。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se06-q1",
   "kpId": "se06",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「The library opens at 8 a.m. and closes at 10 p.m. on weekdays.」图书馆工作日关门时间是（　）",
   "options": [
    "10 a.m.",
    "10 p.m.",
    "8 a.m.",
    "8 p.m."
   ],
   "answer": "10 p.m.",
   "answerIndex": 1,
   "explanation": "closes at 10 p.m.。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se06-q2",
   "kpId": "se06",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「Tom is taller than Jack, but shorter than Mike.」三人中最高的是（　）",
   "options": [
    "Jack",
    "无法判断",
    "Mike",
    "Tom"
   ],
   "answer": "Mike",
   "answerIndex": 2,
   "explanation": "Mike>Tom>Jack。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se06-q3",
   "kpId": "se06",
   "type": "choice",
   "difficulty": 1,
   "stem": "细节题最可靠的方法是（　）",
   "options": [
    "猜",
    "选最长选项",
    "定位原文比对",
    "凭常识"
   ],
   "answer": "定位原文比对",
   "answerIndex": 2,
   "explanation": "定位比对最可靠。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se06-q4",
   "kpId": "se06",
   "type": "fill",
   "difficulty": 1,
   "stem": "细节题陷阱常偷换数字、对象和____。",
   "options": [],
   "answer": "程度",
   "answerIndex": null,
   "explanation": "程度偷换如 some 变 all。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se06-q5",
   "kpId": "se06",
   "type": "solve",
   "difficulty": 2,
   "stem": "短文：「The museum is free for students, but adults pay 20 yuan.」学生参观博物馆要付多少钱？用英文回答。",
   "options": [],
   "answer": "Nothing. It is free for students.",
   "answerIndex": null,
   "explanation": "free for students。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se07-q1",
   "kpId": "se07",
   "type": "choice",
   "difficulty": 1,
   "stem": "The bridge ____ in 2020.",
   "options": [
    "built",
    "was built",
    "builds",
    "is build"
   ],
   "answer": "was built",
   "answerIndex": 1,
   "explanation": "桥被建，过去时被动 was built。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se07-q2",
   "kpId": "se07",
   "type": "choice",
   "difficulty": 2,
   "stem": "English ____ in many countries.",
   "options": [
    "speaking",
    "speaks",
    "is spoken",
    "spoke"
   ],
   "answer": "is spoken",
   "answerIndex": 2,
   "explanation": "英语被说，一般现在被动。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se07-q3",
   "kpId": "se07",
   "type": "choice",
   "difficulty": 2,
   "stem": "The work ____ tomorrow.",
   "options": [
    "will be finished",
    "finished",
    "finishes",
    "will finish"
   ],
   "answer": "will be finished",
   "answerIndex": 0,
   "explanation": "将来时被动 will be done。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se07-q4",
   "kpId": "se07",
   "type": "fill",
   "difficulty": 1,
   "stem": "The window was ____ (break) by the wind.",
   "options": [],
   "answer": "broken",
   "answerIndex": null,
   "explanation": "be+过去分词 broken。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se07-q5",
   "kpId": "se07",
   "type": "solve",
   "difficulty": 2,
   "stem": "把句子改为被动语态：They clean the classroom every day.",
   "options": [],
   "answer": "The classroom is cleaned (by them) every day.",
   "answerIndex": null,
   "explanation": "宾语作主语，be 随时态。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se08-q1",
   "kpId": "se08",
   "type": "choice",
   "difficulty": 1,
   "stem": "The boy ____ is playing football is my brother.",
   "options": [
    "whom",
    "who",
    "which",
    "whose"
   ],
   "answer": "who",
   "answerIndex": 1,
   "explanation": "先行词指人作主语用 who。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se08-q2",
   "kpId": "se08",
   "type": "choice",
   "difficulty": 2,
   "stem": "The book ____ I bought yesterday is interesting.",
   "options": [
    "whose",
    "whom",
    "which",
    "who"
   ],
   "answer": "which",
   "answerIndex": 2,
   "explanation": "先行词指物作宾语用 which（可省略）。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se08-q3",
   "kpId": "se08",
   "type": "choice",
   "difficulty": 2,
   "stem": "This is the girl ____ mother is a teacher.",
   "options": [
    "whose",
    "that",
    "which",
    "who"
   ],
   "answer": "whose",
   "answerIndex": 0,
   "explanation": "所属关系用 whose。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se08-q4",
   "kpId": "se08",
   "type": "fill",
   "difficulty": 2,
   "stem": "The man ____ you met just now is our headmaster.（填 who/whom 均可，写 whom）",
   "options": [],
   "answer": "whom",
   "answerIndex": null,
   "explanation": "先行词指人作宾语用 whom。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se08-q5",
   "kpId": "se08",
   "type": "solve",
   "difficulty": 3,
   "stem": "合并句子：I know the man. He helped me yesterday.（用定语从句）",
   "options": [],
   "answer": "I know the man who helped me yesterday.",
   "answerIndex": null,
   "explanation": "先行词 the man，who 作主语。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se09-q1",
   "kpId": "se09",
   "type": "choice",
   "difficulty": 1,
   "stem": "Please ____ the new word in the dictionary.",
   "options": [
    "look for",
    "look at",
    "look after",
    "look up"
   ],
   "answer": "look up",
   "answerIndex": 3,
   "explanation": "look up 查词典。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se09-q2",
   "kpId": "se09",
   "type": "choice",
   "difficulty": 1,
   "stem": "She is interested ____ music.",
   "options": [
    "at",
    "for",
    "in",
    "on"
   ],
   "answer": "in",
   "answerIndex": 2,
   "explanation": "be interested in 固定搭配。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se09-q3",
   "kpId": "se09",
   "type": "choice",
   "difficulty": 2,
   "stem": "We should take part ____ sports activities.",
   "options": [
    "in",
    "with",
    "on",
    "at"
   ],
   "answer": "in",
   "answerIndex": 0,
   "explanation": "take part in 参加。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se09-q4",
   "kpId": "se09",
   "type": "fill",
   "difficulty": 1,
   "stem": "Success depends ____ hard work.",
   "options": [],
   "answer": "on",
   "answerIndex": null,
   "explanation": "depend on 依靠。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se09-q5",
   "kpId": "se09",
   "type": "solve",
   "difficulty": 2,
   "stem": "用 look forward to 造句（注意其后动词形式）。",
   "options": [],
   "answer": "示例：I look forward to hearing from you.（to 是介词，后接动名词）",
   "answerIndex": null,
   "explanation": "look forward to+doing。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se10-q1",
   "kpId": "se10",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「He put on his coat, took an umbrella and hurried out.」可推断（　）",
   "options": [
    "外面可能要下雨",
    "天气很热",
    "他去睡觉",
    "他去游泳"
   ],
   "answer": "外面可能要下雨",
   "answerIndex": 0,
   "explanation": "带伞暗示可能下雨。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se10-q2",
   "kpId": "se10",
   "type": "choice",
   "difficulty": 2,
   "stem": "推理判断题的答案特点是（　）",
   "options": [
    "与原文无关",
    "基于原文的合理推断",
    "原文原句",
    "越绝对越对"
   ],
   "answer": "基于原文的合理推断",
   "answerIndex": 1,
   "explanation": "推理须有文本依据。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se10-q3",
   "kpId": "se10",
   "type": "choice",
   "difficulty": 3,
   "stem": "短文：「The shop was empty. The owner sighed and closed the door early.」可推断店主（　）",
   "options": [
    "生意兴隆",
    "因生意清淡而失望",
    "准备扩店",
    "很开心"
   ],
   "answer": "因生意清淡而失望",
   "answerIndex": 1,
   "explanation": "店空、叹气、早关门，显失望。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se10-q4",
   "kpId": "se10",
   "type": "fill",
   "difficulty": 1,
   "stem": "推理题要避免过度____，推断必须有文本依据。",
   "options": [],
   "answer": "推断",
   "answerIndex": null,
   "explanation": "不过度推断。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se10-q5",
   "kpId": "se10",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：「She read the letter twice, smiled, and put it carefully in her pocket.」推断她的心情并说明依据。",
   "options": [],
   "answer": "她心情愉快、珍视这封信。依据：读了两遍、微笑、小心收好。",
   "answerIndex": null,
   "explanation": "动作细节推心情。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se11-q1",
   "kpId": "se11",
   "type": "choice",
   "difficulty": 2,
   "stem": "He was tired, ____ he kept working until midnight.",
   "options": [
    "because",
    "but",
    "so",
    "or"
   ],
   "answer": "but",
   "answerIndex": 1,
   "explanation": "累却坚持，转折用 but。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se11-q2",
   "kpId": "se11",
   "type": "choice",
   "difficulty": 2,
   "stem": "She studied hard. ____, she passed the exam easily.",
   "options": [
    "As a result",
    "Instead",
    "Otherwise",
    "However"
   ],
   "answer": "As a result",
   "answerIndex": 0,
   "explanation": "努力的结果是通关，因果。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se11-q3",
   "kpId": "se11",
   "type": "choice",
   "difficulty": 1,
   "stem": "It rained heavily, so we decided to ____ at home.",
   "options": [
    "go out",
    "travel",
    "stay",
    "leave"
   ],
   "answer": "stay",
   "answerIndex": 2,
   "explanation": "雨大决定留在家。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se11-q4",
   "kpId": "se11",
   "type": "fill",
   "difficulty": 2,
   "stem": "He is poor, ____ he is happy.（填转折连词）",
   "options": [],
   "answer": "but",
   "answerIndex": null,
   "explanation": "贫穷却快乐，转折 but。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se11-q5",
   "kpId": "se11",
   "type": "solve",
   "difficulty": 3,
   "stem": "完形句：「The old man smiled and said, \"Money cannot buy ____.\"」根据常识与语境填一个词并说明。",
   "options": [],
   "answer": "示例：happiness/health。钱买不到幸福/健康，符合语境与常理。",
   "answerIndex": null,
   "explanation": "语境+常理定词。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se12-q1",
   "kpId": "se12",
   "type": "choice",
   "difficulty": 1,
   "stem": "英文邮件开头称呼后通常用（　）",
   "options": [
    "感叹号",
    "句号",
    "逗号",
    "问号"
   ],
   "answer": "逗号",
   "answerIndex": 2,
   "explanation": "Dear Mr Smith, 用逗号。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se12-q2",
   "kpId": "se12",
   "type": "choice",
   "difficulty": 2,
   "stem": "通知（notice）必须包含的信息是（　）",
   "options": [
    "作者生平",
    "抒情段落",
    "参考文献",
    "时间、地点与活动内容"
   ],
   "answer": "时间、地点与活动内容",
   "answerIndex": 3,
   "explanation": "通知三要素时间地点内容。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se12-q3",
   "kpId": "se12",
   "type": "choice",
   "difficulty": 2,
   "stem": "邀请信结尾最得体的是（　）",
   "options": [
    "Come or else.",
    "I am looking forward to your reply.",
    "You must come.",
    "No reply needed."
   ],
   "answer": "I am looking forward to your reply.",
   "answerIndex": 1,
   "explanation": "期待回复，得体礼貌。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se12-q4",
   "kpId": "se12",
   "type": "fill",
   "difficulty": 1,
   "stem": "英文书信落款常用 Yours ____,（填 sincerely/faithfully 之一，写 sincerely）",
   "options": [],
   "answer": "sincerely",
   "answerIndex": null,
   "explanation": "Yours sincerely。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se12-q5",
   "kpId": "se12",
   "type": "solve",
   "difficulty": 3,
   "stem": "写一句邀请朋友参加生日聚会的英文句子（含时间地点）。",
   "options": [],
   "answer": "示例：I would like to invite you to my birthday party at my home at 6 p.m. this Saturday.",
   "answerIndex": null,
   "explanation": "邀请句含时间地点。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se13-q1",
   "kpId": "se13",
   "type": "choice",
   "difficulty": 1,
   "stem": "She enjoys ____ music.",
   "options": [
    "listen to",
    "to listen",
    "listens",
    "listening to"
   ],
   "answer": "listening to",
   "answerIndex": 3,
   "explanation": "enjoy+doing。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se13-q2",
   "kpId": "se13",
   "type": "choice",
   "difficulty": 1,
   "stem": "He decided ____ abroad.",
   "options": [
    "study",
    "studying",
    "to study",
    "studied"
   ],
   "answer": "to study",
   "answerIndex": 2,
   "explanation": "decide+to do。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se13-q3",
   "kpId": "se13",
   "type": "choice",
   "difficulty": 2,
   "stem": "Thank you for ____ me.",
   "options": [
    "help",
    "helped",
    "to help",
    "helping"
   ],
   "answer": "helping",
   "answerIndex": 3,
   "explanation": "介词 for 后接 doing。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se13-q4",
   "kpId": "se13",
   "type": "fill",
   "difficulty": 2,
   "stem": "I look forward to ____ (see) you again.",
   "options": [],
   "answer": "seeing",
   "answerIndex": null,
   "explanation": "to 是介词，后接 seeing。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se13-q5",
   "kpId": "se13",
   "type": "solve",
   "difficulty": 2,
   "stem": "改错并说明：She finished to write the report.",
   "options": [],
   "answer": "She finished writing the report。finish 后接动名词，不接不定式。",
   "answerIndex": null,
   "explanation": "finish doing。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se14-q1",
   "kpId": "se14",
   "type": "choice",
   "difficulty": 2,
   "stem": "____ from the hill, the city looks beautiful.",
   "options": [
    "Seeing",
    "To see",
    "See",
    "Seen"
   ],
   "answer": "Seen",
   "answerIndex": 3,
   "explanation": "城市被看，用过去分词 Seen。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se14-q2",
   "kpId": "se14",
   "type": "choice",
   "difficulty": 2,
   "stem": "The boy ____ under the tree is my son.",
   "options": [
    "stands",
    "stood",
    "to stand",
    "standing"
   ],
   "answer": "standing",
   "answerIndex": 3,
   "explanation": "男孩主动站，standing 作定语。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se14-q3",
   "kpId": "se14",
   "type": "choice",
   "difficulty": 2,
   "stem": "____ the homework, he went out to play.",
   "options": [
    "Finished",
    "Finish",
    "To finish",
    "Finishing"
   ],
   "answer": "Finishing",
   "answerIndex": 3,
   "explanation": "他主动完成作业，Finishing。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se14-q4",
   "kpId": "se14",
   "type": "fill",
   "difficulty": 2,
   "stem": "The film is ____ (excite). We are all excited.",
   "options": [],
   "answer": "exciting",
   "answerIndex": null,
   "explanation": "物令人兴奋用 exciting。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se14-q5",
   "kpId": "se14",
   "type": "solve",
   "difficulty": 3,
   "stem": "改错并说明：Walking along the street, a dog ran towards me.（逻辑主语问题）",
   "options": [],
   "answer": "改为 While I was walking along the street, a dog ran towards me。原句分词逻辑主语应为 I，与主句主语 a dog 不一致。",
   "answerIndex": null,
   "explanation": "分词状语主语须一致。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se15-q1",
   "kpId": "se15",
   "type": "choice",
   "difficulty": 2,
   "stem": "I don't know ____ he will come or not.",
   "options": [
    "if",
    "what",
    "that",
    "whether"
   ],
   "answer": "whether",
   "answerIndex": 3,
   "explanation": "or not 搭配 whether。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se15-q2",
   "kpId": "se15",
   "type": "choice",
   "difficulty": 2,
   "stem": "____ he said surprised us all.",
   "options": [
    "That",
    "Which",
    "What",
    "How"
   ],
   "answer": "What",
   "answerIndex": 2,
   "explanation": "what 作 said 的宾语。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se15-q3",
   "kpId": "se15",
   "type": "choice",
   "difficulty": 2,
   "stem": "The news ____ our team won made us happy.",
   "options": [
    "what",
    "which",
    "that",
    "whether"
   ],
   "answer": "that",
   "answerIndex": 2,
   "explanation": "同位语从句 that 不作成分。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se15-q4",
   "kpId": "se15",
   "type": "fill",
   "difficulty": 2,
   "stem": "I wonder ____ he lives.（填 where）",
   "options": [],
   "answer": "where",
   "answerIndex": null,
   "explanation": "宾语从句陈述语序 where he lives。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se15-q5",
   "kpId": "se15",
   "type": "solve",
   "difficulty": 3,
   "stem": "改错并说明：I don't know where does he live.",
   "options": [],
   "answer": "I don't know where he lives。宾语从句用陈述语序，不用疑问语序。",
   "answerIndex": null,
   "explanation": "从句陈述语序。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se16-q1",
   "kpId": "se16",
   "type": "choice",
   "difficulty": 2,
   "stem": "If I ____ you, I would take the job.",
   "options": [
    "were",
    "be",
    "was",
    "am"
   ],
   "answer": "were",
   "answerIndex": 0,
   "explanation": "与现在事实相反，be 用 were。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se16-q2",
   "kpId": "se16",
   "type": "choice",
   "difficulty": 3,
   "stem": "If he ____ harder, he would have passed the exam.",
   "options": [
    "studies",
    "had studied",
    "studied",
    "would study"
   ],
   "answer": "had studied",
   "answerIndex": 1,
   "explanation": "与过去事实相反，had done。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se16-q3",
   "kpId": "se16",
   "type": "choice",
   "difficulty": 2,
   "stem": "I wish I ____ fly like a bird.",
   "options": [
    "may",
    "can",
    "could",
    "will"
   ],
   "answer": "could",
   "answerIndex": 2,
   "explanation": "wish 与现在相反用 could。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se16-q4",
   "kpId": "se16",
   "type": "fill",
   "difficulty": 2,
   "stem": "If it ____ (rain) tomorrow, we would stay at home.（虚拟）",
   "options": [],
   "answer": "rained",
   "answerIndex": null,
   "explanation": "与将来事实相反可能性小用过去式。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se16-q5",
   "kpId": "se16",
   "type": "solve",
   "difficulty": 3,
   "stem": "用虚拟语气改写：He didn't study hard, so he failed.",
   "options": [],
   "answer": "If he had studied hard, he would not have failed.",
   "answerIndex": null,
   "explanation": "过去虚拟 had done/would have done。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se17-q1",
   "kpId": "se17",
   "type": "choice",
   "difficulty": 2,
   "stem": "句子 \"The book that I bought yesterday is on the desk.\" 的主干是（　）",
   "options": [
    "The book is on the desk",
    "yesterday is on the desk",
    "that I bought",
    "I bought yesterday"
   ],
   "answer": "The book is on the desk",
   "answerIndex": 0,
   "explanation": "主干 The book is on the desk。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se17-q2",
   "kpId": "se17",
   "type": "choice",
   "difficulty": 2,
   "stem": "分析长难句第一步是找（　）",
   "options": [
    "谓语动词",
    "形容词",
    "副词",
    "介词"
   ],
   "answer": "谓语动词",
   "answerIndex": 0,
   "explanation": "先找谓语定主干。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se17-q3",
   "kpId": "se17",
   "type": "choice",
   "difficulty": 3,
   "stem": "\"Students who study hard will succeed.\" 中 who study hard 修饰（　）",
   "options": [
    "Students",
    "will",
    "hard",
    "succeed"
   ],
   "answer": "Students",
   "answerIndex": 0,
   "explanation": "定语从句修饰 Students。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se17-q4",
   "kpId": "se17",
   "type": "fill",
   "difficulty": 1,
   "stem": "长难句分析口诀：找谓语、定____、剥修饰。",
   "options": [],
   "answer": "主干",
   "answerIndex": null,
   "explanation": "定主干。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se17-q5",
   "kpId": "se17",
   "type": "solve",
   "difficulty": 3,
   "stem": "分析句子主干：The teacher who teaches us English comes from Canada.",
   "options": [],
   "answer": "主干：The teacher comes from Canada。who teaches us English 是定语从句修饰 teacher。",
   "answerIndex": null,
   "explanation": "剥定语从句留主干。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se18-q1",
   "kpId": "se18",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「He is a diligent student. He studies from morning till night.」diligent 的意思是（　）",
   "options": [
    "懒惰的",
    "聪明的",
    "勤奋的",
    "安静的"
   ],
   "answer": "勤奋的",
   "answerIndex": 2,
   "explanation": "后文从早学到晚，勤奋。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se18-q2",
   "kpId": "se18",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「Unlike his brother, who is outgoing, Tom is shy.」outgoing 与 shy 关系是（　）",
   "options": [
    "无关",
    "因果",
    "反义对比",
    "同义"
   ],
   "answer": "反义对比",
   "answerIndex": 2,
   "explanation": "unlike 提示对比。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se18-q3",
   "kpId": "se18",
   "type": "choice",
   "difficulty": 2,
   "stem": "短文：「Mary gave Anna a book. She thanked her warmly.」第二个 She 指（　）",
   "options": [
    "Mary",
    "Anna",
    "book",
    "无法判断"
   ],
   "answer": "Anna",
   "answerIndex": 1,
   "explanation": "Anna 感谢 Mary。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se18-q4",
   "kpId": "se18",
   "type": "fill",
   "difficulty": 1,
   "stem": "猜词可利用上下文的定义、举例、对比和____法。",
   "options": [],
   "answer": "构词",
   "answerIndex": null,
   "explanation": "构词法猜词。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se18-q5",
   "kpId": "se18",
   "type": "solve",
   "difficulty": 3,
   "stem": "短文：「The medicine is harmless; it will not hurt you at all.」猜 harmless 意思并说明依据。",
   "options": [],
   "answer": "无害的。依据：后文 it will not hurt you 解释说明，且 harm+less 构词表否定。",
   "answerIndex": null,
   "explanation": "解释+构词双依据。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se19-q1",
   "kpId": "se19",
   "type": "choice",
   "difficulty": 1,
   "stem": "If it ____ tomorrow, we will stay at home.",
   "options": [
    "rains",
    "rained",
    "will rain",
    "rain"
   ],
   "answer": "rains",
   "answerIndex": 0,
   "explanation": "主将从现。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se19-q2",
   "kpId": "se19",
   "type": "choice",
   "difficulty": 2,
   "stem": "____ he is young, he knows a lot.",
   "options": [
    "Although",
    "When",
    "If",
    "Because"
   ],
   "answer": "Although",
   "answerIndex": 0,
   "explanation": "让步用 although。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se19-q3",
   "kpId": "se19",
   "type": "choice",
   "difficulty": 2,
   "stem": "He ran so fast ____ he won the race.",
   "options": [
    "that",
    "if",
    "although",
    "because"
   ],
   "answer": "that",
   "answerIndex": 0,
   "explanation": "so…that 结果状语。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se19-q4",
   "kpId": "se19",
   "type": "fill",
   "difficulty": 1,
   "stem": "____ I was cooking, he was reading.（填 While）",
   "options": [],
   "answer": "While",
   "answerIndex": null,
   "explanation": "while 表同时进行。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se19-q5",
   "kpId": "se19",
   "type": "solve",
   "difficulty": 2,
   "stem": "改错并说明：Although he was tired, but he kept working.",
   "options": [],
   "answer": "去掉 but（或去掉 Although）。although 与 but 不能连用。",
   "answerIndex": null,
   "explanation": "although/but 二选一。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se20-q1",
   "kpId": "se20",
   "type": "choice",
   "difficulty": 2,
   "stem": "Never ____ such a beautiful place.",
   "options": [
    "have I seen",
    "I saw",
    "did I saw",
    "I have seen"
   ],
   "answer": "have I seen",
   "answerIndex": 0,
   "explanation": "否定词句首部分倒装。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se20-q2",
   "kpId": "se20",
   "type": "choice",
   "difficulty": 2,
   "stem": "It was in the park ____ I met him.",
   "options": [
    "which",
    "that",
    "where",
    "when"
   ],
   "answer": "that",
   "answerIndex": 1,
   "explanation": "强调句 It is…that…。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se20-q3",
   "kpId": "se20",
   "type": "choice",
   "difficulty": 3,
   "stem": "Only then ____ the truth.",
   "options": [
    "he knew",
    "he knows",
    "did he know",
    "knew he"
   ],
   "answer": "did he know",
   "answerIndex": 2,
   "explanation": "only+状语句首倒装。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se20-q4",
   "kpId": "se20",
   "type": "fill",
   "difficulty": 2,
   "stem": "Hardly had he arrived ____ it began to rain.",
   "options": [],
   "answer": "when",
   "answerIndex": null,
   "explanation": "hardly…when 固定搭配。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se20-q5",
   "kpId": "se20",
   "type": "solve",
   "difficulty": 3,
   "stem": "用强调句改写：I met him in the park yesterday.（强调地点）",
   "options": [],
   "answer": "It was in the park that I met him yesterday.",
   "answerIndex": null,
   "explanation": "It was+地点+that。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se21-q1",
   "kpId": "se21",
   "type": "choice",
   "difficulty": 2,
   "stem": "Either you or he ____ wrong.",
   "options": [
    "are",
    "be",
    "were",
    "is"
   ],
   "answer": "is",
   "answerIndex": 3,
   "explanation": "就近原则，he 对应 is。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se21-q2",
   "kpId": "se21",
   "type": "choice",
   "difficulty": 2,
   "stem": "The teacher, with his students, ____ in the classroom.",
   "options": [
    "is",
    "be",
    "were",
    "are"
   ],
   "answer": "is",
   "answerIndex": 0,
   "explanation": "with 连接就远，看 teacher 用 is。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se21-q3",
   "kpId": "se21",
   "type": "choice",
   "difficulty": 1,
   "stem": "Everyone ____ here today.",
   "options": [
    "are",
    "were",
    "is",
    "have"
   ],
   "answer": "is",
   "answerIndex": 2,
   "explanation": "everyone 作主语谓语单数。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se21-q4",
   "kpId": "se21",
   "type": "fill",
   "difficulty": 1,
   "stem": "Neither of the answers ____ (be) correct.",
   "options": [],
   "answer": "is",
   "answerIndex": null,
   "explanation": "neither of+复数名词，谓语单数。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se21-q5",
   "kpId": "se21",
   "type": "solve",
   "difficulty": 2,
   "stem": "改错并说明：Each of the boys have a book.",
   "options": [],
   "answer": "Each of the boys has a book。each 作主语谓语用单数 has。",
   "answerIndex": null,
   "explanation": "each 谓语单数。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se22-q1",
   "kpId": "se22",
   "type": "choice",
   "difficulty": 2,
   "stem": "The sun ____ in the east.",
   "options": [
    "raises",
    "arises up",
    "lifts",
    "rises"
   ],
   "answer": "rises",
   "answerIndex": 3,
   "explanation": "rise 不及物，太阳升起。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se22-q2",
   "kpId": "se22",
   "type": "choice",
   "difficulty": 2,
   "stem": "Please ____ your hand if you know the answer.",
   "options": [
    "rose",
    "rise",
    "raise",
    "arise"
   ],
   "answer": "raise",
   "answerIndex": 2,
   "explanation": "raise 及物，举手。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se22-q3",
   "kpId": "se22",
   "type": "choice",
   "difficulty": 3,
   "stem": "The new policy will ____ our life greatly.",
   "options": [
    "effect",
    "afford",
    "effort",
    "affect"
   ],
   "answer": "affect",
   "answerIndex": 3,
   "explanation": "affect 动词影响，effect 多为名词。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se22-q4",
   "kpId": "se22",
   "type": "fill",
   "difficulty": 2,
   "stem": "He ____ (lie) on the bed and soon fell asleep.（躺，过去式）",
   "options": [],
   "answer": "lay",
   "answerIndex": null,
   "explanation": "lie 躺过去式 lay。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se22-q5",
   "kpId": "se22",
   "type": "solve",
   "difficulty": 3,
   "stem": "辨析填空并说明：Prices ____ (rise/raise) quickly last year.",
   "options": [],
   "answer": "rose。rise 是不及物动词，价格自己上涨用 rise 的过去式 rose；raise 须带宾语。",
   "answerIndex": null,
   "explanation": "及物不及物定词。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se23-q1",
   "kpId": "se23",
   "type": "choice",
   "difficulty": 2,
   "stem": "空格前句：「Exercise is good for health.」空格后句：「It also helps us sleep better.」空格最适合填（　）",
   "options": [
    "It can reduce stress as well.",
    "Sleep is necessary.",
    "Exercise is boring.",
    "Health is important."
   ],
   "answer": "It can reduce stress as well.",
   "answerIndex": 0,
   "explanation": "also 提示并列补充好处。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se23-q2",
   "kpId": "se23",
   "type": "choice",
   "difficulty": 2,
   "stem": "七选五中 however 提示前后关系是（　）",
   "options": [
    "转折",
    "因果",
    "总结",
    "举例"
   ],
   "answer": "转折",
   "answerIndex": 0,
   "explanation": "however 转折。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se23-q3",
   "kpId": "se23",
   "type": "choice",
   "difficulty": 1,
   "stem": "段首空格通常填（　）",
   "options": [
    "结论",
    "主题句",
    "细节例子",
    "转折句"
   ],
   "answer": "主题句",
   "answerIndex": 1,
   "explanation": "段首多为主题句。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se23-q4",
   "kpId": "se23",
   "type": "fill",
   "difficulty": 1,
   "stem": "七选五要关注衔接词、代词指代和段落____一致。",
   "options": [],
   "answer": "主题",
   "answerIndex": null,
   "explanation": "主题一致。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se23-q5",
   "kpId": "se23",
   "type": "solve",
   "difficulty": 3,
   "stem": "段落：「Learning a language takes time. ____. Only with daily practice can we make progress.」从「It cannot be achieved overnight.」与「Languages are interesting.」中选一句填入并说明。",
   "options": [],
   "answer": "选 It cannot be achieved overnight。与 takes time、daily practice 语义连贯，起承上启下作用。",
   "answerIndex": null,
   "explanation": "语义连贯定选项。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se24-q1",
   "kpId": "se24",
   "type": "choice",
   "difficulty": 2,
   "stem": "读后续写最重要的是（　）",
   "options": [
    "字数越多越好",
    "用最难的词",
    "另起新故事",
    "与原文情节、人物、情感连贯"
   ],
   "answer": "与原文情节、人物、情感连贯",
   "answerIndex": 3,
   "explanation": "连贯是续写生命。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  },
  {
   "id": "se24-q2",
   "kpId": "se24",
   "type": "choice",
   "difficulty": 2,
   "stem": "议论文的基本结构是（　）",
   "options": [
    "开头中间结尾抒情",
    "观点—论据—结论",
    "时间地点人物",
    "起因经过结果"
   ],
   "answer": "观点—论据—结论",
   "answerIndex": 1,
   "explanation": "观点论据结论。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  },
  {
   "id": "se24-q3",
   "kpId": "se24",
   "type": "choice",
   "difficulty": 2,
   "stem": "续写中描写人物情感最有效的方法是（　）",
   "options": [
    "直接说他很伤心",
    "用感叹号",
    "通过动作、神态细节表现",
    "重复原文"
   ],
   "answer": "通过动作、神态细节表现",
   "answerIndex": 2,
   "explanation": "细节表现情感。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  },
  {
   "id": "se24-q4",
   "kpId": "se24",
   "type": "fill",
   "difficulty": 1,
   "stem": "议论文要有明确观点，并用____加以支撑。",
   "options": [],
   "answer": "论据",
   "answerIndex": null,
   "explanation": "论据支撑观点。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  },
  {
   "id": "se24-q5",
   "kpId": "se24",
   "type": "solve",
   "difficulty": 3,
   "stem": "原文结尾：She opened the door and saw her lost dog waiting there. 续写一句描写她情感的英文句子。",
   "options": [],
   "answer": "示例：Tears of joy streamed down her face as she knelt down and hugged it tightly.",
   "answerIndex": null,
   "explanation": "动作细节显情感，与原文连贯。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  }
 ],
 "probes": [
  {
   "id": "se01-p1",
   "kpId": "se01",
   "stem": "前缀 un- 表示？",
   "options": [
    "否定",
    "再次",
    "一起"
   ],
   "answer": "否定",
   "answerIndex": 0,
   "explanation": "un- 否定。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se01-p2",
   "kpId": "se01",
   "stem": "-er 后缀常构成？",
   "options": [
    "形容词",
    "副词",
    "表示人的名词"
   ],
   "answer": "表示人的名词",
   "answerIndex": 2,
   "explanation": "teach→teacher。",
   "rootCauseHint": "careful 与 careless 混淆；后缀词性判断错导致句子成分错误。"
  },
  {
   "id": "se02-p1",
   "kpId": "se02",
   "stem": "every day 提示什么时态？",
   "options": [
    "过去时",
    "一般现在时",
    "将来时"
   ],
   "answer": "一般现在时",
   "answerIndex": 1,
   "explanation": "习惯用一般现在。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se02-p2",
   "kpId": "se02",
   "stem": "主语是 she 时动词一般现在时要？",
   "options": [
    "不变",
    "加 s",
    "加 ed"
   ],
   "answer": "加 s",
   "answerIndex": 1,
   "explanation": "三单加 s。",
   "rootCauseHint": "三单漏 s；yesterday 与现在时混用。"
  },
  {
   "id": "se03-p1",
   "kpId": "se03",
   "stem": "since 后接？",
   "options": [
    "将来时间",
    "时间段",
    "时间点"
   ],
   "answer": "时间点",
   "answerIndex": 2,
   "explanation": "since+时间点。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se03-p2",
   "kpId": "se03",
   "stem": "现在完成时结构是？",
   "options": [
    "be doing",
    "will do",
    "have done"
   ],
   "answer": "have done",
   "answerIndex": 2,
   "explanation": "have+过去分词。",
   "rootCauseHint": "since/for 与完成时搭配错；瞬间动词与持续时间连用。"
  },
  {
   "id": "se04-p1",
   "kpId": "se04",
   "stem": "mustn't 的意思是？",
   "options": [
    "不必",
    "可能",
    "禁止"
   ],
   "answer": "禁止",
   "answerIndex": 2,
   "explanation": "mustn't 禁止。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se04-p2",
   "kpId": "se04",
   "stem": "情态动词后接动词什么形式？",
   "options": [
    "ing",
    "过去式",
    "原形"
   ],
   "answer": "原形",
   "answerIndex": 2,
   "explanation": "情态+原形。",
   "rootCauseHint": "mustn't（禁止）与 needn't（不必）混淆；情态后加 to。"
  },
  {
   "id": "se05-p1",
   "kpId": "se05",
   "stem": "主旨题排除哪类选项？",
   "options": [
    "覆盖全文的",
    "以偏概全的",
    "概括的"
   ],
   "answer": "以偏概全的",
   "answerIndex": 1,
   "explanation": "排除以偏概全。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se05-p2",
   "kpId": "se05",
   "stem": "主题句常出现在？",
   "options": [
    "段首或段尾",
    "标点后",
    "脚注"
   ],
   "answer": "段首或段尾",
   "answerIndex": 0,
   "explanation": "主题句多在段首尾。",
   "rootCauseHint": "选了细节选项当主旨；标题过宽或过窄。"
  },
  {
   "id": "se06-p1",
   "kpId": "se06",
   "stem": "细节题第一步是？",
   "options": [
    "定位关键词",
    "猜答案",
    "读全文三遍"
   ],
   "answer": "定位关键词",
   "answerIndex": 0,
   "explanation": "先定位。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se06-p2",
   "kpId": "se06",
   "stem": "选项把 some 说成 all 是什么陷阱？",
   "options": [
    "程度偷换",
    "数字偷换",
    "对象偷换"
   ],
   "answer": "程度偷换",
   "answerIndex": 0,
   "explanation": "程度偷换。",
   "rootCauseHint": "凭印象作答；数字与对象被偷换未察觉。"
  },
  {
   "id": "se07-p1",
   "kpId": "se07",
   "stem": "被动语态结构是？",
   "options": [
    "be done",
    "have done",
    "be doing"
   ],
   "answer": "be done",
   "answerIndex": 0,
   "explanation": "be+过去分词。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se07-p2",
   "kpId": "se07",
   "stem": "被动语态时态体现在？",
   "options": [
    "be 动词",
    "主语",
    "过去分词"
   ],
   "answer": "be 动词",
   "answerIndex": 0,
   "explanation": "时态看 be。",
   "rootCauseHint": "漏 be 或过去分词写成过去式；不及物动词误用被动。"
  },
  {
   "id": "se08-p1",
   "kpId": "se08",
   "stem": "先行词指物作主语用？",
   "options": [
    "which",
    "whose",
    "who"
   ],
   "answer": "which",
   "answerIndex": 0,
   "explanation": "指物用 which。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se08-p2",
   "kpId": "se08",
   "stem": "关系代词作宾语时可以？",
   "options": [
    "必须保留",
    "变 whose",
    "省略"
   ],
   "answer": "省略",
   "answerIndex": 2,
   "explanation": "作宾语可省略。",
   "rootCauseHint": "关系词在从句中作主语却省略；whose 与 who's 混淆。"
  },
  {
   "id": "se09-p1",
   "kpId": "se09",
   "stem": "be interested 后接？",
   "options": [
    "on",
    "in",
    "at"
   ],
   "answer": "in",
   "answerIndex": 1,
   "explanation": "be interested in。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se09-p2",
   "kpId": "se09",
   "stem": "look after 的意思是？",
   "options": [
    "查找",
    "照顾",
    "寻找"
   ],
   "answer": "照顾",
   "answerIndex": 1,
   "explanation": "look after 照顾。",
   "rootCauseHint": "介词搭配记错，如 be interested on、depend in。"
  },
  {
   "id": "se10-p1",
   "kpId": "se10",
   "stem": "推理题依据来自？",
   "options": [
    "原文信息",
    "选项长度",
    "常识"
   ],
   "answer": "原文信息",
   "answerIndex": 0,
   "explanation": "依据在原文。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se10-p2",
   "kpId": "se10",
   "stem": "含 always/never 的绝对选项通常？",
   "options": [
    "必对",
    "多半错误",
    "无关"
   ],
   "answer": "多半错误",
   "answerIndex": 1,
   "explanation": "绝对化多半错。",
   "rootCauseHint": "过度推断或把作者观点推反；用常识代替文本依据。"
  },
  {
   "id": "se11-p1",
   "kpId": "se11",
   "stem": "but 提示前后关系是？",
   "options": [
    "因果",
    "并列",
    "转折"
   ],
   "answer": "转折",
   "answerIndex": 2,
   "explanation": "but 转折。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se11-p2",
   "kpId": "se11",
   "stem": "完形第一步是？",
   "options": [
    "逐空猜",
    "通读全文抓主线",
    "看选项"
   ],
   "answer": "通读全文抓主线",
   "answerIndex": 1,
   "explanation": "先通读。",
   "rootCauseHint": "只看单句不看上下文；忽略转折词 but/however 的信号。"
  },
  {
   "id": "se12-p1",
   "kpId": "se12",
   "stem": "应用文评分首先看？",
   "options": [
    "字数",
    "格式与要点齐全",
    "辞藻"
   ],
   "answer": "格式与要点齐全",
   "answerIndex": 1,
   "explanation": "格式要点优先。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se12-p2",
   "kpId": "se12",
   "stem": "邮件称呼后标点是？",
   "options": [
    "冒号",
    "逗号",
    "句号"
   ],
   "answer": "逗号",
   "answerIndex": 1,
   "explanation": "称呼后逗号。",
   "rootCauseHint": "漏要点、格式错（落款位置）、语气不得体。"
  },
  {
   "id": "se13-p1",
   "kpId": "se13",
   "stem": "enjoy 后接？",
   "options": [
    "doing",
    "to do",
    "do"
   ],
   "answer": "doing",
   "answerIndex": 0,
   "explanation": "enjoy doing。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se13-p2",
   "kpId": "se13",
   "stem": "介词后动词用？",
   "options": [
    "原形",
    "过去式",
    "doing"
   ],
   "answer": "doing",
   "answerIndex": 2,
   "explanation": "介词+doing。",
   "rootCauseHint": "enjoy to do 类搭配错；介词 to 后误用原形。"
  },
  {
   "id": "se14-p1",
   "kpId": "se14",
   "stem": "过去分词表？",
   "options": [
    "主动进行",
    "将来",
    "被动完成"
   ],
   "answer": "被动完成",
   "answerIndex": 2,
   "explanation": "done 表被动完成。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se14-p2",
   "kpId": "se14",
   "stem": "-ing 形容词多形容？",
   "options": [
    "地点",
    "人",
    "物"
   ],
   "answer": "物",
   "answerIndex": 2,
   "explanation": "exciting 形容物。",
   "rootCauseHint": "分词主动被动选反；悬垂分词（逻辑主语不一致）。"
  },
  {
   "id": "se15-p1",
   "kpId": "se15",
   "stem": "名词性从句语序是？",
   "options": [
    "倒装",
    "陈述语序",
    "疑问语序"
   ],
   "answer": "陈述语序",
   "answerIndex": 1,
   "explanation": "陈述语序。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se15-p2",
   "kpId": "se15",
   "stem": "what 与 that 区别是？",
   "options": [
    "what 作成分",
    "无区别",
    "that 作成分"
   ],
   "answer": "what 作成分",
   "answerIndex": 0,
   "explanation": "what 作成分。",
   "rootCauseHint": "从句用疑问语序；what 与 that 混淆。"
  },
  {
   "id": "se16-p1",
   "kpId": "se16",
   "stem": "与现在事实相反 if 从句用？",
   "options": [
    "现在时",
    "将来时",
    "过去式"
   ],
   "answer": "过去式",
   "answerIndex": 2,
   "explanation": "虚拟退一格用过去式。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se16-p2",
   "kpId": "se16",
   "stem": "wish 后时态要？",
   "options": [
    "退一格",
    "不变",
    "将来时"
   ],
   "answer": "退一格",
   "answerIndex": 0,
   "explanation": "wish 退一格。",
   "rootCauseHint": "虚拟时态错位；wish 后时态不退一格。"
  },
  {
   "id": "se17-p1",
   "kpId": "se17",
   "stem": "一个简单句至少有几个谓语？",
   "options": [
    "两个",
    "三个",
    "一个"
   ],
   "answer": "一个",
   "answerIndex": 2,
   "explanation": "一谓语一简单句。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se17-p2",
   "kpId": "se17",
   "stem": "定语从句修饰的是？",
   "options": [
    "副词",
    "名词（先行词）",
    "动词"
   ],
   "answer": "名词（先行词）",
   "answerIndex": 1,
   "explanation": "修饰先行词。",
   "rootCauseHint": "找不到谓语动词；把从句谓语当主句谓语。"
  },
  {
   "id": "se18-p1",
   "kpId": "se18",
   "stem": "unlike 提示什么关系？",
   "options": [
    "对比",
    "因果",
    "并列"
   ],
   "answer": "对比",
   "answerIndex": 0,
   "explanation": "unlike 对比。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se18-p2",
   "kpId": "se18",
   "stem": "-less 后缀表示？",
   "options": [
    "充满",
    "再次",
    "没有"
   ],
   "answer": "没有",
   "answerIndex": 2,
   "explanation": "-less 表否定。",
   "rootCauseHint": "用生词字面义硬套；代词指代找错对象。"
  },
  {
   "id": "se19-p1",
   "kpId": "se19",
   "stem": "主将从现指条件句用？",
   "options": [
    "一般现在时",
    "过去时",
    "将来时"
   ],
   "answer": "一般现在时",
   "answerIndex": 0,
   "explanation": "从句用现在时表将来。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se19-p2",
   "kpId": "se19",
   "stem": "although 能否与 but 连用？",
   "options": [
    "看情况",
    "不能",
    "能"
   ],
   "answer": "不能",
   "answerIndex": 1,
   "explanation": "不能连用。",
   "rootCauseHint": "although 与 but 连用；if 条件句误用将来时。"
  },
  {
   "id": "se20-p1",
   "kpId": "se20",
   "stem": "否定词放句首要？",
   "options": [
    "全倒装",
    "不倒装",
    "部分倒装"
   ],
   "answer": "部分倒装",
   "answerIndex": 2,
   "explanation": "部分倒装。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se20-p2",
   "kpId": "se20",
   "stem": "强调句结构是？",
   "options": [
    "It is…that…",
    "There is…",
    "What…is…"
   ],
   "answer": "It is…that…",
   "answerIndex": 0,
   "explanation": "It is…that…。",
   "rootCauseHint": "倒装时助动词位置错；强调句误用 which/who 规则。"
  },
  {
   "id": "se21-p1",
   "kpId": "se21",
   "stem": "either…or 连接主语谓语看？",
   "options": [
    "复数",
    "远的主语",
    "近的主语"
   ],
   "answer": "近的主语",
   "answerIndex": 2,
   "explanation": "就近原则。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se21-p2",
   "kpId": "se21",
   "stem": "everyone 谓语用？",
   "options": [
    "看情况",
    "复数",
    "单数"
   ],
   "answer": "单数",
   "answerIndex": 2,
   "explanation": "不定代词单数。",
   "rootCauseHint": "就近就远原则混淆；everyone 谓语误用复数。"
  },
  {
   "id": "se22-p1",
   "kpId": "se22",
   "stem": "raise 是及物还是不及物？",
   "options": [
    "都不是",
    "及物",
    "不及物"
   ],
   "answer": "及物",
   "answerIndex": 1,
   "explanation": "raise 及物。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se22-p2",
   "kpId": "se22",
   "stem": "affect 多作？",
   "options": [
    "动词",
    "形容词",
    "名词"
   ],
   "answer": "动词",
   "answerIndex": 0,
   "explanation": "affect 动词。",
   "rootCauseHint": "近义词只记中文义不看搭配，如 raise/rise 及物不及物混。"
  },
  {
   "id": "se23-p1",
   "kpId": "se23",
   "stem": "also 提示关系是？",
   "options": [
    "转折",
    "因果",
    "并列补充"
   ],
   "answer": "并列补充",
   "answerIndex": 2,
   "explanation": "also 并列补充。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se23-p2",
   "kpId": "se23",
   "stem": "段尾空格常填？",
   "options": [
    "主题句",
    "例子",
    "总结句"
   ],
   "answer": "总结句",
   "answerIndex": 2,
   "explanation": "段尾总结。",
   "rootCauseHint": "只看单句通顺忽略段落逻辑；代词指代对不上。"
  },
  {
   "id": "se24-p1",
   "kpId": "se24",
   "stem": "续写情节要？",
   "options": [
    "天马行空",
    "合情合理扣线索",
    "越曲折越好"
   ],
   "answer": "合情合理扣线索",
   "answerIndex": 1,
   "explanation": "扣线索合情理。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  },
  {
   "id": "se24-p2",
   "kpId": "se24",
   "stem": "议论文论据作用是？",
   "options": [
    "抒情",
    "支撑观点",
    "装饰"
   ],
   "answer": "支撑观点",
   "answerIndex": 1,
   "explanation": "论据支撑观点。",
   "rootCauseHint": "续写脱离原文人物性格与线索；议论文只有观点无论据。"
  }
 ],
 "deepdiveNodes": [
  {
   "id": "se-dd01",
   "kpId": "se02",
   "title": "一般现在时",
   "formula": "习惯/真理：do/does",
   "definition": "表示经常性动作与客观真理的时态。",
   "why": "时间状语 every day 与[[se-dd02|现在完成时]]的 since 形成对照。",
   "example": "She goes to school every day.",
   "misconception": "三单主语动词忘加 s。",
   "refs": [
    "se-dd02"
   ]
  },
  {
   "id": "se-dd02",
   "kpId": "se03",
   "title": "现在完成时",
   "formula": "have/has done",
   "definition": "过去动作对现在的影响或持续至今的状态。",
   "why": "since/for 是标志，与[[se-dd01|一般现在时]]区别在与现在的联系。",
   "example": "I have lived here since 2020.",
   "misconception": "瞬间动词不能与持续时间连用。",
   "refs": [
    "se-dd01"
   ]
  },
  {
   "id": "se-dd03",
   "kpId": "se07",
   "title": "被动语态",
   "formula": "be+done",
   "definition": "主语是动作承受者时的语态。",
   "why": "时态体现在 be 上，分词形式见[[se-dd04|过去分词]]。",
   "example": "The bridge was built in 2020.",
   "misconception": "不及物动词无被动。",
   "refs": [
    "se-dd04"
   ]
  },
  {
   "id": "se-dd04",
   "kpId": "se14",
   "title": "过去分词",
   "formula": "done：被动/完成",
   "definition": "动词的过去分词形式，表被动或完成。",
   "why": "用于[[se-dd03|被动语态]]与完成时，也可作定语状语。",
   "example": "Seen from the hill, the city looks beautiful.",
   "misconception": "过去分词与过去式形式常不同。",
   "refs": [
    "se-dd03"
   ]
  },
  {
   "id": "se-dd05",
   "kpId": "se08",
   "title": "定语从句",
   "formula": "先行词+关系词+从句",
   "definition": "修饰名词的从句，关系词起连接与成分双重作用。",
   "why": "先行词指人 who、指物 which，与[[se-dd06|名词性从句]]区别在修饰功能。",
   "example": "The boy who is playing is my brother.",
   "misconception": "关系词作主语不可省略。",
   "refs": [
    "se-dd06"
   ]
  },
  {
   "id": "se-dd06",
   "kpId": "se15",
   "title": "名词性从句",
   "formula": "that/what/whether+陈述语序",
   "definition": "在句中作主语宾语表语同位语的从句。",
   "why": "what 作成分、that 不作成分，区别于[[se-dd05|定语从句]]的修饰功能。",
   "example": "What he said surprised us.",
   "misconception": "从句不用疑问语序。",
   "refs": [
    "se-dd05"
   ]
  },
  {
   "id": "se-dd07",
   "kpId": "se13",
   "title": "动名词",
   "formula": "doing 作名词用",
   "definition": "动词 ing 形式作主语宾语等名词成分。",
   "why": "enjoy/finish 后接动名词，介词后也接[[se-dd08|不定式]]之外的 doing。",
   "example": "She enjoys listening to music.",
   "misconception": "look forward to 中 to 是介词。",
   "refs": [
    "se-dd08"
   ]
  },
  {
   "id": "se-dd08",
   "kpId": "se13",
   "title": "不定式",
   "formula": "to do 表目的/将来",
   "definition": "to+动词原形，表目的、将来或具体动作。",
   "why": "want/decide 后接不定式，与[[se-dd07|动名词]]搭配分工。",
   "example": "He decided to study abroad.",
   "misconception": "enjoy 后不接不定式。",
   "refs": [
    "se-dd07"
   ]
  },
  {
   "id": "se-dd09",
   "kpId": "se16",
   "title": "虚拟语气",
   "formula": "if did, would do",
   "definition": "表示与事实相反的假设。",
   "why": "时态退一格表非真实，与[[se-dd10|状语从句]]的真实条件相对。",
   "example": "If I were you, I would take it.",
   "misconception": "be 动词虚拟用 were。",
   "refs": [
    "se-dd10"
   ]
  },
  {
   "id": "se-dd10",
   "kpId": "se19",
   "title": "状语从句",
   "formula": "when/if/although+从句",
   "definition": "作时间条件让步等状语的从句。",
   "why": "主将从现是条件句规则，虚拟情形见[[se-dd09|虚拟语气]]。",
   "example": "If it rains tomorrow, we will stay home.",
   "misconception": "although 不与 but 连用。",
   "refs": [
    "se-dd09"
   ]
  },
  {
   "id": "se-dd11",
   "kpId": "se17",
   "title": "长难句主干",
   "formula": "主语+谓语+宾语",
   "definition": "去掉修饰后句子的核心结构。",
   "why": "先找谓语定主干，再剥[[se-dd05|定语从句]]等修饰。",
   "example": "The book is on the desk.",
   "misconception": "从句谓语不是主句谓语。",
   "refs": [
    "se-dd05"
   ]
  },
  {
   "id": "se-dd12",
   "kpId": "se01",
   "title": "构词法",
   "formula": "前缀改义，后缀改性",
   "definition": "通过加前缀后缀派生新词的方法。",
   "why": "构词法是[[se-dd11|长难句]]生词猜测与词汇扩展的工具。",
   "example": "care→careful/careless。",
   "misconception": "-less 表否定，-ful 表充满。",
   "refs": [
    "se-dd11"
   ]
  }
 ]
};
