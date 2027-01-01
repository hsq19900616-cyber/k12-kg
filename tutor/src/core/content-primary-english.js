// 小学英语题库：目录按人教版小学英语（PEP）对齐（仅目录对齐），讲解、短文与题目
// 均为自研，不复制教材原文、插图与课后题。
const P = 'pe-';
const KP = (id, name, grade, semester, unit, prerequisites, summary, formula, examFreq) => ({
  id: P + id, name, grade, semester, unit,
  prerequisites: prerequisites.map((p) => P + p), summary, formula, examFreq,
});
const Q = (id, kpId, type, difficulty, stem, options, answer, explanation, rootCauseHint) => ({
  id: P + id, kpId: P + kpId, type, difficulty, stem, options, answer, explanation, rootCauseHint,
});
const PR = (id, kpId, stem, options, answer, diagnoses) => ({
  id: P + id, kpId: P + kpId, stem, options, answer, diagnoses,
});
const DD = (id, title, formula, definition, why, example, misconception, kpId) => ({
  id: P + id, title, formula, definition, why, example, misconception, kpId: P + kpId,
});

const knowledgePoints = [
  KP('k01', '字母与自然拼读', 3, '上', 'Hello!', [], '26个字母大小写对应；元音字母 a、e、i、o、u 在闭音节中发短音：a 读 /æ/（cat），e 读 /e/（bed），i 读 /ɪ/（pig），o 读 /ɒ/（dog），u 读 /ʌ/（bus）。', '闭音节：辅音+元音+辅音，元音发短音', 4),
  KP('k02', '颜色与数字词汇', 3, '上', 'Colours / Numbers', ['k01'], '颜色：red、blue、yellow、green、black、white、orange、pink、brown、purple。数字 1-20 要会读会写，13-19 多以 -teen 结尾，整十以 -ty 结尾。', '', 4),
  KP('k03', '家庭成员与身体部位', 3, '下', 'My family / My body', ['k02'], '家庭：father、mother、brother、sister、grandfather、grandmother。身体：head、eye、ear、nose、mouth、hand、arm、leg、foot（复数 feet）。介绍家人用 This is my…。', '', 4),
  KP('k04', '动物与食物词汇', 3, '下', 'Animals / Food', ['k03'], '动物：cat、dog、bird、fish、duck、pig、elephant、monkey。食物：rice、bread、milk、egg、apple、banana、water、cake。喜欢用 I like…，想要用 I would like…。', '', 4),
  KP('k05', 'be动词 am / is / are', 4, '上', 'My classroom / My friends', ['k03'], 'I 用 am，he/she/it 和单数名词用 is，you/we/they 和复数名词用 are。口诀：我用 am，你用 are，is 连着他她它，单数 is 复数 are。', 'I am; he/she/it is; you/we/they are', 5),
  KP('k06', '人称代词与物主代词', 4, '上', 'My friends', ['k05'], '主格作主语：I、you、he、she、it、we、they。形容词性物主代词后跟名词：my、your、his、her、its、our、their。宾格 me、him、her、them 放在动词或介词后。', '', 5),
  KP('k07', '一般现在时与第三人称单数', 5, '上', 'My week / My day', ['k05', 'k06'], '表示经常发生的动作。主语是第三人称单数（he/she/it/单数名词）时动词加 -s/-es；其余用动词原形。常与 usually、often、every day 连用。', 'He/She + 动词-s; I/You/We/They + 动词原形', 5),
  KP('k08', '现在进行时', 5, '下', 'Whose dog is it?', ['k05'], '表示正在发生的动作：be 动词 + 动词-ing。动词加 ing 规则：一般直接加，e 结尾去 e 加 ing，重读闭音节双写末字母（run→running，swim→swimming）。', 'am/is/are + 动词-ing', 5),
  KP('k09', '一般过去时', 6, '下', 'Last weekend / Then and now', ['k07'], '表示过去发生的动作，动词用过去式：规则动词加 -ed，不规则要单独记（go→went，see→saw，eat→ate，buy→bought）。常与 yesterday、last night 连用。', '主语 + 动词过去式 + yesterday/last…', 5),
  KP('k10', '一般将来时 be going to / will', 6, '上', 'Ways to go to school / My weekend plan', ['k08'], '表示将要发生的事：be going to + 动词原形（计划打算），will + 动词原形（临时决定或预测）。常与 tomorrow、next week 连用。', 'be going to / will + 动词原形', 5),
  KP('k11', '名词单复数与不可数名词', 4, '下', 'At the farm', ['k04'], '可数名词复数一般加 -s，s/x/ch/sh 结尾加 -es，辅音+y 变 y 为 i 加 -es，不规则 man→men、child→children。不可数名词 rice、water、milk、bread 没有复数，用 some/a glass of 等计量。', '', 5),
  KP('k12', '方位介词 in / on / under / at / behind', 4, '上', 'My classroom', ['k05'], 'in 在里面，on 在表面上，under 在下面，behind 在后面，near 在附近，at 用于地点或时刻（at school、at 7:00）。Where is…? 用介词短语回答。', '', 4),
  KP('k13', '特殊疑问句 What / Where / Who / How many', 4, '下', 'My clothes / Shopping', ['k05', 'k11'], 'What 问事物，Where 问地点，Who 问人，When 问时间，How many 问可数数量，How much 问价格或不可数数量。疑问词放句首，后接一般疑问句语序。', '疑问词 + be/助动词 + 主语 + …?', 5),
  KP('k14', '形容词比较级与最高级', 6, '下', 'How tall are you?', ['k07'], '两者比较用比较级（-er/more…）+ than；三者以上用最高级（the -est/most…）。不规则：good→better→best，many→more→most。', 'A is taller than B. A is the tallest.', 5),
  KP('k15', '情态动词 can / must / should', 5, '上', 'What can you do?', ['k07'], 'can 表能力或许可，must 表必须，should 表应该。情态动词后一律接动词原形，不随主语变化。否定：can not (can’t)、must not（禁止）、should not。', 'can/must/should + 动词原形', 5),
  KP('k16', '时间与日期表达', 5, '下', 'My school calendar', ['k02'], '几点用 at + 时间；星期用 on + Monday；月份用 in + May；具体日期用 on + May 1st。问时间 What time is it? 问星期 What day is it today?', 'at 7:00; on Monday; in May; on May 1st', 4),
  KP('k17', '学校生活：科目与日常活动', 5, '上', 'My week', ['k07', 'k16'], '科目：Chinese、maths、English、music、art、PE、science。谈课表用 We have … on Mondays。日常活动 get up、go to school、have lunch、do homework、go to bed。', '', 4),
  KP('k18', '天气与季节', 4, '下', 'Weather', ['k05'], '天气：sunny、cloudy、windy、rainy、snowy、hot、cold、warm、cool。问天气 What’s the weather like? / How is the weather? 季节 spring、summer、autumn、winter，in + 季节。', 'It is sunny/rainy today. in spring/summer…', 4),
  KP('k19', '阅读理解：短文', 6, '上', '阅读综合', ['k07', 'k09', 'k10'], '先看题目再读短文，带着问题定位关键词；注意时态标志词判断事情发生在过去、现在还是将来；细节题回原文找证据，推断题不能超出原文信息。', '', 5),
  KP('k20', '写作：自我介绍与日常活动', 6, '上', '写作综合', ['k07', 'k17'], '自我介绍写姓名、年龄、学校、爱好；写日常活动用一般现在时，按时间顺序用 first、then、after that 连接。注意第三人称单数和大小写、标点。', '', 5),
];

