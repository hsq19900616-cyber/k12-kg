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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-habit-'));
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
  const out = path.join(ROOT, '..', 'your_files', name);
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
check('讲题页顶部显示年级科目', await ev(`/年级|高一|高二|高三/.test(document.getElementById('habitNow').textContent)`),
  await ev(`document.getElementById('habitNow').textContent`));
check('作业快捷入口4个', await ev(
  `['habitPhotoBtn','habitReviewBtn','habitOralBtn','habitDictBtn'].every(id=>document.getElementById(id))`));
check('讲题页无试卷入口', await ev(
  `![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('手机首屏不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`),
  await ev(`document.documentElement.scrollWidth+'/'+window.innerWidth`));
await shot('私教优化_手机讲题页.png');

/* 改年级科目并记住 */
await ev(`document.getElementById('habitChange').click()`); await sleep(300);
await ev(`document.querySelector('[data-hpstage="小学"]').click()`); await sleep(300);
await ev(`document.querySelector('[data-hpgrade="三年级"]').click()`); await sleep(300);
check('改年级科目生效', await ev(`__habitAPI.profile().grade==='三年级'`),
  await ev(`JSON.stringify(__habitAPI.profile())`));
await cdp('Page.reload'); await sleep(1800);
check('刷新后仍记住年级', await ev(
  `document.getElementById('habitNow').textContent.includes('三年级')`),
  await ev(`document.getElementById('habitNow').textContent`));
await ev(`__habitAPI.setProfile('初中','八年级','数学')`); await sleep(300);

/* 错题 1/3/7 天队列 */
await ev(`__addMistake('测试错题：1+1=?','数学','口算计算','答错收进错题本',
  {q:'复测：1+1=?',opts:['2','3','4'],ans:0})`);
await sleep(300);
check('新错题排明天复习', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('测试错题'));
    return m&&m.nextDue>new Date().toISOString().slice(0,10)})()`),
  await ev(`__optState().mistakes[0].nextDue`));
check('今日到期数显示0', await ev(
  `document.getElementById('habitReviewBtn').textContent.includes('暂无到期')`));
await ev(`(()=>{const m=__optState().mistakes.find(x=>x.q.includes('测试错题'));
  m.nextDue='2000-01-01';localStorage.setItem('usbTutorOptV1',JSON.stringify(__optState()))})()`);
await sleep(2800); /* 等刷新定时器 */
check('到期数显示1道', await ev(
  `document.getElementById('habitReviewBtn').textContent.includes('今日到期 1 道')`),
  await ev(`document.getElementById('habitReviewBtn').textContent`));
await ev(`document.getElementById('habitReviewBtn').click()`); await sleep(400);
check('错题复习页打开', await ev(
  `document.getElementById('habitReviewPage').classList.contains('active')`));
await ev(`document.querySelector('[data-hri="0"]').click()`); await sleep(400);
check('复习答对排3天后', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('测试错题'));
    const d=new Date();d.setDate(d.getDate()+3);
    const want=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    return m.reviewStage===1&&m.nextDue===want})()`),
  await ev(`__optState().mistakes[0].nextDue`));
await ev(`document.getElementById('hrNext').click()`); await sleep(400);
check('复习完显示暂无到期', await ev(
  `document.getElementById('habitReviewPageBody').textContent.includes('暂无到期')`));
await shot('私教优化_错题复习.png');
await ev(`showPage('lecture')`); await sleep(300);

/* 口算一轮（全答错验证进错题本，再看结果） */
const beforeMistakes = await ev(`__optState().mistakes.length`);
await ev(`document.getElementById('habitOralBtn').click()`); await sleep(400);
await ev(`document.getElementById('oralStart').click()`); await sleep(400);
check('口算出题', await ev(`/= \\?/.test(document.querySelector('#habitOralPageBody .hq').textContent)`),
  await ev(`document.querySelector('#habitOralPageBody .hq').textContent`));
await shot('私教优化_口算练习.png');
for (let i = 0; i < 10; i++) {
  await ev(`document.getElementById('oralInput').value='999999';
    document.getElementById('oralCheck').click()`);
  await sleep(200);
  await ev(`document.getElementById('oralNext').click()`);
  await sleep(200);
}
check('口算一轮完成出结果', await ev(
  `/0 \\/ 10/.test(document.getElementById('habitOralPageBody').textContent)`));
check('口算错题进错题本', await ev(`__optState().mistakes.length`) > beforeMistakes,
  `${beforeMistakes}->${await ev(`__optState().mistakes.length`)}`);
await ev(`showPage('lecture')`); await sleep(300);

/* 背诵默写 */
await ev(`document.getElementById('habitDictBtn').click()`); await sleep(400);
await ev(`document.querySelector('[data-dictstage="小学"]').click()`); await sleep(300);
await ev(`document.querySelector('[data-dictpreset="0"]').click()`); await sleep(300);
await ev(`document.getElementById('dictMask').click()`); await sleep(300);
check('遮挡默写有遮挡字', await ev(
  `document.getElementById('dictShow').textContent.includes('＿')`));
await ev(`document.getElementById('dictInput').value=
  '床前明月光，疑是地上霜。举头望明月，低头思故乡。';
  document.getElementById('dictCheck').click()`);
await sleep(400);
check('默写全对100分', await ev(
  `document.getElementById('dictResult').textContent.includes('100 分')`),
  await ev(`document.getElementById('dictResult').textContent.slice(0,60)`));
await shot('私教优化_背诵默写.png');
await ev(`showPage('lecture')`); await sleep(300);

/* 拍作业题入口 */
await ev(`document.getElementById('habitPhotoBtn').click()`); await sleep(400);
check('拍作业题进拍照识图页', await ev(
  `document.getElementById('photoPage').classList.contains('active')`));
await ev(`showPage('lecture')`); await sleep(300);

/* 大字护眼 */
await ev(`document.getElementById('habitEye').click()`); await sleep(300);
check('大字护眼开启', await ev(`document.body.classList.contains('habit-eye')&&__habitAPI.eye()`));
check('护眼下不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));
await shot('私教优化_大字护眼.png');
await cdp('Page.reload'); await sleep(1800);
check('护眼选择被记住', await ev(`document.body.classList.contains('habit-eye')`));
await ev(`document.getElementById('habitEye').click()`); await sleep(300);

/* 家长小结 */
await ev(`document.querySelector('[data-nav="mine"]').click()`); await sleep(600);
const sum = await ev(`document.getElementById('parentSumText').textContent`);
check('家长小结含真实记录', /今日学习小结/.test(sum) && /口算/.test(sum) && /错题/.test(sum),
  sum.replace(/\n/g, ' | ').slice(0, 160));
await ev(`document.getElementById('parentSumCopy').click()`); await sleep(600);
check('复制小结有反馈', await ev(
  `/已复制|复制没成功/.test(document.getElementById('parentSumCopy').textContent)`),
  await ev(`document.getElementById('parentSumCopy').textContent`));

/* 电脑尺寸讲题页 */
await viewport(1280, 800, false);
await ev(`showPage('lecture')`); await sleep(500);
check('电脑讲题页不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));
await shot('私教优化_电脑讲题页.png');

check('无JS异常', errs.length === 0, errs.join(';').slice(0, 300));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
