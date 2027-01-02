// 理科组合模板模块：为题目生成引擎补充大参数空间模板，解决跨知识点题干重复。
// 设计原则：
// 1) 每题数值/情境参数由 rng 在宽范围内组合（人名×地点×物品×数值×题型轮换），
//    单模板题干组合空间达数万至数百万，随机抽样重复率接近 0。
// 2) 答案全部由程序算出可验算，干扰项取常见错误（漏乘、逆运算、单位错位等）。
// 3) 按 ctx.stage 分流学段：含“小学”只用小学内容，含“初中”不用高中公式，
//    “高中”才启用向量/三角恒等/摩尔等；ctx 缺省按初中处理（安全档）。
// 4) level 0基础/1中档/2提高 控制数值范围与步骤数。素材全部自编。
import { ri, pick, shuffle, numQ, txtQ, board4, fmt, frac, NAMES, PLACES, GOODS } from './qe-helpers.js';

// ---------- 内部小工具 ----------
function SK(ctx) { // 学段档：0小学 1初中 2高中（混合学段取最低档，保证不超纲）
  const s = (ctx && ctx.stage) || '';
  if (s.indexOf('小学') >= 0) return 0;
  if (s.indexOf('初中') >= 0) return 1;
  if (s.indexOf('高中') >= 0) return 2;
  return 0; // 缺省取最保守档（小学），宁可偏易不可超纲
}
function LV(lv) { return (lv === 0 || lv === 2) ? lv : 1; }
function sg(n) { return n >= 0 ? '+' + n : '' + n; } // 带符号数
function nz(rng, lo, hi) { let v = 0; while (v === 0) v = ri(rng, lo, hi); return v; } // 非零整数
function dec1(rng, lo, hi) { return ri(rng, lo * 10, hi * 10) / 10; } // 一位小数
function scene(rng) { return pick(rng, NAMES) + '在' + pick(rng, PLACES); }
void scene;

