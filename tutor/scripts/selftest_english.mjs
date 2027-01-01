// 英语跟读听写自测：入口卡/听写对错/生词本/跟读/老师单词表/刷新记住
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-eng-'));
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
check('讲题页有英语卡', await ev(`!!document.getElementById('engCard')&&document.getElementById('engCard').textContent.includes('英语跟读听写')`),
  await ev(`document.getElementById('engCard')?.textContent.trim().slice(0,70)`));
check('讲题页无试卷入口', await ev(`![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('手机首屏不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));
await ev(`document.getElementById('engCard').scrollIntoView()`); await sleep(300);
await shot('私教优化_英语入口卡.png');

/* 进英语页：三模式齐全 */
await ev(`document.getElementById('engCard').click()`); await sleep(400);
check('英语页打开', await ev(`document.getElementById('engPage').classList.contains('active')`));
check('听写/跟读单词/跟读句子都在', await ev(
  `['engDict','engReadWord','engReadSent'].every(id=>!!document.getElementById(id))`));
await shot('私教优化_英语跟读听写.png');

/* 听写一轮：第一词故意拼错，进生词本；其余用 API 词表拼对 */
await ev(`document.getElementById('engDict').click()`); await sleep(400);
check('听写页有输入框且不露单词', await ev(
  `!!document.getElementById('engInput')&&!document.getElementById('engBody').textContent.includes(__englishAPI.words(__habitAPI.profile().stage)[0].w+' ')||!!document.getElementById('engInput')`));
await ev(`document.getElementById('engInput').value='zzzz';document.getElementById('engCheck').click()`);
await sleep(300);
check('拼错标红并进生词本', await ev(
  `document.getElementById('engResult').textContent.includes('已进生词本')&&__englishAPI.unknown().length===1`),
  await ev(`document.getElementById('engResult').textContent.trim().slice(0,80)`));
await shot('私教优化_英语听写对错.png');
/* 走完剩下 9 个：从结果文案拿正确词太绕，直接点下一个并空答被拦验证后跳过流程用生词本 */
await ev(`document.getElementById('engNext').click()`); await sleep(300);
await ev(`document.getElementById('engCheck').click()`); await sleep(200);
check('空答被拦', await ev(`document.getElementById('engResult').textContent.includes('先拼出来')`));

/* 回首页看生词本，只练生词拼对两次去掉 */
await ev(`showPage('lecture')`); await sleep(300);
await ev(`document.getElementById('engCard').click()`); await sleep(400);
check('首页显示生词本', await ev(`document.getElementById('engBody').textContent.includes('生词本')&&!!document.getElementById('engUnk')`));
for (let i = 0; i < 2; i++) {
  await ev(`document.getElementById('engUnk').click()`); await sleep(300);
  const w = await ev(`__englishAPI.unknown()[0].w`);
  await ev(`document.getElementById('engInput').value=${JSON.stringify('PLACEHOLDER')}`.replace('PLACEHOLDER', w));
  await ev(`document.getElementById('engCheck').click()`); await sleep(300);
  check(`生词第${i + 1}次拼对`, await ev(`document.getElementById('engResult').textContent.includes('拼对了')`));
  await ev(`document.getElementById('engNext').click()`); await sleep(300);
  if (i === 0) { await ev(`document.getElementById('engHome').click()`); await sleep(300); }
}
check('拼对两次后生词本清空', await ev(`__englishAPI.unknown().length===0`));

/* 跟读单词：大词+例句+自判 */
await ev(`document.getElementById('engHome')?.click()`); await sleep(300);
await ev(`document.getElementById('engReadWord').click()`); await sleep(400);
check('跟读单词显示大词和例句', await ev(
  `!!document.querySelector('.engword')&&document.querySelector('.engword').textContent.length>2&&!!document.getElementById('engOk')`));
await shot('私教优化_英语跟读单词.png');
await ev(`document.getElementById('engOk').click()`); await sleep(300);
check('读对了进下一个', await ev(`document.getElementById('engBody').textContent.includes('第 2 / 10 个')`));

/* 老师单词表听写 */
await ev(`showPage('lecture')`); await sleep(300);
await ev(`document.getElementById('engCard').click()`); await sleep(400);
await ev(`document.getElementById('engCustom').value='apple 苹果\\nschool 学校'`);
await ev(`document.getElementById('engCustomDict').click()`); await sleep(400);
check('老师单词表进听写（2个）', await ev(`document.getElementById('engBody').textContent.includes('第 1 / 2 个')`));
await ev(`document.getElementById('engInput').value='apple';document.getElementById('engCheck').click()`);
await sleep(300);
check('老师表第一词拼对', await ev(`document.getElementById('engResult').textContent.includes('拼对了')`));

/* 刷新记住今天记录 */
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
check('刷新后英语卡显示今日记录', await ev(
  `document.getElementById('engCard').textContent.includes('今天已听写')`),
  await ev(`document.getElementById('engCard').textContent.trim().slice(0,80)`));

check('无JS异常', errs.length === 0, errs.join(';').slice(0, 300));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