const questions = [
  // k01 字母拼读
  Q('q0101', 'k01', 'choice', 1, '字母 B 的小写是（ ）', ['b', 'd', 'p', 'q'], 'b', 'B 的小写是 b。', 'b/d 镜像混淆。'),
  Q('q0102', 'k01', 'choice', 1, '下面哪个是元音字母？', ['b', 'e', 'f', 'g'], 'e', '元音字母是 a、e、i、o、u。', '元音辅音概念不清。'),
  Q('q0103', 'k01', 'choice', 2, 'cat 中字母 a 的发音与哪个词相同？', ['cake', 'map', 'name', 'face'], 'map', 'cat、map 都是闭音节，a 发短音 /æ/。', '闭音节短音规律不清。'),
  Q('q0104', 'k01', 'fill', 1, '写出字母表 G 后面的字母（大写）：____', [], 'H', '字母顺序 …F、G、H、I…。', '字母顺序不熟。'),
  Q('q0105', 'k01', 'choice', 2, 'pig 中字母 i 的发音是（ ）', ['/aɪ/', '/ɪ/', '/iː/', '/e/'], '/ɪ/', '闭音节中 i 发短音 /ɪ/。', '长短元音混淆。'),
  // k02 颜色数字
  Q('q0201', 'k02', 'choice', 1, '“红色”的英语是（ ）', ['blue', 'red', 'green', 'black'], 'red', 'red 是红色。', '颜色词混淆。'),
  Q('q0202', 'k02', 'fill', 1, '写出数字 15 的英语单词：____', [], 'fifteen', '15 是 fifteen。', 'teen 与 ty 混淆。'),
  Q('q0203', 'k02', 'choice', 2, '—What colour is it? —It’s ____.', ['an apple', 'yellow', 'a book', 'big'], 'yellow', '问颜色用颜色词回答。', '问答对应不清。'),
  Q('q0204', 'k02', 'choice', 2, '下面数字单词拼写正确的是（ ）', ['twenteen', 'twenty', 'twety', 'twentee'], 'twenty', '20 是 twenty。', '数字拼写不熟。'),
  Q('q0205', 'k02', 'solve', 3, '用英语写出算式结果：thirteen + seven = ____（写单词）', [], 'twenty', '13+7=20，twenty。', '数字听读转换弱。'),
  // k03 家庭身体
  Q('q0301', 'k03', 'choice', 1, '“母亲”的英语是（ ）', ['father', 'mother', 'sister', 'brother'], 'mother', 'mother 是母亲。', '家庭成员词混淆。'),
  Q('q0302', 'k03', 'choice', 1, 'We see with our ____.', ['ears', 'eyes', 'nose', 'mouth'], 'eyes', '用眼睛看。', '身体部位功能对应不清。'),
  Q('q0303', 'k03', 'fill', 2, 'foot 的复数形式是____。', [], 'feet', 'foot 复数不规则：feet。', '不规则复数没记。'),
  Q('q0304', 'k03', 'choice', 2, '—Who is that man? —He is my ____.', ['mother', 'father', 'sister', 'grandmother'], 'father', 'man 是男性，父亲 father。', '性别与称谓对应错。'),
  Q('q0305', 'k03', 'solve', 2, '用英语介绍你的妈妈（一句话）。', [], 'This is my mother.', '介绍家人用 This is my…。', '句型 This is 不熟。'),
  // k04 动物食物
  Q('q0401', 'k04', 'choice', 1, '“大象”的英语是（ ）', ['monkey', 'elephant', 'duck', 'pig'], 'elephant', 'elephant 是大象。', '动物词混淆。'),
  Q('q0402', 'k04', 'choice', 1, 'I would like some ____.', ['rice', 'cat', 'book', 'desk'], 'rice', 'would like 后接想要的食物，rice 是米饭。', '词类判断错。'),
  Q('q0403', 'k04', 'fill', 2, '写出“面包”的英语单词：____', [], 'bread', 'bread 是面包，不可数。', '食物词拼写不熟。'),
  Q('q0404', 'k04', 'choice', 2, '—Do you like bananas? —____', ['Yes, I do.', 'Yes, I am.', 'Yes, it is.', 'No, I am not.'], 'Yes, I do.', 'Do you…? 用 Yes, I do. 回答。', '助动词问答不对应。'),
  Q('q0405', 'k04', 'choice', 3, '下面哪组都是食物？', ['egg, milk, cake', 'dog, cat, bird', 'red, blue, green', 'book, pen, ruler'], 'egg, milk, cake', 'egg、milk、cake 都是食物。', '词汇类别不清。'),
  // k05 be动词
  Q('q0501', 'k05', 'choice', 1, 'I ____ a student.', ['am', 'is', 'are', 'be'], 'am', 'I 用 am。', 'be 动词搭配不清。'),
  Q('q0502', 'k05', 'choice', 1, 'They ____ my friends.', ['am', 'is', 'are', 'be'], 'are', 'They 是复数，用 are。', '单复数判断错。'),
  Q('q0503', 'k05', 'fill', 2, 'She ____ a teacher.（填 be 动词）', [], 'is', 'She 是第三人称单数，用 is。', '他她它用 is 没记住。'),
  Q('q0504', 'k05', 'choice', 2, 'My brother and I ____ at home.', ['am', 'is', 'are', 'be'], 'are', '主语是两个人（复数），用 are。', '并列主语单复数判断错。'),
  Q('q0505', 'k05', 'choice', 3, '____ you happy today?', ['Am', 'Is', 'Are', 'Be'], 'Are', 'you 用 are，疑问句 Are you…?。', '疑问句 be 动词位置错。'),
];