// ================= 数学（18 个模板） =================
const MATH_GENS2 = [
  // 1 四则混合运算（购物情境 / 带括号表达式）
  (rng, lv, ctx) => {
    const L = LV(lv), name = pick(rng, NAMES), place = pick(rng, PLACES), good = pick(rng, GOODS);
    void ctx;
    if (rng() < 0.5) {
      const fixed = ri(rng, 80, 420), cnt = ri(rng, 2, 12 + L * 4), price = ri(rng, 2, 12);
      const total0 = fixed + cnt * price, off = ri(rng, 5, Math.max(6, Math.floor(total0 * 0.2)));
      const ans = total0 - off;
      return numQ(rng, name + '在' + place + '买学习用品：书包 ' + fixed + ' 元，又买了 ' + cnt + ' 件' + good + '，每件 ' + price + ' 元，结账时优惠 ' + off + ' 元，实际要付（　）元。',
        ans, [fixed + cnt + price - off, total0 + off, fixed + cnt * price, ans + price, ans - cnt],
        '先算' + good + '总价 ' + cnt + '×' + price + '=' + (cnt * price) + ' 元，加上书包 ' + fixed + ' 元再减优惠 ' + off + ' 元，得 ' + ans + ' 元。先乘除后加减。',
        board4('①' + good + '总价：' + cnt + '×' + price + '=' + (cnt * price), '②合计：' + fixed + '+' + (cnt * price) + '=' + total0, '③减优惠：' + total0 + '-' + off + '=' + ans, '④实际付 ' + ans + ' 元'));
    }
    const a = ri(rng, 12, 260 + L * 240), b = ri(rng, 6, 190), c = ri(rng, 3, 26 + L * 14);
    const e = ri(rng, 2, 18), f = ri(rng, 3, 60), d = e * f;
    const ans = (a + b) * c - f;
    return numQ(rng, name + '在' + place + '做计算练习：(' + a + ' + ' + b + ') × ' + c + ' − ' + d + ' ÷ ' + e + ' = （　）',
      ans, [a + b * c - f, (a + b) * c - d, ans + c, ans - e, (a + b) * (c - f)],
      '先算括号 ' + a + '+' + b + '=' + (a + b) + '，再乘 ' + c + ' 得 ' + ((a + b) * c) + '；' + d + '÷' + e + '=' + f + '；最后相减得 ' + ans + '。',
      board4('①括号：' + a + '+' + b + '=' + (a + b), '②乘法：' + (a + b) + '×' + c + '=' + ((a + b) * c), '③除法：' + d + '÷' + e + '=' + f, '④相减：' + ((a + b) * c) + '-' + f + '=' + ans));
  },
  // 2 分数小数互化 / 百分数
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    const dens = sk === 0 ? [2, 4, 5, 8, 10, 20, 25, 40, 50, 125] : [4, 5, 8, 10, 16, 20, 25, 32, 40, 50, 64, 80, 125, 160, 200, 250, 320, 400, 500];
    const d = pick(rng, dens), n = ri(rng, 1, d * ri(rng, 2, 15));
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const ans = n / d;
      return numQ(rng, name + '在' + place + '量得一根彩带长 ' + n + '/' + d + ' 米，化成小数是（　）米。',
        ans, [(n + 1) / d, n / (d + 1), d / n, ans + 0.5, Math.abs(ans - 1)],
        '分数化小数用分子除以分母：' + n + '÷' + d + '=' + fmt(ans) + '。',
        board4('①分数化小数：分子÷分母', '②' + n + '÷' + d, '③得 ' + fmt(ans), '④检查小数点位置'));
    }
    if (mode === 1) {
      const ans = frac(n, d);
      return txtQ(name + '在' + place + '记录第 ' + ri(rng, 1, 999) + ' 组数据：小数 ' + fmt(n / d) + ' 化成最简分数是（　）', ans,
        [frac(n + 1, d), frac(n, d + 1), frac(d, n), frac(n * 2, d), frac(n, d * 2), frac(Math.max(1, n - 1), d)],
        '先把小数写成分母为 10、100…的分数再约分，' + fmt(n / d) + '=' + ans + '。约分要约到分子分母互质。',
        board4('①小数写成分数', '②分子分母同除公因数', '③约到最简：' + ans, '④化回小数验算'));
    }
    const nn = ri(rng, 1, d - 1), ans = nn / d * 100, trials = d * ri(rng, 2, 40);
    return numQ(rng, name + '在' + place + '做实验，共做 ' + trials + ' 次，成功率是 ' + nn + '/' + d + '，化成百分数是（　）%。',
      ans, [nn / d * 10, 100 - ans, ans + 5, d / nn * 100, ans / 2],
      '分数化百分数：先化小数 ' + fmt(nn / d) + '，再乘 100%，得 ' + fmt(ans) + '%。',
      board4('①' + nn + '/' + d + '=' + fmt(nn / d), '②乘 100%', '③得 ' + fmt(ans) + '%', '④别漏百分号'));
  },
  // 3 比与比例（化简比 / 比例方程 / 比例尺 / 按比分配）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES), good = pick(rng, GOODS); void lv;
    const mode = ri(rng, 0, 3);
    if (mode === 0) {
      const x = ri(rng, 2, 60), y = ri(rng, 2, 60), g = ri(rng, 2, 48);
      const a = x * g, b = y * g;
      let p = x, q = y, u = p, v = q;
      while (v) { const w = u % v; u = v; v = w; }
      p /= u; q /= u;
      return txtQ(name + '在' + place + '统计' + good + '：甲箱 ' + a + ' 件，乙箱 ' + b + ' 件，甲、乙数量的最简整数比是（　）',
        p + ':' + q, [q + ':' + p, p + ':' + (q + 1), (p + 1) + ':' + q, (p * 2) + ':' + q, (p + 2) + ':' + (q + 1), p + ':' + (q * 2)],
        '比的前项后项同除以最大公因数 ' + (a / p) + '，' + a + ':' + b + '=' + p + ':' + q + '。注意顺序是甲比乙。',
        board4('①写出比 ' + a + ':' + b, '②找最大公因数 ' + (a / p), '③同除得 ' + p + ':' + q, '④顺序不能颠倒'));
    }
    if (mode === 1 && sk > 0) {
      const p = ri(rng, 2, 15), q = ri(rng, 2, 15), r = ri(rng, 2, 15), t = ri(rng, 2, 15);
      const x = p * q, a = p * r, b = q * t, c = r * t;
      return numQ(rng, name + '在' + place + '解比例 x : ' + a + ' = ' + b + ' : ' + c + '，x = （　）',
        x, [a * b, x + a, Math.abs(x - b), a + b, x * 2],
        '比例内项积等于外项积：x×' + c + '=' + a + '×' + b + '，解得 x=' + x + '。',
        board4('①内项积=外项积', '②列方程求 x', '③x=' + x, '④代回比例验算'));
    }
    if (mode === 2) {
      const mapCm = dec1(rng, 2, 38), scale = pick(rng, [500, 1000, 2000, 5000, 10000, 20000, 25000, 50000, 100000, 200000, 500000, 1000000]);
      const ansKm = mapCm * scale / 100000;
      return numQ(rng, name + '在' + place + '看地图，比例尺是 1:' + scale + '，图上量得两地相距 ' + fmt(mapCm) + ' 厘米，实际距离是（　）千米。',
        ansKm, [mapCm * scale / 1000, mapCm * scale / 10000, ansKm * 10, ansKm / 10, mapCm + scale / 1000],
        '实际距离=图上距离×比例尺分母=' + fmt(mapCm) + '×' + scale + ' 厘米=' + fmt(mapCm * scale) + ' 厘米=' + fmt(ansKm) + ' 千米。厘米化千米除以 100000。',
        board4('①实际=图上×' + scale, '②得 ' + fmt(mapCm * scale) + ' 厘米', '③化千米 ÷100000', '④实际 ' + fmt(ansKm) + ' 千米'));
    }
    const p = ri(rng, 1, 12), q = ri(rng, 1, 12), r = ri(rng, 1, 12), unit = ri(rng, 3, 90);
    const total = (p + q + r) * unit, ask = ri(rng, 0, 2), parts = [p, q, r], who = ['甲', '乙', '丙'][ask];
    return numQ(rng, name + '在' + place + '把 ' + total + ' 件' + good + '按 ' + p + ':' + q + ':' + r + ' 分给甲、乙、丙三组，' + who + '组分到（　）件。',
      parts[ask] * unit, [total / 3, parts[(ask + 1) % 3] * unit, parts[ask] * (unit + 1), total - parts[ask] * unit, unit],
      '总份数 ' + p + '+' + q + '+' + r + '=' + (p + q + r) + ' 份，每份 ' + total + '÷' + (p + q + r) + '=' + unit + ' 件，' + who + '组 ' + parts[ask] + ' 份得 ' + (parts[ask] * unit) + ' 件。',
      board4('①总份数 ' + (p + q + r), '②每份 ' + unit + ' 件', '③' + who + '组 ' + parts[ask] + '×' + unit, '④得 ' + (parts[ask] * unit) + ' 件'));
  },
  // 4 方程组（小学：和差问题；初高中：二元一次方程组）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES), good = pick(rng, GOODS); void lv;
    if (sk === 0) {
      const small = ri(rng, 14, 460), diff = ri(rng, 4, 320), big = small + diff;
      const askBig = rng() < 0.5;
      return numQ(rng, name + '在' + place + '数' + good + '：甲、乙两箱共 ' + (big + small) + ' 件，甲箱比乙箱多 ' + diff + ' 件，' + (askBig ? '甲' : '乙') + '箱有（　）件。',
        askBig ? big : small, [askBig ? small : big, (big + small) / 2, (askBig ? big : small) + diff, Math.abs((askBig ? big : small) - diff)],
        '和差问题：大数=(和+差)÷2=(' + (big + small) + '+' + diff + ')÷2=' + big + '，小数=' + small + '。',
        board4('①大数=(和+差)÷2', '②甲箱 ' + big + ' 件', '③乙箱 ' + small + ' 件', '④和与差都验算'));
    }
    const x = ri(rng, -28, 52), y = ri(rng, -32, 64);
    const a = nz(rng, -9, 12), b = nz(rng, -9, 12), c = nz(rng, -9, 12);
    let d = nz(rng, -9, 12);
    if (a * d - b * c === 0) d += 1;
    const e1 = a * x + b * y, e2 = c * x + d * y, mode = ri(rng, 0, 2);
    const ans = mode === 0 ? x : mode === 1 ? y : x + y;
    const askTxt = mode === 0 ? 'x' : mode === 1 ? 'y' : 'x+y';
    return numQ(rng, name + '在' + place + '解方程组 { ' + a + 'x' + sg(b) + 'y=' + e1 + '；' + c + 'x' + sg(d) + 'y=' + e2 + ' }，则 ' + askTxt + ' = （　）',
      ans, [mode === 2 ? x - y : (mode === 0 ? y : x), ans + 2, ans - 2, -ans, x * y],
      '用加减消元或代入消元解得 x=' + x + '，y=' + y + '，所以 ' + askTxt + '=' + ans + '。代回两式都成立。',
      board4('①消元：两式变形相加减', '②解得 x=' + x + '，y=' + y, '③' + askTxt + '=' + ans, '④代回验算'));
  },
  // 5 函数图像性质（小学正比例 / 初中一次函数 / 高中二次与指数）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 0) {
      const k = pick(rng, [2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 0.5, 1.5, 2.5]), x = ri(rng, 3, 96);
      return numQ(rng, name + '在' + place + '买' + pick(rng, GOODS) + '，每件 ' + k + ' 元，买 ' + x + ' 件的总价与件数成正比例，总价是（　）元。',
        k * x, [k + x, k * x + k, x / k, k * (x - 1)],
        '总价=单价×件数=' + k + '×' + x + '=' + fmt(k * x) + ' 元，单价不变时总价与件数成正比例。',
        board4('①正比例：总价=单价×件数', '②' + k + '×' + x, '③得 ' + fmt(k * x) + ' 元', '④比值等于单价'));
    }
    if (sk === 1) {
      const a = nz(rng, -60, 60), b = ri(rng, -240, 240), mode = ri(rng, 0, 2);
      if (mode === 0) return txtQ('一次函数 y=' + a + 'x' + sg(b) + ' 的图像中，y 随 x 增大而（　）（' + name + '在' + place + '画图验证）',
        a > 0 ? '增大' : '减小', ['增大', '减小', '先增后减', '不变'].filter((s) => s !== (a > 0 ? '增大' : '减小')),
        '一次函数增减性看斜率 k=' + a + (a > 0 ? '>0，y 随 x 增大而增大。' : '<0，y 随 x 增大而减小。'),
        board4('①看斜率 k=' + a, '②k' + (a > 0 ? '>0 递增' : '<0 递减'), '③与 b 无关', '④结论：' + (a > 0 ? '增大' : '减小')));
      if (mode === 1) return txtQ('直线 y=' + a + 'x' + sg(b) + ' 与 y 轴的交点坐标是（　）',
        '(0,' + b + ')', ['(' + b + ',0)', '(0,' + a + ')', '(' + a + ',0)', '(0,' + (-b) + ')', '(0,' + (b + 1) + ')', '(' + (-b) + ',0)'],
        '令 x=0 得 y=' + b + '，交点是 (0,' + b + ')。b 是纵截距。',
        board4('①与 y 轴交点 x=0', '②y=' + b, '③交点 (0,' + b + ')', '④b 为纵截距'));
      const x0 = ri(rng, -18, 24);
      return numQ(rng, '点 (' + x0 + ', m) 在直线 y=' + a + 'x' + sg(b) + ' 上，m = （　）',
        a * x0 + b, [a * x0 - b, a + x0 + b, a * (x0 + b), -(a * x0 + b)],
        '点在直线上坐标满足方程：m=' + a + '×(' + x0 + ')' + sg(b) + '=' + (a * x0 + b) + '。',
        board4('①代入 x=' + x0, '②m=' + a + '×(' + x0 + ')' + sg(b), '③m=' + (a * x0 + b), '④负数加括号'));
    }
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const a = nz(rng, -6, 6), h = nz(rng, -15, 18), k = nz(rng, -30, 40);
      return txtQ(name + '在' + place + '画抛物线 y=' + a + '(x' + sg(-h) + ')²' + sg(k) + '，它的顶点坐标是（　）',
        '(' + h + ',' + k + ')', ['(' + (-h) + ',' + k + ')', '(' + h + ',' + (-k) + ')', '(' + k + ',' + h + ')', '(0,' + k + ')', '(' + (h + 1) + ',' + k + ')', '(' + h + ',' + (k + 1) + ')'],
        '顶点式 y=a(x-h)²+k 的顶点是 (h,k)，这里 h=' + h + '，k=' + k + '，注意括号内符号。',
        board4('①对照顶点式', '②h=' + h + '，k=' + k, '③顶点 (' + h + ',' + k + ')', '④a 的正负定开口'));
    }
    if (mode === 1) {
      const base = pick(rng, [0.2, 0.25, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5, 3, 4, 5]), a = ri(rng, 2, 160), x = ri(rng, 2, 6);
      return numQ(rng, '函数 y=' + a + '·' + base + '^x，当 x=' + x + ' 时 y = （　）',
        a * Math.pow(base, x), [a * base * x, a + Math.pow(base, x), a * Math.pow(base, x - 1), Math.pow(a * base, x)],
        '代入得 y=' + a + '×' + base + '^' + x + '=' + fmt(a * Math.pow(base, x)) + '。指数函数先算幂再乘系数。',
        board4('①代入 x=' + x, '②' + base + '^' + x + '=' + fmt(Math.pow(base, x)), '③乘 ' + a, '④y=' + fmt(a * Math.pow(base, x))));
    }
    const a = ri(rng, -60, 60), b = a + ri(rng, 2, 80);
    return txtQ('函数 y=√(x' + sg(-a) + ') + 1/√(' + b + '−x) 的定义域是（　）',
      a + '≤x<' + b, [a + '<x≤' + b, 'x≥' + a, 'x<' + b, a + '≤x≤' + b],
      '根号内非负且分母不为零：x' + sg(-a) + '≥0 且 ' + b + '−x>0，得 ' + a + '≤x<' + b + '。',
      board4('①x' + sg(-a) + '≥0 → x≥' + a, '②' + b + '−x>0 → x<' + b, '③取交集', '④' + a + '≤x<' + b));
  },
  // 6 不等式（小学比大小 / 初中一元一次 / 高中绝对值与二次）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 0) {
      const a = ri(rng, 2, 90), b = ri(rng, 3, 40), c = ri(rng, 2, 90), d = ri(rng, 3, 40);
      const cmp = a * d === c * b ? '=' : a * d > c * b ? '>' : '<';
      return txtQ(name + '在' + place + '比较分数大小：' + a + '/' + b + ' ○ ' + c + '/' + d + '，○ 里应填（　）',
        cmp, ['>', '<', '=', '无法比较'].filter((s) => s !== cmp),
        '通分比较：' + a + '/' + b + '=' + (a * d) + '/' + (b * d) + '，' + c + '/' + d + '=' + (c * b) + '/' + (b * d) + '，分子 ' + (a * d) + cmp + (c * b) + '，所以填 ' + cmp + '。',
        board4('①通分母 ' + (b * d), '②分子 ' + (a * d) + ' 与 ' + (c * b), '③比较分子', '④填 ' + cmp));
    }
    if (sk === 1) {
      const t = ri(rng, -25, 45), a = nz(rng, -12, 12), b = ri(rng, -60, 60);
      const c = a * t + b, gt = rng() < 0.5, flip = a < 0;
      const ans = 'x' + ((gt !== flip) ? '>' : '<') + t;
      return txtQ('解不等式 ' + a + 'x' + sg(b) + (gt ? '>' : '<') + c + '，解集是（　）（' + name + '在' + place + '练习）',
        ans, ['x>' + t, 'x<' + t, 'x≥' + t, 'x≤' + t, 'x>' + (-t)].filter((s) => s !== ans).slice(0, 4),
        '移项得 ' + a + 'x' + (gt ? '>' : '<') + (c - b) + '，两边除以 ' + a + (flip ? '（负数，不等号方向改变）' : '') + '，得 ' + ans + '。',
        board4('①移项：' + a + 'x' + (gt ? '>' : '<') + (c - b), '②除以 ' + a + (flip ? ' 变号' : ''), '③' + ans, '④取特殊值验算'));
    }
    if (rng() < 0.5) {
      const a = ri(rng, -60, 70), b = ri(rng, 2, 60);
      return txtQ(name + '在' + place + '解不等式 |x' + sg(-a) + '|<' + b + ' 的解集是（　）',
        (a - b) + '<x<' + (a + b), [(a - b) + '≤x≤' + (a + b), 'x<' + (a - b) + ' 或 x>' + (a + b), (-a - b) + '<x<' + (-a + b), (a - b) + '<x<' + (a - b + 1)],
        '|x' + sg(-a) + '| 表示 x 到 ' + a + ' 的距离小于 ' + b + '，所以 ' + (a - b) + '<x<' + (a + b) + '。',
        board4('①几何意义：距离<' + b, '②左端 ' + a + '-' + b + '=' + (a - b), '③右端 ' + a + '+' + b + '=' + (a + b), '④开区间'));
    }
    const r1 = ri(rng, -50, 30), r2 = r1 + ri(rng, 2, 60);
    return txtQ(name + '在' + place + '解不等式 (x' + sg(-r1) + ')(x' + sg(-r2) + ')<0 的解集是（　）',
      r1 + '<x<' + r2, ['x<' + r1 + ' 或 x>' + r2, r1 + '≤x≤' + r2, (-r2) + '<x<' + (-r1), '无解'],
      '两根为 ' + r1 + ' 和 ' + r2 + '，抛物线开口向上，小于 0 取两根之间：' + r1 + '<x<' + r2 + '。口诀：小于取中间。',
      board4('①求根 ' + r1 + '、' + r2, '②开口向上', '③小于0取中间', '④' + r1 + '<x<' + r2));
  },
  // 7 几何角度（三角形 / 平行线 / 余补角 / 多边形）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 4); void lv; void ctx;
    if (mode === 0) {
      const a = ri(rng, 14, 118), b = ri(rng, 12, 168 - a);
      return numQ(rng, name + '在' + place + '量三角形：两个内角分别是 ' + a + '° 和 ' + b + '°，第三个内角是（　）°。',
        180 - a - b, [180 - a, a + b, 90 - Math.abs(a - b), 360 - a - b],
        '三角形内角和 180°，第三角=180−' + a + '−' + b + '=' + (180 - a - b) + '°。',
        board4('①内角和 180°', '②180−' + a + '−' + b, '③得 ' + (180 - a - b) + '°', '④三角之和验算'), '°');
    }
    if (mode === 1) {
      const a = ri(rng, 33, 327) / 2;
      const kind = pick(rng, ['同位角', '内错角', '同旁内角']);
      const ans = kind === '同旁内角' ? 180 - a : a;
      return numQ(rng, '两条平行线被第三条直线所截，一个角是 ' + fmt(a) + '°，它的' + kind + '是（　）°。（' + name + '在' + place + '画图）',
        ans, [180 - a, a, 90, Math.abs(90 - a)],
        '平行线性质：同位角、内错角相等，同旁内角互补。本题是' + kind + '，得 ' + fmt(ans) + '°。',
        board4('①判断角的关系：' + kind, '②' + (kind === '同旁内角' ? '互补：180−' + fmt(a) : '相等'), '③得 ' + fmt(ans) + '°', '④平行是前提'), '°');
    }
    if (mode === 2) {
      const a = ri(rng, 85, 815) / 10, askComp = a < 90 && rng() < 0.5;
      return numQ(rng, '一个角是 ' + fmt(a) + '°，它的' + (askComp ? '余角' : '补角') + '是（　）°。（' + name + '在' + place + '用量角器验证）',
        askComp ? 90 - a : 180 - a, [90 - a, 180 - a, 90 + a, 180 + a],
        askComp ? '互余两角和为 90°，余角=90−' + a + '=' + (90 - a) + '°。' : '互补两角和为 180°，补角=180−' + a + '=' + (180 - a) + '°。',
        board4('①' + (askComp ? '互余和 90°' : '互补和 180°'), '②相减', '③得 ' + (askComp ? 90 - a : 180 - a) + '°', '④余角补角别混'), '°');
    }
    if (mode === 3) {
      const a = ri(rng, 20, 140), b = ri(rng, 15, 165 - a);
      return numQ(rng, '三角形两个内角是 ' + a + '° 和 ' + b + '°，与第三个内角相邻的外角是（　）°。（' + name + '在' + place + '作图）',
        a + b, [180 - a - b, 180 - a, Math.abs(a - b), 360 - a - b],
        '外角等于与它不相邻的两个内角之和：' + a + '+' + b + '=' + (a + b) + '°。',
        board4('①外角定理', '②' + a + '+' + b, '③外角 ' + (a + b) + '°', '④也可用 180−第三角验算'), '°');
    }
    const n = ri(rng, 5, 30), extra = ri(rng, 2, Math.max(3, 2 * (n - 2) - 2));
    return numQ(rng, name + '在' + place + '拼图：一个 ' + n + ' 边形的内角和比 ' + extra + ' 个直角多（　）°。',
      (n - 2) * 180 - extra * 90, [(n - 2) * 180, n * 180 - extra * 90, (n - 2) * 180 - extra, 360 - extra * 90],
      n + ' 边形内角和=(' + n + '−2)×180°=' + ((n - 2) * 180) + '°，减去 ' + extra + ' 个直角 ' + (extra * 90) + '°，多 ' + ((n - 2) * 180 - extra * 90) + '°。',
      board4('①内角和 (n−2)×180°', '②得 ' + ((n - 2) * 180) + '°', '③减 ' + extra + '×90°', '④多 ' + ((n - 2) * 180 - extra * 90) + '°'), '°');
  },
  // 8 统计：中位数 / 众数 / 平均数 / 极差
  (rng, lv, ctx) => {
    const L = LV(lv), name = pick(rng, NAMES), place = pick(rng, PLACES);
    const skS = SK(ctx);
    const ctxKind = skS === 0 ? pick(rng, [0, 2, 3]) : ri(rng, 0, 3);
    const n = pick(rng, [7, 9, 11]);
    const modeVal = ctxKind === 1 ? ri(rng, 8, 36) : ri(rng, 12, 98);
    const used = new Set([modeVal]), vals = [modeVal, modeVal, modeVal];
    while (vals.length < n) { const v = ctxKind === 1 ? ri(rng, -5, 40) : ri(rng, 5, 60 + L * 60); if (!used.has(v)) { used.add(v); vals.push(v); } }
    const data = shuffle(rng, vals), sorted = vals.slice().sort((x, y) => x - y);
    const median = sorted[(n - 1) / 2], sum = vals.reduce((s, v) => s + v, 0), mean = sum / n;
    const range = sorted[n - 1] - sorted[0];
    const ask = skS === 0 ? '平均数' : pick(rng, ['中位数', '众数', '平均数', '极差']);
    const ans = ask === '中位数' ? median : ask === '众数' ? modeVal : ask === '平均数' ? Math.round(mean * 100) / 100 : range;
    const ctxTxt = ['一周每天卖出' + pick(rng, GOODS) + '的数量（件）', '连续几天测得的气温（℃）', '小组成员的跳绳次数', '每天阅读的页数'][ctxKind];
    return numQ(rng, name + '在' + place + '记录' + ctxTxt + '：' + data.join('、') + '。这组数据的' + ask + (ask === '平均数' ? '约是（　）（保留两位小数）' : '是（　）'),
      ans, [median, modeVal, mean, range, sorted[0], sorted[n - 1]].filter((v) => Math.abs(v - ans) > 1e-9),
      '排序后：' + sorted.join('、') + '。中位数 ' + median + '，众数 ' + modeVal + '（出现3次），平均数 ' + fmt(mean) + '，极差 ' + range + '。本题问' + ask + '，是 ' + fmt(ans) + '。',
      board4('①先排序：' + sorted.join('、'), '②中位数看中间，众数看次数', '③平均数=总和÷个数，极差=最大−最小', '④' + ask + '=' + fmt(ans)));
  },
  // 9 概率进阶（摸球 / 编号卡片 / 两次摸球）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 0) {
      const red = ri(rng, 2, 12), blue = ri(rng, 2, 12), green = ri(rng, 1, 10);
      const counts = [['红', red], ['蓝', blue], ['绿', green]].sort((x, y) => y[1] - x[1]);
      if (counts[0][1] === counts[1][1]) return MATH_GENS2[8](rng, lv, ctx);
      return txtQ(name + '在' + place + '玩摸球：袋中有红球 ' + red + ' 个、蓝球 ' + blue + ' 个、绿球 ' + green + ' 个（除颜色外相同），随机摸一个，摸到哪种颜色球的可能性最大？（　）',
        counts[0][0] + '球', [counts[1][0] + '球', counts[2][0] + '球', '三种一样大'],
        '哪种球数量最多，摸到的可能性就最大：' + counts[0][0] + '球 ' + counts[0][1] + ' 个最多。',
        board4('①数每种球个数', '②比大小', '③' + counts[0][0] + '球最多', '④可能性最大'));
    }
    if (rng() < 0.35) {
      const red = ri(rng, 2, 20), blue = ri(rng, 2, 20), green = ri(rng, 1, 15);
      const total = red + blue + green, pc = pick(rng, [['红', red], ['蓝', blue], ['绿', green]]);
      return txtQ(name + '在' + place + '玩摸球：袋中有红球 ' + red + ' 个、蓝球 ' + blue + ' 个、绿球 ' + green + ' 个（除颜色外相同），随机摸一个是' + pc[0] + '球的概率是（　）',
        frac(pc[1], total), [frac(red, total), frac(blue, total), frac(green, total), frac(1, total), frac(pc[1], total + 1), frac(2, total), frac(pc[1] + 1, total)].filter((s) => s !== frac(pc[1], total)),
        '概率=' + pc[0] + '球数÷总数=' + pc[1] + '÷' + total + '=' + frac(pc[1], total) + '。',
        board4('①总数 ' + total, '②' + pc[0] + '球 ' + pc[1] + ' 个', '③概率 ' + frac(pc[1], total), '④在 0 到 1 之间'));
    }
    if (rng() < 0.5) {
      const N = ri(rng, 12, 60), k = ri(rng, 2, 9), cnt = Math.floor(N / k);
      return txtQ(name + '在' + place + '抽卡：卡片编号 1 到 ' + N + '，随机抽一张，编号是 ' + k + ' 的倍数的概率是（　）',
        frac(cnt, N), [frac(k, N), frac(cnt + 1, N), frac(N - cnt, N), frac(1, k), frac(cnt, N - 1)].filter((s) => s !== frac(cnt, N)),
        '1 到 ' + N + ' 中 ' + k + ' 的倍数有 ' + cnt + ' 个，概率=' + cnt + '/' + N + '=' + frac(cnt, N) + '。',
        board4('①倍数个数 ⌊' + N + '÷' + k + '⌋=' + cnt, '②总数 ' + N, '③概率 ' + frac(cnt, N), '④约分到最简'));
    }
    const r = ri(rng, 3, 20), b = ri(rng, 3, 20), total = r + b, mode = ri(rng, 0, 2);
    let num; const den = total * (total - 1); let desc;
    if (mode === 0) { num = r * (r - 1); desc = '两次都是红球'; }
    else if (mode === 1) { num = 2 * r * b; desc = '一红一蓝'; }
    else { num = den - b * (b - 1); desc = '至少一次摸到红球'; }
    return txtQ(name + '在' + place + '摸球：袋中红球 ' + r + ' 个、蓝球 ' + b + ' 个，不放回地摸两次，' + desc + '的概率是（　）',
      frac(num, den), [frac(r * r, total * total), frac(r, total), frac(num, total * total), frac(b * (b - 1), den), frac(r * b, den)].filter((s) => s !== frac(num, den)),
      '不放回：总数先 ' + total + ' 后 ' + (total - 1) + '。' + desc + '的有利情况 ' + num + ' 种，概率=' + num + '/' + den + '=' + frac(num, den) + '。',
      board4('①不放回，分母 ' + total + '×' + (total - 1), '②有利情况 ' + num, '③概率 ' + frac(num, den), '④与放回区分'));
  },
  // 10 数列（等差 / 等比 / 递推）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 0) {
      let a1 = ri(rng, 30, 120), d = nz(rng, -6, 18), n = ri(rng, 6, 30);
      if (a1 + (n - 1) * d <= 0) { a1 = 120; d = Math.abs(d); }
      const an = a1 + (n - 1) * d;
      return numQ(rng, name + '在' + place + '排' + pick(rng, GOODS) + '：第1排 ' + a1 + ' 件，之后每排比前一排' + (d > 0 ? '多 ' + d : '少 ' + (-d)) + ' 件，第 ' + n + ' 排有（　）件。',
        an, [a1 + n * d, an + d, a1 * n, an - d],
        '每排差 ' + d + '，第 ' + n + ' 排=' + a1 + '+(' + n + '−1)×' + d + '=' + an + ' 件。注意加的是 (n−1) 个差。',
        board4('①首项 ' + a1 + '，差 ' + d, '②加 (n−1) 个差', '③第 ' + n + ' 排 ' + an + ' 件', '④别多加一个差'));
    }
    if (sk === 2 && rng() < 0.5) {
      const a1 = ri(rng, -40, 120), d = nz(rng, -16, 24), n = ri(rng, 6, 45);
      const an = a1 + (n - 1) * d, askSum = rng() < 0.5;
      const ans = askSum ? n * (a1 + an) / 2 : an;
      return numQ(rng, '等差数列首项 ' + a1 + '、公差 ' + d + '，它的' + (askSum ? '前 ' + n + ' 项和' : '第 ' + n + ' 项') + '是（　）（' + name + '在' + place + '演算）',
        ans, [a1 + n * d, n * (a1 + an), an, n * a1 + d, ans + d].filter((v) => v !== ans),
        '第 ' + n + ' 项=' + a1 + '+(' + n + '−1)×' + d + '=' + an + (askSum ? '；前 ' + n + ' 项和=' + n + '×(' + a1 + '+' + an + ')÷2=' + ans + '。' : '。'),
        board4('①an=a1+(n−1)d=' + an, askSum ? '②Sn=n(a1+an)/2' : '②直接得第 ' + n + ' 项', '③结果 ' + ans, '④注意 (n−1)'));
    }
    if (sk === 1) { // 初中只做找规律，不用等比数列公式（高中内容）
      const a1 = ri(rng, 1, 90), n = ri(rng, 5, 9), mode = ri(rng, 0, 2);
      let seq, ans, rule;
      if (mode === 0) { const q = pick(rng, [2, 3, 4]); seq = Array.from({ length: 4 }, (_, i) => a1 * Math.pow(q, i)); ans = a1 * Math.pow(q, n - 1); rule = '后一个数是前一个数的 ' + q + ' 倍'; }
      else if (mode === 1) { const d = nz(rng, -9, 25); seq = Array.from({ length: 4 }, (_, i) => a1 + i * d); ans = a1 + (n - 1) * d; rule = '后一个数比前一个数' + (d > 0 ? '多 ' + d : '少 ' + (-d)); }
      else { const add = ri(rng, 2, 20); seq = [a1]; for (let i = 1; i < 4; i++) seq.push(seq[i - 1] * 2 + add); let cur = a1; for (let i = 1; i < n; i++) cur = cur * 2 + add; ans = cur; rule = '后一个数是前一个数的 2 倍再加 ' + add; }
      return numQ(rng, name + '在' + place + '观察数列 ' + seq.join('、') + '、…，按此规律第 ' + n + ' 个数是（　）',
        ans, [seq[3], ans + a1, ans * 2, a1 * n].filter((v) => v !== ans),
        rule + '，逐项推到第 ' + n + ' 个数是 ' + ans + '。',
        board4('①看相邻两数关系', '②' + rule, '③逐项推到第 ' + n + ' 个', '④得 ' + ans));
    }
    if (ri(rng, 0, 1) === 0) {
      const a1 = ri(rng, 1, 80), q = pick(rng, [2, 3, -2, 4, -3, 5]), n = ri(rng, 4, 10), askSum = rng() < 0.5;
      const an = a1 * Math.pow(q, n - 1), sn = a1 * (Math.pow(q, n) - 1) / (q - 1);
      const ans = askSum ? sn : an;
      return numQ(rng, name + '在' + place + '演算等比数列：首项 ' + a1 + '、公比 ' + q + '，它的' + (askSum ? '前 ' + n + ' 项和' : '第 ' + n + ' 项') + '是（　）',
        ans, [a1 * Math.pow(q, n), an, sn, ans + a1, a1 + q * n].filter((v) => v !== ans),
        '第 ' + n + ' 项=' + a1 + '×' + q + '^' + (n - 1) + '=' + an + (askSum ? '；求和公式 Sn=a1(q^n−1)/(q−1)=' + sn + '。' : '。'),
        board4('①an=a1·q^(n−1)', askSum ? '②Sn=a1(q^n−1)/(q−1)' : '②指数是 n−1', '③结果 ' + ans, '④负公比注意符号'));
    }
    const a1 = ri(rng, 1, 30), add = ri(rng, 2, 20), mul = pick(rng, [2, 3]), n = ri(rng, 4, 7);
    let cur = a1; const seq = [a1];
    for (let i = 1; i < n; i++) { cur = cur * mul + add; seq.push(cur); }
    return numQ(rng, name + '在' + place + '演算数列：a₁=' + a1 + '，aₙ₊₁=' + mul + 'aₙ+' + add + '，则 a' + n + ' = （　）（前几项 ' + seq.slice(0, 3).join('、') + '…）',
      cur, [seq[n - 2], cur + add, a1 * Math.pow(mul, n - 1), cur - add],
      '逐项递推：' + seq.join(' → ') + '，所以 a' + n + '=' + cur + '。',
      board4('①从 a₁=' + a1 + ' 开始', '②每步 ×' + mul + '+' + add, '③递推到第 ' + n + ' 项', '④a' + n + '=' + cur));
  },
  // 11 向量 / 坐标（小学位置移动 / 初中平移与距离 / 高中数量积）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 0) {
      const x = ri(rng, 31, 90), y = ri(rng, 31, 90), dx = nz(rng, -30, 45), dy = nz(rng, -30, 45);
      return txtQ(name + '在' + place + '的棋盘上位于 (' + x + ',' + y + ')，向' + (dx > 0 ? '右' : '左') + '移动 ' + Math.abs(dx) + ' 格、向' + (dy > 0 ? '上' : '下') + '移动 ' + Math.abs(dy) + ' 格后，位置是（　）',
        '(' + (x + dx) + ',' + (y + dy) + ')', ['(' + (x - dx) + ',' + (y + dy) + ')', '(' + (x + dx) + ',' + (y - dy) + ')', '(' + (y + dy) + ',' + (x + dx) + ')', '(' + x + ',' + y + ')'],
        '横坐标' + (dx > 0 ? '加' : '减') + Math.abs(dx) + ' 得 ' + (x + dx) + '，纵坐标' + (dy > 0 ? '加' : '减') + Math.abs(dy) + ' 得 ' + (y + dy) + '。',
        board4('①横坐标 ' + x + sg(dx) + '=' + (x + dx), '②纵坐标 ' + y + sg(dy) + '=' + (y + dy), '③位置 (' + (x + dx) + ',' + (y + dy) + ')', '④先横后纵'));
    }
    if (sk === 1) {
      if (ri(rng, 0, 1) === 0) {
        const x1 = ri(rng, -40, 40), y1 = ri(rng, -40, 40), dx = nz(rng, -35, 35), dy = nz(rng, -35, 35);
        return txtQ(name + '在' + place + '把点 A(' + x1 + ',' + y1 + ') 向' + (dx > 0 ? '右' : '左') + '平移 ' + Math.abs(dx) + ' 个单位、向' + (dy > 0 ? '上' : '下') + '平移 ' + Math.abs(dy) + ' 个单位后得到点 B，B 的坐标是（　）',
          '(' + (x1 + dx) + ',' + (y1 + dy) + ')', ['(' + (x1 - dx) + ',' + (y1 + dy) + ')', '(' + (x1 + dx) + ',' + (y1 - dy) + ')', '(' + (y1 + dy) + ',' + (x1 + dx) + ')', '(' + (x1 + dx + 1) + ',' + (y1 + dy) + ')', '(' + (x1 + dx) + ',' + (y1 + dy - 1) + ')'],
          '平移规律：左右移改横坐标（右加左减），上下移改纵坐标（上加下减）。B=(' + (x1 + dx) + ',' + (y1 + dy) + ')。',
          board4('①横坐标 ' + x1 + sg(dx), '②纵坐标 ' + y1 + sg(dy), '③B=(' + (x1 + dx) + ',' + (y1 + dy) + ')', '④右加左减、上加下减'));
      }
      const k = ri(rng, 1, 14), x1 = ri(rng, -30, 30), y1 = ri(rng, -30, 30);
      const x2 = x1 + 3 * k, y2 = y1 + 4 * k;
      return numQ(rng, name + '在' + place + '的坐标纸上标出 A(' + x1 + ',' + y1 + ')、B(' + x2 + ',' + y2 + ')，线段 AB 的长度是（　）',
        5 * k, [7 * k, 4 * k, 5 * k + 1, 3 * k],
        '横向差 ' + (3 * k) + '、纵向差 ' + (4 * k) + '，由勾股定理 AB=√(' + (3 * k) + '²+' + (4 * k) + '²)=' + (5 * k) + '。',
        board4('①横差 ' + (3 * k) + '，纵差 ' + (4 * k), '②勾股定理', '③AB=' + (5 * k), '④3-4-5 三角形'));
    }
    const mode = ri(rng, 0, 2);
    const a = nz(rng, -18, 18), b = nz(rng, -18, 18), c = nz(rng, -18, 18), d = nz(rng, -18, 18);
    if (mode === 0) return numQ(rng, name + '在' + place + '计算向量 a=(' + a + ',' + b + ')，b=(' + c + ',' + d + ')，则 a·b = （　）',
      a * c + b * d, [a * d + b * c, a * c - b * d, (a + c) * (b + d), a * c + b * d + a],
      '数量积对应坐标相乘再相加：' + a + '×' + c + '+' + b + '×' + d + '=' + (a * c + b * d) + '，结果是数不是向量。',
      board4('①横乘横、纵乘纵', '②' + (a * c) + '+' + (b * d), '③a·b=' + (a * c + b * d), '④结果是数量'));
    if (mode === 1) {
      const k = ri(rng, 1, 96), p = pick(rng, [[3, 4], [6, 8], [5, 12], [8, 15], [7, 24], [9, 12], [20, 21], [12, 16], [9, 40], [11, 60], [13, 84], [16, 63]]);
      const vx = p[0] * k * pick(rng, [1, -1]), vy = p[1] * k * pick(rng, [1, -1]);
      const mag = Math.sqrt(p[0] * p[0] + p[1] * p[1]) * k;
      return numQ(rng, name + '在' + place + '计算向量 v=(' + vx + ',' + vy + ') 的模 |v| = （　）',
        mag, [Math.abs(vx) + Math.abs(vy), mag + k, Math.abs(vx * vy), mag * 2],
        '|v|=√(' + vx + '²+' + vy + '²)=√' + (vx * vx + vy * vy) + '=' + mag + '。',
        board4('①模=√(x²+y²)', '②x²+y²=' + (vx * vx + vy * vy), '③开方得 ' + mag, '④模非负'));
    }
    const t = nz(rng, -15, 15), s = pick(rng, [2, 3, -2, 4]);
    return numQ(rng, name + '在' + place + '已知向量 a=(' + a + ', m) 与 b=(' + (a * s) + ',' + (t * s) + ') 平行，则 m = （　）',
      t, [t * s, -t, a, t + s],
      '平行则坐标成比例：' + (a * s) + '/' + a + '=' + s + '，所以 m=' + (t * s) + '÷' + s + '=' + t + '。',
      board4('①平行→坐标成比例', '②比例系数 ' + s, '③m=' + (t * s) + '÷' + s + '=' + t, '④交叉相乘验算'));
  },
  // 12 三角函数特殊角（小学互余 / 初中特殊角 / 高中恒等与弧度）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 0) {
      const a = ri(rng, 36, 144) / 2, leg1 = ri(rng, 3, 60), leg2 = ri(rng, 3, 60);
      return numQ(rng, name + '在' + place + '画直角三角形，两条直角边长 ' + leg1 + ' 厘米和 ' + leg2 + ' 厘米，其中一个锐角是 ' + fmt(a) + '°，另一个锐角是（　）°。',
        90 - a, [180 - a, 90 + a, a, Math.abs(45 - a)],
        '直角三角形两锐角互余：90−' + fmt(a) + '=' + fmt(90 - a) + '°。边长不影响角度关系。',
        board4('①两锐角和 90°', '②90−' + fmt(a), '③得 ' + fmt(90 - a) + '°', '④互余'), '°');
    }
    if (sk === 1) {
      if (ri(rng, 0, 1) === 0) {
        const k = dec1(rng, 2, 40), m = dec1(rng, 2, 40);
        const expr = pick(rng, [
          [fmt(k) + '·sin30° + ' + fmt(m) + '·cos60°', k * 0.5 + m * 0.5, 'sin30°=1/2，cos60°=1/2'],
          [fmt(k) + '·cos30° − ' + fmt(m) + '·sin60°', (k - m) * Math.sqrt(3) / 2, 'cos30°=sin60°=√3/2'],
          [fmt(k) + '·tan45° + ' + fmt(m) + '·sin30°', k + m * 0.5, 'tan45°=1，sin30°=1/2'],
          [fmt(k) + '·sin60° + ' + fmt(m) + '·tan30°', k * Math.sqrt(3) / 2 + m * Math.sqrt(3) / 3, 'sin60°=√3/2，tan30°=√3/3'],
        ]);
        const ans = Math.round(expr[1] * 100) / 100;
        return numQ(rng, name + '在' + place + '计算：' + expr[0] + ' ≈ （　）（√3≈1.732，结果保留两位小数）',
          ans, [Math.round((expr[1] + k / 2) * 100) / 100, Math.round((k + m) * 100) / 100, Math.round(Math.abs(expr[1] - m / 2) * 100) / 100, Math.round(expr[1] * 2 * 100) / 100],
          expr[2] + '，代入计算得约 ' + fmt(ans) + '。特殊角 30°、45°、60° 的值要记准。',
          board4('①写特殊角的值', '②' + expr[2], '③代入计算', '④约 ' + fmt(ans)));
      }
      const L = dec1(rng, 3, 30), ang = pick(rng, [30, 45, 60]);
      const h = L * (ang === 30 ? 0.5 : ang === 45 ? Math.sqrt(2) / 2 : Math.sqrt(3) / 2);
      const ans = Math.round(h * 100) / 100;
      return numQ(rng, name + '在' + place + '靠墙放梯子，梯子长 ' + fmt(L) + ' 米，与地面夹角 ' + ang + '°，梯子顶端离地约（　）米。（√2≈1.414，√3≈1.732，保留两位小数）',
        ans, [Math.round(L * 0.5 * 100) / 100, Math.round(L * Math.sqrt(3) / 2 * 100) / 100, L, Math.round(h * 2 * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        '离地高度=梯长×sin' + ang + '°=' + fmt(L) + '×' + (ang === 30 ? '0.5' : ang === 45 ? '√2/2' : '√3/2') + '≈' + fmt(ans) + ' 米。对边=斜边×sin。',
        board4('①画直角三角形', '②高=' + fmt(L) + '·sin' + ang + '°', '③代入特殊值', '④约 ' + fmt(ans) + ' 米'));
    }
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const k = dec1(rng, 2, 60), ang = ri(rng, 7, 83);
      return numQ(rng, name + '在' + place + '计算：' + fmt(k) + '·(sin²' + ang + '° + cos²' + ang + '°) = （　）',
        k, [k * 2, k / 2, 1, k + ang / 100],
        '同角平方关系 sin²θ+cos²θ=1，所以原式=' + fmt(k) + '×1=' + fmt(k) + '，与角度 ' + ang + '° 无关。',
        board4('①sin²θ+cos²θ=1', '②括号内等于1', '③原式=' + fmt(k), '④恒等式与角无关'));
    }
    if (mode === 1) {
      const deg = ri(rng, 1, 71) * 5;
      let u = deg, v = 180;
      while (v) { const w = u % v; u = v; v = w; }
      const ansTxt = 180 / u === 1 ? (deg / u) + 'π' : (deg / u === 1 ? '' : deg / u) + 'π/' + (180 / u);
      return txtQ(name + '在' + place + '换算角度：' + deg + '° 化成弧度是（　）', ansTxt,
        [frac(deg, 90) + 'π', frac(deg, 360) + 'π', frac(180, deg) + 'π', deg + 'π'].filter((s) => s !== ansTxt),
        '角度化弧度乘 π/180：' + deg + '×π/180=' + ansTxt + '。180°=π rad 是换算基准。',
        board4('①乘 π/180', '②约分', '③得 ' + ansTxt, '④180°=π'));
    }
    const ang = ri(rng, 11, 79), k = ri(rng, 2, 40);
    return txtQ('已知 sin' + ang + '°=a，则 ' + k + '·sin' + (180 - ang) + '° 用 a 表示是（　）',
      k + 'a', ['-' + k + 'a', k + '(1−a)', 'a/' + k, k + '√(1−a²)'],
      '诱导公式 sin(180°−θ)=sinθ，所以 sin' + (180 - ang) + '°=sin' + ang + '°=a，原式=' + k + 'a。',
      board4('①sin(180°−θ)=sinθ', '②sin' + (180 - ang) + '°=a', '③乘 ' + k, '④得 ' + k + 'a'));
  },
  // 13 立体几何体积与表面积
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    const shape = sk === 0 ? pick(rng, ['长方体', '正方体']) : pick(rng, ['长方体', '圆柱', '圆锥', '正方体']);
    const askVol = rng() < 0.55;
    if (shape === '长方体') {
      const l = ri(rng, 3, 60), w = ri(rng, 2, 45), h = ri(rng, 2, 40);
      const ans = askVol ? l * w * h : 2 * (l * w + l * h + w * h);
      return numQ(rng, name + '在' + place + '做一个长方体纸箱，长 ' + l + ' 厘米、宽 ' + w + ' 厘米、高 ' + h + ' 厘米，它的' + (askVol ? '体积' : '表面积') + '是（　）' + (askVol ? '立方厘米' : '平方厘米') + '。',
        ans, [askVol ? 2 * (l * w + l * h + w * h) : l * w * h, l * w + h, ans + l * w, ans - h],
        askVol ? '体积=长×宽×高=' + l + '×' + w + '×' + h + '=' + ans + ' 立方厘米。' : '表面积=2×(长宽+长高+宽高)=2×(' + (l * w) + '+' + (l * h) + '+' + (w * h) + ')=' + ans + ' 平方厘米。',
        board4('①公式：' + (askVol ? 'V=长×宽×高' : 'S=2(lw+lh+wh)'), '②代入 ' + l + '、' + w + '、' + h, '③得 ' + ans, '④单位' + (askVol ? '立方' : '平方') + '厘米'));
    }
    if (shape === '正方体') {
      const a = ri(rng, 200, 4800) / 100;
      const ans = Math.round((askVol ? a * a * a : 6 * a * a) * 1000) / 1000;
      return numQ(rng, name + '在' + place + '有一个棱长 ' + fmt(a) + ' 厘米的正方体盒子，它的' + (askVol ? '体积' : '表面积') + '是（　）' + (askVol ? '立方厘米' : '平方厘米') + '。',
        ans, [Math.round((askVol ? 6 * a * a : a * a * a) * 1000) / 1000, Math.round(a * a * 100) / 100, Math.round(12 * a * 10) / 10, Math.round((ans + a) * 1000) / 1000],
        askVol ? '体积=棱长³=' + fmt(a) + '³=' + fmt(ans) + ' 立方厘米。' : '表面积=6×棱长²=6×' + fmt(a) + '²=' + fmt(ans) + ' 平方厘米。',
        board4('①公式：' + (askVol ? 'V=a³' : 'S=6a²'), '②a=' + fmt(a), '③得 ' + fmt(ans), '④注意单位'));
    }
    if (shape === '圆柱') {
      const r = ri(rng, 2, 30), h = ri(rng, 3, 50);
      const raw = askVol ? 3.14 * r * r * h : 2 * 3.14 * r * r + 2 * 3.14 * r * h;
      const ans = Math.round(raw * 100) / 100;
      return numQ(rng, name + '在' + place + '有一个圆柱形水桶，底面半径 ' + r + ' 厘米、高 ' + h + ' 厘米（π取3.14），它的' + (askVol ? '体积' : '表面积') + '是（　）' + (askVol ? '立方厘米' : '平方厘米') + '。',
        ans, [Math.round(3.14 * r * h * 100) / 100, Math.round(raw * 2 * 100) / 100, Math.round((raw + 3.14 * r * r) * 100) / 100, Math.round(2 * 3.14 * r * h * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        askVol ? '体积=底面积×高=πr²h=3.14×' + r + '²×' + h + '=' + fmt(ans) + ' 立方厘米。' : '表面积=2个底面+侧面=2πr²+2πrh=' + fmt(ans) + ' 平方厘米。',
        board4('①公式：' + (askVol ? 'V=πr²h' : 'S=2πr²+2πrh'), '②r=' + r + '，h=' + h + '，π=3.14', '③得 ' + fmt(ans), '④半径先平方'));
    }
    const r = ri(rng, 3, 30), h = ri(rng, 3, 45);
    const ans = Math.round(3.14 * r * r * h / 3 * 100) / 100;
    return numQ(rng, name + '在' + place + '堆一堆沙子近似圆锥形，底面半径 ' + r + ' 米、高 ' + h + ' 米（π取3.14），沙堆体积约（　）立方米。',
      ans, [Math.round(ans * 3 * 100) / 100, Math.round(ans / 3 * 100) / 100, Math.round(3.14 * r * h * 100) / 100],
      '圆锥体积=⅓πr²h=⅓×3.14×' + r + '²×' + h + '≈' + fmt(ans) + ' 立方米。别漏乘 ⅓。',
      board4('①V=⅓πr²h', '②代入 r=' + r + '，h=' + h, '③约 ' + fmt(ans), '④圆锥是等底等高圆柱的⅓'));
  },
  // 14 行程：相遇 / 追及 / 往返平均速度
  (rng, lv, ctx) => {
    const sk = SK(ctx); void lv;
    const n1 = pick(rng, NAMES); let n2 = pick(rng, NAMES); if (n2 === n1) n2 = '小伙伴';
    const p1 = pick(rng, PLACES); let p2 = pick(rng, PLACES); if (p2 === p1) p2 = '车站';
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const v1 = ri(rng, 4, 20), v2 = ri(rng, 4, 20), t = sk === 0 ? ri(rng, 1, 4) : ri(rng, 2, 12) / 2;
      const s = (v1 + v2) * t, ask = ri(rng, 0, 2);
      if (ask === 0) return numQ(rng, n1 + '从' + p1 + '、' + n2 + '从' + p2 + '同时相向出发，速度分别是 ' + v1 + ' 千米/时和 ' + v2 + ' 千米/时，' + fmt(t) + ' 小时后相遇，两地相距（　）千米。',
        s, [Math.abs(v1 - v2) * t, v1 * t, s + v1, (v1 + v2) * (t + 1)],
        '相遇问题：距离=(速度和)×时间=(' + v1 + '+' + v2 + ')×' + fmt(t) + '=' + fmt(s) + ' 千米。',
        board4('①速度和 ' + (v1 + v2), '②距离=速度和×时间', '③得 ' + fmt(s) + ' 千米', '④相向用加法'));
      if (ask === 1) return numQ(rng, p1 + '与' + p2 + '相距 ' + fmt(s) + ' 千米，' + n1 + '速度 ' + v1 + ' 千米/时、' + n2 + '速度 ' + v2 + ' 千米/时，两人同时相向出发，（　）小时后相遇。',
        t, [s / Math.abs(v1 - v2 || 1), t + 1, s / v1, t / 2],
        '相遇时间=距离÷速度和=' + fmt(s) + '÷(' + v1 + '+' + v2 + ')=' + fmt(t) + ' 小时。',
        board4('①速度和 ' + (v1 + v2), '②时间=距离÷速度和', '③得 ' + fmt(t) + ' 小时', '④检查量级'));
      return numQ(rng, n1 + '与' + n2 + '从相距 ' + fmt(s) + ' 千米的两地相向出发，' + fmt(t) + ' 小时相遇，' + n1 + '速度 ' + v1 + ' 千米/时，' + n2 + '速度是（　）千米/时。',
        v2, [v1 + v2, Math.abs(v2 - v1), s / t + v1, v2 + 5],
        '速度和=' + fmt(s) + '÷' + fmt(t) + '=' + (v1 + v2) + '，减去 ' + v1 + ' 得 ' + v2 + ' 千米/时。',
        board4('①速度和=' + (v1 + v2), '②减 ' + n1 + ' 的速度', '③得 ' + v2 + ' 千米/时', '④代回验算'));
    }
    if (mode === 1) {
      const vSlow = ri(rng, 3, 12), dv = ri(rng, 2, 8), vFast = vSlow + dv;
      const t = sk === 0 ? ri(rng, 1, 10) : ri(rng, 2, 20) / 2;
      const gap = dv * t;
      return numQ(rng, n2 + '以 ' + vSlow + ' 千米/时从' + p1 + '出发，' + n1 + '在后面 ' + fmt(gap) + ' 千米处以 ' + vFast + ' 千米/时追赶，（　）小时后追上。',
        t, [gap / (vFast + vSlow), t + 1, gap / vFast, t * 2],
        '追及时间=距离差÷速度差=' + fmt(gap) + '÷(' + vFast + '−' + vSlow + ')=' + fmt(t) + ' 小时。同向用减法。',
        board4('①速度差 ' + dv, '②时间=距离差÷速度差', '③得 ' + fmt(t) + ' 小时', '④追及用减法'));
    }
    const s = ri(rng, 20, 480), v1 = pick(rng, [20, 24, 30, 40, 48, 60, 80]), v2 = pick(rng, [15, 20, 24, 30, 40, 60]);
    const avg = 2 * s / (s / v1 + s / v2), ans = Math.round(avg * 100) / 100;
    return numQ(rng, n1 + '乘车从' + p1 + '到' + p2 + '距离 ' + s + ' 千米，去时速度 ' + v1 + ' 千米/时、返回速度 ' + v2 + ' 千米/时，往返平均速度是（　）千米/时。（保留两位小数）',
      ans, [(v1 + v2) / 2, ans + 5, v1, v2].filter((v) => Math.abs(v - ans) > 0.01),
      '平均速度=总路程÷总时间=' + (2 * s) + '÷(' + s + '/' + v1 + '+' + s + '/' + v2 + ')≈' + fmt(ans) + ' 千米/时。不能直接把两个速度平均。',
      board4('①总路程 ' + (2 * s), '②总时间=' + s + '/' + v1 + '+' + s + '/' + v2, '③相除', '④约 ' + fmt(ans) + ' 千米/时'));
  },
  // 15 工程问题（工作效率 / 合作）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), good = pick(rng, GOODS), mode = ri(rng, 0, 2);
    void lv; void ctx;
    if (mode === 0) {
      const ra = ri(rng, 6, 180), rb = ri(rng, 6, 180), days = ri(rng, 2, 30);
      const total = (ra + rb) * days;
      return numQ(rng, name + '在' + place + '组织生产' + good + '：甲组每天做 ' + ra + ' 件，乙组每天做 ' + rb + ' 件，两组合作完成 ' + total + ' 件需要（　）天。',
        days, [total / ra, total / rb, days + 2, Math.abs(days - 2) || 1],
        '合作效率=' + ra + '+' + rb + '=' + (ra + rb) + ' 件/天，时间=' + total + '÷' + (ra + rb) + '=' + days + ' 天。',
        board4('①合作效率 ' + (ra + rb), '②时间=总量÷效率', '③得 ' + days + ' 天', '④比单独做快'));
    }
    if (mode === 1) {
      const a = pick(rng, [4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), b = pick(rng, [4, 5, 6, 8, 10, 12, 15, 20, 24, 30]);
      const tMax = Math.max(1, Math.floor(0.9 * a * b / (a + b))); const t = ri(rng, 1, tMax), num = t * (a + b), den = a * b;
      return txtQ('一项工程甲单独做 ' + a + ' 天完成、乙单独做 ' + b + ' 天完成，两人合作 ' + t + ' 天完成这项工程的（　）（' + name + '在' + place + '排工期）',
        frac(num, den), [frac(t, a), frac(t, b), frac(num + 1, den), frac(a + b, den), frac(t, a + b)].filter((s) => s !== frac(num, den)),
        '甲效率 1/' + a + '、乙效率 1/' + b + '，合作 ' + t + ' 天完成 ' + t + '×(1/' + a + '+1/' + b + ')=' + frac(num, den) + '。把工程总量看作单位“1”。',
        board4('①效率 1/' + a + ' 与 1/' + b, '②合作效率相加', '③乘 ' + t + ' 天', '④完成 ' + frac(num, den)));
    }
    const ra = ri(rng, 8, 160), rb = ri(rng, 8, 160), doneDays = ri(rng, 1, 12);
    const remain = ri(rng, 60, 2400), total = ra * doneDays + remain;
    const days2 = remain / (ra + rb), ans = Math.round(days2 * 10) / 10;
    return numQ(rng, name + '在' + place + '接了 ' + total + ' 件' + good + '订单，甲组每天做 ' + ra + ' 件，先单独做 ' + doneDays + ' 天，之后乙组加入（每天 ' + rb + ' 件）一起做，还需要约（　）天做完。（保留一位小数）',
      ans, [Math.round(remain / ra * 10) / 10, Math.round(total / (ra + rb) * 10) / 10, ans + 2],
      '甲先做 ' + ra + '×' + doneDays + '=' + (ra * doneDays) + ' 件，剩 ' + remain + ' 件；合作效率 ' + (ra + rb) + ' 件/天，还需 ' + remain + '÷' + (ra + rb) + '≈' + fmt(ans) + ' 天。',
      board4('①已做 ' + (ra * doneDays) + ' 件', '②剩余 ' + remain + ' 件', '③合作效率 ' + (ra + rb), '④约 ' + fmt(ans) + ' 天'));
  },
  // 16 浓度问题（配制 / 稀释 / 混合）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const total = ri(rng, 5, 240) * 20, pct = ri(rng, 2, 25), solute = total * pct / 100; // 盐水≤饱和浓度约26%
      return numQ(rng, name + '在' + place + '配盐水：把 ' + fmt(solute) + ' 克盐完全溶解，配成 ' + total + ' 克盐水，盐水的浓度是（　）%。',
        pct, [solute / (total - solute) * 100, 100 - pct, pct + 5, solute / 10].filter((v) => Math.abs(v - pct) > 0.01),
        '浓度=溶质÷溶液=' + fmt(solute) + '÷' + total + '=' + pct + '%。分母是溶液总质量，不是水的质量。',
        board4('①浓度=溶质/溶液', '②' + fmt(solute) + '/' + total, '③得 ' + pct + '%', '④分母别用溶剂'));
    }
    if (mode === 1) {
      const total = ri(rng, 5, 200) * 20, pct = ri(rng, 5, 35), solute = total * pct / 100;
      const addWater = ri(rng, 2, 120) * 10;
      const newPct = solute / (total + addWater) * 100, ans = Math.round(newPct * 10) / 10;
      return numQ(rng, name + '在' + place + '有 ' + total + ' 克浓度 ' + pct + '% 的糖水，再加入 ' + addWater + ' 克水，新的浓度约是（　）%。（保留一位小数）',
        ans, [pct, Math.round(solute / addWater * 1000) / 10, ans + 5, pct / 2].filter((v) => Math.abs(v - ans) > 0.05 && v <= 100),
        '糖的质量不变：' + total + '×' + pct + '%=' + fmt(solute) + ' 克；新溶液 ' + (total + addWater) + ' 克，浓度=' + fmt(solute) + '÷' + (total + addWater) + '≈' + fmt(ans) + '%。加水稀释溶质不变。',
        board4('①溶质 ' + fmt(solute) + ' 克不变', '②新溶液 ' + (total + addWater) + ' 克', '③相除', '④约 ' + fmt(ans) + '%'));
    }
    const m1 = ri(rng, 2, 120) * 10, p1 = ri(rng, 3, 15), m2 = ri(rng, 2, 120) * 10, p2 = ri(rng, 16, 25);
    const mix = (m1 * p1 + m2 * p2) / (m1 + m2), ans = Math.round(mix * 10) / 10;
    return numQ(rng, name + '在' + place + '把 ' + m1 + ' 克浓度 ' + p1 + '% 的盐水与 ' + m2 + ' 克浓度 ' + p2 + '% 的盐水混合，混合后浓度约是（　）%。（保留一位小数）',
      ans, [(p1 + p2) / 2, p1, p2, ans + 4].filter((v) => Math.abs(v - ans) > 0.05),
      '盐总质量=' + m1 + '×' + p1 + '%+' + m2 + '×' + p2 + '%=' + fmt(m1 * p1 / 100 + m2 * p2 / 100) + ' 克，溶液共 ' + (m1 + m2) + ' 克，浓度约 ' + fmt(ans) + '%。不能把两个浓度直接平均。',
      board4('①算盐的总质量', '②溶液总质量 ' + (m1 + m2), '③相除', '④约 ' + fmt(ans) + '%'));
  },
  // 17 增长率 / 折扣（一次 / 先涨后降 / 反求原价）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES), good = pick(rng, GOODS); void lv;
    const mode = ri(rng, 0, sk === 0 ? 1 : 2);
    if (mode === 0) {
      const base = ri(rng, 200, 6000) / 100, p = ri(rng, 2, 65), up = rng() < 0.5;
      const ans = base * (up ? 1 + p / 100 : 1 - p / 100);
      return numQ(rng, name + '在' + place + '看到' + good + '原价 ' + base + ' 元，现价比原价' + (up ? '上涨' : '下降') + ' ' + p + '%，现价是（　）元。',
        ans, [base * p / 100, base * (up ? 1 - p / 100 : 1 + p / 100), base + p, ans + base / 10],
        '现价=原价×(1' + (up ? '+' : '−') + p + '%)=' + base + '×' + fmt(up ? 1 + p / 100 : 1 - p / 100) + '=' + fmt(ans) + ' 元。涨跌百分数以原价为单位“1”。',
        board4('①单位“1”是原价', '②乘 (1' + (up ? '+' : '−') + p + '%)', '③现价 ' + fmt(ans) + ' 元', '④检查涨跌方向'));
    }
    if (mode === 1) {
      const base = ri(rng, 500, 8000) / 100, p = pick(rng, [5, 10, 15, 20, 25, 30, 40, 50]);
      const ans = base * (1 + p / 100) * (1 - p / 100);
      return numQ(rng, name + '在' + place + '的' + good + '先涨价 ' + p + '%，再降价 ' + p + '%，原价 ' + base + ' 元，最后价格是（　）元。',
        ans, [base, base * (1 + p / 100), base * (1 - p / 100), base * (1 - 2 * p / 100)],
        '两次变化的单位“1”不同：' + base + '×(1+' + p + '%)×(1−' + p + '%)=' + fmt(ans) + ' 元，比原价低。先涨后降同百分数回不到原价。',
        board4('①涨后 ' + fmt(base * (1 + p / 100)), '②再乘 (1−' + p + '%)', '③得 ' + fmt(ans) + ' 元', '④低于原价'));
    }
    const orig = ri(rng, 500, 9000) / 100, p = pick(rng, [10, 20, 25, 30, 40, 50, 60, 75, 80]);
    const now = orig * (1 - p / 100);
    return numQ(rng, name + '在' + place + '买' + good + '打了 ' + fmt(10 - p / 10) + ' 折后付了 ' + fmt(now) + ' 元，这件' + good + '原价是（　）元。',
      orig, [now * (1 + p / 100), now / p * 100, orig + now / 10, now * 2].filter((v) => Math.abs(v - orig) > 0.01),
      '现价=原价×' + fmt(1 - p / 100) + '，原价=' + fmt(now) + '÷' + fmt(1 - p / 100) + '=' + orig + ' 元。反求原价用除法。',
      board4('①现价=原价×折扣', '②原价=现价÷折扣', '③得 ' + orig + ' 元', '④代回验算'));
  },
  // 18 单位换算与科学记数法
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 2 && rng() < 0.4) {
      const coef = dec1(rng, 11, 99) / 10, exp = ri(rng, 3, 12);
      const val = Math.round(coef * Math.pow(10, exp));
      return txtQ('把 ' + val + ' 用科学记数法表示是（　）（' + name + '在' + place + '整理数据）',
        fmt(coef) + '×10^' + exp, [fmt(coef) + '×10^' + (exp + 1), fmt(coef * 10) + '×10^' + (exp - 1), fmt(coef / 10) + '×10^' + (exp + 1), fmt(coef) + '×10^' + (exp - 1)],
        '科学记数法 a×10^n 中 1≤a<10，' + val + '=' + fmt(coef) + '×10^' + exp + '。指数等于小数点移动的位数。',
        board4('①移动小数点到首位后', '②数移动位数 ' + exp, '③' + fmt(coef) + '×10^' + exp, '④1≤a<10'));
    }
    const conv = pick(rng, [
      ['千米', '米', 1000], ['米', '厘米', 100], ['千克', '克', 1000], ['吨', '千克', 1000],
      ['小时', '分钟', 60], ['分钟', '秒', 60], ['平方米', '平方厘米', 10000], ['升', '毫升', 1000],
      ['公顷', '平方米', 10000], ['平方千米', '公顷', 100],
    ]);
    const v = conv[2] >= 10000 ? ri(rng, 20, 90) / 10 : conv[2] >= 1000 ? ri(rng, 20, 200) / 10 : dec1(rng, 2, 900);
    if (rng() >= 0.4) return numQ(rng, name + '在' + place + '测量：' + fmt(v) + ' ' + conv[0] + ' = （　）' + conv[1] + '。',
      v * conv[2], [v * conv[2] * 10, v * conv[2] / 10, v + conv[2], v * conv[2] / 100].filter((x) => Math.abs(x - v * conv[2]) > 0.01),
      '1 ' + conv[0] + '=' + conv[2] + ' ' + conv[1] + '，大单位化小单位乘进率：' + fmt(v) + '×' + conv[2] + '=' + fmt(v * conv[2]) + '。',
      board4('①进率 ' + conv[2], '②大化小乘进率', '③得 ' + fmt(v * conv[2]) + ' ' + conv[1], '④检查小数点'));
    const big = v * conv[2];
    return numQ(rng, name + '在' + place + '测量：' + fmt(big) + ' ' + conv[1] + ' = （　）' + conv[0] + '。',
      v, [v * 10, v / 10, big / 10, v + conv[2]].filter((x) => Math.abs(x - v) > 0.01),
      '小单位化大单位除以进率 ' + conv[2] + '：' + fmt(big) + '÷' + conv[2] + '=' + fmt(v) + ' ' + conv[0] + '。',
      board4('①进率 ' + conv[2], '②小化大除进率', '③得 ' + fmt(v) + ' ' + conv[0], '④检查小数点'));
  },
];

