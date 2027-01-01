// 断网自测：断网提示/直达入口/存题/联网恢复/网慢/满盒/空存拦截
// node scripts/selftest_net.mjs [--shots]
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'U盘AI私教_正式版.html');
const SHOTS = process.argv.includes('--shots');
const PORT = 9400 + Math.floor(Math.random() * 400); let pass = 0, fail = 0;
const check = (n, ok, x = '') => { console.log(`${ok ? '✓' : '✗'} ${n}${x ? ' ' + x : ''}`); ok ? pass++ : fail++ };
function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) for (const d of fs.readdirSync(cache).sort().reverse())
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      const p = path.join(cache, d, rel); if (fs.existsSync(p)) return p;
    }
  return 'chromium';
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-net-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map(), errs = [];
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
          if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails?.url || '') + ':' + (m.params.exceptionDetails?.lineNumber ?? '') + ' ' + (m.params.exceptionDetails?.exception?.description || 'err'));
        };
        return;
      }
    } catch { } await sleep(200);
  } throw new Error('CDP失败');
}
const cdp = (method, params = {}) => new Promise(res => { const id = ++msgId; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })) });
async function ev(e) {
  const r = await cdp('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 500));
  return r.result?.result?.value;
}
async function shot(name) {
  if (!SHOTS) return;
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  const out = path.join(ROOT, '..', 'goals', 'u-ai-mvp', 'files', name);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
  console.log('截图', out);
}
await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp('Page.navigate', { url: 'file://' + EXP.split(path.sep).map(encodeURIComponent).join('/') });
await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);