questions.push(
  // k06 代词
  Q('q0601', 'k06', 'choice', 1, 'This is ____ book.（我的）', ['I', 'my', 'me', 'mine'], 'my', '名词 book 前用形容词性物主代词 my。', '主格与物主代词混淆。'),
  Q('q0602', 'k06', 'choice', 2, '____ is my sister. Her name is Lily.', ['She', 'Her', 'Hers', 'He'], 'She', '句首作主语用主格 She。', '主格宾格位置不清。'),
  Q('q0603', 'k06', 'fill', 2, 'Please give the pen to ____.（他，宾格）', [], 'him', '介词 to 后用宾格 him。', '介词后用主格的错误。'),
  Q('q0604', 'k06', 'choice', 2, '—Is this your bag? —Yes, it’s ____ bag.', ['my', 'I', 'me', 'mine'], 'my', 'bag 前用 my。', '物主代词用法不清。'),
  Q('q0605', 'k06', 'choice', 3, 'Tom and ____ are good friends.（我）', ['me', 'I', 'my', 'mine'], 'I', '作主语用主格 I，且 I 放在并列主语后面。', '并列主语用宾格的口语错误。'),
  // k07 一般现在时
  Q('q0701', 'k07', 'choice', 1, 'He ____ to school every day.', ['go', 'goes', 'going', 'gone'], 'goes', '第三人称单数动词加 -es：goes。', '三单加 s 规则缺失。'),
  Q('q0702', 'k07', 'choice', 2, 'They ____ football on Sundays.', ['plays', 'play', 'playing', 'played'], 'play', 'They 是复数，用动词原形 play。', '复数主语也加 s。'),
  Q('q0703', 'k07', 'fill', 2, 'She ____（watch）TV every evening.', [], 'watches', 'watch 以 ch 结尾，三单加 -es。', '三单拼写规则不清。'),
  Q('q0704', 'k07', 'choice', 3, 'My mother ____ breakfast at 7 every morning.', ['cook', 'cooks', 'cooking', 'cooked'], 'cooks', '主语单数，every morning 表经常，用 cooks。', '时态标志词判断弱。'),
  Q('q0705', 'k07', 'choice', 3, '表示他不喜欢苹果，下面句子正确的是（ ）', ['He don’t like apples.', 'He doesn’t likes apples.', 'He doesn’t like apples.', 'He not like apples.'], 'He doesn’t like apples.', '三单否定用 doesn’t + 动词原形。', 'doesn’t 后动词仍加 s。'),
  // k08 现在进行时
  Q('q0801', 'k08', 'choice', 1, 'Look! The bird ____.', ['sing', 'sings', 'is singing', 'sang'], 'is singing', 'Look! 表正在发生，用 is singing。', '进行时标志词不清。'),
  Q('q0802', 'k08', 'fill', 2, 'They are ____（run）in the park.', [], 'running', 'run 是重读闭音节，双写 n 加 ing。', '双写规则缺失。'),
  Q('q0803', 'k08', 'choice', 2, 'She is ____ a letter now.', ['write', 'writes', 'writing', 'wrote'], 'writing', 'write 去 e 加 ing：writing。', '去 e 规则不清。'),
  Q('q0804', 'k08', 'choice', 3, '—What are you doing? —I ____ my homework.', ['do', 'am doing', 'does', 'did'], 'am doing', '问正在做什么，用现在进行时回答。', '问答时态不一致。'),
  Q('q0805', 'k08', 'choice', 3, '表示他正在游泳，下面句子正确的是（ ）', ['He is swiming.', 'He is swimming.', 'He swimming.', 'He are swimming.'], 'He is swimming.', 'swim 双写 m，He 用 is。', '双写与 be 动词双重错误。'),
  // k09 一般过去时
  Q('q0901', 'k09', 'choice', 1, 'I ____ to the zoo yesterday.', ['go', 'goes', 'went', 'going'], 'went', 'yesterday 表过去，go 的过去式是 went。', '不规则过去式没记。'),
  Q('q0902', 'k09', 'fill', 2, 'She ____（buy）a new dress last week.', [], 'bought', 'buy 的过去式是 bought。', '不规则动词积累少。'),
  Q('q0903', 'k09', 'choice', 2, 'They ____ football last Sunday.', ['play', 'plays', 'played', 'playing'], 'played', 'last Sunday 表过去，play 加 -ed。', '过去时标志词不清。'),
  Q('q0904', 'k09', 'choice', 3, '—Did you see a film yesterday? —____', ['Yes, I did.', 'Yes, I do.', 'Yes, I am.', 'Yes, I saw.'], 'Yes, I did.', 'Did you…? 用 Yes, I did. 回答。', '助动词问答不对应。'),
  Q('q0905', 'k09', 'choice', 3, '表示他昨天没去学校，下面句子正确的是（ ）', ['He didn’t went to school.', 'He didn’t go to school.', 'He not go to school.', 'He doesn’t went to school.'], 'He didn’t go to school.', 'didn’t 后接动词原形 go。', '否定句动词仍用过去式。'),
  // k10 一般将来时
  Q('q1001', 'k10', 'choice', 1, 'We ____ visit my grandparents tomorrow.', ['are going to', 'is going to', 'am going to', 'goes to'], 'are going to', 'We 用 are，tomorrow 表将来。', 'be 动词与主语不一致。'),
  Q('q1002', 'k10', 'fill', 2, 'He will ____（come）next week.', [], 'come', 'will 后接动词原形。', 'will 后动词加 s 的错误。'),
  Q('q1003', 'k10', 'choice', 2, '—What are you going to do this weekend? —____', ['I went fishing.', 'I am going to play football.', 'I play football yesterday.', 'I am playing football now.'], 'I am going to play football.', '问将来计划，用 be going to 回答。', '问答时态不一致。'),
  Q('q1004', 'k10', 'choice', 3, '表示她打算买一本书，下面句子正确的是（ ）', ['She is going to buys a book.', 'She is going to buy a book.', 'She going to buy a book.', 'She is go to buy a book.'], 'She is going to buy a book.', 'be going to + 动词原形。', '将来时结构不完整。'),
  Q('q1005', 'k10', 'solve', 3, '用 be going to 写一句话：我明天打算去图书馆。', [], 'I am going to go to the library tomorrow.', 'I am going to + 动词原形 + tomorrow。', '将来时结构或时间词位置错。'),
  // k11 名词单复数
  Q('q1101', 'k11', 'choice', 1, 'There are three ____ on the desk.', ['book', 'books', 'bookes', 'a book'], 'books', 'three 后用复数 books。', '数量词后单复数不清。'),
  Q('q1102', 'k11', 'fill', 2, '写出 box 的复数形式：____', [], 'boxes', 'x 结尾加 -es。', '复数拼写规则不清。'),
  Q('q1103', 'k11', 'choice', 2, '下面哪个是不可数名词？', ['apple', 'water', 'dog', 'pen'], 'water', 'water 不可数，没有复数。', '可数不可数混淆。'),
  Q('q1104', 'k11', 'choice', 3, 'Two ____ are playing in the park.', ['child', 'childs', 'children', 'childes'], 'children', 'child 复数不规则：children。', '不规则复数没记。'),
  Q('q1105', 'k11', 'choice', 3, 'I would like ____ milk.', ['a', 'two', 'some', 'many'], 'some', 'milk 不可数，用 some。', '不可数名词前用量词错误。'),
  // k12 介词
  Q('q1201', 'k12', 'choice', 1, 'The cat is ____ the box.（在里面）', ['in', 'on', 'under', 'behind'], 'in', '在里面用 in。', '方位介词混淆。'),
  Q('q1202', 'k12', 'fill', 1, 'The book is ____ the desk.（在桌面上）', [], 'on', '在表面上用 on。', 'in/on 区别不清。'),
  Q('q1203', 'k12', 'choice', 2, '—Where is my ball? —It’s ____ the chair.（在椅子下面）', ['on', 'under', 'in', 'at'], 'under', '在下面用 under。', '方位词对应错。'),
  Q('q1204', 'k12', 'choice', 2, 'We go to school ____ 7:30.', ['in', 'on', 'at', 'under'], 'at', '具体时刻用 at。', '时间介词混淆。'),
  Q('q1205', 'k12', 'choice', 3, '表示狗在门后面，下面句子正确的是（ ）', ['The dog is behind the door.', 'The dog is behind in door.', 'The dog behind the door.', 'The dog is behind of the door.'], 'The dog is behind the door.', 'behind 后直接跟名词，句子要有 be 动词。', '介词短语结构错误。'),
);