// ================= 物理（12 个模板） =================
const PHYSICS_GENS2 = [
  // 1 速度进阶（分段平均速度 / 高中匀加速）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 2 && rng() < 0.5) {
      const v0 = ri(rng, 0, 15), a = dec1(rng, 5, 30) / 10, t = ri(rng, 2, 10);
      const s = v0 * t + 0.5 * a * t * t, ans = Math.round(s * 100) / 100;
      return numQ(rng, name + '在' + place + '观察小车：初速度 ' + v0 + ' m/s、加速度 ' + fmt(a) + ' m/s²，' + t + ' s 内的位移是（　）m。',
        ans, [Math.round((v0 + a * t) * t * 100) / 100, Math.round(0.5 * a * t * t * 100) / 100, v0 * t, Math.round((v0 * t + a * t * t) * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        '位移公式 s=v₀t+½at²=' + v0 + '×' + t + '+½×' + fmt(a) + '×' + t + '²=' + fmt(ans) + ' m。别漏 ½。',
        board4('①s=v₀t+½at²', '②v₀t=' + (v0 * t), '③½at²=' + fmt(0.5 * a * t * t), '④s=' + fmt(ans) + ' m'));
    }
    const v1 = ri(rng, 2, 8), t1 = ri(rng, 3, 60), v2 = ri(rng, 2, 8), t2 = ri(rng, 3, 60); // 骑行速度≤8m/s
    const s = v1 * t1 + v2 * t2, avg = s / (t1 + t2), ans = Math.round(avg * 100) / 100;
    return numQ(rng, name + '在' + place + '骑行：先以 ' + v1 + ' m/s 骑 ' + t1 + ' s，再以 ' + v2 + ' m/s 骑 ' + t2 + ' s，全程平均速度约（　）m/s。（保留两位小数）',
      ans, [(v1 + v2) / 2, v1, v2, ans + 2].filter((v) => Math.abs(v - ans) > 0.01),
      '平均速度=总路程÷总时间=(' + v1 + '×' + t1 + '+' + v2 + '×' + t2 + ')÷(' + t1 + '+' + t2 + ')=' + s + '÷' + (t1 + t2) + '≈' + fmt(ans) + ' m/s。不能把两段速度直接平均。',
      board4('①总路程 ' + s + ' m', '②总时间 ' + (t1 + t2) + ' s', '③相除', '④约 ' + fmt(ans) + ' m/s'));
  },
  // 2 浮力（阿基米德 / 漂浮 / 称重法）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const rho = pick(rng, [0.8, 0.9, 1.0, 1.1, 1.2, 1.3]), V = ri(rng, 20, 4000);
      const F = rho * V / 100; // g=10: F=ρ(g/cm³)·V(cm³)/100 N
      return numQ(rng, name + '在' + place + '做浮力实验：物体浸在密度 ' + rho + ' g/cm³ 的液体中，排开液体体积 ' + V + ' cm³（g取10 N/kg），受到的浮力是（　）N。',
        Math.round(F * 100) / 100, [Math.round(F * 10 * 100) / 100, Math.round(F / 10 * 100) / 100, rho * V, Math.round((F + rho) * 100) / 100].filter((v) => Math.abs(v - F) > 0.01),
        '阿基米德原理 F浮=ρ液gV排。排开液体质量=' + rho + '×' + V + ' g=' + fmt(rho * V / 1000) + ' kg，重力=' + fmt(Math.round(F * 100) / 100) + ' N，这就是浮力。',
        board4('①F浮=ρ液gV排', '②排开质量 ' + fmt(rho * V) + ' g', '③化 kg 乘 g=10', '④F浮=' + fmt(Math.round(F * 100) / 100) + ' N'));
    }
    if (mode === 1) {
      const rhoObj = pick(rng, [0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), V = ri(rng, 100, 3000);
      const sub = rhoObj * V;
      return numQ(rng, '密度为 ' + rhoObj + ' g/cm³、体积 ' + V + ' cm³ 的木块漂浮在水面上（' + name + '在' + place + '观察），它浸入水中的体积是（　）cm³。',
        sub, [V - sub, V, sub / 2, V * (1 - rhoObj) + sub].filter((v) => Math.abs(v - sub) > 0.01),
        '漂浮时浮力=重力，浸入体积分数=物体密度÷水密度=' + rhoObj + '，浸入体积=' + rhoObj + '×' + V + '=' + fmt(sub) + ' cm³。',
        board4('①漂浮：F浮=G', '②浸入分数=' + rhoObj, '③' + rhoObj + '×' + V, '④浸入 ' + fmt(sub) + ' cm³'));
    }
    const G = dec1(rng, 5, 200), F = dec1(rng, 1, Math.max(2, Math.floor(G) - 1));
    return numQ(rng, name + '在' + place + '用弹簧测力计称物体：空气中示数 ' + fmt(G) + ' N，浸没在水中示数 ' + fmt(G - F) + ' N，物体受到的浮力是（　）N。',
      F, [G, G - F, G + F, F / 2].filter((v) => Math.abs(v - F) > 0.01),
      '称重法：浮力=重力−水中示数=' + fmt(G) + '−' + fmt(G - F) + '=' + fmt(F) + ' N。',
      board4('①F浮=G−F示', '②' + fmt(G) + '−' + fmt(G - F), '③得 ' + fmt(F) + ' N', '④示数减小量就是浮力'));
  },
  // 3 杠杆平衡
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const F1 = ri(rng, 5, 400), L1 = ri(rng, 10, 200), L2 = ri(rng, 10, 200);
    const F2 = F1 * L1 / L2, ans = Math.round(F2 * 100) / 100, mode = ri(rng, 0, 1);
    if (mode === 0) return numQ(rng, name + '在' + place + '用杠杆撬石头：动力 ' + F1 + ' N、动力臂 ' + L1 + ' cm、阻力臂 ' + L2 + ' cm，杠杆平衡时能撬起的阻力约（　）N。（保留两位小数）',
      ans, [Math.round(F1 * L2 / L1 * 100) / 100, F1, F1 + L1, Math.round(F2 * 2 * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
      '杠杆平衡：动力×动力臂=阻力×阻力臂，阻力=' + F1 + '×' + L1 + '÷' + L2 + '≈' + fmt(ans) + ' N。动力臂越长越省力。',
      board4('①F₁L₁=F₂L₂', '②F₂=' + F1 + '×' + L1 + '÷' + L2, '③约 ' + fmt(ans) + ' N', '④力臂单位统一即可'));
    const needL = F1 * L1 / F2;
    return numQ(rng, '杠杆一端挂 ' + F1 + ' N 重物、力臂 ' + L1 + ' cm，另一端用 ' + fmt(ans) + ' N 的力恰好平衡（' + name + '在' + place + '实验），这端的力臂是（　）cm。',
      Math.round(needL * 100) / 100, [L1, Math.round(L1 * F1 / ans * 10) / 10, L2 * 2, Math.abs(L1 - L2)].filter((v) => Math.abs(v - needL) > 0.01),
      '由 F₁L₁=F₂L₂ 得 L₂=' + F1 + '×' + L1 + '÷' + fmt(ans) + '=' + fmt(Math.round(needL * 100) / 100) + ' cm。',
      board4('①F₁L₁=F₂L₂', '②L₂=F₁L₁÷F₂', '③得 ' + fmt(Math.round(needL * 100) / 100) + ' cm', '④力小则臂长'));
  },
  // 4 滑轮组（拉力 / 绳长 / 效率）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const n = ri(rng, 2, 6), G = ri(rng, 40, 2400), h = dec1(rng, 1, 30);
    if (mode === 0) return numQ(rng, name + '在' + place + '用滑轮组提升重物：承担重物的绳子有 ' + n + ' 段，物重 ' + G + ' N（不计摩擦和滑轮重），匀速提升需要的拉力是（　）N。',
      Math.round(G / n * 100) / 100, [G, G * n, G / (n + 1), G / 2].filter((v) => Math.abs(v - G / n) > 0.01),
      '滑轮组拉力 F=G/n=' + G + '÷' + n + '=' + fmt(Math.round(G / n * 100) / 100) + ' N。绳子段数越多越省力。',
      board4('①数绳子段数 n=' + n, '②F=G/n', '③得 ' + fmt(Math.round(G / n * 100) / 100) + ' N', '④省力但费距离'));
    if (mode === 1) return numQ(rng, name + '在' + place + '用 ' + n + ' 段绳子承担重物的滑轮组把物体提升 ' + fmt(h) + ' m，绳子自由端要拉出（　）m。',
      Math.round(n * h * 100) / 100, [h, Math.round(h / n * 100) / 100, Math.round((n + 1) * h * 100) / 100, Math.round(n * h * 2 * 100) / 100].filter((v) => Math.abs(v - n * h) > 0.01),
      '自由端距离 s=nh=' + n + '×' + fmt(h) + '=' + fmt(Math.round(n * h * 100) / 100) + ' m。省力必然费距离。',
      board4('①s=nh', '②' + n + '×' + fmt(h), '③得 ' + fmt(Math.round(n * h * 100) / 100) + ' m', '④功的原理'));
    const F = Math.ceil(G / n * dec1(rng, 11, 16) / 10);
    const eta = G * h / (F * n * h) * 100, ans = Math.round(eta * 10) / 10;
    return numQ(rng, name + '在' + place + '用滑轮组提升 ' + G + ' N 重物 ' + fmt(h) + ' m，绳子 ' + n + ' 段承担，实际拉力 ' + F + ' N，滑轮组机械效率约（　）%。（保留一位小数）',
      ans, [Math.round((eta + 8) * 10) / 10, Math.round(eta / 2 * 10) / 10, Math.round((100 - eta) * 10) / 10, Math.round((eta - 6) * 10) / 10].filter((v) => Math.abs(v - ans) > 0.05 && v < 100 && v > 0),
      '有用功=Gh=' + fmt(G * h) + ' J，总功=F·s=' + F + '×' + n + '×' + fmt(h) + '=' + fmt(F * n * h) + ' J，效率=' + fmt(G * h) + '÷' + fmt(F * n * h) + '≈' + fmt(ans) + '%。效率必小于 100%。',
      board4('①有用功 Gh=' + fmt(G * h), '②总功 Fnh=' + fmt(F * n * h), '③相除', '④约 ' + fmt(ans) + '%'));
  },
  // 5 电学串并联
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 3); void lv; void ctx;
    const R1 = ri(rng, 2, 120), R2 = ri(rng, 2, 120), U = ri(rng, 3, 48);
    if (mode === 0) {
      const I = U / (R1 + R2), ans = Math.round(I * 1000) / 1000;
      return numQ(rng, name + '在' + place + '连接电路：' + R1 + ' Ω 与 ' + R2 + ' Ω 电阻串联在 ' + U + ' V 电源上，电路电流约（　）A。（保留三位小数）',
        ans, [Math.round(U / R1 * 1000) / 1000, Math.round(U / R2 * 1000) / 1000, Math.round(U * (R1 + R2) / 1000 * 1000) / 1000, Math.round(I * 2 * 1000) / 1000].filter((v) => Math.abs(v - ans) > 0.001),
        '串联总电阻=' + R1 + '+' + R2 + '=' + (R1 + R2) + ' Ω，电流 I=U/R=' + U + '÷' + (R1 + R2) + '≈' + fmt(ans) + ' A。串联电流处处相等。',
        board4('①总电阻 ' + (R1 + R2) + ' Ω', '②I=U/R', '③约 ' + fmt(ans) + ' A', '④串联电流相等'));
    }
    if (mode === 1) {
      const Rt = R1 * R2 / (R1 + R2), ans = Math.round(Rt * 100) / 100;
      return numQ(rng, name + '在' + place + '把 ' + R1 + ' Ω 与 ' + R2 + ' Ω 电阻并联，并联总电阻约（　）Ω。（保留两位小数）',
        ans, [R1 + R2, Math.min(R1, R2), Math.round(Rt * 2 * 100) / 100, Math.round((R1 + R2) / 2 * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        '并联 1/R=1/' + R1 + '+1/' + R2 + '，R=' + R1 + '×' + R2 + '÷(' + R1 + '+' + R2 + ')≈' + fmt(ans) + ' Ω，比任何一个支路电阻都小。',
        board4('①1/R=1/R₁+1/R₂', '②R=R₁R₂/(R₁+R₂)', '③约 ' + fmt(ans) + ' Ω', '④小于最小支路'));
    }
    if (mode === 2) {
      const U1 = U * R1 / (R1 + R2), ans = Math.round(U1 * 100) / 100;
      return numQ(rng, R1 + ' Ω 与 ' + R2 + ' Ω 串联在 ' + U + ' V 电源上（' + name + '在' + place + '测量），' + R1 + ' Ω 电阻两端电压约（　）V。（保留两位小数）',
        ans, [U, Math.round(U * R2 / (R1 + R2) * 100) / 100, Math.round(U / 2 * 100) / 100, Math.round(U1 * 2 * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        '串联分压与电阻成正比：U₁=' + U + '×' + R1 + '÷(' + R1 + '+' + R2 + ')≈' + fmt(ans) + ' V。',
        board4('①串联分压成正比', '②U₁=U·R₁/(R₁+R₂)', '③约 ' + fmt(ans) + ' V', '④两电压和为 ' + U + ' V'));
    }
    const I1 = U / R1, I2 = U / R2, ans = Math.round((I1 + I2) * 1000) / 1000;
    return numQ(rng, name + '在' + place + '把 ' + R1 + ' Ω 与 ' + R2 + ' Ω 并联在 ' + U + ' V 电源上，干路电流约（　）A。（保留三位小数）',
      ans, [Math.round(Math.abs(I1 - I2) * 1000) / 1000, Math.round(U / (R1 + R2) * 1000) / 1000, Math.round(I1 * 1000) / 1000, Math.round((I1 + I2) * 2 * 1000) / 1000].filter((v) => Math.abs(v - ans) > 0.001),
      '并联各支路电压都是 ' + U + ' V，支路电流 ' + U + '/' + R1 + ' 与 ' + U + '/' + R2 + '，干路电流为两者之和≈' + fmt(ans) + ' A。',
      board4('①支路电压均为 ' + U + ' V', '②I₁=U/R₁，I₂=U/R₂', '③干路=I₁+I₂', '④约 ' + fmt(ans) + ' A'));
  },
  // 6 热量（比热容 / 混合温度）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    if (ri(rng, 0, 1) === 0) {
      const mat = pick(rng, [['水', 4200], ['铝', 880], ['铁', 460], ['铜', 390], ['砂石', 920]]);
      const m = ri(rng, 2, 50) / 10, dt = ri(rng, 5, 60);
      const Q = mat[1] * m * dt;
      return numQ(rng, name + '在' + place + '加热 ' + fmt(m) + ' kg 的' + mat[0] + '（比热容 ' + mat[1] + ' J/(kg·℃)），温度升高 ' + dt + ' ℃，吸收的热量是（　）J。',
        Q, [mat[1] * m, mat[1] * dt, Q / 2, Q * 2].filter((v) => Math.abs(v - Q) > 0.01),
        'Q=cmΔt=' + mat[1] + '×' + fmt(m) + '×' + dt + '=' + fmt(Q) + ' J。质量、比热容、温度变化三者都要乘。',
        board4('①Q=cmΔt', '②' + mat[1] + '×' + fmt(m) + '×' + dt, '③Q=' + fmt(Q) + ' J', '④Δt 是变化量'));
    }
    const m1 = ri(rng, 2, 30) / 10, t1 = ri(rng, 50, 95), m2 = ri(rng, 2, 30) / 10, t2 = ri(rng, 5, 35);
    const t = (m1 * t1 + m2 * t2) / (m1 + m2), ans = Math.round(t * 10) / 10;
    return numQ(rng, name + '在' + place + '把 ' + fmt(m1) + ' kg、' + t1 + ' ℃ 的热水与 ' + fmt(m2) + ' kg、' + t2 + ' ℃ 的冷水混合（不计热量损失），混合后温度约（　）℃。（保留一位小数）',
      ans, [(t1 + t2) / 2, t1, t2, Math.round(t * 10) / 10 + 5].filter((v) => Math.abs(v - ans) > 0.05),
      '热水放热=冷水吸热，混合温度按质量加权：(' + fmt(m1) + '×' + t1 + '+' + fmt(m2) + '×' + t2 + ')÷(' + fmt(m1) + '+' + fmt(m2) + ')≈' + fmt(ans) + ' ℃。质量大的那份温度占权重高。',
      board4('①放热=吸热', '②按质量加权平均', '③约 ' + fmt(ans) + ' ℃', '④在两温度之间'));
  },
  // 7 光学反射折射
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    const mode = ri(rng, 0, sk === 2 ? 3 : 2);
    if (mode === 0) {
      const inc = ri(rng, 50, 850) / 10;
      return numQ(rng, name + '在' + place + '用平面镜反射光线：入射光线与镜面夹角 ' + fmt(inc) + '°，反射角是（　）°。',
        90 - inc, [inc, 180 - inc, 90 + inc, 45].filter((v) => v !== 90 - inc),
        '入射角是入射光线与法线的夹角=90°−' + fmt(inc) + '°=' + fmt(90 - inc) + '°，反射角等于入射角，也是 ' + fmt(90 - inc) + '°。注意不是与镜面的夹角。',
        board4('①入射角对法线量', '②90−' + fmt(inc) + '=' + fmt(90 - inc), '③反射角=入射角', '④得 ' + fmt(90 - inc) + '°'), '°');
    }
    if (mode === 1) {
      const d = ri(rng, 5, 60) / 10, move = ri(rng, 1, 30) / 10, toward = rng() < 0.5;
      const ans = Math.round((toward ? 2 * (d - move) : 2 * (d + move)) * 10) / 10;
      if (ans <= 0) return PHYSICS_GENS2[6](rng, lv, ctx);
      return numQ(rng, name + '在' + place + '站在平面镜前 ' + fmt(d) + ' m 处，然后向' + (toward ? '镜子走近' : '远离镜子') + ' ' + fmt(move) + ' m，此时他与镜中像的距离是（　）m。',
        ans, [Math.round(d * 2 * 10) / 10, Math.round((d - move) * 10) / 10, Math.round((d + move) * 10) / 10, Math.round(ans * 2 * 10) / 10].filter((v) => Math.abs(v - ans) > 0.01),
        '像距等于物距。移动后物距=' + fmt(d) + (toward ? '−' : '+') + fmt(move) + '=' + fmt(toward ? d - move : d + move) + ' m，人与像距离是物距的 2 倍=' + fmt(ans) + ' m。',
        board4('①像距=物距', '②新物距 ' + fmt(toward ? d - move : d + move) + ' m', '③人与像=2倍物距', '④得 ' + fmt(ans) + ' m'));
    }
    if (mode === 2) {
      const fromWater = rng() < 0.5;
      // 水/玻璃→空气入射角须小于临界角（约42°~49°），否则全反射无折射光线
      const ang = fromWater ? ri(rng, 100, 400) / 10 : ri(rng, 100, 800) / 10;
      return txtQ(name + '在' + place + '观察折射：光从' + (fromWater ? pick(rng, ['水中', '玻璃中']) + '斜射入空气' : '空气斜射入' + pick(rng, ['水中', '玻璃中'])) + '，入射角 ' + fmt(ang) + '°，折射角与入射角相比（　）',
        fromWater ? '折射角大于入射角' : '折射角小于入射角',
        ['折射角大于入射角', '折射角小于入射角', '折射角等于入射角', '没有折射光线'].filter((s) => s !== (fromWater ? '折射角大于入射角' : '折射角小于入射角')),
        '光从' + (fromWater ? '水（光密）进入空气（光疏），折射光线远离法线，折射角大于入射角' : '空气（光疏）进入水（光密），折射光线靠近法线，折射角小于入射角') + '。空气中的角总是较大。',
        board4('①判断光疏光密', '②空气中角较大', '③' + (fromWater ? '远离法线' : '靠近法线'), '④结论如上'));
    }
    const sinI = ri(rng, 31, 97) / 100, n = ri(rng, 121, 241) / 100;
    const sinR = Math.round(sinI / n * 1000) / 1000;
    return numQ(rng, '光从空气射入某介质，入射角正弦 sin i=' + sinI + '，测得折射角正弦 sin r=' + fmt(sinR) + '（' + name + '在' + place + '实验），该介质折射率约（　）。（保留两位小数）',
      Math.round(sinI / sinR * 100) / 100, [Math.round(sinR / sinI * 100) / 100, Math.round(sinI * sinR * 100) / 100, 1, Math.round(sinI / sinR * 200) / 100].filter((v) => Math.abs(v - sinI / sinR) > 0.01),
      '折射率 n=sin i/sin r=' + sinI + '÷' + fmt(sinR) + '≈' + fmt(Math.round(sinI / sinR * 100) / 100) + '。折射率大于 1。',
      board4('①n=sin i/sin r', '②' + sinI + '÷' + fmt(sinR), '③约 ' + fmt(Math.round(sinI / sinR * 100) / 100), '④n>1'));
  },
  // 8 声学（回声测距 / 波长频率 / 音调响度）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const t = ri(rng, 21, 899) / 100;
      return numQ(rng, name + '在' + place + '对着山崖喊话，' + fmt(t) + ' s 后听到回声（声速取 340 m/s），他距山崖（　）m。',
        170 * t, [340 * t, 85 * t, 340 / t, 170 * t + 34].filter((v) => Math.abs(v - 170 * t) > 0.01),
        '声音往返路程=340×' + fmt(t) + '=' + fmt(340 * t) + ' m，距离是它的一半=' + fmt(170 * t) + ' m。回声测距别忘除以 2。',
        board4('①往返 340×' + fmt(t), '②距离取一半', '③得 ' + fmt(170 * t) + ' m', '④除以2是关键'));
    }
    if (mode === 1) {
      const f = ri(rng, 50, 5000);
      const lam = 340 / f;
      return numQ(rng, name + '在' + place + '测得某声音频率 ' + f + ' Hz（声速 340 m/s），它的波长约（　）m。（保留三位小数）',
        Math.round(lam * 1000) / 1000, [Math.round(f / 340 * 1000) / 1000, Math.round(lam * 2 * 1000) / 1000, Math.round(lam / 2 * 1000) / 1000, f / 100].filter((v) => Math.abs(v - lam) > 0.001),
        '波长 λ=v/f=340÷' + f + '=' + fmt(Math.round(lam * 1000) / 1000) + ' m。频率越高波长越短。',
        board4('①λ=v/f', '②340÷' + f, '③得 ' + fmt(Math.round(lam * 1000) / 1000) + ' m', '④频率高波长短'));
    }
    const f1 = ri(rng, 100, 900), f2 = f1 + ri(rng, 50, 600), a1 = ri(rng, 30, 90), a2 = ri(rng, 30, 90);
    const askPitch = rng() < 0.5;
    return txtQ(name + '在' + place + '比较两个声音：甲频率 ' + f1 + ' Hz、振幅 ' + a1 + '；乙频率 ' + f2 + ' Hz、振幅 ' + a2 + '。' + (askPitch ? '音调更高的是（　）' : '响度更大的是（　）'),
      askPitch ? '乙' : (a1 > a2 ? '甲' : a2 > a1 ? '乙' : '一样大'),
      ['甲', '乙', '一样大', '无法判断'].filter((s) => s !== (askPitch ? '乙' : (a1 > a2 ? '甲' : a2 > a1 ? '乙' : '一样大'))),
      askPitch ? '音调由频率决定，乙频率 ' + f2 + ' Hz 更高，音调更高。与振幅无关。' : '响度由振幅决定，' + (a1 === a2 ? '两者振幅相同，响度一样大。' : (a1 > a2 ? '甲' : '乙') + '振幅更大，响度更大。') + '与频率无关。',
      board4('①音调看频率', '②响度看振幅', '③对比数据', '④得出结论'));
  },
  // 9 压强与浮力综合
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const m = dec1(rng, 5, 300), S = pick(rng, [0.01, 0.02, 0.025, 0.04, 0.05, 0.08, 0.1, 0.2, 0.25, 0.5]);
      const p = m * 10 / S;
      return numQ(rng, name + '在' + place + '把质量 ' + fmt(m) + ' kg 的箱子放在水平地面上，底面积 ' + S + ' m²（g取10 N/kg），箱子对地面的压强是（　）Pa。',
        Math.round(p), [Math.round(m / S), Math.round(p / 10), Math.round(p * 10), Math.round(m * 10 * S)].filter((v) => Math.abs(v - p) > 1),
        '压力 F=G=mg=' + fmt(m) + '×10=' + fmt(m * 10) + ' N，压强 p=F/S=' + fmt(m * 10) + '÷' + S + '=' + fmt(Math.round(p)) + ' Pa。',
        board4('①F=G=mg=' + fmt(m * 10) + ' N', '②p=F/S', '③得 ' + fmt(Math.round(p)) + ' Pa', '④面积单位 m²'));
    }
    if (mode === 1) {
      const depth = dec1(rng, 2, 120), rho = pick(rng, [1000, 1030, 800, 1200]);
      const p = rho * 10 * depth;
      return numQ(rng, name + '在' + place + '测液体压强：密度 ' + rho + ' kg/m³ 的液体中，深度 ' + fmt(depth) + ' m 处压强是（　）Pa。（g取10 N/kg）',
        Math.round(p), [Math.round(p / 10), Math.round(rho * depth), Math.round(p * 2), Math.round(rho * 10 / depth)].filter((v) => Math.abs(v - p) > 1),
        '液体压强 p=ρgh=' + rho + '×10×' + fmt(depth) + '=' + fmt(Math.round(p)) + ' Pa，只与密度和深度有关。',
        board4('①p=ρgh', '②' + rho + '×10×' + fmt(depth), '③得 ' + fmt(Math.round(p)) + ' Pa', '④与容器形状无关'));
    }
    const V = ri(rng, 100, 5000), rhoObj = pick(rng, [0.6, 0.8, 1.2, 1.5, 2.0, 2.7, 7.8]);
    const G = rhoObj * V / 100, F = V / 100;
    const sink = rhoObj > 1;
    return numQ(rng, '体积 ' + V + ' cm³、密度 ' + rhoObj + ' g/cm³ 的物块放入水中（' + name + '在' + place + '实验，g取10 N/kg），静止时受到的浮力是（　）N。',
      Math.round((sink ? F : G) * 100) / 100, [Math.round(G * 100) / 100, Math.round(F * 100) / 100, Math.round((G + F) * 100) / 100, Math.round(Math.abs(G - F) * 100) / 100].filter((v) => Math.abs(v - (sink ? F : G)) > 0.01),
      sink ? '物体密度大于水，下沉浸没，浮力=排开水的重力=' + fmt(Math.round(F * 100) / 100) + ' N，小于重力 ' + fmt(Math.round(G * 100) / 100) + ' N。'
        : '物体密度小于水，漂浮，浮力=重力=' + fmt(Math.round(G * 100) / 100) + ' N。',
      board4('①比较密度与水', '②' + (sink ? '下沉：F浮=ρ水gV' : '漂浮：F浮=G'), '③得 ' + fmt(Math.round((sink ? F : G) * 100) / 100) + ' N', '④先判浮沉再算'));
  },
  // 10 能量转化判断（带数值情境）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const m = dec1(rng, 2, 500), h = dec1(rng, 2, 100), v = ri(rng, 201, 3999) / 100, tm = ri(rng, 2, 360), tp = ri(rng, 15, 95);
    const item = pick(rng, [
      [name + '在' + place + '用 ' + tm + ' 秒把 ' + fmt(m) + ' kg 的箱子匀速举高 ' + fmt(h) + ' m，箱子的能量变化是（　）', '重力势能增加，动能不变', ['动能增加，势能不变', '机械能不变', '内能转化为势能']],
      ['质量 ' + fmt(m) + ' kg 的小球从 ' + fmt(h) + ' m 高处自由下落（不计空气阻力），下落过程中（　）', '重力势能转化为动能，机械能守恒', ['动能转化为势能', '机械能不断减小', '内能转化为动能']],
      [name + '在' + place + '骑车以 ' + fmt(v) + ' m/s 匀速下坡，需要捏闸减速，刹车片发热，这时主要发生的能量转化是（　）', '机械能转化为内能', ['内能转化为机械能', '电能转化为内能', '化学能转化为机械能']],
      ['电热水壶把 ' + fmt(m) + ' kg 水从 ' + tp + ' ℃ 加热到 100 ℃，用时 ' + tm + ' 秒，能量转化是（　）', '电能转化为内能', ['内能转化为电能', '机械能转化为内能', '化学能转化为电能']],
      [name + '在' + place + '用 ' + tm + ' W 太阳能电池板给 ' + fmt(v) + ' V 蓄电池充电 ' + tp + ' 分钟，能量转化是（　）', '太阳能转化为电能', ['电能转化为太阳能', '化学能转化为太阳能', '机械能转化为电能']],
      ['汽油机做功冲程中，' + tp * 10 + ' ℃ 高温燃气推动活塞（转速 ' + tm * 10 + ' 转/分），能量转化是（　）（' + name + '在' + place + '拆模型观察）', '内能转化为机械能', ['机械能转化为内能', '化学能直接转化为电能', '电能转化为机械能']],
      [name + '在' + place + '拉开弓把箭射出，箭离弦时速度约 ' + fmt(v) + ' m/s，能量转化是（　）', '弹性势能转化为动能', ['动能转化为弹性势能', '重力势能转化为内能', '化学能转化为动能']],
      ['水电站大坝高 ' + fmt(h) + ' m，每秒 ' + tm + ' m³ 水流冲击水轮机发电，能量转化顺序是（　）', '重力势能→动能→电能', ['电能→动能→势能', '内能→机械能→电能', '动能→势能→电能']],
    ]);
    return txtQ(item[0], item[1], item[2],
      '正确答案：' + item[1] + '。判断能量转化先看什么能量减少、什么能量增加。',
      board4('①找减少的能量', '②找增加的能量', '③写出转化方向', '④选：' + item[1]));
  },
  // 11 实验变量控制
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const mode = ri(rng, 0, 3);
    if (mode === 0) {
      const L1 = dec1(rng, 3, 12), L2 = L1 + dec1(rng, 2, 8), mass = ri(rng, 20, 200), ang = ri(rng, 3, 15);
      return txtQ(name + '在' + place + '探究单摆周期：两次实验摆球质量都是 ' + mass + ' g、摆角都是 ' + ang + '°，摆长分别为 ' + fmt(L1) + ' m 和 ' + fmt(L2) + ' m。这个实验探究的是周期与（　）的关系。',
        '摆长', ['摆球质量', '摆角', '摆球材料'],
        '控制变量法：只有摆长不同，质量和摆角都相同，所以探究周期与摆长的关系。',
        board4('①找相同的量：质量、摆角', '②找不同的量：摆长', '③不同的就是自变量', '④探究周期与摆长'));
    }
    if (mode === 1) {
      const F = ri(rng, 2, 30), s1 = pick(rng, ['木板', '棉布', '毛巾', '玻璃板']);
      let s2 = pick(rng, ['木板', '棉布', '毛巾', '玻璃板']); if (s2 === s1) s2 = '砂纸';
      return txtQ(name + '在' + place + '探究滑动摩擦力：同一木块分别在' + s1 + '和' + s2 + '上匀速拉动，测力计示数分别为 ' + F + ' N 和 ' + (F + ri(rng, 1, 8)) + ' N。两次实验改变的因素是（　）',
        '接触面粗糙程度', ['压力大小', '木块质量', '拉动速度'],
        '木块相同所以压力相同，改变的是接触面材料即粗糙程度，摩擦力不同说明摩擦力与粗糙程度有关。',
        board4('①同一木块→压力相同', '②接触面不同', '③自变量是粗糙程度', '④结论与之相关'));
    }
    if (mode === 2) {
      const len = ri(rng, 20, 100), area = pick(rng, [0.5, 1, 1.5, 2]);
      return txtQ(name + '在' + place + '探究导体电阻：取材料相同、长度都是 ' + len + ' cm 的两根导线，横截面积分别为 ' + area + ' mm² 和 ' + (area * 2) + ' mm²，接入同一电路比较电流。探究的是电阻与（　）的关系。',
        '横截面积', ['材料', '长度', '温度'],
        '材料和长度相同，只有横截面积不同，所以探究电阻与横截面积的关系：面积越大电阻越小。',
        board4('①相同：材料、长度', '②不同：横截面积', '③自变量是面积', '④面积大电阻小'));
    }
    const t1 = ri(rng, 20, 40), t2 = t1 + ri(rng, 10, 40), vol = ri(rng, 50, 300);
    return txtQ(name + '在' + place + '探究蒸发快慢：两杯 ' + vol + ' mL 水放在相同通风处，一杯 ' + t1 + ' ℃、一杯 ' + t2 + ' ℃，观察哪杯先蒸发完。控制相同的因素不包括（　）',
      '水的温度', ['水的体积', '通风情况', '液面面积'],
      '实验改变的是温度，所以温度是自变量不是控制量；体积、通风、液面面积都要相同。',
      board4('①自变量：温度', '②其余条件相同', '③控制量不含温度', '④选水的温度'));
  },
  // 12 功、功率与机械效率
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const F = ri(rng, 10, 900), s = dec1(rng, 2, 80), t = ri(rng, 2, 60);
      const W = F * s, P = W / t, ans = Math.round(P * 100) / 100;
      return numQ(rng, name + '在' + place + '用 ' + F + ' N 的水平推力把箱子匀速推行 ' + fmt(s) + ' m，用时 ' + t + ' s，推力的功率约（　）W。（保留两位小数）',
        ans, [Math.round(W * 100) / 100, Math.round(F / t * 100) / 100, Math.round(P * 2 * 100) / 100, F * t].filter((v) => Math.abs(v - ans) > 0.01),
        '功 W=Fs=' + F + '×' + fmt(s) + '=' + fmt(W) + ' J，功率 P=W/t=' + fmt(W) + '÷' + t + '≈' + fmt(ans) + ' W。',
        board4('①W=Fs=' + fmt(W) + ' J', '②P=W/t', '③约 ' + fmt(ans) + ' W', '④功率表示做功快慢'));
    }
    if (mode === 1) {
      const m = ri(rng, 20, 500), h = dec1(rng, 2, 60), t = ri(rng, 3, 90);
      const P = m * 10 * h / t, ans = Math.round(P * 100) / 100;
      return numQ(rng, name + '在' + place + '把 ' + m + ' kg 的货物匀速提升 ' + fmt(h) + ' m，用时 ' + t + ' s（g取10 N/kg），提升货物的功率约（　）W。（保留两位小数）',
        ans, [Math.round(m * h / t * 100) / 100, Math.round(m * 10 * h * 100) / 100, Math.round(P * 10 * 100) / 100, Math.round(P / 2 * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        '有用功 W=Gh=mgh=' + m + '×10×' + fmt(h) + '=' + fmt(m * 10 * h) + ' J，功率=' + fmt(m * 10 * h) + '÷' + t + '≈' + fmt(ans) + ' W。',
        board4('①W=mgh=' + fmt(m * 10 * h) + ' J', '②P=W/t', '③约 ' + fmt(ans) + ' W', '④别漏 g'));
    }
    const useful = ri(rng, 100, 5000), extra = ri(rng, 20, 2000);
    const eta = useful / (useful + extra) * 100, ans = Math.round(eta * 10) / 10;
    return numQ(rng, name + '在' + place + '用机械做功：有用功 ' + useful + ' J，额外功 ' + extra + ' J，这台机械的机械效率约（　）%。（保留一位小数）',
      ans, [Math.round(extra / (useful + extra) * 1000) / 10, Math.round(useful / extra * 1000) / 10, 100, Math.round((100 - eta) * 10) / 10].filter((v) => Math.abs(v - ans) > 0.05),
      '总功=有用功+额外功=' + (useful + extra) + ' J，效率=' + useful + '÷' + (useful + extra) + '≈' + fmt(ans) + '%。效率必小于 100%。',
      board4('①总功 ' + (useful + extra) + ' J', '②效率=有用/总', '③约 ' + fmt(ans) + '%', '④小于100%'));
  },
];

