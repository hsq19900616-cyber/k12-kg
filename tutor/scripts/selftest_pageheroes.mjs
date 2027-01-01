// 每页留白图案样图：手机+电脑各7页。node scripts/selftest_pageheroes.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PORT = 9900 + Math.floor(Math.random() * 90);
function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) for (const d of fs.readdirSync(cache).sort().reverse())
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      const p = path.join(cache, d, rel); if (fs.existsSync(p)) return p;
    }
  return 'chromium';
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-heroes-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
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
        ws.onmessage = ev => { const m = JSON.parse(ev.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } };
        return;
      }
    } catch { } await sleep(200);
  } throw new Error('CDP失败');
}
const cdp = (method, params = {}) => new Promise(res => {
  const id = ++msgId; pending.set(id, res);
  ws.send(JSON.stringify({ id, method, params })) });
async function ev(e) {
  const r = await cdp('Runtime.evaluate',
    { expression: e, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails)
    throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600));
  return r.result?.result?.value;
}
async function shot(name) {
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  const out = path.join(ROOT, '..', 'your_files', name);
  fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
  console.log('截图', name);
}
const srv = http.createServer((req, res) => {
  const f = req.url.startsWith('/app-typical-data.js')
    ? 'app-typical-data.js' : 'app.html';
  res.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : 'text/html');
  res.end(fs.readFileSync(path.join(ROOT, 'server', f)));
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
const pages = [['login', '登录'], ['lecture', '讲题'], ['path', '学习路径'],
  ['lab', '实验台'], ['typical', '典型题型'], ['textbook', '教材'], ['mine', '我的']];
for (const [kind, w, h, mobile, scale] of
     [['手机', 390, 844, true, 2], ['电脑', 1280, 900, false, 1]]) {
  await cdp('Emulation.setDeviceMetricsOverride',
    { width: w, height: h, deviceScaleFactor: scale, mobile });
  await cdp('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/app` });
  await sleep(1600);
  await ev('localStorage.clear();sessionStorage.clear()');
  await cdp('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/app` });
  await sleep(2400);
  for (const [name, cn] of pages) {
    if (name === 'lecture')
      await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
    else if (name !== 'login') await ev(`window.showPage('${name}')`);
    await sleep(1000); await ev('window.scrollTo(0,0)'); await sleep(350);
    const hero = await ev(`(()=>{const e=document.querySelector('.page.active .cv-pagehero, .page.active .cv-hero');
      const leak=['window.__typicalAPI','var DATA=window','if(!box)'].some(s=>document.body.innerText.includes(s));
      return{hero:!!e,leak,scrollW:document.documentElement.scrollWidth,innerW:innerWidth}})()`);
    console.log(kind, cn, JSON.stringify(hero));
    if (!hero.hero || hero.leak) throw new Error(`${kind}${cn} 留白区缺失或代码泄漏`);
    await shot(`AI私教留白_${cn}_${kind}.png`);
  }
}
chrome.kill(); srv.close();
console.log('每页留白样图完成');