questions.push(
  // k13 疑问句
  Q('q1301', 'k13', 'choice', 1, '—____ is your name? —My name is Tom.', ['Where', 'What', 'Who', 'When'], 'What', '问名字用 What。', '疑问词功能混淆。'),
  Q('q1302', 'k13', 'choice', 1, '—____ is the library? —It’s near the school.', ['What', 'Where', 'Who', 'How many'], 'Where', '问地点用 Where。', '疑问词与答语不对应。'),
  Q('q1303', 'k13', 'fill', 2, '—____ apples do you have? —Five.', [], 'How many', '问可数数量用 How many。', 'How many/much 混淆。'),
  Q('q1304', 'k13', 'choice', 2, '—____ is that girl? —She is my sister.', ['What', 'Where', 'Who', 'When'], 'Who', '问人用 Who。', 'Who/What 混淆。'),
  Q('q1305', 'k13', 'choice', 3, '—____ is the dress? —It’s 80 yuan.', ['How many', 'How much', 'How old', 'How tall'], 'How much', '问价格用 How much。', '价格问法不清。'),
  // k14 比较级最高级
  Q('q1401', 'k14', 'choice', 1, 'Tom is ____ than Mike.', ['tall', 'taller', 'tallest', 'more tall'], 'taller', 'than 前用比较级 taller。', '比较级标志 than 不清。'),
  Q('q1402', 'k14', 'fill', 2, '写出 big 的比较级：____', [], 'bigger', '重读闭音节双写 g 加 -er。', '双写规则缺失。'),
  Q('q1403', 'k14', 'choice', 2, 'She is the ____ student in our class.', ['good', 'better', 'best', 'gooder'], 'best', '三者以上用最高级，good 的最高级是 best。', '不规则比较级没记。'),
  Q('q1404', 'k14', 'choice', 3, 'This book is ____ than that one.', ['interesting', 'more interesting', 'most interesting', 'interestinger'], 'more interesting', '长形容词比较级用 more。', '长词加 er 的错误。'),
  Q('q1405', 'k14', 'choice', 3, '表示他比我高，下面句子正确的是（ ）', ['He is more taller than me.', 'He is taller than me.', 'He is tallest than me.', 'He is tall than me.'], 'He is taller than me.', '比较级不能 more 与 -er 连用。', '比较级双重标记。'),
  // k15 情态动词
  Q('q1501', 'k15', 'choice', 1, 'I can ____ English songs.', ['sings', 'sing', 'singing', 'sang'], 'sing', 'can 后接动词原形。', '情态动词后动词形式错。'),
  Q('q1502', 'k15', 'choice', 2, 'You ____ stop when the light is red.', ['can', 'must', 'may', 'would'], 'must', '红灯必须停，用 must。', '情态动词含义混淆。'),
  Q('q1503', 'k15', 'fill', 2, 'He can ____（swim）very well.', [], 'swim', 'can + 动词原形 swim。', 'can 后加 ing 的错误。'),
  Q('q1504', 'k15', 'choice', 3, '—Can you play the piano? —____', ['Yes, I can.', 'Yes, I am.', 'Yes, I do.', 'Yes, I play.'], 'Yes, I can.', 'Can you…? 用 Yes, I can. 回答。', '问答助动词不对应。'),
  Q('q1505', 'k15', 'choice', 3, '表示她会跳舞，下面句子正确的是（ ）', ['She cans dance.', 'She can dances.', 'She can dance.', 'She can to dance.'], 'She can dance.', 'can 不随主语变化，后接原形。', 'can 加 s 的错误。'),
  // k16 时间日期
  Q('q1601', 'k16', 'choice', 1, 'We have English ____ Monday.', ['in', 'on', 'at', 'under'], 'on', '星期前用 on。', '时间介词混淆。'),
  Q('q1602', 'k16', 'fill', 2, 'My birthday is ____ May.（填介词）', [], 'in', '月份前用 in。', '月份介词不清。'),
  Q('q1603', 'k16', 'choice', 2, '—What time is it? —____', ['It’s Monday.', 'It’s 8:00.', 'It’s May.', 'It’s sunny.'], 'It’s 8:00.', '问时刻用时刻回答。', '时间问答不对应。'),
  Q('q1604', 'k16', 'choice', 2, '—What day is it today? —____', ['It’s 9:00.', 'It’s Friday.', 'It’s June.', 'It’s hot.'], 'It’s Friday.', '问星期用星期回答。', 'day/time 混淆。'),
  Q('q1605', 'k16', 'choice', 3, 'Children’s Day is ____ June 1st.', ['in', 'on', 'at', 'to'], 'on', '具体日期前用 on。', '具体日期介词错。'),
  // k17 学校生活
  Q('q1701', 'k17', 'choice', 1, '“数学”的英语是（ ）', ['music', 'maths', 'art', 'science'], 'maths', 'maths 是数学。', '科目词混淆（music/music形近）。'),
  Q('q1702', 'k17', 'choice', 1, 'We have PE ____ Fridays.', ['in', 'on', 'at', 'to'], 'on', '星期复数表每逢周五，仍用 on。', '星期介词不清。'),
  Q('q1703', 'k17', 'fill', 2, 'I ____ up at 6:30 every morning.（起床，填动词）', [], 'get', 'get up 是起床。', '日常活动短语不熟。'),
  Q('q1704', 'k17', 'choice', 2, '—What do you have on Tuesdays? —____', ['I have maths and English.', 'I am a student.', 'It’s sunny.', 'I like apples.'], 'I have maths and English.', '问课表用科目回答。', '问答对应不清。'),
  Q('q1705', 'k17', 'solve', 3, '用英语写一句你的日常活动（用一般现在时）。', [], 'I do my homework after school every day.', '日常活动用一般现在时。', '时态或短语搭配错。'),
  // k18 天气季节
  Q('q1801', 'k18', 'choice', 1, 'It’s ____ today. Let’s fly a kite.', ['rainy', 'windy', 'snowy', 'cloudy'], 'windy', '有风才能放风筝，windy。', '天气词与活动对应不清。'),
  Q('q1802', 'k18', 'choice', 1, '—What’s the weather like? —____', ['It’s sunny.', 'It’s Monday.', 'I’m fine.', 'It’s a book.'], 'It’s sunny.', '问天气用天气词回答。', '天气问答不对应。'),
  Q('q1803', 'k18', 'fill', 2, '写出“冬天”的英语单词：____', [], 'winter', 'winter 是冬天。', '季节词拼写不熟。'),
  Q('q1804', 'k18', 'choice', 2, 'It is hot ____ summer.', ['on', 'at', 'in', 'to'], 'in', '季节前用 in。', '季节介词错。'),
  Q('q1805', 'k18', 'choice', 3, '下面搭配合理的是（ ）', ['snowy — make a snowman', 'rainy — swim in the river', 'hot — wear a coat', 'cold — eat ice cream outside'], 'snowy — make a snowman', '下雪天堆雪人合理。', '天气与活动逻辑不清。'),
  // k19 阅读理解（自研短文）
  Q('q1901', 'k19', 'choice', 2, 'Read: Lily is 11. She likes music. She plays the piano every day. How old is Lily?', ['10', '11', '12', '13'], '11', '短文第一句：Lily is 11。', '细节定位失败。'),
  Q('q1902', 'k19', 'choice', 2, 'Read: Tom went to the park yesterday. He played football with his friends. When did Tom go to the park?', ['today', 'tomorrow', 'yesterday', 'next week'], 'yesterday', '短文说 yesterday。', '时间标志词定位失败。'),
  Q('q1903', 'k19', 'choice', 3, 'Read: It is rainy today. Amy can’t play outside. She reads books at home. Why can’t Amy play outside?', ['She is ill.', 'It is rainy.', 'She has homework.', 'It is cold.'], 'It is rainy.', '因为下雨不能出去玩。', '因果推断超出原文。'),
  Q('q1904', 'k19', 'fill', 3, 'Read: Ben has a dog. Its name is Coco. Coco is white and small. What colour is Coco? ____', [], 'white', '短文：Coco is white and small。', '细节定位失败。'),
  Q('q1905', 'k19', 'choice', 3, 'Read: Next Sunday, we are going to plant trees. We will meet at the school gate at 8:00. The passage is about ____.', ['a past trip', 'a plan for next Sunday', 'a birthday party', 'a football game'], 'a plan for next Sunday', 'next Sunday + be going to 表将来计划。', '时态标志判断错。'),
  // k20 写作
  Q('q2001', 'k20', 'choice', 1, '自我介绍开头最合适的是（ ）', ['Hello! I’m Li Hua.', 'Goodbye!', 'Thank you.', 'See you.'], 'Hello! I’m Li Hua.', '介绍自己先打招呼报姓名。', '交际用语混淆。'),
  Q('q2002', 'k20', 'choice', 2, '写日常活动应主要用（ ）', ['一般过去时', '一般现在时', '一般将来时', '现在进行时'], '一般现在时', '经常性活动用一般现在时。', '时态选择与文体不匹配。'),
  Q('q2003', 'k20', 'fill', 2, '补全句子：I ____（like）playing football.', [], 'like', 'I 后用动词原形 like。', '主谓一致错误。'),
  Q('q2004', 'k20', 'choice', 3, '下面句子书写正确的是（ ）', ['i am from china.', 'I am from China.', 'I Am From China', 'i Am from china'], 'I am from China.', '句首大写，专有名词 China 大写，句末句号。', '大小写标点规则不清。'),
  Q('q2005', 'k20', 'solve', 3, '用两句话介绍自己（姓名、年龄或爱好）。', [], 'Hello! I’m Wang Fang. I am 12 years old. I like reading books.', '含姓名年龄爱好，句子完整。', '句子成分残缺或时态错。'),
);