// ================= 化学（12 个模板） =================
// 元素表：[原子序数, 名称, 符号, 相对原子质量(取整)]
const ELEMENTS = [
  [1, '氢', 'H', 1], [2, '氦', 'He', 4], [3, '锂', 'Li', 7], [4, '铍', 'Be', 9], [5, '硼', 'B', 11],
  [6, '碳', 'C', 12], [7, '氮', 'N', 14], [8, '氧', 'O', 16], [9, '氟', 'F', 19], [10, '氖', 'Ne', 20],
  [11, '钠', 'Na', 23], [12, '镁', 'Mg', 24], [13, '铝', 'Al', 27], [14, '硅', 'Si', 28], [15, '磷', 'P', 31],
  [16, '硫', 'S', 32], [17, '氯', 'Cl', 35], [18, '氩', 'Ar', 40], [19, '钾', 'K', 39], [20, '钙', 'Ca', 40],
  [26, '铁', 'Fe', 56], [29, '铜', 'Cu', 64], [30, '锌', 'Zn', 65], [47, '银', 'Ag', 108], [53, '碘', 'I', 127],
  [56, '钡', 'Ba', 137], [79, '金', 'Au', 197], [80, '汞', 'Hg', 201], [82, '铅', 'Pb', 207],
];
const CHEM_GENS2 = [
  // 1 元素符号进阶（质子数/中子数/电子数定元素）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const el = pick(rng, ELEMENTS), Z = el[0];
    const neutrons = Math.max(0, Math.round(el[3] - Z) + ri(rng, -2, 4));
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const others = shuffle(rng, ELEMENTS.filter((e) => e[2] !== el[2])).slice(0, 4).map((e) => e[2]);
      return txtQ(name + '在' + place + '分析原子：某原子质子数 ' + Z + '、中子数 ' + neutrons + '，该元素的元素符号是（　）',
        el[2], others,
        '质子数决定元素种类，质子数 ' + Z + ' 是' + el[1] + '元素，符号 ' + el[2] + '。中子数不同只是同位素。',
        board4('①质子数=' + Z, '②对应' + el[1] + '元素', '③符号 ' + el[2], '④中子数不决定元素'));
    }
    if (mode === 1) {
      const charge = pick(rng, [-2, -1, 1, 2, 3]);
      const electrons = Z - charge;
      if (electrons <= 0) return CHEM_GENS2[0](rng, lv, ctx);
      return numQ(rng, '某离子由质子数 ' + Z + ' 的原子形成，带 ' + Math.abs(charge) + ' 个单位' + (charge > 0 ? '正' : '负') + '电荷（' + name + '在' + place + '记录），该离子的核外电子数是（　）',
        electrons, [Z, Z + charge, Z + neutrons, Math.abs(charge)].filter((v) => v !== electrons),
        '阳离子失电子、阴离子得电子。电子数=质子数−电荷数=' + Z + '−(' + charge + ')=' + electrons + '。',
        board4('①电子数=质子数−电荷数', '②' + Z + '−(' + charge + ')', '③得 ' + electrons, '④正电荷表示失电子'));
    }
    const others = shuffle(rng, ELEMENTS.filter((e) => e[1] !== el[1])).slice(0, 4).map((e) => e[1] + '元素');
    return txtQ(name + '在' + place + '查周期表：原子序数 ' + Z + '、相对原子质量约 ' + el[3] + '、常见同位素中子数约 ' + Math.max(0, Math.round(el[3]) - Z) + ' 的元素是（　）（样品 ' + dec1(rng, 2, 90) + ' g）',
      el[1] + '元素', others,
      '原子序数=' + Z + ' 的是' + el[1] + '元素，符号 ' + el[2] + '，相对原子质量约 ' + el[3] + '。',
      board4('①原子序数=' + Z, '②查周期表位置', '③' + el[1] + '元素 ' + el[2], '④序数=质子数'));
  },
  // 2 化合价（由化学式反推 / 含氧酸中中心元素）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    if (ri(rng, 0, 1) === 0) {
      const acid = pick(rng, [['硫酸', 'H₂SO₄', 2, '硫', 4], ['硝酸', 'HNO₃', 1, '氮', 3], ['磷酸', 'H₃PO₄', 3, '磷', 4], ['碳酸', 'H₂CO₃', 2, '碳', 3], ['高氯酸', 'HClO₄', 1, '氯', 4], ['硅酸', 'H₂SiO₃', 2, '硅', 3], ['亚硫酸', 'H₂SO₃', 2, '硫', 3], ['亚硝酸', 'HNO₂', 1, '氮', 2]]);
      const a = acid[2], b = acid[4], center = [acid[3]];
      const v = 2 * b - a;
      const formula = acid[1];
      return numQ(rng, name + '在' + place + '计算化合价：' + ri(rng, 5, 500) + ' g ' + acid[0] + '（' + formula + '）中氢显 +1 价、氧显 −2 价，' + center[0] + '元素的化合价是（　）价。',
        v, [-v, 2 * b + a, b - a, v + 2].filter((x) => x !== v),
        '化合物中正负化合价代数和为零：' + a + '×(+1)+x+' + b + '×(−2)=0，解得 x=+' + v + '。',
        board4('①代数和为零', '②' + a + '+x−' + (2 * b) + '=0', '③x=+' + v, '④氧通常 −2 价'));
    }
    const metal = pick(rng, [['钠', 'Na', 1], ['钾', 'K', 1], ['镁', 'Mg', 2], ['钙', 'Ca', 2], ['锌', 'Zn', 2], ['铝', 'Al', 3], ['铁', 'Fe', 3], ['铜', 'Cu', 2]]);
    const non = pick(rng, [['氧', 'O', 2], ['氯', 'Cl', 1], ['硫', 'S', 2], ['氟', 'F', 1]]);
    let u = metal[2], w = non[2];
    while (w) { const t = u % w; u = w; w = t; }
    const subM = non[2] / u, subN = metal[2] / u;
    const formula = metal[1] + (subM === 1 ? '' : subM) + non[1] + (subN === 1 ? '' : subN);
    const coeff = ri(rng, 2, 40);
    return numQ(rng, name + '在' + place + '称取 ' + coeff + ' 份 ' + formula + ' 样品分析：已知' + non[0] + '显 −' + non[2] + ' 价，' + metal[0] + '元素的化合价是（　）价。',
      metal[2], [non[2], metal[2] + 1, Math.abs(metal[2] - 1) || 4, subM].filter((x) => x !== metal[2]),
      '设' + metal[0] + '化合价为 x：' + subM + 'x+' + subN + '×(−' + non[2] + ')=0，x=+' + metal[2] + '。份数 ' + coeff + ' 不影响化合价。',
      board4('①代数和为零', '②' + subM + 'x=' + (subN * non[2]), '③x=+' + metal[2], '④与样品份数无关'));
  },
  // 3 化学式书写（真实化合物白名单，由样品中两元素质量反推最简式）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    // [化学式, 元素A名, A符号, A相对原子质量, A个数, 元素B名, B符号, B相对原子质量, B个数]
    const COMPOUNDS = [
      ['H₂O', '氢', 'H', 1, 2, '氧', 'O', 16, 1], ['CO₂', '碳', 'C', 12, 1, '氧', 'O', 16, 2],
      ['CO', '碳', 'C', 12, 1, '氧', 'O', 16, 1], ['SO₂', '硫', 'S', 32, 1, '氧', 'O', 16, 2],
      ['MgO', '镁', 'Mg', 24, 1, '氧', 'O', 16, 1], ['CaO', '钙', 'Ca', 40, 1, '氧', 'O', 16, 1],
      ['CuO', '铜', 'Cu', 64, 1, '氧', 'O', 16, 1], ['Fe₂O₃', '铁', 'Fe', 56, 2, '氧', 'O', 16, 3],
      ['Al₂O₃', '铝', 'Al', 27, 2, '氧', 'O', 16, 3], ['NaCl', '钠', 'Na', 23, 1, '氯', 'Cl', 35.5, 1],
      ['KCl', '钾', 'K', 39, 1, '氯', 'Cl', 35.5, 1], ['CaCl₂', '钙', 'Ca', 40, 1, '氯', 'Cl', 35.5, 2],
      ['ZnS', '锌', 'Zn', 65, 1, '硫', 'S', 32, 1], ['HCl', '氢', 'H', 1, 1, '氯', 'Cl', 35.5, 1],
      ['NH₃', '氮', 'N', 14, 1, '氢', 'H', 1, 3], ['CH₄', '碳', 'C', 12, 1, '氢', 'H', 1, 4],
      ['SiO₂', '硅', 'Si', 28, 1, '氧', 'O', 16, 2], ['H₂S', '氢', 'H', 1, 2, '硫', 'S', 32, 1],
      ['FeS', '铁', 'Fe', 56, 1, '硫', 'S', 32, 1], ['MgCl₂', '镁', 'Mg', 24, 1, '氯', 'Cl', 35.5, 2],
    ];
    const c = pick(rng, COMPOUNDS), k = ri(rng, 1, 60);
    const massA = c[4] * c[3] * k, massB = c[8] * c[7] * k;
    const sub = (n) => n === 1 ? '' : '₂₃₄'[n - 2] || n;
    const wrongs = [...new Set([
      c[2] + sub(c[8]) + c[6] + sub(c[4]),
      c[2] + sub(c[4] + 1) + c[6] + sub(c[8]),
      c[2] + sub(c[4]) + c[6] + sub(c[8] + 1),
      c[6] + sub(c[8]) + c[2] + sub(c[4]),
      c[2] + c[6],
    ])].filter((x) => x !== c[0]);
    return txtQ(name + '在' + place + '分析化合物样品：它只含' + c[1] + '、' + c[5] + '两种元素（相对原子质量 ' + c[1] + '=' + c[3] + '、' + c[5] + '=' + c[7] + '），样品中' + c[1] + '元素质量 ' + fmt(massA) + ' g、' + c[5] + '元素质量 ' + fmt(massB) + ' g，该化合物的最简化学式是（　）',
      c[0], wrongs,
      '原子个数比=(' + fmt(massA) + '÷' + c[3] + '):(' + fmt(massB) + '÷' + c[7] + ')=' + c[4] + ':' + c[8] + '，最简化学式 ' + c[0] + '。质量先除以相对原子质量换成个数比。',
      board4('①质量÷相对原子质量', '②个数比 ' + c[4] + ':' + c[8], '③写化学式 ' + c[0], '④下标化最简比'));
  },
  // 4 方程式配平系数（烃燃烧 / 金属与酸 / 氨合成计量）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const x = ri(rng, 1, 8), y = x === 1 ? 4 : pick(rng, [2 * x + 2, 2 * x, 2 * x - 2]); // 烷/烯/炔，氢数化学上可能
      const moles = ri(rng, 1, 20) / 2, o2 = moles * (x + y / 4);
      return numQ(rng, name + '在' + place + '配平燃烧方程式：C' + (x === 1 ? '' : x) + 'H' + y + ' + O₂ → CO₂ + H₂O，' + fmt(moles) + ' mol C' + (x === 1 ? '' : x) + 'H' + y + ' 完全燃烧需要 O₂（　）mol。',
        o2, [moles * (x + y / 2), moles * x, moles * y / 4, o2 + moles].filter((v) => Math.abs(v - o2) > 0.01),
        '每 1 mol 生成 ' + x + ' mol CO₂ 和 ' + (y / 2) + ' mol H₂O，需 O₂ ' + fmt(x + y / 4) + ' mol；' + fmt(moles) + ' mol 共需 ' + fmt(o2) + ' mol。',
        board4('①CO₂ 系数 ' + x, '②H₂O 系数 ' + (y / 2), '③每 mol 需 O₂ ' + fmt(x + y / 4), '④乘 ' + fmt(moles) + ' 得 ' + fmt(o2)));
    }
    if (mode === 1) {
      const metal = pick(rng, [['锌', 'Zn', 2], ['铁', 'Fe', 2], ['镁', 'Mg', 2], ['铝', 'Al', 3], ['钠', 'Na', 1], ['钾', 'K', 1], ['钙', 'Ca', 2]]);
      const mol = ri(rng, 4, 120) / 4;
      const h2 = mol * metal[2] / 2;
      return numQ(rng, name + '在' + place + '把 ' + fmt(mol) + ' mol ' + metal[0] + '（' + metal[1] + '，反应后显 +' + metal[2] + ' 价）投入足量稀盐酸，生成的氢气是（　）mol。',
        h2, [mol * metal[2], mol, mol / 2, h2 + 1].filter((v) => Math.abs(v - h2) > 0.01),
        '每摩尔' + metal[0] + '失去 ' + metal[2] + ' mol 电子，生成 ' + (metal[2] / 2) + ' mol H₂；' + fmt(mol) + ' mol 共生成 ' + fmt(h2) + ' mol。',
        board4('①' + metal[0] + '显 +' + metal[2] + ' 价', '②每 mol 产 H₂ ' + (metal[2] / 2) + ' mol', '③乘 ' + mol, '④得 ' + fmt(h2) + ' mol'));
    }
    const n2 = ri(rng, 3, 160) / 2;
    return numQ(rng, '合成氨反应 N₂ + 3H₂ → 2NH₃（' + name + '在' + place + '模拟）：' + fmt(n2) + ' mol N₂ 完全反应，需要 H₂（　）mol。',
      3 * n2, [n2, 2 * n2, 3 * n2 + 2, n2 / 3].filter((v) => v !== 3 * n2),
      '系数比 N₂:H₂=1:3，' + fmt(n2) + ' mol N₂ 需要 ' + fmt(3 * n2) + ' mol H₂。物质的量之比等于系数之比。',
      board4('①系数比 1:3', '②' + fmt(n2) + '×3', '③需要 ' + fmt(3 * n2) + ' mol', '④量比=系数比'));
  },
  // 5 溶液稀释与配制
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const soluteName = pick(rng, ['食盐', '蔗糖', '硫酸铜', '硝酸钾', '氢氧化钠']);
    const cap = { '食盐': 25, '蔗糖': 60, '硫酸铜': 18, '硝酸钾': 22, '氢氧化钠': 40 }[soluteName]; // 不超过室温溶解上限
    if (mode === 0) {
      const total = ri(rng, 5, 200) * 10, pct = ri(rng, 3, cap);
      const solute = total * pct / 100;
      return numQ(rng, name + '在' + place + '配制 ' + total + ' g 质量分数 ' + pct + '% 的' + soluteName + '溶液，需要' + soluteName + '（　）g。',
        solute, [total - solute, total * pct / 10, solute * 2, pct].filter((v) => Math.abs(v - solute) > 0.01),
        '溶质质量=溶液质量×质量分数=' + total + '×' + pct + '%=' + fmt(solute) + ' g，其余为水 ' + fmt(total - solute) + ' g。',
        board4('①溶质=溶液×分数', '②' + total + '×' + pct + '%', '③得 ' + fmt(solute) + ' g', '④水=溶液−溶质'));
    }
    if (mode === 1) {
      const m1 = ri(rng, 2, 100) * 10, p1 = pick(rng, [10, 15, 20, 25, 30, 40, 50, 60].filter((p) => p <= cap));
      const p2 = pick(rng, [5, 10, 15, 20].filter((p) => p < p1));
      const m2 = m1 * p1 / p2, add = m2 - m1;
      return numQ(rng, name + '在' + place + '把 ' + m1 + ' g 质量分数 ' + p1 + '% 的' + soluteName + '溶液稀释到 ' + p2 + '%，需要加水（　）g。',
        add, [m2, m1, add / 2, m2 + m1].filter((v) => Math.abs(v - add) > 0.01),
        '稀释前后溶质不变：溶质=' + m1 + '×' + p1 + '%=' + fmt(m1 * p1 / 100) + ' g；稀释后溶液=' + fmt(m1 * p1 / 100) + '÷' + p2 + '%=' + fmt(m2) + ' g，加水 ' + fmt(m2) + '−' + m1 + '=' + fmt(add) + ' g。',
        board4('①溶质不变 ' + fmt(m1 * p1 / 100) + ' g', '②新溶液 ' + fmt(m2) + ' g', '③减原溶液', '④加水 ' + fmt(add) + ' g'));
    }
    const water = ri(rng, 20, 800), pct = pick(rng, [5, 10, 15, 20, 25, 30, 40].filter((p) => p <= cap));
    const solute = water * pct / (100 - pct);
    return numQ(rng, name + '在' + place + '用 ' + water + ' g 水配制质量分数 ' + pct + '% 的' + soluteName + '溶液，需要溶解' + soluteName + '约（　）g。（保留一位小数）',
      Math.round(solute * 10) / 10, [water * pct / 100, Math.round(solute * 2 * 10) / 10, water - solute, pct * 2].filter((v) => Math.abs(v - solute) > 0.05),
      '设溶质 x 克：x÷(x+' + water + ')=' + pct + '%，解得 x≈' + fmt(Math.round(solute * 10) / 10) + ' g。分母是溶液不是水。',
      board4('①设溶质 x', '②x/(x+' + water + ')=' + pct + '%', '③解方程', '④约 ' + fmt(Math.round(solute * 10) / 10) + ' g'));
  },
  // 6 酸碱盐判断（pH / 指示剂 / 中和后酸碱性）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const subRange = pick(rng, [['雨水', 40, 65], ['土壤浸出液', 50, 85], ['饮料', 25, 45], ['洗涤液', 80, 120], ['河水', 65, 85], ['胃液稀释液', 15, 40]]);
      const sub = subRange[0], ph = ri(rng, subRange[1], subRange[2]) / 10;
      const nature = ph < 7 ? '酸性' : ph > 7 ? '碱性' : '中性';
      return txtQ(name + '在' + place + '测得某' + sub + '的 pH=' + fmt(ph) + '，该溶液呈（　）',
        nature, ['酸性', '碱性', '中性', '无法判断'].filter((s) => s !== nature),
        'pH<7 酸性、=7 中性、>7 碱性。pH=' + fmt(ph) + '，呈' + nature + '。pH 越小酸性越强。',
        board4('①pH 与 7 比较', '②' + fmt(ph) + (ph < 7 ? '<7' : ph > 7 ? '>7' : '=7'), '③呈' + nature, '④pH 越小酸性越强'));
    }
    if (mode === 1) {
      const indicator = pick(rng, ['紫色石蕊溶液', '无色酚酞溶液']);
      // 避开变色过渡区：石蕊红≤4.5/蓝≥8.5，酚酞红≥10/无色≤8
      const ph = indicator.indexOf('石蕊') >= 0 ? pick(rng, [ri(rng, 10, 45), 70, ri(rng, 85, 135)]) / 10
        : pick(rng, [ri(rng, 10, 80), ri(rng, 100, 135)]) / 10;
      let color;
      if (indicator.indexOf('石蕊') >= 0) color = ph <= 4.5 ? '红色' : ph >= 8.5 ? '蓝色' : '紫色';
      else color = ph >= 10 ? '红色' : '无色';
      return txtQ(name + '在' + place + '向 ' + ri(rng, 5, 200) + ' mL pH=' + fmt(ph) + ' 的溶液中滴入' + indicator + '，溶液显（　）',
        color, ['红色', '蓝色', '紫色', '无色'].filter((s) => s !== color),
        indicator.indexOf('石蕊') >= 0
          ? '石蕊遇酸变红、遇碱变蓝、中性紫色。pH=' + fmt(ph) + ' 呈' + (ph < 7 ? '酸' : ph > 7 ? '碱' : '中') + '性，显' + color + '。'
          : '酚酞在 pH≥10 时变红、pH≤8 时无色。pH=' + fmt(ph) + (ph >= 10 ? '，显红色。' : '，无色。'),
        board4('①由 pH 判酸碱性', '②回忆指示剂变色', '③显' + color, '④酚酞只遇碱变红'));
    }
    const acidVol = ri(rng, 21, 179) / 2, baseVol = ri(rng, 21, 179) / 2;
    const result = acidVol > baseVol ? '酸性（酸过量）' : baseVol > acidVol ? '碱性（碱过量）' : '中性（恰好完全反应）';
    return txtQ(name + '在' + place + '做中和实验：' + acidVol + ' mL 盐酸与 ' + baseVol + ' mL 浓度相同的氢氧化钠溶液混合，充分反应后溶液呈（　）',
      result, ['酸性（酸过量）', '碱性（碱过量）', '中性（恰好完全反应）', '无法判断'].filter((s) => s !== result),
      '同浓度时体积大者过量：盐酸 ' + acidVol + ' mL、氢氧化钠 ' + baseVol + ' mL，' + (acidVol === baseVol ? '恰好完全反应呈中性。' : (acidVol > baseVol ? '酸过量呈酸性。' : '碱过量呈碱性。')),
      board4('①同浓度比体积', '②大者过量', '③判酸碱性', '④' + result));
  },
  // 7 金属活动性应用
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    // 活动性由强到弱
    const metals = [['钾', 'K'], ['钙', 'Ca'], ['钠', 'Na'], ['镁', 'Mg'], ['铝', 'Al'], ['锌', 'Zn'], ['铁', 'Fe'], ['锡', 'Sn'], ['铅', 'Pb'], ['铜', 'Cu'], ['汞', 'Hg'], ['银', 'Ag'], ['金', 'Au']];
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const i = ri(rng, 3, 12); let j = ri(rng, 3, 12);
      if (j === i || j === 8) j = (j + 3) % 10 + 3; // 同种金属/硫酸铅难溶不作盐溶液
      if (j === i) j = i === 12 ? 3 : i + 1;
      const M = metals[i], salt = metals[j];
      const reacts = i < j;
      const temp = ri(rng, 15, 40), mins = ri(rng, 2, 30);
      return txtQ(name + '在' + place + '把' + M[0] + '片放入硫酸' + salt[0] + '溶液中，' + temp + ' ℃ 下观察 ' + mins + ' 分钟。下列现象正确的是（　）',
        reacts ? M[0] + '表面有' + salt[0] + '析出，发生置换反应' : '无明显现象，不发生反应',
        [M[0] + '表面有' + salt[0] + '析出，发生置换反应', '无明显现象，不发生反应', '产生大量氢气', '溶液立刻变成无色'].filter((s) => s !== (reacts ? M[0] + '表面有' + salt[0] + '析出，发生置换反应' : '无明显现象，不发生反应')),
        '金属活动性：' + M[0] + (reacts ? '比' + salt[0] + '强，能把' + salt[0] + '从其盐溶液中置换出来。' : '比' + salt[0] + '弱，不能置换，无明显现象。') + '活动性顺序中靠前的金属能置换靠后的。',
        board4('①回忆活动性顺序', '②' + M[0] + (reacts ? '在' + salt[0] + '前' : '在' + salt[0] + '后'), '③' + (reacts ? '能置换' : '不能置换'), '④前置换后'));
    }
    if (mode === 1) {
      const idx = shuffle(rng, [3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, 3).sort((a, b) => a - b);
      const trio = shuffle(rng, idx.map((i) => metals[i]));
      const ans = idx.map((i) => metals[i][0]).join(' > ');
      const wrongs = [
        idx.slice().reverse().map((i) => metals[i][0]).join(' > '),
        [metals[idx[1]][0], metals[idx[0]][0], metals[idx[2]][0]].join(' > '),
        [metals[idx[0]][0], metals[idx[2]][0], metals[idx[1]][0]].join(' > '),
      ];
      return txtQ(name + '在' + place + '比较' + trio.map((m) => m[0]).join('、') + '三种金属（各取 ' + dec1(rng, 2, 60) + ' g 样品）的活动性，由强到弱的顺序是（　）',
        ans, wrongs,
        '金属活动性顺序中 ' + ans + '。越靠前越活泼，越容易与酸反应、置换其他金属。',
        board4('①回忆顺序表', '②定位三种金属', '③由强到弱排列', '④' + ans));
    }
    const i = ri(rng, 3, 7), M = metals[i]; // 铅与稀硫酸因硫酸铅覆盖停滞，不入选
    const mass = dec1(rng, 5, 100), acidVol = ri(rng, 20, 200);
    return txtQ(name + '在' + place + '把 ' + fmt(mass) + ' g ' + M[0] + '放入 ' + acidVol + ' mL 稀硫酸中。下列说法正确的是（　）',
      M[0] + '在氢前，能与稀硫酸反应放出氢气',
      [M[0] + '在氢前，能与稀硫酸反应放出氢气', M[0] + '在氢后，不能与稀硫酸反应', '反应生成氧气', '金属质量越大反应越慢'],
      M[0] + '在金属活动性顺序中位于氢之前，能置换出酸中的氢，生成氢气。氢后金属如铜、银不能与稀硫酸反应。',
      board4('①' + M[0] + '在氢前', '②能置换酸中氢', '③放出氢气', '④氢后金属不反应'));
  },
  // 8 气体检验
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const amount = dec1(rng, 2, 200), vol = ri(rng, 20, 500);
    const item = pick(rng, [
      [name + '在' + place + '用 ' + fmt(amount) + ' g 大理石与足量稀盐酸反应收集气体，检验该气体的方法是（　）', '通入澄清石灰水，变浑浊', ['用带火星木条，复燃', '点燃，发出淡蓝色火焰', '湿润红色石蕊试纸变蓝']],
      [name + '在' + place + '电解水收集到 ' + vol + ' mL 正极气体，检验它的方法是（　）', '带火星木条伸入，木条复燃', ['通入澄清石灰水变浑浊', '点燃有爆鸣声', '湿润蓝色石蕊试纸变红']],
      [name + '在' + place + '用锌和稀硫酸制取 ' + vol + ' mL 气体，检验它纯度的方法是（　）', '收集一试管点燃，听爆鸣声大小', ['通入石灰水看浑浊', '闻气味', '用湿润试纸测酸碱']],
      [name + '在' + place + '加热氯酸钾和二氧化锰混合物 ' + fmt(amount) + ' g 制气体，收集时应选用的方法是（　）', '排水法或向上排空气法', ['向下排空气法', '只能排水法', '只能排空气法']],
      [name + '在' + place + '收集一瓶无色气体，湿润的红色石蕊试纸伸入变蓝，该气体可能是（　）（共收集 ' + vol + ' mL）', '氨气', ['二氧化碳', '氧气', '氢气']],
      [name + '在' + place + '把燃着的木条伸入装有 ' + vol + ' mL 气体的集气瓶，木条熄灭且石灰水变浑浊，该气体是（　）', '二氧化碳', ['氧气', '氮气', '一氧化碳']],
    ]);
    return txtQ(item[0], item[1], item[2],
      '正确答案：' + item[1] + '。气体检验抓住特征性质：氧气助燃、二氧化碳使石灰水浑浊、氢气可燃、氨气使湿润红色石蕊变蓝。',
      board4('①先判断是什么气体', '②想特征检验法', '③排除其他气体的方法', '④选：' + item[1]));
  },
  // 9 物质分类（化学式生成 / 混合物组成）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    if (ri(rng, 0, 1) === 0) {
      const kind = pick(rng, ['氧化物', '酸', '碱', '盐']);
      let formula;
      if (kind === '氧化物') {
        formula = pick(rng, ['Fe₂O₃', 'Fe₃O₄', 'CuO', 'MgO', 'CaO', 'Al₂O₃', 'ZnO', 'CO₂', 'SO₂', 'P₂O₅', 'Na₂O', 'K₂O', 'MnO₂', 'H₂O']);
      } else if (kind === '酸') {
        const acid = pick(rng, ['HCl', 'H₂SO₄', 'HNO₃', 'H₂CO₃', 'H₃PO₄', 'CH₃COOH']);
        formula = acid;
      } else if (kind === '碱') {
        const el = pick(rng, [['钠', 'Na', 1], ['钾', 'K', 1], ['钙', 'Ca', 2], ['镁', 'Mg', 2], ['铜', 'Cu', 2], ['铁', 'Fe', 3], ['铝', 'Al', 3]]);
        formula = el[1] + (el[2] === 1 ? 'OH' : '(OH)' + el[2]);
      } else {
        const catP = pick(rng, [['Na', 1], ['K', 1], ['Ca', 2], ['Mg', 2], ['Cu', 2], ['Fe', 3], ['Zn', 2], ['NH₄', 1]]);
        const anP = pick(rng, [['Cl', 1], ['SO₄', 2], ['CO₃', 2], ['NO₃', 1]]);
        const cat = catP[0], an = anP[0];
        let gg = catP[1], ww = anP[1]; while (ww) { const tt = gg % ww; gg = ww; ww = tt; }
        const subC = anP[1] / gg, subA = catP[1] / gg; // 电荷平衡下标
        const catTxt = cat === 'NH₄' && subC > 1 ? '(NH₄)' + subC : cat + (subC === 1 ? '' : subC);
        formula = catTxt + (an.length > 2 && subA > 1 ? '(' + an + ')' + subA : an + (subA === 1 ? '' : subA));
      }
      const coeff = ri(rng, 1, 50);
      return txtQ(name + '在' + place + '整理药品：' + coeff + ' 瓶 ' + formula + ' 按物质类别属于（　）',
        kind, ['氧化物', '酸', '碱', '盐'].filter((s) => s !== kind),
        formula + ' 属于' + kind + '。分类看组成：氧化物是两种元素其一为氧；酸电离出氢离子；碱电离出氢氧根；盐由金属离子和酸根组成。',
        board4('①看化学式组成', '②对照四类定义', '③' + formula + ' 是' + kind, '④瓶数不影响类别'));
    }
    const a = ri(rng, 5, 400), b = ri(rng, 5, 400);
    const pair = pick(rng, [['氧气', '氮气'], ['食盐', '沙子'], ['水', '酒精'], ['铁粉', '铜粉'], ['二氧化碳', '一氧化碳']]);
    const pure = rng() < 0.3;
    const stem = pure
      ? name + '在' + place + '有一瓶 ' + a + ' g 蒸馏水（只含水一种物质），它属于（　）'
      : name + '在' + place + '把 ' + a + ' g ' + pair[0] + '与 ' + b + ' g ' + pair[1] + '混合均匀，该样品属于（　）';
    return txtQ(stem, pure ? '纯净物' : '混合物',
      (pure ? ['混合物', '单质', '溶液'] : ['纯净物', '单质', '化合物']), // 蒸馏水也是化合物，不能与纯净物同现
      pure ? '只含一种物质的是纯净物，蒸馏水是纯净物（也是化合物）。' : '由两种物质混合而成的是混合物，各成分保持原有性质。',
      board4('①数物质种类', '②一种→纯净物，多种→混合物', '③得出结论', '④单质化合物是纯净物的细分'));
  },
  // 10 摩尔进阶（高中）/ 质量守恒（初中）
  (rng, lv, ctx) => {
    const sk = SK(ctx), name = pick(rng, NAMES), place = pick(rng, PLACES); void lv;
    if (sk === 2) {
      const mode = ri(rng, 0, 2);
      if (mode === 0) {
        const n = dec1(rng, 2, 80) / 10, V = Math.round(n * 22.4 * 100) / 100;
        return numQ(rng, name + '在' + place + '收集气体：标准状况下 ' + fmt(n) + ' mol 某气体体积是（　）L。',
          V, [Math.round(n * 24.5 * 100) / 100, Math.round(n / 22.4 * 100) / 100, Math.round(V * 2 * 100) / 100, Math.round(n * 22.4 / 2 * 100) / 100].filter((v) => Math.abs(v - V) > 0.01),
          '标况气体摩尔体积 22.4 L/mol，V=' + fmt(n) + '×22.4=' + fmt(V) + ' L。注意条件是标准状况、对象是气体。',
          board4('①V=n×22.4', '②' + fmt(n) + '×22.4', '③得 ' + fmt(V) + ' L', '④标况气体才适用'));
      }
      if (mode === 1) {
        const c = dec1(rng, 1, 30) / 10, vol = ri(rng, 100, 2000);
        const n = c * vol / 1000;
        return numQ(rng, name + '在' + place + '配溶液：' + vol + ' mL 浓度 ' + fmt(c) + ' mol/L 的溶液中溶质的物质的量是（　）mol。',
          Math.round(n * 1000) / 1000, [Math.round(c * vol / 100 * 1000) / 1000, Math.round(c / vol * 100000) / 1000, Math.round(n * 2 * 1000) / 1000, c].filter((v) => Math.abs(v - n) > 0.001),
          'n=cV=' + fmt(c) + '×' + fmt(vol / 1000) + '=' + fmt(Math.round(n * 1000) / 1000) + ' mol。体积要化成升。',
          board4('①体积化升 ' + fmt(vol / 1000) + ' L', '②n=cV', '③得 ' + fmt(Math.round(n * 1000) / 1000) + ' mol', '④单位统一'));
      }
      const sub = pick(rng, [['水 H₂O', 18], ['二氧化碳 CO₂', 44], ['氧气 O₂', 32], ['氢氧化钠 NaOH', 40], ['硫酸 H₂SO₄', 98], ['碳酸钙 CaCO₃', 100]]);
      const n = dec1(rng, 2, 60) / 10, m = n * sub[1];
      return numQ(rng, name + '在' + place + '称量：' + fmt(n) + ' mol ' + sub[0] + '（摩尔质量 ' + sub[1] + ' g/mol）的质量是（　）g。',
        Math.round(m * 100) / 100, [Math.round(sub[1] / n * 100) / 100, Math.round(m * 2 * 100) / 100, sub[1], Math.round(m / 2 * 100) / 100].filter((v) => Math.abs(v - m) > 0.01),
        'm=nM=' + fmt(n) + '×' + sub[1] + '=' + fmt(Math.round(m * 100) / 100) + ' g。',
        board4('①m=nM', '②' + fmt(n) + '×' + sub[1], '③得 ' + fmt(Math.round(m * 100) / 100) + ' g', '④M 数值等于相对分子质量'));
    }
    const a = dec1(rng, 5, 300), b = dec1(rng, 5, 300), c = dec1(rng, 2, Math.max(3, Math.floor(a + b) - 2));
    const d = Math.round((a + b - c) * 10) / 10;
    return numQ(rng, name + '在' + place + '做质量守恒实验：' + fmt(a) + ' g A 与 ' + fmt(b) + ' g B 恰好完全反应，生成 ' + fmt(c) + ' g C 和（　）g D。',
      d, [Math.round((a + b + c) * 10) / 10, Math.round(Math.abs(a - b) * 10) / 10, Math.round(c * 10) / 10, Math.round((d + 10) * 10) / 10].filter((v) => Math.abs(v - d) > 0.01),
      '质量守恒：反应物总质量=生成物总质量，D=' + fmt(a) + '+' + fmt(b) + '−' + fmt(c) + '=' + fmt(d) + ' g。',
      board4('①反应物总 ' + fmt(a + b) + ' g', '②减 C 的 ' + fmt(c) + ' g', '③D=' + fmt(d) + ' g', '④质量守恒'));
  },
  // 11 化学方程式计算（由反应物质量求生成物）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const rxn = pick(rng, [
      ['碳酸钙高温分解 CaCO₃ → CaO + CO₂↑', '碳酸钙', 100, '二氧化碳', 44],
      ['碳酸钙高温分解 CaCO₃ → CaO + CO₂↑', '碳酸钙', 100, '氧化钙', 56],
      ['电解水 2H₂O → 2H₂↑ + O₂↑', '水', 36, '氧气', 32],
      ['电解水 2H₂O → 2H₂↑ + O₂↑', '水', 36, '氢气', 4],
      ['加热氯酸钾 2KClO₃ → 2KCl + 3O₂↑', '氯酸钾', 245, '氧气', 96],
      ['氢气燃烧 2H₂ + O₂ → 2H₂O', '氢气', 4, '水', 36],
      ['镁条燃烧 2Mg + O₂ → 2MgO', '镁', 48, '氧化镁', 80],
      ['铁在氧气中燃烧 3Fe + 2O₂ → Fe₃O₄', '铁', 168, '四氧化三铁', 232],
    ]);
    const k = ri(rng, 1, 240), given = rxn[2] * k, ans = rxn[4] * k;
    return numQ(rng, name + '在' + place + '做实验：' + rxn[0] + '。' + given + ' g ' + rxn[1] + '完全反应，生成' + rxn[3] + '（　）g。',
      ans, [given, ans * 2, Math.abs(given - ans), ans + rxn[4]].filter((v) => v !== ans),
      '按方程式质量比 ' + rxn[1] + ':' + rxn[3] + '=' + rxn[2] + ':' + rxn[4] + '，' + given + ' g ' + rxn[1] + '生成' + rxn[3] + ' ' + given + '×' + rxn[4] + '/' + rxn[2] + '=' + ans + ' g。',
      board4('①找质量比 ' + rxn[2] + ':' + rxn[4], '②设生成 x g', '③比例求解', '④x=' + ans + ' g'));
  },
  // 12 原子结构（质量数 / 同位素 / 相对原子质量）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const el = pick(rng, ELEMENTS), Z = el[0];
    const neutrons = Math.max(0, Math.round(el[3] - Z) + ri(rng, -2, 3));
    if (mode === 0) {
      return numQ(rng, name + '在' + place + pick(rng, ['查元素周期表', '做原子结构练习', '整理化学笔记', '参加化学竞赛辅导']) + '，分析' + el[1] + '原子：质子数 ' + Z + '、中子数 ' + neutrons + '，它的质量数是（　）',
        Z + neutrons, [Z, neutrons, Z + neutrons + Z, Math.abs(Z - neutrons)].filter((v) => v !== Z + neutrons),
        '质量数=质子数+中子数=' + Z + '+' + neutrons + '=' + (Z + neutrons) + '。电子质量忽略不计。',
        board4('①质量数=质子+中子', '②' + Z + '+' + neutrons, '③得 ' + (Z + neutrons), '④电子质量可忽略'));
    }
    if (mode === 1) {
      const n2 = neutrons + ri(rng, 1, 4);
      return txtQ(name + '在' + place + '比较两种原子：甲质子数 ' + Z + '、中子数 ' + neutrons + '；乙质子数 ' + Z + '、中子数 ' + n2 + '。甲和乙的关系是（　）',
        '同位素', ['同素异形体', '同一种原子', '不同元素', '同分异构体'],
        '质子数相同是同种元素，中子数不同，所以互为同位素。同位素化学性质几乎相同。',
        board4('①质子数相同→同元素', '②中子数不同', '③互为同位素', '④化学性质相近'));
    }
    const pct = pick(rng, [20, 25, 40, 50, 60, 75, 80]);
    const m1 = Z + neutrons, m2 = m1 + ri(rng, 1, 3);
    const avg = m1 * pct / 100 + m2 * (100 - pct) / 100;
    return numQ(rng, '某元素有两种同位素，质量数分别为 ' + m1 + ' 和 ' + m2 + '，丰度分别为 ' + pct + '% 和 ' + (100 - pct) + '%（' + name + '在' + place + '查表计算），该元素相对原子质量约（　）。（保留两位小数）',
      Math.round(avg * 100) / 100, [(m1 + m2) / 2, m1, m2, Math.round(avg * 100) / 100 + 1].filter((v) => Math.abs(v - avg) > 0.01),
      '相对原子质量按丰度加权平均：' + m1 + '×' + pct + '%+' + m2 + '×' + (100 - pct) + '%=' + fmt(Math.round(avg * 100) / 100) + '。',
      board4('①按丰度加权', '②' + m1 + '×' + pct + '%+' + m2 + '×' + (100 - pct) + '%', '③得 ' + fmt(Math.round(avg * 100) / 100), '④不是简单平均'));
  },
];

