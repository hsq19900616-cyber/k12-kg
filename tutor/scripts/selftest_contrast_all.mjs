// 全站全状态文字对比度审计（WCAG 4.5:1，大字 3:1）
// node scripts/selftest_contrast_all.mjs [--shots] [--json=/tmp/out.json]
// 覆盖：登录/讲题/路径展开+练习判分/实验台+详情/典型详情+判分/教材章节例题易错+练习判分/
// 我的/错题/家长/徽章/好友/拍照/语音/扫码/作文/英语/口算/听写/复习/考试计划/试卷答题+弹窗/
// 课堂/故事/动画/记忆/语言/新手引导弹窗/检查作业/护眼模式。审计含折叠线以下全部可见元素。
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SHOTS = process.argv.includes('--shots');
const JSONOUT = (process.argv.find(a => a.startsWith('--json=')) || '').slice(7);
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-contrast-all-'));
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
// 审计函数：文本节点 + 表单控件 + SVG text；有效背景向上找不透明底/渐变最差色；
// 累计 opacity 混合前景；大字(>=24px 或 >=18.66px 粗体)需 3:1，其余 4.5:1。
const AUDIT = `(() => {
  function parse(c){if(!c)return null;const m=String(c).match(/rgba?\\(([^)]+)\\)/);if(!m)return null;
    const p=m[1].split(',').map(Number);return{r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}
  function lum({r,g,b}){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)}
  function ratio(f,b){const l1=lum(f),l2=lum(b);
    return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
  function blend(f,b,a){return{r:f.r*a+b.r*(1-a),g:f.g*a+b.g*(1-a),b:f.b*a+b.b*(1-a),a:1}}
  function effBg(el,fg){let n=el;
    while(n&&n!==document.documentElement){const cs=getComputedStyle(n);
      const c=parse(cs.backgroundColor);if(c&&c.a>0.85)return c;
      const img=cs.backgroundImage;
      if(img&&img.includes('gradient')){const cols=[...img.matchAll(/rgba?\\([^)]+\\)/g)]
        .map(m=>parse(m[0])).filter(x=>x&&x.a>0.85);
        if(cols.length)return cols.reduce((a,b)=>ratio(fg,a)<ratio(fg,b)?a:b)}
      n=n.parentElement}
    return{r:21,g:13,b:7,a:1}}
  function cumOpacity(el){let o=1,n=el;while(n&&n!==document.body){o*=parseFloat(getComputedStyle(n).opacity||'1');n=n.parentElement}return o}
  function chain(el){const parts=[];let n=el;while(n&&n!==document.body&&parts.length<4){
    parts.unshift(n.tagName.toLowerCase()+(n.id?'#'+n.id:'')+((n.className&&typeof n.className==='string'&&n.className.trim())?'.'+n.className.trim().split(/\\s+/).slice(0,3).join('.'):''));
    n=n.parentElement}return parts.join('>')}
  const bad=[];let total=0,disabledBad=0;
  function check(el,txt,fgRaw){
    const cs=getComputedStyle(el);
    if(cs.visibility==='hidden'||cs.display==='none')return;
    const r=el.getBoundingClientRect();if(r.width===0||r.height===0)return;
    if(cs.webkitBackgroundClip==='text'||cs.backgroundClip==='text')return; // 渐变字
    total++;
    let fg=parse(fgRaw);if(!fg||fg.a===0)return;
    const bg=effBg(el,fg);
    const a=(fg.a==null?1:fg.a)*cumOpacity(el);
    if(a<0.98)fg=blend(fg,bg,a);
    const ra=ratio(fg,bg);
    const size=parseFloat(cs.fontSize)||16;const bold=parseInt(cs.fontWeight)>=700;
    const need=(size>=24||(size>=18.66&&bold))?3:4.5;
    if(ra<need){
      if(el.disabled||el.closest('[disabled]')){disabledBad++;return}
      bad.push({text:String(txt).trim().slice(0,30),chain:chain(el),
        color:fgRaw,bg:'rgb('+Math.round(bg.r)+','+Math.round(bg.g)+','+Math.round(bg.b)+')',
        ratio:Math.round(ra*100)/100,size,need});
    }
  }
  const seen=new Set();
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const t=walker.currentNode;const txt=t.textContent.trim();if(!txt)continue;
    const el=t.parentElement;if(!el||seen.has(el))continue;seen.add(el);
    const isSvg=el.namespaceURI&&el.namespaceURI.includes('svg');
    check(el,txt,isSvg?getComputedStyle(el).fill:getComputedStyle(el).color);
  }
  document.querySelectorAll('input,select,textarea').forEach(el=>{
    if(el.type==='hidden'||el.type==='checkbox'||el.type==='radio'||el.type==='file')return;
    check(el,el.value||el.placeholder||el.tagName,getComputedStyle(el).color);
  });
  return{total,badCount:bad.length,disabledBad,bad:bad.slice(0,60)};
})()`;

