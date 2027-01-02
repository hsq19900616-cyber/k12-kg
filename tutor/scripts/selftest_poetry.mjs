// 古诗文背诵默写自测：分学段36篇/上下句/背熟进度/刷新记住
// node scripts/selftest_poetry.mjs [--shots]
// 中国学生习惯优化自测：年级科目记忆/作业入口/错题1-3-7天/口算/默写/大字护眼/家长小结
// node scripts/selftest_habit.mjs [--shots]
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html');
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-poetry-'));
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
          if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails?.url||'')+':'+(m.params.exceptionDetails?.lineNumber??'')+' '+(m.params.exceptionDetails?.exception?.description || 'err'));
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
  fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
  console.log('截图', out);
}
async function viewport(w, h, mobile) {
  await cdp('Emulation.setDeviceMetricsOverride',
    { width: w, height: h, deviceScaleFactor: 2, mobile: !!mobile });
  await sleep(350);
}

await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await viewport(390, 844, true);
await cdp('Page.navigate', { url: 'file://' + EXP.split(path.sep).map(encodeURIComponent).join('/') });
await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
check('打开直接讲题页', await ev(`document.getElementById('lecturePage').classList.contains('active')`));
check('底部仍6项', await ev(`document.querySelectorAll('.bottomnav [data-nav]').length===6`));
check('讲题页无试卷入口', await ev(
  `![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));

/* 进背诵默写：默认学段跟随年级（默认初中） */
await ev(`document.getElementById('habitDictBtn').click()`); await sleep(400);
check('默写页打开', await ev(`document.getElementById('habitDictPage').classList.contains('active')`));
check('显示已背熟计数', await ev(`/已背熟 0 \\/ 36 篇/.test(document.getElementById('habitDictPageBody').textContent)`),
  await ev(`document.getElementById('habitDictPageBody').textContent.slice(0,60)`));
check('默认初中14篇', await ev(`document.querySelectorAll('[data-dictpreset]').length===14`),
  await ev(`document.querySelectorAll('[data-dictpreset]').length+''`));
await shot('私教优化_古诗文默写.png');

/* 切高中，打开念奴娇 */
await ev(`document.querySelector('[data-dictstage="高中"]').click()`); await sleep(300);
check('切高中10篇', await ev(`document.querySelectorAll('[data-dictpreset]').length===10`));
await ev(`[...document.querySelectorAll('[data-dictpreset]')].find(b=>b.textContent.includes('念奴娇')).click()`);
await sleep(300);
check('打开念奴娇原文', await ev(`document.getElementById('dictShow').textContent.includes('大江东去')`));

/* 上下句：空答被拦，答对判定 */
await ev(`document.getElementById('dictNext').click()`); await sleep(300);
check('上下句出题', await ev(`/上句：/.test(document.getElementById('dictShow').textContent)`),
  await ev(`document.getElementById('dictShow').textContent`));
await ev(`document.getElementById('dictNextCheck').click()`); await sleep(200);
check('空答被拦', await ev(`document.getElementById('dictNextResult').textContent.includes('先写下一句')`));
const ans = await ev(`(function(){var t=document.getElementById('dictShow').textContent.replace('上句：','').replace(/，$/,'');
  var full='大江东去，浪淘尽，千古风流人物。故垒西边，人道是，三国周郎赤壁。乱石穿空，惊涛拍岸，卷起千堆雪。江山如画，一时多少豪杰。遥想公瑾当年，小乔初嫁了，雄姿英发。羽扇纶巾，谈笑间，樯橹灰飞烟灭。故国神游，多情应笑我，早生华发。人生如梦，一尊还酹江月。';
  var cs=full.split(/[，。、；：？！]/).filter(function(s){return s.length>=2});
  return cs[cs.indexOf(t)+1]})()`);
await ev(`document.getElementById('dictNextInput').value=${JSON.stringify('PLACEHOLDER')}`.replace('PLACEHOLDER', ans));
await ev(`document.getElementById('dictNextCheck').click()`); await sleep(300);
check('上下句答对判定', await ev(`document.getElementById('dictNextResult').textContent.includes('对了')`),
  await ev(`document.getElementById('dictNextResult').textContent.slice(0,40)`));
await shot('私教优化_上下句默写.png');

/* 遮挡默写全对 -> 背熟进度记上，刷新还在 */
await ev(`document.getElementById('dictBack').click()`); await sleep(300);
await ev(`document.querySelector('[data-dictstage="小学"]').click()`); await sleep(300);
check('切小学12篇', await ev(`document.querySelectorAll('[data-dictpreset]').length===12`));
await ev(`[...document.querySelectorAll('[data-dictpreset]')].find(b=>b.textContent.includes('静夜思')).click()`);
await sleep(300);
await ev(`document.getElementById('dictMask').click()`); await sleep(300);
await ev(`document.getElementById('dictInput').value='床前明月光，疑是地上霜。举头望明月，低头思故乡。'`);
await ev(`document.getElementById('dictCheck').click()`); await sleep(300);
check('全对100分', await ev(`/100 分/.test(document.getElementById('dictResult').textContent)`),
  await ev(`document.getElementById('dictResult').textContent.slice(0,50)`));
await ev(`document.getElementById('dictBack').click()`); await sleep(300);
check('列表标已背熟', await ev(
  `[...document.querySelectorAll('[data-dictpreset]')].some(b=>b.textContent.includes('静夜思')&&b.textContent.includes('已背熟'))`));
check('计数变1/36', await ev(`/已背熟 1 \\/ 36 篇/.test(document.getElementById('habitDictPageBody').textContent)`));
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(600);
await ev(`document.getElementById('habitDictBtn').click()`); await sleep(400);
await ev(`document.querySelector('[data-dictstage="小学"]').click()`); await sleep(300);
check('刷新后背熟还在', await ev(
  `[...document.querySelectorAll('[data-dictpreset]')].some(b=>b.textContent.includes('已背熟'))`));
check('手机不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`),
  await ev(`document.documentElement.scrollWidth+'/'+window.innerWidth`));
check('无JS异常', errs.length===0, errs.join(' | ').slice(0,200));
console.log(`\nselftest_poetry: ${pass} 过 / ${fail} 败`);
chrome.kill();
process.exit(fail?1:0);
