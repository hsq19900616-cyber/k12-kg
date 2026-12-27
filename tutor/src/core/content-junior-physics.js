// 初中物理题库（八年级上下册 + 九年级全一册，人教版目录对齐）：力学、电学、光学、热学计算为重。
// 合法说明：仅对齐人教版教材目录（年级/学期/单元），知识点讲解、题目、探针、深挖节点均为自研，
// 不复制教材原文、插图与课后题。结构：{subject, stage, knowledgePoints, questions, probes, deepdiveNodes}。
// choice 题 answer 为选项原文；fill/solve 题 options 为空数组、answer 为参考答案。
// deepdiveNodes 正文 [[节点id|显示文字]] 为可点击深挖引用。

export const JUNIOR_PHYSICS = {
  "subject": "物理",
  "stage": "初中",
  "knowledgePoints": [
    {
      "id": "jp-motion",
      "name": "机械运动与参照物",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第一章 机械运动",
      "prerequisites": [],
      "summary": "物体位置随时间的变化叫机械运动；判断运动还是静止必须先选参照物，运动和静止是相对的。",
      "formula": "相对静止：两物体速度大小、方向都相同",
      "examFreq": 3
    },
    {
      "id": "jp-speed",
      "name": "速度与平均速度",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第一章 机械运动",
      "prerequisites": [
        "jp-motion"
      ],
      "summary": "速度表示运动快慢，v=s/t；平均速度等于总路程除以总时间，不能把各段速度简单平均。",
      "formula": "v = s / t；平均速度 = 总路程 / 总时间",
      "examFreq": 5
    },
    {
      "id": "jp-sound",
      "name": "声现象",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第二章 声现象",
      "prerequisites": [],
      "summary": "声音由振动产生、靠介质传播，真空不能传声；音调由频率决定，响度由振幅决定，音色区分发声体。",
      "formula": "声速（15℃空气）≈ 340 m/s；s = v·t（回声测距取一半）",
      "examFreq": 4
    },
    {
      "id": "jp-state",
      "name": "物态变化",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第三章 物态变化",
      "prerequisites": [],
      "summary": "熔化、汽化、升华吸热；凝固、液化、凝华放热。晶体熔化时温度不变，沸腾时温度不变。",
      "formula": "吸热：熔化/汽化/升华；放热：凝固/液化/凝华",
      "examFreq": 4
    },
    {
      "id": "jp-light-reflect",
      "name": "光的反射与平面镜成像",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第四章 光现象",
      "prerequisites": [],
      "summary": "反射定律：反射角等于入射角；平面镜成等大、正立的虚像，像与物关于镜面对称。",
      "formula": "反射角 = 入射角；像距 = 物距",
      "examFreq": 5
    },
    {
      "id": "jp-lens",
      "name": "光的折射与透镜成像",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第五章 透镜及其应用",
      "prerequisites": [
        "jp-light-reflect"
      ],
      "summary": "光从空气斜射入水中折射角小于入射角；凸透镜成像规律由物距与一倍、二倍焦距的关系决定。",
      "formula": "u>2f 缩小实像；f<u<2f 放大实像；u<f 放大虚像",
      "examFreq": 5
    },
    {
      "id": "jp-density",
      "name": "质量与密度",
      "grade": "八年级",
      "semester": "上学期",
      "unit": "第六章 质量与密度",
      "prerequisites": [],
      "summary": "质量是物体所含物质的多少，不随位置形状状态改变；密度是物质的特性，ρ=m/V。",
      "formula": "ρ = m / V（1 g/cm³ = 1000 kg/m³）",
      "examFreq": 5
    },
    {
      "id": "jp-force",
      "name": "力、弹力、重力与摩擦力",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第七章 力",
      "prerequisites": [],
      "summary": "力是物体对物体的作用，能改变形状和运动状态；重力 G=mg；滑动摩擦力与压力和接触面粗糙程度有关。",
      "formula": "G = m·g（g 取 10 N/kg）",
      "examFreq": 5
    },
    {
      "id": "jp-newton",
      "name": "运动和力：牛顿第一定律与二力平衡",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第八章 运动和力",
      "prerequisites": [
        "jp-force"
      ],
      "summary": "一切物体都有惯性；不受力或受平衡力时保持静止或匀速直线运动；二力平衡需同体、等大、反向、共线。",
      "formula": "平衡状态：静止或匀速直线运动，合力为零",
      "examFreq": 5
    },
    {
      "id": "jp-pressure",
      "name": "压强",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第九章 压强",
      "prerequisites": [
        "jp-force"
      ],
      "summary": "压强表示压力作用效果，p=F/S；增大压强可增大压力或减小受力面积。",
      "formula": "p = F / S（1 Pa = 1 N/m²）",
      "examFreq": 5
    },
    {
      "id": "jp-liquid-pressure",
      "name": "液体压强与大气压强",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第九章 压强",
      "prerequisites": [
        "jp-pressure",
        "jp-density"
      ],
      "summary": "液体压强随深度增加、与液体密度有关，p=ρgh；标准大气压约 1.01×10⁵ Pa，能托起约 76 cm 水银柱。",
      "formula": "p = ρ·g·h；1 标准大气压 ≈ 1.01×10⁵ Pa",
      "examFreq": 5
    },
    {
      "id": "jp-buoyancy",
      "name": "浮力",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第十章 浮力",
      "prerequisites": [
        "jp-liquid-pressure"
      ],
      "summary": "浮力大小等于排开液体所受重力（阿基米德原理）；漂浮时浮力等于物重。",
      "formula": "F浮 = ρ液·g·V排；漂浮/悬浮时 F浮 = G",
      "examFreq": 5
    },
    {
      "id": "jp-work-power",
      "name": "功和功率",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第十一章 功和机械能",
      "prerequisites": [
        "jp-force"
      ],
      "summary": "功等于力与沿力方向移动距离的乘积；功率表示做功快慢，P=W/t。",
      "formula": "W = F·s；P = W / t = F·v",
      "examFreq": 5
    },
    {
      "id": "jp-energy",
      "name": "动能、势能与机械能转化",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第十一章 功和机械能",
      "prerequisites": [
        "jp-work-power"
      ],
      "summary": "动能与质量和速度有关，重力势能与质量和高度有关；只有动能势能转化时机械能守恒。",
      "formula": "机械能 = 动能 + 势能",
      "examFreq": 4
    },
    {
      "id": "jp-lever",
      "name": "杠杆",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第十二章 简单机械",
      "prerequisites": [
        "jp-force"
      ],
      "summary": "杠杆平衡条件：动力×动力臂=阻力×阻力臂；力臂是支点到力的作用线的垂直距离。",
      "formula": "F₁·L₁ = F₂·L₂",
      "examFreq": 5
    },
    {
      "id": "jp-pulley",
      "name": "滑轮与机械效率",
      "grade": "八年级",
      "semester": "下学期",
      "unit": "第十二章 简单机械",
      "prerequisites": [
        "jp-lever",
        "jp-work-power"
      ],
      "summary": "定滑轮不省力可改变方向，动滑轮省一半力；机械效率等于有用功与总功之比，永远小于 1。",
      "formula": "η = W有用 / W总；动滑轮 F = G/2（不计摩擦与轮重）",
      "examFreq": 5
    },
    {
      "id": "jp-heat",
      "name": "内能、比热容与热量计算",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十三章 内能",
      "prerequisites": [],
      "summary": "内能与温度有关；比热容是物质特性，水的比热容大；热量 Q=cmΔt。",
      "formula": "Q = c·m·Δt；c水 = 4.2×10³ J/(kg·℃)",
      "examFreq": 5
    },
    {
      "id": "jp-heat-engine",
      "name": "热机与热值",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十四章 内能的利用",
      "prerequisites": [
        "jp-heat"
      ],
      "summary": "热机把内能转化为机械能，四冲程中只有做功冲程对外做功；燃料完全燃烧放热 Q=mq。",
      "formula": "Q放 = m·q；热机效率 η = W有用 / Q放",
      "examFreq": 4
    },
    {
      "id": "jp-circuit",
      "name": "电流和电路",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十五章 电流和电路",
      "prerequisites": [],
      "summary": "电流由电荷定向移动形成；串联电流处处相等，并联干路电流等于各支路电流之和。",
      "formula": "串联 I=I₁=I₂；并联 I=I₁+I₂",
      "examFreq": 5
    },
    {
      "id": "jp-voltage-resistance",
      "name": "电压与电阻",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十六章 电压 电阻",
      "prerequisites": [
        "jp-circuit"
      ],
      "summary": "电压是形成电流的原因；电阻与材料、长度、横截面积和温度有关，滑动变阻器靠改变接入长度调阻。",
      "formula": "串联 U=U₁+U₂；并联 U=U₁=U₂",
      "examFreq": 5
    },
    {
      "id": "jp-ohm",
      "name": "欧姆定律",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十七章 欧姆定律",
      "prerequisites": [
        "jp-voltage-resistance"
      ],
      "summary": "导体中的电流跟电压成正比、跟电阻成反比；串联分压、并联分流。",
      "formula": "I = U / R；串联 R=R₁+R₂；并联 1/R=1/R₁+1/R₂",
      "examFreq": 5
    },
    {
      "id": "jp-electric-power",
      "name": "电功率与焦耳定律",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十八章 电功率",
      "prerequisites": [
        "jp-ohm"
      ],
      "summary": "电功率表示电流做功快慢，P=UI；电热 Q=I²Rt；额定功率是正常工作时的功率。",
      "formula": "P = U·I = I²R = U²/R；W = P·t；Q = I²·R·t",
      "examFreq": 5
    },
    {
      "id": "jp-home-electricity",
      "name": "生活用电与安全用电",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第十九章 生活用电",
      "prerequisites": [
        "jp-electric-power"
      ],
      "summary": "家庭电路电压 220 V，各用电器并联；保险丝在电流过大时熔断；不接触低压带电体、不靠近高压带电体。",
      "formula": "家庭电路 220 V；总功率过大或短路使电流过大",
      "examFreq": 4
    },
    {
      "id": "jp-magnetism",
      "name": "电与磁",
      "grade": "九年级",
      "semester": "全一册",
      "unit": "第二十章 电与磁",
      "prerequisites": [
        "jp-circuit"
      ],
      "summary": "电流周围存在磁场（奥斯特实验）；通电导体在磁场中受力是电动机原理，电磁感应是发电机原理。",
      "formula": "电动机：通电受力；发电机：电磁感应",
      "examFreq": 4
    }
  ],
  "questions": [
    {
      "id": "jp-motion-q1",
      "kpId": "jp-motion",
      "type": "choice",
      "difficulty": 1,
      "stem": "坐在行驶列车里的乘客，以列车为参照物，他是（　）",
      "options": [
        "运动的",
        "静止的",
        "先运动后静止",
        "无法判断"
      ],
      "answer": "静止的",
      "explanation": "乘客与列车位置不变，以列车为参照物是静止的。",
      "rootCauseHint": "先问选谁当参照物，再看位置变没变。"
    },
    {
      "id": "jp-motion-q2",
      "kpId": "jp-motion",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列现象中，属于机械运动的是（　）",
      "options": [
        "冰雪融化",
        "种子发芽",
        "月亮绕地球转",
        "铁钉生锈"
      ],
      "answer": "月亮绕地球转",
      "explanation": "机械运动是位置的变化，月亮绕地球转位置在变；其余是物态、生命、化学变化。",
      "rootCauseHint": "机械运动只看位置变不变。"
    },
    {
      "id": "jp-motion-q3",
      "kpId": "jp-motion",
      "type": "choice",
      "difficulty": 2,
      "stem": "两架加油机在空中给同一架飞机加油时保持相对静止，说明它们（　）",
      "options": [
        "速度都为零",
        "速度大小和方向相同",
        "相对地面静止",
        "距离在变大"
      ],
      "answer": "速度大小和方向相同",
      "explanation": "相对静止要求速度大小、方向都相同，不要求对地静止。",
      "rootCauseHint": "相对静止≠对地静止。"
    },
    {
      "id": "jp-motion-q4",
      "kpId": "jp-motion",
      "type": "fill",
      "difficulty": 2,
      "stem": "判断物体运动还是静止，要先选一个物体作为____，运动和静止是____的。",
      "options": [],
      "answer": "参照物；相对",
      "explanation": "参照物不同，结论可以不同，所以运动和静止是相对的。",
      "rootCauseHint": "两个空：参照物、相对。"
    },
    {
      "id": "jp-motion-q5",
      "kpId": "jp-motion",
      "type": "solve",
      "difficulty": 3,
      "stem": "小明乘电梯上楼，电梯 10 s 上升 30 m。以地面为参照物小明是运动的还是静止的？电梯上升的平均速度是多少？",
      "options": [],
      "answer": "运动的；v=s/t=30 m/10 s=3 m/s",
      "explanation": "小明相对地面位置改变，是运动的；平均速度 v=s/t=30/10=3 m/s。",
      "rootCauseHint": "参照物选地面；速度用路程除时间。"
    },
    {
      "id": "jp-speed-q1",
      "kpId": "jp-speed",
      "type": "choice",
      "difficulty": 1,
      "stem": "一辆车 2 h 行驶 120 km，它的平均速度是（　）",
      "options": [
        "240 km/h",
        "60 km/h",
        "120 km/h",
        "30 km/h"
      ],
      "answer": "60 km/h",
      "explanation": "v=s/t=120 km/2 h=60 km/h。",
      "rootCauseHint": "速度=路程÷时间，别乘反。"
    },
    {
      "id": "jp-speed-q2",
      "kpId": "jp-speed",
      "type": "choice",
      "difficulty": 2,
      "stem": "72 km/h 等于多少 m/s？（　）",
      "options": [
        "72 m/s",
        "20 m/s",
        "25.9 m/s",
        "7.2 m/s"
      ],
      "answer": "20 m/s",
      "explanation": "72 km/h=72÷3.6=20 m/s。",
      "rootCauseHint": "km/h 换 m/s 除以 3.6。"
    },
    {
      "id": "jp-speed-q3",
      "kpId": "jp-speed",
      "type": "choice",
      "difficulty": 3,
      "stem": "一物体前一半路程速度 4 m/s、后一半路程速度 6 m/s，全程平均速度是（　）",
      "options": [
        "5 m/s",
        "4.8 m/s",
        "10 m/s",
        "2.4 m/s"
      ],
      "answer": "4.8 m/s",
      "explanation": "设半程 s，总时间 s/4+s/6=5s/12，平均速度=2s÷(5s/12)=4.8 m/s。",
      "rootCauseHint": "平均速度不能把两个速度直接平均，要总路程除总时间。"
    },
    {
      "id": "jp-speed-q4",
      "kpId": "jp-speed",
      "type": "fill",
      "difficulty": 2,
      "stem": "小红跑 100 m 用 20 s，她的平均速度是____ m/s，合____ km/h。",
      "options": [],
      "answer": "5；18",
      "explanation": "v=100/20=5 m/s；5×3.6=18 km/h。",
      "rootCauseHint": "m/s 换 km/h 乘 3.6。"
    },
    {
      "id": "jp-speed-q5",
      "kpId": "jp-speed",
      "type": "solve",
      "difficulty": 3,
      "stem": "一列火车长 200 m，以 20 m/s 匀速通过长 800 m 的隧道，全部通过需要多少秒？",
      "options": [],
      "answer": "(800+200)/20=50 s",
      "explanation": "全部通过走的路程=隧道长+车长=1000 m，t=s/v=1000/20=50 s。",
      "rootCauseHint": "过隧道路程要加车长。"
    },
    {
      "id": "jp-sound-q1",
      "kpId": "jp-sound",
      "type": "choice",
      "difficulty": 1,
      "stem": "声音在下列介质中传播最快的是（　）",
      "options": [
        "空气",
        "水",
        "钢铁",
        "真空"
      ],
      "answer": "钢铁",
      "explanation": "一般固体传声最快，液体次之，气体最慢，真空不能传声。",
      "rootCauseHint": "固>液>气，真空不传声。"
    },
    {
      "id": "jp-sound-q2",
      "kpId": "jp-sound",
      "type": "choice",
      "difficulty": 2,
      "stem": "调节收音机音量旋钮，改变的是声音的（　）",
      "options": [
        "音调",
        "响度",
        "音色",
        "传播速度"
      ],
      "answer": "响度",
      "explanation": "音量大小是响度，由振幅决定。",
      "rootCauseHint": "音量=响度；高低=音调。"
    },
    {
      "id": "jp-sound-q3",
      "kpId": "jp-sound",
      "type": "choice",
      "difficulty": 2,
      "stem": "能分辨出是钢琴还是小提琴的声音，靠的是（　）",
      "options": [
        "音调",
        "响度",
        "音色",
        "频率"
      ],
      "answer": "音色",
      "explanation": "不同发声体音色不同，靠音色辨别。",
      "rootCauseHint": "辨别发声体靠音色。"
    },
    {
      "id": "jp-sound-q4",
      "kpId": "jp-sound",
      "type": "fill",
      "difficulty": 2,
      "stem": "声音是由物体____产生的，15℃ 时空气中声速约为____ m/s。",
      "options": [],
      "answer": "振动；340",
      "explanation": "发声体都在振动；15℃ 空气声速约 340 m/s。",
      "rootCauseHint": "振动产生声音。"
    },
    {
      "id": "jp-sound-q5",
      "kpId": "jp-sound",
      "type": "solve",
      "difficulty": 3,
      "stem": "对着山崖喊话，2 s 后听到回声（声速取 340 m/s），人离山崖多远？",
      "options": [],
      "answer": "340×2÷2=340 m",
      "explanation": "声音往返路程 340×2=680 m，单程距离 680÷2=340 m。",
      "rootCauseHint": "回声测距要除以 2。"
    },
    {
      "id": "jp-state-q1",
      "kpId": "jp-state",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列物态变化中，属于液化的是（　）",
      "options": [
        "冰雪融化",
        "露珠形成",
        "湿衣服晾干",
        "樟脑丸变小"
      ],
      "answer": "露珠形成",
      "explanation": "露是水蒸气遇冷变成小水滴，是液化。",
      "rootCauseHint": "气变液叫液化。"
    },
    {
      "id": "jp-state-q2",
      "kpId": "jp-state",
      "type": "choice",
      "difficulty": 2,
      "stem": "晶体熔化过程中（　）",
      "options": [
        "温度不断升高",
        "温度保持不变，吸热",
        "温度保持不变，放热",
        "不吸热也不放热"
      ],
      "answer": "温度保持不变，吸热",
      "explanation": "晶体熔化吸热但温度保持熔点不变。",
      "rootCauseHint": "熔化吸热、温度不变。"
    },
    {
      "id": "jp-state-q3",
      "kpId": "jp-state",
      "type": "choice",
      "difficulty": 2,
      "stem": "冬天窗玻璃内侧出现冰花，这是（　）",
      "options": [
        "凝固",
        "凝华",
        "液化",
        "升华"
      ],
      "answer": "凝华",
      "explanation": "室内水蒸气遇冷直接变成小冰晶，是凝华。",
      "rootCauseHint": "气直接变固叫凝华。"
    },
    {
      "id": "jp-state-q4",
      "kpId": "jp-state",
      "type": "fill",
      "difficulty": 2,
      "stem": "水沸腾时温度____（填“升高/不变”），需要____（填“吸热/放热”）。",
      "options": [],
      "answer": "不变；吸热",
      "explanation": "沸腾时吸热但温度保持沸点不变。",
      "rootCauseHint": "沸腾两特点：吸热、温度不变。"
    },
    {
      "id": "jp-state-q5",
      "kpId": "jp-state",
      "type": "solve",
      "difficulty": 3,
      "stem": "把一杯水放进冰箱冷冻室，水结冰属于什么物态变化？是吸热还是放热？生活中再举一个同类例子。",
      "options": [],
      "answer": "凝固，放热；如冬天湖面结冰",
      "explanation": "液态水变固态冰是凝固，凝固放热；湖面结冰、铁水铸成铁锅都是凝固。",
      "rootCauseHint": "液变固叫凝固、放热。"
    },
    {
      "id": "jp-light-reflect-q1",
      "kpId": "jp-light-reflect",
      "type": "choice",
      "difficulty": 1,
      "stem": "一束光与镜面成 30° 角射到平面镜上，反射角是（　）",
      "options": [
        "30°",
        "60°",
        "90°",
        "15°"
      ],
      "answer": "60°",
      "explanation": "入射角是入射光线与法线的夹角=90°−30°=60°，反射角等于入射角 60°。",
      "rootCauseHint": "入射角对法线量，不对镜面量。"
    },
    {
      "id": "jp-light-reflect-q2",
      "kpId": "jp-light-reflect",
      "type": "choice",
      "difficulty": 2,
      "stem": "人在平面镜前 2 m 处，像与人的距离是（　）",
      "options": [
        "2 m",
        "4 m",
        "1 m",
        "无法确定"
      ],
      "answer": "4 m",
      "explanation": "像距等于物距 2 m，像与人相距 2+2=4 m。",
      "rootCauseHint": "像距=物距，人像距离是两倍。"
    },
    {
      "id": "jp-light-reflect-q3",
      "kpId": "jp-light-reflect",
      "type": "choice",
      "difficulty": 2,
      "stem": "平面镜所成的像是（　）",
      "options": [
        "放大实像",
        "等大虚像",
        "缩小实像",
        "等大实像"
      ],
      "answer": "等大虚像",
      "explanation": "平面镜成等大、正立的虚像。",
      "rootCauseHint": "平面镜：等大、正立、虚像。"
    },
    {
      "id": "jp-light-reflect-q4",
      "kpId": "jp-light-reflect",
      "type": "fill",
      "difficulty": 2,
      "stem": "光的反射中，反射光线、入射光线和____在同一平面内，反射角____入射角。",
      "options": [],
      "answer": "法线；等于",
      "explanation": "这是光的反射定律的内容。",
      "rootCauseHint": "三线共面、两角相等。"
    },
    {
      "id": "jp-light-reflect-q5",
      "kpId": "jp-light-reflect",
      "type": "solve",
      "difficulty": 3,
      "stem": "小明身高 1.7 m 站在平面镜前 1.5 m 处，他的像高多少？他向镜走近 0.5 m，像的大小变不变？像离他多远？",
      "options": [],
      "answer": "像高 1.7 m；大小不变；像离他 2 m",
      "explanation": "平面镜成等大像，像高 1.7 m，与距离无关；走近后物距 1 m，像距 1 m，像离他 2 m。",
      "rootCauseHint": "像大小只由物体大小决定。"
    },
    {
      "id": "jp-lens-q1",
      "kpId": "jp-lens",
      "type": "choice",
      "difficulty": 1,
      "stem": "照相机镜头成像的特点是（　）",
      "options": [
        "倒立缩小实像",
        "正立放大虚像",
        "倒立放大实像",
        "正立等大虚像"
      ],
      "answer": "倒立缩小实像",
      "explanation": "照相机物距大于二倍焦距，成倒立缩小实像。",
      "rootCauseHint": "照相机：u>2f，缩小实像。"
    },
    {
      "id": "jp-lens-q2",
      "kpId": "jp-lens",
      "type": "choice",
      "difficulty": 2,
      "stem": "凸透镜焦距 10 cm，物体放在距透镜 15 cm 处，成（　）",
      "options": [
        "倒立缩小实像",
        "倒立放大实像",
        "正立放大虚像",
        "不成像"
      ],
      "answer": "倒立放大实像",
      "explanation": "f<u<2f（10<15<20），成倒立放大实像，投影仪就是这个原理。",
      "rootCauseHint": "先比物距和 f、2f。"
    },
    {
      "id": "jp-lens-q3",
      "kpId": "jp-lens",
      "type": "choice",
      "difficulty": 2,
      "stem": "用放大镜看字，字应放在凸透镜的（　）",
      "options": [
        "一倍焦距以内",
        "一倍到二倍焦距之间",
        "二倍焦距以外",
        "焦点上"
      ],
      "answer": "一倍焦距以内",
      "explanation": "u<f 时成正立放大虚像，放大镜正是这样用。",
      "rootCauseHint": "放大镜：u<f 虚像。"
    },
    {
      "id": "jp-lens-q4",
      "kpId": "jp-lens",
      "type": "fill",
      "difficulty": 2,
      "stem": "光从空气斜射入水中时，折射角____入射角；池水看起来比实际____（填“深/浅”）。",
      "options": [],
      "answer": "小于；浅",
      "explanation": "光从空气进入水折射角变小；池底反射光折射后看起来位置升高，池水显得浅。",
      "rootCauseHint": "空气进水，角变小。"
    },
    {
      "id": "jp-lens-q5",
      "kpId": "jp-lens",
      "type": "solve",
      "difficulty": 3,
      "stem": "凸透镜焦距 8 cm。蜡烛放在距透镜 20 cm 处成什么像？移到 12 cm 处呢？移到 5 cm 处呢？",
      "options": [],
      "answer": "20 cm：倒立缩小实像；12 cm：倒立放大实像；5 cm：正立放大虚像",
      "explanation": "2f=16 cm。20>16 缩小实像；8<12<16 放大实像；5<8 放大虚像。",
      "rootCauseHint": "三段物距对应三种像。"
    },
    {
      "id": "jp-density-q1",
      "kpId": "jp-density",
      "type": "choice",
      "difficulty": 1,
      "stem": "一瓶水喝掉一半，剩下水的密度（　）",
      "options": [
        "变小",
        "不变",
        "变大",
        "无法判断"
      ],
      "answer": "不变",
      "explanation": "密度是物质特性，与质量体积多少无关。",
      "rootCauseHint": "密度不随多少改变。"
    },
    {
      "id": "jp-density-q2",
      "kpId": "jp-density",
      "type": "choice",
      "difficulty": 2,
      "stem": "体积相同的铁块和木块，铁块质量大，说明铁的（　）",
      "options": [
        "密度大",
        "体积大",
        "硬度大",
        "熔点高"
      ],
      "answer": "密度大",
      "explanation": "同体积比质量，质量大密度大。",
      "rootCauseHint": "同体积，质量大密度大。"
    },
    {
      "id": "jp-density-q3",
      "kpId": "jp-density",
      "type": "choice",
      "difficulty": 3,
      "stem": "质量 54 g、体积 20 cm³ 的金属块密度是（　）",
      "options": [
        "2.7 g/cm³",
        "0.37 g/cm³",
        "1080 g/cm³",
        "27 g/cm³"
      ],
      "answer": "2.7 g/cm³",
      "explanation": "ρ=m/V=54/20=2.7 g/cm³，是铝。",
      "rootCauseHint": "密度=质量÷体积。"
    },
    {
      "id": "jp-density-q4",
      "kpId": "jp-density",
      "type": "fill",
      "difficulty": 2,
      "stem": "水的密度是____ kg/m³，表示 1 m³ 水的质量是____ kg。",
      "options": [],
      "answer": "1000；1000",
      "explanation": "ρ水=1.0×10³ kg/m³，即每立方米水 1000 kg。",
      "rootCauseHint": "1 g/cm³=1000 kg/m³。"
    },
    {
      "id": "jp-density-q5",
      "kpId": "jp-density",
      "type": "solve",
      "difficulty": 3,
      "stem": "一个空瓶质量 200 g，装满水后总质量 700 g。瓶的容积是多少？（ρ水=1 g/cm³）",
      "options": [],
      "answer": "水的质量 500 g，容积 V=m/ρ=500 cm³",
      "explanation": "水质量=700−200=500 g，V=500÷1=500 cm³。",
      "rootCauseHint": "先求水质量，再用密度求体积。"
    },
    {
      "id": "jp-force-q1",
      "kpId": "jp-force",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列关于力的说法正确的是（　）",
      "options": [
        "力可以离开物体单独存在",
        "力能改变物体运动状态",
        "只有一个物体也能产生力",
        "力只改变形状"
      ],
      "answer": "力能改变物体运动状态",
      "explanation": "力是物体对物体的作用，能改变形状和运动状态。",
      "rootCauseHint": "力必有施力、受力两个物体。"
    },
    {
      "id": "jp-force-q2",
      "kpId": "jp-force",
      "type": "choice",
      "difficulty": 2,
      "stem": "质量 5 kg 的物体所受重力是（g 取 10 N/kg）（　）",
      "options": [
        "5 N",
        "50 N",
        "0.5 N",
        "500 N"
      ],
      "answer": "50 N",
      "explanation": "G=mg=5×10=50 N。",
      "rootCauseHint": "重力=质量×g。"
    },
    {
      "id": "jp-force-q3",
      "kpId": "jp-force",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列做法中，增大摩擦的是（　）",
      "options": [
        "给轴承加润滑油",
        "鞋底做花纹",
        "用滚动代替滑动",
        "气垫船喷气"
      ],
      "answer": "鞋底做花纹",
      "explanation": "花纹使接触面更粗糙，增大摩擦；其余都是减小摩擦。",
      "rootCauseHint": "粗糙增大摩擦，光滑减小。"
    },
    {
      "id": "jp-force-q4",
      "kpId": "jp-force",
      "type": "fill",
      "difficulty": 2,
      "stem": "弹簧测力计的原理是：在弹性限度内，弹簧的____与所受拉力成正比。",
      "options": [],
      "answer": "伸长量",
      "explanation": "伸长量与拉力成正比，所以能用伸长量表示力的大小。",
      "rootCauseHint": "伸长量，不是长度。"
    },
    {
      "id": "jp-force-q5",
      "kpId": "jp-force",
      "type": "solve",
      "difficulty": 3,
      "stem": "一个物体质量 2 kg 静止在水平桌面上，它对桌面的压力是多少？（g 取 10 N/kg）",
      "options": [],
      "answer": "压力等于重力 G=mg=2×10=20 N",
      "explanation": "水平面上压力大小等于重力，20 N。",
      "rootCauseHint": "水平面压力=重力。"
    },
    {
      "id": "jp-newton-q1",
      "kpId": "jp-newton",
      "type": "choice",
      "difficulty": 1,
      "stem": "汽车急刹车时乘客向前倾，是因为乘客（　）",
      "options": [
        "受到向前的力",
        "具有惯性",
        "受到惯性力",
        "重力变大"
      ],
      "answer": "具有惯性",
      "explanation": "乘客保持原来向前运动的状态，是惯性现象；惯性不是力。",
      "rootCauseHint": "惯性不是力，不能说受惯性力。"
    },
    {
      "id": "jp-newton-q2",
      "kpId": "jp-newton",
      "type": "choice",
      "difficulty": 2,
      "stem": "物体受平衡力作用时（　）",
      "options": [
        "一定静止",
        "一定匀速直线运动",
        "静止或匀速直线运动",
        "运动状态一定改变"
      ],
      "answer": "静止或匀速直线运动",
      "explanation": "受平衡力合力为零，运动状态不变：静止或匀速直线运动。",
      "rootCauseHint": "平衡=状态不变，两种都可能。"
    },
    {
      "id": "jp-newton-q3",
      "kpId": "jp-newton",
      "type": "choice",
      "difficulty": 2,
      "stem": "书静止在桌面上，与书的重力相平衡的力是（　）",
      "options": [
        "书对桌面的压力",
        "桌面对书的支持力",
        "桌子的重力",
        "地面对桌子的支持力"
      ],
      "answer": "桌面对书的支持力",
      "explanation": "重力与支持力同体（书）、等大、反向、共线，是平衡力。",
      "rootCauseHint": "平衡力作用在同一物体上。"
    },
    {
      "id": "jp-newton-q4",
      "kpId": "jp-newton",
      "type": "fill",
      "difficulty": 2,
      "stem": "牛顿第一定律指出：一切物体在没有受到力作用时，总保持____状态或____状态。",
      "options": [],
      "answer": "静止；匀速直线运动",
      "explanation": "这是牛顿第一定律（惯性定律）的内容。",
      "rootCauseHint": "不受力，状态不变。"
    },
    {
      "id": "jp-newton-q5",
      "kpId": "jp-newton",
      "type": "solve",
      "difficulty": 3,
      "stem": "用 10 N 水平推力推木箱，木箱匀速直线运动，摩擦力多大？推力增大到 15 N 时木箱将怎样运动？",
      "options": [],
      "answer": "摩擦力 10 N；加速运动（推力大于摩擦力）",
      "explanation": "匀速时推力与摩擦力平衡，摩擦力 10 N；推力 15 N 大于摩擦力，合力向前，木箱加速。",
      "rootCauseHint": "匀速=二力平衡。"
    },
    {
      "id": "jp-pressure-q1",
      "kpId": "jp-pressure",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列做法中，减小压强的是（　）",
      "options": [
        "菜刀磨锋利",
        "书包带做宽",
        "钉子做尖",
        "压路机碾子很重"
      ],
      "answer": "书包带做宽",
      "explanation": "书包带做宽增大受力面积，减小压强。",
      "rootCauseHint": "面积大，压强小。"
    },
    {
      "id": "jp-pressure-q2",
      "kpId": "jp-pressure",
      "type": "choice",
      "difficulty": 2,
      "stem": "重 600 N 的人双脚站立，脚与地面总接触面积 0.04 m²，对地面压强是（　）",
      "options": [
        "15000 Pa",
        "24000 Pa",
        "1500 Pa",
        "600 Pa"
      ],
      "answer": "15000 Pa",
      "explanation": "p=F/S=600/0.04=15000 Pa。",
      "rootCauseHint": "压强=压力÷面积。"
    },
    {
      "id": "jp-pressure-q3",
      "kpId": "jp-pressure",
      "type": "choice",
      "difficulty": 3,
      "stem": "一块砖平放、侧放、立放在水平地面上，对地面压强最大的是（　）",
      "options": [
        "平放",
        "侧放",
        "立放",
        "一样大"
      ],
      "answer": "立放",
      "explanation": "压力相同（等于重力），立放接触面积最小，压强最大。",
      "rootCauseHint": "压力同，面积小压强大。"
    },
    {
      "id": "jp-pressure-q4",
      "kpId": "jp-pressure",
      "type": "fill",
      "difficulty": 2,
      "stem": "压强的国际单位是____，1 Pa=1 ____。",
      "options": [],
      "answer": "帕斯卡（Pa）；N/m²",
      "explanation": "压强单位帕斯卡，1 Pa=1 N/m²。",
      "rootCauseHint": "Pa 就是 N/m²。"
    },
    {
      "id": "jp-pressure-q5",
      "kpId": "jp-pressure",
      "type": "solve",
      "difficulty": 3,
      "stem": "一头大象质量 3000 kg，每只脚掌面积 0.06 m²，四脚站立时对地面压强多大？（g 取 10 N/kg）",
      "options": [],
      "answer": "F=G=30000 N，S=0.24 m²，p=30000/0.24=125000 Pa",
      "explanation": "重力 3000×10=30000 N；总面积 4×0.06=0.24 m²；p=125000 Pa。",
      "rootCauseHint": "四只脚面积要相加。"
    },
    {
      "id": "jp-liquid-pressure-q1",
      "kpId": "jp-liquid-pressure",
      "type": "choice",
      "difficulty": 1,
      "stem": "潜水员下潜越深，感到胸口越闷，是因为（　）",
      "options": [
        "水温降低",
        "液体压强随深度增大",
        "浮力变大",
        "大气压变大"
      ],
      "answer": "液体压强随深度增大",
      "explanation": "液体压强 p=ρgh，深度越大压强越大。",
      "rootCauseHint": "越深压强越大。"
    },
    {
      "id": "jp-liquid-pressure-q2",
      "kpId": "jp-liquid-pressure",
      "type": "choice",
      "difficulty": 2,
      "stem": "标准大气压能托起的水银柱高度约（　）",
      "options": [
        "76 cm",
        "10.3 cm",
        "760 cm",
        "1 m"
      ],
      "answer": "76 cm",
      "explanation": "托里拆利实验中标准大气压托起约 76 cm 水银柱。",
      "rootCauseHint": "76 cm 水银柱。"
    },
    {
      "id": "jp-liquid-pressure-q3",
      "kpId": "jp-liquid-pressure",
      "type": "choice",
      "difficulty": 3,
      "stem": "水深 10 m 处水的压强约（ρ水=1000 kg/m³，g 取 10 N/kg）（　）",
      "options": [
        "10⁵ Pa",
        "10⁴ Pa",
        "10³ Pa",
        "10⁶ Pa"
      ],
      "answer": "10⁵ Pa",
      "explanation": "p=ρgh=1000×10×10=10⁵ Pa，约一个大气压。",
      "rootCauseHint": "p=ρgh，h 是深度。"
    },
    {
      "id": "jp-liquid-pressure-q4",
      "kpId": "jp-liquid-pressure",
      "type": "fill",
      "difficulty": 2,
      "stem": "连通器里装同种液体静止时，各容器中液面总是____的。",
      "options": [],
      "answer": "相平（等高）",
      "explanation": "连通器原理：同种液体静止时液面相平，茶壶、船闸都用它。",
      "rootCauseHint": "连通器液面相平。"
    },
    {
      "id": "jp-liquid-pressure-q5",
      "kpId": "jp-liquid-pressure",
      "type": "solve",
      "difficulty": 3,
      "stem": "一个容器中水深 0.5 m，容器底面积 0.02 m²。水对容器底的压强和压力各是多少？（g 取 10 N/kg）",
      "options": [],
      "answer": "p=ρgh=1000×10×0.5=5000 Pa；F=pS=5000×0.02=100 N",
      "explanation": "先用 p=ρgh 求压强，再用 F=pS 求压力。",
      "rootCauseHint": "液体先压强后压力。"
    },
    {
      "id": "jp-buoyancy-q1",
      "kpId": "jp-buoyancy",
      "type": "choice",
      "difficulty": 1,
      "stem": "轮船从长江驶入大海（海水密度大），船身将（　）",
      "options": [
        "下沉一些",
        "上浮一些",
        "不变",
        "无法判断"
      ],
      "answer": "上浮一些",
      "explanation": "漂浮浮力等于重力不变，ρ液变大，V排变小，船上浮一些。",
      "rootCauseHint": "漂浮浮力=重力，先定浮力。"
    },
    {
      "id": "jp-buoyancy-q2",
      "kpId": "jp-buoyancy",
      "type": "choice",
      "difficulty": 2,
      "stem": "体积 0.01 m³ 的物体浸没在水中，所受浮力是（g 取 10 N/kg）（　）",
      "options": [
        "10 N",
        "100 N",
        "1000 N",
        "1 N"
      ],
      "answer": "100 N",
      "explanation": "F浮=ρ水gV排=1000×10×0.01=100 N。",
      "rootCauseHint": "浮力=ρ液gV排。"
    },
    {
      "id": "jp-buoyancy-q3",
      "kpId": "jp-buoyancy",
      "type": "choice",
      "difficulty": 3,
      "stem": "同一物体分别漂浮在水和酒精中（ρ水>ρ酒精），所受浮力（　）",
      "options": [
        "在水中大",
        "在酒精中大",
        "一样大",
        "无法比较"
      ],
      "answer": "一样大",
      "explanation": "两种情况都漂浮，浮力都等于物重，一样大。",
      "rootCauseHint": "漂浮时浮力只看物重。"
    },
    {
      "id": "jp-buoyancy-q4",
      "kpId": "jp-buoyancy",
      "type": "fill",
      "difficulty": 2,
      "stem": "阿基米德原理：浸在液体中的物体所受浮力，大小等于它____的液体所受的重力。",
      "options": [],
      "answer": "排开",
      "explanation": "F浮=G排=ρ液gV排。",
      "rootCauseHint": "排开二字是关键。"
    },
    {
      "id": "jp-buoyancy-q5",
      "kpId": "jp-buoyancy",
      "type": "solve",
      "difficulty": 3,
      "stem": "木块重 5 N，漂浮在水面上，排开水的体积是多少？（ρ水=1000 kg/m³，g 取 10 N/kg）",
      "options": [],
      "answer": "F浮=G=5 N，V排=F浮/(ρ水g)=5/10000=5×10⁻⁴ m³",
      "explanation": "漂浮浮力等于重力 5 N，再由 F浮=ρgV排 解出 V排=0.0005 m³。",
      "rootCauseHint": "漂浮先 F浮=G。"
    },
    {
      "id": "jp-work-power-q1",
      "kpId": "jp-work-power",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列情况中，人对物体做功的是（　）",
      "options": [
        "提着水桶水平匀速走",
        "把箱子从地面搬到桌上",
        "举着杠铃静止不动",
        "推墙墙不动"
      ],
      "answer": "把箱子从地面搬到桌上",
      "explanation": "搬箱子有力且沿力方向移动了距离，做功；其余或无距离或力与距离垂直。",
      "rootCauseHint": "做功两要素：力、沿力方向的距离。"
    },
    {
      "id": "jp-work-power-q2",
      "kpId": "jp-work-power",
      "type": "choice",
      "difficulty": 2,
      "stem": "用 50 N 的力水平推箱子移动 4 m，推力做功（　）",
      "options": [
        "12.5 J",
        "200 J",
        "54 J",
        "0 J"
      ],
      "answer": "200 J",
      "explanation": "W=Fs=50×4=200 J。",
      "rootCauseHint": "功=力×距离。"
    },
    {
      "id": "jp-work-power-q3",
      "kpId": "jp-work-power",
      "type": "choice",
      "difficulty": 2,
      "stem": "功率 100 W 表示（　）",
      "options": [
        "1 s 做功 100 J",
        "做功 100 J",
        "1 s 做功 100 N",
        "做功快慢与时间无关"
      ],
      "answer": "1 s 做功 100 J",
      "explanation": "功率是单位时间做的功，100 W 即每秒做功 100 J。",
      "rootCauseHint": "功率看每秒做多少功。"
    },
    {
      "id": "jp-work-power-q4",
      "kpId": "jp-work-power",
      "type": "fill",
      "difficulty": 2,
      "stem": "起重机 10 s 内把重物提升做功 5000 J，它的功率是____ W。",
      "options": [],
      "answer": "500",
      "explanation": "P=W/t=5000/10=500 W。",
      "rootCauseHint": "功率=功÷时间。"
    },
    {
      "id": "jp-work-power-q5",
      "kpId": "jp-work-power",
      "type": "solve",
      "difficulty": 3,
      "stem": "小明质量 50 kg，10 s 内跑上 6 m 高的楼层，他克服重力做功多少？功率多大？（g 取 10 N/kg）",
      "options": [],
      "answer": "W=Gh=500×6=3000 J；P=3000/10=300 W",
      "explanation": "重力 50×10=500 N，W=500×6=3000 J，P=3000÷10=300 W。",
      "rootCauseHint": "爬楼功=重力×高度。"
    },
    {
      "id": "jp-energy-q1",
      "kpId": "jp-energy",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列物体具有动能的是（　）",
      "options": [
        "静止在山顶的石头",
        "飞行的子弹",
        "拉开的弓",
        "被举高的重锤"
      ],
      "answer": "飞行的子弹",
      "explanation": "动能是运动物体具有的能量，飞行子弹有动能；其余是势能。",
      "rootCauseHint": "动=动能，举高/形变=势能。"
    },
    {
      "id": "jp-energy-q2",
      "kpId": "jp-energy",
      "type": "choice",
      "difficulty": 2,
      "stem": "滚摆下降时（　）",
      "options": [
        "动能减小势能增大",
        "动能增大势能减小",
        "动能势能都不变",
        "机械能增大"
      ],
      "answer": "动能增大势能减小",
      "explanation": "下降高度减小势能减小，速度增大动能增大，势能转化为动能。",
      "rootCauseHint": "下降：势能转动能。"
    },
    {
      "id": "jp-energy-q3",
      "kpId": "jp-energy",
      "type": "choice",
      "difficulty": 2,
      "stem": "同一小球从同一高度滚下，速度越大，撞击木块移动越远，说明动能与____有关（　）",
      "options": [
        "质量",
        "速度",
        "高度",
        "材料"
      ],
      "answer": "速度",
      "explanation": "质量不变、速度变大、动能变大，说明动能与速度有关。",
      "rootCauseHint": "控制变量看谁变。"
    },
    {
      "id": "jp-energy-q4",
      "kpId": "jp-energy",
      "type": "fill",
      "difficulty": 2,
      "stem": "人造卫星从近地点向远地点运动时，动能____，势能____。",
      "options": [],
      "answer": "减小；增大",
      "explanation": "远离地球高度增大势能增大，动能转化为势能而减小。",
      "rootCauseHint": "升高：动能转势能。"
    },
    {
      "id": "jp-energy-q5",
      "kpId": "jp-energy",
      "type": "solve",
      "difficulty": 3,
      "stem": "一辆洒水车匀速行驶洒水，它的动能怎样变化？为什么？",
      "options": [],
      "answer": "动能减小；速度不变但质量减小",
      "explanation": "动能与质量和速度有关，速度不变、洒水使质量减小，所以动能减小。",
      "rootCauseHint": "洒水车质量在变。"
    },
    {
      "id": "jp-lever-q1",
      "kpId": "jp-lever",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列工具中，属于省力杠杆的是（　）",
      "options": [
        "钓鱼竿",
        "镊子",
        "羊角锤",
        "筷子"
      ],
      "answer": "羊角锤",
      "explanation": "羊角锤动力臂大于阻力臂，是省力杠杆；其余费力。",
      "rootCauseHint": "动力臂长省力。"
    },
    {
      "id": "jp-lever-q2",
      "kpId": "jp-lever",
      "type": "choice",
      "difficulty": 2,
      "stem": "杠杆平衡时动力 20 N、动力臂 0.5 m、阻力臂 0.1 m，阻力是（　）",
      "options": [
        "4 N",
        "100 N",
        "10 N",
        "40 N"
      ],
      "answer": "100 N",
      "explanation": "F₂=F₁L₁/L₂=20×0.5/0.1=100 N。",
      "rootCauseHint": "F₁L₁=F₂L₂ 移项。"
    },
    {
      "id": "jp-lever-q3",
      "kpId": "jp-lever",
      "type": "choice",
      "difficulty": 2,
      "stem": "力臂是指（　）",
      "options": [
        "支点到力的作用点的距离",
        "支点到力的作用线的垂直距离",
        "杠杆的长度",
        "动力到阻力的距离"
      ],
      "answer": "支点到力的作用线的垂直距离",
      "explanation": "力臂是支点到力的作用线的垂线段长度。",
      "rootCauseHint": "力臂是垂距，不是斜距。"
    },
    {
      "id": "jp-lever-q4",
      "kpId": "jp-lever",
      "type": "fill",
      "difficulty": 2,
      "stem": "天平是____杠杆（填“省力/费力/等臂”），它的动力臂____阻力臂。",
      "options": [],
      "answer": "等臂；等于",
      "explanation": "天平两臂等长，是等臂杠杆。",
      "rootCauseHint": "天平=等臂杠杆。"
    },
    {
      "id": "jp-lever-q5",
      "kpId": "jp-lever",
      "type": "solve",
      "difficulty": 3,
      "stem": "用撬棍撬石头，动力臂 1.2 m、阻力臂 0.3 m、石头对撬棍阻力 600 N，至少用多大动力？",
      "options": [],
      "answer": "F₁=F₂L₂/L₁=600×0.3/1.2=150 N",
      "explanation": "由 F₁L₁=F₂L₂ 得 F₁=600×0.3÷1.2=150 N。",
      "rootCauseHint": "省力杠杆动力臂长。"
    },
    {
      "id": "jp-pulley-q1",
      "kpId": "jp-pulley",
      "type": "choice",
      "difficulty": 1,
      "stem": "使用定滑轮的目的是（　）",
      "options": [
        "省力",
        "省距离",
        "改变力的方向",
        "提高效率"
      ],
      "answer": "改变力的方向",
      "explanation": "定滑轮不省力不省距离，能改变拉力方向。",
      "rootCauseHint": "定滑轮只改方向。"
    },
    {
      "id": "jp-pulley-q2",
      "kpId": "jp-pulley",
      "type": "choice",
      "difficulty": 2,
      "stem": "用动滑轮匀速提升重 200 N 的物体（不计摩擦和轮重），拉力是（　）",
      "options": [
        "200 N",
        "100 N",
        "400 N",
        "50 N"
      ],
      "answer": "100 N",
      "explanation": "动滑轮省一半力，F=G/2=100 N。",
      "rootCauseHint": "动滑轮省一半力。"
    },
    {
      "id": "jp-pulley-q3",
      "kpId": "jp-pulley",
      "type": "choice",
      "difficulty": 3,
      "stem": "滑轮组机械效率 80%，有用功 400 J，总功是（　）",
      "options": [
        "320 J",
        "500 J",
        "400 J",
        "480 J"
      ],
      "answer": "500 J",
      "explanation": "η=W有用/W总，W总=400/0.8=500 J。",
      "rootCauseHint": "总功=有用功÷效率。"
    },
    {
      "id": "jp-pulley-q4",
      "kpId": "jp-pulley",
      "type": "fill",
      "difficulty": 2,
      "stem": "机械效率总____1（填“大于/等于/小于”），因为使用机械时总要做____功。",
      "options": [],
      "answer": "小于；额外",
      "explanation": "额外功不可避免，效率永远小于 1。",
      "rootCauseHint": "效率不可能到 100%。"
    },
    {
      "id": "jp-pulley-q5",
      "kpId": "jp-pulley",
      "type": "solve",
      "difficulty": 3,
      "stem": "用滑轮组把重 400 N 的物体提升 2 m，拉力做功 1000 J。机械效率是多少？",
      "options": [],
      "answer": "W有用=400×2=800 J，η=800/1000=80%",
      "explanation": "有用功=Gh=800 J，η=800÷1000=80%。",
      "rootCauseHint": "有用功是克服重力的功。"
    },
    {
      "id": "jp-heat-q1",
      "kpId": "jp-heat",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列现象中，通过热传递改变内能的是（　）",
      "options": [
        "搓手取暖",
        "钻木取火",
        "晒太阳暖和",
        "压缩空气升温"
      ],
      "answer": "晒太阳暖和",
      "explanation": "晒太阳是热辐射传热；其余是做功改变内能。",
      "rootCauseHint": "晒/烤/接触传热=热传递。"
    },
    {
      "id": "jp-heat-q2",
      "kpId": "jp-heat",
      "type": "choice",
      "difficulty": 2,
      "stem": "水的比热容大，下列应用与此有关的是（　）",
      "options": [
        "冬天用热水袋取暖",
        "沙漠昼夜温差大",
        "铁锅炒菜快",
        "冰箱制冷"
      ],
      "answer": "冬天用热水袋取暖",
      "explanation": "水比热容大，降温时放出热量多，适合取暖。",
      "rootCauseHint": "水吸放热本领强。"
    },
    {
      "id": "jp-heat-q3",
      "kpId": "jp-heat",
      "type": "choice",
      "difficulty": 3,
      "stem": "质量 2 kg 的水温度升高 10℃，吸收热量（c水=4.2×10³ J/(kg·℃)）（　）",
      "options": [
        "4.2×10³ J",
        "8.4×10⁴ J",
        "4.2×10⁴ J",
        "8.4×10³ J"
      ],
      "answer": "8.4×10⁴ J",
      "explanation": "Q=cmΔt=4.2×10³×2×10=8.4×10⁴ J。",
      "rootCauseHint": "Q=cmΔt 三个量都乘。"
    },
    {
      "id": "jp-heat-q4",
      "kpId": "jp-heat",
      "type": "fill",
      "difficulty": 2,
      "stem": "物体温度升高，内能____；内能的单位是____。",
      "options": [],
      "answer": "增大；焦耳（J）",
      "explanation": "温度越高分子运动越剧烈，内能越大；单位焦耳。",
      "rootCauseHint": "内能随温度升降。"
    },
    {
      "id": "jp-heat-q5",
      "kpId": "jp-heat",
      "type": "solve",
      "difficulty": 3,
      "stem": "把质量 1 kg、温度 20℃ 的水加热到 70℃，需要吸收多少热量？（c水=4.2×10³ J/(kg·℃)，不计热损失）",
      "options": [],
      "answer": "Q=cmΔt=4.2×10³×1×50=2.1×10⁵ J",
      "explanation": "Δt=70−20=50℃，Q=4.2×10³×1×50=210000 J。",
      "rootCauseHint": "Δt 是升高了多少，不是末温。"
    },
    {
      "id": "jp-heat-engine-q1",
      "kpId": "jp-heat-engine",
      "type": "choice",
      "difficulty": 1,
      "stem": "四冲程汽油机对外做功的冲程是（　）",
      "options": [
        "吸气冲程",
        "压缩冲程",
        "做功冲程",
        "排气冲程"
      ],
      "answer": "做功冲程",
      "explanation": "只有做功冲程燃气推动活塞对外做功。",
      "rootCauseHint": "四个冲程一个做功。"
    },
    {
      "id": "jp-heat-engine-q2",
      "kpId": "jp-heat-engine",
      "type": "choice",
      "difficulty": 2,
      "stem": "热机效率低的主要原因是（　）",
      "options": [
        "燃料热值小",
        "废气带走大量热量",
        "做功冲程太少",
        "机器太重"
      ],
      "answer": "废气带走大量热量",
      "explanation": "废气、散热、摩擦带走大部分能量，效率低。",
      "rootCauseHint": "热量大多被废气带走。"
    },
    {
      "id": "jp-heat-engine-q3",
      "kpId": "jp-heat-engine",
      "type": "choice",
      "difficulty": 3,
      "stem": "完全燃烧 0.5 kg 煤放出热量（煤热值 3×10⁷ J/kg）（　）",
      "options": [
        "1.5×10⁷ J",
        "6×10⁷ J",
        "3×10⁷ J",
        "1.5×10⁶ J"
      ],
      "answer": "1.5×10⁷ J",
      "explanation": "Q=mq=0.5×3×10⁷=1.5×10⁷ J。",
      "rootCauseHint": "放热=质量×热值。"
    },
    {
      "id": "jp-heat-engine-q4",
      "kpId": "jp-heat-engine",
      "type": "fill",
      "difficulty": 2,
      "stem": "热机工作时把____能转化为____能。",
      "options": [],
      "answer": "内；机械",
      "explanation": "燃料燃烧内能推动活塞，转化为机械能。",
      "rootCauseHint": "热机：内能变机械能。"
    },
    {
      "id": "jp-heat-engine-q5",
      "kpId": "jp-heat-engine",
      "type": "solve",
      "difficulty": 3,
      "stem": "一台热机燃烧燃料放热 2×10⁷ J，对外做有用功 6×10⁶ J，效率是多少？",
      "options": [],
      "answer": "η=6×10⁶/2×10⁷=30%",
      "explanation": "效率=有用功÷燃料放热=0.3=30%。",
      "rootCauseHint": "效率=有用÷总放热。"
    },
    {
      "id": "jp-circuit-q1",
      "kpId": "jp-circuit",
      "type": "choice",
      "difficulty": 1,
      "stem": "下列物品中，属于导体的是（　）",
      "options": [
        "橡皮",
        "塑料尺",
        "铜导线",
        "干木棒"
      ],
      "answer": "铜导线",
      "explanation": "铜容易导电是导体，其余是绝缘体。",
      "rootCauseHint": "金属一般是导体。"
    },
    {
      "id": "jp-circuit-q2",
      "kpId": "jp-circuit",
      "type": "choice",
      "difficulty": 2,
      "stem": "串联电路中各处电流的关系是（　）",
      "options": [
        "干路最大",
        "处处相等",
        "支路之和",
        "逐渐减小"
      ],
      "answer": "处处相等",
      "explanation": "串联电路电流处处相等。",
      "rootCauseHint": "串联电流等，并联电流分。"
    },
    {
      "id": "jp-circuit-q3",
      "kpId": "jp-circuit",
      "type": "choice",
      "difficulty": 3,
      "stem": "并联电路干路电流 1.2 A，一条支路 0.5 A，另一条支路电流是（　）",
      "options": [
        "1.7 A",
        "0.7 A",
        "0.5 A",
        "1.2 A"
      ],
      "answer": "0.7 A",
      "explanation": "并联干路等于支路之和，另一支路=1.2−0.5=0.7 A。",
      "rootCauseHint": "干路=支路和。"
    },
    {
      "id": "jp-circuit-q4",
      "kpId": "jp-circuit",
      "type": "fill",
      "difficulty": 2,
      "stem": "电流是电荷的____形成的；物理学规定____电荷定向移动的方向为电流方向。",
      "options": [],
      "answer": "定向移动；正",
      "explanation": "电流方向与负电荷（电子）移动方向相反。",
      "rootCauseHint": "电流方向按正电荷定。"
    },
    {
      "id": "jp-circuit-q5",
      "kpId": "jp-circuit",
      "type": "solve",
      "difficulty": 3,
      "stem": "两个灯泡并联，电流表测干路电流 0.9 A，测一支路 0.4 A。另一支路电流多大？若两灯串联电流表示数处处怎样？",
      "options": [],
      "answer": "另一支路 0.5 A；串联时电流处处相等",
      "explanation": "并联：0.9−0.4=0.5 A；串联电流处处相等。",
      "rootCauseHint": "并联减、串联等。"
    },
    {
      "id": "jp-voltage-resistance-q1",
      "kpId": "jp-voltage-resistance",
      "type": "choice",
      "difficulty": 1,
      "stem": "我国家庭电路的电压是（　）",
      "options": [
        "36 V",
        "220 V",
        "380 V",
        "1.5 V"
      ],
      "answer": "220 V",
      "explanation": "家庭电路电压 220 V；一节干电池 1.5 V。",
      "rootCauseHint": "家电 220 V。"
    },
    {
      "id": "jp-voltage-resistance-q2",
      "kpId": "jp-voltage-resistance",
      "type": "choice",
      "difficulty": 2,
      "stem": "导体的电阻大小与下列哪个因素无关（　）",
      "options": [
        "材料",
        "长度",
        "横截面积",
        "两端电压"
      ],
      "answer": "两端电压",
      "explanation": "电阻与材料、长度、横截面积、温度有关，与电压电流无关。",
      "rootCauseHint": "电阻是导体自身性质。"
    },
    {
      "id": "jp-voltage-resistance-q3",
      "kpId": "jp-voltage-resistance",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑动变阻器改变电阻靠改变接入电路中电阻丝的（　）",
      "options": [
        "材料",
        "长度",
        "横截面积",
        "温度"
      ],
      "answer": "长度",
      "explanation": "滑片移动改变接入长度，从而改变电阻。",
      "rootCauseHint": "变阻器靠改长度。"
    },
    {
      "id": "jp-voltage-resistance-q4",
      "kpId": "jp-voltage-resistance",
      "type": "fill",
      "difficulty": 2,
      "stem": "一节干电池电压____ V，对人体安全的电压不高于____ V。",
      "options": [],
      "answer": "1.5；36",
      "explanation": "干电池 1.5 V；安全电压不高于 36 V。",
      "rootCauseHint": "记住 1.5 和 36。"
    },
    {
      "id": "jp-voltage-resistance-q5",
      "kpId": "jp-voltage-resistance",
      "type": "solve",
      "difficulty": 3,
      "stem": "两灯串联，电源电压 6 V，一灯两端电压 2.5 V，另一灯电压多少？若改为并联接在 6 V 电源上，每灯电压多少？",
      "options": [],
      "answer": "串联另一灯 3.5 V；并联每灯 6 V",
      "explanation": "串联电压相加：6−2.5=3.5 V；并联各支路电压等于电源电压 6 V。",
      "rootCauseHint": "串联分压、并联等压。"
    },
    {
      "id": "jp-ohm-q1",
      "kpId": "jp-ohm",
      "type": "choice",
      "difficulty": 1,
      "stem": "电阻 10 Ω 两端电压 5 V，通过的电流是（　）",
      "options": [
        "2 A",
        "0.5 A",
        "50 A",
        "0.2 A"
      ],
      "answer": "0.5 A",
      "explanation": "I=U/R=5/10=0.5 A。",
      "rootCauseHint": "I=U/R。"
    },
    {
      "id": "jp-ohm-q2",
      "kpId": "jp-ohm",
      "type": "choice",
      "difficulty": 2,
      "stem": "关于欧姆定律，下列说法正确的是（　）",
      "options": [
        "电阻与电压成正比",
        "电流与电压成正比（电阻不变时）",
        "电阻与电流成反比",
        "电压为零时电阻为零"
      ],
      "answer": "电流与电压成正比（电阻不变时）",
      "explanation": "电阻是导体性质，不随电压电流改变；电阻不变时电流与电压成正比。",
      "rootCauseHint": "R=U/I 只是计算式。"
    },
    {
      "id": "jp-ohm-q3",
      "kpId": "jp-ohm",
      "type": "choice",
      "difficulty": 3,
      "stem": "R₁=10 Ω、R₂=20 Ω 串联接在 6 V 电源上，电路电流是（　）",
      "options": [
        "0.2 A",
        "0.6 A",
        "0.3 A",
        "1 A"
      ],
      "answer": "0.2 A",
      "explanation": "总电阻 30 Ω，I=6/30=0.2 A。",
      "rootCauseHint": "串联先加电阻。"
    },
    {
      "id": "jp-ohm-q4",
      "kpId": "jp-ohm",
      "type": "fill",
      "difficulty": 2,
      "stem": "欧姆定律公式是____；伏安法测电阻的原理是____。",
      "options": [],
      "answer": "I=U/R；R=U/I",
      "explanation": "测出电压电流，用 R=U/I 算电阻。",
      "rootCauseHint": "测电阻用 R=U/I。"
    },
    {
      "id": "jp-ohm-q5",
      "kpId": "jp-ohm",
      "type": "solve",
      "difficulty": 3,
      "stem": "R₁=6 Ω 与 R₂=3 Ω 并联接在 6 V 电源上，求干路电流。",
      "options": [],
      "answer": "I₁=1 A，I₂=2 A，干路 I=3 A",
      "explanation": "I₁=6/6=1 A，I₂=6/3=2 A，干路=1+2=3 A。",
      "rootCauseHint": "并联分开算再相加。"
    },
    {
      "id": "jp-electric-power-q1",
      "kpId": "jp-electric-power",
      "type": "choice",
      "difficulty": 1,
      "stem": "电能表上“kW·h”是下列哪个物理量的单位（　）",
      "options": [
        "功率",
        "电能（电功）",
        "电流",
        "电压"
      ],
      "answer": "电能（电功）",
      "explanation": "kW·h（度）是电能单位，1 度=3.6×10⁶ J。",
      "rootCauseHint": "度是电能不是功率。"
    },
    {
      "id": "jp-electric-power-q2",
      "kpId": "jp-electric-power",
      "type": "choice",
      "difficulty": 2,
      "stem": "灯泡标有“220 V 40 W”，正常工作时电流约（　）",
      "options": [
        "0.18 A",
        "5.5 A",
        "40 A",
        "220 A"
      ],
      "answer": "0.18 A",
      "explanation": "I=P/U=40/220≈0.18 A。",
      "rootCauseHint": "I=P/U。"
    },
    {
      "id": "jp-electric-power-q3",
      "kpId": "jp-electric-power",
      "type": "choice",
      "difficulty": 3,
      "stem": "电阻 10 Ω 通电流 2 A，1 min 产生热量（　）",
      "options": [
        "40 J",
        "2400 J",
        "400 J",
        "240 J"
      ],
      "answer": "2400 J",
      "explanation": "Q=I²Rt=4×10×60=2400 J。",
      "rootCauseHint": "焦耳定律别漏平方和秒。"
    },
    {
      "id": "jp-electric-power-q4",
      "kpId": "jp-electric-power",
      "type": "fill",
      "difficulty": 2,
      "stem": "1 度电等于____ J；功率 1000 W 的用电器工作 1 h 消耗电能____度。",
      "options": [],
      "answer": "3.6×10⁶；1",
      "explanation": "1 kW·h=3.6×10⁶ J；1 kW×1 h=1 度。",
      "rootCauseHint": "千瓦乘小时得度数。"
    },
    {
      "id": "jp-electric-power-q5",
      "kpId": "jp-electric-power",
      "type": "solve",
      "difficulty": 3,
      "stem": "电热水壶额定电压 220 V、额定功率 1100 W，正常工作时电流多大？工作 10 min 消耗多少度电？",
      "options": [],
      "answer": "I=1100/220=5 A；W=1.1 kW×(1/6) h≈0.18 度",
      "explanation": "I=P/U=5 A；10 min=1/6 h，W=Pt=1.1×1/6≈0.18 kW·h。",
      "rootCauseHint": "算度数功率用 kW、时间用 h。"
    },
    {
      "id": "jp-home-electricity-q1",
      "kpId": "jp-home-electricity",
      "type": "choice",
      "difficulty": 1,
      "stem": "家庭电路中各用电器之间的连接方式是（　）",
      "options": [
        "串联",
        "并联",
        "混联",
        "无法确定"
      ],
      "answer": "并联",
      "explanation": "家用电器并联，各自独立工作、电压都是 220 V。",
      "rootCauseHint": "家电并联。"
    },
    {
      "id": "jp-home-electricity-q2",
      "kpId": "jp-home-electricity",
      "type": "choice",
      "difficulty": 2,
      "stem": "保险丝熔断的原因可能是（　）",
      "options": [
        "电压太低",
        "电路中电流过大",
        "用电器太少",
        "导线太粗"
      ],
      "answer": "电路中电流过大",
      "explanation": "短路或总功率过大使电流过大，保险丝熔断保护电路。",
      "rootCauseHint": "电流过大熔保险丝。"
    },
    {
      "id": "jp-home-electricity-q3",
      "kpId": "jp-home-electricity",
      "type": "choice",
      "difficulty": 2,
      "stem": "下列做法符合安全用电的是（　）",
      "options": [
        "用湿手拔插头",
        "在电线上晾衣服",
        "更换灯泡前断开开关",
        "用铜丝代替保险丝"
      ],
      "answer": "更换灯泡前断开开关",
      "explanation": "换灯泡先断电；湿手、电线晾衣、铜丝代保险丝都危险。",
      "rootCauseHint": "先断电再操作。"
    },
    {
      "id": "jp-home-electricity-q4",
      "kpId": "jp-home-electricity",
      "type": "fill",
      "difficulty": 2,
      "stem": "家庭电路中，火线与零线之间电压是____ V；辨别火线用____。",
      "options": [],
      "answer": "220；测电笔",
      "explanation": "火零间 220 V，测电笔氖管发光的是火线。",
      "rootCauseHint": "测电笔辨火线。"
    },
    {
      "id": "jp-home-electricity-q5",
      "kpId": "jp-home-electricity",
      "type": "solve",
      "difficulty": 3,
      "stem": "家里同时使用空调（1500 W）、电热水器（2000 W）、照明（200 W），总功率多大？若电能表允许最大电流 20 A（220 V），会不会超载？",
      "options": [],
      "answer": "总功率 3700 W；最大允许 4400 W，不超载",
      "explanation": "总功率=1500+2000+200=3700 W；允许最大 P=UI=220×20=4400 W，3700<4400，不超载。",
      "rootCauseHint": "先加功率再比上限。"
    },
    {
      "id": "jp-magnetism-q1",
      "kpId": "jp-magnetism",
      "type": "choice",
      "difficulty": 1,
      "stem": "最早发现电流周围存在磁场的科学家是（　）",
      "options": [
        "法拉第",
        "奥斯特",
        "安培",
        "牛顿"
      ],
      "answer": "奥斯特",
      "explanation": "奥斯特实验发现通电导线使小磁针偏转。",
      "rootCauseHint": "奥斯特：电生磁。"
    },
    {
      "id": "jp-magnetism-q2",
      "kpId": "jp-magnetism",
      "type": "choice",
      "difficulty": 2,
      "stem": "电动机的工作原理是（　）",
      "options": [
        "电磁感应",
        "通电导体在磁场中受力",
        "电流的热效应",
        "磁极间相互作用"
      ],
      "answer": "通电导体在磁场中受力",
      "explanation": "电动机靠通电线圈在磁场中受力转动。",
      "rootCauseHint": "电动机：通电受力。"
    },
    {
      "id": "jp-magnetism-q3",
      "kpId": "jp-magnetism",
      "type": "choice",
      "difficulty": 2,
      "stem": "发电机的工作原理是（　）",
      "options": [
        "电磁感应",
        "通电受力",
        "电流磁效应",
        "静电感应"
      ],
      "answer": "电磁感应",
      "explanation": "发电机靠线圈切割磁感线产生感应电流（电磁感应，法拉第发现）。",
      "rootCauseHint": "发电机：电磁感应。"
    },
    {
      "id": "jp-magnetism-q4",
      "kpId": "jp-magnetism",
      "type": "fill",
      "difficulty": 2,
      "stem": "磁体周围存在____；地磁的北极在地理____极附近。",
      "options": [],
      "answer": "磁场；南",
      "explanation": "磁场看不见摸不着但真实存在；地磁北极在地理南极附近。",
      "rootCauseHint": "地磁南北与地理相反。"
    },
    {
      "id": "jp-magnetism-q5",
      "kpId": "jp-magnetism",
      "type": "solve",
      "difficulty": 3,
      "stem": "闭合电路的一部分导体在磁场中做切割磁感线运动，电路中产生什么？这是哪种机器的原理？若导体不切割而沿磁感线方向运动呢？",
      "options": [],
      "answer": "产生感应电流；发电机原理；不产生感应电流",
      "explanation": "切割磁感线产生感应电流，是发电机原理；沿磁感线运动不切割，无感应电流。",
      "rootCauseHint": "关键看切不切割。"
    }
  ],
  "probes": [
    {
      "id": "jp-motion-p1",
      "kpId": "jp-motion",
      "stem": "“小小竹排江中游，巍巍青山两岸走”，青山“走”选的参照物是（　）",
      "options": [
        "竹排",
        "青山",
        "河岸",
        "地面"
      ],
      "answer": "竹排",
      "explanation": "以竹排为参照物，青山位置在变，看起来在走。"
    },
    {
      "id": "jp-motion-p2",
      "kpId": "jp-motion",
      "stem": "物体是运动还是静止，取决于（　）",
      "options": [
        "速度大小",
        "所选参照物",
        "物体大小",
        "观察者心情"
      ],
      "answer": "所选参照物",
      "explanation": "参照物不同结论不同。"
    },
    {
      "id": "jp-speed-p1",
      "kpId": "jp-speed",
      "stem": "速度公式 v=s/t 中，s 指（　）",
      "options": [
        "时间",
        "路程",
        "速度",
        "面积"
      ],
      "answer": "路程",
      "explanation": "s 是路程，t 是时间。"
    },
    {
      "id": "jp-speed-p2",
      "kpId": "jp-speed",
      "stem": "10 m/s 合多少 km/h？（　）",
      "options": [
        "10 km/h",
        "36 km/h",
        "2.8 km/h",
        "100 km/h"
      ],
      "answer": "36 km/h",
      "explanation": "10×3.6=36 km/h。"
    },
    {
      "id": "jp-sound-p1",
      "kpId": "jp-sound",
      "stem": "真空中能传播声音吗？（　）",
      "options": [
        "能",
        "不能",
        "有时能",
        "看温度"
      ],
      "answer": "不能",
      "explanation": "声音传播需要介质，真空不能传声。"
    },
    {
      "id": "jp-sound-p2",
      "kpId": "jp-sound",
      "stem": "音调的高低由什么决定？（　）",
      "options": [
        "振幅",
        "频率",
        "音色",
        "距离"
      ],
      "answer": "频率",
      "explanation": "频率越高音调越高。"
    },
    {
      "id": "jp-state-p1",
      "kpId": "jp-state",
      "stem": "湿衣服晾干是（　）",
      "options": [
        "熔化",
        "汽化（蒸发）",
        "液化",
        "升华"
      ],
      "answer": "汽化（蒸发）",
      "explanation": "水变成水蒸气是汽化。"
    },
    {
      "id": "jp-state-p2",
      "kpId": "jp-state",
      "stem": "下列变化放热的是（　）",
      "options": [
        "熔化",
        "汽化",
        "凝固",
        "升华"
      ],
      "answer": "凝固",
      "explanation": "凝固、液化、凝华放热。"
    },
    {
      "id": "jp-light-reflect-p1",
      "kpId": "jp-light-reflect",
      "stem": "入射角增大时，反射角（　）",
      "options": [
        "减小",
        "增大",
        "不变",
        "先增后减"
      ],
      "answer": "增大",
      "explanation": "反射角等于入射角，同步增大。"
    },
    {
      "id": "jp-light-reflect-p2",
      "kpId": "jp-light-reflect",
      "stem": "平面镜成的像是虚像，意思是（　）",
      "options": [
        "像不存在",
        "像不能呈现在光屏上",
        "像很小",
        "像会消失"
      ],
      "answer": "像不能呈现在光屏上",
      "explanation": "虚像由反射光线反向延长线相交形成，不能用光屏承接。"
    },
    {
      "id": "jp-lens-p1",
      "kpId": "jp-lens",
      "stem": "近视眼镜的镜片是（　）",
      "options": [
        "凸透镜",
        "凹透镜",
        "平面镜",
        "三棱镜"
      ],
      "answer": "凹透镜",
      "explanation": "近视用凹透镜发散光线矫正。"
    },
    {
      "id": "jp-lens-p2",
      "kpId": "jp-lens",
      "stem": "凸透镜对光线有____作用（　）",
      "options": [
        "发散",
        "会聚",
        "反射",
        "吸收"
      ],
      "answer": "会聚",
      "explanation": "凸透镜会聚光线，凹透镜发散。"
    },
    {
      "id": "jp-density-p1",
      "kpId": "jp-density",
      "stem": "宇航员把矿石带回地球，矿石质量（　）",
      "options": [
        "变大",
        "变小",
        "不变",
        "为零"
      ],
      "answer": "不变",
      "explanation": "质量不随位置改变。"
    },
    {
      "id": "jp-density-p2",
      "kpId": "jp-density",
      "stem": "量筒读数时视线应与液面（　）",
      "options": [
        "最高处相平",
        "凹面最低处相平",
        "任意位置",
        "俯视"
      ],
      "answer": "凹面最低处相平",
      "explanation": "视线与凹液面最低处相平。"
    },
    {
      "id": "jp-force-p1",
      "kpId": "jp-force",
      "stem": "重力的方向总是（　）",
      "options": [
        "向下",
        "竖直向下",
        "指向地心附近但随便",
        "与地面垂直"
      ],
      "answer": "竖直向下",
      "explanation": "重力方向竖直向下。"
    },
    {
      "id": "jp-force-p2",
      "kpId": "jp-force",
      "stem": "用手压弹簧，弹簧变弯说明力能改变物体的（　）",
      "options": [
        "运动状态",
        "形状",
        "质量",
        "密度"
      ],
      "answer": "形状",
      "explanation": "形变说明力改变形状。"
    },
    {
      "id": "jp-newton-p1",
      "kpId": "jp-newton",
      "stem": "惯性的大小只与什么有关？（　）",
      "options": [
        "速度",
        "质量",
        "受力",
        "形状"
      ],
      "answer": "质量",
      "explanation": "质量越大惯性越大，与速度无关。"
    },
    {
      "id": "jp-newton-p2",
      "kpId": "jp-newton",
      "stem": "静止的物体受到的合力是（　）",
      "options": [
        "大于零",
        "等于零",
        "小于零",
        "无法判断"
      ],
      "answer": "等于零",
      "explanation": "静止是平衡状态，合力为零。"
    },
    {
      "id": "jp-pressure-p1",
      "kpId": "jp-pressure",
      "stem": "压力一定时，受力面积越小，压强（　）",
      "options": [
        "越小",
        "越大",
        "不变",
        "为零"
      ],
      "answer": "越大",
      "explanation": "p=F/S，S 小 p 大。"
    },
    {
      "id": "jp-pressure-p2",
      "kpId": "jp-pressure",
      "stem": "坦克装履带是为了（　）",
      "options": [
        "增大压强",
        "减小压强",
        "增大摩擦",
        "减小重力"
      ],
      "answer": "减小压强",
      "explanation": "履带增大受力面积减小压强。"
    },
    {
      "id": "jp-liquid-pressure-p1",
      "kpId": "jp-liquid-pressure",
      "stem": "液体内部同一深度，各方向压强（　）",
      "options": [
        "向上最大",
        "向下最大",
        "相等",
        "为零"
      ],
      "answer": "相等",
      "explanation": "同种液体同一深度压强相等。"
    },
    {
      "id": "jp-liquid-pressure-p2",
      "kpId": "jp-liquid-pressure",
      "stem": "高山上气压比山下（　）",
      "options": [
        "高",
        "低",
        "相同",
        "无法判断"
      ],
      "answer": "低",
      "explanation": "海拔越高气压越低。"
    },
    {
      "id": "jp-buoyancy-p1",
      "kpId": "jp-buoyancy",
      "stem": "沉底的石头还受浮力吗？（　）",
      "options": [
        "不受",
        "受",
        "看形状",
        "看密度"
      ],
      "answer": "受",
      "explanation": "只要排开液体就受浮力，沉底也受。"
    },
    {
      "id": "jp-buoyancy-p2",
      "kpId": "jp-buoyancy",
      "stem": "浮力的方向是（　）",
      "options": [
        "竖直向下",
        "竖直向上",
        "水平",
        "任意"
      ],
      "answer": "竖直向上",
      "explanation": "浮力竖直向上。"
    },
    {
      "id": "jp-work-power-p1",
      "kpId": "jp-work-power",
      "stem": "功的单位是（　）",
      "options": [
        "瓦特",
        "焦耳",
        "牛顿",
        "帕斯卡"
      ],
      "answer": "焦耳",
      "explanation": "功和能量单位焦耳，功率单位瓦特。"
    },
    {
      "id": "jp-work-power-p2",
      "kpId": "jp-work-power",
      "stem": "做功越多，功率一定越大吗？（　）",
      "options": [
        "一定",
        "不一定，还要看时间",
        "一定更小",
        "无关"
      ],
      "answer": "不一定，还要看时间",
      "explanation": "功率=功/时间，两者都看。"
    },
    {
      "id": "jp-energy-p1",
      "kpId": "jp-energy",
      "stem": "重力势能的大小与什么有关？（　）",
      "options": [
        "质量和高度",
        "速度",
        "材料",
        "温度"
      ],
      "answer": "质量和高度",
      "explanation": "质量越大、位置越高势能越大。"
    },
    {
      "id": "jp-energy-p2",
      "kpId": "jp-energy",
      "stem": "单摆摆到最高点时（　）",
      "options": [
        "动能最大",
        "势能最大",
        "速度最大",
        "机械能为零"
      ],
      "answer": "势能最大",
      "explanation": "最高点速度为零、高度最大，势能最大。"
    },
    {
      "id": "jp-lever-p1",
      "kpId": "jp-lever",
      "stem": "动力臂大于阻力臂的杠杆（　）",
      "options": [
        "费力",
        "省力",
        "等臂",
        "不省力也不费力"
      ],
      "answer": "省力",
      "explanation": "动力臂长省力但费距离。"
    },
    {
      "id": "jp-lever-p2",
      "kpId": "jp-lever",
      "stem": "杠杆平衡条件是（　）",
      "options": [
        "F₁=F₂",
        "F₁L₁=F₂L₂",
        "L₁=L₂",
        "F₁+L₁=F₂+L₂"
      ],
      "answer": "F₁L₁=F₂L₂",
      "explanation": "动力×动力臂=阻力×阻力臂。"
    },
    {
      "id": "jp-pulley-p1",
      "kpId": "jp-pulley",
      "stem": "动滑轮省力但费（　）",
      "options": [
        "时间",
        "距离",
        "功",
        "效率"
      ],
      "answer": "距离",
      "explanation": "省力必费距离，功不省。"
    },
    {
      "id": "jp-pulley-p2",
      "kpId": "jp-pulley",
      "stem": "机械效率不可能达到 100% 是因为（　）",
      "options": [
        "机器太旧",
        "总有额外功",
        "功率太小",
        "速度太慢"
      ],
      "answer": "总有额外功",
      "explanation": "摩擦和机械自重产生额外功。"
    },
    {
      "id": "jp-heat-p1",
      "kpId": "jp-heat",
      "stem": "温度不同的两物体接触，热量从（　）",
      "options": [
        "质量大的传向小的",
        "温度高的传向低的",
        "内能大的传向小的",
        "体积大的传向小的"
      ],
      "answer": "温度高的传向低的",
      "explanation": "热传递方向由温度决定。"
    },
    {
      "id": "jp-heat-p2",
      "kpId": "jp-heat",
      "stem": "比热容的单位是（　）",
      "options": [
        "J/kg",
        "J/(kg·℃)",
        "J/℃",
        "W"
      ],
      "answer": "J/(kg·℃)",
      "explanation": "c 的单位 J/(kg·℃)。"
    },
    {
      "id": "jp-heat-engine-p1",
      "kpId": "jp-heat-engine",
      "stem": "汽油机压缩冲程中能量转化是（　）",
      "options": [
        "内能变机械能",
        "机械能变内能",
        "化学能变内能",
        "内能不变"
      ],
      "answer": "机械能变内能",
      "explanation": "压缩气体做功，机械能变内能，温度升高。"
    },
    {
      "id": "jp-heat-engine-p2",
      "kpId": "jp-heat-engine",
      "stem": "燃料的热值与什么有关？（　）",
      "options": [
        "燃烧多少",
        "燃料种类",
        "燃烧程度",
        "温度"
      ],
      "answer": "燃料种类",
      "explanation": "热值是燃料特性，只与种类有关。"
    },
    {
      "id": "jp-circuit-p1",
      "kpId": "jp-circuit",
      "stem": "电路中电流表应与被测用电器（　）",
      "options": [
        "并联",
        "串联",
        "任意",
        "短接"
      ],
      "answer": "串联",
      "explanation": "电流表串联，电压表并联。"
    },
    {
      "id": "jp-circuit-p2",
      "kpId": "jp-circuit",
      "stem": "短路是指（　）",
      "options": [
        "电路很短",
        "电源两极不经用电器直接相连",
        "开关断开",
        "导线太细"
      ],
      "answer": "电源两极不经用电器直接相连",
      "explanation": "短路电流极大，很危险。"
    },
    {
      "id": "jp-voltage-resistance-p1",
      "kpId": "jp-voltage-resistance",
      "stem": "电压表应与被测电路（　）",
      "options": [
        "串联",
        "并联",
        "短接",
        "任意"
      ],
      "answer": "并联",
      "explanation": "电压表并联在被测两端。"
    },
    {
      "id": "jp-voltage-resistance-p2",
      "kpId": "jp-voltage-resistance",
      "stem": "同种材料导线越长，电阻（　）",
      "options": [
        "越小",
        "越大",
        "不变",
        "为零"
      ],
      "answer": "越大",
      "explanation": "长度越长电阻越大。"
    },
    {
      "id": "jp-ohm-p1",
      "kpId": "jp-ohm",
      "stem": "导体两端电压为零时，电阻（　）",
      "options": [
        "为零",
        "不变",
        "无穷大",
        "无法判断"
      ],
      "answer": "不变",
      "explanation": "电阻与电压无关。"
    },
    {
      "id": "jp-ohm-p2",
      "kpId": "jp-ohm",
      "stem": "串联电路总电阻比每个分电阻（　）",
      "options": [
        "小",
        "大",
        "相等",
        "无法判断"
      ],
      "answer": "大",
      "explanation": "串联总电阻等于各电阻之和。"
    },
    {
      "id": "jp-electric-power-p1",
      "kpId": "jp-electric-power",
      "stem": "额定功率是指用电器（　）",
      "options": [
        "最大功率",
        "正常工作时的功率",
        "最小功率",
        "实际功率"
      ],
      "answer": "正常工作时的功率",
      "explanation": "额定电压下正常工作的功率。"
    },
    {
      "id": "jp-electric-power-p2",
      "kpId": "jp-electric-power",
      "stem": "电流做功的过程是电能转化为（　）",
      "options": [
        "其他形式能",
        "热能",
        "光能",
        "机械能"
      ],
      "answer": "其他形式能",
      "explanation": "电能转化为其他形式能。"
    },
    {
      "id": "jp-home-electricity-p1",
      "kpId": "jp-home-electricity",
      "stem": "发现有人触电，首先应该（　）",
      "options": [
        "用手拉开",
        "切断电源",
        "泼水",
        "喊人"
      ],
      "answer": "切断电源",
      "explanation": "先断电或用绝缘物挑开电线。"
    },
    {
      "id": "jp-home-electricity-p2",
      "kpId": "jp-home-electricity",
      "stem": "三脚插头多出的脚接（　）",
      "options": [
        "火线",
        "零线",
        "地线",
        "任意"
      ],
      "answer": "地线",
      "explanation": "多出脚接地线，防漏电触电。"
    },
    {
      "id": "jp-magnetism-p1",
      "kpId": "jp-magnetism",
      "stem": "磁极间相互作用规律是（　）",
      "options": [
        "同名相吸",
        "同名相斥、异名相吸",
        "都相吸",
        "都相斥"
      ],
      "answer": "同名相斥、异名相吸",
      "explanation": "同名磁极相斥，异名相吸。"
    },
    {
      "id": "jp-magnetism-p2",
      "kpId": "jp-magnetism",
      "stem": "电磁铁磁性强弱与什么无关？（　）",
      "options": [
        "电流大小",
        "线圈匝数",
        "有无铁芯",
        "导线颜色"
      ],
      "answer": "导线颜色",
      "explanation": "电流、匝数、铁芯影响磁性，颜色无关。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "jp-dd-relative",
      "kpId": "jp-motion",
      "title": "参照物与相对运动",
      "formula": "相对静止：速度大小、方向都相同",
      "definition": "判断运动先选参照物；与参照物位置不变就是静止，位置改变就是运动。路程的量取见[[jp-dd-speed|速度]]。",
      "why": "运动是位置随时间的变化，没有参照物就无从比较，所以运动和静止都是相对的。",
      "example": "坐在列车里看窗外树木后退：以列车为参照物树在动，以地面为参照物树静止。",
      "misconception": "不能说物体“绝对静止”；地球本身也在自转公转。"
    },
    {
      "id": "jp-dd-speed",
      "kpId": "jp-speed",
      "title": "速度与平均速度",
      "formula": "v = s / t",
      "definition": "速度是路程与时间之比；平均速度必须用总路程除以总时间，路程相对[[jp-dd-relative|参照物]]量取。",
      "why": "匀速时每秒走的路程相同；变速时平均速度只反映全程平均快慢。",
      "example": "前半程 4 m/s、后半程 6 m/s，平均速度 4.8 m/s，不是 5 m/s。",
      "misconception": "把两段速度直接平均是常见错误，要先算总时间。"
    },
    {
      "id": "jp-dd-density",
      "kpId": "jp-density",
      "title": "密度是物质的特性",
      "formula": "ρ = m / V",
      "definition": "同种物质密度相同，与质量体积多少无关；它连接[[jp-dd-buoyancy|浮力]]与[[jp-dd-liquid|液体压强]]中的 ρ。",
      "why": "质量与体积成正比，比值恒定，所以能用密度鉴别物质。",
      "example": "54 g、20 cm³ 的金属密度 2.7 g/cm³，可判断是铝。",
      "misconception": "一杯水喝一半，质量体积都减半，密度不变。"
    },
    {
      "id": "jp-dd-balance",
      "kpId": "jp-newton",
      "title": "二力平衡与惯性",
      "formula": "合力为零 ⇔ 静止或匀速直线运动",
      "definition": "平衡力同体、等大、反向、共线；惯性是物体保持原状态的性质，大小只与质量有关，与[[jp-dd-force|力]]无关。",
      "why": "合力为零时运动状态不变，这正是牛顿第一定律的情形。",
      "example": "书静止在桌上：重力与支持力平衡；书对桌压力是另一个力。",
      "misconception": "平衡力与相互作用力别混：前者同体，后者异体。"
    },
    {
      "id": "jp-dd-force",
      "kpId": "jp-force",
      "title": "力与摩擦力",
      "formula": "G = m·g",
      "definition": "力能改变形状和运动状态；滑动摩擦力与压力、接触面粗糙程度有关，是[[jp-dd-balance|二力平衡]]里常见的力。",
      "why": "摩擦产生于接触面阻碍相对运动，所以方向与相对运动方向相反。",
      "example": "匀速推箱子时推力等于摩擦力，可由此测摩擦力大小。",
      "misconception": "静摩擦力大小随外力变化，不是固定值。"
    },
    {
      "id": "jp-dd-pressure",
      "kpId": "jp-pressure",
      "title": "压强 p=F/S",
      "formula": "p = F / S",
      "definition": "压强表示压力作用效果；液体中化为[[jp-dd-liquid|p=ρgh]]。",
      "why": "同样的压力摊在小面积上效果更明显，所以要除以面积比较。",
      "example": "600 N 站在 0.04 m² 上压强 15000 Pa；单脚站立压强翻倍。",
      "misconception": "压力不总等于重力，斜面、墙面时要具体分析。"
    },
    {
      "id": "jp-dd-liquid",
      "kpId": "jp-liquid-pressure",
      "title": "液体压强 p=ρgh",
      "formula": "p = ρ·g·h",
      "definition": "液体压强只与液体密度和深度有关，与容器形状、液体多少无关，是[[jp-dd-pressure|压强]]在液体中的形式。",
      "why": "可由液柱重力推导：p=F/S=ρShg/S=ρgh，面积约掉。",
      "example": "水深 10 m 处压强约 10⁵ Pa，相当于一个大气压。",
      "misconception": "h 是到液面的竖直深度，不是到容器底的距离。"
    },
    {
      "id": "jp-dd-buoyancy",
      "kpId": "jp-buoyancy",
      "title": "阿基米德原理",
      "formula": "F浮 = ρ液·g·V排",
      "definition": "浮力等于排开液体所受重力；漂浮时浮力等于物重，ρ 来自[[jp-dd-density|密度]]。",
      "why": "浮力本质是液体对物体上下表面的压力差，合力恰等于排开液体的重力。",
      "example": "轮船从长江入海：浮力不变、海水密度大、排开体积变小，船上浮。",
      "misconception": "浸没后继续下沉，V排不变，浮力不变（液体密度不变时）。"
    },
    {
      "id": "jp-dd-work",
      "kpId": "jp-work-power",
      "title": "功、功率与机械效率",
      "formula": "W = F·s；P = W / t；η = W有用 / W总",
      "definition": "做功要有力且沿力方向移动；功率看快慢；效率看有用功占比，见[[jp-dd-lever|杠杆]]与滑轮。",
      "why": "省力机械必费距离，功的原理决定总功不小于有用功。",
      "example": "滑轮组有用功 800 J、总功 1000 J，效率 80%。",
      "misconception": "提桶水平走提力不做功；效率永远小于 1。"
    },
    {
      "id": "jp-dd-lever",
      "kpId": "jp-lever",
      "title": "杠杆平衡条件",
      "formula": "F₁·L₁ = F₂·L₂",
      "definition": "力臂是支点到力作用线的垂直距离；动力臂长则省力，是[[jp-dd-work|功的原理]]的体现。",
      "why": "杠杆平衡时动力与阻力对支点的转动效果抵消。",
      "example": "动力臂 1.2 m、阻力臂 0.3 m，600 N 阻力只需 150 N 动力。",
      "misconception": "力臂不是支点到作用点的斜线距离。"
    },
    {
      "id": "jp-dd-ohm",
      "kpId": "jp-ohm",
      "title": "欧姆定律与串并联",
      "formula": "I = U / R",
      "definition": "电流与电压成正比、与电阻成反比；串联分压、并联分流，是[[jp-dd-power|电功率]]计算的基础。",
      "why": "电压是推动电荷的原因，电阻是阻碍作用，两者共同决定电流。",
      "example": "10 Ω 与 20 Ω 串联接 6 V，电流 0.2 A，两电阻电压 2 V、4 V。",
      "misconception": "R=U/I 只是测量式，电阻不随电压电流改变。"
    },
    {
      "id": "jp-dd-power",
      "kpId": "jp-electric-power",
      "title": "电功率与焦耳定律",
      "formula": "P = U·I；Q = I²·R·t",
      "definition": "电功率表示电流做功快慢；纯电阻电路电能全部变热，Q=W；电流由[[jp-dd-ohm|欧姆定律]]决定。",
      "why": "P=UI 来自 W=UIt 除以时间；焦耳定律给出电流热效应大小。",
      "example": "1100 W 热水壶 220 V 下电流 5 A，10 min 约耗电 0.18 度。",
      "misconception": "额定功率只在额定电压下成立，实际功率随电压变。"
    }
  ]
};
