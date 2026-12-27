// 高中物理题库扩容（自研）：人教版必修一/二/三与选择性必修核心单元仅做目录对齐，不复制教材原文/课后题。
// 数值题 g 取 10 m/s² 时题干已注明；答案唯一，单位规范。
export const PHYSICS_SENIOR = {
  "subject": "物理",
  "stage": "高中",
  "knowledgePoints": [
    {
      "id": "ps01",
      "name": "质点、位移与路程",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·运动的描述",
      "prerequisites": [],
      "summary": "质点是忽略大小形状的理想模型，能否看成质点取决于研究问题。位移是初位置指向末位置的有向线段，是矢量；路程是轨迹长度，是标量。",
      "formula": "Δx=x₂−x₁",
      "examFreq": "中"
    },
    {
      "id": "ps02",
      "name": "速度与平均速度",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·运动的描述",
      "prerequisites": [
        "ps01"
      ],
      "summary": "速度描述位置变化快慢，方向与位移方向相同。平均速度等于总位移与总时间之比，不是各段速度的算术平均（除非时间相等）。",
      "formula": "v̄=Δx/Δt",
      "examFreq": "高"
    },
    {
      "id": "ps03",
      "name": "加速度",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·运动的描述",
      "prerequisites": [
        "ps02"
      ],
      "summary": "加速度描述速度变化快慢，等于速度变化量与时间之比，方向与速度变化量相同。加速度大不代表速度大，减速时加速度与速度反向。",
      "formula": "a=Δv/Δt",
      "examFreq": "高"
    },
    {
      "id": "ps04",
      "name": "匀变速直线运动规律",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·匀变速直线运动的研究",
      "prerequisites": [
        "ps03"
      ],
      "summary": "加速度恒定的直线运动可用速度公式、位移公式和速度位移公式描述。解题先定正方向，减速时加速度取负，刹车问题要先判断是否已停下。",
      "formula": "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax",
      "examFreq": "高"
    },
    {
      "id": "ps05",
      "name": "自由落体与竖直上抛",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·匀变速直线运动的研究",
      "prerequisites": [
        "ps04"
      ],
      "summary": "自由落体是初速度为零、加速度为g的匀加速运动，与质量无关（不计空气阻力）。竖直上抛可看成全程加速度为−g的匀变速运动，上升与下降对称。",
      "formula": "h=½gt²；v=gt（g取10 m/s²时须注明）",
      "examFreq": "高"
    },
    {
      "id": "ps06",
      "name": "重力、弹力与摩擦力",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·相互作用——力",
      "prerequisites": [
        "ps01"
      ],
      "summary": "重力大小mg、方向竖直向下。弹力由形变产生，弹簧弹力与形变量成正比。滑动摩擦力大小μN、方向与相对滑动相反，静摩擦力随外力变化且有最大值。",
      "formula": "G=mg；F=kx；f=μN",
      "examFreq": "高"
    },
    {
      "id": "ps07",
      "name": "力的合成、分解与共点力平衡",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·相互作用——力",
      "prerequisites": [
        "ps06"
      ],
      "summary": "力是矢量，合成遵循平行四边形定则，分解常按效果或正交方向进行。共点力平衡时合力为零，任意方向分量之和也为零。",
      "formula": "F合=0；Fx合=0，Fy合=0",
      "examFreq": "高"
    },
    {
      "id": "ps08",
      "name": "牛顿第一、第三定律",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·运动和力的关系",
      "prerequisites": [
        "ps06"
      ],
      "summary": "牛顿第一定律指出惯性是物体固有属性，力是改变运动状态的原因。作用力与反作用力等大反向、作用在不同物体上，不能抵消。",
      "formula": "F=−F′",
      "examFreq": "中"
    },
    {
      "id": "ps09",
      "name": "牛顿第二定律",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·运动和力的关系",
      "prerequisites": [
        "ps03",
        "ps07"
      ],
      "summary": "合外力等于质量与加速度乘积，加速度方向与合外力相同。解题顺序是受力分析、求合力、列F=ma，单位须统一为国际单位。",
      "formula": "F合=ma",
      "examFreq": "高"
    },
    {
      "id": "ps10",
      "name": "牛顿定律应用：超重失重与连接体",
      "grade": "高一",
      "semester": "上学期",
      "unit": "必修一·运动和力的关系",
      "prerequisites": [
        "ps09"
      ],
      "summary": "超重失重看加速度方向：向上加速或向下减速为超重，反之为失重，完全失重时视重为零。连接体先整体求加速度，再隔离求内力。",
      "formula": "FN=m(g±a)",
      "examFreq": "高"
    },
    {
      "id": "ps11",
      "name": "曲线运动与运动的合成、分解",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·抛体运动",
      "prerequisites": [
        "ps04",
        "ps09"
      ],
      "summary": "曲线运动速度方向沿切线，合力指向轨迹凹侧。分运动与合运动等时、独立，位移速度加速度都按矢量合成。",
      "formula": "v=√(vx²+vy²)",
      "examFreq": "中"
    },
    {
      "id": "ps12",
      "name": "平抛运动",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·抛体运动",
      "prerequisites": [
        "ps11",
        "ps05"
      ],
      "summary": "平抛可分解为水平匀速和竖直自由落体，两方向独立。落地时间只由高度决定，水平射程由初速度与时间共同决定。",
      "formula": "x=v₀t；y=½gt²",
      "examFreq": "高"
    },
    {
      "id": "ps13",
      "name": "圆周运动与向心力",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·圆周运动",
      "prerequisites": [
        "ps09",
        "ps11"
      ],
      "summary": "匀速圆周运动线速度大小不变方向改变，加速度指向圆心。向心力是合力提供的效果力，不是额外多出的力。",
      "formula": "a=v²/r=ω²r；F=mv²/r",
      "examFreq": "高"
    },
    {
      "id": "ps14",
      "name": "万有引力定律",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·万有引力与宇宙航行",
      "prerequisites": [
        "ps13"
      ],
      "summary": "任意两质点间引力与质量乘积成正比、与距离平方成反比。地面附近重力近似等于万有引力，由此可联系g与地球质量半径。",
      "formula": "F=Gm₁m₂/r²；GM=gR²",
      "examFreq": "高"
    },
    {
      "id": "ps15",
      "name": "宇宙航行与第一宇宙速度",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·万有引力与宇宙航行",
      "prerequisites": [
        "ps14"
      ],
      "summary": "卫星绕地球做圆周运动时万有引力提供向心力，轨道半径越大速度越小周期越大。第一宇宙速度约7.9 km/s，是近地圆轨道速度也是发射最小速度。",
      "formula": "v=√(GM/r)；v₁≈7.9 km/s",
      "examFreq": "高"
    },
    {
      "id": "ps16",
      "name": "功与功率",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·机械能守恒定律",
      "prerequisites": [
        "ps06"
      ],
      "summary": "功等于力、位移与夹角余弦乘积，正负看夹角。功率描述做功快慢，平均功率W/t，瞬时功率Fvcosθ，机车启动要分恒功率与恒加速度。",
      "formula": "W=Flcosθ；P=W/t=Fvcosθ",
      "examFreq": "高"
    },
    {
      "id": "ps17",
      "name": "动能与动能定理",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·机械能守恒定律",
      "prerequisites": [
        "ps16"
      ],
      "summary": "动能与质量成正比、与速度平方成正比。合外力做的功等于动能变化，适用于直线曲线、恒力变力，是求速度位移的常用桥梁。",
      "formula": "Ek=½mv²；W合=ΔEk",
      "examFreq": "高"
    },
    {
      "id": "ps18",
      "name": "重力势能与弹性势能",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·机械能守恒定律",
      "prerequisites": [
        "ps16"
      ],
      "summary": "重力势能mgh与参考面有关，变化量与参考面无关，重力做功等于势能减少量。弹性势能与形变量平方成正比。",
      "formula": "Ep=mgh；WG=−ΔEp",
      "examFreq": "中"
    },
    {
      "id": "ps19",
      "name": "机械能守恒定律",
      "grade": "高一",
      "semester": "下学期",
      "unit": "必修二·机械能守恒定律",
      "prerequisites": [
        "ps17",
        "ps18"
      ],
      "summary": "只有重力或系统内弹力做功时机械能守恒。先判断守恒条件，再选参考面列初末机械能相等；有摩擦时机械能减少转化为内能。",
      "formula": "Ek₁+Ep₁=Ek₂+Ep₂",
      "examFreq": "高"
    },
    {
      "id": "ps20",
      "name": "电荷与库仑定律",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·静电场及其应用",
      "prerequisites": [
        "ps14"
      ],
      "summary": "电荷守恒，元电荷e=1.60×10⁻¹⁹ C。真空点电荷间库仑力与电荷量乘积成正比、与距离平方成反比，方向沿连线同斥异吸。",
      "formula": "F=kq₁q₂/r²",
      "examFreq": "高"
    },
    {
      "id": "ps21",
      "name": "电场强度与电场线",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·静电场及其应用",
      "prerequisites": [
        "ps20"
      ],
      "summary": "电场强度描述电场强弱方向，等于试探电荷受力与电荷量之比，与试探电荷无关。电场线疏密表强弱、切线表方向，不相交不是轨迹。",
      "formula": "E=F/q；点电荷E=kQ/r²",
      "examFreq": "高"
    },
    {
      "id": "ps22",
      "name": "电势、电势能与电势差",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·静电场及其应用",
      "prerequisites": [
        "ps21",
        "ps18"
      ],
      "summary": "电势描述电场能的性质，沿电场线方向电势降低。电场力做功等于电势能减少，电势差U=W/q，与路径无关。",
      "formula": "UAB=WAB/q；Ep=qφ",
      "examFreq": "高"
    },
    {
      "id": "ps23",
      "name": "电容器与电容",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·静电场及其应用",
      "prerequisites": [
        "ps22"
      ],
      "summary": "电容描述容纳电荷本领，C=Q/U但与Q、U无关，由极板面积距离介质决定。平行板电容与面积成正比、与距离成反比。",
      "formula": "C=Q/U；C=εrS/(4πkd)",
      "examFreq": "中"
    },
    {
      "id": "ps24",
      "name": "电流、电阻与欧姆定律",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·电路及其应用",
      "prerequisites": [
        "ps22"
      ],
      "summary": "电流I=q/t，方向规定为正电荷定向移动方向。电阻R=U/I但与U、I无关，金属电阻与长度成正比、横截面积成反比。",
      "formula": "I=q/t；R=U/I=ρl/S",
      "examFreq": "高"
    },
    {
      "id": "ps25",
      "name": "串并联电路、电功与焦耳定律",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·电路及其应用",
      "prerequisites": [
        "ps24",
        "ps16"
      ],
      "summary": "串联电流相等电压按电阻分配，并联电压相等电流按电阻反比分配。电功W=UIt，焦耳热Q=I²Rt，纯电阻电路两者相等。",
      "formula": "W=UIt；Q=I²Rt；P=UI",
      "examFreq": "高"
    },
    {
      "id": "ps26",
      "name": "闭合电路欧姆定律",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·电能 能量守恒定律",
      "prerequisites": [
        "ps25"
      ],
      "summary": "电动势等于内电压与外电压之和，电流I=E/(R+r)。外电阻增大路端电压增大，输出功率在R=r时最大。",
      "formula": "I=E/(R+r)；U=E−Ir",
      "examFreq": "高"
    },
    {
      "id": "ps27",
      "name": "磁场、磁感应强度与安培力",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·电磁感应与电磁波初步",
      "prerequisites": [
        "ps21"
      ],
      "summary": "磁感应强度B描述磁场强弱方向，通电导线在磁场中受安培力F=BILsinθ，方向用左手定则。安培力总垂直于电流与磁场。",
      "formula": "F=BILsinθ",
      "examFreq": "高"
    },
    {
      "id": "ps28",
      "name": "洛伦兹力与带电粒子在磁场中运动",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修二·磁场",
      "prerequisites": [
        "ps27",
        "ps13"
      ],
      "summary": "洛伦兹力f=qvBsinθ，始终垂直速度只改变方向不做功。粒子垂直进入匀强磁场做匀速圆周运动，半径mv/(qB)。",
      "formula": "f=qvB；r=mv/(qB)；T=2πm/(qB)",
      "examFreq": "高"
    },
    {
      "id": "ps29",
      "name": "磁通量与电磁感应现象",
      "grade": "高二",
      "semester": "上学期",
      "unit": "必修三·电磁感应与电磁波初步",
      "prerequisites": [
        "ps27"
      ],
      "summary": "磁通量Φ与BS及夹角余弦有关，描述穿过面积磁感线多少。闭合回路磁通量变化才产生感应电流，磁通量大不等于变化大。",
      "formula": "Φ=BS cosθ（θ为B与法线夹角）",
      "examFreq": "高"
    },
    {
      "id": "ps30",
      "name": "动量与冲量",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修一·动量守恒定律",
      "prerequisites": [
        "ps09"
      ],
      "summary": "动量p=mv是矢量方向与速度相同，冲量I=Ft是力的时间积累。两者单位等价，冲量改变动量。",
      "formula": "p=mv；I=Ft",
      "examFreq": "中"
    },
    {
      "id": "ps31",
      "name": "动量定理",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修一·动量守恒定律",
      "prerequisites": [
        "ps30"
      ],
      "summary": "合外力冲量等于动量变化，适合求平均作用力与缓冲问题。延长作用时间可减小平均冲击力。",
      "formula": "Ft=mv′−mv",
      "examFreq": "高"
    },
    {
      "id": "ps32",
      "name": "动量守恒定律与碰撞",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修一·动量守恒定律",
      "prerequisites": [
        "ps31"
      ],
      "summary": "系统不受外力或合外力为零时总动量守恒，内力不改变总动量。弹性碰撞动量动能都守恒，完全非弹性碰撞粘在一起动能损失最大。",
      "formula": "m₁v₁+m₂v₂=m₁v₁′+m₂v₂′",
      "examFreq": "高"
    },
    {
      "id": "ps33",
      "name": "简谐运动、单摆与受迫振动",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修一·机械振动",
      "prerequisites": [
        "ps19"
      ],
      "summary": "简谐运动回复力与位移成正比方向相反，周期与振幅无关。单摆小角度周期2π√(L/g)，共振时驱动频率等于固有频率振幅最大。",
      "formula": "T=2π√(L/g)；T=2π√(m/k)",
      "examFreq": "高"
    },
    {
      "id": "ps34",
      "name": "机械波、波长频率与波速",
      "grade": "高二",
      "semester": "上学期",
      "unit": "选择性必修一·机械波",
      "prerequisites": [
        "ps33"
      ],
      "summary": "机械波传播振动形式与能量，质点不随波迁移。波速v=λf由介质决定，频率由波源决定。",
      "formula": "v=λf=λ/T",
      "examFreq": "高"
    },
    {
      "id": "ps35",
      "name": "楞次定律与法拉第电磁感应定律",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修二·电磁感应",
      "prerequisites": [
        "ps29"
      ],
      "summary": "感应电流磁场总阻碍原磁通量变化，这是楞次定律。感应电动势大小与磁通量变化率成正比，导体切割时E=BLv。",
      "formula": "E=nΔΦ/Δt；E=BLv",
      "examFreq": "高"
    },
    {
      "id": "ps36",
      "name": "交变电流与变压器",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修二·交变电流",
      "prerequisites": [
        "ps35"
      ],
      "summary": "正弦交变电流有效值等于最大值除以√2，计算电功热量用有效值。理想变压器电压比等于匝数比，功率输入等于输出。",
      "formula": "U=Um/√2；U₁/U₂=n₁/n₂",
      "examFreq": "高"
    },
    {
      "id": "ps37",
      "name": "电磁振荡与电磁波",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修二·电磁振荡与电磁波",
      "prerequisites": [
        "ps36"
      ],
      "summary": "LC振荡中电场能与磁场能相互转化，周期2π√(LC)。电磁波在真空中速度c=3.0×10⁸ m/s，c=λf。",
      "formula": "T=2π√(LC)；c=λf",
      "examFreq": "中"
    },
    {
      "id": "ps38",
      "name": "分子动理论与内能",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修三·分子动理论",
      "prerequisites": [
        "ps19"
      ],
      "summary": "物质由大量分子组成，分子永不停息无规则运动，温度是平均动能标志。内能是所有分子动能势能总和，与温度体积物态有关。",
      "formula": "NA=6.02×10²³ mol⁻¹；n=m/M",
      "examFreq": "中"
    },
    {
      "id": "ps39",
      "name": "气体实验定律与理想气体状态方程",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修三·气体、固体和液体",
      "prerequisites": [
        "ps38"
      ],
      "summary": "一定质量理想气体满足pV/T恒定，温度必须用开尔文。等温pV恒定，等压V/T恒定，等容p/T恒定。",
      "formula": "p₁V₁/T₁=p₂V₂/T₂",
      "examFreq": "高"
    },
    {
      "id": "ps40",
      "name": "热力学第一定律与能量守恒",
      "grade": "高二",
      "semester": "下学期",
      "unit": "选择性必修三·热力学定律",
      "prerequisites": [
        "ps38",
        "ps16"
      ],
      "summary": "内能变化等于外界做功与吸收热量之和，符号先约定：外界对气体做功W为正，吸热Q为正。能量守恒但转化有方向性。",
      "formula": "ΔU=W+Q",
      "examFreq": "高"
    },
    {
      "id": "ps41",
      "name": "光电效应与波粒二象性",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修三·原子结构和波粒二象性",
      "prerequisites": [
        "ps37"
      ],
      "summary": "光电效应存在截止频率，光子能量hν，最大初动能hν−W₀。光强只影响光电子数目不影响最大初动能。",
      "formula": "Ek=hν−W₀；E=hν",
      "examFreq": "高"
    },
    {
      "id": "ps42",
      "name": "原子结构、衰变与半衰期",
      "grade": "高三",
      "semester": "上学期",
      "unit": "选择性必修三·原子核",
      "prerequisites": [
        "ps41"
      ],
      "summary": "原子核由质子中子组成，衰变遵守质量数电荷数守恒。半衰期是统计规律，与外界条件无关，剩余量按(½)ⁿ衰减。",
      "formula": "N=N₀(½)^(t/τ)",
      "examFreq": "中"
    }
  ],
  "questions": [
    {
      "id": "ps01-q1",
      "kpId": "ps01",
      "type": "choice",
      "difficulty": 1,
      "stem": "无人车先向东运动10 m，再向西运动4 m。取向东为正方向，其位移大小为多少？",
      "options": [
        "6 m",
        "14 m",
        "4 m",
        "10 m"
      ],
      "answer": "6 m",
      "explanation": "位移大小=|10−4|=6 m，路程才是10+4 m。",
      "rootCauseHint": "位移与路程混淆；常见误解：往返一圈位移为零就以为没有运动，或把位移大小等同路程"
    },
    {
      "id": "ps01-q2",
      "kpId": "ps01",
      "type": "choice",
      "difficulty": 2,
      "stem": "学生先向东运动15 m，再向西运动6 m。取向东为正方向，其位移大小为多少？",
      "options": [
        "21 m",
        "9 m",
        "6 m",
        "15 m"
      ],
      "answer": "9 m",
      "explanation": "位移大小=|15−6|=9 m，路程才是15+6 m。",
      "rootCauseHint": "位移与路程混淆；常见误解：往返一圈位移为零就以为没有运动，或把位移大小等同路程"
    },
    {
      "id": "ps01-q3",
      "kpId": "ps01",
      "type": "fill",
      "difficulty": 2,
      "stem": "快递机器人先向东运动20 m，再向西运动5 m。取向东为正方向，其位移大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "15 m",
      "explanation": "位移大小=|20−5|=15 m，路程才是20+5 m。",
      "rootCauseHint": "位移与路程混淆；常见误解：往返一圈位移为零就以为没有运动，或把位移大小等同路程"
    },
    {
      "id": "ps01-q4",
      "kpId": "ps01",
      "type": "choice",
      "difficulty": 2,
      "stem": "运动员先向东运动12 m，再向西运动3 m。取向东为正方向，其位移大小为多少？",
      "options": [
        "15 m",
        "3 m",
        "12 m",
        "9 m"
      ],
      "answer": "9 m",
      "explanation": "位移大小=|12−3|=9 m，路程才是12+3 m。",
      "rootCauseHint": "位移与路程混淆；常见误解：往返一圈位移为零就以为没有运动，或把位移大小等同路程"
    },
    {
      "id": "ps01-q5",
      "kpId": "ps01",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：小船先向东运动30 m，再向西运动10 m。取向东为正方向，其位移大小为多少？",
      "options": [],
      "answer": "20 m",
      "explanation": "位移大小=|30−10|=20 m，路程才是30+10 m。",
      "rootCauseHint": "位移与路程混淆；常见误解：往返一圈位移为零就以为没有运动，或把位移大小等同路程"
    },
    {
      "id": "ps02-q1",
      "kpId": "ps02",
      "type": "choice",
      "difficulty": 1,
      "stem": "公交车在20 s内位移为100 m，其平均速度大小为多少？",
      "options": [
        "2000 m/s",
        "5 m/s",
        "0.2 m/s",
        "60 m/s"
      ],
      "answer": "5 m/s",
      "explanation": "平均速度=位移/时间=100/20=5 m/s。",
      "rootCauseHint": "平均速度定义不清；常见误解：平均速度等于初末速度平均或各段速度直接平均"
    },
    {
      "id": "ps02-q2",
      "kpId": "ps02",
      "type": "choice",
      "difficulty": 2,
      "stem": "骑行者在10 s内位移为60 m，其平均速度大小为多少？",
      "options": [
        "600 m/s",
        "0.166667 m/s",
        "6 m/s",
        "35 m/s"
      ],
      "answer": "6 m/s",
      "explanation": "平均速度=位移/时间=60/10=6 m/s。",
      "rootCauseHint": "平均速度定义不清；常见误解：平均速度等于初末速度平均或各段速度直接平均"
    },
    {
      "id": "ps02-q3",
      "kpId": "ps02",
      "type": "fill",
      "difficulty": 2,
      "stem": "电梯轿厢在15 s内位移为90 m，其平均速度大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "6 m/s",
      "explanation": "平均速度=位移/时间=90/15=6 m/s。",
      "rootCauseHint": "平均速度定义不清；常见误解：平均速度等于初末速度平均或各段速度直接平均"
    },
    {
      "id": "ps02-q4",
      "kpId": "ps02",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑板少年在8 s内位移为48 m，其平均速度大小为多少？",
      "options": [
        "6 m/s",
        "384 m/s",
        "0.166667 m/s",
        "28 m/s"
      ],
      "answer": "6 m/s",
      "explanation": "平均速度=位移/时间=48/8=6 m/s。",
      "rootCauseHint": "平均速度定义不清；常见误解：平均速度等于初末速度平均或各段速度直接平均"
    },
    {
      "id": "ps02-q5",
      "kpId": "ps02",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：巡检小车在30 s内位移为120 m，其平均速度大小为多少？",
      "options": [],
      "answer": "4 m/s",
      "explanation": "平均速度=位移/时间=120/30=4 m/s。",
      "rootCauseHint": "平均速度定义不清；常见误解：平均速度等于初末速度平均或各段速度直接平均"
    },
    {
      "id": "ps03-q1",
      "kpId": "ps03",
      "type": "choice",
      "difficulty": 1,
      "stem": "汽车起步速度在4 s内增加了20 m/s，其加速度大小为多少？",
      "options": [
        "80 m/s²",
        "0.2 m/s²",
        "5 m/s²",
        "24 m/s²"
      ],
      "answer": "5 m/s²",
      "explanation": "a=Δv/Δt=20/4=5 m/s²。",
      "rootCauseHint": "加速度与速度混淆；常见误解：速度大加速度就大，或加速度为零速度也为零"
    },
    {
      "id": "ps03-q2",
      "kpId": "ps03",
      "type": "choice",
      "difficulty": 2,
      "stem": "高铁出站速度在10 s内增加了30 m/s，其加速度大小为多少？",
      "options": [
        "300 m/s²",
        "0.333333 m/s²",
        "40 m/s²",
        "3 m/s²"
      ],
      "answer": "3 m/s²",
      "explanation": "a=Δv/Δt=30/10=3 m/s²。",
      "rootCauseHint": "加速度与速度混淆；常见误解：速度大加速度就大，或加速度为零速度也为零"
    },
    {
      "id": "ps03-q3",
      "kpId": "ps03",
      "type": "fill",
      "difficulty": 2,
      "stem": "运动员冲刺速度在3 s内增加了12 m/s，其加速度大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "4 m/s²",
      "explanation": "a=Δv/Δt=12/3=4 m/s²。",
      "rootCauseHint": "加速度与速度混淆；常见误解：速度大加速度就大，或加速度为零速度也为零"
    },
    {
      "id": "ps03-q4",
      "kpId": "ps03",
      "type": "choice",
      "difficulty": 2,
      "stem": "无人机加速速度在6 s内增加了18 m/s，其加速度大小为多少？",
      "options": [
        "108 m/s²",
        "3 m/s²",
        "0.333333 m/s²",
        "24 m/s²"
      ],
      "answer": "3 m/s²",
      "explanation": "a=Δv/Δt=18/6=3 m/s²。",
      "rootCauseHint": "加速度与速度混淆；常见误解：速度大加速度就大，或加速度为零速度也为零"
    },
    {
      "id": "ps03-q5",
      "kpId": "ps03",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：滑雪者下坡速度在5 s内增加了25 m/s，其加速度大小为多少？",
      "options": [],
      "answer": "5 m/s²",
      "explanation": "a=Δv/Δt=25/5=5 m/s²。",
      "rootCauseHint": "加速度与速度混淆；常见误解：速度大加速度就大，或加速度为零速度也为零"
    },
    {
      "id": "ps04-q1",
      "kpId": "ps04",
      "type": "choice",
      "difficulty": 1,
      "stem": "小车初速度2 m/s、加速度3 m/s²匀加速运动3 s，末速度为多少？",
      "options": [
        "5 m/s",
        "9 m/s",
        "18 m/s",
        "11 m/s"
      ],
      "answer": "11 m/s",
      "explanation": "v=v₀+at=2+3×3=11 m/s。",
      "rootCauseHint": "漏乘时间或漏初速度；常见误解：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式"
    },
    {
      "id": "ps04-q2",
      "kpId": "ps04",
      "type": "choice",
      "difficulty": 2,
      "stem": "列车初速度5 m/s、加速度2 m/s²匀加速运动3 s，末速度为多少？",
      "options": [
        "11 m/s",
        "7 m/s",
        "6 m/s",
        "30 m/s"
      ],
      "answer": "11 m/s",
      "explanation": "v=v₀+at=5+2×3=11 m/s。",
      "rootCauseHint": "漏乘时间或漏初速度；常见误解：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式"
    },
    {
      "id": "ps04-q3",
      "kpId": "ps04",
      "type": "fill",
      "difficulty": 2,
      "stem": "自行车初速度0 m/s、加速度4 m/s²匀加速运动3 s，末速度为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "12 m/s",
      "explanation": "v=v₀+at=0+4×3=12 m/s。",
      "rootCauseHint": "漏乘时间或漏初速度；常见误解：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式"
    },
    {
      "id": "ps04-q4",
      "kpId": "ps04",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑块初速度10 m/s、加速度2 m/s²匀加速运动3 s，末速度为多少？",
      "options": [
        "12 m/s",
        "6 m/s",
        "16 m/s",
        "60 m/s"
      ],
      "answer": "16 m/s",
      "explanation": "v=v₀+at=10+2×3=16 m/s。",
      "rootCauseHint": "漏乘时间或漏初速度；常见误解：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式"
    },
    {
      "id": "ps04-q5",
      "kpId": "ps04",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：赛车初速度3 m/s、加速度5 m/s²匀加速运动3 s，末速度为多少？",
      "options": [],
      "answer": "18 m/s",
      "explanation": "v=v₀+at=3+5×3=18 m/s。",
      "rootCauseHint": "漏乘时间或漏初速度；常见误解：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式"
    },
    {
      "id": "ps05-q1",
      "kpId": "ps05",
      "type": "choice",
      "difficulty": 1,
      "stem": "钢球由静止自由下落1 s（g取10 m/s²，不计空气阻力），下落高度为多少？",
      "options": [
        "5 m",
        "10 m",
        "15 m",
        "7.5 m"
      ],
      "answer": "5 m",
      "explanation": "h=½gt²=½×10×1²=5 m。",
      "rootCauseHint": "漏掉½或把第几秒与前几秒混淆；常见误解：重物落得更快，或第2秒内与前2秒混淆"
    },
    {
      "id": "ps05-q2",
      "kpId": "ps05",
      "type": "choice",
      "difficulty": 2,
      "stem": "苹果由静止自由下落2 s（g取10 m/s²，不计空气阻力），下落高度为多少？",
      "options": [
        "30 m",
        "20 m",
        "40 m",
        "10 m"
      ],
      "answer": "20 m",
      "explanation": "h=½gt²=½×10×2²=20 m。",
      "rootCauseHint": "漏掉½或把第几秒与前几秒混淆；常见误解：重物落得更快，或第2秒内与前2秒混淆"
    },
    {
      "id": "ps05-q3",
      "kpId": "ps05",
      "type": "fill",
      "difficulty": 2,
      "stem": "石块由静止自由下落3 s（g取10 m/s²，不计空气阻力），下落高度为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "45 m",
      "explanation": "h=½gt²=½×10×3²=45 m。",
      "rootCauseHint": "漏掉½或把第几秒与前几秒混淆；常见误解：重物落得更快，或第2秒内与前2秒混淆"
    },
    {
      "id": "ps05-q4",
      "kpId": "ps05",
      "type": "choice",
      "difficulty": 2,
      "stem": "跳水运动员（近似）由静止自由下落4 s（g取10 m/s²，不计空气阻力），下落高度为多少？",
      "options": [
        "40 m",
        "160 m",
        "20 m",
        "80 m"
      ],
      "answer": "80 m",
      "explanation": "h=½gt²=½×10×4²=80 m。",
      "rootCauseHint": "漏掉½或把第几秒与前几秒混淆；常见误解：重物落得更快，或第2秒内与前2秒混淆"
    },
    {
      "id": "ps05-q5",
      "kpId": "ps05",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：实验小球由静止自由下落5 s（g取10 m/s²，不计空气阻力），下落高度为多少？",
      "options": [],
      "answer": "125 m",
      "explanation": "h=½gt²=½×10×5²=125 m。",
      "rootCauseHint": "漏掉½或把第几秒与前几秒混淆；常见误解：重物落得更快，或第2秒内与前2秒混淆"
    },
    {
      "id": "ps06-q1",
      "kpId": "ps06",
      "type": "choice",
      "difficulty": 1,
      "stem": "木箱质量5 kg放在水平面，动摩擦因数0.2（g取10 m/s²），滑动时摩擦力大小为多少？",
      "options": [
        "50 N",
        "10 N",
        "1 N",
        "25 N"
      ],
      "answer": "10 N",
      "explanation": "N=mg=5×10 N，f=μN=0.2×5×10=10 N。",
      "rootCauseHint": "把摩擦力等同重力或漏g；常见误解：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN"
    },
    {
      "id": "ps06-q2",
      "kpId": "ps06",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑块质量10 kg放在水平面，动摩擦因数0.2（g取10 m/s²），滑动时摩擦力大小为多少？",
      "options": [
        "100 N",
        "2 N",
        "20 N",
        "50 N"
      ],
      "answer": "20 N",
      "explanation": "N=mg=10×10 N，f=μN=0.2×10×10=20 N。",
      "rootCauseHint": "把摩擦力等同重力或漏g；常见误解：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN"
    },
    {
      "id": "ps06-q3",
      "kpId": "ps06",
      "type": "fill",
      "difficulty": 2,
      "stem": "行李箱质量2 kg放在水平面，动摩擦因数0.2（g取10 m/s²），滑动时摩擦力大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "4 N",
      "explanation": "N=mg=2×10 N，f=μN=0.2×2×10=4 N。",
      "rootCauseHint": "把摩擦力等同重力或漏g；常见误解：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN"
    },
    {
      "id": "ps06-q4",
      "kpId": "ps06",
      "type": "choice",
      "difficulty": 2,
      "stem": "冰壶（近似）质量20 kg放在水平面，动摩擦因数0.2（g取10 m/s²），滑动时摩擦力大小为多少？",
      "options": [
        "40 N",
        "200 N",
        "4 N",
        "100 N"
      ],
      "answer": "40 N",
      "explanation": "N=mg=20×10 N，f=μN=0.2×20×10=40 N。",
      "rootCauseHint": "把摩擦力等同重力或漏g；常见误解：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN"
    },
    {
      "id": "ps06-q5",
      "kpId": "ps06",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：书柜质量8 kg放在水平面，动摩擦因数0.2（g取10 m/s²），滑动时摩擦力大小为多少？",
      "options": [],
      "answer": "16 N",
      "explanation": "N=mg=8×10 N，f=μN=0.2×8×10=16 N。",
      "rootCauseHint": "把摩擦力等同重力或漏g；常见误解：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN"
    },
    {
      "id": "ps07-q1",
      "kpId": "ps07",
      "type": "choice",
      "difficulty": 1,
      "stem": "吊环受两个互相垂直的力，大小分别为3 N和4 N，合力大小为多少？",
      "options": [
        "7 N",
        "1 N",
        "5 N",
        "1.2 N"
      ],
      "answer": "5 N",
      "explanation": "垂直合成用勾股：√(3²+4²)=5 N。",
      "rootCauseHint": "力直接代数相加；常见误解：把两个力大小直接相加当合力，或分解时漏掉分量方向"
    },
    {
      "id": "ps07-q2",
      "kpId": "ps07",
      "type": "choice",
      "difficulty": 2,
      "stem": "风筝受两个互相垂直的力，大小分别为6 N和8 N，合力大小为多少？",
      "options": [
        "14 N",
        "2 N",
        "4.8 N",
        "10 N"
      ],
      "answer": "10 N",
      "explanation": "垂直合成用勾股：√(6²+8²)=10 N。",
      "rootCauseHint": "力直接代数相加；常见误解：把两个力大小直接相加当合力，或分解时漏掉分量方向"
    },
    {
      "id": "ps07-q3",
      "kpId": "ps07",
      "type": "fill",
      "difficulty": 2,
      "stem": "无人机受两个互相垂直的力，大小分别为5 N和12 N，合力大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "13 N",
      "explanation": "垂直合成用勾股：√(5²+12²)=13 N。",
      "rootCauseHint": "力直接代数相加；常见误解：把两个力大小直接相加当合力，或分解时漏掉分量方向"
    },
    {
      "id": "ps07-q4",
      "kpId": "ps07",
      "type": "choice",
      "difficulty": 2,
      "stem": "帆船受两个互相垂直的力，大小分别为9 N和12 N，合力大小为多少？",
      "options": [
        "21 N",
        "15 N",
        "3 N",
        "10.8 N"
      ],
      "answer": "15 N",
      "explanation": "垂直合成用勾股：√(9²+12²)=15 N。",
      "rootCauseHint": "力直接代数相加；常见误解：把两个力大小直接相加当合力，或分解时漏掉分量方向"
    },
    {
      "id": "ps07-q5",
      "kpId": "ps07",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：起重机吊钩受两个互相垂直的力，大小分别为8 N和15 N，合力大小为多少？",
      "options": [],
      "answer": "17 N",
      "explanation": "垂直合成用勾股：√(8²+15²)=17 N。",
      "rootCauseHint": "力直接代数相加；常见误解：把两个力大小直接相加当合力，或分解时漏掉分量方向"
    },
    {
      "id": "ps08-q1",
      "kpId": "ps08",
      "type": "choice",
      "difficulty": 1,
      "stem": "手推墙对另一物体施加10 N作用力，另一物体对它的反作用力大小为多少？",
      "options": [
        "0 N",
        "20 N",
        "5 N",
        "10 N"
      ],
      "answer": "10 N",
      "explanation": "作用力与反作用力等大，均为10 N，方向相反、作用在不同物体。",
      "rootCauseHint": "以为反作用力抵消或大小不同；常见误解：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大"
    },
    {
      "id": "ps08-q2",
      "kpId": "ps08",
      "type": "choice",
      "difficulty": 2,
      "stem": "磁铁对另一物体施加50 N作用力，另一物体对它的反作用力大小为多少？",
      "options": [
        "50 N",
        "0 N",
        "100 N",
        "25 N"
      ],
      "answer": "50 N",
      "explanation": "作用力与反作用力等大，均为50 N，方向相反、作用在不同物体。",
      "rootCauseHint": "以为反作用力抵消或大小不同；常见误解：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大"
    },
    {
      "id": "ps08-q3",
      "kpId": "ps08",
      "type": "fill",
      "difficulty": 2,
      "stem": "火箭喷气对另一物体施加200 N作用力，另一物体对它的反作用力大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "200 N",
      "explanation": "作用力与反作用力等大，均为200 N，方向相反、作用在不同物体。",
      "rootCauseHint": "以为反作用力抵消或大小不同；常见误解：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大"
    },
    {
      "id": "ps08-q4",
      "kpId": "ps08",
      "type": "choice",
      "difficulty": 2,
      "stem": "脚蹬地面对另一物体施加30 N作用力，另一物体对它的反作用力大小为多少？",
      "options": [
        "0 N",
        "60 N",
        "30 N",
        "15 N"
      ],
      "answer": "30 N",
      "explanation": "作用力与反作用力等大，均为30 N，方向相反、作用在不同物体。",
      "rootCauseHint": "以为反作用力抵消或大小不同；常见误解：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大"
    },
    {
      "id": "ps08-q5",
      "kpId": "ps08",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：两车相撞对另一物体施加80 N作用力，另一物体对它的反作用力大小为多少？",
      "options": [],
      "answer": "80 N",
      "explanation": "作用力与反作用力等大，均为80 N，方向相反、作用在不同物体。",
      "rootCauseHint": "以为反作用力抵消或大小不同；常见误解：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大"
    },
    {
      "id": "ps09-q1",
      "kpId": "ps09",
      "type": "choice",
      "difficulty": 1,
      "stem": "小车质量2 kg，所受合外力10 N，其加速度大小为多少？",
      "options": [
        "5 m/s²",
        "20 m/s²",
        "0.2 m/s²",
        "8 m/s²"
      ],
      "answer": "5 m/s²",
      "explanation": "a=F合/m=10/2=5 m/s²。",
      "rootCauseHint": "用单个力代替合力或公式倒置；常见误解：用某一个力代替合力，或加速度方向与速度方向混淆"
    },
    {
      "id": "ps09-q2",
      "kpId": "ps09",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑块质量5 kg，所受合外力20 N，其加速度大小为多少？",
      "options": [
        "100 m/s²",
        "4 m/s²",
        "0.25 m/s²",
        "15 m/s²"
      ],
      "answer": "4 m/s²",
      "explanation": "a=F合/m=20/5=4 m/s²。",
      "rootCauseHint": "用单个力代替合力或公式倒置；常见误解：用某一个力代替合力，或加速度方向与速度方向混淆"
    },
    {
      "id": "ps09-q3",
      "kpId": "ps09",
      "type": "fill",
      "difficulty": 2,
      "stem": "电梯质量10 kg，所受合外力30 N，其加速度大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "3 m/s²",
      "explanation": "a=F合/m=30/10=3 m/s²。",
      "rootCauseHint": "用单个力代替合力或公式倒置；常见误解：用某一个力代替合力，或加速度方向与速度方向混淆"
    },
    {
      "id": "ps09-q4",
      "kpId": "ps09",
      "type": "choice",
      "difficulty": 2,
      "stem": "无人机质量4 kg，所受合外力12 N，其加速度大小为多少？",
      "options": [
        "48 m/s²",
        "0.333333 m/s²",
        "8 m/s²",
        "3 m/s²"
      ],
      "answer": "3 m/s²",
      "explanation": "a=F合/m=12/4=3 m/s²。",
      "rootCauseHint": "用单个力代替合力或公式倒置；常见误解：用某一个力代替合力，或加速度方向与速度方向混淆"
    },
    {
      "id": "ps09-q5",
      "kpId": "ps09",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：雪橇质量20 kg，所受合外力100 N，其加速度大小为多少？",
      "options": [],
      "answer": "5 m/s²",
      "explanation": "a=F合/m=100/20=5 m/s²。",
      "rootCauseHint": "用单个力代替合力或公式倒置；常见误解：用某一个力代替合力，或加速度方向与速度方向混淆"
    },
    {
      "id": "ps10-q1",
      "kpId": "ps10",
      "type": "choice",
      "difficulty": 1,
      "stem": "学生质量50 kg在电梯中以2 m/s²向上加速（g取10 m/s²），人对地板压力大小为多少？",
      "options": [
        "400 N",
        "600 N",
        "500 N",
        "100 N"
      ],
      "answer": "600 N",
      "explanation": "超重：FN−mg=ma，FN=m(g+a)=50×(10+2)=600 N。",
      "rootCauseHint": "按速度方向判超重失重；常见误解：向上运动就是超重、向下运动就是失重"
    },
    {
      "id": "ps10-q2",
      "kpId": "ps10",
      "type": "choice",
      "difficulty": 2,
      "stem": "乘客质量60 kg在电梯中以1 m/s²向上加速（g取10 m/s²），人对地板压力大小为多少？",
      "options": [
        "540 N",
        "600 N",
        "660 N",
        "60 N"
      ],
      "answer": "660 N",
      "explanation": "超重：FN−mg=ma，FN=m(g+a)=60×(10+1)=660 N。",
      "rootCauseHint": "按速度方向判超重失重；常见误解：向上运动就是超重、向下运动就是失重"
    },
    {
      "id": "ps10-q3",
      "kpId": "ps10",
      "type": "fill",
      "difficulty": 2,
      "stem": "实验员质量40 kg在电梯中以2 m/s²向上加速（g取10 m/s²），人对地板压力大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "480 N",
      "explanation": "超重：FN−mg=ma，FN=m(g+a)=40×(10+2)=480 N。",
      "rootCauseHint": "按速度方向判超重失重；常见误解：向上运动就是超重、向下运动就是失重"
    },
    {
      "id": "ps10-q4",
      "kpId": "ps10",
      "type": "choice",
      "difficulty": 2,
      "stem": "儿童质量70 kg在电梯中以3 m/s²向上加速（g取10 m/s²），人对地板压力大小为多少？",
      "options": [
        "910 N",
        "490 N",
        "700 N",
        "210 N"
      ],
      "answer": "910 N",
      "explanation": "超重：FN−mg=ma，FN=m(g+a)=70×(10+3)=910 N。",
      "rootCauseHint": "按速度方向判超重失重；常见误解：向上运动就是超重、向下运动就是失重"
    },
    {
      "id": "ps10-q5",
      "kpId": "ps10",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：运动员质量55 kg在电梯中以1 m/s²向上加速（g取10 m/s²），人对地板压力大小为多少？",
      "options": [],
      "answer": "605 N",
      "explanation": "超重：FN−mg=ma，FN=m(g+a)=55×(10+1)=605 N。",
      "rootCauseHint": "按速度方向判超重失重；常见误解：向上运动就是超重、向下运动就是失重"
    },
    {
      "id": "ps11-q1",
      "kpId": "ps11",
      "type": "choice",
      "difficulty": 1,
      "stem": "小船渡河水平分速度3 m/s、竖直分速度4 m/s，合速度大小为多少？",
      "options": [
        "7 m/s",
        "1 m/s",
        "5 m/s",
        "1.2 m/s"
      ],
      "answer": "5 m/s",
      "explanation": "合速度√(3²+4²)=5 m/s。",
      "rootCauseHint": "分速度代数相加；常见误解：合运动时间等于各分运动时间之和"
    },
    {
      "id": "ps11-q2",
      "kpId": "ps11",
      "type": "choice",
      "difficulty": 2,
      "stem": "无人机水平分速度6 m/s、竖直分速度8 m/s，合速度大小为多少？",
      "options": [
        "14 m/s",
        "2 m/s",
        "4.8 m/s",
        "10 m/s"
      ],
      "answer": "10 m/s",
      "explanation": "合速度√(6²+8²)=10 m/s。",
      "rootCauseHint": "分速度代数相加；常见误解：合运动时间等于各分运动时间之和"
    },
    {
      "id": "ps11-q3",
      "kpId": "ps11",
      "type": "fill",
      "difficulty": 2,
      "stem": "抛出的球水平分速度5 m/s、竖直分速度12 m/s，合速度大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "13 m/s",
      "explanation": "合速度√(5²+12²)=13 m/s。",
      "rootCauseHint": "分速度代数相加；常见误解：合运动时间等于各分运动时间之和"
    },
    {
      "id": "ps11-q4",
      "kpId": "ps11",
      "type": "choice",
      "difficulty": 2,
      "stem": "雨滴（风中）水平分速度9 m/s、竖直分速度12 m/s，合速度大小为多少？",
      "options": [
        "21 m/s",
        "15 m/s",
        "3 m/s",
        "10.8 m/s"
      ],
      "answer": "15 m/s",
      "explanation": "合速度√(9²+12²)=15 m/s。",
      "rootCauseHint": "分速度代数相加；常见误解：合运动时间等于各分运动时间之和"
    },
    {
      "id": "ps11-q5",
      "kpId": "ps11",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：滑翔机水平分速度8 m/s、竖直分速度15 m/s，合速度大小为多少？",
      "options": [],
      "answer": "17 m/s",
      "explanation": "合速度√(8²+15²)=17 m/s。",
      "rootCauseHint": "分速度代数相加；常见误解：合运动时间等于各分运动时间之和"
    },
    {
      "id": "ps12-q1",
      "kpId": "ps12",
      "type": "choice",
      "difficulty": 1,
      "stem": "钢球以10 m/s水平抛出，下落高度5 m（g取10 m/s²），水平射程为多少？",
      "options": [
        "5 m",
        "7.5 m",
        "20 m",
        "10 m"
      ],
      "answer": "10 m",
      "explanation": "t=√(2h/g)=√(2×5/10) s，x=v₀t=10 m。",
      "rootCauseHint": "以为初速度决定下落时间；常见误解：初速度越大落地时间越长"
    },
    {
      "id": "ps12-q2",
      "kpId": "ps12",
      "type": "choice",
      "difficulty": 2,
      "stem": "飞镖以20 m/s水平抛出，下落高度20 m（g取10 m/s²），水平射程为多少？",
      "options": [
        "40 m",
        "60 m",
        "20 m",
        "90 m"
      ],
      "answer": "40 m",
      "explanation": "t=√(2h/g)=√(2×20/10) s，x=v₀t=40 m。",
      "rootCauseHint": "以为初速度决定下落时间；常见误解：初速度越大落地时间越长"
    },
    {
      "id": "ps12-q3",
      "kpId": "ps12",
      "type": "fill",
      "difficulty": 2,
      "stem": "跳台运动员以5 m/s水平抛出，下落高度5 m（g取10 m/s²），水平射程为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "5 m",
      "explanation": "t=√(2h/g)=√(2×5/10) s，x=v₀t=5 m。",
      "rootCauseHint": "以为初速度决定下落时间；常见误解：初速度越大落地时间越长"
    },
    {
      "id": "ps12-q4",
      "kpId": "ps12",
      "type": "choice",
      "difficulty": 2,
      "stem": "水流以15 m/s水平抛出，下落高度20 m（g取10 m/s²），水平射程为多少？",
      "options": [
        "45 m",
        "20 m",
        "30 m",
        "67.5 m"
      ],
      "answer": "30 m",
      "explanation": "t=√(2h/g)=√(2×20/10) s，x=v₀t=30 m。",
      "rootCauseHint": "以为初速度决定下落时间；常见误解：初速度越大落地时间越长"
    },
    {
      "id": "ps12-q5",
      "kpId": "ps12",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：实验滑块以8 m/s水平抛出，下落高度5 m（g取10 m/s²），水平射程为多少？",
      "options": [],
      "answer": "8 m",
      "explanation": "t=√(2h/g)=√(2×5/10) s，x=v₀t=8 m。",
      "rootCauseHint": "以为初速度决定下落时间；常见误解：初速度越大落地时间越长"
    },
    {
      "id": "ps13-q1",
      "kpId": "ps13",
      "type": "choice",
      "difficulty": 1,
      "stem": "小球质量1 kg以10 m/s做半径5 m匀速圆周运动，向心力大小为多少？",
      "options": [
        "20 N",
        "2 N",
        "100 N",
        "30 N"
      ],
      "answer": "20 N",
      "explanation": "F=mv²/r=1×10²/5=20 N。",
      "rootCauseHint": "漏速度平方或漏质量；常见误解：把向心力当成独立的新力再与重力弹力叠加"
    },
    {
      "id": "ps13-q2",
      "kpId": "ps13",
      "type": "choice",
      "difficulty": 2,
      "stem": "过山车小车质量2 kg以5 m/s做半径5 m匀速圆周运动，向心力大小为多少？",
      "options": [
        "2 N",
        "10 N",
        "50 N",
        "5 N"
      ],
      "answer": "10 N",
      "explanation": "F=mv²/r=2×5²/5=10 N。",
      "rootCauseHint": "漏速度平方或漏质量；常见误解：把向心力当成独立的新力再与重力弹力叠加"
    },
    {
      "id": "ps13-q3",
      "kpId": "ps13",
      "type": "fill",
      "difficulty": 2,
      "stem": "旋转木马乘客质量5 kg以10 m/s做半径5 m匀速圆周运动，向心力大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "100 N",
      "explanation": "F=mv²/r=5×10²/5=100 N。",
      "rootCauseHint": "漏速度平方或漏质量；常见误解：把向心力当成独立的新力再与重力弹力叠加"
    },
    {
      "id": "ps13-q4",
      "kpId": "ps13",
      "type": "choice",
      "difficulty": 2,
      "stem": "卫星模型质量1 kg以5 m/s做半径5 m匀速圆周运动，向心力大小为多少？",
      "options": [
        "1 N",
        "25 N",
        "7.5 N",
        "5 N"
      ],
      "answer": "5 N",
      "explanation": "F=mv²/r=1×5²/5=5 N。",
      "rootCauseHint": "漏速度平方或漏质量；常见误解：把向心力当成独立的新力再与重力弹力叠加"
    },
    {
      "id": "ps13-q5",
      "kpId": "ps13",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：赛车质量10 kg以10 m/s做半径5 m匀速圆周运动，向心力大小为多少？",
      "options": [],
      "answer": "200 N",
      "explanation": "F=mv²/r=10×10²/5=200 N。",
      "rootCauseHint": "漏速度平方或漏质量；常见误解：把向心力当成独立的新力再与重力弹力叠加"
    },
    {
      "id": "ps14-q1",
      "kpId": "ps14",
      "type": "choice",
      "difficulty": 1,
      "stem": "两质点距离变为原来的2倍（质量不变），卫星所受万有引力变为原来的几分之一？即新引力与原引力之比为多少？",
      "options": [
        "0.5",
        "0.25",
        "4",
        "1"
      ],
      "answer": "0.25",
      "explanation": "F∝1/r²，距离2倍则引力变为1/2²=0.25。",
      "rootCauseHint": "与距离成反比而非平方反比；常见误解：距离加倍引力减半（应为四分之一）"
    },
    {
      "id": "ps14-q2",
      "kpId": "ps14",
      "type": "choice",
      "difficulty": 2,
      "stem": "两质点距离变为原来的3倍（质量不变），月球所受万有引力变为原来的几分之一？即新引力与原引力之比为多少？",
      "options": [
        "0.3333",
        "9",
        "0.1111",
        "1"
      ],
      "answer": "0.1111",
      "explanation": "F∝1/r²，距离3倍则引力变为1/3²=0.1111。",
      "rootCauseHint": "与距离成反比而非平方反比；常见误解：距离加倍引力减半（应为四分之一）"
    },
    {
      "id": "ps14-q3",
      "kpId": "ps14",
      "type": "fill",
      "difficulty": 2,
      "stem": "两质点距离变为原来的4倍（质量不变），探测器所受万有引力变为原来的几分之一？即新引力与原引力之比为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.0625",
      "explanation": "F∝1/r²，距离4倍则引力变为1/4²=0.0625。",
      "rootCauseHint": "与距离成反比而非平方反比；常见误解：距离加倍引力减半（应为四分之一）"
    },
    {
      "id": "ps14-q4",
      "kpId": "ps14",
      "type": "choice",
      "difficulty": 2,
      "stem": "两质点距离变为原来的5倍（质量不变），行星所受万有引力变为原来的几分之一？即新引力与原引力之比为多少？",
      "options": [
        "0.04",
        "0.2",
        "25",
        "1"
      ],
      "answer": "0.04",
      "explanation": "F∝1/r²，距离5倍则引力变为1/5²=0.04。",
      "rootCauseHint": "与距离成反比而非平方反比；常见误解：距离加倍引力减半（应为四分之一）"
    },
    {
      "id": "ps14-q5",
      "kpId": "ps14",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：两质点距离变为原来的10倍（质量不变），空间站所受万有引力变为原来的几分之一？即新引力与原引力之比为多少？",
      "options": [],
      "answer": "0.01",
      "explanation": "F∝1/r²，距离10倍则引力变为1/10²=0.01。",
      "rootCauseHint": "与距离成反比而非平方反比；常见误解：距离加倍引力减半（应为四分之一）"
    },
    {
      "id": "ps15-q1",
      "kpId": "ps15",
      "type": "choice",
      "difficulty": 1,
      "stem": "近地圆轨道速度约7.9 km/s。轨道半径变为4倍时，气象卫星圆轨道速度约为多少？",
      "options": [
        "15.8 km/s",
        "7.9 km/s",
        "3.95 km/s",
        "1.98 km/s"
      ],
      "answer": "3.95 km/s",
      "explanation": "v∝1/√r，v=7.9/√4=3.95 km/s。",
      "rootCauseHint": "以为轨道越高速度越大；常见误解：轨道越高卫星速度越大"
    },
    {
      "id": "ps15-q2",
      "kpId": "ps15",
      "type": "choice",
      "difficulty": 2,
      "stem": "近地圆轨道速度约8 km/s。轨道半径变为4倍时，导航卫星圆轨道速度约为多少？",
      "options": [
        "16 km/s",
        "8 km/s",
        "2 km/s",
        "4 km/s"
      ],
      "answer": "4 km/s",
      "explanation": "v∝1/√r，v=8/√4=4 km/s。",
      "rootCauseHint": "以为轨道越高速度越大；常见误解：轨道越高卫星速度越大"
    },
    {
      "id": "ps15-q3",
      "kpId": "ps15",
      "type": "fill",
      "difficulty": 2,
      "stem": "近地圆轨道速度约6 km/s。轨道半径变为9倍时，遥感卫星圆轨道速度约为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "2 km/s",
      "explanation": "v∝1/√r，v=6/√9=2 km/s。",
      "rootCauseHint": "以为轨道越高速度越大；常见误解：轨道越高卫星速度越大"
    },
    {
      "id": "ps15-q4",
      "kpId": "ps15",
      "type": "choice",
      "difficulty": 2,
      "stem": "近地圆轨道速度约10 km/s。轨道半径变为4倍时，通信卫星圆轨道速度约为多少？",
      "options": [
        "20 km/s",
        "5 km/s",
        "10 km/s",
        "2.5 km/s"
      ],
      "answer": "5 km/s",
      "explanation": "v∝1/√r，v=10/√4=5 km/s。",
      "rootCauseHint": "以为轨道越高速度越大；常见误解：轨道越高卫星速度越大"
    },
    {
      "id": "ps15-q5",
      "kpId": "ps15",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：近地圆轨道速度约9 km/s。轨道半径变为9倍时，实验卫星圆轨道速度约为多少？",
      "options": [],
      "answer": "3 km/s",
      "explanation": "v∝1/√r，v=9/√9=3 km/s。",
      "rootCauseHint": "以为轨道越高速度越大；常见误解：轨道越高卫星速度越大"
    },
    {
      "id": "ps16-q1",
      "kpId": "ps16",
      "type": "choice",
      "difficulty": 1,
      "stem": "箱子受10 N水平推力沿水平方向移动5 m，推力做功为多少？",
      "options": [
        "2 J",
        "15 J",
        "0 J",
        "50 J"
      ],
      "answer": "50 J",
      "explanation": "W=Fl=10×5=50 J。",
      "rootCauseHint": "功与功率混淆或垂直误判；常见误解：力与位移垂直也做功，或功率大做功一定多"
    },
    {
      "id": "ps16-q2",
      "kpId": "ps16",
      "type": "choice",
      "difficulty": 2,
      "stem": "小车受20 N水平推力沿水平方向移动3 m，推力做功为多少？",
      "options": [
        "60 J",
        "6.666667 J",
        "23 J",
        "0 J"
      ],
      "answer": "60 J",
      "explanation": "W=Fl=20×3=60 J。",
      "rootCauseHint": "功与功率混淆或垂直误判；常见误解：力与位移垂直也做功，或功率大做功一定多"
    },
    {
      "id": "ps16-q3",
      "kpId": "ps16",
      "type": "fill",
      "difficulty": 2,
      "stem": "行李箱受5 N水平推力沿水平方向移动8 m，推力做功为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "40 J",
      "explanation": "W=Fl=5×8=40 J。",
      "rootCauseHint": "功与功率混淆或垂直误判；常见误解：力与位移垂直也做功，或功率大做功一定多"
    },
    {
      "id": "ps16-q4",
      "kpId": "ps16",
      "type": "choice",
      "difficulty": 2,
      "stem": "雪橇受50 N水平推力沿水平方向移动2 m，推力做功为多少？",
      "options": [
        "25 J",
        "52 J",
        "100 J",
        "0 J"
      ],
      "answer": "100 J",
      "explanation": "W=Fl=50×2=100 J。",
      "rootCauseHint": "功与功率混淆或垂直误判；常见误解：力与位移垂直也做功，或功率大做功一定多"
    },
    {
      "id": "ps16-q5",
      "kpId": "ps16",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：推车受12 N水平推力沿水平方向移动10 m，推力做功为多少？",
      "options": [],
      "answer": "120 J",
      "explanation": "W=Fl=12×10=120 J。",
      "rootCauseHint": "功与功率混淆或垂直误判；常见误解：力与位移垂直也做功，或功率大做功一定多"
    },
    {
      "id": "ps17-q1",
      "kpId": "ps17",
      "type": "choice",
      "difficulty": 1,
      "stem": "小球质量2 kg、速度3 m/s，动能为多少？",
      "options": [
        "9 J",
        "18 J",
        "6 J",
        "3 J"
      ],
      "answer": "9 J",
      "explanation": "Ek=½mv²=½×2×3²=9 J。",
      "rootCauseHint": "漏½或漏速度平方；常见误解：动能与速度成正比，漏掉½"
    },
    {
      "id": "ps17-q2",
      "kpId": "ps17",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑块质量1 kg、速度10 m/s，动能为多少？",
      "options": [
        "100 J",
        "50 J",
        "10 J",
        "5 J"
      ],
      "answer": "50 J",
      "explanation": "Ek=½mv²=½×1×10²=50 J。",
      "rootCauseHint": "漏½或漏速度平方；常见误解：动能与速度成正比，漏掉½"
    },
    {
      "id": "ps17-q3",
      "kpId": "ps17",
      "type": "fill",
      "difficulty": 2,
      "stem": "汽车模型质量4 kg、速度5 m/s，动能为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "50 J",
      "explanation": "Ek=½mv²=½×4×5²=50 J。",
      "rootCauseHint": "漏½或漏速度平方；常见误解：动能与速度成正比，漏掉½"
    },
    {
      "id": "ps17-q4",
      "kpId": "ps17",
      "type": "choice",
      "difficulty": 2,
      "stem": "运动员质量2 kg、速度10 m/s，动能为多少？",
      "options": [
        "200 J",
        "20 J",
        "10 J",
        "100 J"
      ],
      "answer": "100 J",
      "explanation": "Ek=½mv²=½×2×10²=100 J。",
      "rootCauseHint": "漏½或漏速度平方；常见误解：动能与速度成正比，漏掉½"
    },
    {
      "id": "ps17-q5",
      "kpId": "ps17",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：子弹模型质量10 kg、速度2 m/s，动能为多少？",
      "options": [],
      "answer": "20 J",
      "explanation": "Ek=½mv²=½×10×2²=20 J。",
      "rootCauseHint": "漏½或漏速度平方；常见误解：动能与速度成正比，漏掉½"
    },
    {
      "id": "ps18-q1",
      "kpId": "ps18",
      "type": "choice",
      "difficulty": 1,
      "stem": "书本质量1 kg被举高10 m（g取10 m/s²），重力势能增加多少？",
      "options": [
        "10 J",
        "100 J",
        "15 J",
        "50 J"
      ],
      "answer": "100 J",
      "explanation": "ΔEp=mgh=1×10×10=100 J。",
      "rootCauseHint": "漏g或参考面混淆；常见误解：势能大小与参考面无关（应是变化量无关）"
    },
    {
      "id": "ps18-q2",
      "kpId": "ps18",
      "type": "choice",
      "difficulty": 2,
      "stem": "水桶质量2 kg被举高5 m（g取10 m/s²），重力势能增加多少？",
      "options": [
        "10 J",
        "20 J",
        "100 J",
        "50 J"
      ],
      "answer": "100 J",
      "explanation": "ΔEp=mgh=2×10×5=100 J。",
      "rootCauseHint": "漏g或参考面混淆；常见误解：势能大小与参考面无关（应是变化量无关）"
    },
    {
      "id": "ps18-q3",
      "kpId": "ps18",
      "type": "fill",
      "difficulty": 2,
      "stem": "杠铃质量5 kg被举高2 m（g取10 m/s²），重力势能增加多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "100 J",
      "explanation": "ΔEp=mgh=5×10×2=100 J。",
      "rootCauseHint": "漏g或参考面混淆；常见误解：势能大小与参考面无关（应是变化量无关）"
    },
    {
      "id": "ps18-q4",
      "kpId": "ps18",
      "type": "choice",
      "difficulty": 2,
      "stem": "砖块质量10 kg被举高3 m（g取10 m/s²），重力势能增加多少？",
      "options": [
        "300 J",
        "30 J",
        "100 J",
        "150 J"
      ],
      "answer": "300 J",
      "explanation": "ΔEp=mgh=10×10×3=300 J。",
      "rootCauseHint": "漏g或参考面混淆；常见误解：势能大小与参考面无关（应是变化量无关）"
    },
    {
      "id": "ps18-q5",
      "kpId": "ps18",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：背包质量3 kg被举高4 m（g取10 m/s²），重力势能增加多少？",
      "options": [],
      "answer": "120 J",
      "explanation": "ΔEp=mgh=3×10×4=120 J。",
      "rootCauseHint": "漏g或参考面混淆；常见误解：势能大小与参考面无关（应是变化量无关）"
    },
    {
      "id": "ps19-q1",
      "kpId": "ps19",
      "type": "choice",
      "difficulty": 1,
      "stem": "钢球由静止从5 m高处自由下落（g取10 m/s²，不计阻力），落地速度为多少？",
      "options": [
        "50 m/s",
        "7.07 m/s",
        "10 m/s",
        "15 m/s"
      ],
      "answer": "10 m/s",
      "explanation": "mgh=½mv²，v=√(2gh)=√(20×5)=10 m/s。",
      "rootCauseHint": "漏½或机械能条件不清；常见误解：只要有重力做功就机械能守恒，忽略摩擦"
    },
    {
      "id": "ps19-q2",
      "kpId": "ps19",
      "type": "choice",
      "difficulty": 2,
      "stem": "苹果由静止从20 m高处自由下落（g取10 m/s²，不计阻力），落地速度为多少？",
      "options": [
        "200 m/s",
        "14.14 m/s",
        "40 m/s",
        "20 m/s"
      ],
      "answer": "20 m/s",
      "explanation": "mgh=½mv²，v=√(2gh)=√(20×20)=20 m/s。",
      "rootCauseHint": "漏½或机械能条件不清；常见误解：只要有重力做功就机械能守恒，忽略摩擦"
    },
    {
      "id": "ps19-q3",
      "kpId": "ps19",
      "type": "fill",
      "difficulty": 2,
      "stem": "滑块由静止从1.25 m高处自由下落（g取10 m/s²，不计阻力），落地速度为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "5 m/s",
      "explanation": "mgh=½mv²，v=√(2gh)=√(20×1.25)=5 m/s。",
      "rootCauseHint": "漏½或机械能条件不清；常见误解：只要有重力做功就机械能守恒，忽略摩擦"
    },
    {
      "id": "ps19-q4",
      "kpId": "ps19",
      "type": "choice",
      "difficulty": 2,
      "stem": "跳水者（近似）由静止从45 m高处自由下落（g取10 m/s²，不计阻力），落地速度为多少？",
      "options": [
        "450 m/s",
        "30 m/s",
        "21.21 m/s",
        "90 m/s"
      ],
      "answer": "30 m/s",
      "explanation": "mgh=½mv²，v=√(2gh)=√(20×45)=30 m/s。",
      "rootCauseHint": "漏½或机械能条件不清；常见误解：只要有重力做功就机械能守恒，忽略摩擦"
    },
    {
      "id": "ps19-q5",
      "kpId": "ps19",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：石块由静止从80 m高处自由下落（g取10 m/s²，不计阻力），落地速度为多少？",
      "options": [],
      "answer": "40 m/s",
      "explanation": "mgh=½mv²，v=√(2gh)=√(20×80)=40 m/s。",
      "rootCauseHint": "漏½或机械能条件不清；常见误解：只要有重力做功就机械能守恒，忽略摩擦"
    },
    {
      "id": "ps20-q1",
      "kpId": "ps20",
      "type": "choice",
      "difficulty": 1,
      "stem": "两点电荷距离变为2倍（电荷量不变），带电小球间库仑力变为原来的多少倍？",
      "options": [
        "0.5",
        "2",
        "1",
        "0.25"
      ],
      "answer": "0.25",
      "explanation": "F∝1/r²，变为1/2²=0.25倍。",
      "rootCauseHint": "平方反比误作反比；常见误解：距离加倍库仑力减半，或电荷量可取任意值"
    },
    {
      "id": "ps20-q2",
      "kpId": "ps20",
      "type": "choice",
      "difficulty": 2,
      "stem": "两点电荷距离变为3倍（电荷量不变），离子间库仑力变为原来的多少倍？",
      "options": [
        "0.1111",
        "0.3333",
        "3",
        "1"
      ],
      "answer": "0.1111",
      "explanation": "F∝1/r²，变为1/3²=0.1111倍。",
      "rootCauseHint": "平方反比误作反比；常见误解：距离加倍库仑力减半，或电荷量可取任意值"
    },
    {
      "id": "ps20-q3",
      "kpId": "ps20",
      "type": "fill",
      "difficulty": 2,
      "stem": "两点电荷距离变为4倍（电荷量不变），尘埃颗粒间库仑力变为原来的多少倍？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.0625",
      "explanation": "F∝1/r²，变为1/4²=0.0625倍。",
      "rootCauseHint": "平方反比误作反比；常见误解：距离加倍库仑力减半，或电荷量可取任意值"
    },
    {
      "id": "ps20-q4",
      "kpId": "ps20",
      "type": "choice",
      "difficulty": 2,
      "stem": "两点电荷距离变为5倍（电荷量不变），实验电荷间库仑力变为原来的多少倍？",
      "options": [
        "0.2",
        "5",
        "0.04",
        "1"
      ],
      "answer": "0.04",
      "explanation": "F∝1/r²，变为1/5²=0.04倍。",
      "rootCauseHint": "平方反比误作反比；常见误解：距离加倍库仑力减半，或电荷量可取任意值"
    },
    {
      "id": "ps20-q5",
      "kpId": "ps20",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：两点电荷距离变为10倍（电荷量不变），液滴间库仑力变为原来的多少倍？",
      "options": [],
      "answer": "0.01",
      "explanation": "F∝1/r²，变为1/10²=0.01倍。",
      "rootCauseHint": "平方反比误作反比；常见误解：距离加倍库仑力减半，或电荷量可取任意值"
    },
    {
      "id": "ps21-q1",
      "kpId": "ps21",
      "type": "choice",
      "difficulty": 1,
      "stem": "试探电荷带电荷量0.001 C在电场中受力0.02 N，该处电场强度大小为多少？",
      "options": [
        "20 N/C",
        "0.00002 N/C",
        "0.05 N/C",
        "0.021 N/C"
      ],
      "answer": "20 N/C",
      "explanation": "E=F/q=0.02/0.001=20 N/C，与试探电荷无关。",
      "rootCauseHint": "以为E随试探电荷变化；常见误解：E与试探电荷量成正比，或电场线就是运动轨迹"
    },
    {
      "id": "ps21-q2",
      "kpId": "ps21",
      "type": "choice",
      "difficulty": 2,
      "stem": "带电液滴带电荷量0.002 C在电场中受力0.06 N，该处电场强度大小为多少？",
      "options": [
        "0.00012 N/C",
        "30 N/C",
        "0.033333 N/C",
        "0.062 N/C"
      ],
      "answer": "30 N/C",
      "explanation": "E=F/q=0.06/0.002=30 N/C，与试探电荷无关。",
      "rootCauseHint": "以为E随试探电荷变化；常见误解：E与试探电荷量成正比，或电场线就是运动轨迹"
    },
    {
      "id": "ps21-q3",
      "kpId": "ps21",
      "type": "fill",
      "difficulty": 2,
      "stem": "离子带电荷量0.01 C在电场中受力0.1 N，该处电场强度大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "10 N/C",
      "explanation": "E=F/q=0.1/0.01=10 N/C，与试探电荷无关。",
      "rootCauseHint": "以为E随试探电荷变化；常见误解：E与试探电荷量成正比，或电场线就是运动轨迹"
    },
    {
      "id": "ps21-q4",
      "kpId": "ps21",
      "type": "choice",
      "difficulty": 2,
      "stem": "尘埃带电荷量0.004 C在电场中受力0.04 N，该处电场强度大小为多少？",
      "options": [
        "0.00016 N/C",
        "0.1 N/C",
        "0.044 N/C",
        "10 N/C"
      ],
      "answer": "10 N/C",
      "explanation": "E=F/q=0.04/0.004=10 N/C，与试探电荷无关。",
      "rootCauseHint": "以为E随试探电荷变化；常见误解：E与试探电荷量成正比，或电场线就是运动轨迹"
    },
    {
      "id": "ps21-q5",
      "kpId": "ps21",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：小球带电荷量0.005 C在电场中受力0.15 N，该处电场强度大小为多少？",
      "options": [],
      "answer": "30 N/C",
      "explanation": "E=F/q=0.15/0.005=30 N/C，与试探电荷无关。",
      "rootCauseHint": "以为E随试探电荷变化；常见误解：E与试探电荷量成正比，或电场线就是运动轨迹"
    },
    {
      "id": "ps22-q1",
      "kpId": "ps22",
      "type": "choice",
      "difficulty": 1,
      "stem": "电荷量0.1 C的正电荷从A到B电场力做功20 J，A、B间电势差UAB为多少？",
      "options": [
        "2 V",
        "200 V",
        "0.005 V",
        "19.9 V"
      ],
      "answer": "200 V",
      "explanation": "UAB=WAB/q=20/0.1=200 V。",
      "rootCauseHint": "电势差与电势混淆；常见误解：电势高处电势能一定大（负电荷相反）"
    },
    {
      "id": "ps22-q2",
      "kpId": "ps22",
      "type": "choice",
      "difficulty": 2,
      "stem": "电荷量0.05 C的离子从A到B电场力做功10 J，A、B间电势差UAB为多少？",
      "options": [
        "0.5 V",
        "0.005 V",
        "200 V",
        "9.95 V"
      ],
      "answer": "200 V",
      "explanation": "UAB=WAB/q=10/0.05=200 V。",
      "rootCauseHint": "电势差与电势混淆；常见误解：电势高处电势能一定大（负电荷相反）"
    },
    {
      "id": "ps22-q3",
      "kpId": "ps22",
      "type": "fill",
      "difficulty": 2,
      "stem": "电荷量0.2 C的带电粒子从A到B电场力做功30 J，A、B间电势差UAB为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "150 V",
      "explanation": "UAB=WAB/q=30/0.2=150 V。",
      "rootCauseHint": "电势差与电势混淆；常见误解：电势高处电势能一定大（负电荷相反）"
    },
    {
      "id": "ps22-q4",
      "kpId": "ps22",
      "type": "choice",
      "difficulty": 2,
      "stem": "电荷量0.03 C的液滴从A到B电场力做功6 J，A、B间电势差UAB为多少？",
      "options": [
        "200 V",
        "0.18 V",
        "0.005 V",
        "5.97 V"
      ],
      "answer": "200 V",
      "explanation": "UAB=WAB/q=6/0.03=200 V。",
      "rootCauseHint": "电势差与电势混淆；常见误解：电势高处电势能一定大（负电荷相反）"
    },
    {
      "id": "ps22-q5",
      "kpId": "ps22",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：电荷量0.5 C的小球从A到B电场力做功100 J，A、B间电势差UAB为多少？",
      "options": [],
      "answer": "200 V",
      "explanation": "UAB=WAB/q=100/0.5=200 V。",
      "rootCauseHint": "电势差与电势混淆；常见误解：电势高处电势能一定大（负电荷相反）"
    },
    {
      "id": "ps23-q1",
      "kpId": "ps23",
      "type": "choice",
      "difficulty": 1,
      "stem": "平行板电容器带电荷量0.02 C、两板电压10 V，电容为多少？",
      "options": [
        "0.2 F",
        "500 F",
        "0.002 F",
        "10.02 F"
      ],
      "answer": "0.002 F",
      "explanation": "C=Q/U=0.02/10=0.002 F（数值经放大便于计算，真实电容通常为微法量级）。",
      "rootCauseHint": "以为电容随电荷量变化；常见误解：电荷量越大电容越大"
    },
    {
      "id": "ps23-q2",
      "kpId": "ps23",
      "type": "choice",
      "difficulty": 2,
      "stem": "实验电容电容器带电荷量0.06 C、两板电压20 V，电容为多少？",
      "options": [
        "1.2 F",
        "333.333333 F",
        "20.06 F",
        "0.003 F"
      ],
      "answer": "0.003 F",
      "explanation": "C=Q/U=0.06/20=0.003 F（数值经放大便于计算，真实电容通常为微法量级）。",
      "rootCauseHint": "以为电容随电荷量变化；常见误解：电荷量越大电容越大"
    },
    {
      "id": "ps23-q3",
      "kpId": "ps23",
      "type": "fill",
      "difficulty": 2,
      "stem": "储能电容电容器带电荷量0.1 C、两板电压50 V，电容为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.002 F",
      "explanation": "C=Q/U=0.1/50=0.002 F（数值经放大便于计算，真实电容通常为微法量级）。",
      "rootCauseHint": "以为电容随电荷量变化；常见误解：电荷量越大电容越大"
    },
    {
      "id": "ps23-q4",
      "kpId": "ps23",
      "type": "choice",
      "difficulty": 2,
      "stem": "相机闪光电容（模型）电容器带电荷量0.04 C、两板电压8 V，电容为多少？",
      "options": [
        "0.32 F",
        "0.005 F",
        "200 F",
        "8.04 F"
      ],
      "answer": "0.005 F",
      "explanation": "C=Q/U=0.04/8=0.005 F（数值经放大便于计算，真实电容通常为微法量级）。",
      "rootCauseHint": "以为电容随电荷量变化；常见误解：电荷量越大电容越大"
    },
    {
      "id": "ps23-q5",
      "kpId": "ps23",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：电路电容电容器带电荷量0.3 C、两板电压100 V，电容为多少？",
      "options": [],
      "answer": "0.003 F",
      "explanation": "C=Q/U=0.3/100=0.003 F（数值经放大便于计算，真实电容通常为微法量级）。",
      "rootCauseHint": "以为电容随电荷量变化；常见误解：电荷量越大电容越大"
    },
    {
      "id": "ps24-q1",
      "kpId": "ps24",
      "type": "choice",
      "difficulty": 1,
      "stem": "定值电阻电阻两端电压12 V、电流2 A，电阻为多少？",
      "options": [
        "24 Ω",
        "0.166667 Ω",
        "10 Ω",
        "6 Ω"
      ],
      "answer": "6 Ω",
      "explanation": "R=U/I=12/2=6 Ω。",
      "rootCauseHint": "以为电阻随电压变化；常见误解：电压越大电阻越大"
    },
    {
      "id": "ps24-q2",
      "kpId": "ps24",
      "type": "choice",
      "difficulty": 2,
      "stem": "灯丝（近似）电阻两端电压24 V、电流3 A，电阻为多少？",
      "options": [
        "8 Ω",
        "72 Ω",
        "0.125 Ω",
        "21 Ω"
      ],
      "answer": "8 Ω",
      "explanation": "R=U/I=24/3=8 Ω。",
      "rootCauseHint": "以为电阻随电压变化；常见误解：电压越大电阻越大"
    },
    {
      "id": "ps24-q3",
      "kpId": "ps24",
      "type": "fill",
      "difficulty": 2,
      "stem": "加热丝电阻两端电压10 V、电流0.5 A，电阻为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "20 Ω",
      "explanation": "R=U/I=10/0.5=20 Ω。",
      "rootCauseHint": "以为电阻随电压变化；常见误解：电压越大电阻越大"
    },
    {
      "id": "ps24-q4",
      "kpId": "ps24",
      "type": "choice",
      "difficulty": 2,
      "stem": "传感器电阻两端电压220 V、电流2 A，电阻为多少？",
      "options": [
        "440 Ω",
        "0.009091 Ω",
        "110 Ω",
        "218 Ω"
      ],
      "answer": "110 Ω",
      "explanation": "R=U/I=220/2=110 Ω。",
      "rootCauseHint": "以为电阻随电压变化；常见误解：电压越大电阻越大"
    },
    {
      "id": "ps24-q5",
      "kpId": "ps24",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：导线段电阻两端电压6 V、电流0.3 A，电阻为多少？",
      "options": [],
      "answer": "20 Ω",
      "explanation": "R=U/I=6/0.3=20 Ω。",
      "rootCauseHint": "以为电阻随电压变化；常见误解：电压越大电阻越大"
    },
    {
      "id": "ps25-q1",
      "kpId": "ps25",
      "type": "choice",
      "difficulty": 1,
      "stem": "电热水壶用电器电压220 V、电流5 A，电功率为多少？",
      "options": [
        "1100 W",
        "44 W",
        "225 W",
        "215 W"
      ],
      "answer": "1100 W",
      "explanation": "P=UI=220×5=1100 W。",
      "rootCauseHint": "电功与电功率混淆；常见误解：非纯电阻电路也用U²/R算发热"
    },
    {
      "id": "ps25-q2",
      "kpId": "ps25",
      "type": "choice",
      "difficulty": 2,
      "stem": "台灯用电器电压12 V、电流2 A，电功率为多少？",
      "options": [
        "6 W",
        "24 W",
        "14 W",
        "10 W"
      ],
      "answer": "24 W",
      "explanation": "P=UI=12×2=24 W。",
      "rootCauseHint": "电功与电功率混淆；常见误解：非纯电阻电路也用U²/R算发热"
    },
    {
      "id": "ps25-q3",
      "kpId": "ps25",
      "type": "fill",
      "difficulty": 2,
      "stem": "电风扇用电器电压220 V、电流0.5 A，电功率为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "110 W",
      "explanation": "P=UI=220×0.5=110 W。",
      "rootCauseHint": "电功与电功率混淆；常见误解：非纯电阻电路也用U²/R算发热"
    },
    {
      "id": "ps25-q4",
      "kpId": "ps25",
      "type": "choice",
      "difficulty": 2,
      "stem": "充电器用电器电压5 V、电流2 A，电功率为多少？",
      "options": [
        "2.5 W",
        "7 W",
        "3 W",
        "10 W"
      ],
      "answer": "10 W",
      "explanation": "P=UI=5×2=10 W。",
      "rootCauseHint": "电功与电功率混淆；常见误解：非纯电阻电路也用U²/R算发热"
    },
    {
      "id": "ps25-q5",
      "kpId": "ps25",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：电饭煲用电器电压220 V、电流4 A，电功率为多少？",
      "options": [],
      "answer": "880 W",
      "explanation": "P=UI=220×4=880 W。",
      "rootCauseHint": "电功与电功率混淆；常见误解：非纯电阻电路也用U²/R算发热"
    },
    {
      "id": "ps26-q1",
      "kpId": "ps26",
      "type": "choice",
      "difficulty": 1,
      "stem": "电源电动势6 V、内阻1 Ω，外电阻5 Ω时实验电路电路电流为多少？",
      "options": [
        "1.2 A",
        "1 A",
        "1.5 A",
        "11 A"
      ],
      "answer": "1 A",
      "explanation": "I=E/(R+r)=6/(5+1)=1 A。",
      "rootCauseHint": "忽略内阻；常见误解：路端电压恒等于电动势"
    },
    {
      "id": "ps26-q2",
      "kpId": "ps26",
      "type": "choice",
      "difficulty": 2,
      "stem": "电源电动势12 V、内阻1 Ω，外电阻5 Ω时手电筒电路电流为多少？",
      "options": [
        "2.4 A",
        "3 A",
        "2 A",
        "17 A"
      ],
      "answer": "2 A",
      "explanation": "I=E/(R+r)=12/(5+1)=2 A。",
      "rootCauseHint": "忽略内阻；常见误解：路端电压恒等于电动势"
    },
    {
      "id": "ps26-q3",
      "kpId": "ps26",
      "type": "fill",
      "difficulty": 2,
      "stem": "电源电动势6 V、内阻1 Ω，外电阻2 Ω时小灯电路电路电流为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "2 A",
      "explanation": "I=E/(R+r)=6/(2+1)=2 A。",
      "rootCauseHint": "忽略内阻；常见误解：路端电压恒等于电动势"
    },
    {
      "id": "ps26-q4",
      "kpId": "ps26",
      "type": "choice",
      "difficulty": 2,
      "stem": "电源电动势9 V、内阻1 Ω，外电阻8 Ω时传感器电路电路电流为多少？",
      "options": [
        "1 A",
        "1.125 A",
        "1.286 A",
        "17 A"
      ],
      "answer": "1 A",
      "explanation": "I=E/(R+r)=9/(8+1)=1 A。",
      "rootCauseHint": "忽略内阻；常见误解：路端电压恒等于电动势"
    },
    {
      "id": "ps26-q5",
      "kpId": "ps26",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：电源电动势4.5 V、内阻1 Ω，外电阻3.5 Ω时玩具车电路电路电流为多少？",
      "options": [],
      "answer": "1 A",
      "explanation": "I=E/(R+r)=4.5/(3.5+1)=1 A。",
      "rootCauseHint": "忽略内阻；常见误解：路端电压恒等于电动势"
    },
    {
      "id": "ps27-q1",
      "kpId": "ps27",
      "type": "choice",
      "difficulty": 1,
      "stem": "长0.5 m导线通2 A电流，垂直放在0.5 T匀强磁场中，铜棒所受安培力为多少？",
      "options": [
        "1 N",
        "2 N",
        "0.5 N",
        "2.5 N"
      ],
      "answer": "0.5 N",
      "explanation": "F=BIL=0.5×2×0.5=0.5 N。",
      "rootCauseHint": "漏磁感应强度或平行误判；常见误解：导线与磁场平行也受安培力"
    },
    {
      "id": "ps27-q2",
      "kpId": "ps27",
      "type": "choice",
      "difficulty": 2,
      "stem": "长1 m导线通4 A电流，垂直放在0.5 T匀强磁场中，铝棒所受安培力为多少？",
      "options": [
        "4 N",
        "3 N",
        "5 N",
        "2 N"
      ],
      "answer": "2 N",
      "explanation": "F=BIL=0.5×4×1=2 N。",
      "rootCauseHint": "漏磁感应强度或平行误判；常见误解：导线与磁场平行也受安培力"
    },
    {
      "id": "ps27-q3",
      "kpId": "ps27",
      "type": "fill",
      "difficulty": 2,
      "stem": "长0.2 m导线通10 A电流，垂直放在0.5 T匀强磁场中，实验导线所受安培力为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "1 N",
      "explanation": "F=BIL=0.5×10×0.2=1 N。",
      "rootCauseHint": "漏磁感应强度或平行误判；常见误解：导线与磁场平行也受安培力"
    },
    {
      "id": "ps27-q4",
      "kpId": "ps27",
      "type": "choice",
      "difficulty": 2,
      "stem": "长0.4 m导线通5 A电流，垂直放在0.5 T匀强磁场中，电动机线圈边所受安培力为多少？",
      "options": [
        "2 N",
        "1 N",
        "6.25 N",
        "5.4 N"
      ],
      "answer": "1 N",
      "explanation": "F=BIL=0.5×5×0.4=1 N。",
      "rootCauseHint": "漏磁感应强度或平行误判；常见误解：导线与磁场平行也受安培力"
    },
    {
      "id": "ps27-q5",
      "kpId": "ps27",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：长2 m导线通3 A电流，垂直放在0.5 T匀强磁场中，导轨上的棒所受安培力为多少？",
      "options": [],
      "answer": "3 N",
      "explanation": "F=BIL=0.5×3×2=3 N。",
      "rootCauseHint": "漏磁感应强度或平行误判；常见误解：导线与磁场平行也受安培力"
    },
    {
      "id": "ps28-q1",
      "kpId": "ps28",
      "type": "choice",
      "difficulty": 1,
      "stem": "带电粒子速度变为2倍（磁场、电荷、质量不变），质子在匀强磁场中圆周运动半径变为原来的多少倍？",
      "options": [
        "0.5",
        "4",
        "1",
        "2"
      ],
      "answer": "2",
      "explanation": "r=mv/(qB)∝v，变为2倍；周期不变。",
      "rootCauseHint": "以为周期随速度变化或洛伦兹力做功；常见误解：洛伦兹力做功使速度大小改变，或周期与速度有关"
    },
    {
      "id": "ps28-q2",
      "kpId": "ps28",
      "type": "choice",
      "difficulty": 2,
      "stem": "带电粒子速度变为3倍（磁场、电荷、质量不变），电子在匀强磁场中圆周运动半径变为原来的多少倍？",
      "options": [
        "3",
        "0.333",
        "9",
        "1"
      ],
      "answer": "3",
      "explanation": "r=mv/(qB)∝v，变为3倍；周期不变。",
      "rootCauseHint": "以为周期随速度变化或洛伦兹力做功；常见误解：洛伦兹力做功使速度大小改变，或周期与速度有关"
    },
    {
      "id": "ps28-q3",
      "kpId": "ps28",
      "type": "fill",
      "difficulty": 2,
      "stem": "带电粒子速度变为0.5倍（磁场、电荷、质量不变），α粒子在匀强磁场中圆周运动半径变为原来的多少倍？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.5",
      "explanation": "r=mv/(qB)∝v，变为0.5倍；周期不变。",
      "rootCauseHint": "以为周期随速度变化或洛伦兹力做功；常见误解：洛伦兹力做功使速度大小改变，或周期与速度有关"
    },
    {
      "id": "ps28-q4",
      "kpId": "ps28",
      "type": "choice",
      "difficulty": 2,
      "stem": "带电粒子速度变为4倍（磁场、电荷、质量不变），离子在匀强磁场中圆周运动半径变为原来的多少倍？",
      "options": [
        "0.25",
        "16",
        "4",
        "1"
      ],
      "answer": "4",
      "explanation": "r=mv/(qB)∝v，变为4倍；周期不变。",
      "rootCauseHint": "以为周期随速度变化或洛伦兹力做功；常见误解：洛伦兹力做功使速度大小改变，或周期与速度有关"
    },
    {
      "id": "ps28-q5",
      "kpId": "ps28",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：带电粒子速度变为1.5倍（磁场、电荷、质量不变），带电液滴在匀强磁场中圆周运动半径变为原来的多少倍？",
      "options": [],
      "answer": "1.5",
      "explanation": "r=mv/(qB)∝v，变为1.5倍；周期不变。",
      "rootCauseHint": "以为周期随速度变化或洛伦兹力做功；常见误解：洛伦兹力做功使速度大小改变，或周期与速度有关"
    },
    {
      "id": "ps29-q1",
      "kpId": "ps29",
      "type": "choice",
      "difficulty": 1,
      "stem": "匀强磁场0.5 T垂直穿过面积0.2 m²的矩形线圈，磁通量为多少？",
      "options": [
        "0.1 Wb",
        "2.5 Wb",
        "0.2 Wb",
        "0 Wb"
      ],
      "answer": "0.1 Wb",
      "explanation": "Φ=BS=0.5×0.2=0.1 Wb。",
      "rootCauseHint": "磁通量与变化量混淆；常见误解：磁通量大就一定有感应电流"
    },
    {
      "id": "ps29-q2",
      "kpId": "ps29",
      "type": "choice",
      "difficulty": 2,
      "stem": "匀强磁场0.5 T垂直穿过面积0.4 m²的圆形（等效面积）线圈，磁通量为多少？",
      "options": [
        "1.25 Wb",
        "0.2 Wb",
        "0.4 Wb",
        "0 Wb"
      ],
      "answer": "0.2 Wb",
      "explanation": "Φ=BS=0.5×0.4=0.2 Wb。",
      "rootCauseHint": "磁通量与变化量混淆；常见误解：磁通量大就一定有感应电流"
    },
    {
      "id": "ps29-q3",
      "kpId": "ps29",
      "type": "fill",
      "difficulty": 2,
      "stem": "匀强磁场0.5 T垂直穿过面积1 m²的实验线圈，磁通量为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.5 Wb",
      "explanation": "Φ=BS=0.5×1=0.5 Wb。",
      "rootCauseHint": "磁通量与变化量混淆；常见误解：磁通量大就一定有感应电流"
    },
    {
      "id": "ps29-q4",
      "kpId": "ps29",
      "type": "choice",
      "difficulty": 2,
      "stem": "匀强磁场0.5 T垂直穿过面积0.1 m²的发电机线圈，磁通量为多少？",
      "options": [
        "5 Wb",
        "0.1 Wb",
        "0 Wb",
        "0.05 Wb"
      ],
      "answer": "0.05 Wb",
      "explanation": "Φ=BS=0.5×0.1=0.05 Wb。",
      "rootCauseHint": "磁通量与变化量混淆；常见误解：磁通量大就一定有感应电流"
    },
    {
      "id": "ps29-q5",
      "kpId": "ps29",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：匀强磁场0.5 T垂直穿过面积2 m²的感应线圈，磁通量为多少？",
      "options": [],
      "answer": "1 Wb",
      "explanation": "Φ=BS=0.5×2=1 Wb。",
      "rootCauseHint": "磁通量与变化量混淆；常见误解：磁通量大就一定有感应电流"
    },
    {
      "id": "ps30-q1",
      "kpId": "ps30",
      "type": "choice",
      "difficulty": 1,
      "stem": "小球质量2 kg、速度3 m/s，动量大小为多少？",
      "options": [
        "0.666667 kg·m/s",
        "6 kg·m/s",
        "9 kg·m/s",
        "5 kg·m/s"
      ],
      "answer": "6 kg·m/s",
      "explanation": "p=mv=2×3=6 kg·m/s。",
      "rootCauseHint": "动量与动能混淆；常见误解：动量是标量，或冲量方向与力方向无关"
    },
    {
      "id": "ps30-q2",
      "kpId": "ps30",
      "type": "choice",
      "difficulty": 2,
      "stem": "滑块质量5 kg、速度4 m/s，动量大小为多少？",
      "options": [
        "1.25 kg·m/s",
        "40 kg·m/s",
        "20 kg·m/s",
        "9 kg·m/s"
      ],
      "answer": "20 kg·m/s",
      "explanation": "p=mv=5×4=20 kg·m/s。",
      "rootCauseHint": "动量与动能混淆；常见误解：动量是标量，或冲量方向与力方向无关"
    },
    {
      "id": "ps30-q3",
      "kpId": "ps30",
      "type": "fill",
      "difficulty": 2,
      "stem": "汽车模型质量10 kg、速度2 m/s，动量大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "20 kg·m/s",
      "explanation": "p=mv=10×2=20 kg·m/s。",
      "rootCauseHint": "动量与动能混淆；常见误解：动量是标量，或冲量方向与力方向无关"
    },
    {
      "id": "ps30-q4",
      "kpId": "ps30",
      "type": "choice",
      "difficulty": 2,
      "stem": "运动员质量60 kg、速度5 m/s，动量大小为多少？",
      "options": [
        "300 kg·m/s",
        "12 kg·m/s",
        "750 kg·m/s",
        "65 kg·m/s"
      ],
      "answer": "300 kg·m/s",
      "explanation": "p=mv=60×5=300 kg·m/s。",
      "rootCauseHint": "动量与动能混淆；常见误解：动量是标量，或冲量方向与力方向无关"
    },
    {
      "id": "ps30-q5",
      "kpId": "ps30",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：冰壶质量1 kg、速度8 m/s，动量大小为多少？",
      "options": [],
      "answer": "8 kg·m/s",
      "explanation": "p=mv=1×8=8 kg·m/s。",
      "rootCauseHint": "动量与动能混淆；常见误解：动量是标量，或冲量方向与力方向无关"
    },
    {
      "id": "ps31-q1",
      "kpId": "ps31",
      "type": "choice",
      "difficulty": 1,
      "stem": "缓冲垫上的球动量在0.5 s内变化20 kg·m/s，平均合外力大小为多少？",
      "options": [
        "10 N",
        "0.025 N",
        "40 N",
        "20.5 N"
      ],
      "answer": "40 N",
      "explanation": "F=Δp/Δt=20/0.5=40 N。",
      "rootCauseHint": "忽略作用时间；常见误解：动量变化大作用力一定大，忽略时间"
    },
    {
      "id": "ps31-q2",
      "kpId": "ps31",
      "type": "choice",
      "difficulty": 2,
      "stem": "安全气囊中的假人动量在0.2 s内变化60 kg·m/s，平均合外力大小为多少？",
      "options": [
        "12 N",
        "0.003333 N",
        "60.2 N",
        "300 N"
      ],
      "answer": "300 N",
      "explanation": "F=Δp/Δt=60/0.2=300 N。",
      "rootCauseHint": "忽略作用时间；常见误解：动量变化大作用力一定大，忽略时间"
    },
    {
      "id": "ps31-q3",
      "kpId": "ps31",
      "type": "fill",
      "difficulty": 2,
      "stem": "跳远运动员动量在0.3 s内变化30 kg·m/s，平均合外力大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "100 N",
      "explanation": "F=Δp/Δt=30/0.3=100 N。",
      "rootCauseHint": "忽略作用时间；常见误解：动量变化大作用力一定大，忽略时间"
    },
    {
      "id": "ps31-q4",
      "kpId": "ps31",
      "type": "choice",
      "difficulty": 2,
      "stem": "接球手套动量在0.1 s内变化10 kg·m/s，平均合外力大小为多少？",
      "options": [
        "1 N",
        "100 N",
        "0.01 N",
        "10.1 N"
      ],
      "answer": "100 N",
      "explanation": "F=Δp/Δt=10/0.1=100 N。",
      "rootCauseHint": "忽略作用时间；常见误解：动量变化大作用力一定大，忽略时间"
    },
    {
      "id": "ps31-q5",
      "kpId": "ps31",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：蹦床运动员动量在0.5 s内变化100 kg·m/s，平均合外力大小为多少？",
      "options": [],
      "answer": "200 N",
      "explanation": "F=Δp/Δt=100/0.5=200 N。",
      "rootCauseHint": "忽略作用时间；常见误解：动量变化大作用力一定大，忽略时间"
    },
    {
      "id": "ps32-q1",
      "kpId": "ps32",
      "type": "choice",
      "difficulty": 1,
      "stem": "质量1 kg的小车以4 m/s撞上静止的同质量物体并粘在一起，碰后共同速度为多少？（水平面光滑）",
      "options": [
        "4 m/s",
        "1 m/s",
        "0 m/s",
        "2 m/s"
      ],
      "answer": "2 m/s",
      "explanation": "动量守恒：1×4=2×1×v，v=2 m/s。",
      "rootCauseHint": "以为动能守恒或速度不变；常见误解：碰撞中每个物体动量都守恒，或动能总是守恒"
    },
    {
      "id": "ps32-q2",
      "kpId": "ps32",
      "type": "choice",
      "difficulty": 2,
      "stem": "质量2 kg的滑块以6 m/s撞上静止的同质量物体并粘在一起，碰后共同速度为多少？（水平面光滑）",
      "options": [
        "3 m/s",
        "6 m/s",
        "1.5 m/s",
        "0 m/s"
      ],
      "answer": "3 m/s",
      "explanation": "动量守恒：2×6=2×2×v，v=3 m/s。",
      "rootCauseHint": "以为动能守恒或速度不变；常见误解：碰撞中每个物体动量都守恒，或动能总是守恒"
    },
    {
      "id": "ps32-q3",
      "kpId": "ps32",
      "type": "fill",
      "difficulty": 2,
      "stem": "质量5 kg的冰壶以2 m/s撞上静止的同质量物体并粘在一起，碰后共同速度为多少？（水平面光滑）（填空，写数值与单位）____",
      "options": [],
      "answer": "1 m/s",
      "explanation": "动量守恒：5×2=2×5×v，v=1 m/s。",
      "rootCauseHint": "以为动能守恒或速度不变；常见误解：碰撞中每个物体动量都守恒，或动能总是守恒"
    },
    {
      "id": "ps32-q4",
      "kpId": "ps32",
      "type": "choice",
      "difficulty": 2,
      "stem": "质量0.5 kg的台球（粘连模型）以8 m/s撞上静止的同质量物体并粘在一起，碰后共同速度为多少？（水平面光滑）",
      "options": [
        "8 m/s",
        "2 m/s",
        "4 m/s",
        "0 m/s"
      ],
      "answer": "4 m/s",
      "explanation": "动量守恒：0.5×8=2×0.5×v，v=4 m/s。",
      "rootCauseHint": "以为动能守恒或速度不变；常见误解：碰撞中每个物体动量都守恒，或动能总是守恒"
    },
    {
      "id": "ps32-q5",
      "kpId": "ps32",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：质量3 kg的橡皮泥球以10 m/s撞上静止的同质量物体并粘在一起，碰后共同速度为多少？（水平面光滑）",
      "options": [],
      "answer": "5 m/s",
      "explanation": "动量守恒：3×10=2×3×v，v=5 m/s。",
      "rootCauseHint": "以为动能守恒或速度不变；常见误解：碰撞中每个物体动量都守恒，或动能总是守恒"
    },
    {
      "id": "ps33-q1",
      "kpId": "ps33",
      "type": "choice",
      "difficulty": 1,
      "stem": "单摆摆长变为4倍（g不变），秋千（近似）周期变为原来的多少倍？",
      "options": [
        "2",
        "4",
        "0.5",
        "16"
      ],
      "answer": "2",
      "explanation": "T∝√L，变为√4=2倍。",
      "rootCauseHint": "周期与摆长成正比误解；常见误解：振幅越大周期越大，或摆长越长周期越小"
    },
    {
      "id": "ps33-q2",
      "kpId": "ps33",
      "type": "choice",
      "difficulty": 2,
      "stem": "单摆摆长变为9倍（g不变），摆钟周期变为原来的多少倍？",
      "options": [
        "9",
        "3",
        "0.333",
        "81"
      ],
      "answer": "3",
      "explanation": "T∝√L，变为√9=3倍。",
      "rootCauseHint": "周期与摆长成正比误解；常见误解：振幅越大周期越大，或摆长越长周期越小"
    },
    {
      "id": "ps33-q3",
      "kpId": "ps33",
      "type": "fill",
      "difficulty": 2,
      "stem": "单摆摆长变为0.25倍（g不变），实验单摆周期变为原来的多少倍？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.5",
      "explanation": "T∝√L，变为√0.25=0.5倍。",
      "rootCauseHint": "周期与摆长成正比误解；常见误解：振幅越大周期越大，或摆长越长周期越小"
    },
    {
      "id": "ps33-q4",
      "kpId": "ps33",
      "type": "choice",
      "difficulty": 2,
      "stem": "单摆摆长变为2倍（g不变），吊灯（近似）周期变为原来的多少倍？",
      "options": [
        "2",
        "0.707",
        "4",
        "1.414"
      ],
      "answer": "1.414",
      "explanation": "T∝√L，变为√2=1.414倍。",
      "rootCauseHint": "周期与摆长成正比误解；常见误解：振幅越大周期越大，或摆长越长周期越小"
    },
    {
      "id": "ps33-q5",
      "kpId": "ps33",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：单摆摆长变为16倍（g不变），节拍器摆周期变为原来的多少倍？",
      "options": [],
      "answer": "4",
      "explanation": "T∝√L，变为√16=4倍。",
      "rootCauseHint": "周期与摆长成正比误解；常见误解：振幅越大周期越大，或摆长越长周期越小"
    },
    {
      "id": "ps34-q1",
      "kpId": "ps34",
      "type": "choice",
      "difficulty": 1,
      "stem": "水波波长2 m、频率5 Hz，波速为多少？",
      "options": [
        "0.4 m/s",
        "10 m/s",
        "2.5 m/s",
        "7 m/s"
      ],
      "answer": "10 m/s",
      "explanation": "v=λf=2×5=10 m/s。",
      "rootCauseHint": "波长频率关系倒置；常见误解：质点随波一起向前迁移，或频率由介质决定"
    },
    {
      "id": "ps34-q2",
      "kpId": "ps34",
      "type": "choice",
      "difficulty": 2,
      "stem": "声波（模型）波长0.5 m、频率10 Hz，波速为多少？",
      "options": [
        "0.05 m/s",
        "20 m/s",
        "5 m/s",
        "10.5 m/s"
      ],
      "answer": "5 m/s",
      "explanation": "v=λf=0.5×10=5 m/s。",
      "rootCauseHint": "波长频率关系倒置；常见误解：质点随波一起向前迁移，或频率由介质决定"
    },
    {
      "id": "ps34-q3",
      "kpId": "ps34",
      "type": "fill",
      "difficulty": 2,
      "stem": "绳波波长4 m、频率2 Hz，波速为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "8 m/s",
      "explanation": "v=λf=4×2=8 m/s。",
      "rootCauseHint": "波长频率关系倒置；常见误解：质点随波一起向前迁移，或频率由介质决定"
    },
    {
      "id": "ps34-q4",
      "kpId": "ps34",
      "type": "choice",
      "difficulty": 2,
      "stem": "地震波（模型）波长10 m、频率3 Hz，波速为多少？",
      "options": [
        "30 m/s",
        "3.333333 m/s",
        "0.3 m/s",
        "13 m/s"
      ],
      "answer": "30 m/s",
      "explanation": "v=λf=10×3=30 m/s。",
      "rootCauseHint": "波长频率关系倒置；常见误解：质点随波一起向前迁移，或频率由介质决定"
    },
    {
      "id": "ps34-q5",
      "kpId": "ps34",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：超声波（模型）波长0.2 m、频率50 Hz，波速为多少？",
      "options": [],
      "answer": "10 m/s",
      "explanation": "v=λf=0.2×50=10 m/s。",
      "rootCauseHint": "波长频率关系倒置；常见误解：质点随波一起向前迁移，或频率由介质决定"
    },
    {
      "id": "ps35-q1",
      "kpId": "ps35",
      "type": "choice",
      "difficulty": 1,
      "stem": "发电机线圈磁通量在0.1 s内变化0.2 Wb（单匝），感应电动势大小为多少？",
      "options": [
        "0.02 V",
        "0.5 V",
        "2 V",
        "0.2 V"
      ],
      "answer": "2 V",
      "explanation": "E=ΔΦ/Δt=0.2/0.1=2 V。",
      "rootCauseHint": "看磁通量大小而非变化率；常见误解：感应电流阻碍原磁场本身（应阻碍变化）"
    },
    {
      "id": "ps35-q2",
      "kpId": "ps35",
      "type": "choice",
      "difficulty": 2,
      "stem": "感应线圈线圈磁通量在0.2 s内变化0.6 Wb（单匝），感应电动势大小为多少？",
      "options": [
        "0.12 V",
        "0.333333 V",
        "0.6 V",
        "3 V"
      ],
      "answer": "3 V",
      "explanation": "E=ΔΦ/Δt=0.6/0.2=3 V。",
      "rootCauseHint": "看磁通量大小而非变化率；常见误解：感应电流阻碍原磁场本身（应阻碍变化）"
    },
    {
      "id": "ps35-q3",
      "kpId": "ps35",
      "type": "fill",
      "difficulty": 2,
      "stem": "变压器原线圈（模型）线圈磁通量在0.5 s内变化1 Wb（单匝），感应电动势大小为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "2 V",
      "explanation": "E=ΔΦ/Δt=1/0.5=2 V。",
      "rootCauseHint": "看磁通量大小而非变化率；常见误解：感应电流阻碍原磁场本身（应阻碍变化）"
    },
    {
      "id": "ps35-q4",
      "kpId": "ps35",
      "type": "choice",
      "difficulty": 2,
      "stem": "实验线圈线圈磁通量在0.02 s内变化0.04 Wb（单匝），感应电动势大小为多少？",
      "options": [
        "0.0008 V",
        "2 V",
        "0.5 V",
        "0.04 V"
      ],
      "answer": "2 V",
      "explanation": "E=ΔΦ/Δt=0.04/0.02=2 V。",
      "rootCauseHint": "看磁通量大小而非变化率；常见误解：感应电流阻碍原磁场本身（应阻碍变化）"
    },
    {
      "id": "ps35-q5",
      "kpId": "ps35",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：电磁炉线圈（模型）线圈磁通量在0.4 s内变化2 Wb（单匝），感应电动势大小为多少？",
      "options": [],
      "answer": "5 V",
      "explanation": "E=ΔΦ/Δt=2/0.4=5 V。",
      "rootCauseHint": "看磁通量大小而非变化率；常见误解：感应电流阻碍原磁场本身（应阻碍变化）"
    },
    {
      "id": "ps36-q1",
      "kpId": "ps36",
      "type": "choice",
      "difficulty": 1,
      "stem": "理想变压器原线圈1100匝、副线圈55匝，原线圈电压220 V时手机充电器（模型）副线圈电压为多少？",
      "options": [
        "4400 V",
        "220 V",
        "15.55 V",
        "11 V"
      ],
      "answer": "11 V",
      "explanation": "U₂=U₁n₂/n₁=220×55/1100=11 V。",
      "rootCauseHint": "匝数比倒置或用最大值；常见误解：用最大值直接算发热功率，或变压器改变频率"
    },
    {
      "id": "ps36-q2",
      "kpId": "ps36",
      "type": "choice",
      "difficulty": 2,
      "stem": "理想变压器原线圈1000匝、副线圈100匝，原线圈电压220 V时实验变压器副线圈电压为多少？",
      "options": [
        "22 V",
        "2200 V",
        "220 V",
        "31.11 V"
      ],
      "answer": "22 V",
      "explanation": "U₂=U₁n₂/n₁=220×100/1000=22 V。",
      "rootCauseHint": "匝数比倒置或用最大值；常见误解：用最大值直接算发热功率，或变压器改变频率"
    },
    {
      "id": "ps36-q3",
      "kpId": "ps36",
      "type": "fill",
      "difficulty": 2,
      "stem": "理想变压器原线圈2200匝、副线圈110匝，原线圈电压220 V时输电变压器（模型）副线圈电压为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "11 V",
      "explanation": "U₂=U₁n₂/n₁=220×110/2200=11 V。",
      "rootCauseHint": "匝数比倒置或用最大值；常见误解：用最大值直接算发热功率，或变压器改变频率"
    },
    {
      "id": "ps36-q4",
      "kpId": "ps36",
      "type": "choice",
      "difficulty": 2,
      "stem": "理想变压器原线圈500匝、副线圈50匝，原线圈电压220 V时台灯电源副线圈电压为多少？",
      "options": [
        "2200 V",
        "220 V",
        "22 V",
        "31.11 V"
      ],
      "answer": "22 V",
      "explanation": "U₂=U₁n₂/n₁=220×50/500=22 V。",
      "rootCauseHint": "匝数比倒置或用最大值；常见误解：用最大值直接算发热功率，或变压器改变频率"
    },
    {
      "id": "ps36-q5",
      "kpId": "ps36",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：理想变压器原线圈1100匝、副线圈220匝，原线圈电压220 V时电焊机（模型）副线圈电压为多少？",
      "options": [],
      "answer": "44 V",
      "explanation": "U₂=U₁n₂/n₁=220×220/1100=44 V。",
      "rootCauseHint": "匝数比倒置或用最大值；常见误解：用最大值直接算发热功率，或变压器改变频率"
    },
    {
      "id": "ps37-q1",
      "kpId": "ps37",
      "type": "choice",
      "difficulty": 1,
      "stem": "广播波电磁波频率1×10⁸ Hz，真空中波长为多少？（c取3.0×10⁸ m/s）",
      "options": [
        "3 m",
        "0.333 m",
        "4.5 m",
        "1 m"
      ],
      "answer": "3 m",
      "explanation": "λ=c/f=3.0×10⁸/(1×10⁸)=3 m。",
      "rootCauseHint": "频率波长关系倒置；常见误解：电磁波传播需要介质"
    },
    {
      "id": "ps37-q2",
      "kpId": "ps37",
      "type": "choice",
      "difficulty": 2,
      "stem": "电视波电磁波频率3×10⁸ Hz，真空中波长为多少？（c取3.0×10⁸ m/s）",
      "options": [
        "1.5 m",
        "1 m",
        "9 m",
        "3 m"
      ],
      "answer": "1 m",
      "explanation": "λ=c/f=3.0×10⁸/(3×10⁸)=1 m。",
      "rootCauseHint": "频率波长关系倒置；常见误解：电磁波传播需要介质"
    },
    {
      "id": "ps37-q3",
      "kpId": "ps37",
      "type": "fill",
      "difficulty": 2,
      "stem": "微波（模型）电磁波频率6×10⁸ Hz，真空中波长为多少？（c取3.0×10⁸ m/s）（填空，写数值与单位）____",
      "options": [],
      "answer": "0.5 m",
      "explanation": "λ=c/f=3.0×10⁸/(6×10⁸)=0.5 m。",
      "rootCauseHint": "频率波长关系倒置；常见误解：电磁波传播需要介质"
    },
    {
      "id": "ps37-q4",
      "kpId": "ps37",
      "type": "choice",
      "difficulty": 2,
      "stem": "无线电波电磁波频率1.5×10⁸ Hz，真空中波长为多少？（c取3.0×10⁸ m/s）",
      "options": [
        "0.5 m",
        "4.5 m",
        "1.5 m",
        "2 m"
      ],
      "answer": "2 m",
      "explanation": "λ=c/f=3.0×10⁸/(1.5×10⁸)=2 m。",
      "rootCauseHint": "频率波长关系倒置；常见误解：电磁波传播需要介质"
    },
    {
      "id": "ps37-q5",
      "kpId": "ps37",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：雷达波（模型）电磁波频率10×10⁸ Hz，真空中波长为多少？（c取3.0×10⁸ m/s）",
      "options": [],
      "answer": "0.3 m",
      "explanation": "λ=c/f=3.0×10⁸/(10×10⁸)=0.3 m。",
      "rootCauseHint": "频率波长关系倒置；常见误解：电磁波传播需要介质"
    },
    {
      "id": "ps38-q1",
      "kpId": "ps38",
      "type": "choice",
      "difficulty": 1,
      "stem": "水物质的量为1 mol，分子数约为多少×10²³个？（NA取6.02×10²³ mol⁻¹）",
      "options": [
        "1 ×10²³个",
        "6.02 ×10²³个",
        "9.03 ×10²³个",
        "0.166 ×10²³个"
      ],
      "answer": "6.02 ×10²³个",
      "explanation": "N=nNA=1×6.02×10²³=6.02×10²³个。",
      "rootCauseHint": "摩尔与分子数混淆；常见误解：温度升高每个分子速度都增大，或内能只与温度有关"
    },
    {
      "id": "ps38-q2",
      "kpId": "ps38",
      "type": "choice",
      "difficulty": 2,
      "stem": "氧气物质的量为2 mol，分子数约为多少×10²³个？（NA取6.02×10²³ mol⁻¹）",
      "options": [
        "2 ×10²³个",
        "3.01 ×10²³个",
        "12.04 ×10²³个",
        "0.332 ×10²³个"
      ],
      "answer": "12.04 ×10²³个",
      "explanation": "N=nNA=2×6.02×10²³=12.04×10²³个。",
      "rootCauseHint": "摩尔与分子数混淆；常见误解：温度升高每个分子速度都增大，或内能只与温度有关"
    },
    {
      "id": "ps38-q3",
      "kpId": "ps38",
      "type": "fill",
      "difficulty": 2,
      "stem": "氢气物质的量为0.5 mol，分子数约为多少×10²³个？（NA取6.02×10²³ mol⁻¹）（填空，写数值与单位）____",
      "options": [],
      "answer": "3.01 ×10²³个",
      "explanation": "N=nNA=0.5×6.02×10²³=3.01×10²³个。",
      "rootCauseHint": "摩尔与分子数混淆；常见误解：温度升高每个分子速度都增大，或内能只与温度有关"
    },
    {
      "id": "ps38-q4",
      "kpId": "ps38",
      "type": "choice",
      "difficulty": 2,
      "stem": "二氧化碳物质的量为3 mol，分子数约为多少×10²³个？（NA取6.02×10²³ mol⁻¹）",
      "options": [
        "18.06 ×10²³个",
        "3 ×10²³个",
        "2.01 ×10²³个",
        "0.498 ×10²³个"
      ],
      "answer": "18.06 ×10²³个",
      "explanation": "N=nNA=3×6.02×10²³=18.06×10²³个。",
      "rootCauseHint": "摩尔与分子数混淆；常见误解：温度升高每个分子速度都增大，或内能只与温度有关"
    },
    {
      "id": "ps38-q5",
      "kpId": "ps38",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：氮气物质的量为10 mol，分子数约为多少×10²³个？（NA取6.02×10²³ mol⁻¹）",
      "options": [],
      "answer": "60.2 ×10²³个",
      "explanation": "N=nNA=10×6.02×10²³=60.2×10²³个。",
      "rootCauseHint": "摩尔与分子数混淆；常见误解：温度升高每个分子速度都增大，或内能只与温度有关"
    },
    {
      "id": "ps39-q1",
      "kpId": "ps39",
      "type": "choice",
      "difficulty": 1,
      "stem": "一定质量理想气体等温膨胀，压强变为原来的1/2，注射器内气体体积变为原来的多少倍？",
      "options": [
        "0.5",
        "4",
        "2",
        "1"
      ],
      "answer": "2",
      "explanation": "等温pV恒定，压强变为1/2，体积变为2倍。",
      "rootCauseHint": "用摄氏温度或关系倒置；常见误解：用摄氏温度代入气体定律"
    },
    {
      "id": "ps39-q2",
      "kpId": "ps39",
      "type": "choice",
      "difficulty": 2,
      "stem": "一定质量理想气体等温膨胀，压强变为原来的1/3，气球内气体体积变为原来的多少倍？",
      "options": [
        "0.333",
        "9",
        "1",
        "3"
      ],
      "answer": "3",
      "explanation": "等温pV恒定，压强变为1/3，体积变为3倍。",
      "rootCauseHint": "用摄氏温度或关系倒置；常见误解：用摄氏温度代入气体定律"
    },
    {
      "id": "ps39-q3",
      "kpId": "ps39",
      "type": "fill",
      "difficulty": 2,
      "stem": "一定质量理想气体等温膨胀，压强变为原来的1/4，气缸内气体体积变为原来的多少倍？（填空，写数值与单位）____",
      "options": [],
      "answer": "4",
      "explanation": "等温pV恒定，压强变为1/4，体积变为4倍。",
      "rootCauseHint": "用摄氏温度或关系倒置；常见误解：用摄氏温度代入气体定律"
    },
    {
      "id": "ps39-q4",
      "kpId": "ps39",
      "type": "choice",
      "difficulty": 2,
      "stem": "一定质量理想气体等温膨胀，压强变为原来的1/1.5，轮胎内气体（近似）体积变为原来的多少倍？",
      "options": [
        "0.667",
        "1.5",
        "2.25",
        "1"
      ],
      "answer": "1.5",
      "explanation": "等温pV恒定，压强变为1/1.5，体积变为1.5倍。",
      "rootCauseHint": "用摄氏温度或关系倒置；常见误解：用摄氏温度代入气体定律"
    },
    {
      "id": "ps39-q5",
      "kpId": "ps39",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：一定质量理想气体等温膨胀，压强变为原来的1/5，潜水气瓶气体体积变为原来的多少倍？",
      "options": [],
      "answer": "5",
      "explanation": "等温pV恒定，压强变为1/5，体积变为5倍。",
      "rootCauseHint": "用摄氏温度或关系倒置；常见误解：用摄氏温度代入气体定律"
    },
    {
      "id": "ps40-q1",
      "kpId": "ps40",
      "type": "choice",
      "difficulty": 1,
      "stem": "气缸中气体吸收热量100 J，同时对外做功40 J，内能变化ΔU为多少？",
      "options": [
        "140 J",
        "-60 J",
        "0 J",
        "60 J"
      ],
      "answer": "60 J",
      "explanation": "ΔU=W+Q，W=−40 J，Q=+100 J，ΔU=60 J。",
      "rootCauseHint": "做功符号约定错误；常见误解：气体膨胀时外界对气体做功为正（应为负）"
    },
    {
      "id": "ps40-q2",
      "kpId": "ps40",
      "type": "choice",
      "difficulty": 2,
      "stem": "热机中气体吸收热量200 J，同时对外做功200 J，内能变化ΔU为多少？",
      "options": [
        "0 J",
        "400 J",
        "1 J",
        "1.5 J"
      ],
      "answer": "0 J",
      "explanation": "ΔU=W+Q，W=−200 J，Q=+200 J，ΔU=0 J。",
      "rootCauseHint": "做功符号约定错误；常见误解：气体膨胀时外界对气体做功为正（应为负）"
    },
    {
      "id": "ps40-q3",
      "kpId": "ps40",
      "type": "fill",
      "difficulty": 2,
      "stem": "膨胀的气体吸收热量50 J，同时对外做功80 J，内能变化ΔU为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "-30 J",
      "explanation": "ΔU=W+Q，W=−80 J，Q=+50 J，ΔU=-30 J。",
      "rootCauseHint": "做功符号约定错误；常见误解：气体膨胀时外界对气体做功为正（应为负）"
    },
    {
      "id": "ps40-q4",
      "kpId": "ps40",
      "type": "choice",
      "difficulty": 2,
      "stem": "被加热的气体吸收热量300 J，同时对外做功100 J，内能变化ΔU为多少？",
      "options": [
        "400 J",
        "-200 J",
        "200 J",
        "0 J"
      ],
      "answer": "200 J",
      "explanation": "ΔU=W+Q，W=−100 J，Q=+300 J，ΔU=200 J。",
      "rootCauseHint": "做功符号约定错误；常见误解：气体膨胀时外界对气体做功为正（应为负）"
    },
    {
      "id": "ps40-q5",
      "kpId": "ps40",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：活塞下气体吸收热量80 J，同时对外做功30 J，内能变化ΔU为多少？",
      "options": [],
      "answer": "50 J",
      "explanation": "ΔU=W+Q，W=−30 J，Q=+80 J，ΔU=50 J。",
      "rootCauseHint": "做功符号约定错误；常见误解：气体膨胀时外界对气体做功为正（应为负）"
    },
    {
      "id": "ps41-q1",
      "kpId": "ps41",
      "type": "choice",
      "difficulty": 1,
      "stem": "光子能量5 eV照射锌板，逸出功2 eV，光电子最大初动能为多少？",
      "options": [
        "3 eV",
        "7 eV",
        "5 eV",
        "2 eV"
      ],
      "answer": "3 eV",
      "explanation": "Ek=hν−W₀=5−2=3 eV（须5>2才发生）。",
      "rootCauseHint": "以为光强决定最大初动能；常见误解：光越强光电子最大初动能越大"
    },
    {
      "id": "ps41-q2",
      "kpId": "ps41",
      "type": "choice",
      "difficulty": 2,
      "stem": "光子能量4.5 eV照射钠表面，逸出功2.5 eV，光电子最大初动能为多少？",
      "options": [
        "7 eV",
        "2 eV",
        "4.5 eV",
        "2.5 eV"
      ],
      "answer": "2 eV",
      "explanation": "Ek=hν−W₀=4.5−2.5=2 eV（须4.5>2.5才发生）。",
      "rootCauseHint": "以为光强决定最大初动能；常见误解：光越强光电子最大初动能越大"
    },
    {
      "id": "ps41-q3",
      "kpId": "ps41",
      "type": "fill",
      "difficulty": 2,
      "stem": "光子能量6 eV照射光电管阴极，逸出功3 eV，光电子最大初动能为多少？（填空，写数值与单位）____",
      "options": [],
      "answer": "3 eV",
      "explanation": "Ek=hν−W₀=6−3=3 eV（须6>3才发生）。",
      "rootCauseHint": "以为光强决定最大初动能；常见误解：光越强光电子最大初动能越大"
    },
    {
      "id": "ps41-q4",
      "kpId": "ps41",
      "type": "choice",
      "difficulty": 2,
      "stem": "光子能量3 eV照射金属板，逸出功2.2 eV，光电子最大初动能为多少？",
      "options": [
        "5.2 eV",
        "3 eV",
        "2.2 eV",
        "0.8 eV"
      ],
      "answer": "0.8 eV",
      "explanation": "Ek=hν−W₀=3−2.2=0.8 eV（须3>2.2才发生）。",
      "rootCauseHint": "以为光强决定最大初动能；常见误解：光越强光电子最大初动能越大"
    },
    {
      "id": "ps41-q5",
      "kpId": "ps41",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：光子能量10 eV照射光敏材料，逸出功4 eV，光电子最大初动能为多少？",
      "options": [],
      "answer": "6 eV",
      "explanation": "Ek=hν−W₀=10−4=6 eV（须10>4才发生）。",
      "rootCauseHint": "以为光强决定最大初动能；常见误解：光越强光电子最大初动能越大"
    },
    {
      "id": "ps42-q1",
      "kpId": "ps42",
      "type": "choice",
      "difficulty": 1,
      "stem": "碳14样品放射性核经过1个半衰期，剩余量为原来的多少倍？",
      "options": [
        "0.25",
        "0.5",
        "0",
        "1"
      ],
      "answer": "0.5",
      "explanation": "剩余比例=(½)^1=0.5。",
      "rootCauseHint": "以为两个半衰期后全部衰变；常见误解：半衰期后原子核全部衰变完，或加热可改变半衰期"
    },
    {
      "id": "ps42-q2",
      "kpId": "ps42",
      "type": "choice",
      "difficulty": 2,
      "stem": "铀样品（模型）放射性核经过2个半衰期，剩余量为原来的多少倍？",
      "options": [
        "0.125",
        "0",
        "0.25",
        "0.5"
      ],
      "answer": "0.25",
      "explanation": "剩余比例=(½)^2=0.25。",
      "rootCauseHint": "以为两个半衰期后全部衰变；常见误解：半衰期后原子核全部衰变完，或加热可改变半衰期"
    },
    {
      "id": "ps42-q3",
      "kpId": "ps42",
      "type": "fill",
      "difficulty": 2,
      "stem": "碘131样品放射性核经过3个半衰期，剩余量为原来的多少倍？（填空，写数值与单位）____",
      "options": [],
      "answer": "0.125",
      "explanation": "剩余比例=(½)^3=0.125。",
      "rootCauseHint": "以为两个半衰期后全部衰变；常见误解：半衰期后原子核全部衰变完，或加热可改变半衰期"
    },
    {
      "id": "ps42-q4",
      "kpId": "ps42",
      "type": "choice",
      "difficulty": 2,
      "stem": "钴60源放射性核经过4个半衰期，剩余量为原来的多少倍？",
      "options": [
        "0.0625",
        "0.03125",
        "0",
        "0.125"
      ],
      "answer": "0.0625",
      "explanation": "剩余比例=(½)^4=0.0625。",
      "rootCauseHint": "以为两个半衰期后全部衰变；常见误解：半衰期后原子核全部衰变完，或加热可改变半衰期"
    },
    {
      "id": "ps42-q5",
      "kpId": "ps42",
      "type": "solve",
      "difficulty": 3,
      "stem": "计算题（写出公式、代入与单位）：示踪同位素放射性核经过5个半衰期，剩余量为原来的多少倍？",
      "options": [],
      "answer": "0.03125",
      "explanation": "剩余比例=(½)^5=0.03125。",
      "rootCauseHint": "以为两个半衰期后全部衰变；常见误解：半衰期后原子核全部衰变完，或加热可改变半衰期"
    }
  ],
  "probes": [
    {
      "id": "ps01-p1",
      "kpId": "ps01",
      "stem": "关于质点、位移与路程，下列说法正确的是？",
      "options": [
        "位移只由初末位置决定，与路径无关",
        "往返一圈位移为零就以为没有运动，或把位移大小等同路程",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "位移只由初末位置决定，与路径无关",
      "diagnoses": "选错多因：往返一圈位移为零就以为没有运动，或把位移大小等同路程。应回到概念：位移只由初末位置决定，与路径无关。"
    },
    {
      "id": "ps01-p2",
      "kpId": "ps01",
      "stem": "质点、位移与路程的核心公式/关系是下列哪一个？",
      "options": [
        "F=−F′",
        "Δx=x₂−x₁",
        "F=Gm₁m₂/r²；GM=gR²",
        "UAB=WAB/q；Ep=qφ"
      ],
      "answer": "Δx=x₂−x₁",
      "diagnoses": "公式记混或条件不清；先说清质点、位移与路程的物理量含义再套公式。常见误解：往返一圈位移为零就以为没有运动，或把位移大小等同路程。"
    },
    {
      "id": "ps02-p1",
      "kpId": "ps02",
      "stem": "关于速度与平均速度，下列说法正确的是？",
      "options": [
        "平均速度等于初末速度平均或各段速度直接平均",
        "平均速度必须用总位移除以总时间",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "平均速度必须用总位移除以总时间",
      "diagnoses": "选错多因：平均速度等于初末速度平均或各段速度直接平均。应回到概念：平均速度必须用总位移除以总时间。"
    },
    {
      "id": "ps02-p2",
      "kpId": "ps02",
      "stem": "速度与平均速度的核心公式/关系是下列哪一个？",
      "options": [
        "F合=ma",
        "v=√(GM/r)；v₁≈7.9 km/s",
        "v̄=Δx/Δt",
        "C=Q/U；C=εrS/(4πkd)"
      ],
      "answer": "v̄=Δx/Δt",
      "diagnoses": "公式记混或条件不清；先说清速度与平均速度的物理量含义再套公式。常见误解：平均速度等于初末速度平均或各段速度直接平均。"
    },
    {
      "id": "ps03-p1",
      "kpId": "ps03",
      "stem": "关于加速度，下列说法正确的是？",
      "options": [
        "速度大加速度就大，或加速度为零速度也为零",
        "只需记住公式数值，不必看适用条件",
        "加速度只看速度变化快慢，与速度大小无必然关系",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "加速度只看速度变化快慢，与速度大小无必然关系",
      "diagnoses": "选错多因：速度大加速度就大，或加速度为零速度也为零。应回到概念：加速度只看速度变化快慢，与速度大小无必然关系。"
    },
    {
      "id": "ps03-p2",
      "kpId": "ps03",
      "stem": "加速度的核心公式/关系是下列哪一个？",
      "options": [
        "FN=m(g±a)",
        "W=Flcosθ；P=W/t=Fvcosθ",
        "I=q/t；R=U/I=ρl/S",
        "a=Δv/Δt"
      ],
      "answer": "a=Δv/Δt",
      "diagnoses": "公式记混或条件不清；先说清加速度的物理量含义再套公式。常见误解：速度大加速度就大，或加速度为零速度也为零。"
    },
    {
      "id": "ps04-p1",
      "kpId": "ps04",
      "stem": "关于匀变速直线运动规律，下列说法正确的是？",
      "options": [
        "漏掉位移公式中的½，或刹车时间超过停止时间仍套公式",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "匀变速公式只适用于加速度恒定阶段"
      ],
      "answer": "匀变速公式只适用于加速度恒定阶段",
      "diagnoses": "选错多因：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式。应回到概念：匀变速公式只适用于加速度恒定阶段。"
    },
    {
      "id": "ps04-p2",
      "kpId": "ps04",
      "stem": "匀变速直线运动规律的核心公式/关系是下列哪一个？",
      "options": [
        "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax",
        "v=√(vx²+vy²)",
        "Ek=½mv²；W合=ΔEk",
        "W=UIt；Q=I²Rt；P=UI"
      ],
      "answer": "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax",
      "diagnoses": "公式记混或条件不清；先说清匀变速直线运动规律的物理量含义再套公式。常见误解：漏掉位移公式中的½，或刹车时间超过停止时间仍套公式。"
    },
    {
      "id": "ps05-p1",
      "kpId": "ps05",
      "stem": "关于自由落体与竖直上抛，下列说法正确的是？",
      "options": [
        "自由落体加速度与质量无关",
        "重物落得更快，或第2秒内与前2秒混淆",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "自由落体加速度与质量无关",
      "diagnoses": "选错多因：重物落得更快，或第2秒内与前2秒混淆。应回到概念：自由落体加速度与质量无关。"
    },
    {
      "id": "ps05-p2",
      "kpId": "ps05",
      "stem": "自由落体与竖直上抛的核心公式/关系是下列哪一个？",
      "options": [
        "x=v₀t；y=½gt²",
        "h=½gt²；v=gt（g取10 m/s²时须注明）",
        "Ep=mgh；WG=−ΔEp",
        "I=E/(R+r)；U=E−Ir"
      ],
      "answer": "h=½gt²；v=gt（g取10 m/s²时须注明）",
      "diagnoses": "公式记混或条件不清；先说清自由落体与竖直上抛的物理量含义再套公式。常见误解：重物落得更快，或第2秒内与前2秒混淆。"
    },
    {
      "id": "ps06-p1",
      "kpId": "ps06",
      "stem": "关于重力、弹力与摩擦力，下列说法正确的是？",
      "options": [
        "摩擦力方向总与运动方向相反，或静摩擦力恒等于μN",
        "滑动摩擦力方向与相对滑动方向相反",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "滑动摩擦力方向与相对滑动方向相反",
      "diagnoses": "选错多因：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN。应回到概念：滑动摩擦力方向与相对滑动方向相反。"
    },
    {
      "id": "ps06-p2",
      "kpId": "ps06",
      "stem": "重力、弹力与摩擦力的核心公式/关系是下列哪一个？",
      "options": [
        "a=v²/r=ω²r；F=mv²/r",
        "Ek₁+Ep₁=Ek₂+Ep₂",
        "G=mg；F=kx；f=μN",
        "F=BILsinθ"
      ],
      "answer": "G=mg；F=kx；f=μN",
      "diagnoses": "公式记混或条件不清；先说清重力、弹力与摩擦力的物理量含义再套公式。常见误解：摩擦力方向总与运动方向相反，或静摩擦力恒等于μN。"
    },
    {
      "id": "ps07-p1",
      "kpId": "ps07",
      "stem": "关于力的合成、分解与共点力平衡，下列说法正确的是？",
      "options": [
        "把两个力大小直接相加当合力，或分解时漏掉分量方向",
        "只需记住公式数值，不必看适用条件",
        "合力大小与两力夹角有关",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "合力大小与两力夹角有关",
      "diagnoses": "选错多因：把两个力大小直接相加当合力，或分解时漏掉分量方向。应回到概念：合力大小与两力夹角有关。"
    },
    {
      "id": "ps07-p2",
      "kpId": "ps07",
      "stem": "力的合成、分解与共点力平衡的核心公式/关系是下列哪一个？",
      "options": [
        "F=Gm₁m₂/r²；GM=gR²",
        "F=kq₁q₂/r²",
        "f=qvB；r=mv/(qB)；T=2πm/(qB)",
        "F合=0；Fx合=0，Fy合=0"
      ],
      "answer": "F合=0；Fx合=0，Fy合=0",
      "diagnoses": "公式记混或条件不清；先说清力的合成、分解与共点力平衡的物理量含义再套公式。常见误解：把两个力大小直接相加当合力，或分解时漏掉分量方向。"
    },
    {
      "id": "ps08-p1",
      "kpId": "ps08",
      "stem": "关于牛顿第一、第三定律，下列说法正确的是？",
      "options": [
        "作用力与反作用力作用在同一物体上可抵消，或速度大惯性大",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "惯性只与质量有关"
      ],
      "answer": "惯性只与质量有关",
      "diagnoses": "选错多因：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大。应回到概念：惯性只与质量有关。"
    },
    {
      "id": "ps08-p2",
      "kpId": "ps08",
      "stem": "牛顿第一、第三定律的核心公式/关系是下列哪一个？",
      "options": [
        "F=−F′",
        "v=√(GM/r)；v₁≈7.9 km/s",
        "E=F/q；点电荷E=kQ/r²",
        "Φ=BS cosθ（θ为B与法线夹角）"
      ],
      "answer": "F=−F′",
      "diagnoses": "公式记混或条件不清；先说清牛顿第一、第三定律的物理量含义再套公式。常见误解：作用力与反作用力作用在同一物体上可抵消，或速度大惯性大。"
    },
    {
      "id": "ps09-p1",
      "kpId": "ps09",
      "stem": "关于牛顿第二定律，下列说法正确的是？",
      "options": [
        "公式中的力是合外力",
        "用某一个力代替合力，或加速度方向与速度方向混淆",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "公式中的力是合外力",
      "diagnoses": "选错多因：用某一个力代替合力，或加速度方向与速度方向混淆。应回到概念：公式中的力是合外力。"
    },
    {
      "id": "ps09-p2",
      "kpId": "ps09",
      "stem": "牛顿第二定律的核心公式/关系是下列哪一个？",
      "options": [
        "W=Flcosθ；P=W/t=Fvcosθ",
        "F合=ma",
        "UAB=WAB/q；Ep=qφ",
        "p=mv；I=Ft"
      ],
      "answer": "F合=ma",
      "diagnoses": "公式记混或条件不清；先说清牛顿第二定律的物理量含义再套公式。常见误解：用某一个力代替合力，或加速度方向与速度方向混淆。"
    },
    {
      "id": "ps10-p1",
      "kpId": "ps10",
      "stem": "关于牛顿定律应用：超重失重与连接体，下列说法正确的是？",
      "options": [
        "向上运动就是超重、向下运动就是失重",
        "超重失重由加速度方向决定，与速度方向无关",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "超重失重由加速度方向决定，与速度方向无关",
      "diagnoses": "选错多因：向上运动就是超重、向下运动就是失重。应回到概念：超重失重由加速度方向决定，与速度方向无关。"
    },
    {
      "id": "ps10-p2",
      "kpId": "ps10",
      "stem": "牛顿定律应用：超重失重与连接体的核心公式/关系是下列哪一个？",
      "options": [
        "Ek=½mv²；W合=ΔEk",
        "C=Q/U；C=εrS/(4πkd)",
        "FN=m(g±a)",
        "Ft=mv′−mv"
      ],
      "answer": "FN=m(g±a)",
      "diagnoses": "公式记混或条件不清；先说清牛顿定律应用：超重失重与连接体的物理量含义再套公式。常见误解：向上运动就是超重、向下运动就是失重。"
    },
    {
      "id": "ps11-p1",
      "kpId": "ps11",
      "stem": "关于曲线运动与运动的合成、分解，下列说法正确的是？",
      "options": [
        "合运动时间等于各分运动时间之和",
        "只需记住公式数值，不必看适用条件",
        "分运动与合运动具有等时性",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "分运动与合运动具有等时性",
      "diagnoses": "选错多因：合运动时间等于各分运动时间之和。应回到概念：分运动与合运动具有等时性。"
    },
    {
      "id": "ps11-p2",
      "kpId": "ps11",
      "stem": "曲线运动与运动的合成、分解的核心公式/关系是下列哪一个？",
      "options": [
        "Ep=mgh；WG=−ΔEp",
        "I=q/t；R=U/I=ρl/S",
        "m₁v₁+m₂v₂=m₁v₁′+m₂v₂′",
        "v=√(vx²+vy²)"
      ],
      "answer": "v=√(vx²+vy²)",
      "diagnoses": "公式记混或条件不清；先说清曲线运动与运动的合成、分解的物理量含义再套公式。常见误解：合运动时间等于各分运动时间之和。"
    },
    {
      "id": "ps12-p1",
      "kpId": "ps12",
      "stem": "关于平抛运动，下列说法正确的是？",
      "options": [
        "初速度越大落地时间越长",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "平抛落地时间只由下落高度决定"
      ],
      "answer": "平抛落地时间只由下落高度决定",
      "diagnoses": "选错多因：初速度越大落地时间越长。应回到概念：平抛落地时间只由下落高度决定。"
    },
    {
      "id": "ps12-p2",
      "kpId": "ps12",
      "stem": "平抛运动的核心公式/关系是下列哪一个？",
      "options": [
        "x=v₀t；y=½gt²",
        "Ek₁+Ep₁=Ek₂+Ep₂",
        "W=UIt；Q=I²Rt；P=UI",
        "T=2π√(L/g)；T=2π√(m/k)"
      ],
      "answer": "x=v₀t；y=½gt²",
      "diagnoses": "公式记混或条件不清；先说清平抛运动的物理量含义再套公式。常见误解：初速度越大落地时间越长。"
    },
    {
      "id": "ps13-p1",
      "kpId": "ps13",
      "stem": "关于圆周运动与向心力，下列说法正确的是？",
      "options": [
        "向心力由合外力提供",
        "把向心力当成独立的新力再与重力弹力叠加",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "向心力由合外力提供",
      "diagnoses": "选错多因：把向心力当成独立的新力再与重力弹力叠加。应回到概念：向心力由合外力提供。"
    },
    {
      "id": "ps13-p2",
      "kpId": "ps13",
      "stem": "圆周运动与向心力的核心公式/关系是下列哪一个？",
      "options": [
        "F=kq₁q₂/r²",
        "a=v²/r=ω²r；F=mv²/r",
        "I=E/(R+r)；U=E−Ir",
        "v=λf=λ/T"
      ],
      "answer": "a=v²/r=ω²r；F=mv²/r",
      "diagnoses": "公式记混或条件不清；先说清圆周运动与向心力的物理量含义再套公式。常见误解：把向心力当成独立的新力再与重力弹力叠加。"
    },
    {
      "id": "ps14-p1",
      "kpId": "ps14",
      "stem": "关于万有引力定律，下列说法正确的是？",
      "options": [
        "距离加倍引力减半（应为四分之一）",
        "引力与距离平方成反比",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "引力与距离平方成反比",
      "diagnoses": "选错多因：距离加倍引力减半（应为四分之一）。应回到概念：引力与距离平方成反比。"
    },
    {
      "id": "ps14-p2",
      "kpId": "ps14",
      "stem": "万有引力定律的核心公式/关系是下列哪一个？",
      "options": [
        "E=F/q；点电荷E=kQ/r²",
        "F=BILsinθ",
        "F=Gm₁m₂/r²；GM=gR²",
        "E=nΔΦ/Δt；E=BLv"
      ],
      "answer": "F=Gm₁m₂/r²；GM=gR²",
      "diagnoses": "公式记混或条件不清；先说清万有引力定律的物理量含义再套公式。常见误解：距离加倍引力减半（应为四分之一）。"
    },
    {
      "id": "ps15-p1",
      "kpId": "ps15",
      "stem": "关于宇宙航行与第一宇宙速度，下列说法正确的是？",
      "options": [
        "轨道越高卫星速度越大",
        "只需记住公式数值，不必看适用条件",
        "圆轨道半径越大线速度越小",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "圆轨道半径越大线速度越小",
      "diagnoses": "选错多因：轨道越高卫星速度越大。应回到概念：圆轨道半径越大线速度越小。"
    },
    {
      "id": "ps15-p2",
      "kpId": "ps15",
      "stem": "宇宙航行与第一宇宙速度的核心公式/关系是下列哪一个？",
      "options": [
        "UAB=WAB/q；Ep=qφ",
        "f=qvB；r=mv/(qB)；T=2πm/(qB)",
        "U=Um/√2；U₁/U₂=n₁/n₂",
        "v=√(GM/r)；v₁≈7.9 km/s"
      ],
      "answer": "v=√(GM/r)；v₁≈7.9 km/s",
      "diagnoses": "公式记混或条件不清；先说清宇宙航行与第一宇宙速度的物理量含义再套公式。常见误解：轨道越高卫星速度越大。"
    },
    {
      "id": "ps16-p1",
      "kpId": "ps16",
      "stem": "关于功与功率，下列说法正确的是？",
      "options": [
        "力与位移垂直也做功，或功率大做功一定多",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "垂直方向的力不做功"
      ],
      "answer": "垂直方向的力不做功",
      "diagnoses": "选错多因：力与位移垂直也做功，或功率大做功一定多。应回到概念：垂直方向的力不做功。"
    },
    {
      "id": "ps16-p2",
      "kpId": "ps16",
      "stem": "功与功率的核心公式/关系是下列哪一个？",
      "options": [
        "W=Flcosθ；P=W/t=Fvcosθ",
        "C=Q/U；C=εrS/(4πkd)",
        "Φ=BS cosθ（θ为B与法线夹角）",
        "T=2π√(LC)；c=λf"
      ],
      "answer": "W=Flcosθ；P=W/t=Fvcosθ",
      "diagnoses": "公式记混或条件不清；先说清功与功率的物理量含义再套公式。常见误解：力与位移垂直也做功，或功率大做功一定多。"
    },
    {
      "id": "ps17-p1",
      "kpId": "ps17",
      "stem": "关于动能与动能定理，下列说法正确的是？",
      "options": [
        "动能与速度平方成正比",
        "动能与速度成正比，漏掉½",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "动能与速度平方成正比",
      "diagnoses": "选错多因：动能与速度成正比，漏掉½。应回到概念：动能与速度平方成正比。"
    },
    {
      "id": "ps17-p2",
      "kpId": "ps17",
      "stem": "动能与动能定理的核心公式/关系是下列哪一个？",
      "options": [
        "I=q/t；R=U/I=ρl/S",
        "Ek=½mv²；W合=ΔEk",
        "p=mv；I=Ft",
        "NA=6.02×10²³ mol⁻¹；n=m/M"
      ],
      "answer": "Ek=½mv²；W合=ΔEk",
      "diagnoses": "公式记混或条件不清；先说清动能与动能定理的物理量含义再套公式。常见误解：动能与速度成正比，漏掉½。"
    },
    {
      "id": "ps18-p1",
      "kpId": "ps18",
      "stem": "关于重力势能与弹性势能，下列说法正确的是？",
      "options": [
        "势能大小与参考面无关（应是变化量无关）",
        "重力做功只与初末高度差有关",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "重力做功只与初末高度差有关",
      "diagnoses": "选错多因：势能大小与参考面无关（应是变化量无关）。应回到概念：重力做功只与初末高度差有关。"
    },
    {
      "id": "ps18-p2",
      "kpId": "ps18",
      "stem": "重力势能与弹性势能的核心公式/关系是下列哪一个？",
      "options": [
        "W=UIt；Q=I²Rt；P=UI",
        "Ft=mv′−mv",
        "Ep=mgh；WG=−ΔEp",
        "p₁V₁/T₁=p₂V₂/T₂"
      ],
      "answer": "Ep=mgh；WG=−ΔEp",
      "diagnoses": "公式记混或条件不清；先说清重力势能与弹性势能的物理量含义再套公式。常见误解：势能大小与参考面无关（应是变化量无关）。"
    },
    {
      "id": "ps19-p1",
      "kpId": "ps19",
      "stem": "关于机械能守恒定律，下列说法正确的是？",
      "options": [
        "只要有重力做功就机械能守恒，忽略摩擦",
        "只需记住公式数值，不必看适用条件",
        "机械能守恒要求只有重力或弹力做功",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "机械能守恒要求只有重力或弹力做功",
      "diagnoses": "选错多因：只要有重力做功就机械能守恒，忽略摩擦。应回到概念：机械能守恒要求只有重力或弹力做功。"
    },
    {
      "id": "ps19-p2",
      "kpId": "ps19",
      "stem": "机械能守恒定律的核心公式/关系是下列哪一个？",
      "options": [
        "I=E/(R+r)；U=E−Ir",
        "m₁v₁+m₂v₂=m₁v₁′+m₂v₂′",
        "ΔU=W+Q",
        "Ek₁+Ep₁=Ek₂+Ep₂"
      ],
      "answer": "Ek₁+Ep₁=Ek₂+Ep₂",
      "diagnoses": "公式记混或条件不清；先说清机械能守恒定律的物理量含义再套公式。常见误解：只要有重力做功就机械能守恒，忽略摩擦。"
    },
    {
      "id": "ps20-p1",
      "kpId": "ps20",
      "stem": "关于电荷与库仑定律，下列说法正确的是？",
      "options": [
        "距离加倍库仑力减半，或电荷量可取任意值",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "电荷量是元电荷的整数倍"
      ],
      "answer": "电荷量是元电荷的整数倍",
      "diagnoses": "选错多因：距离加倍库仑力减半，或电荷量可取任意值。应回到概念：电荷量是元电荷的整数倍。"
    },
    {
      "id": "ps20-p2",
      "kpId": "ps20",
      "stem": "电荷与库仑定律的核心公式/关系是下列哪一个？",
      "options": [
        "F=kq₁q₂/r²",
        "F=BILsinθ",
        "T=2π√(L/g)；T=2π√(m/k)",
        "Ek=hν−W₀；E=hν"
      ],
      "answer": "F=kq₁q₂/r²",
      "diagnoses": "公式记混或条件不清；先说清电荷与库仑定律的物理量含义再套公式。常见误解：距离加倍库仑力减半，或电荷量可取任意值。"
    },
    {
      "id": "ps21-p1",
      "kpId": "ps21",
      "stem": "关于电场强度与电场线，下列说法正确的是？",
      "options": [
        "场强由电场本身决定",
        "E与试探电荷量成正比，或电场线就是运动轨迹",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "场强由电场本身决定",
      "diagnoses": "选错多因：E与试探电荷量成正比，或电场线就是运动轨迹。应回到概念：场强由电场本身决定。"
    },
    {
      "id": "ps21-p2",
      "kpId": "ps21",
      "stem": "电场强度与电场线的核心公式/关系是下列哪一个？",
      "options": [
        "f=qvB；r=mv/(qB)；T=2πm/(qB)",
        "E=F/q；点电荷E=kQ/r²",
        "v=λf=λ/T",
        "N=N₀(½)^(t/τ)"
      ],
      "answer": "E=F/q；点电荷E=kQ/r²",
      "diagnoses": "公式记混或条件不清；先说清电场强度与电场线的物理量含义再套公式。常见误解：E与试探电荷量成正比，或电场线就是运动轨迹。"
    },
    {
      "id": "ps22-p1",
      "kpId": "ps22",
      "stem": "关于电势、电势能与电势差，下列说法正确的是？",
      "options": [
        "电势高处电势能一定大（负电荷相反）",
        "电势能还与电荷正负有关",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "电势能还与电荷正负有关",
      "diagnoses": "选错多因：电势高处电势能一定大（负电荷相反）。应回到概念：电势能还与电荷正负有关。"
    },
    {
      "id": "ps22-p2",
      "kpId": "ps22",
      "stem": "电势、电势能与电势差的核心公式/关系是下列哪一个？",
      "options": [
        "Φ=BS cosθ（θ为B与法线夹角）",
        "E=nΔΦ/Δt；E=BLv",
        "UAB=WAB/q；Ep=qφ",
        "Δx=x₂−x₁"
      ],
      "answer": "UAB=WAB/q；Ep=qφ",
      "diagnoses": "公式记混或条件不清；先说清电势、电势能与电势差的物理量含义再套公式。常见误解：电势高处电势能一定大（负电荷相反）。"
    },
    {
      "id": "ps23-p1",
      "kpId": "ps23",
      "stem": "关于电容器与电容，下列说法正确的是？",
      "options": [
        "电荷量越大电容越大",
        "只需记住公式数值，不必看适用条件",
        "电容由电容器本身结构决定",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "电容由电容器本身结构决定",
      "diagnoses": "选错多因：电荷量越大电容越大。应回到概念：电容由电容器本身结构决定。"
    },
    {
      "id": "ps23-p2",
      "kpId": "ps23",
      "stem": "电容器与电容的核心公式/关系是下列哪一个？",
      "options": [
        "p=mv；I=Ft",
        "U=Um/√2；U₁/U₂=n₁/n₂",
        "v̄=Δx/Δt",
        "C=Q/U；C=εrS/(4πkd)"
      ],
      "answer": "C=Q/U；C=εrS/(4πkd)",
      "diagnoses": "公式记混或条件不清；先说清电容器与电容的物理量含义再套公式。常见误解：电荷量越大电容越大。"
    },
    {
      "id": "ps24-p1",
      "kpId": "ps24",
      "stem": "关于电流、电阻与欧姆定律，下列说法正确的是？",
      "options": [
        "电压越大电阻越大",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "电阻由导体本身决定（温度一定）"
      ],
      "answer": "电阻由导体本身决定（温度一定）",
      "diagnoses": "选错多因：电压越大电阻越大。应回到概念：电阻由导体本身决定（温度一定）。"
    },
    {
      "id": "ps24-p2",
      "kpId": "ps24",
      "stem": "电流、电阻与欧姆定律的核心公式/关系是下列哪一个？",
      "options": [
        "I=q/t；R=U/I=ρl/S",
        "Ft=mv′−mv",
        "T=2π√(LC)；c=λf",
        "a=Δv/Δt"
      ],
      "answer": "I=q/t；R=U/I=ρl/S",
      "diagnoses": "公式记混或条件不清；先说清电流、电阻与欧姆定律的物理量含义再套公式。常见误解：电压越大电阻越大。"
    },
    {
      "id": "ps25-p1",
      "kpId": "ps25",
      "stem": "关于串并联电路、电功与焦耳定律，下列说法正确的是？",
      "options": [
        "焦耳热必须用I²Rt计算",
        "非纯电阻电路也用U²/R算发热",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "焦耳热必须用I²Rt计算",
      "diagnoses": "选错多因：非纯电阻电路也用U²/R算发热。应回到概念：焦耳热必须用I²Rt计算。"
    },
    {
      "id": "ps25-p2",
      "kpId": "ps25",
      "stem": "串并联电路、电功与焦耳定律的核心公式/关系是下列哪一个？",
      "options": [
        "m₁v₁+m₂v₂=m₁v₁′+m₂v₂′",
        "W=UIt；Q=I²Rt；P=UI",
        "NA=6.02×10²³ mol⁻¹；n=m/M",
        "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax"
      ],
      "answer": "W=UIt；Q=I²Rt；P=UI",
      "diagnoses": "公式记混或条件不清；先说清串并联电路、电功与焦耳定律的物理量含义再套公式。常见误解：非纯电阻电路也用U²/R算发热。"
    },
    {
      "id": "ps26-p1",
      "kpId": "ps26",
      "stem": "关于闭合电路欧姆定律，下列说法正确的是？",
      "options": [
        "路端电压恒等于电动势",
        "有内阻时路端电压小于电动势",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "有内阻时路端电压小于电动势",
      "diagnoses": "选错多因：路端电压恒等于电动势。应回到概念：有内阻时路端电压小于电动势。"
    },
    {
      "id": "ps26-p2",
      "kpId": "ps26",
      "stem": "闭合电路欧姆定律的核心公式/关系是下列哪一个？",
      "options": [
        "T=2π√(L/g)；T=2π√(m/k)",
        "p₁V₁/T₁=p₂V₂/T₂",
        "I=E/(R+r)；U=E−Ir",
        "h=½gt²；v=gt（g取10 m/s²时须注明）"
      ],
      "answer": "I=E/(R+r)；U=E−Ir",
      "diagnoses": "公式记混或条件不清；先说清闭合电路欧姆定律的物理量含义再套公式。常见误解：路端电压恒等于电动势。"
    },
    {
      "id": "ps27-p1",
      "kpId": "ps27",
      "stem": "关于磁场、磁感应强度与安培力，下列说法正确的是？",
      "options": [
        "导线与磁场平行也受安培力",
        "只需记住公式数值，不必看适用条件",
        "平行时安培力为零",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "平行时安培力为零",
      "diagnoses": "选错多因：导线与磁场平行也受安培力。应回到概念：平行时安培力为零。"
    },
    {
      "id": "ps27-p2",
      "kpId": "ps27",
      "stem": "磁场、磁感应强度与安培力的核心公式/关系是下列哪一个？",
      "options": [
        "v=λf=λ/T",
        "ΔU=W+Q",
        "G=mg；F=kx；f=μN",
        "F=BILsinθ"
      ],
      "answer": "F=BILsinθ",
      "diagnoses": "公式记混或条件不清；先说清磁场、磁感应强度与安培力的物理量含义再套公式。常见误解：导线与磁场平行也受安培力。"
    },
    {
      "id": "ps28-p1",
      "kpId": "ps28",
      "stem": "关于洛伦兹力与带电粒子在磁场中运动，下列说法正确的是？",
      "options": [
        "洛伦兹力做功使速度大小改变，或周期与速度有关",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "洛伦兹力不做功，周期与速度无关"
      ],
      "answer": "洛伦兹力不做功，周期与速度无关",
      "diagnoses": "选错多因：洛伦兹力做功使速度大小改变，或周期与速度有关。应回到概念：洛伦兹力不做功，周期与速度无关。"
    },
    {
      "id": "ps28-p2",
      "kpId": "ps28",
      "stem": "洛伦兹力与带电粒子在磁场中运动的核心公式/关系是下列哪一个？",
      "options": [
        "f=qvB；r=mv/(qB)；T=2πm/(qB)",
        "E=nΔΦ/Δt；E=BLv",
        "Ek=hν−W₀；E=hν",
        "F合=0；Fx合=0，Fy合=0"
      ],
      "answer": "f=qvB；r=mv/(qB)；T=2πm/(qB)",
      "diagnoses": "公式记混或条件不清；先说清洛伦兹力与带电粒子在磁场中运动的物理量含义再套公式。常见误解：洛伦兹力做功使速度大小改变，或周期与速度有关。"
    },
    {
      "id": "ps29-p1",
      "kpId": "ps29",
      "stem": "关于磁通量与电磁感应现象，下列说法正确的是？",
      "options": [
        "感应电流看磁通量是否变化",
        "磁通量大就一定有感应电流",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "感应电流看磁通量是否变化",
      "diagnoses": "选错多因：磁通量大就一定有感应电流。应回到概念：感应电流看磁通量是否变化。"
    },
    {
      "id": "ps29-p2",
      "kpId": "ps29",
      "stem": "磁通量与电磁感应现象的核心公式/关系是下列哪一个？",
      "options": [
        "U=Um/√2；U₁/U₂=n₁/n₂",
        "Φ=BS cosθ（θ为B与法线夹角）",
        "N=N₀(½)^(t/τ)",
        "F=−F′"
      ],
      "answer": "Φ=BS cosθ（θ为B与法线夹角）",
      "diagnoses": "公式记混或条件不清；先说清磁通量与电磁感应现象的物理量含义再套公式。常见误解：磁通量大就一定有感应电流。"
    },
    {
      "id": "ps30-p1",
      "kpId": "ps30",
      "stem": "关于动量与冲量，下列说法正确的是？",
      "options": [
        "动量是标量，或冲量方向与力方向无关",
        "动量方向与速度方向相同",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "动量方向与速度方向相同",
      "diagnoses": "选错多因：动量是标量，或冲量方向与力方向无关。应回到概念：动量方向与速度方向相同。"
    },
    {
      "id": "ps30-p2",
      "kpId": "ps30",
      "stem": "动量与冲量的核心公式/关系是下列哪一个？",
      "options": [
        "T=2π√(LC)；c=λf",
        "Δx=x₂−x₁",
        "p=mv；I=Ft",
        "F合=ma"
      ],
      "answer": "p=mv；I=Ft",
      "diagnoses": "公式记混或条件不清；先说清动量与冲量的物理量含义再套公式。常见误解：动量是标量，或冲量方向与力方向无关。"
    },
    {
      "id": "ps31-p1",
      "kpId": "ps31",
      "stem": "关于动量定理，下列说法正确的是？",
      "options": [
        "动量变化大作用力一定大，忽略时间",
        "只需记住公式数值，不必看适用条件",
        "平均力还与作用时间有关",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "平均力还与作用时间有关",
      "diagnoses": "选错多因：动量变化大作用力一定大，忽略时间。应回到概念：平均力还与作用时间有关。"
    },
    {
      "id": "ps31-p2",
      "kpId": "ps31",
      "stem": "动量定理的核心公式/关系是下列哪一个？",
      "options": [
        "NA=6.02×10²³ mol⁻¹；n=m/M",
        "v̄=Δx/Δt",
        "FN=m(g±a)",
        "Ft=mv′−mv"
      ],
      "answer": "Ft=mv′−mv",
      "diagnoses": "公式记混或条件不清；先说清动量定理的物理量含义再套公式。常见误解：动量变化大作用力一定大，忽略时间。"
    },
    {
      "id": "ps32-p1",
      "kpId": "ps32",
      "stem": "关于动量守恒定律与碰撞，下列说法正确的是？",
      "options": [
        "碰撞中每个物体动量都守恒，或动能总是守恒",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "守恒的是系统总动量"
      ],
      "answer": "守恒的是系统总动量",
      "diagnoses": "选错多因：碰撞中每个物体动量都守恒，或动能总是守恒。应回到概念：守恒的是系统总动量。"
    },
    {
      "id": "ps32-p2",
      "kpId": "ps32",
      "stem": "动量守恒定律与碰撞的核心公式/关系是下列哪一个？",
      "options": [
        "m₁v₁+m₂v₂=m₁v₁′+m₂v₂′",
        "p₁V₁/T₁=p₂V₂/T₂",
        "a=Δv/Δt",
        "v=√(vx²+vy²)"
      ],
      "answer": "m₁v₁+m₂v₂=m₁v₁′+m₂v₂′",
      "diagnoses": "公式记混或条件不清；先说清动量守恒定律与碰撞的物理量含义再套公式。常见误解：碰撞中每个物体动量都守恒，或动能总是守恒。"
    },
    {
      "id": "ps33-p1",
      "kpId": "ps33",
      "stem": "关于简谐运动、单摆与受迫振动，下列说法正确的是？",
      "options": [
        "单摆周期与摆长平方根成正比",
        "振幅越大周期越大，或摆长越长周期越小",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "单摆周期与摆长平方根成正比",
      "diagnoses": "选错多因：振幅越大周期越大，或摆长越长周期越小。应回到概念：单摆周期与摆长平方根成正比。"
    },
    {
      "id": "ps33-p2",
      "kpId": "ps33",
      "stem": "简谐运动、单摆与受迫振动的核心公式/关系是下列哪一个？",
      "options": [
        "ΔU=W+Q",
        "T=2π√(L/g)；T=2π√(m/k)",
        "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax",
        "x=v₀t；y=½gt²"
      ],
      "answer": "T=2π√(L/g)；T=2π√(m/k)",
      "diagnoses": "公式记混或条件不清；先说清简谐运动、单摆与受迫振动的物理量含义再套公式。常见误解：振幅越大周期越大，或摆长越长周期越小。"
    },
    {
      "id": "ps34-p1",
      "kpId": "ps34",
      "stem": "关于机械波、波长频率与波速，下列说法正确的是？",
      "options": [
        "质点随波一起向前迁移，或频率由介质决定",
        "波的频率由波源决定",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "波的频率由波源决定",
      "diagnoses": "选错多因：质点随波一起向前迁移，或频率由介质决定。应回到概念：波的频率由波源决定。"
    },
    {
      "id": "ps34-p2",
      "kpId": "ps34",
      "stem": "机械波、波长频率与波速的核心公式/关系是下列哪一个？",
      "options": [
        "Ek=hν−W₀；E=hν",
        "h=½gt²；v=gt（g取10 m/s²时须注明）",
        "v=λf=λ/T",
        "a=v²/r=ω²r；F=mv²/r"
      ],
      "answer": "v=λf=λ/T",
      "diagnoses": "公式记混或条件不清；先说清机械波、波长频率与波速的物理量含义再套公式。常见误解：质点随波一起向前迁移，或频率由介质决定。"
    },
    {
      "id": "ps35-p1",
      "kpId": "ps35",
      "stem": "关于楞次定律与法拉第电磁感应定律，下列说法正确的是？",
      "options": [
        "感应电流阻碍原磁场本身（应阻碍变化）",
        "只需记住公式数值，不必看适用条件",
        "楞次定律阻碍的是磁通量变化",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "楞次定律阻碍的是磁通量变化",
      "diagnoses": "选错多因：感应电流阻碍原磁场本身（应阻碍变化）。应回到概念：楞次定律阻碍的是磁通量变化。"
    },
    {
      "id": "ps35-p2",
      "kpId": "ps35",
      "stem": "楞次定律与法拉第电磁感应定律的核心公式/关系是下列哪一个？",
      "options": [
        "N=N₀(½)^(t/τ)",
        "G=mg；F=kx；f=μN",
        "F=Gm₁m₂/r²；GM=gR²",
        "E=nΔΦ/Δt；E=BLv"
      ],
      "answer": "E=nΔΦ/Δt；E=BLv",
      "diagnoses": "公式记混或条件不清；先说清楞次定律与法拉第电磁感应定律的物理量含义再套公式。常见误解：感应电流阻碍原磁场本身（应阻碍变化）。"
    },
    {
      "id": "ps36-p1",
      "kpId": "ps36",
      "stem": "关于交变电流与变压器，下列说法正确的是？",
      "options": [
        "用最大值直接算发热功率，或变压器改变频率",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "变压器不改变交流频率"
      ],
      "answer": "变压器不改变交流频率",
      "diagnoses": "选错多因：用最大值直接算发热功率，或变压器改变频率。应回到概念：变压器不改变交流频率。"
    },
    {
      "id": "ps36-p2",
      "kpId": "ps36",
      "stem": "交变电流与变压器的核心公式/关系是下列哪一个？",
      "options": [
        "U=Um/√2；U₁/U₂=n₁/n₂",
        "Δx=x₂−x₁",
        "F合=0；Fx合=0，Fy合=0",
        "v=√(GM/r)；v₁≈7.9 km/s"
      ],
      "answer": "U=Um/√2；U₁/U₂=n₁/n₂",
      "diagnoses": "公式记混或条件不清；先说清交变电流与变压器的物理量含义再套公式。常见误解：用最大值直接算发热功率，或变压器改变频率。"
    },
    {
      "id": "ps37-p1",
      "kpId": "ps37",
      "stem": "关于电磁振荡与电磁波，下列说法正确的是？",
      "options": [
        "电磁波可在真空中传播",
        "电磁波传播需要介质",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "电磁波可在真空中传播",
      "diagnoses": "选错多因：电磁波传播需要介质。应回到概念：电磁波可在真空中传播。"
    },
    {
      "id": "ps37-p2",
      "kpId": "ps37",
      "stem": "电磁振荡与电磁波的核心公式/关系是下列哪一个？",
      "options": [
        "v̄=Δx/Δt",
        "T=2π√(LC)；c=λf",
        "F=−F′",
        "W=Flcosθ；P=W/t=Fvcosθ"
      ],
      "answer": "T=2π√(LC)；c=λf",
      "diagnoses": "公式记混或条件不清；先说清电磁振荡与电磁波的物理量含义再套公式。常见误解：电磁波传播需要介质。"
    },
    {
      "id": "ps38-p1",
      "kpId": "ps38",
      "stem": "关于分子动理论与内能，下列说法正确的是？",
      "options": [
        "温度升高每个分子速度都增大，或内能只与温度有关",
        "温度是分子平均动能的标志",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "温度是分子平均动能的标志",
      "diagnoses": "选错多因：温度升高每个分子速度都增大，或内能只与温度有关。应回到概念：温度是分子平均动能的标志。"
    },
    {
      "id": "ps38-p2",
      "kpId": "ps38",
      "stem": "分子动理论与内能的核心公式/关系是下列哪一个？",
      "options": [
        "a=Δv/Δt",
        "F合=ma",
        "NA=6.02×10²³ mol⁻¹；n=m/M",
        "Ek=½mv²；W合=ΔEk"
      ],
      "answer": "NA=6.02×10²³ mol⁻¹；n=m/M",
      "diagnoses": "公式记混或条件不清；先说清分子动理论与内能的物理量含义再套公式。常见误解：温度升高每个分子速度都增大，或内能只与温度有关。"
    },
    {
      "id": "ps39-p1",
      "kpId": "ps39",
      "stem": "关于气体实验定律与理想气体状态方程，下列说法正确的是？",
      "options": [
        "用摄氏温度代入气体定律",
        "只需记住公式数值，不必看适用条件",
        "气体定律温度用热力学温度",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "气体定律温度用热力学温度",
      "diagnoses": "选错多因：用摄氏温度代入气体定律。应回到概念：气体定律温度用热力学温度。"
    },
    {
      "id": "ps39-p2",
      "kpId": "ps39",
      "stem": "气体实验定律与理想气体状态方程的核心公式/关系是下列哪一个？",
      "options": [
        "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax",
        "FN=m(g±a)",
        "Ep=mgh；WG=−ΔEp",
        "p₁V₁/T₁=p₂V₂/T₂"
      ],
      "answer": "p₁V₁/T₁=p₂V₂/T₂",
      "diagnoses": "公式记混或条件不清；先说清气体实验定律与理想气体状态方程的物理量含义再套公式。常见误解：用摄氏温度代入气体定律。"
    },
    {
      "id": "ps40-p1",
      "kpId": "ps40",
      "stem": "关于热力学第一定律与能量守恒，下列说法正确的是？",
      "options": [
        "气体膨胀时外界对气体做功为正（应为负）",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立",
        "气体膨胀对外做功，W为负"
      ],
      "answer": "气体膨胀对外做功，W为负",
      "diagnoses": "选错多因：气体膨胀时外界对气体做功为正（应为负）。应回到概念：气体膨胀对外做功，W为负。"
    },
    {
      "id": "ps40-p2",
      "kpId": "ps40",
      "stem": "热力学第一定律与能量守恒的核心公式/关系是下列哪一个？",
      "options": [
        "ΔU=W+Q",
        "h=½gt²；v=gt（g取10 m/s²时须注明）",
        "v=√(vx²+vy²)",
        "Ek₁+Ep₁=Ek₂+Ep₂"
      ],
      "answer": "ΔU=W+Q",
      "diagnoses": "公式记混或条件不清；先说清热力学第一定律与能量守恒的物理量含义再套公式。常见误解：气体膨胀时外界对气体做功为正（应为负）。"
    },
    {
      "id": "ps41-p1",
      "kpId": "ps41",
      "stem": "关于光电效应与波粒二象性，下列说法正确的是？",
      "options": [
        "最大初动能由频率决定",
        "光越强光电子最大初动能越大",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "最大初动能由频率决定",
      "diagnoses": "选错多因：光越强光电子最大初动能越大。应回到概念：最大初动能由频率决定。"
    },
    {
      "id": "ps41-p2",
      "kpId": "ps41",
      "stem": "光电效应与波粒二象性的核心公式/关系是下列哪一个？",
      "options": [
        "G=mg；F=kx；f=μN",
        "Ek=hν−W₀；E=hν",
        "x=v₀t；y=½gt²",
        "F=kq₁q₂/r²"
      ],
      "answer": "Ek=hν−W₀；E=hν",
      "diagnoses": "公式记混或条件不清；先说清光电效应与波粒二象性的物理量含义再套公式。常见误解：光越强光电子最大初动能越大。"
    },
    {
      "id": "ps42-p1",
      "kpId": "ps42",
      "stem": "关于原子结构、衰变与半衰期，下列说法正确的是？",
      "options": [
        "半衰期后原子核全部衰变完，或加热可改变半衰期",
        "半衰期与外界条件无关",
        "只需记住公式数值，不必看适用条件",
        "该规律在任何情形下都无条件成立"
      ],
      "answer": "半衰期与外界条件无关",
      "diagnoses": "选错多因：半衰期后原子核全部衰变完，或加热可改变半衰期。应回到概念：半衰期与外界条件无关。"
    },
    {
      "id": "ps42-p2",
      "kpId": "ps42",
      "stem": "原子结构、衰变与半衰期的核心公式/关系是下列哪一个？",
      "options": [
        "F合=0；Fx合=0，Fy合=0",
        "a=v²/r=ω²r；F=mv²/r",
        "N=N₀(½)^(t/τ)",
        "E=F/q；点电荷E=kQ/r²"
      ],
      "answer": "N=N₀(½)^(t/τ)",
      "diagnoses": "公式记混或条件不清；先说清原子结构、衰变与半衰期的物理量含义再套公式。常见误解：半衰期后原子核全部衰变完，或加热可改变半衰期。"
    }
  ],
  "deepdiveNodes": [
    {
      "id": "dd-ps01",
      "title": "质点、位移与路程·公式深挖",
      "formula": "Δx=x₂−x₁",
      "definition": "质点是忽略大小形状的理想模型，能否看成质点取决于研究问题。位移是初位置指向末位置的有向线段，是矢量；路程是轨迹长度，是标量。",
      "why": "位移只由初末位置决定，与路径无关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "位移大小=|10−4|=6 m，路程才是10+4 m。",
      "misconception": "往返一圈位移为零就以为没有运动，或把位移大小等同路程",
      "kpId": "ps01"
    },
    {
      "id": "dd-ps02",
      "title": "速度与平均速度·公式深挖",
      "formula": "v̄=Δx/Δt",
      "definition": "速度描述位置变化快慢，方向与位移方向相同。平均速度等于总位移与总时间之比，不是各段速度的算术平均（除非时间相等）。",
      "why": "平均速度必须用总位移除以总时间。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "平均速度=位移/时间=100/20=5 m/s。",
      "misconception": "平均速度等于初末速度平均或各段速度直接平均",
      "kpId": "ps02"
    },
    {
      "id": "dd-ps03",
      "title": "加速度·公式深挖",
      "formula": "a=Δv/Δt",
      "definition": "加速度描述速度变化快慢，等于速度变化量与时间之比，方向与速度变化量相同。加速度大不代表速度大，减速时加速度与速度反向。",
      "why": "加速度只看速度变化快慢，与速度大小无必然关系。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "a=Δv/Δt=20/4=5 m/s²。",
      "misconception": "速度大加速度就大，或加速度为零速度也为零",
      "kpId": "ps03"
    },
    {
      "id": "dd-ps04",
      "title": "匀变速直线运动规律·公式深挖",
      "formula": "v=v₀+at；x=v₀t+½at²；v²−v₀²=2ax",
      "definition": "加速度恒定的直线运动可用速度公式、位移公式和速度位移公式描述。解题先定正方向，减速时加速度取负，刹车问题要先判断是否已停下。",
      "why": "匀变速公式只适用于加速度恒定阶段。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "v=v₀+at=2+3×3=11 m/s。",
      "misconception": "漏掉位移公式中的½，或刹车时间超过停止时间仍套公式",
      "kpId": "ps04"
    },
    {
      "id": "dd-ps05",
      "title": "自由落体与竖直上抛·公式深挖",
      "formula": "h=½gt²；v=gt（g取10 m/s²时须注明）",
      "definition": "自由落体是初速度为零、加速度为g的匀加速运动，与质量无关（不计空气阻力）。竖直上抛可看成全程加速度为−g的匀变速运动，上升与下降对称。",
      "why": "自由落体加速度与质量无关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "h=½gt²=½×10×1²=5 m。",
      "misconception": "重物落得更快，或第2秒内与前2秒混淆",
      "kpId": "ps05"
    },
    {
      "id": "dd-ps06",
      "title": "重力、弹力与摩擦力·公式深挖",
      "formula": "G=mg；F=kx；f=μN",
      "definition": "重力大小mg、方向竖直向下。弹力由形变产生，弹簧弹力与形变量成正比。滑动摩擦力大小μN、方向与相对滑动相反，静摩擦力随外力变化且有最大值。",
      "why": "滑动摩擦力方向与相对滑动方向相反。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "N=mg=5×10 N，f=μN=0.2×5×10=10 N。",
      "misconception": "摩擦力方向总与运动方向相反，或静摩擦力恒等于μN",
      "kpId": "ps06"
    },
    {
      "id": "dd-ps07",
      "title": "力的合成、分解与共点力平衡·公式深挖",
      "formula": "F合=0；Fx合=0，Fy合=0",
      "definition": "力是矢量，合成遵循平行四边形定则，分解常按效果或正交方向进行。共点力平衡时合力为零，任意方向分量之和也为零。",
      "why": "合力大小与两力夹角有关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "垂直合成用勾股：√(3²+4²)=5 N。",
      "misconception": "把两个力大小直接相加当合力，或分解时漏掉分量方向",
      "kpId": "ps07"
    },
    {
      "id": "dd-ps08",
      "title": "牛顿第一、第三定律·公式深挖",
      "formula": "F=−F′",
      "definition": "牛顿第一定律指出惯性是物体固有属性，力是改变运动状态的原因。作用力与反作用力等大反向、作用在不同物体上，不能抵消。",
      "why": "惯性只与质量有关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "作用力与反作用力等大，均为10 N，方向相反、作用在不同物体。",
      "misconception": "作用力与反作用力作用在同一物体上可抵消，或速度大惯性大",
      "kpId": "ps08"
    },
    {
      "id": "dd-ps09",
      "title": "牛顿第二定律·公式深挖",
      "formula": "F合=ma",
      "definition": "合外力等于质量与加速度乘积，加速度方向与合外力相同。解题顺序是受力分析、求合力、列F=ma，单位须统一为国际单位。",
      "why": "公式中的力是合外力。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "a=F合/m=10/2=5 m/s²。",
      "misconception": "用某一个力代替合力，或加速度方向与速度方向混淆",
      "kpId": "ps09"
    },
    {
      "id": "dd-ps10",
      "title": "牛顿定律应用：超重失重与连接体·公式深挖",
      "formula": "FN=m(g±a)",
      "definition": "超重失重看加速度方向：向上加速或向下减速为超重，反之为失重，完全失重时视重为零。连接体先整体求加速度，再隔离求内力。",
      "why": "超重失重由加速度方向决定，与速度方向无关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "超重：FN−mg=ma，FN=m(g+a)=50×(10+2)=600 N。",
      "misconception": "向上运动就是超重、向下运动就是失重",
      "kpId": "ps10"
    },
    {
      "id": "dd-ps11",
      "title": "曲线运动与运动的合成、分解·公式深挖",
      "formula": "v=√(vx²+vy²)",
      "definition": "曲线运动速度方向沿切线，合力指向轨迹凹侧。分运动与合运动等时、独立，位移速度加速度都按矢量合成。",
      "why": "分运动与合运动具有等时性。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "合速度√(3²+4²)=5 m/s。",
      "misconception": "合运动时间等于各分运动时间之和",
      "kpId": "ps11"
    },
    {
      "id": "dd-ps12",
      "title": "平抛运动·公式深挖",
      "formula": "x=v₀t；y=½gt²",
      "definition": "平抛可分解为水平匀速和竖直自由落体，两方向独立。落地时间只由高度决定，水平射程由初速度与时间共同决定。",
      "why": "平抛落地时间只由下落高度决定。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "t=√(2h/g)=√(2×5/10) s，x=v₀t=10 m。",
      "misconception": "初速度越大落地时间越长",
      "kpId": "ps12"
    },
    {
      "id": "dd-ps13",
      "title": "圆周运动与向心力·公式深挖",
      "formula": "a=v²/r=ω²r；F=mv²/r",
      "definition": "匀速圆周运动线速度大小不变方向改变，加速度指向圆心。向心力是合力提供的效果力，不是额外多出的力。",
      "why": "向心力由合外力提供。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "F=mv²/r=1×10²/5=20 N。",
      "misconception": "把向心力当成独立的新力再与重力弹力叠加",
      "kpId": "ps13"
    },
    {
      "id": "dd-ps14",
      "title": "万有引力定律·公式深挖",
      "formula": "F=Gm₁m₂/r²；GM=gR²",
      "definition": "任意两质点间引力与质量乘积成正比、与距离平方成反比。地面附近重力近似等于万有引力，由此可联系g与地球质量半径。",
      "why": "引力与距离平方成反比。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "F∝1/r²，距离2倍则引力变为1/2²=0.25。",
      "misconception": "距离加倍引力减半（应为四分之一）",
      "kpId": "ps14"
    },
    {
      "id": "dd-ps15",
      "title": "宇宙航行与第一宇宙速度·公式深挖",
      "formula": "v=√(GM/r)；v₁≈7.9 km/s",
      "definition": "卫星绕地球做圆周运动时万有引力提供向心力，轨道半径越大速度越小周期越大。第一宇宙速度约7.9 km/s，是近地圆轨道速度也是发射最小速度。",
      "why": "圆轨道半径越大线速度越小。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "v∝1/√r，v=7.9/√4=3.95 km/s。",
      "misconception": "轨道越高卫星速度越大",
      "kpId": "ps15"
    },
    {
      "id": "dd-ps16",
      "title": "功与功率·公式深挖",
      "formula": "W=Flcosθ；P=W/t=Fvcosθ",
      "definition": "功等于力、位移与夹角余弦乘积，正负看夹角。功率描述做功快慢，平均功率W/t，瞬时功率Fvcosθ，机车启动要分恒功率与恒加速度。",
      "why": "垂直方向的力不做功。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "W=Fl=10×5=50 J。",
      "misconception": "力与位移垂直也做功，或功率大做功一定多",
      "kpId": "ps16"
    },
    {
      "id": "dd-ps17",
      "title": "动能与动能定理·公式深挖",
      "formula": "Ek=½mv²；W合=ΔEk",
      "definition": "动能与质量成正比、与速度平方成正比。合外力做的功等于动能变化，适用于直线曲线、恒力变力，是求速度位移的常用桥梁。",
      "why": "动能与速度平方成正比。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "Ek=½mv²=½×2×3²=9 J。",
      "misconception": "动能与速度成正比，漏掉½",
      "kpId": "ps17"
    },
    {
      "id": "dd-ps18",
      "title": "重力势能与弹性势能·公式深挖",
      "formula": "Ep=mgh；WG=−ΔEp",
      "definition": "重力势能mgh与参考面有关，变化量与参考面无关，重力做功等于势能减少量。弹性势能与形变量平方成正比。",
      "why": "重力做功只与初末高度差有关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "ΔEp=mgh=1×10×10=100 J。",
      "misconception": "势能大小与参考面无关（应是变化量无关）",
      "kpId": "ps18"
    },
    {
      "id": "dd-ps19",
      "title": "机械能守恒定律·公式深挖",
      "formula": "Ek₁+Ep₁=Ek₂+Ep₂",
      "definition": "只有重力或系统内弹力做功时机械能守恒。先判断守恒条件，再选参考面列初末机械能相等；有摩擦时机械能减少转化为内能。",
      "why": "机械能守恒要求只有重力或弹力做功。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "mgh=½mv²，v=√(2gh)=√(20×5)=10 m/s。",
      "misconception": "只要有重力做功就机械能守恒，忽略摩擦",
      "kpId": "ps19"
    },
    {
      "id": "dd-ps20",
      "title": "电荷与库仑定律·公式深挖",
      "formula": "F=kq₁q₂/r²",
      "definition": "电荷守恒，元电荷e=1.60×10⁻¹⁹ C。真空点电荷间库仑力与电荷量乘积成正比、与距离平方成反比，方向沿连线同斥异吸。",
      "why": "电荷量是元电荷的整数倍。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "F∝1/r²，变为1/2²=0.25倍。",
      "misconception": "距离加倍库仑力减半，或电荷量可取任意值",
      "kpId": "ps20"
    },
    {
      "id": "dd-ps21",
      "title": "电场强度与电场线·公式深挖",
      "formula": "E=F/q；点电荷E=kQ/r²",
      "definition": "电场强度描述电场强弱方向，等于试探电荷受力与电荷量之比，与试探电荷无关。电场线疏密表强弱、切线表方向，不相交不是轨迹。",
      "why": "场强由电场本身决定。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "E=F/q=0.02/0.001=20 N/C，与试探电荷无关。",
      "misconception": "E与试探电荷量成正比，或电场线就是运动轨迹",
      "kpId": "ps21"
    },
    {
      "id": "dd-ps22",
      "title": "电势、电势能与电势差·公式深挖",
      "formula": "UAB=WAB/q；Ep=qφ",
      "definition": "电势描述电场能的性质，沿电场线方向电势降低。电场力做功等于电势能减少，电势差U=W/q，与路径无关。",
      "why": "电势能还与电荷正负有关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "UAB=WAB/q=20/0.1=200 V。",
      "misconception": "电势高处电势能一定大（负电荷相反）",
      "kpId": "ps22"
    },
    {
      "id": "dd-ps23",
      "title": "电容器与电容·公式深挖",
      "formula": "C=Q/U；C=εrS/(4πkd)",
      "definition": "电容描述容纳电荷本领，C=Q/U但与Q、U无关，由极板面积距离介质决定。平行板电容与面积成正比、与距离成反比。",
      "why": "电容由电容器本身结构决定。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "C=Q/U=0.02/10=0.002 F（数值经放大便于计算，真实电容通常为微法量级）。",
      "misconception": "电荷量越大电容越大",
      "kpId": "ps23"
    },
    {
      "id": "dd-ps24",
      "title": "电流、电阻与欧姆定律·公式深挖",
      "formula": "I=q/t；R=U/I=ρl/S",
      "definition": "电流I=q/t，方向规定为正电荷定向移动方向。电阻R=U/I但与U、I无关，金属电阻与长度成正比、横截面积成反比。",
      "why": "电阻由导体本身决定（温度一定）。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "R=U/I=12/2=6 Ω。",
      "misconception": "电压越大电阻越大",
      "kpId": "ps24"
    },
    {
      "id": "dd-ps25",
      "title": "串并联电路、电功与焦耳定律·公式深挖",
      "formula": "W=UIt；Q=I²Rt；P=UI",
      "definition": "串联电流相等电压按电阻分配，并联电压相等电流按电阻反比分配。电功W=UIt，焦耳热Q=I²Rt，纯电阻电路两者相等。",
      "why": "焦耳热必须用I²Rt计算。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "P=UI=220×5=1100 W。",
      "misconception": "非纯电阻电路也用U²/R算发热",
      "kpId": "ps25"
    },
    {
      "id": "dd-ps26",
      "title": "闭合电路欧姆定律·公式深挖",
      "formula": "I=E/(R+r)；U=E−Ir",
      "definition": "电动势等于内电压与外电压之和，电流I=E/(R+r)。外电阻增大路端电压增大，输出功率在R=r时最大。",
      "why": "有内阻时路端电压小于电动势。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "I=E/(R+r)=6/(5+1)=1 A。",
      "misconception": "路端电压恒等于电动势",
      "kpId": "ps26"
    },
    {
      "id": "dd-ps27",
      "title": "磁场、磁感应强度与安培力·公式深挖",
      "formula": "F=BILsinθ",
      "definition": "磁感应强度B描述磁场强弱方向，通电导线在磁场中受安培力F=BILsinθ，方向用左手定则。安培力总垂直于电流与磁场。",
      "why": "平行时安培力为零。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "F=BIL=0.5×2×0.5=0.5 N。",
      "misconception": "导线与磁场平行也受安培力",
      "kpId": "ps27"
    },
    {
      "id": "dd-ps28",
      "title": "洛伦兹力与带电粒子在磁场中运动·公式深挖",
      "formula": "f=qvB；r=mv/(qB)；T=2πm/(qB)",
      "definition": "洛伦兹力f=qvBsinθ，始终垂直速度只改变方向不做功。粒子垂直进入匀强磁场做匀速圆周运动，半径mv/(qB)。",
      "why": "洛伦兹力不做功，周期与速度无关。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "r=mv/(qB)∝v，变为2倍；周期不变。",
      "misconception": "洛伦兹力做功使速度大小改变，或周期与速度有关",
      "kpId": "ps28"
    },
    {
      "id": "dd-ps29",
      "title": "磁通量与电磁感应现象·公式深挖",
      "formula": "Φ=BS cosθ（θ为B与法线夹角）",
      "definition": "磁通量Φ与BS及夹角余弦有关，描述穿过面积磁感线多少。闭合回路磁通量变化才产生感应电流，磁通量大不等于变化大。",
      "why": "感应电流看磁通量是否变化。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "Φ=BS=0.5×0.2=0.1 Wb。",
      "misconception": "磁通量大就一定有感应电流",
      "kpId": "ps29"
    },
    {
      "id": "dd-ps30",
      "title": "动量与冲量·公式深挖",
      "formula": "p=mv；I=Ft",
      "definition": "动量p=mv是矢量方向与速度相同，冲量I=Ft是力的时间积累。两者单位等价，冲量改变动量。",
      "why": "动量方向与速度方向相同。公式中每个量都要对应到题目条件与单位，条件不满足时不能直接套用。",
      "example": "p=mv=2×3=6 kg·m/s。",
      "misconception": "动量是标量，或冲量方向与力方向无关",
      "kpId": "ps30"
    }
  ]
};