// ================= 生物（12 个模板） =================
const BIO_GENS2 = [
  // 1 细胞结构与功能匹配（带观察数据）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const size = dec1(rng, 2, 90), count = ri(rng, 2, 80);
    const plantCells = ['菠菜叶肉细胞', '蚕豆叶肉细胞', '黑藻叶细胞', '洋葱表皮细胞'];
    const allCells = plantCells.concat(['人口腔上皮细胞', '酵母菌细胞', '草履虫', '肌肉细胞', '神经细胞']);
    const item = pick(rng, [
      ['线粒体', '进行呼吸作用，释放能量', ['进行光合作用', '合成蛋白质', '储存遗传物质'], allCells],
      ['叶绿体', '进行光合作用，制造有机物', ['分解有机物释放能量', '控制物质进出', '合成蛋白质'], ['菠菜叶肉细胞', '蚕豆叶肉细胞', '黑藻叶细胞']],
      ['细胞核', '储存遗传物质，控制细胞活动', ['制造有机物', '释放能量', '起支持保护作用'], allCells],
      ['细胞膜', '控制物质进出细胞', ['储存遗传物质', '进行光合作用', '合成蛋白质'], allCells],
      ['核糖体', '合成蛋白质', ['释放能量', '储存水分', '进行光合作用'], allCells],
      ['液泡', '储存水分和营养物质', ['合成蛋白质', '控制遗传', '分解有机物'], plantCells.concat(['酵母菌细胞'])],
      ['细胞壁', '支持和保护细胞', ['控制物质进出', '释放能量', '储存遗传物质'], plantCells.concat(['酵母菌细胞'])],
    ]);
    const cell = pick(rng, item[3]);
    return txtQ(name + '在' + place + '用显微镜观察' + cell + '，看到约 ' + count + ' 个直径约 ' + fmt(size) + ' μm 的' + item[0] + '。' + item[0] + '的主要功能是（　）',
      item[1], item[2],
      item[0] + '的功能是' + item[1] + '。结构与功能相适应是生物学的基本观点。',
      board4('①识别结构：' + item[0], '②回忆其功能', '③' + item[1], '④结构与功能相适应'));
  },
  // 2 光合作用与呼吸作用数据
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const gross = ri(rng, 10, 90), resp = ri(rng, 2, Math.max(3, gross - 2));
      const net = gross - resp, light = ri(rng, 200, 2000);
      return numQ(rng, name + '在' + place + '测植物光合作用：光照强度 ' + light + ' lx 时，叶片每小时实际光合作用吸收 CO₂ ' + gross + ' mg，呼吸作用释放 CO₂ ' + resp + ' mg，此时叶片净吸收 CO₂（　）mg/小时。',
        net, [gross + resp, gross, resp, net * 2].filter((v) => v !== net),
        '净光合=实际光合−呼吸=' + gross + '−' + resp + '=' + net + ' mg/小时。测得的表观值要加上呼吸消耗才是真光合。',
        board4('①净光合=总光合−呼吸', '②' + gross + '−' + resp, '③得 ' + net + ' mg/小时', '④呼吸全天进行'));
    }
    if (mode === 1) {
      const hours = ri(rng, 2, 14), rate = dec1(rng, 5, 60), leafArea = dec1(rng, 1, 20);
      const total = Math.round(rate * hours * leafArea * 10) / 10;
      return numQ(rng, name + '在' + place + '的温室里，一株植物叶面积 ' + fmt(leafArea) + ' dm²，净光合速率 ' + fmt(rate) + ' mg/(dm²·h)，光照 ' + hours + ' 小时共积累有机物（以 CO₂ 计）约（　）mg。',
        total, [Math.round(rate * hours * 10) / 10, Math.round(rate * leafArea * 10) / 10, Math.round(total * 2 * 10) / 10, Math.round(total / 2 * 10) / 10].filter((v) => Math.abs(v - total) > 0.01),
        '积累量=速率×叶面积×时间=' + fmt(rate) + '×' + fmt(leafArea) + '×' + hours + '≈' + fmt(total) + ' mg。',
        board4('①速率×面积×时间', '②' + fmt(rate) + '×' + fmt(leafArea) + '×' + hours, '③约 ' + fmt(total) + ' mg', '④单位对应'));
    }
    const co2 = ri(rng, 301, 1499), temp = dec1(rng, 10, 38);
    const item = pick(rng, [
      ['适当增加 CO₂ 浓度到 ' + co2 + ' ppm，光合作用强度会（　）（其他条件适宜）', '增强（一定范围内）', ['减弱', '不变', '停止']],
      ['温度从 ' + fmt(temp) + ' ℃ 继续升高到 45 ℃ 以上，光合作用强度会（　）', '减弱（酶活性下降）', ['持续增强', '不变', '先停后增']],
      ['夜晚温度 ' + fmt(temp) + ' ℃ 时植物只进行（　）', '呼吸作用', ['光合作用', '蒸腾作用和光合作用', '不进行任何生理活动']],
    ]);
    return txtQ(name + '在' + place + '研究环境因素对光合作用的影响：' + item[0], item[1], item[2],
      '正确答案：' + item[1] + '。光合作用受光照、CO₂ 浓度、温度共同影响，呼吸作用昼夜都进行。',
      board4('①分析因素变化', '②光合与呼吸分开想', '③得出趋势', '④选：' + item[1]));
  },
  // 3 遗传概率进阶（多子代 / 双性状期望数）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const cross = pick(rng, [['Aa × Aa', 3, 4, '显性'], ['Aa × Aa', 1, 4, '隐性'], ['Aa × aa', 1, 2, '显性'], ['Aa × aa', 1, 2, '隐性']]);
      const total = cross[2] * ri(rng, 10, 400);
      const expected = total * cross[1] / cross[2];
      return numQ(rng, name + '在' + place + '做杂交实验：亲本基因型 ' + cross[0] + '，共得到 ' + total + ' 个子代，理论上表现' + cross[3] + '性状的约（　）个。',
        expected, [total - expected, total / 2, expected * 2, total].filter((v) => v !== expected),
        '棋盘法得' + cross[3] + '性状比例 ' + cross[1] + '/' + cross[2] + '，期望数=' + total + '×' + cross[1] + '/' + cross[2] + '=' + expected + ' 个。实际数围绕理论值波动。',
        board4('①棋盘法求比例 ' + cross[1] + '/' + cross[2], '②乘子代总数 ' + total, '③期望 ' + expected + ' 个', '④实际有随机波动'));
    }
    if (mode === 1) {
      const total = 16 * ri(rng, 5, 200);
      const kind = pick(rng, [['双显性', 9], ['一显一隐（两种合计）', 6], ['双隐性', 1], ['至少一个显性性状', 15]]);
      const expected = total * kind[1] / 16;
      return numQ(rng, name + '在' + place + '做双性状杂交 AaBb × AaBb，共 ' + total + ' 个子代，理论上' + kind[0] + '的约（　）个。',
        expected, [total - expected, total / 2, total * 9 / 16, expected + 16].filter((v) => v !== expected),
        '双杂合自交表现型比 9:3:3:1，' + kind[0] + '占 ' + kind[1] + '/16，期望数=' + total + '×' + kind[1] + '/16=' + expected + ' 个。',
        board4('①9:3:3:1 分离比', '②' + kind[0] + '占 ' + kind[1] + '/16', '③乘总数', '④期望 ' + expected + ' 个'));
    }
    const pairs = pick(rng, [23, 12, 10, 8, 7, 4, 39, 19]);
    const species = pick(rng, ['该生物', '这种植物', '这种动物']);
    return numQ(rng, name + '在' + place + '查资料（观察了 ' + ri(rng, 20, 500) + ' 个细胞）：' + species + '体细胞染色体 ' + pairs + ' 对。它的一个生殖细胞中染色体数目是（　）条。',
      pairs, [pairs * 2, pairs * 2 - 1, pairs + 1, pairs * 4].filter((v) => v !== pairs),
      '减数分裂使染色体减半，生殖细胞 ' + pairs + ' 条；受精后恢复 ' + (pairs * 2) + ' 条（' + pairs + ' 对）。',
      board4('①体细胞 ' + (pairs * 2) + ' 条', '②减数分裂减半', '③生殖细胞 ' + pairs + ' 条', '④受精恢复成对'));
  },
  // 4 生态食物网与能量流动
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const chain = pick(rng, [
      ['草', '蝗虫', '青蛙', '蛇', '鹰'], ['水稻', '稻飞虱', '蜘蛛', '青蛙', '蛇'],
      ['浮游植物', '浮游动物', '小鱼', '大鱼'], ['树叶', '毛毛虫', '小鸟', '猫头鹰'],
      ['玉米', '田鼠', '蛇', '鹰'], ['藻类', '虾', '小鱼', '海豹'],
    ]);
    if (mode === 0) {
      const energy = pick(rng, [800, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000, 20000, 30000, 50000, 80000]);
      const level = ri(rng, 1, chain.length - 1);
      const ans = energy * Math.pow(0.1, level);
      return numQ(rng, '食物链 ' + chain.join(' → ') + ' 中，' + chain[0] + '固定能量 ' + energy + ' kJ（' + name + '在' + place + '调查，能量传递效率约 10%），' + chain[level] + '获得的能量约（　）kJ。',
        Math.round(ans * 100) / 100, [Math.round(ans * 10 * 100) / 100, Math.round(ans / 10 * 100) / 100, energy / (level + 1), Math.round(energy * 0.1 * 100) / 100].filter((v) => Math.abs(v - ans) > 0.01),
        '能量每传递一级约保留 10%，到' + chain[level] + '传递 ' + level + ' 次：' + energy + '×10%^' + level + '=' + fmt(Math.round(ans * 100) / 100) + ' kJ。能量流动逐级递减、单向不循环。',
        board4('①传递效率约10%', '②传递 ' + level + ' 次', '③' + energy + '×0.1^' + level, '④约 ' + fmt(Math.round(ans * 100) / 100) + ' kJ'));
    }
    if (mode === 1) {
      const pop = ri(rng, 100, 9000);
      const idx = ri(rng, 1, chain.length - 2);
      return txtQ('在 ' + chain.join(' → ') + ' 食物链中，' + chain[idx] + '数量约 ' + pop + ' 只。若' + chain[idx] + '被大量捕杀，短期内' + chain[idx + 1] + '数量会（　）（' + name + '在' + place + '观察）',
        '减少（食物减少）', ['增加', '不变', '先增后减到更多'],
        chain[idx + 1] + '以' + chain[idx] + '为食，食物减少则' + chain[idx + 1] + '数量减少；同时' + chain[idx - 1] + '会因天敌减少而增多。',
        board4('①找捕食关系', '②食物减少', '③捕食者减少', '④生态系统有调节能力'));
    }
    const idx = ri(rng, 0, chain.length - 1);
    return txtQ('食物链 ' + chain.join(' → ') + ' 中，' + chain[idx] + '数量约 ' + ri(rng, 10, 9999) + '（' + name + '在' + place + '调查），它属于（　）',
      idx === 0 ? '生产者' : '第' + idx + '级消费者',
      ['生产者', '第1级消费者', '第2级消费者', '分解者'].filter((s) => s !== (idx === 0 ? '生产者' : '第' + idx + '级消费者')).concat(idx > 2 ? ['第' + idx + '级消费者'] : []),
      idx === 0 ? chain[0] + '能制造有机物，是生产者，位于食物链起点。' : chain[idx] + '直接或间接以生产者为食，前面有 ' + idx + ' 个环节，是第' + idx + '级消费者。',
      board4('①食物链起点是生产者', '②数营养级位置', '③' + chain[idx] + '的角色', '④分解者不在食物链中'));
  },
  // 5 人体系统数据计算
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 3); void lv; void ctx;
    if (mode === 0) {
      const hr = ri(rng, 55, 110), sv = ri(rng, 50, 100);
      return numQ(rng, name + '在' + place + '测心率：某人心率 ' + hr + ' 次/分，每搏输出量约 ' + sv + ' mL，他的心输出量约（　）mL/分。',
        hr * sv, [hr + sv, hr * sv / 2, hr * sv * 2, sv * 60].filter((v) => v !== hr * sv),
        '心输出量=心率×每搏输出量=' + hr + '×' + sv + '=' + (hr * sv) + ' mL/分。',
        board4('①心输出量=心率×每搏量', '②' + hr + '×' + sv, '③得 ' + (hr * sv) + ' mL/分', '④运动时两者都增加'));
    }
    if (mode === 1) {
      const rate = ri(rng, 12, 24), vol = ri(rng, 300, 700), mins = ri(rng, 2, 30);
      return numQ(rng, name + '在' + place + '测呼吸：某人呼吸 ' + rate + ' 次/分，每次吸入约 ' + vol + ' mL 空气，' + mins + ' 分钟共吸入约（　）mL 空气。',
        rate * vol * mins, [rate * vol, vol * mins, rate * vol * mins / 2, rate * mins].filter((v) => v !== rate * vol * mins),
        '总量=频率×每次量×时间=' + rate + '×' + vol + '×' + mins + '=' + (rate * vol * mins) + ' mL。',
        board4('①每分吸入 ' + (rate * vol) + ' mL', '②乘 ' + mins + ' 分钟', '③得 ' + (rate * vol * mins) + ' mL', '④肺泡是气体交换场所'));
    }
    if (mode === 2) {
      const weight = ri(rng, 35, 90);
      const blood = Math.round(weight * 0.08 * 10) / 10;
      return numQ(rng, name + '在' + place + '查健康资料：成人体重 ' + weight + ' kg，血量约占体重的 8%，他的血量约（　）kg。',
        blood, [Math.round(weight * 0.8 * 10) / 10, Math.round(weight * 0.08 * 100) / 10, weight - blood, Math.round(blood * 2 * 10) / 10].filter((v) => Math.abs(v - blood) > 0.01),
        '血量=' + weight + '×8%=' + fmt(blood) + ' kg。一次献血 200~400 mL 不影响健康。',
        board4('①血量=体重×8%', '②' + weight + '×0.08', '③约 ' + fmt(blood) + ' kg', '④适量献血无害'));
    }
    const item = pick(rng, [
      ['人体消化和吸收营养物质的主要场所是', '小肠', ['胃', '大肠', '肝脏']],
      ['血液中负责运输氧气的是', '红细胞', ['白细胞', '血小板', '血浆']],
      ['尿液在肾脏形成后，暂时储存的器官是', '膀胱', ['输尿管', '尿道', '肾盂']],
      ['反射弧中接受刺激产生兴奋的结构是', '感受器', ['效应器', '神经中枢', '传出神经']],
      ['胰岛素的主要作用是', '降低血糖浓度', ['升高血糖', '促进消化', '调节体温']],
    ]);
    const data = ri(rng, 10, 200);
    return txtQ(name + '在' + place + '复习人体生理（整理了 ' + data + ' 张卡片）：' + item[0] + '（　）',
      item[1], item[2],
      '正确答案是' + item[1] + '。结合结构与功能记忆：器官的特点决定它的功能。',
      board4('①回忆器官结构特点', '②联系功能', '③逐项排除', '④选' + item[1]));
  },
  // 6 微生物（细菌繁殖计算 / 分类判断）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    if (ri(rng, 0, 1) === 0) {
      const n0 = pick(rng, [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200]), gen = pick(rng, [15, 20, 24, 30, 40, 60]), hours = pick(rng, [1, 1.5, 2, 2.5, 3, 3.5, 4, 5]);
      const gens = hours * 60 / gen;
      if (!Number.isInteger(gens) || gens > 15) return BIO_GENS2[5](rng, lv, ctx);
      const ans = n0 * Math.pow(2, gens);
      return numQ(rng, name + '在' + place + '培养细菌：开始有 ' + n0 + ' 个细菌，每 ' + gen + ' 分钟分裂一次，' + hours + ' 小时后细菌数量约（　）个。（条件适宜）',
        ans, [n0 * gens, n0 * Math.pow(2, gens - 1), ans * 2, n0 + gens * 2].filter((v) => v !== ans),
        '细菌分裂生殖，' + hours + ' 小时分裂 ' + gens + ' 次，数量=' + n0 + '×2^' + gens + '=' + ans + ' 个。指数增长非常快，所以食品要及时冷藏。',
        board4('①分裂次数 ' + gens, '②数量=' + n0 + '×2^' + gens, '③得 ' + ans + ' 个', '④指数增长'));
    }
    const size = dec1(rng, 1, 50);
    const item = pick(rng, [
      ['下列生物没有细胞结构的是', '流感病毒', ['大肠杆菌', '酵母菌', '草履虫']],
      ['细菌与真菌的主要区别是细菌没有', '成形的细胞核', ['细胞壁', '细胞膜', '细胞质']],
      ['制作面包利用的微生物是', '酵母菌', ['乳酸菌', '醋酸菌', '青霉']],
      ['制作酸奶利用的微生物是', '乳酸菌', ['酵母菌', '霉菌', '病毒']],
      ['下列疾病由细菌引起的是', '肺结核', ['流感', '艾滋病', '手足口病']],
    ]);
    return txtQ(name + '在' + place + '用显微镜观察微生物（' + ri(rng, 20, 40) + ' ℃ 培养 ' + ri(rng, 6, 72) + ' 小时，视野中约有 ' + Math.round(size * 10) + ' 个个体）：' + item[0] + '（　）',
      item[1], item[2],
      '正确答案是' + item[1] + '。细菌无成形细胞核，真菌有；病毒无细胞结构只能寄生。',
      board4('①分清细菌真菌病毒', '②看有无细胞核/细胞', '③逐项排除', '④选' + item[1]));
  },
  // 7 实验设计（对照 / 变量 / 数据结论）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const seeds = ri(rng, 20, 300), temp = ri(rng, 18, 30), days = ri(rng, 3, 14);
      const germA = Math.round(seeds * ri(rng, 80, 98) / 100);
      const germB = Math.round(seeds * ri(rng, 0, 3) / 100);
      return txtQ(name + '在' + place + '探究种子萌发：甲组 ' + seeds + ' 粒种子放在湿润、' + temp + ' ℃ 处，' + days + ' 天后萌发 ' + germA + ' 粒；乙组 ' + seeds + ' 粒放在干燥、' + temp + ' ℃ 处，萌发 ' + germB + ' 粒。该实验得出的结论是（　）',
        '种子萌发需要一定的水分', ['种子萌发需要光照', '种子萌发需要土壤', '温度越高萌发越快'],
        '两组只有水分不同，湿润组萌发率高，说明种子萌发需要一定的水分。单一变量原则。',
        board4('①找不同条件：水分', '②比较萌发数', '③结论与水分有关', '④单一变量'));
    }
    if (mode === 1) {
      const temp = pick(rng, [0, 5, 10, 15, 20, 25, 30, 37, 45, 60, 80, 100]);
      const starchMl = ri(rng, 2, 20), mins = ri(rng, 3, 30);
      const activity = temp === 37 ? '最强' : (temp >= 60 ? '基本丧失（高温变性）' : '较弱');
      return txtQ(name + '在' + place + '测唾液淀粉酶活性：把 ' + starchMl + ' mL 淀粉液与等量唾液混合，放在 ' + temp + ' ℃ 水浴中 ' + mins + ' 分钟。酶的活性预计（　）',
        activity, ['最强', '较弱', '基本丧失（高温变性）', '与温度无关'].filter((s) => s !== activity),
        '唾液淀粉酶最适温度约 37 ℃。' + temp + ' ℃ 时' + (temp === 37 ? '活性最强。' : temp >= 60 ? '高温使酶变性失活。' : '温度偏离最适，活性较弱。'),
        board4('①最适温度约37℃', '②比较 ' + temp + ' ℃', '③判断活性', '④高温变性不可逆'));
    }
    const groups = ri(rng, 2, 12), perGroup = ri(rng, 5, 120), days = ri(rng, 2, 30);
    const sample = pick(rng, ['种子', '幼苗', '果蝇', '水蚤', '小鼠', '酵母培养液']);
    return txtQ(name + '在' + place + '设计对照实验：用' + sample + '共 ' + groups + ' 组、每组 ' + perGroup + ' 个样本，观察 ' + days + ' 天。设置对照组的主要目的是（　）',
      '排除其他因素干扰，使结论可靠', ['增加实验样本数量', '让实验看起来更复杂', '缩短实验时间'],
      '对照组与实验组只差一个变量，比较结果才能说明该变量的作用，排除无关因素干扰。',
      board4('①对照只差一个变量', '②比较两组结果', '③排除无关干扰', '④结论才可靠'));
  },
  // 8 进化证据与自然选择
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const depth1 = dec1(rng, 5, 80), depth2 = depth1 + dec1(rng, 5, 60);
      const age1 = ri(rng, 10, 300);
      return txtQ(name + '在' + place + '看化石展：甲化石在地下 ' + fmt(depth1) + ' m 岩层、乙化石在地下 ' + fmt(depth2) + ' m 岩层（岩层未受扰动）。一般来说形成年代较早的是（　）',
        '乙化石', ['甲化石', '两者同时', '无法判断'],
        '越古老的岩层埋得越深，其中的化石年代越早。乙在更深处，年代较早。化石是研究生物进化的重要证据。',
        board4('①岩层越深越古老', '②乙埋得更深', '③乙年代较早', '④化石是进化证据'));
    }
    if (mode === 1) {
      const pctBefore = ri(rng, 5, 40), pctAfter = pctBefore + ri(rng, 20, 55);
      const years = ri(rng, 3, 30);
      return txtQ(name + '在' + place + '调查蛾子种群：深色个体比例 ' + years + ' 年间从 ' + pctBefore + '% 上升到 ' + pctAfter + '%（共统计 ' + ri(rng, 200, 9000) + ' 只），当地工厂煤烟使树干变黑。深色蛾增多的原因是（　）',
        '深色蛾不易被天敌发现，生存繁殖机会多（自然选择）',
        ['煤烟把蛾子染黑并遗传给后代', '蛾子主动变色适应环境', '深色蛾繁殖能力天生更强'],
        '环境变黑后深色蛾更隐蔽，被捕食少，留下后代多，比例上升。这是自然选择的结果，不是主动适应。',
        board4('①变异先存在', '②环境选择有利变异', '③有利个体后代多', '④自然选择'));
    }
    const sim = ri(rng, 850, 999) / 10, geneCount = ri(rng, 100, 20000);
    return txtQ(name + '在' + place + '查资料：比较 ' + geneCount + ' 个基因，人与黑猩猩的基因相似度约 ' + fmt(sim) + '%，两者的上肢骨骼结构基本相同。这说明（　）',
      '人与黑猩猩有共同祖先，亲缘关系近', ['人是由黑猩猩直接变来的', '两者没有亲缘关系', '相似是巧合'],
      '基因和结构高度相似说明有共同祖先、亲缘关系近。进化是共同祖先分化，不是现生猿直接变人。',
      board4('①相似度高', '②共同祖先', '③亲缘关系近', '④不是直接变来'));
  },
  // 9 显微镜与细胞大小计算
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const eye = pick(rng, [5, 10, 12, 15, 16, 20]), obj = pick(rng, [4, 10, 20, 40, 60, 100]);
      const cells = ri(rng, 2, 60), mins = ri(rng, 3, 45);
      return numQ(rng, name + '在' + place + '用显微镜观察' + pick(rng, ['洋葱表皮细胞', '口腔上皮细胞', '酵母菌', '草履虫', '叶肉细胞', '血细胞涂片']) + '：目镜 ' + eye + '×、物镜 ' + obj + '×，视野中看到 ' + cells + ' 个细胞。总放大倍数是（　）倍。',
        eye * obj, [eye + obj, eye * obj * 2, obj - eye, eye * cells].filter((v) => v !== eye * obj),
        '总放大倍数=目镜倍数×物镜倍数=' + eye + '×' + obj + '=' + (eye * obj) + ' 倍。倍数越大视野越小、看到的细胞越少。',
        board4('①总倍数=目镜×物镜', '②' + eye + '×' + obj, '③得 ' + (eye * obj) + ' 倍', '④倍数大视野小'));
    }
    const fieldMm = ri(rng, 10, 20) / 10, count = ri(rng, 10, 40);
    const sizeUm = Math.round(fieldMm * 1000 / count);
    return numQ(rng, name + '在' + place + '估测细胞大小：视野直径约 ' + fmt(fieldMm) + ' mm，一行恰好排 ' + count + ' 个细胞，每个细胞长约（　）μm。（1 mm=1000 μm）',
      sizeUm, [Math.round(fieldMm * 100 / count), sizeUm * 2, Math.round(sizeUm / 2), count * 10].filter((v) => Math.abs(v - sizeUm) > 1),
      '视野直径=' + fmt(fieldMm) + ' mm=' + fmt(fieldMm * 1000) + ' μm，除以 ' + count + ' 个细胞，每个约 ' + sizeUm + ' μm。',
      board4('①化单位：' + fmt(fieldMm * 1000) + ' μm', '②除以细胞数 ' + count, '③约 ' + sizeUm + ' μm', '④估测取近似'));
  },
  // 10 酶活性数据表判读
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const temps = [0, 20, 30, 37, 45, 60, 80];
    const peak = pick(rng, [30, 37, 45]);
    const acts = temps.map((t) => Math.max(0, 100 - Math.abs(t - peak) * ri(rng, 2, 4) - ri(rng, 0, 8)));
    const peakIdx = temps.indexOf(peak);
    acts[peakIdx] = 100;
    const table = temps.map((t, i) => t + '℃:' + acts[i]).join('，');
    const askTemp = pick(rng, temps);
    const askIdx = temps.indexOf(askTemp);
    if (ri(rng, 0, 1) === 0) {
      return txtQ(name + '在' + place + '测某酶活性（相对值）：' + table + '。该酶的最适温度约是（　）',
        peak + ' ℃', temps.filter((t) => t !== peak).slice(0, 3).map((t) => t + ' ℃').concat(['100 ℃']),
        '活性最高（100）对应的温度是 ' + peak + ' ℃，即最适温度。低于或高于最适温度活性都下降。',
        board4('①找活性最大值', '②对应温度 ' + peak + ' ℃', '③即最适温度', '④两侧活性下降'));
    }
    return numQ(rng, name + '在' + place + '测某酶活性（相对值）：' + table + '。' + askTemp + ' ℃ 时酶的相对活性是（　）',
      acts[askIdx], [100, acts[(askIdx + 1) % temps.length], acts[Math.abs(askIdx - 1)], 0].filter((v) => v !== acts[askIdx]),
      '查表：' + askTemp + ' ℃ 对应相对活性 ' + acts[askIdx] + '。读数据表要对准行列。',
      board4('①定位 ' + askTemp + ' ℃', '②读对应数值', '③得 ' + acts[askIdx], '④对准行列'));
  },
  // 11 种群密度与标志重捕法
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const marked = ri(rng, 20, 400), caught = ri(rng, 20, 400);
      const recap = ri(rng, 2, Math.min(marked, caught) - 1);
      const est = marked * caught / recap, ans = Math.round(est);
      return numQ(rng, name + '在' + place + '用标志重捕法估算鱼的数量：第一次捕 ' + marked + ' 条做标记放回，第二次捕 ' + caught + ' 条，其中带标记的 ' + recap + ' 条。该水域鱼的总数约（　）条。',
        ans, [marked + caught, Math.round(est / 2), Math.round(est * 2), caught * recap].filter((v) => Math.abs(v - ans) > 1),
        '标记比例相等：' + marked + '/总数=' + recap + '/' + caught + '，总数=' + marked + '×' + caught + '÷' + recap + '≈' + ans + ' 条。',
        board4('①标记比例相等', '②总数=' + marked + '×' + caught + '÷' + recap, '③约 ' + ans + ' 条', '④标记不能伤害个体'));
    }
    const count = ri(rng, 20, 900), area = pick(rng, [2, 4, 5, 8, 10, 20, 25, 50]);
    const density = count / area;
    const plant = pick(rng, ['蒲公英', '车前草', '三叶草', '狗尾草', '野菊花']);
    return numQ(rng, name + '在' + place + '用样方法调查' + plant + '：' + area + ' m² 样方内共 ' + count + ' 株，该植物种群密度约（　）株/m²。',
      Math.round(density * 100) / 100, [count * area, Math.round(density * 2 * 100) / 100, Math.round(area / count * 100) / 100, count].filter((v) => Math.abs(v - density) > 0.01),
      '种群密度=个体数÷面积=' + count + '÷' + area + '=' + fmt(Math.round(density * 100) / 100) + ' 株/m²。样方法要随机取样、多次求平均。',
      board4('①密度=数量÷面积', '②' + count + '÷' + area, '③得 ' + fmt(Math.round(density * 100) / 100), '④随机取样求平均'));
  },
  // 12 植物蒸腾与水分吸收
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const rate = dec1(rng, 5, 80), area = dec1(rng, 1, 30), hours = ri(rng, 2, 12);
      const total = Math.round(rate * area * hours * 10) / 10;
      return numQ(rng, name + '在' + place + '测蒸腾作用：某植物蒸腾速率 ' + fmt(rate) + ' g/(m²·h)，叶面积 ' + fmt(area) + ' m²，' + hours + ' 小时共散失水分约（　）g。',
        total, [Math.round(rate * hours * 10) / 10, Math.round(rate * area * 10) / 10, Math.round(total * 2 * 10) / 10, Math.round(total / 2 * 10) / 10].filter((v) => Math.abs(v - total) > 0.01),
        '散失量=速率×叶面积×时间=' + fmt(rate) + '×' + fmt(area) + '×' + hours + '≈' + fmt(total) + ' g。蒸腾作用主要通过叶片气孔。',
        board4('①速率×面积×时间', '②代入数据', '③约 ' + fmt(total) + ' g', '④气孔是门户'));
    }
    const absorbed = ri(rng, 100, 2000), pct = pick(rng, [90, 95, 98, 99]);
    const transpired = Math.round(absorbed * pct / 100);
    return numQ(rng, '一株植物一天吸收水分 ' + absorbed + ' g，其中约 ' + pct + '% 通过蒸腾作用散失（' + name + '在' + place + '记录），用于光合作用等生理活动的水约（　）g。',
      absorbed - transpired, [transpired, absorbed, Math.round(absorbed / 2), absorbed - transpired + 50].filter((v) => v !== absorbed - transpired),
      '蒸腾散失=' + absorbed + '×' + pct + '%=' + transpired + ' g，剩余=' + absorbed + '−' + transpired + '=' + (absorbed - transpired) + ' g。吸收的水绝大部分用于蒸腾。',
      board4('①蒸腾量 ' + transpired + ' g', '②总量减蒸腾', '③剩 ' + (absorbed - transpired) + ' g', '④蒸腾拉动水上升'));
  },
];

