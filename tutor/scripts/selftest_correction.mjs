// 错题订正本闭环自测：先订正后过关/上次订正对照/复测答错订正/家长小结订正数
// node scripts/selftest_correction.mjs [--shots]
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-correction-'));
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

/* 种一道无复测选项的到期错题 */
await ev(`__addMistake('订正测试题：3×4=?','数学','计算','答错收进错题本',null)`);
await ev(`(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正测试题'));
  m.nextDue='2000-01-01';localStorage.setItem('usbTutorOptV1',JSON.stringify(__optState()))})()`);
await ev(`document.getElementById('habitReviewBtn').click()`); await sleep(400);
check('错题复习页打开且有订正区', await ev(
  `document.getElementById('habitReviewPage').classList.contains('active')
   &&!!document.getElementById('hrCorrText')`));
check('错因六选齐全', await ev(`document.querySelectorAll('[data-hrreason]').length===6`),
  await ev(`[...document.querySelectorAll('[data-hrreason]')].map(b=>b.textContent).join('/')`));
check('没有上次订正就不显示', await ev(
  `!document.getElementById('habitReviewPageBody').textContent.includes('上次订正')`));

/* 没选错因点会做被拦，不记录答对 */
await ev(`document.getElementById('hrKnow').click()`); await sleep(250);
check('没选错因被拦', await ev(
  `document.getElementById('hrCorrMsg').textContent.includes('先选一个错因')`));
check('被拦时没记录答对', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正测试题'));
    return !m.corrections&&m.nextDue==='2000-01-01'&&!document.getElementById('hrNext')})()`));

/* 选错因但空订正点会做被拦 */
await ev(`document.querySelector('[data-hrreason="计算错"]').click()`); await sleep(200);
await ev(`document.getElementById('hrKnow').click()`); await sleep(250);
check('空订正被拦', await ev(
  `document.getElementById('hrCorrMsg').textContent.includes('订正还没写')`));
check('空订正没记录答对', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正测试题'));
    return !m.corrections&&m.nextDue==='2000-01-01'})()`));

/* 填订正点会做：成功、排期推进到3天后、订正存下 */
await ev(`(()=>{const ta=document.getElementById('hrCorrText');ta.value='3×4=12，3个4相加';ta.dispatchEvent(new Event('input',{bubbles:true}))})()`);
await shot('私教优化_错题订正本.png');
await ev(`document.getElementById('hrKnow').click()`); await sleep(400);
check('订正后会做成功', await ev(
  `document.getElementById('hrMsg').textContent.includes('订正已记下')
   &&!!document.getElementById('hrNext')`),
  await ev(`document.getElementById('hrMsg').textContent.slice(0,60)`));
check('排期推进3天后', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正测试题'));
    const d=new Date();d.setDate(d.getDate()+3);
    const want=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    return m.reviewStage===1&&m.nextDue===want})()`),
  await ev(`__optState().mistakes.find(x=>x.q.includes('订正测试题')).nextDue`));
check('订正记录存进错题', await ev(
  `(()=>{const c=__optState().mistakes.find(x=>x.q.includes('订正测试题')).corrections;
    return c&&c.length===1&&c[0].reason==='计算错'&&c[0].text.includes('3×4=12')&&c[0].ok===true})()`));
check('家长小结有今天订正1道', await ev(
  `__habitAPI.summaryText().includes('今天订正错题 1 道')`),
  await ev(`__habitAPI.summaryText().replace(/\\n/g,' | ').slice(0,160)`));

/* 刷新后订正还在；再次到期能看到上次订正 */
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(600);
check('刷新后订正还在', await ev(
  `(()=>{const m=JSON.parse(localStorage.getItem('usbTutorOptV1')).mistakes
      .find(x=>x.q.includes('订正测试题'));
    return m.corrections&&m.corrections.length===1})()`));
await ev(`(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正测试题'));
  m.nextDue='2000-01-01';localStorage.setItem('usbTutorOptV1',JSON.stringify(__optState()))})()`);
await ev(`showPage('habit-review')`); await sleep(400);
check('再次复习显示上次订正', await ev(
  `/上次订正（\\d+月\\d+日 · 计算错）：3×4=12/.test(
     document.getElementById('habitReviewPageBody').textContent)`),
  await ev(`document.querySelector('.hlastcorr')?.textContent||'无'`));

/* 还不会：错因必选、文本选填 */
await ev(`document.getElementById('hrDont').click()`); await sleep(250);
check('还不会没选错因被拦', await ev(
  `document.getElementById('hrCorrMsg').textContent.includes('先选一个错因')`));
await ev(`document.querySelector('[data-hrreason="概念没懂"]').click()`); await sleep(200);
await ev(`document.getElementById('hrDont').click()`); await sleep(400);
check('还不会空文本可过且排明天', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正测试题'));
    const d=new Date();d.setDate(d.getDate()+1);
    const want=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    return m.reviewStage===0&&m.nextDue===want&&m.corrections.length===2
      &&m.corrections[1].ok===false&&m.corrections[1].text===''})()`));
