// 考试倒计时+每日复习计划自测：设置/倒计时卡/今日任务打勾/跳转/记住
// node scripts/selftest_examplan.mjs [--shots]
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-exam-'));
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
check('讲题页有倒计时卡且未设置', await ev(
  `!!document.getElementById('examCard')&&document.getElementById('examCard').textContent.includes('还没设置')`),
  await ev(`document.getElementById('examCard').textContent.trim().slice(0,60)`));
check('讲题页无试卷入口', await ev(
  `![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('手机首屏不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));
await ev(`document.getElementById('examCard').scrollIntoView()`); await sleep(300);
await shot('私教优化_考试倒计时卡.png');

/* 设置考试：15 天后期末 */
await ev(`document.getElementById('examCard').click()`); await sleep(400);
check('计划页打开', await ev(`document.getElementById('examPlanPage').classList.contains('active')`));
await ev(`(()=>{const d=new Date();d.setDate(d.getDate()+15);
  const s=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const inp=document.getElementById('examDate');inp.value=s;
  inp.dispatchEvent(new Event('change'))})()`);
await ev(`document.querySelector('[data-extype="期末考试"]').click()`); await sleep(200);
await ev(`document.getElementById('examSave').click()`); await sleep(400);
check('保存后显示还有15天', await ev(
  `document.getElementById('examPlanBody').textContent.includes('还有 15 天')`),
  await ev(`document.getElementById('examPlanBody').textContent.slice(0,80)`));
check('今日任务3项（40分钟）', await ev(
  `document.querySelectorAll('#examPlanBody .extask').length===3`));
check('后面几天预览', await ev(
  `document.getElementById('examPlanBody').textContent.includes('后面几天')`));
await shot('私教优化_考试复习计划.png');

/* 打勾一项，讲题页卡片同步 */
await ev(`document.querySelector('[data-excheck="0"]').click()`); await sleep(300);
check('打勾后变完成态', await ev(
  `document.querySelector('#examPlanBody .extask').classList.contains('done')`));
await ev(`document.getElementById('examBack').click()`); await sleep(400);
check('回讲题页卡片显示15天和进度', await ev(
  `document.getElementById('examCard').textContent.includes('15')&&document.getElementById('examCard').textContent.includes('已完成 1/3')`),
  await ev(`document.getElementById('examCard').textContent.trim().slice(0,90)`));

/* 刷新记住 */
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
check('刷新后仍记住考试', await ev(
  `document.getElementById('examCard').textContent.includes('15')`),
  await ev(`document.getElementById('examCard').textContent.trim().slice(0,60)`));

/* 任务跳转真可用：去错题复习 */
await ev(`document.getElementById('examCard').click()`); await sleep(400);
const goBtn = await ev(`(()=>{const b=document.querySelector('[data-exgo="review"]');
  if(b){b.click();return true}return false})()`);
await sleep(400);
check('今日任务可跳错题复习', goBtn && await ev(
  `document.getElementById('habitReviewPage').classList.contains('active')`));
await ev(`showPage('lecture')`); await sleep(300);

/* 过去日期被拦 */
await ev(`document.getElementById('examCard').click()`); await sleep(400);
await ev(`(()=>{const inp=document.getElementById('examDate');inp.value='2020-01-01';
  inp.dispatchEvent(new Event('change'))})()`);
await ev(`document.getElementById('examSave').click()`); await sleep(300);
check('过去日期明示选错且不覆盖原计划', await ev(
  `document.getElementById('examMsg').textContent.includes('不能是过去')&&__examPlanAPI.daysLeft()===15`));

check('无JS异常', errs.length === 0, errs.join(';').slice(0, 300));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