// ================= 地理（12 个模板） =================
const GEO_GENS2 = [
  // 1 经纬度进阶（半球 / 对跖点 / 经线长度估算）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const lat = ri(rng, 1, 89), lon = ri(rng, 1, 179);
    const latDir = pick(rng, ['N', 'S']), lonDir = pick(rng, ['E', 'W']);
    if (mode === 0) {
      const hemi = (latDir === 'N' ? '北' : '南') + '半球、' + (lon < 20 || lon > 160 ? '西' : '东') + '半球';
      // 东半球范围：20°W 向东到 160°E
      const isEast = lonDir === 'E' ? lon < 160 : lon < 20;
      const hemi2 = (latDir === 'N' ? '北' : '南') + '半球、' + (isEast ? '东' : '西') + '半球';
      void hemi;
      return txtQ(name + '在' + place + '看地球仪：某地坐标 (' + lat + '°' + latDir + ', ' + lon + '°' + lonDir + ')，它位于（　）',
        hemi2, ['北半球、东半球', '北半球、西半球', '南半球、东半球', '南半球、西半球'].filter((s) => s !== hemi2),
        '纬度 ' + lat + '°' + latDir + ' 在' + (latDir === 'N' ? '北' : '南') + '半球；东西半球以 20°W 和 160°E 为界，' + lon + '°' + lonDir + ' 在' + (isEast ? '东' : '西') + '半球。',
        board4('①纬度定南北半球', '②20°W—160°E 定东西', '③' + hemi2, '④别用 0° 经线分东西'));
    }
    if (mode === 1) {
      const antiLat = lat + '°' + (latDir === 'N' ? 'S' : 'N');
      const antiLon = (180 - lon) + '°' + (lonDir === 'E' ? 'W' : 'E');
      return txtQ('某地坐标 (' + lat + '°' + latDir + ', ' + lon + '°' + lonDir + ')，它关于地心的对跖点坐标是（　）（' + name + '在' + place + '推算）',
        '(' + antiLat + ', ' + antiLon + ')',
        ['(' + lat + '°' + latDir + ', ' + antiLon + ')', '(' + antiLat + ', ' + lon + '°' + lonDir + ')', '(' + (90 - lat) + '°' + latDir + ', ' + antiLon + ')', '(' + antiLat + ', ' + (180 - lon) + '°' + lonDir + ')', '(' + (lat === 90 ? 89 : lat + 1) + '°' + (latDir === 'N' ? 'S' : 'N') + ', ' + antiLon + ')'],
        '对跖点纬度数值相同、南北相反；经度相差 180°、东西相反。所以是 (' + antiLat + ', ' + antiLon + ')。',
        board4('①纬度反号', '②经度 180−' + lon + '=' + (180 - lon) + ' 反号', '③(' + antiLat + ', ' + antiLon + ')', '④经度差180°'));
    }
    const latDiff = ri(rng, 211, 8999) / 100;
    return numQ(rng, name + '在' + place + '估算距离：同一经线上两地纬度相差 ' + fmt(latDiff) + '°，两地实际距离约（　）km。（纬度 1° 约 111 km）',
      latDiff * 111, [latDiff * 100, latDiff * 111 * 2, latDiff * 85, latDiff * 111 + 111].filter((v) => v !== latDiff * 111),
      '经线圈上纬度 1° 约 111 km，' + fmt(latDiff) + '° 约 ' + fmt(latDiff) + '×111=' + fmt(latDiff * 111) + ' km。',
      board4('①1°纬度约111 km', '②乘 ' + fmt(latDiff), '③约 ' + fmt(latDiff * 111) + ' km', '④经线等长'));
  },
  // 2 时区计算（区时换算 / 飞行到达时间）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const zoneA = ri(rng, -8, 12), zoneB = ri(rng, -8, 12);
      if (zoneA === zoneB) return GEO_GENS2[1](rng, lv, ctx);
      const hour = ri(rng, 0, 23);
      let hourB = hour + (zoneB - zoneA);
      let dayNote = '';
      if (hourB >= 24) { hourB -= 24; dayNote = '（次日）'; }
      if (hourB < 0) { hourB += 24; dayNote = '（前一日）'; }
      const fmtZone = (z) => '东' + z + '区';
      const zTxt = (z) => z >= 0 ? '东' + z + '区' : '西' + (-z) + '区';
      void fmtZone;
      return txtQ(name + '在' + place + '换算时区：' + zTxt(zoneA) + '现在是 ' + hour + ' 时，' + zTxt(zoneB) + '的时间是（　）',
        hourB + ' 时' + dayNote,
        [(hour + Math.abs(zoneB - zoneA)) % 24 + ' 时', hour + ' 时', (hourB + 12) % 24 + ' 时', ((hour - (zoneB - zoneA)) % 24 + 24) % 24 + ' 时', hourB + ' 时', (hourB + 1) % 24 + ' 时' + dayNote, (hourB + 23) % 24 + ' 时' + dayNote].filter((s) => s !== hourB + ' 时' + dayNote),
        '两地时区差 ' + Math.abs(zoneB - zoneA) + ' 小时，东边时间早。' + zTxt(zoneB) + '比' + zTxt(zoneA) + (zoneB > zoneA ? '靠东，时间加 ' + (zoneB - zoneA) : '靠西，时间减 ' + (zoneA - zoneB)) + ' 小时，得 ' + hourB + ' 时' + dayNote + '。',
        board4('①算时区差', '②东加西减', '③得 ' + hourB + ' 时' + dayNote, '④注意日期变化'));
    }
    const zoneDiff = ri(rng, 1, 12), depart = ri(rng, 6, 20), fly = ri(rng, 2, 14);
    const east = rng() < 0.5;
    let arrive = depart + fly + (east ? zoneDiff : -zoneDiff);
    let dayNote = '';
    while (arrive >= 24) { arrive -= 24; dayNote = '次日'; }
    while (arrive < 0) { arrive += 24; dayNote = '前一日'; }
    return txtQ(name + '从' + place + '乘飞机向' + (east ? '东' : '西') + '飞，目的地比出发地' + (east ? '早' : '晚') + ' ' + zoneDiff + ' 小时。出发时当地 ' + depart + ' 时，飞行 ' + fly + ' 小时，到达时目的地当地时间是（　）',
      dayNote + arrive + ' 时',
      [(depart + fly) % 24 + ' 时', dayNote + ((arrive + 12) % 24) + ' 时', ((depart + fly - (east ? zoneDiff : -zoneDiff)) % 24 + 24) % 24 + ' 时', dayNote + ((arrive + 1) % 24) + ' 时', dayNote + ((arrive + 23) % 24) + ' 时', arrive + ' 时'].filter((s) => s !== dayNote + arrive + ' 时'),
      '到达时间=出发时间+飞行时间' + (east ? '+时差' : '−时差') + '=' + depart + '+' + fly + (east ? '+' : '−') + zoneDiff + '，得' + dayNote + arrive + ' 时。向东飞日期容易提前。',
      board4('①出发+飞行', '②' + (east ? '东飞加时差' : '西飞减时差'), '③得' + dayNote + arrive + ' 时', '④注意跨日期'));
  },
  // 3 气候类型判断（数据判读）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    // [类型, 1月温范围, 7月温范围, 年降水范围, 降水特征]
    const climates = [
      ['热带雨林气候', [24, 28], [25, 29], [1800, 3000], '全年多雨'],
      ['热带沙漠气候', [15, 25], [30, 38], [20, 200], '全年干旱少雨'],
      ['地中海气候', [5, 12], [22, 30], [400, 900], '夏季炎热干燥，冬季温和多雨'],
      ['温带季风气候', [-12, -2], [24, 29], [500, 1000], '夏季高温多雨，冬季寒冷干燥'],
      ['亚热带季风气候', [3, 10], [27, 32], [1000, 1800], '夏季高温多雨，冬季温和少雨'],
      ['温带海洋性气候', [3, 8], [16, 21], [700, 1200], '全年温和湿润'],
      ['寒带气候', [-35, -18], [2, 10], [100, 400], '全年严寒'],
    ];
    const c = pick(rng, climates);
    const t1 = ri(rng, c[1][0], c[1][1]), t7 = ri(rng, c[2][0], c[2][1]), rain = ri(rng, c[3][0], c[3][1]);
    const others = shuffle(rng, climates.filter((x) => x[0] !== c[0])).slice(0, 3).map((x) => x[0]);
    return txtQ(name + '在' + place + '分析某地气候资料：1月均温 ' + t1 + ' ℃、7月均温 ' + t7 + ' ℃、年降水量约 ' + rain + ' mm，' + c[4] + '。该地气候类型是（　）',
      c[0], others,
      '以温定带、以水定型：气温和降水特征符合' + c[0] + '（' + c[4] + '）。',
      board4('①以温定带：看1月7月温', '②以水定型：看降水', '③' + c[4], '④' + c[0]));
  },
  // 4 河流与地貌（落差比降 / 流量 / 地貌判断）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const length = ri(rng, 50, 2000), drop = ri(rng, 20, 3000);
      const gradient = drop / length, ans = Math.round(gradient * 100) / 100;
      return numQ(rng, name + '在' + place + '考察河流：某河段长 ' + length + ' km，落差 ' + drop + ' m，该河段平均比降约（　）m/km。（保留两位小数）',
        ans, [Math.round(length / drop * 100) / 100, Math.round(gradient * 10 * 100) / 100, Math.round(gradient / 2 * 100) / 100, drop - length].filter((v) => Math.abs(v - ans) > 0.01),
        '比降=落差÷河长=' + drop + '÷' + length + '≈' + fmt(ans) + ' m/km。比降大说明水流急、水能丰富。',
        board4('①比降=落差/河长', '②' + drop + '÷' + length, '③约 ' + fmt(ans) + ' m/km', '④比降大水能丰'));
    }
    if (mode === 1) {
      const width = ri(rng, 10, 800), depth = dec1(rng, 5, 200) / 10, vel = dec1(rng, 2, 50) / 10;
      const Q = width * depth * vel, ans = Math.round(Q * 10) / 10;
      return numQ(rng, name + '在' + place + '测河流流量：河宽 ' + width + ' m、平均水深 ' + fmt(depth) + ' m、流速 ' + fmt(vel) + ' m/s，该河流量约（　）m³/s。',
        ans, [Math.round(width * vel * 10) / 10, Math.round(depth * vel * 10) / 10, Math.round(Q * 2 * 10) / 10, Math.round(Q / 2 * 10) / 10].filter((v) => Math.abs(v - ans) > 0.1),
        '流量=过水断面面积×流速=' + width + '×' + fmt(depth) + '×' + fmt(vel) + '≈' + fmt(ans) + ' m³/s。',
        board4('①断面=' + width + '×' + fmt(depth), '②流量=断面×流速', '③约 ' + fmt(ans) + ' m³/s', '④汛期流量大'));
    }
    const land = pick(rng, ['平原', '丘陵', '山地', '高原']);
    const elev = land === '平原' ? ri(rng, 5, 180) : land === '丘陵' ? ri(rng, 200, 480) : land === '山地' ? ri(rng, 600, 3500) : ri(rng, 1000, 4500);
    const relief = land === '平原' ? ri(rng, 5, 80) : land === '丘陵' ? ri(rng, 50, 190) : land === '山地' ? ri(rng, 550, 2000) : ri(rng, 50, 450);
    return txtQ(name + '在' + place + '看地形资料：某地海拔约 ' + elev + ' m，相对高度约 ' + relief + ' m，地表' + (relief >= 500 ? '起伏大、坡度陡' : '起伏和缓') + '。该地地形类型最可能是（　）',
      land, ['高原', '山地', '平原', '丘陵'].filter((s) => s !== land),
      '判断地形看海拔和相对高度：海拔 ' + elev + ' m、相对高度 ' + relief + ' m，符合' + land + '特征。',
      board4('①看海拔 ' + elev + ' m', '②看相对高度 ' + relief + ' m', '③对照地形标准', '④' + land));
  },
  // 5 人口与城市（密度 / 城市化率 / 增长率）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const area = ri(rng, 50, 5000), density = ri(rng, 10, 2000);
      const pop = area * density;
      return numQ(rng, name + '在' + place + '查人口数据：某地区面积 ' + area + ' km²，人口 ' + pop + ' 人，人口密度是（　）人/km²。',
        density, [pop / (area * 2), density * 2, Math.round(area / pop * 1000) / 1000, density + 100].filter((v) => Math.abs(v - density) > 0.01),
        '人口密度=人口÷面积=' + pop + '÷' + area + '=' + density + ' 人/km²。',
        board4('①密度=人口/面积', '②' + pop + '÷' + area, '③得 ' + density, '④单位人/km²'));
    }
    if (mode === 1) {
      const total = ri(rng, 20, 2000) * 10000, pct = ri(rng, 25, 92);
      const urban = Math.round(total * pct / 100);
      return numQ(rng, name + '在' + place + '分析城市化：某市总人口 ' + total + ' 人，城镇人口 ' + urban + ' 人，该市城镇化率约（　）%。',
        Math.round(urban / total * 1000) / 10, [100 - pct, pct / 2, Math.round(urban / total * 100) / 10, pct + 10].filter((v) => Math.abs(v - urban / total * 100) > 0.1 && v <= 100),
        '城镇化率=城镇人口÷总人口=' + urban + '÷' + total + '≈' + fmt(Math.round(urban / total * 1000) / 10) + '%。城镇化率是衡量城市化水平的主要标志。',
        board4('①城镇化率=城镇/总人口', '②相除乘100%', '③约 ' + fmt(Math.round(urban / total * 1000) / 10) + '%', '④城市化主要标志'));
    }
    const birth = ri(rng, 50, 250) / 10, death = ri(rng, 40, 150) / 10;
    const growth = Math.round((birth - death) * 10) / 10;
    return numQ(rng, name + '在' + place + '看人口统计：某国人口出生率 ' + fmt(birth) + '‰、死亡率 ' + fmt(death) + '‰，人口自然增长率是（　）‰。',
      growth, [Math.round((birth + death) * 10) / 10, Math.round((death - birth) * 10) / 10, Math.round(growth * 10) / 10, birth].filter((v) => Math.abs(v - growth) > 0.01),
      '自然增长率=出生率−死亡率=' + fmt(birth) + '−' + fmt(death) + '=' + fmt(growth) + '‰。' + (growth < 0 ? '为负说明人口负增长。' : ''),
      board4('①自然增长=出生−死亡', '②' + fmt(birth) + '−' + fmt(death), '③得 ' + fmt(growth) + '‰', '④单位是千分号'));
  },
  // 6 农业与工业区位（评分表选址）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const industry = pick(rng, [
      ['制糖厂（原料易变质、运输量大）', '原料', '原料导向型'],
      ['啤酒厂（产品运输成本高）', '市场', '市场导向型'],
      ['电子装配厂（需要大量劳动力）', '劳动力', '劳动力导向型'],
      ['炼铝厂（耗电量极大）', '动力（能源）', '动力导向型'],
      ['航天研究所（需要高科技人才）', '技术', '技术导向型'],
    ]);
    const sites = ['甲地', '乙地', '丙地'];
    const scores = sites.map(() => ri(rng, 30, 95));
    let best = 0;
    for (let i = 1; i < 3; i++) if (scores[i] > scores[best]) best = i;
    // 保证最高分唯一
    for (let i = 0; i < 3; i++) if (i !== best && scores[i] >= scores[best]) scores[i] = scores[best] - ri(rng, 3, 15);
    const table = sites.map((s, i) => s + ' ' + industry[1] + '条件评分 ' + scores[i]).join('，');
    return txtQ(name + '在' + place + '为' + industry[0] + '选址，三地' + table + '（满分100）。仅从' + industry[1] + '因素看，最适合建厂的是（　）',
      sites[best], sites.filter((s) => s !== sites[best]).concat(['三地一样']),
      industry[0] + '属于' + industry[2] + '工业，' + industry[1] + '是最主要区位因素。' + sites[best] + '评分最高（' + scores[best] + '），最适合。',
      board4('①判工业类型：' + industry[2], '②主导因素是' + industry[1], '③比较三地评分', '④选' + sites[best]));
  },
  // 7 区域特征（坐标+数据判读）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const lat = ri(rng, 2, 80), north = rng() < 0.75;
    const zone = lat < 23.5 ? '热带' : lat <= 66.5 ? '温带' : '寒带';
    const elev = ri(rng, 10, 4000), rain = ri(rng, 50, 2500);
    return txtQ(name + '在' + place + '分析区域：某地纬度 ' + lat + '°' + (north ? 'N' : 'S') + '，海拔约 ' + elev + ' m，年降水量约 ' + rain + ' mm。按纬度划分，该地位于（　）',
      zone, ['热带', '温带', '寒带', '亚热带'].filter((s) => s !== zone),
      '五带划分：23.5°以内热带，23.5°~66.5°温带，66.5°以上寒带。纬度 ' + lat + '° 属于' + zone + '。海拔和降水影响气候但不改变温度带划分。',
      board4('①纬度 ' + lat + '°', '②对照 23.5°/66.5° 界线', '③属于' + zone, '④海拔不改变温度带'));
  },
  // 8 地图方向与距离（比例尺 / 方位角）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const mapCm = dec1(rng, 2, 45), scaleKm = pick(rng, [1, 2, 5, 10, 20, 50, 100]);
      const ans = Math.round(mapCm * scaleKm * 10) / 10;
      return numQ(rng, name + '在' + place + '看地图：图上 1 厘米代表实际 ' + scaleKm + ' 千米，量得两地图上距离 ' + fmt(mapCm) + ' 厘米，实际距离约（　）千米。',
        ans, [Math.round(mapCm / scaleKm * 10) / 10, Math.round(ans * 10 * 10) / 10, Math.round(ans / 10 * 10) / 10, Math.round((mapCm + scaleKm) * 10) / 10].filter((v) => Math.abs(v - ans) > 0.01),
        '实际距离=图上距离×每厘米代表的千米数=' + fmt(mapCm) + '×' + scaleKm + '=' + fmt(ans) + ' 千米。',
        board4('①实际=图上×比例', '②' + fmt(mapCm) + '×' + scaleKm, '③约 ' + fmt(ans) + ' 千米', '④单位千米'));
    }
    const bearing = ri(rng, 0, 359);
    const dirs = ['正北', '东北', '正东', '东南', '正南', '西南', '正西', '西北'];
    const dir = dirs[Math.round(bearing / 45) % 8];
    const dist = dec1(rng, 5, 200);
    return txtQ(name + '在' + place + '用指南针定向：某目标在观测点方位角 ' + bearing + '°（从正北顺时针量）、距离 ' + fmt(dist) + ' km 处，该目标位于观测点的（　）方向。',
      dir, dirs.filter((d) => d !== dir).slice(0, 3).concat([dirs[(Math.round(bearing / 45) + 4) % 8]]),
      '方位角 0°正北、90°正东、180°正南、270°正西。' + bearing + '° 对应' + dir + '方向。',
      board4('①方位角从正北顺时针', '②每45°一个方位', '③' + bearing + '°→' + dir, '④距离不影响方向'));
  },
  // 9 地球运动（正午太阳高度 / 昼夜长短）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const lat = ri(rng, 0, 120) / 2, decl = pick(rng, [-23.5, 0, 23.5]), lon = ri(rng, 1, 179);
      const dateTxt = decl === 23.5 ? '夏至日' : decl === -23.5 ? '冬至日' : '春分日';
      const H = 90 - Math.abs(lat - decl);
      return numQ(rng, name + '在' + place + '计算太阳高度：某地坐标 (' + fmt(lat) + '°N, ' + lon + '°E)，' + dateTxt + '（太阳直射 ' + (decl === 0 ? '赤道' : Math.abs(decl) + '°' + (decl > 0 ? 'N' : 'S')) + '）正午太阳高度是（　）°。',
        H, [90 - lat, lat + Math.abs(decl), Math.abs(lat - decl), 90].filter((v) => Math.abs(v - H) > 0.01),
        '正午太阳高度 H=90°−|纬度−直射点纬度|=90°−|' + fmt(lat) + '−(' + decl + ')|=' + fmt(H) + '°。经度不影响正午太阳高度。',
        board4('①H=90°−纬度差', '②纬度差 ' + fmt(Math.abs(lat - decl)) + '°', '③H=' + fmt(H) + '°', '④直射点最高90°'), '°');
    }
    const lat = ri(rng, 10, 60), lon2 = ri(rng, 1, 179);
    const season = pick(rng, ['夏至日', '冬至日']);
    const ans = season === '夏至日' ? '昼长夜短，且纬度越高昼越长' : '昼短夜长，且纬度越高昼越短';
    return txtQ(name + '在' + place + '观察昼夜：坐标 (' + lat + '°N, ' + lon2 + '°E) 的某地在' + season + '的昼夜情况是（　）',
      ans, ['昼长夜短，且纬度越高昼越长', '昼短夜长，且纬度越高昼越短', '昼夜等长', '出现极夜'].filter((s) => s !== ans),
      season === '夏至日' ? '夏至太阳直射北回归线，北半球昼长夜短，纬度越高昼越长，北极圈内极昼。' : '冬至太阳直射南回归线，北半球昼短夜长，纬度越高昼越短，北极圈内极夜。',
      board4('①判断直射点位置', '②北半球昼夜情况', '③纬度越高差异越大', '④结论如上'));
  },
  // 10 等高线地形图判读（相对高度 / 坡度）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const h1 = ri(rng, 50, 3000), diff = ri(rng, 30, 1500), h2 = h1 + diff;
      return numQ(rng, name + '在' + place + '看等高线图：甲地海拔 ' + h2 + ' m、乙地海拔 ' + h1 + ' m，两地相对高度是（　）m。',
        diff, [h1 + h2, h2, h1, diff * 2].filter((v) => v !== diff),
        '相对高度=两地海拔之差=' + h2 + '−' + h1 + '=' + diff + ' m。海拔是相对海平面的高度。',
        board4('①相对高度=海拔差', '②' + h2 + '−' + h1, '③得 ' + diff + ' m', '④海拔对海平面'));
    }
    const diff = ri(rng, 20, 800), dist = ri(rng, Math.max(100, Math.ceil(diff * 1.3)), 5000);
    const slope = diff / dist * 100, ans = Math.round(slope * 10) / 10;
    return numQ(rng, name + '在' + place + '估算坡度：山坡上两点高差 ' + diff + ' m、水平距离 ' + dist + ' m，该坡面坡度约（　）%。（坡度=高差÷水平距离×100%，保留一位小数）',
      ans, [Math.round(dist / diff * 1000) / 10, Math.round(slope * 10 * 10) / 10, Math.round(slope / 2 * 10) / 10, diff].filter((v) => Math.abs(v - ans) > 0.1),
      '坡度=' + diff + '÷' + dist + '×100%≈' + fmt(ans) + '%。等高线越密坡度越陡。',
      board4('①坡度=高差/水平距', '②' + diff + '÷' + dist, '③约 ' + fmt(ans) + '%', '④等高线密则陡'));
  },
  // 11 气温降水数据计算（年较差 / 年均温）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    const tJan = ri(rng, -25, 25), tJul = Math.min(38, tJan + ri(rng, 5, 40));
    if (mode === 0) {
      return numQ(rng, name + '在' + place + '分析气候数据：某地1月均温 ' + tJan + ' ℃、7月均温 ' + tJul + ' ℃，该地气温年较差是（　）℃。',
        tJul - tJan, [tJul + tJan, (tJul + tJan) / 2, tJul, Math.abs(tJan)].filter((v) => v !== tJul - tJan),
        '气温年较差=最热月均温−最冷月均温=' + tJul + '−(' + tJan + ')=' + (tJul - tJan) + ' ℃。大陆性越强年较差越大。',
        board4('①年较差=最高−最低', '②' + tJul + '−(' + tJan + ')', '③得 ' + (tJul - tJan) + ' ℃', '④负数相减注意'));
    }
    const months = Array.from({ length: 12 }, (_, i) => Math.round(tJan + (tJul - tJan) * Math.sin(Math.PI * i / 11) + ri(rng, -2, 2)));
    const avg = months.reduce((s, v) => s + v, 0) / 12, ans = Math.round(avg * 10) / 10;
    return numQ(rng, name + '在' + place + '整理某地月均温（℃）：' + months.join('、') + '。该地年平均气温约（　）℃。（保留一位小数）',
      ans, [Math.max.apply(null, months), Math.min.apply(null, months), Math.round((tJan + tJul) / 2 * 10) / 10, Math.round(avg * 2 * 10) / 10].filter((v) => Math.abs(v - ans) > 0.1),
      '年平均气温=12个月均温之和÷12=' + months.reduce((s, v) => s + v, 0) + '÷12≈' + fmt(ans) + ' ℃。',
      board4('①12个月求和', '②除以12', '③约 ' + fmt(ans) + ' ℃', '④在最高最低之间'));
  },
  // 12 板块运动与地形变化
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const rate = dec1(rng, 10, 100) / 10, years = pick(rng, [100, 1000, 10000, 100000, 1000000]);
      const distM = rate / 100 * years;
      return numQ(rng, name + '在' + place + '查板块资料：某板块以每年 ' + fmt(rate) + ' cm 的速度移动，' + years + ' 年后移动了约（　）m。',
        Math.round(distM * 100) / 100, [Math.round(distM * 100 * 100) / 100, Math.round(distM / 100 * 100) / 100, rate * years, Math.round(distM * 2 * 100) / 100].filter((v) => Math.abs(v - distM) > 0.01),
        '距离=速度×时间=' + fmt(rate) + ' cm/年×' + years + ' 年=' + fmt(rate * years) + ' cm=' + fmt(Math.round(distM * 100) / 100) + ' m。板块运动缓慢但经年累月改变海陆格局。',
        board4('①距离=速度×时间', '②得 ' + fmt(rate * years) + ' cm', '③化 m', '④约 ' + fmt(Math.round(distM * 100) / 100) + ' m'));
    }
    const elev = ri(rng, 3000, 8800), rise = dec1(rng, 5, 50) / 10, years = pick(rng, [10, 50, 100, 500]);
    const newElev = Math.round((elev + rise / 100 * years) * 100) / 100;
    return numQ(rng, '某山峰现海拔约 ' + elev + ' m，每年上升约 ' + fmt(rise) + ' cm（' + name + '在' + place + '查资料），' + years + ' 年后海拔约（　）m。（不考虑侵蚀）',
      newElev, [elev + rise * years, elev, Math.round((elev + rise * years / 10) * 100) / 100, elev - rise].filter((v) => Math.abs(v - newElev) > 0.01),
      '上升量=' + fmt(rise) + ' cm/年×' + years + ' 年=' + fmt(rise * years) + ' cm=' + fmt(rise * years / 100) + ' m，新海拔约 ' + fmt(newElev) + ' m。板块挤压使山脉隆起。',
      board4('①上升量=速率×年数', '②化成 m', '③加原海拔', '④约 ' + fmt(newElev) + ' m'));
  },
];