await ev(`document.getElementById('hrNext').click()`); await sleep(400);
check('复习完暂无到期', await ev(
  `document.getElementById('habitReviewPageBody').textContent.includes('暂无到期')`));

/* 有复测选项答错：没订正不能下一道，订正后可下一道，排期不重复记 */
await ev(`__addMistake('订正复测题：5+5=?','数学','计算','答错收进错题本',
  {q:'复测：5+5=?',opts:['9','10','11'],ans:1})`);
await ev(`(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正复测题'));
  m.nextDue='2000-01-01';localStorage.setItem('usbTutorOptV1',JSON.stringify(__optState()))})()`);
await ev(`showPage('habit-review')`); await sleep(400);
const reviewBefore = await ev(
  `(()=>{const h=JSON.parse(localStorage.getItem('usbTutorHabitV1')||'{}');
    const t=new Date();const k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
    return (h.log&&h.log[k]&&h.log[k].review)||0})()`);
await ev(`document.querySelector('[data-hri="0"]').click()`); await sleep(400);
check('复测答错出现订正区且无下一道', await ev(
  `!!document.getElementById('hrCorrText')&&!!document.getElementById('hrCorrDone')
   &&!document.getElementById('hrNext')`));
await ev(`document.getElementById('hrCorrDone').click()`); await sleep(250);
check('复测答错没选错因不能过', await ev(
  `document.getElementById('hrCorrMsg').textContent.includes('先选一个错因')
   &&!document.getElementById('hrNext')`));
await ev(`document.querySelector('[data-hrreason="粗心抄错"]').click()`); await sleep(200);
await ev(`document.getElementById('hrCorrDone').click()`); await sleep(250);
check('复测答错空订正不能过', await ev(
  `document.getElementById('hrCorrMsg').textContent.includes('订正还没写')
   &&!document.getElementById('hrNext')`));
await ev(`document.getElementById('hrCorrText').value='5+5=10'`);
await ev(`document.getElementById('hrCorrDone').click()`); await sleep(400);
check('订正完出现下一道', await ev(`!!document.getElementById('hrNext')`));
check('复测订正存下且排期只记一次', await ev(
  `(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正复测题'));
    const h=JSON.parse(localStorage.getItem('usbTutorHabitV1')||'{}');
    const t=new Date();const k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
    const review=(h.log&&h.log[k]&&h.log[k].review)||0;
    return m.corrections&&m.corrections.length===1&&m.corrections[0].ok===false
      &&review===${'REVIEW_BEFORE'}+1})()`.replace('REVIEW_BEFORE', reviewBefore)),
  `reviewBefore=${reviewBefore}`);
await ev(`document.getElementById('hrNext').click()`); await sleep(400);

/* 有复测选项答对：照旧直接下一道，不出订正区 */
await ev(`__addMistake('订正答对题：6+6=?','数学','计算','答错收进错题本',
  {q:'复测：6+6=?',opts:['11','12','13'],ans:1})`);
await ev(`(()=>{const m=__optState().mistakes.find(x=>x.q.includes('订正答对题'));
  m.nextDue='2000-01-01';localStorage.setItem('usbTutorOptV1',JSON.stringify(__optState()))})()`);
await ev(`showPage('habit-review')`); await sleep(400);
await ev(`document.querySelector('[data-hri="1"]').click()`); await sleep(400);
check('复测答对直接下一道无订正区', await ev(
  `!!document.getElementById('hrNext')&&!document.getElementById('hrCorrText')`));
await ev(`document.getElementById('hrNext').click()`); await sleep(400);
check('家长小结订正数真实累计3道', await ev(
  `__habitAPI.summaryText().includes('今天订正错题 3 道')`),
  await ev(`__habitAPI.summaryText().replace(/\\n/g,' | ').slice(0,200)`));
check('手机不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`),
  await ev(`document.documentElement.scrollWidth+'/'+window.innerWidth`));
check('无JS异常', errs.length===0, errs.join(' | ').slice(0,200));
console.log(`\nselftest_correction: ${pass} 过 / ${fail} 败`);
chrome.kill();
process.exit(fail?1:0);