check('打开直接讲题页', await ev(`document.getElementById('lecturePage').classList.contains('active')`));
check('底部仍6项', await ev(`document.querySelectorAll('.bottomnav [data-nav]').length===6`));
check('讲题页无试卷入口', await ev(`![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('在线且无存题时提示条和题盒都不出现', await ev(
  `!document.getElementById('offlineBar').classList.contains('show')&&document.getElementById('netQueueCard').style.display==='none'`));
check('手机首屏不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));

/* 模拟断网 */
await cdp('Network.enable');
await cdp('Network.emulateNetworkConditions',
  { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
await sleep(600);
check('断网后提示条说清什么能用', await ev(
  `document.getElementById('offlineBar').classList.contains('show')&&document.getElementById('offlineBar').textContent.includes('现在没网')&&document.getElementById('offlineBar').textContent.includes('口算')&&document.getElementById('offlineBar').textContent.includes('拍题讲题要联网')`),
  await ev(`document.getElementById('offlineBar').textContent.trim().slice(0,80)`));
check('断网直达按钮6个', await ev(
  `document.querySelectorAll('#offlineBar [data-netgo]').length===6`));
await shot('私教优化_断网提示.png');
await ev(`document.querySelector('#offlineBar [data-netgo="habit-oral"]').click()`);
await sleep(400);
check('点口算直达口算页', await ev(
  `document.getElementById('habitOralPage').classList.contains('active')&&!!document.getElementById('oralStart')`));
await ev(`window.showPage('lecture')`); await sleep(300);

/* 断网拍题点识图：自动存进待讲题盒，不丢 */
await ev(`window.showPage('photo')`); await sleep(300);
check('拍题页有没网先存下按钮', await ev(`!!document.getElementById('netSaveBtn')`));
await ev(`{const c=document.createElement('canvas');c.width=800;c.height=500;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,800,500);x.fillStyle='#111';x.font='44px sans-serif';
  x.fillText('1. 计算 36+47',60,140);x.fillText('2. 解方程 x-5=12',60,260);
  const img=document.getElementById('photoPreview');img.src=c.toDataURL('image/png');
  document.getElementById('previewBox').classList.add('open')}`);
await sleep(500);
await ev(`document.getElementById('paperBtn').click()`); await sleep(700);
check('断网点识图自动存题', await ev(`__netAPI.queue().length===1&&__netAPI.queue()[0].img.startsWith('data:image/jpeg')`),
  await ev(`document.getElementById('toast').textContent`));
await ev(`document.getElementById('netSaveBtn').click()`); await sleep(700);
check('手动存下第二张', await ev(`__netAPI.queue().length===2`));

/* 回讲题页看题盒 */
await ev(`window.showPage('lecture')`); await sleep(400);
check('待讲题盒显示2张带缩略图和讲这张', await ev(
  `document.getElementById('netQueueCard').style.display!=='none'&&document.getElementById('netQueueCard').textContent.includes('待讲题盒 · 2 张')&&document.querySelectorAll('#netQueueCard img').length===2&&document.querySelectorAll('[data-netrestore]').length===2`));
await ev(`document.getElementById('netQueueCard').scrollIntoView({block:'center'})`); await sleep(400);
await shot('私教优化_待讲题盒.png');

/* 刷新后存题还在（断网状态下刷新，file 页面本身可重载） */
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
check('刷新后待讲题盒仍有2张', await ev(
  `__netAPI.queue().length===2&&document.getElementById('netQueueCard').textContent.includes('待讲题盒 · 2 张')`));

/* 联网恢复 */
await cdp('Network.emulateNetworkConditions',
  { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
await sleep(700);
check('联网后提示条提醒待讲题', await ev(
  `document.getElementById('offlineBar').textContent.includes('网回来了')&&document.getElementById('offlineBar').textContent.includes('2 张')`),
  await ev(`document.getElementById('offlineBar').textContent.trim().slice(0,60)`));
await ev(`document.querySelector('[data-netrestore]').click()`); await sleep(500);
check('讲这张把图放回拍题页', await ev(
  `document.getElementById('photoPage').classList.contains('active')&&document.getElementById('photoPreview').src.startsWith('data:image/jpeg')&&document.getElementById('paperMsg').textContent.includes('点「识图')`));
check('恢复后题盒剩1张', await ev(`__netAPI.queue().length===1`));
await ev(`window.showPage('lecture')`); await sleep(300);
await ev(`window.confirm=()=>true;document.querySelector('[data-netdel]').click()`); await sleep(300);
check('删除存题后题盒消失', await ev(
  `__netAPI.queue().length===0&&document.getElementById('netQueueCard').style.display==='none'&&!document.getElementById('offlineBar').classList.contains('show')`));

/* 网慢提示 */
await ev(`Object.defineProperty(navigator,'connection',{configurable:true,value:{effectiveType:'2g',addEventListener(){}}});__netAPI.render()`);
await sleep(300);
check('2g网慢提示且不拦识图', await ev(
  `__netAPI.state()==='slow'&&document.getElementById('offlineBar').textContent.includes('网很慢')`));
await ev(`Object.defineProperty(navigator,'connection',{configurable:true,value:{effectiveType:'4g',addEventListener(){}}});__netAPI.render()`);
await sleep(300);
check('恢复4g提示条消失', await ev(
  `__netAPI.state()==='online'&&!document.getElementById('offlineBar').classList.contains('show')`));

/* 满盒与空存拦截 */
await ev(`localStorage.setItem('usbTutorNetQueueV1',JSON.stringify([0,1,2,3,4].map(i=>({id:'f'+i,ts:Date.now(),img:'',text:'题'+i}))));__netAPI.render()`);
await sleep(300);
await ev(`window.showPage('photo')`); await sleep(300);
await ev(`document.getElementById('netSaveBtn').click()`); await sleep(500);
check('满5张再存被拦并说明', await ev(
  `__netAPI.queue().length===5&&document.getElementById('toast').textContent.includes('满了')`),
  await ev(`document.getElementById('toast').textContent`));
await ev(`localStorage.removeItem('usbTutorNetQueueV1');__netAPI.render()`);
await ev(`{const img=document.getElementById('photoPreview');img.removeAttribute('src');
  document.getElementById('photoOcrText').value=''}`);
await ev(`document.getElementById('netSaveBtn').click()`); await sleep(400);
check('没拍题空存被拦', await ev(
  `__netAPI.queue().length===0&&document.getElementById('toast').textContent.includes('先拍')`),
  await ev(`document.getElementById('toast').textContent`));
check('手机不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));

check('无JS异常', errs.length === 0, errs.join(';').slice(0, 300));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