await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
const srvDir = path.join(ROOT, 'server');
const srv = http.createServer((req, res) => {
  const f = req.url.startsWith('/app-typical-data.js') ? 'app-typical-data.js' : 'app.html';
  res.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : 'text/html');
  res.end(fs.readFileSync(path.join(srvDir, f)));
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
await cdp('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/app` });
await sleep(2600);
// 关动画/过渡：headless 下淡入动画时间线不推进，会把 opacity 误算成 0
await ev(`(()=>{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)})()`);
const leak = await ev(`(()=>{const t=document.body.innerText;
  return ['window.__typicalAPI','var DATA=window','if(!box)','mountEntries()']
    .filter(s=>t.includes(s))})()`);
console.log('代码泄漏检查:', leak.length ? '✗ ' + leak.join(',') : '✓ 无泄漏');

// 状态表：[名称, 截图名或null, 动作JS, 等待ms]
const clickText = re => `[...document.querySelectorAll('button')].find(b=>${re}.test(b.textContent))?.click()`;
const states = [
  ['登录', 'AI私教对比度全站_登录.png', `window.scrollTo(0,0)`, 400],
  ['讲题(游客)', 'AI私教对比度全站_讲题.png', clickText('/游客体验/'), 1200],
  ['讲题-检查作业', null, `document.querySelector('.checkswitch button:last-child')?.click()`, 700],
  ['学习路径', null, `window.showPage('path')`, 900],
  ['路径展开', 'AI私教对比度全站_路径展开.png', `document.querySelector('.linebtn')?.click()`, 900],
  ['路径练习判分', null, `document.querySelector('.pathpractice .ppopts button')?.click()`, 700],
  ['实验台', null, `window.showPage('lab')`, 1100],
  ['实验详情', 'AI私教对比度全站_实验详情.png',
    `[...document.querySelectorAll('#labRoot button')].find(b=>b.textContent.trim().length>3&&!/物理|化学|数学|生物|地理|全部/.test(b.textContent))?.click()`, 1100],
  ['典型题型', null, `window.showPage('typical')`, 900],
  ['典型详情', null, `document.querySelector('#typicalPage .typcard')?.click()`, 900],
  ['典型判分', 'AI私教对比度全站_典型判分.png', `document.querySelector('#typicalPage .typopts button')?.click()`, 700],
  ['教材', null, `window.showPage('textbook')`, 900],
  ['教材章节(例题易错)', 'AI私教对比度全站_教材章节.png', `document.querySelector('#textbookPage .tbcard')?.click()`, 1000],
  ['教材练习判分', null, `document.querySelector('#textbookPage .tbopts button')?.click()`, 700],
  ['教材例题易错特写', 'AI私教对比度全站_教材例题易错.png',
    `document.querySelector('#textbookPage .tbex')?.scrollIntoView({block:'center'})`, 600],
  ['我的', 'AI私教对比度全站_我的.png', `window.showPage('mine')`, 900],
  ['错题本', null, `window.showPage('mistakes')`, 800],
  ['家长', null, `window.showPage('parent')`, 800],
  ['徽章', null, `window.showPage('badges')`, 800],
  ['好友', null, `window.showPage('friends')`, 800],
  ['拍照', null, `window.showPage('photo')`, 800],
  ['语音', null, `window.showPage('voice')`, 800],
  ['扫码', null, `window.showPage('scan')`, 800],
  ['作文', 'AI私教对比度全站_作文.png', `window.showPage('composition')`, 900],
  ['英语跟读', null, `window.showPage('english-read')`, 800],
  ['口算', null, `window.showPage('habit-oral')`, 800],
  ['听写背诵', 'AI私教对比度全站_背诵.png', `window.showPage('habit-dict')`, 900],
  ['错题复习', null, `window.showPage('habit-review')`, 800],
  ['考试计划', null, `window.showPage('exam-plan')`, 800],
  ['课堂', null, `window.showPage('classroom')`, 900],
  ['故事', null, `window.showPage('story')`, 800],
  ['动画', null, `window.showPage('anim')`, 800],
  ['记忆', null, `window.showPage('memory')`, 800],
  ['语言', null, `window.showPage('lingo')`, 800],
  ['学习中心', null, `window.showPage('study')`, 800],
  ['试卷入口', null, `window.showPage('typical');setTimeout(()=>[...document.querySelectorAll('#typicalPage button')].find(b=>/试卷/.test(b.textContent))?.click(),400)`, 1400],
  ['试卷答题', 'AI私教对比度全站_试卷.png',
    `document.querySelector('#examPage .expapers button')?.click();setTimeout(()=>document.querySelector('#examPage .exstart')?.click(),500)`, 1600],
  ['试卷判分弹窗', null,
    `document.querySelector('#examPage .exopts button')?.click();setTimeout(()=>[...document.querySelectorAll('#examPage button')].find(b=>/交卷/.test(b.textContent))?.click(),500)`, 1400],
  ['新手引导弹窗', null, `window.__openOnboard&&window.__openOnboard()`, 800],
  ['关弹窗回讲题', null, `document.querySelector('#onboardModal button')?.click();window.showPage('lecture')`, 800],
  ['护眼模式-教材章节', 'AI私教对比度全站_护眼教材.png',
    `document.body.classList.add('habit-eye');window.showPage('textbook');setTimeout(()=>document.querySelector('#textbookPage .tbcard')?.click(),500)`, 1500],
  ['护眼模式-讲题', null, `window.showPage('lecture')`, 800],
  ['实验详情判分', null,
    `document.body.classList.remove('habit-eye');window.showPage('lab');setTimeout(()=>{[...document.querySelectorAll('#labRoot button')].find(b=>b.textContent.trim().length>3&&!/物理|化学|数学|生物|地理|全部/.test(b.textContent))?.click();setTimeout(()=>[...document.querySelectorAll('#labRoot button')].find(b=>/^[A-D][.、]/.test(b.textContent.trim()))?.click(),700)},600)`, 2200],
  ['作文提纲生成', null,
    `window.showPage('composition');setTimeout(()=>{const i=document.querySelector('.comppage input,.comppage textarea');if(i){i.value='我的老师';i.dispatchEvent(new Event('input',{bubbles:true}))}[...document.querySelectorAll('.comppage button')].find(b=>/生成|提纲|思路/.test(b.textContent))?.click()},600)`, 1800],
  ['试卷成绩页', 'AI私教对比度全站_试卷成绩.png',
    `window.showPage('typical');setTimeout(()=>{[...document.querySelectorAll('#typicalPage button')].find(b=>/试卷/.test(b.textContent))?.click();setTimeout(()=>{document.querySelector('#examPage .expapers button')?.click();setTimeout(()=>{document.querySelector('#examPage .exstart')?.click();setTimeout(()=>{document.querySelector('#examPage .exopts button')?.click();setTimeout(()=>{[...document.querySelectorAll('#examPage button')].find(b=>/交卷/.test(b.textContent))?.click();setTimeout(()=>document.querySelector('#examModalOk')?.click(),600)},500)},700)},600)},600)},600)`, 4200],
  ['我的-设置模型', null,
    `window.showPage('mine');setTimeout(()=>[...document.querySelectorAll('button')].find(b=>/模型|设置/.test(b.textContent)&&b.offsetParent)?.click(),600)`, 1600],
  ['设备菜单', null, `document.querySelector('#deviceSwitch')?.click()`, 700],
];
const report = [];
let grandTotal = 0, grandBad = 0, grandDisabled = 0;
for (const [name, file, act, wait] of states) {
  try { await ev(act); } catch (e) { console.log(`\n== ${name}: 动作失败 ${String(e).slice(0, 120)}`); }
  await sleep(wait);
  let res;
  try { res = await ev(AUDIT); } catch (e) { console.log(`\n== ${name}: 审计失败 ${String(e).slice(0, 200)}`); continue; }
  grandTotal += res.total; grandBad += res.badCount; grandDisabled += res.disabledBad;
  report.push({ name, total: res.total, badCount: res.badCount, disabledBad: res.disabledBad, bad: res.bad });
  console.log(`\n== ${name}: 文本元素 ${res.total}，不达标 ${res.badCount}（禁用态另计 ${res.disabledBad}）`);
  const byChain = {};
  for (const b of res.bad) { const k = b.chain.split('>').pop(); byChain[k] = (byChain[k] || 0) + 1; }
  for (const b of res.bad.slice(0, 12))
    console.log(`  ✗ ${b.ratio}:1 (需${b.need}) ${b.size}px ${b.chain} 「${b.text}」 ${b.color} on ${b.bg}`);
  if (res.bad.length > 12) console.log('  …按末级类汇总:', JSON.stringify(byChain));
  if (file) { if (!name.includes('特写')) await ev(`window.scrollTo(0,0)`); await sleep(250); await shot(file); }
}
console.log(`\n==== 总计: 状态 ${report.length}，文本元素 ${grandTotal}，不达标 ${grandBad}，禁用态另计 ${grandDisabled}，泄漏 ${leak.length}`);
if (JSONOUT) fs.writeFileSync(JSONOUT, JSON.stringify({ grandTotal, grandBad, grandDisabled, leak, report }, null, 1));
chrome.kill(); srv.close();
process.exit(grandBad || leak.length ? 1 : 0);
