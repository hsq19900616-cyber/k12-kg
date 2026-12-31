// 语音稳定+投影白屏真点自测：node scripts/selftest_stability.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'U盘AI私教_正式版.html');
const PORT = 9341; let pass = 0, fail = 0;
const check = (n, ok, x = '') => { console.log(`${ok ? '✓' : '✗'} ${n}${x ? ' ' + x : ''}`); ok ? pass++ : fail++; };
function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) for (const d of fs.readdirSync(cache).sort().reverse())
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      const p = path.join(cache, d, rel); if (fs.existsSync(p)) return p;
    }
  return 'chromium';
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-stab-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map(), errs = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        ws.onmessage = (ev) => {
          const m = JSON.parse(ev.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
          if (m.method === 'Runtime.exceptionThrown')
            errs.push(m.params.exceptionDetails?.exception?.description || 'err');
        };
        return;
      }
    } catch {}
    await sleep(200);
  }
  throw new Error('CDP失败');
}
const cdp = (method, params = {}) => new Promise((res) => {
  const id = ++msgId; pending.set(id, res); ws.send(JSON.stringify({ id, method, params }));
});
async function ev(e) {
  const r = await cdp('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 300));
  return r.result?.result?.value;
}
const fileUrl = (q) => 'file://' + EXP.split(path.sep).map(encodeURIComponent).join('/') + q;
async function goto(q, w, h) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  await cdp('Page.navigate', { url: fileUrl(q) }); await sleep(1600);
  await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
  await sleep(800);
}
async function shot(name) {
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT, '..', 'your_files', name), Buffer.from(r.result.data, 'base64'));
}
await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');

/* 投影首屏 */
await goto('?device=projector', 1920, 1080);
let s = await ev(`(()=>({mode:document.documentElement.dataset.device,
  active:document.querySelector('.page.active')?.id||'',
  photo:[...document.querySelectorAll('button')].some(b=>/拍照上传新题目/.test(b.textContent)&&b.offsetParent),
  badge:document.getElementById('modelBadgeSub')?.textContent||'',
  overflow:document.documentElement.scrollWidth-innerWidth}))()`);
check('投影讲题主体先渲染', s.mode === 'projector' && s.active === 'lecturePage' && s.photo && s.overflow <= 1, JSON.stringify(s));
await shot('私教修复_投影讲题页.png');

/* 白屏兜底：模拟脚本没激活任何页面 */
s = await ev(`(()=>{document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const ok=window.__ensurePage();
  return {ok,active:document.querySelector('.page.active')?.id||''}})()`);
check('无激活页时兜底亮出讲题页', s.ok && s.active === 'lecturePage', JSON.stringify(s));

/* 徽章不卡正在连接：等健康检查超时窗口过后 */
await sleep(7500);
s = await ev(`document.getElementById('modelBadgeSub')?.textContent||''`);
check('连接徽章不长期卡正在连接', !/正在连接/.test(s), s);

/* 语音：第一次请求失败自动重试，第二次成功播完，队列不卡死 */
s = await ev(`(async()=>{
  let calls=0;
  const wav='UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const bytes=Uint8Array.from(atob(wav),c=>c.charCodeAt(0));
  window.__origFetch=window.fetch;
  window.fetch=async(url,opts)=>{
    if(String(url).includes('/tts')){calls++;
      if(calls===1)return new Response(JSON.stringify({message:'抖动'}),{status:502,headers:{'Content-Type':'application/json'}});
      return new Response(bytes,{status:200,headers:{'Content-Type':'audio/mpeg'}});}
    return window.__origFetch(url,opts);};
  window.__speakText('先看这道题。');
  const t0=Date.now();
  while(window.__ttsSpeaking()&&Date.now()-t0<12000)await new Promise(r=>setTimeout(r,200));
  const first={calls,speaking:window.__ttsSpeaking(),ms:Date.now()-t0};
  // 同一句再读：走缓存，不再发请求
  window.__speakText('先看这道题。');
  const t1=Date.now();
  while(window.__ttsSpeaking()&&Date.now()-t1<8000)await new Promise(r=>setTimeout(r,200));
  return {...first,callsAfterCache:calls,speakingAfter:window.__ttsSpeaking()};
})()`);
check('语音失败重试一次成功且不卡死', s.calls === 2 && !s.speaking, JSON.stringify(s));
check('相同句子走缓存不再请求', s.callsAfterCache === 2 && !s.speakingAfter, JSON.stringify(s));
await ev(`window.fetch=window.__origFetch`);

/* 手机首屏 */
await goto('?device=phone', 390, 844);
s = await ev(`(()=>({active:document.querySelector('.page.active')?.id||'',
  overflow:document.documentElement.scrollWidth-innerWidth}))()`);
check('手机讲题页正常不横滑', s.active === 'lecturePage' && s.overflow <= 1, JSON.stringify(s));
await shot('私教修复_手机讲题页.png');
check('无JS异常', errs.length === 0, errs.slice(0, 2).join(' | '));
console.log(`\n稳定性自测 ${pass}/${pass + fail} 通过`);
chrome.kill();
process.exit(fail ? 1 : 0);
