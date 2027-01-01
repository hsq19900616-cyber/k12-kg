// 全站文字对比度审计 + 逐页手机截图
// node scripts/selftest_contrast.mjs --shots
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html');
const SHOTS = process.argv.includes('--shots');
const PORT = 9600 + Math.floor(Math.random() * 300);
function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) for (const d of fs.readdirSync(cache).sort().reverse())
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      const p = path.join(cache, d, rel); if (fs.existsSync(p)) return p;
    }
  return 'chromium';
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-contrast-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map();
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find(t => t.type === 'page');
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej });
        ws.onmessage = ev => {
          const m = JSON.parse(ev.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
        };
        return;
      }
    } catch { } await sleep(200);
  } throw new Error('CDP失败');
}
const cdp = (method, params = {}) => new Promise(res => { const id = ++msgId; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })) });
async function ev(e) {
  const r = await cdp('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600));
  return r.result?.result?.value;
}
async function shot(name) {
  if (!SHOTS) return;
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  const out = path.join(ROOT, '..', 'your_files', name);
  fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
  console.log('截图', out);
}
const AUDIT = `(() => {
  function parse(c){const m=c.match(/rgba?\\(([^)]+)\\)/);if(!m)return null;
    const p=m[1].split(',').map(Number);return{r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}
  function lum({r,g,b}){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)}
  function ratio(f,b){const l1=lum(f),l2=lum(b);
    return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
  function effBg(el,fg){let n=el;
    while(n&&n!==document.documentElement){const cs=getComputedStyle(n);
      const c=parse(cs.backgroundColor);if(c&&c.a>0.85)return c;
      const img=cs.backgroundImage;
      if(img&&img.includes('gradient')){const cols=[...img.matchAll(/rgba?\\([^)]+\\)/g)]
        .map(m=>parse(m[0])).filter(x=>x&&x.a>0.85);
        if(cols.length)return cols.reduce((a,b)=>ratio(fg,a)<ratio(fg,b)?a:b)}
      n=n.parentElement}
    return{r:21,g:13,b:7,a:1}}
  const bad=[];let total=0;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const seen=new Set();
  while(walker.nextNode()){
    const t=walker.currentNode;const txt=t.textContent.trim();
    if(!txt)continue;const el=t.parentElement;if(!el||seen.has(el))continue;
    const r=el.getBoundingClientRect();const cs=getComputedStyle(el);
    if(r.width===0||r.height===0||cs.visibility==='hidden'||cs.display==='none')continue;
    if(r.bottom<0||r.top>document.documentElement.scrollHeight)continue;
    // 只看当前可见页：元素须在视口横向内且祖先无 display:none（getBoundingClientRect 已保证）
    seen.add(el);total++;
    const fg=parse(cs.color);if(!fg||fg.a<0.5)continue;
    const bg=effBg(el,fg);const ra=ratio(fg,bg);
    const size=parseFloat(cs.fontSize);const bold=parseInt(cs.fontWeight)>=700;
    const need=(size>=24||(size>=18.66&&bold))?3:4.5;
    if(ra<need)bad.push({text:txt.slice(0,28),cls:(el.className&&el.className.baseVal!==undefined?'':String(el.className)).slice(0,40),
      tag:el.tagName,color:cs.color,bg:'rgb('+bg.r+','+bg.g+','+bg.b+')',
      ratio:Math.round(ra*100)/100,size,need});
  }
  return{total,badCount:bad.length,bad:bad.slice(0,40)};
})()`;

await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
// 测服务器拆分版（线上形态）：本地 http 服务 server/，含 app-typical-data.js
import http from 'node:http';
const srvDir = path.join(ROOT, 'server');
const srv = http.createServer((req, res) => {
  const f = req.url.startsWith('/app-typical-data.js') ? 'app-typical-data.js' : 'app.html';
  res.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : 'text/html');
  res.end(fs.readFileSync(path.join(srvDir, f)));
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
await cdp('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/app` });
await sleep(2400);
const leak = await ev(`(()=>{const t=document.body.innerText;
  return ['window.__typicalAPI','var DATA=window','if(!box)','mountEntries()']
    .filter(s=>t.includes(s))})()`);
console.log('代码泄漏检查:', leak.length ? '✗ ' + leak.join(',') : '✓ 无泄漏');

const pages = [
  ['login', 'AI私教对比度_登录.png', null],
  ['lecture', 'AI私教对比度_讲题.png', 'guest'],
  ['path', 'AI私教对比度_学习路径.png', null],
  ['lab', 'AI私教对比度_实验台.png', null],
  ['typical', 'AI私教对比度_典型题型.png', null],
  ['textbook', 'AI私教对比度_教材.png', null],
  ['mine', 'AI私教对比度_我的.png', null],
];
let grandBad = 0;
for (const [name, file, act] of pages) {
  if (act === 'guest') {
    await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
    await sleep(1000);
  } else if (name !== 'login') {
    await ev(`window.showPage('${name}')`); await sleep(900);
  }
  await ev(`window.scrollTo(0,0)`); await sleep(300);
  const res = await ev(AUDIT);
  grandBad += res.badCount;
  console.log(`\n== ${name}: 文本元素 ${res.total}，对比度不达标 ${res.badCount}`);
  for (const b of res.bad.slice(0, 14))
    console.log(`  ✗ ${b.ratio}:1 (需${b.need}) ${b.size}px .${b.cls} 「${b.text}」 ${b.color} on ${b.bg}`);
  await shot(file);
}
// 展开知识点 + 典型详情 + 作文页（用户截图三处）
const extras = [
  ['path展开', 'AI私教修复_学习路径展开.png', `window.showPage('path')`, 700,
    `document.querySelector('.linebtn')?.click();setTimeout(()=>document.querySelector('.lineexpand')?.scrollIntoView(),300)`],
  ['typical详情', 'AI私教修复_典型详情.png', `window.showPage('typical')`, 900,
    `document.querySelector('#typicalPage .typcard')?.click()`],
  ['作文', 'AI私教修复_作文.png', `window.showPage('composition')`, 900, `window.scrollTo(0,0)`],
];
for (const [name, file, go, wait, act] of extras) {
  await ev(go); await sleep(wait); await ev(act); await sleep(900);
  const res = await ev(AUDIT); grandBad += res.badCount;
  const lk = await ev(`['window.__typicalAPI','var DATA=window'].filter(s=>document.body.innerText.includes(s)).length`);
  if (lk) { grandBad++; console.log(`  ✗ ${name} 代码泄漏`) }
  console.log(`\n== ${name}: 文本元素 ${res.total}，对比度不达标 ${res.badCount}`);
  for (const b of res.bad.slice(0, 14))
    console.log(`  ✗ ${b.ratio}:1 (需${b.need}) ${b.size}px .${b.cls} 「${b.text}」 ${b.color} on ${b.bg}`);
  await shot(file);
}
console.log(`\n总计不达标: ${grandBad}，泄漏: ${leak.length}`);
chrome.kill(); srv.close();
process.exit(grandBad || leak.length ? 1 : 0);
