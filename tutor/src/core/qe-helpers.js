// 题目生成引擎共享工具：种子随机、格式化、数值/文本题构造。
function hashSeed(text) {
  let h = 2166136261;
  const s = String(text || '');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function makeRng(seedText) {
  let t = hashSeed(seedText) || 1;
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
const NAMES = ['小明', '小红', '小华', '小丽', '小强', '小芳', '小杰', '小敏', '小涛', '小雪', '小宇', '小晨'];
const PLACES = ['学校', '图书馆', '公园', '车站', '农场', '工厂', '书店', '操场', '社区', '实验室'];
const GOODS = ['练习本', '铅笔', '苹果', '橘子', '矿泉水', '面包', '贴纸', '气球', '橡皮', '尺子'];

function fmt(n) {
  if (typeof n !== 'number' || !isFinite(n)) return String(n);
  const r = Math.round(n * 10000) / 10000;
  return String(r).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; }
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : n + '/' + d;
}


function ri(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
// 数值题：正确答案 + 常见错误干扰项，去重补齐
function numQ(rng, stem, ans, wrongs, why, board, unit) {
  const u = unit || '';
  const seen = new Set([fmt(ans)]);
  const opts = [fmt(ans) + u];
  for (const w of wrongs) {
    if (opts.length >= 4) break;
    if (typeof w !== 'number' || !isFinite(w)) continue;
    const s = fmt(w);
    if (seen.has(s)) continue;
    seen.add(s); opts.push(s + u);
  }
  let d = 1;
  while (opts.length < 4) {
    const w = ans + d * (Math.abs(ans) >= 10 ? 2 : 1);
    if (!seen.has(fmt(w))) { seen.add(fmt(w)); opts.push(fmt(w) + u); }
    d++;
  }
  return { q: stem, options: opts, answer: opts[0], why, board };
}
function txtQ(stem, ans, wrongs, why, board) {
  const opts = [ans];
  for (const w of wrongs) { if (opts.length < 4 && !opts.includes(w)) opts.push(w); }
  return { q: stem, options: opts, answer: ans, why, board };
}
function board4(a, b, c, d) { return [a, b, c, d]; }

export { hashSeed, makeRng, NAMES, PLACES, GOODS, fmt, gcd, frac, ri, pick, shuffle, numQ, txtQ, board4 };