const probes = [
  PR('p0101', 'k01', '字母 D 的小写是（ ）', ['b', 'd', 'p', 'q'], 'd', '选b说明b/d镜像混淆。'),
  PR('p0102', 'k01', 'bed 中 e 的发音是（ ）', ['/iː/', '/e/', '/æ/', '/aɪ/'], '/e/', '选/iː/说明闭音节短音规律不清。'),
  PR('p0201', 'k02', '“蓝色”的英语是（ ）', ['red', 'blue', 'black', 'brown'], 'blue', '选black/brown说明b开头颜色词混淆。'),
  PR('p0202', 'k02', '数字 13 的英语是（ ）', ['thirty', 'thirteen', 'three', 'thirty-three'], 'thirteen', '选thirty说明teen/ty混淆。'),
  PR('p0301', 'k03', '“哥哥/弟弟”的英语是（ ）', ['sister', 'brother', 'father', 'mother'], 'brother', '选sister说明性别称谓混淆。'),
  PR('p0302', 'k03', 'We hear with our ____.', ['eyes', 'ears', 'mouth', 'hands'], 'ears', '选错说明身体部位功能对应不清。'),
  PR('p0401', 'k04', '“鱼”的英语是（ ）', ['bird', 'fish', 'duck', 'cat'], 'fish', '选错说明动物词混淆。'),
  PR('p0402', 'k04', 'I like ____.（苹果）', ['apples', 'apple', 'an apples', 'a apples'], 'apples', '选apple说明泛指喜好用复数不清。'),
  PR('p0501', 'k05', 'He ____ my friend.', ['am', 'is', 'are', 'be'], 'is', '选are说明单复数判断错。'),
  PR('p0502', 'k05', 'You ____ a good student.', ['am', 'is', 'are', 'be'], 'are', '选is说明you用are没记住。'),
  PR('p0601', 'k06', '____ name is Jack.（他的）', ['He', 'His', 'Him', 'Her'], 'His', '选He说明物主代词与主格混淆。'),
  PR('p0602', 'k06', 'This is ____ teacher.（我们的）', ['we', 'our', 'us', 'ours'], 'our', '选we说明名词前要用物主代词不清。'),
  PR('p0701', 'k07', 'She ____ up at 6 every day.', ['get', 'gets', 'getting', 'got'], 'gets', '选get说明三单加s规则缺失。'),
  PR('p0702', 'k07', 'I ____ to school by bus every day.', ['goes', 'go', 'going', 'went'], 'go', '选goes说明I后动词原形不清。'),
  PR('p0801', 'k08', 'Listen! She ____.', ['sing', 'sings', 'is singing', 'sang'], 'is singing', '选sings说明进行时标志词不清。'),
  PR('p0802', 'k08', 'We are ____（swim）now.', ['swiming', 'swimming', 'swims', 'swam'], 'swimming', '选swiming说明双写规则缺失。'),
  PR('p0901', 'k09', 'I ____ a film last night.', ['see', 'saw', 'sees', 'seeing'], 'saw', '选see说明过去时标志与不规则动词不清。'),
  PR('p0902', 'k09', 'He ____ his homework yesterday.', ['do', 'did', 'does', 'doing'], 'did', '选do说明过去时意识缺失。'),
  PR('p1001', 'k10', 'I ____ visit Beijing next year.', ['am going to', 'is going to', 'went to', 'goes to'], 'am going to', '选is说明be动词与主语不一致。'),
  PR('p1002', 'k10', 'She will ____ tomorrow.', ['comes', 'come', 'coming', 'came'], 'come', '选comes说明will后原形不清。'),
  PR('p1101', 'k11', 'Five ____ are in the classroom.', ['boy', 'boys', 'boyes', 'a boy'], 'boys', '选boy说明数量词后复数不清。'),
  PR('p1102', 'k11', '下面哪个词没有复数形式？', ['egg', 'rice', 'apple', 'box'], 'rice', '选错说明不可数名词不清。'),
  PR('p1201', 'k12', 'The pen is ____ the pencil box.（在里面）', ['on', 'in', 'under', 'behind'], 'in', '选on说明in/on区别不清。'),
  PR('p1202', 'k12', 'My school is ____ my home.（在附近）', ['near', 'under', 'in', 'on'], 'near', '选错说明方位介词混淆。'),
  PR('p1301', 'k13', '—____ are you? —I’m fine.', ['What', 'How', 'Where', 'Who'], 'How', '选What说明疑问词功能混淆。'),
  PR('p1302', 'k13', '—____ do you go to school? —By bus.', ['What', 'How', 'Where', 'When'], 'How', '选错说明交通方式问法不清。'),
  PR('p1401', 'k14', 'My bag is ____ than yours.', ['big', 'bigger', 'biggest', 'more big'], 'bigger', '选big说明than前用比较级不清。'),
  PR('p1402', 'k14', 'He is the ____ boy in the class.', ['tall', 'taller', 'tallest', 'more tall'], 'tallest', '选taller说明最高级用法不清。'),
  PR('p1501', 'k15', 'Birds can ____.', ['flies', 'fly', 'flying', 'flew'], 'fly', '选flies说明can后原形不清。'),
  PR('p1502', 'k15', 'You should ____ to bed early.', ['goes', 'go', 'going', 'went'], 'go', '选错说明should后原形不清。'),
  PR('p1601', 'k16', 'We go to school ____ the morning.', ['on', 'in', 'at', 'to'], 'in', '选at说明in the morning固定搭配不清。'),
  PR('p1602', 'k16', 'The party is ____ Sunday.', ['in', 'on', 'at', 'under'], 'on', '选in说明星期介词错。'),
  PR('p1701', 'k17', '“音乐”的英语是（ ）', ['maths', 'music', 'art', 'PE'], 'music', '选maths说明形近科目词混淆。'),
  PR('p1702', 'k17', 'I ____ my homework after dinner.', ['do', 'does', 'doing', 'did yesterday'], 'do', '选does说明主谓一致不清。'),
  PR('p1801', 'k18', 'It’s ____. Take an umbrella.', ['sunny', 'rainy', 'windy', 'snowy'], 'rainy', '选错说明天气词与情境对应不清。'),
  PR('p1802', 'k18', 'Flowers come out in ____.', ['spring', 'winter', 'autumn', 'summer holiday'], 'spring', '选错说明季节特征不清。'),
  PR('p1901', 'k19', '阅读细节题的正确做法是（ ）', ['凭印象选', '回原文定位关键词', '选最长的', '选第一个'], '回原文定位关键词', '选凭印象说明阅读方法缺失。'),
  PR('p1902', 'k19', '看到 yesterday、last night，时态多为（ ）', ['将来时', '过去时', '进行时', '一般现在时'], '过去时', '选错说明时态标志词不清。'),
  PR('p2001', 'k20', '介绍爱好可以说（ ）', ['I like reading.', 'I am reading yesterday.', 'I likes reading.', 'Me like reading.'], 'I like reading.', '选I likes说明主谓一致错误。'),
  PR('p2002', 'k20', '英文句子开头字母要（ ）', ['小写', '大写', '随便', '加引号'], '大写', '选小写说明书写规范不清。'),
];

