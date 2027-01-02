// 深色金边封面真点自测：讲题页封面/学段年级科目/护眼/功能卡跳转/最近薄弱真实数据/
// 登录页免费一人一码说明/我的页无收费/手机电脑截图
// node scripts/selftest_cover.mjs --shots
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-cover-'));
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
          if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails?.exception?.description || 'err'));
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
async function shot(name, full = false) {
  if (!SHOTS) return;
  const params = { format: 'png' };
  if (full) {
    const m = await cdp('Page.getLayoutMetrics');
    params.captureBeyondViewport = true;
    params.clip = { x: 0, y: 0, width: m.result.cssContentSize.width,
      height: Math.min(m.result.cssContentSize.height, 4200), scale: 1 };
  }
  const r = await cdp('Page.captureScreenshot', params);
  const out = path.join(ROOT, '..', 'your_files', name);
  fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
  console.log('截图', out);
}

await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp('Page.navigate', { url: 'file://' + EXP.split(path.sep).map(encodeURIComponent).join('/') });
await sleep(2200);

check('登录页：AI私教 + 免费一人一码说明、无U盘',
  await ev(`document.getElementById('cvFreeNote')?.textContent.includes('免费使用，不收费')
    && document.getElementById('cvFreeNote').textContent.includes('一人一码')
    && !document.body.innerText.includes('U盘')`));
await ev(`document.querySelector('[data-authtab="reg"]').click()`); await sleep(400);
check('注册页：邀请码输入框在',
  await ev(`!!document.getElementById('regInvite') && !!document.getElementById('regBtn')`));
await shot('AI私教_登录注册页_手机.png');
await ev(`document.querySelector('[data-authtab="login"]').click()`); await sleep(300);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(900);

check('打开直接讲题页 + 封面在', await ev(
  `document.getElementById('lecturePage').classList.contains('active')
   && !!document.getElementById('coverRoot')
   && document.querySelector('.cv-head h1').textContent==='全科开讲'`));
check('顶部称号/学分/护眼/免费', await ev(
  `document.querySelector('.cv-topbar').innerText.includes('免费使用')
   && document.querySelector('.cv-topbar').textContent.includes('学分')
   && !!document.getElementById('cvEye')`));
check('学段年级科目三段选择在', await ev(
  `document.querySelectorAll('#cvStage button').length===3
   && document.querySelectorAll('#cvGrade button').length>=3
   && document.querySelectorAll('#cvSubject button').length>=5`));
check('横幅拍题/语音真入口', await ev(
  `!!document.getElementById('cvShoot') && !!document.getElementById('cvVoice')`));
check('6张功能卡', await ev(`document.querySelectorAll('.cv-card').length===6`));
check('最近学了/薄弱点无记录不编假数据', await ev(
  `document.querySelector('.cv-duo').innerText.includes('还没有记录')
   && document.querySelector('.cv-duo').innerText.includes('暂无')`));
check('底部仍6项、讲题页无试卷入口', await ev(
  `document.querySelectorAll('.bottomnav [data-nav]').length===6
   && ![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('手机首屏不横滑', await ev(
  `document.documentElement.scrollWidth<=window.innerWidth+1`),
  await ev(`document.documentElement.scrollWidth+'/'+window.innerWidth`));
await shot('AI私教_讲题页_手机.png', true);

/* 学段年级科目真切换并记住 */
await ev(`document.querySelector('[data-cvstage="高中"]').click()`); await sleep(500);
check('切高中后年级科目更新', await ev(
  `document.querySelector('#cvGrade button.on')?.textContent.includes('高')
   && document.querySelector('.cv-sec-head h3').textContent.includes('闯关训练')`));
await ev(`document.querySelector('[data-cvsubject="物理"]')?.click()`); await sleep(400);
check('科目切换记住', await ev(
  `JSON.parse(localStorage.getItem('usbTutorPathV1')||'{}').subject==='物理'`));
await ev(`document.querySelector('[data-cvstage="初中"]').click()`); await sleep(400);
await ev(`document.querySelector('[data-cvsubject="数学"]')?.click()`); await sleep(300);

/* 护眼真开关 */
await ev(`document.getElementById('cvEye').click()`); await sleep(400);
check('护眼开：body大字护眼生效', await ev(
  `document.body.classList.contains('habit-eye')`));
await ev(`document.getElementById('cvEye').click()`); await sleep(400);
check('护眼关', await ev(`!document.body.classList.contains('habit-eye')`));

/* 功能卡真跳转 */
await ev(`document.querySelector('[data-cvgo="habit-oral"]').click()`); await sleep(600);
check('口算卡跳口算页', await ev(
  `document.getElementById('habitOralPage').classList.contains('active')`));
await ev(`window.showPage('lecture')`); await sleep(500);
await ev(`document.querySelector('[data-cvgo="check"]').click()`); await sleep(600);
check('拍作业题卡跳拍题页检查模式', await ev(
  `document.getElementById('photoPage').classList.contains('active')
   && window.__checkAPI && __checkAPI.mode()==='check'`));
await ev(`window.showPage('lecture')`); await sleep(500);
await ev(`document.getElementById('cvShoot').click()`); await sleep(600);
check('拍题开讲跳拍题页讲题模式', await ev(
  `document.getElementById('photoPage').classList.contains('active')
   && __checkAPI.mode()==='teach'`));
await ev(`window.showPage('lecture')`); await sleep(500);
await ev(`document.getElementById('cvVoice').click()`); await sleep(600);
check('语音说题跳语音页', await ev(
  `document.getElementById('voicePage').classList.contains('active')`));
await ev(`window.showPage('lecture')`); await sleep(500);

/* 我的页无收费 */
await ev(`window.showPage('mine')`); await sleep(900);
check('我的页：免费额度卡、无套餐价格收款', await ev(
  `!!document.getElementById('payCard')
   && document.getElementById('payCard').innerText.includes('免费使用')
   && !/续费套餐|价格待|收款码|选这个套餐/.test(document.getElementById('minePage').innerText)`));
await ev(`document.getElementById('payCard').scrollIntoView({block:'start'})`); await sleep(400);
await shot('AI私教_我的页_手机.png');

/* 电脑尺寸 */
await ev(`window.showPage('lecture')`); await sleep(500);
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await sleep(700);
check('电脑不横滑', await ev(
  `document.documentElement.scrollWidth<=window.innerWidth+1`),
  await ev(`document.documentElement.scrollWidth+'/'+window.innerWidth`));
await shot('AI私教_讲题页_电脑.png', true);

check('无页面异常', errs.length === 0, errs.slice(0, 2).join(' | '));
console.log(`\n封面自测 ${pass}/${pass + fail}`);
chrome.kill();
process.exit(fail ? 1 : 0);