// ================= 编程（12 个模板，Python 风格伪代码） =================
const CODE_GENS2 = [
  // 1 循环累加变体
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const start = ri(rng, 1, 200), step = ri(rng, 1, 20), count = ri(rng, 4, 60);
      const end = start + step * count; // range(start, end, step) 共 count 项
      const sum = count * (2 * start + (count - 1) * step) / 2;
      return numQ(rng, name + '在' + place + '写程序：s=0；for i in range(' + start + ', ' + end + ', ' + step + '): s += i。循环结束后 s = （　）',
        sum, [sum + end, count * start, sum - start, count * end].filter((v) => v !== sum),
        'range(' + start + ',' + end + ',' + step + ') 取 ' + start + '、' + (start + step) + '、…共 ' + count + ' 个数（不含 ' + end + '），等差数列求和=' + sum + '。',
        board4('①range 不含终点 ' + end, '②共 ' + count + ' 项', '③等差求和', '④s=' + sum));
    }
    if (mode === 1) {
      const n = ri(rng, 5, 200), k = ri(rng, 2, 15);
      let sum = 0;
      for (let i = 1; i <= n; i++) if (i % k === 0) sum += i;
      return numQ(rng, name + '在' + place + '写程序：s=0；for i in range(1, ' + (n + 1) + '): 若 i 能被 ' + k + ' 整除则 s += i。结束后 s = （　）',
        sum, [n * (n + 1) / 2, sum + k, sum - k, Math.floor(n / k) * k].filter((v) => v !== sum),
        '累加 1~' + n + ' 中 ' + k + ' 的倍数：' + k + '、' + (2 * k) + '、…，和为 ' + sum + '。条件判断决定是否累加。',
        board4('①找出 ' + k + ' 的倍数', '②逐个累加', '③s=' + sum, '④取余为0才加'));
    }
    const n = ri(rng, 3, 9), mul = ri(rng, 2, 5), p0 = ri(rng, 2, 50), vn = pick(rng, ['p', 's', 'total', 'result', 'ans']);
    let prod = p0;
    for (let i = 1; i <= n; i++) prod *= mul;
    return numQ(rng, name + '在' + place + '写程序：' + vn + '=' + p0 + '；for i in range(' + n + '): ' + vn + ' *= ' + mul + '。循环结束后 ' + vn + ' = （　）',
      prod, [mul * n, Math.pow(mul, n - 1), prod * mul, n * n].filter((v) => v !== prod),
      '循环执行 ' + n + ' 次，每次乘 ' + mul + '，p=' + p0 + '×' + mul + '^' + n + '=' + prod + '。',
      board4('①循环 ' + n + ' 次', '②每次乘 ' + mul, '③p=' + p0 + '×' + mul + '^' + n + '=' + prod, '④别漏初值'));
  },
  // 2 字符串操作（切片 / 重复 / 计数）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const letters = 'abcdefghjkmnpqrstuvwxyz';
    const len = ri(rng, 8, 16);
    let s = '';
    for (let i = 0; i < len; i++) s += letters[ri(rng, 0, letters.length - 1)];
    if (mode === 0) {
      const a = ri(rng, 0, len - 4), b = a + ri(rng, 2, len - a);
      const ans = s.slice(a, b);
      return txtQ(name + '在' + place + '处理字符串：s = "' + s + '"，s[' + a + ':' + b + '] 的值是（　）',
        '"' + ans + '"', ['"' + s.slice(a, b + 1) + '"', '"' + s.slice(a + 1, b) + '"', '"' + s.slice(b, a) + '"', '"' + s.slice(0, b) + '"', '"' + s.slice(a, Math.max(a, b - 1)) + '"', '"' + ans + s[0] + '"'].filter((x) => x !== '"' + ans + '"'),
        '切片 s[' + a + ':' + b + '] 取下标 ' + a + ' 到 ' + (b - 1) + ' 的字符（左闭右开），得 "' + ans + '"。下标从 0 开始。',
        board4('①下标从0开始', '②左闭右开 ' + a + '~' + (b - 1), '③得 "' + ans + '"', '④不含下标 ' + b));
    }
    if (mode === 1) {
      const ch = s[ri(rng, 0, len - 1)];
      const cnt = s.split('').filter((c) => c === ch).length;
      const extra = ri(rng, 1, 9);
      return numQ(rng, name + '在' + place + '统计字符：s = "' + s + '"，s.count("' + ch + '") + ' + extra + ' 的值是（　）',
        cnt + extra, [cnt, cnt + extra + 1, len, extra].filter((v) => v !== cnt + extra),
        '"' + ch + '" 在 s 中出现 ' + cnt + ' 次，再加 ' + extra + ' 得 ' + (cnt + extra) + '。',
        board4('①数 "' + ch + '" 出现次数 ' + cnt, '②加 ' + extra, '③得 ' + (cnt + extra), '④逐个字符数'));
    }
    const word = pick(rng, ['ab', 'xy', 'code', 'hi', 'ok', 'sun', 'cat', 'dog', 'star', 'moon', 'book', 'fish', 'tree', 'rain', 'snow', 'bird', 'jump', 'play', 'read', 'sing']);
    const times = ri(rng, 2, 12), add = pick(rng, ['!', '?', '#', '*', '@', '~', '+', '=']);
    const ans = word.repeat(times) + add;
    return txtQ(name + '在' + place + '拼字符串："' + word + '" * ' + times + ' + "' + add + '" 的结果是（　）',
      '"' + ans + '"', ['"' + word.repeat(times - 1) + add + '"', '"' + add + word.repeat(times) + '"', '"' + word.repeat(times + 1) + '"', '"' + (word + add).repeat(times) + '"'].filter((x) => x !== '"' + ans + '"'),
      '字符串乘整数表示重复："' + word + '" 重复 ' + times + ' 次再加 "' + add + '"，得 "' + ans + '"。',
      board4('①先重复 ' + times + ' 次', '②再拼接 "' + add + '"', '③得 "' + ans + '"', '④乘法优先于加法'));
  },
  // 3 列表操作
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    const n = ri(rng, 5, 9);
    const arr = Array.from({ length: n }, () => ri(rng, 2, 99));
    const arrTxt = '[' + arr.join(', ') + ']';
    if (mode === 0) {
      const idx = ri(rng, 0, n - 1);
      return numQ(rng, name + '在' + place + '操作列表：a = ' + arrTxt + '，a[' + idx + '] + a[-1] 的值是（　）',
        arr[idx] + arr[n - 1], [arr[idx], arr[n - 1], arr[0] + arr[n - 1], arr[idx] + arr[0]].filter((v) => v !== arr[idx] + arr[n - 1]),
        'a[' + idx + ']=' + arr[idx] + '（下标从0开始），a[-1] 是最后一个元素 ' + arr[n - 1] + '，和为 ' + (arr[idx] + arr[n - 1]) + '。',
        board4('①a[' + idx + ']=' + arr[idx], '②a[-1]=' + arr[n - 1], '③相加得 ' + (arr[idx] + arr[n - 1]), '④负下标从尾数'));
    }
    if (mode === 1) {
      const add = ri(rng, 2, 99);
      const sorted = arr.concat([add]).sort((x, y) => x - y);
      return txtQ(name + '在' + place + '操作列表：a = ' + arrTxt + '；a.append(' + add + ')；a.sort()。此时 a[0] 和 a[-1] 分别是（　）',
        sorted[0] + ' 和 ' + sorted[sorted.length - 1],
        [Math.min.apply(null, arr) + ' 和 ' + Math.max.apply(null, arr),
         sorted[sorted.length - 1] + ' 和 ' + sorted[0],
         arr[0] + ' 和 ' + add,
         sorted[1] + ' 和 ' + sorted[sorted.length - 1],
         sorted[0] + ' 和 ' + sorted[sorted.length - 2],
         (sorted[0] + 1) + ' 和 ' + sorted[sorted.length - 1]].filter((x) => x !== sorted[0] + ' 和 ' + sorted[sorted.length - 1]),
        'append 把 ' + add + ' 加到末尾，sort 从小到大排序，a[0] 是最小值 ' + sorted[0] + '，a[-1] 是最大值 ' + sorted[sorted.length - 1] + '。',
        board4('①append 加入 ' + add, '②sort 升序', '③首尾即最小最大', '④' + sorted[0] + ' 和 ' + sorted[sorted.length - 1]));
    }
    const sum = arr.reduce((s, v) => s + v, 0), mx = Math.max.apply(null, arr);
    return numQ(rng, name + '在' + place + '统计列表：a = ' + arrTxt + '，sum(a) − max(a) 的值是（　）',
      sum - mx, [sum, sum + mx, mx, sum - arr[0]].filter((v) => v !== sum - mx),
      'sum(a)=' + sum + '，max(a)=' + mx + '，相减得 ' + (sum - mx) + '。',
      board4('①sum=' + sum, '②max=' + mx, '③相减得 ' + (sum - mx), '④内置函数直接用'));
  },
  // 4 字典操作
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    const keys = shuffle(rng, ['语文', '数学', '英语', '物理', '化学', '生物', '地理', '历史']).slice(0, 4);
    const vals = keys.map(() => ri(rng, 45, 100));
    const dictTxt = '{' + keys.map((k, i) => '"' + k + '": ' + vals[i]).join(', ') + '}';
    const mode = ri(rng, 0, 2);
    if (mode === 0) {
      const idx = ri(rng, 0, 3), add = ri(rng, 1, 20);
      return numQ(rng, name + '在' + place + '记录成绩：score = ' + dictTxt + '，score["' + keys[idx] + '"] + ' + add + ' 的值是（　）',
        vals[idx] + add, [vals[idx], vals[(idx + 1) % 4] + add, vals[idx] - add, add].filter((v) => v !== vals[idx] + add),
        '用键 "' + keys[idx] + '" 取值 ' + vals[idx] + '，加 ' + add + ' 得 ' + (vals[idx] + add) + '。字典用键访问不用下标。',
        board4('①按键取值 ' + vals[idx], '②加 ' + add, '③得 ' + (vals[idx] + add), '④键要写对'));
    }
    if (mode === 1) {
      const idx = ri(rng, 0, 3), newVal = ri(rng, 45, 100);
      const total = vals.reduce((s, v) => s + v, 0) - vals[idx] + newVal;
      return numQ(rng, name + '在' + place + '改成绩：score = ' + dictTxt + '；score["' + keys[idx] + '"] = ' + newVal + '。此时四科总分是（　）',
        total, [vals.reduce((s, v) => s + v, 0), total + vals[idx], total - newVal, newVal * 4].filter((v) => v !== total),
        '"' + keys[idx] + '" 的值由 ' + vals[idx] + ' 改为 ' + newVal + '，总分=' + vals.map((v, i) => i === idx ? newVal : v).join('+') + '=' + total + '。给已有键赋值是修改不是新增。',
        board4('①修改 "' + keys[idx] + '" 为 ' + newVal, '②四科相加', '③总分 ' + total, '④已有键赋值=修改'));
    }
    const avg = Math.round(vals.reduce((s, v) => s + v, 0) / 4 * 10) / 10;
    return numQ(rng, name + '在' + place + '算平均分：score = ' + dictTxt + '，四科平均分是（　）。（保留一位小数）',
      avg, [Math.max.apply(null, vals), Math.round(avg * 2 * 10) / 10, vals[0], Math.round(vals.reduce((s, v) => s + v, 0) / 5 * 10) / 10].filter((v) => Math.abs(v - avg) > 0.01),
      '总分=' + vals.join('+') + '=' + vals.reduce((s, v) => s + v, 0) + '，平均=' + vals.reduce((s, v) => s + v, 0) + '÷4=' + fmt(avg) + '。',
      board4('①四科求和', '②除以4', '③平均 ' + fmt(avg), '④values() 取所有值'));
  },
  // 5 条件分支
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const score = ri(rng, 30, 100), tA = pick(rng, [85, 88, 90, 92, 95]), tB = tA - pick(rng, [8, 10, 12]), tC = tB - pick(rng, [15, 18, 20, 25]);
      const grade = score >= tA ? 'A' : score >= tB ? 'B' : score >= tC ? 'C' : 'D';
      return txtQ(name + '在' + place + '写评级程序：score = ' + score + '；if score>=' + tA + ': grade="A" elif score>=' + tB + ': grade="B" elif score>=' + tC + ': grade="C" else: grade="D"。grade 的值是（　）',
        '"' + grade + '"', ['"A"', '"B"', '"C"', '"D"'].filter((s) => s !== '"' + grade + '"'),
        score + ' 分落入 ' + grade + ' 档区间。条件从上往下依次判断，满足一个就不再往下。',
        board4('①从第一个条件判断', '②' + score + ' 分落入区间', '③grade="' + grade + '"', '④满足即停'));
    }
    const x = ri(rng, -50, 80), t1 = ri(rng, -20, 20), t2 = t1 + ri(rng, 10, 40);
    const a = ri(rng, 2, 30), b = ri(rng, 2, 30), c = ri(rng, 2, 30);
    const ans = x > t2 ? a : x > t1 ? b : c;
    return numQ(rng, name + '在' + place + '写程序：x = ' + x + '；if x > ' + t2 + ': y = ' + a + ' elif x > ' + t1 + ': y = ' + b + ' else: y = ' + c + '。y 的值是（　）',
      ans, [a, b, c, x].filter((v) => v !== ans),
      'x=' + x + (x > t2 ? ' > ' + t2 + '，执行第一个分支 y=' + a + '。' : x > t1 ? ' 不大于 ' + t2 + ' 但大于 ' + t1 + '，执行 elif 分支 y=' + b + '。' : ' 不大于 ' + t1 + '，执行 else 分支 y=' + c + '。'),
      board4('①先判 x>' + t2, '②再判 x>' + t1, '③执行对应分支', '④y=' + ans));
  },
  // 6 函数返回值
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const a = ri(rng, 2, 25), b = ri(rng, -30, 40), x = ri(rng, -15, 30);
      return numQ(rng, name + '在' + place + '定义函数：def f(x): return ' + a + '*x ' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + '。f(' + x + ') 的值是（　）',
        a * x + b, [a * x - b, a + x + b, a * (x + b), -(a * x + b)].filter((v) => v !== a * x + b),
        '把 x=' + x + ' 代入：' + a + '×(' + x + ')' + sg(b) + '=' + (a * x + b) + '。return 把结果返回给调用处。',
        board4('①代入 x=' + x, '②先乘后加', '③返回 ' + (a * x + b), '④负数加括号'));
    }
    if (mode === 1) {
      const a = ri(rng, 2, 15), b = ri(rng, 2, 15), x = ri(rng, 1, 20), y = ri(rng, 1, 20);
      const ans = a * x + b * y;
      return numQ(rng, name + '在' + place + '定义函数：def g(x, y): return ' + a + '*x + ' + b + '*y。g(' + x + ', ' + y + ') + g(' + y + ', ' + x + ') 的值是（　）',
        ans + (a * y + b * x), [ans, ans * 2, a * y + b * x, (a + b) * (x + y) + 1].filter((v) => v !== ans + a * y + b * x),
        'g(' + x + ',' + y + ')=' + ans + '，g(' + y + ',' + x + ')=' + (a * y + b * x) + '，相加得 ' + (ans + a * y + b * x) + '。参数顺序不能交换。',
        board4('①分别代入两次', '②' + ans + ' 与 ' + (a * y + b * x), '③相加', '④得 ' + (ans + a * y + b * x)));
    }
    const n = ri(rng, 3, 30), k = ri(rng, 2, 12);
    let ans = 0;
    for (let i = 1; i <= n; i++) ans += i * k;
    return numQ(rng, name + '在' + place + '定义函数：def h(n): s=0；for i in range(1, n+1): s += i*' + k + '；return s。h(' + n + ') 的值是（　）',
      ans, [k * n * (n + 1) / 2 + k, n * (n + 1) / 2, ans - k * n, k * n * n].filter((v) => v !== ans),
      'h(' + n + ')=' + k + '×(1+2+…+' + n + ')=' + k + '×' + (n * (n + 1) / 2) + '=' + ans + '。',
      board4('①累加 i×' + k, '②提取公因数 ' + k, '③1到' + n + '求和', '④得 ' + ans));
  },
  // 7 排序与查找步数（二分查找 / 冒泡交换）
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES); void lv; void ctx;
    if (ri(rng, 0, 1) === 0) {
      const n = pick(rng, [7, 15, 16, 31, 32, 63, 64, 100, 128, 255, 256, 1000]);
      const start = ri(rng, 1, 50), step = ri(rng, 1, 9);
      const arr = Array.from({ length: n }, (_, i) => start + i * step);
      const targetIdx = ri(rng, 0, n - 1), target = arr[targetIdx];
      let lo = 0, hi = n - 1, steps = 0;
      while (lo <= hi) {
        steps++;
        const mid = Math.floor((lo + hi) / 2);
        if (arr[mid] === target) break;
        if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
      }
      return numQ(rng, name + '在' + place + '用二分查找：在有序列表 [' + arr[0] + ', ' + arr[1] + ', ' + arr[2] + ', …, ' + arr[n - 1] + ']（共 ' + n + ' 个数）中查找 ' + target + '，每次与中间元素比较，共比较（　）次找到。',
        steps, [steps + 1, Math.max(1, steps - 1), targetIdx + 1, Math.ceil(Math.log2(n)) + 2].filter((v) => v !== steps),
        '二分查找每次排除一半，模拟比较过程共 ' + steps + ' 次找到 ' + target + '。' + n + ' 个数最多约 ' + Math.ceil(Math.log2(n + 1)) + ' 次，远快于逐个查找。',
        board4('①取中间元素比较', '②大则查右半，小则查左半', '③共比较 ' + steps + ' 次', '④前提是已排序'));
    }
    const n = ri(rng, 4, 7);
    const arr = shuffle(rng, Array.from({ length: n }, (_, i) => (i + 1) * ri(rng, 1, 1) + ri(rng, 0, 0))).map((v, i) => v + i * 0);
    // 构造互不相同的乱序数组
    const base = shuffle(rng, [3, 7, 11, 15, 19, 23, 27, 31].slice(0, n + 1)).slice(0, n);
    void arr;
    let swaps = 0;
    const a = base.slice();
    for (let i = 0; i < n; i++) for (let j = 0; j < n - 1 - i; j++) if (a[j] > a[j + 1]) { const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; swaps++; }
    return numQ(rng, name + '在' + place + '用冒泡排序把列表 [' + base.join(', ') + '] 从小到大排序，相邻元素比较后交换的次数共（　）次。',
      swaps, [swaps + 1, Math.max(0, swaps - 1), n * (n - 1) / 2, n].filter((v) => v !== swaps),
      '模拟冒泡过程：每趟把最大数沉到末尾，共交换 ' + swaps + ' 次。交换次数等于逆序对个数。',
      board4('①逐趟相邻比较', '②大数后移交换', '③共交换 ' + swaps + ' 次', '④等于逆序对数'));
  },
  // 8 进制转换
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const n = ri(rng, 5, 5000);
      const bin = n.toString(2);
      return txtQ(name + '在' + place + '做进制转换：十进制数 ' + n + ' 化成二进制是（　）',
        bin, [(n + 1).toString(2), (n - 1).toString(2), bin.split('').reverse().join(''), n.toString(8)].filter((s) => s !== bin),
        '除 2 取余、逆序排列：' + n + ' 的二进制是 ' + bin + '。验算：各位权值相加等于 ' + n + '。',
        board4('①除2取余', '②余数逆序排', '③得 ' + bin, '④按权展开验算'));
    }
    if (mode === 1) {
      const bits = ri(rng, 4, 13);
      let bin = '1';
      for (let i = 1; i < bits; i++) bin += ri(rng, 0, 1);
      const n = parseInt(bin, 2);
      return numQ(rng, name + '在' + place + '做进制转换：二进制数 ' + bin + ' 化成十进制是（　）',
        n, [n + 1, n - 1, parseInt(bin, 8), bin.length * 10].filter((v) => v !== n),
        '按权展开：' + bin.split('').map((d, i) => d + '×2^' + (bits - 1 - i)).join('+') + '=' + n + '。',
        board4('①每位乘 2 的幂', '②从右起权 1,2,4,8…', '③相加得 ' + n, '④最高位权最大'));
    }
    const n = ri(rng, 16, 60000);
    const hex = n.toString(16).toUpperCase();
    return txtQ(name + '在' + place + '做进制转换：十进制数 ' + n + ' 化成十六进制是（　）',
      hex, [(n + 1).toString(16).toUpperCase(), (n - 1).toString(16).toUpperCase(), n.toString(8), hex.split('').reverse().join('')].filter((s) => s !== hex),
      '除 16 取余逆序，10~15 用 A~F 表示：' + n + ' 的十六进制是 ' + hex + '。',
      board4('①除16取余', '②10以上用A~F', '③逆序得 ' + hex, '④按权验算'));
  },
  // 9 逻辑运算
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const x = ri(rng, -30, 80), t1 = ri(rng, -10, 40), t2 = t1 + ri(rng, 5, 40);
      const useAnd = rng() < 0.5;
      const result = useAnd ? (x > t1 && x < t2) : (x > t2 || x < t1);
      return txtQ(name + '在' + place + '写判断：x = ' + x + '，表达式 ' + (useAnd ? 'x > ' + t1 + ' and x < ' + t2 : 'x > ' + t2 + ' or x < ' + t1) + ' 的值是（　）',
        result ? 'True' : 'False', [result ? 'False' : 'True', 'None', '报错'],
        'x=' + x + '：x>' + t1 + ' 为 ' + (x > t1) + '，' + (useAnd ? 'x<' + t2 + ' 为 ' + (x < t2) + '，and 两边都真才真' : 'x>' + t2 + ' 为 ' + (x > t2) + '、x<' + t1 + ' 为 ' + (x < t1) + '，or 一边真就真') + '，结果 ' + (result ? 'True' : 'False') + '。',
        board4('①分别判两边', '②' + (useAnd ? 'and 全真才真' : 'or 一真就真'), '③结果 ' + (result ? 'True' : 'False'), '④注意比较符号'));
    }
    const a = ri(rng, 2, 60), b = ri(rng, 2, 60), c = ri(rng, 2, 60);
    const expr = pick(rng, [
      ['not (' + a + ' > ' + b + ')', !(a > b)],
      [a + ' % 2 == 0 and ' + b + ' % 2 == 1', a % 2 === 0 && b % 2 === 1],
      [a + ' + ' + b + ' > ' + c + ' or ' + a + ' == ' + b, a + b > c || a === b],
      ['not (' + a + ' < ' + b + ' or ' + b + ' < ' + c + ')', !(a < b || b < c)],
    ]);
    return txtQ(name + '在' + place + '算逻辑表达式：' + expr[0] + ' 的值是（　）',
      expr[1] ? 'True' : 'False', [expr[1] ? 'False' : 'True', 'None', '0'],
      '先算比较再算逻辑：表达式结果为 ' + (expr[1] ? 'True' : 'False') + '。not 优先级高于 and，and 高于 or。',
      board4('①先算括号和比较', '②再 not、and、or', '③结果 ' + (expr[1] ? 'True' : 'False'), '④优先级别弄反'));
  },
  // 10 递归变体
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const n = ri(rng, 3, 9), k = ri(rng, 1, 9), base0 = ri(rng, 1, 20);
      let fact = base0;
      for (let i = 2; i <= n; i++) fact *= k * i;
      return numQ(rng, name + '在' + place + '写递归：def f(n): 若 n<=1 返回 ' + base0 + '，否则返回 ' + k + '*n*f(n-1)。f(' + n + ') 的值是（　）',
        fact, [Math.round(fact / (k * n)), fact * (n + 1), n * n * k, fact - n].filter((v) => v !== fact),
        '展开：f(' + n + ')=' + k + '^' + (n - 1) + '×' + n + '!×' + base0 + '=' + fact + '。递归要有终止条件 n<=1，每层乘 ' + k + '×层数。',
        board4('①展开递归', '②每层乘 ' + k + '×n', '③得 ' + fact, '④终止条件防无限递归'));
    }
    if (mode === 1) {
      const n = ri(rng, 5, 16), f1 = ri(rng, 1, 20), f2 = ri(rng, 1, 20);
      let a = f1, b = f2;
      for (let i = 3; i <= n; i++) { const t = a + b; a = b; b = t; }
      const ans = b;
      return numQ(rng, name + '在' + place + '写递归数列：f(1)=' + f1 + '，f(2)=' + f2 + '，f(n)=f(n-1)+f(n-2)。f(' + n + ') 的值是（　）',
        ans, [ans + n, ans - f1, n * n, ans * 2].filter((v) => v !== ans),
        '数列从 ' + f1 + '、' + f2 + ' 开始，每项等于前两项和，逐项算到第 ' + n + ' 项是 ' + ans + '。',
        board4('①写出数列前几项', '②每项=前两项和', '③第 ' + n + ' 项 ' + ans, '④从 f(1) 数起'));
    }
    const base = ri(rng, 2, 6), n = ri(rng, 3, 8), add = ri(rng, 1, 20);
    let ans = add;
    for (let i = 0; i < n; i++) ans = ans * base;
    return numQ(rng, name + '在' + place + '写递归：def f(n): 若 n==0 返回 ' + add + '，否则返回 ' + base + '*f(n-1)。f(' + n + ') 的值是（　）',
      ans, [add * Math.pow(base, n - 1), add + base * n, ans * base, Math.pow(base, n)].filter((v) => v !== ans),
      'f(' + n + ')=' + base + '^' + n + '×f(0)=' + Math.pow(base, n) + '×' + add + '=' + ans + '。每层乘一次 ' + base + '。',
      board4('①展开 ' + n + ' 层', '②每层乘 ' + base, '③' + add + '×' + base + '^' + n, '④得 ' + ans));
  },
  // 11 变量运算与交换 / 运算优先级
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 2); void lv; void ctx;
    if (mode === 0) {
      const a = ri(rng, 3, 90), b = ri(rng, 3, 90), c = ri(rng, 2, 30);
      return numQ(rng, name + '在' + place + '算表达式：' + a + ' + ' + b + ' * ' + c + ' − ' + a + ' // ' + c + ' 的值是（　）（// 是整除）',
        a + b * c - Math.floor(a / c), [(a + b) * c - Math.floor(a / c), a + b * c - a / c, b * c, a + b * c].map((v) => Math.round(v * 100) / 100).filter((v) => Math.abs(v - (a + b * c - Math.floor(a / c))) > 0.01),
        '先乘除后加减：' + b + '×' + c + '=' + (b * c) + '，' + a + '//' + c + '=' + Math.floor(a / c) + '（整除取商），结果=' + a + '+' + (b * c) + '−' + Math.floor(a / c) + '=' + (a + b * c - Math.floor(a / c)) + '。',
        board4('①先算乘法和整除', '②' + (b * c) + ' 与 ' + Math.floor(a / c), '③再加减', '④得 ' + (a + b * c - Math.floor(a / c))));
    }
    if (mode === 1) {
      const a = ri(rng, 5, 99); let b = ri(rng, 5, 99); if (b === a) b += 1;
      return txtQ(name + '在' + place + '交换变量：a = ' + a + '，b = ' + b + '；a, b = b, a。此时 a 和 b 分别是（　）',
        a === b ? a + ' 和 ' + b : b + ' 和 ' + a,
        [a + ' 和 ' + b, b + ' 和 ' + b, a + ' 和 ' + a].filter((s) => s !== (b + ' 和 ' + a)),
        'a, b = b, a 是同时赋值，右边先打包成 (' + b + ', ' + a + ') 再分别赋给 a、b，所以 a=' + b + '，b=' + a + '，完成交换。',
        board4('①右边先求值打包', '②再同时赋值', '③a=' + b + '，b=' + a, '④不用临时变量'));
    }
    const a = ri(rng, 10, 500), b = ri(rng, 3, 40);
    return numQ(rng, name + '在' + place + '算取余：' + a + ' % ' + b + ' + ' + a + ' // ' + b + ' 的值是（　）',
      (a % b) + Math.floor(a / b), [a % b, Math.floor(a / b), a - b, (a % b) * Math.floor(a / b)].filter((v) => v !== (a % b) + Math.floor(a / b)),
      a + '÷' + b + ' 商 ' + Math.floor(a / b) + ' 余 ' + (a % b) + '，余数加商=' + ((a % b) + Math.floor(a / b)) + '。% 取余数，// 取商。',
      board4('①' + a + '÷' + b + ' 商 ' + Math.floor(a / b) + ' 余 ' + (a % b), '②余+商', '③得 ' + ((a % b) + Math.floor(a / b)), '④% 和 // 别混'));
  },
  // 12 嵌套循环计数
  (rng, lv, ctx) => {
    const name = pick(rng, NAMES), place = pick(rng, PLACES), mode = ri(rng, 0, 1); void lv; void ctx;
    if (mode === 0) {
      const m = ri(rng, 2, 60), n = ri(rng, 2, 60), add = ri(rng, 1, 20);
      return numQ(rng, name + '在' + place + '写嵌套循环：count=0；for i in range(' + m + '): for j in range(' + n + '): count += ' + add + '。结束后 count = （　）',
        m * n * add, [m * n, (m + n) * add, m * n * add + add, m * add].filter((v) => v !== m * n * add),
        '内层循环每轮执行 ' + n + ' 次，外层 ' + m + ' 轮，共执行 ' + (m * n) + ' 次，每次加 ' + add + '，count=' + (m * n * add) + '。嵌套循环次数相乘。',
        board4('①内层 ' + n + ' 次', '②外层 ' + m + ' 轮', '③共 ' + (m * n) + ' 次×' + add, '④count=' + (m * n * add)));
    }
    const n = ri(rng, 3, 60);
    let total = 0;
    for (let i = 1; i <= n; i++) total += i;
    const ch = pick(rng, ['*', '#', '@', '+']);
    return numQ(rng, name + '在' + place + '打印三角形图案：第 1 行 ' + ch + '，第 2 行 ' + ch + ch + '，…，共 ' + n + ' 行，第 i 行有 i 个 ' + ch + '。一共打印了（　）个 ' + ch + '。',
      total, [n * n, n * (n + 1), total - n, n * (n - 1) / 2].filter((v) => v !== total),
      '总数=1+2+…+' + n + '=' + n + '×' + (n + 1) + '÷2=' + total + ' 个。嵌套循环外层控制行、内层控制每行个数。',
      board4('①每行个数 1 到 ' + n, '②等差求和', '③共 ' + total + ' 个', '④外层行内层列'));
  },
];

export { MATH_GENS2, PHYSICS_GENS2, CHEM_GENS2, BIO_GENS2, GEO_GENS2, CODE_GENS2 };