const deepdiveNodes = [
  DD('d01', '闭音节短元音', 'cat /æ/，bed /e/，pig /ɪ/，dog /ɒ/，bus /ʌ/', '辅音+元音+辅音的音节中，元音发短音。', '元音被后面的辅音“关住”，发音短促。', 'map 中 a 读 /æ/，与 cake 中 a 读 /eɪ/ 不同。', '以为元音字母永远读字母本身的音。', 'k01'),
  DD('d02', 'be动词搭配', 'I am; he/she/it is; you/we/they are', 'be 动词随主语变化。', '主语单复数和人称决定 be 的形式。', 'She is a teacher. They are students.', 'you 是单数时也用 are，不是 is。', 'k05'),
  DD('d03', '第三人称单数加s', 'He/She/It + 动词-s/-es', '一般现在时主语为三单时动词的变化。', '英语用动词词尾标记主语是第三人称单数。', 'He goes to school. She watches TV.', '否定句 doesn’t 后动词要还原：doesn’t like。', 'k07'),
  DD('d04', '现在进行时', 'am/is/are + 动词-ing', '表示正在发生的动作。', 'be 表现在，-ing 表动作进行中，两部分缺一不可。', 'Look! He is running.', '漏掉 be 动词，或 run 不双写。', 'k08'),
  DD('d05', '一般过去时', '主语 + 动词过去式；didn’t + 动词原形', '表示过去发生的动作。', '时间在过去，动词要用过去式；助动词 did 已表过去，后面动词还原。', 'I went to the zoo yesterday. He didn’t go.', 'didn’t 后仍用过去式 went。', 'k09'),
  DD('d06', '一般将来时', 'be going to / will + 动词原形', '表示将要发生的事。', 'be going to 强调计划，will 强调意愿或预测，后面都接原形。', 'We are going to plant trees tomorrow.', 'be going to 后动词加 s。', 'k10'),
  DD('d07', '可数与不可数名词', '可数：one apple, two apples；不可数：some water/rice', '名词能否用数词直接计数。', '不可数名词没有复数，要用 some、a glass of 等计量。', 'some milk 对，two milks 错。', '给 water、rice 加 s。', 'k11'),
  DD('d08', 'How many 与 How much', 'How many + 可数复数；How much + 不可数/价格', '问数量的两种问法。', '可数名词能数个数用 many，不可数和价格用 much。', 'How many apples? How much is the dress?', '问价格用 How many。', 'k13'),
  DD('d09', '比较级与最高级', '比较级 + than；the + 最高级', '形容词的等级变化。', '两者比用比较级，三者以上比用最高级且前加 the。', 'Tom is taller than Mike. She is the tallest.', 'more 与 -er 连用：more taller 错。', 'k14'),
  DD('d10', '情态动词后接原形', 'can/must/should + 动词原形', '情态动词的共同规则。', '情态动词本身不变形，意义由它承担，后面动词用原形。', 'She can dance. You must stop.', '给 can 加 s：She cans dance 错。', 'k15'),
];

export const PRIMARY_ENGLISH = {
  subject: '英语', stage: '小学', knowledgePoints, questions, probes, deepdiveNodes,
};
