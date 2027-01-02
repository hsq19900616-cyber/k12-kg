// 家长小结加强自测：今日/本周两档/真实记录全纳入/连学/无记录不编/复制
// node scripts/selftest_parentsum.mjs [--shots]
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-parentsum-'));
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

/* 无记录：明说还没有，不编数字，但到期错题要提醒家长 */
await ev(`showPage('mine')`); await sleep(500);
let sum = await ev(`document.getElementById('parentSumText').textContent`);
check('无记录明说还没有', sum.includes('今天还没有学习记录'), sum.replace(/\n/g,' | ').slice(0,160));
check('今日/本周切换在', await ev(
  `!!document.querySelector('[data-psum="today"]')&&!!document.querySelector('[data-psum="week"]')`));

/* 种真实格式记录：今天+昨天+3天前（连学3天），8天前的不该进本周 */
await ev(`(()=>{
  const fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return fmt(d)};
  const h=JSON.parse(localStorage.getItem('usbTutorHabitV1')||'{}');
  h.log=h.log||{};
  h.log[day(0)]={teach:2,oral:10,oralRight:8,dict:1,review:3,reviewRight:2,correction:2};
  h.log[day(1)]={teach:1,oral:10,oralRight:9};
  h.log[day(2)]={review:1,reviewRight:1};
  h.log[day(8)]={teach:99};
  h.dictProg={'静夜思':{best:100,times:2,last:day(0),mastered:true}};
  localStorage.setItem('usbTutorHabitV1',JSON.stringify(h));
  localStorage.setItem('usbTutorEnglishV1',JSON.stringify({unknown:{},custom:[],
    log:{[day(0)]:{dict:10,dictRight:7,read:4},[day(1)]:{dict:10,dictRight:9}}}));
  localStorage.setItem('usbTutorCompositionV1',JSON.stringify({drafts:[
    {id:'d1',title:'我的妈妈',type:'写人',stage:'小学',text:'草稿',updated:Date.now()},
    {id:'d0',title:'旧作文',type:'记事',stage:'小学',text:'旧',updated:Date.now()-9*86400000}]}));
  localStorage.setItem('usbTutorCheckV1',JSON.stringify({at:Date.now(),items:[
    {no:'1',question:'1+1',studentAnswer:'2',verdict:'right'},
    {no:'2',question:'2+2',studentAnswer:'5',verdict:'wrong',errorType:'计算错'},
    {no:'3',question:'看不清',studentAnswer:'',verdict:'unclear'}]}));
  const examDate=(()=>{const d=new Date();d.setDate(d.getDate()+5);return fmt(d)})();
  localStorage.setItem('usbTutorExamV1',JSON.stringify(
    {type:'期末考试',date:examDate,subjects:['数学'],minutes:40,
     checks:{[day(0)]:[0,1],[day(1)]:[0]}}));
})()`);
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(600);
await ev(`showPage('mine')`); await sleep(500);
sum = await ev(`document.getElementById('parentSumText').textContent`);
console.log('--- 今日小结 ---\n'+sum);
check('今日小结含讲题口算默写复习', /【今日学习小结】/.test(sum)
  && sum.includes('讲题 2 道') && sum.includes('口算 10 题，对 8 题')
  && sum.includes('背诵默写 1 次') && sum.includes('错题复习 3 道，对 2 道'));
check('今日小结含英语作文检查考试计划', sum.includes('英语听写 10 个，对 7 个')
  && sum.includes('英语跟读 4 次') && sum.includes('作文草稿更新 1 篇，最近《我的妈妈》')
  && sum.includes('检查作业 1 次：共 3 题，对 1 题，错 1 题，看不清 1 题')
  && sum.includes('考试复习计划已打勾 2 项'));
check('今日小结含订正连学背熟考试倒计时', sum.includes('今天订正错题 2 道')
  && sum.includes('已连学 3 天') && sum.includes('古诗文已背熟 1 篇')
  && sum.includes('距离期末考试还有 5 天') && sum.includes('下一步：'));
check('今日小结不混8天前记录', !sum.includes('99') && !sum.includes('旧作文'));
await ev(`document.getElementById('parentSumCard').scrollIntoView()`); await sleep(300);
await shot('私教优化_家长小结今日.png');

/* 切本周：7天汇总，8天前仍不进 */
await ev(`document.querySelector('[data-psum="week"]').click()`); await sleep(400);
sum = await ev(`document.getElementById('parentSumText').textContent`);
console.log('--- 本周小结 ---\n'+sum);
check('本周小结7天汇总', /【本周学习小结】/.test(sum)
  && sum.includes('讲题 3 道') && sum.includes('口算 20 题，对 17 题')
  && sum.includes('英语听写 20 个，对 16 个')
  && sum.includes('这7天订正错题 2 道')
  && sum.includes('考试复习计划已打勾 3 项'));
check('本周小结活跃天数与连学', sum.includes('这7天有 3 天在学，已连学 3 天'));
check('本周不混8天前与9天前作文', !sum.includes('99') && !sum.includes('旧作文')
  && sum.includes('作文草稿更新 1 篇'));
check('本周按钮选中态', await ev(
  `document.querySelector('[data-psum="week"]').classList.contains('on')
   &&!document.querySelector('[data-psum="today"]').classList.contains('on')`));
await shot('私教优化_家长小结本周.png');

/* 复制的是当前档（本周） */
await ev(`document.getElementById('parentSumCopy').click()`); await sleep(600);
check('复制按钮有反馈', await ev(
  `/已复制|复制没成功/.test(document.getElementById('parentSumCopy').textContent)`),
  await ev(`document.getElementById('parentSumCopy').textContent`));

/* 切回今日 */
await ev(`document.querySelector('[data-psum="today"]').click()`); await sleep(400);
check('切回今日小结', await ev(
  `document.getElementById('parentSumText').textContent.includes('【今日学习小结】')`));
check('手机不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`),
  await ev(`document.documentElement.scrollWidth+'/'+window.innerWidth`));
check('无JS异常', errs.length===0, errs.join(' | ').slice(0,200));
console.log(`\nselftest_parentsum: ${pass} 过 / ${fail} 败`);
chrome.kill();
process.exit(fail?1:0);
