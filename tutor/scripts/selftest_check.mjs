// 检查作业自测：模式切换/逐题对错/错题本/讲这题/朗读/刷新还在/断网与失败明示/切回讲题
// 说明：/tutor 接口用自测桩返回（明示是桩，不连真服务器、不判真作业）；
// 桩只验前端流程与明示文案，真模型判对错质量需部署后真机验证。
// node scripts/selftest_check.mjs [--shots]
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-check-'));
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
const STUB = `window.__stubMode='ok';window.__stubCheckBody=null;window.__spoken='';
window.__speakText=function(t){window.__spoken=t};
const __origFetch=window.fetch.bind(window);
window.fetch=function(url,opts){
  const u=String(url);
  if(u.includes('/tutor')){
    const body=JSON.parse((opts&&opts.body)||'{}');
    if(body.mode==='check'){
      window.__stubCheckBody=body;
      if(window.__stubMode==='notopen')
        return Promise.resolve(new Response(JSON.stringify(
          {error:'mode 必须是 tutor/interrupt/deepdive/paper 之一'}),
          {status:400,headers:{'Content-Type':'application/json'}}));
      return Promise.resolve(new Response(JSON.stringify({
        say:'检查好了',boardCommands:[],checks:[
          {no:'1',question:'计算 36+47',studentAnswer:'83',verdict:'right',errorType:'',hint:''},
          {no:'2',question:'计算 58-29',studentAnswer:'39',verdict:'wrong',
           errorType:'计算错',hint:'个位借位后，十位没有减一，从这一步重新算'},
          {no:'3',question:'【看不清】',studentAnswer:'9',verdict:'right',errorType:'',hint:''}
        ]}),{status:200,headers:{'Content-Type':'application/json'}}));
    }
    return Promise.resolve(new Response(JSON.stringify({
      say:'这题我们用两种方法讲。',recognizedQuestion:body.question||'',
      boardCommands:[{type:'text',text:'58-29',note:'这题我们用两种方法讲。',x:30,y:18,size:36,color:'blue'}],
      nodeRefs:[],unclear:false,expectAnswer:false,done:true}),
      {status:200,headers:{'Content-Type':'application/json'}}));
  }
  return __origFetch(url,opts);
};`;

await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp('Page.navigate', { url: 'file://' + EXP.split(path.sep).map(encodeURIComponent).join('/') });
await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
await ev(STUB);

check('打开直接讲题页', await ev(`document.getElementById('lecturePage').classList.contains('active')`));
check('底部仍6项', await ev(`document.querySelectorAll('.bottomnav [data-nav]').length===6`));
check('讲题页无试卷入口', await ev(`![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('手机首屏不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));

/* 拍题页模式切换 */
await ev(`window.showPage('photo')`); await sleep(400);
check('拍题页有讲题/检查作业切换，默认讲题', await ev(
  `!!document.getElementById('checkSwitch')&&__checkAPI.mode()==='teach'&&document.getElementById('confirmPhotoBtn').textContent==='识图'`));
await ev(`document.querySelector('[data-checkmode="check"]').click()`); await sleep(300);
check('切到检查作业：标题和按钮都变、无记录不编造', await ev(
  `__checkAPI.mode()==='check'&&document.querySelector('#photoPage .photocard h1').textContent.includes('逐题检查对错')&&document.getElementById('confirmPhotoBtn').textContent==='检查对错'&&document.getElementById('checkBox').textContent.includes('把写完的作业拍下来')&&!document.getElementById('checkBox').textContent.includes('对 0 题')`));
await ev(`document.getElementById('paperBtn').click()`); await sleep(300);
check('没拍图点检查被拦', await ev(
  `document.getElementById('checkBox').textContent.includes('先拍一张写完的作业')`));

/* 造一张已写完的作业图 */
await ev(`{const c=document.createElement('canvas');c.width=800;c.height=600;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,800,600);x.fillStyle='#111';x.font='44px sans-serif';
  x.fillText('1. 36+47=83',60,140);x.fillText('2. 58-29=39',60,280);x.fillText('3. ?',60,420);
  const img=document.getElementById('photoPreview');img.src=c.toDataURL('image/png');
  document.getElementById('previewBox').classList.add('open')}`);
await sleep(500);
await ev(`localStorage.removeItem('usbTutorServerToken')`);
await ev(`document.getElementById('paperBtn').click()`); await sleep(400);
check('未登录明示先登录、不判对错', await ev(
  `document.getElementById('checkBox').textContent.includes('还没登录')&&document.getElementById('checkBox').textContent.includes('没有判对错')&&__checkAPI.result()===null`));

/* 登录态（自测桩 token）+ 接口桩：逐题结果 */
await ev(`localStorage.setItem('usbTutorServerToken','selftest-stub')`);
await ev(`document.getElementById('paperBtn').click()`); await sleep(900);
check('检查请求走 /tutor mode=check 并带图', await ev(
  `window.__stubCheckBody&&__stubCheckBody.mode==='check'&&String(__stubCheckBody.image||'').startsWith('data:image/jpeg')`));
check('逐题列出对/错/看不清与汇总', await ev(
  `document.querySelectorAll('#checkBox .ckrow').length===3&&document.getElementById('checkBox').textContent.includes('对 1 题')&&document.getElementById('checkBox').textContent.includes('错 1 题')&&document.getElementById('checkBox').textContent.includes('看不清 1 题')`),
  await ev(`document.getElementById('checkBox').textContent.trim().slice(0,90)`));
check('错题有错因类型和错在哪提示、学生答案照列', await ev(
  `document.getElementById('checkBox').textContent.includes('计算错')&&document.getElementById('checkBox').textContent.includes('个位借位后')&&document.getElementById('checkBox').textContent.includes('你写的：39')`));
check('看不清题标红不猜、不判对错', await ev(
  `!!document.querySelector('#checkBox .ckrow.unclear .unkred')&&document.querySelector('#checkBox .ckrow.unclear').textContent.includes('看不清，不猜')`));
await ev(`document.getElementById('checkBox').scrollIntoView({block:'start'})`); await sleep(400);
await shot('私教优化_检查作业.png');
check('手机不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));

/* 朗读只读结果 */
await ev(`document.getElementById('checkSpeakBtn').click()`); await sleep(300);
check('朗读只读结果本身', await ev(
  `window.__spoken.includes('一共 3 题，对了 1 题，错了 1 题')&&window.__spoken.includes('第2题，错了，是计算错')&&!/按钮|下方/.test(window.__spoken)`),
  await ev(`window.__spoken.slice(0,60)`));
await ev(`document.getElementById('checkStopBtn').click()`); await sleep(200);
check('停止朗读有反应', await ev(`document.getElementById('toast').textContent.includes('已停止朗读')`));

/* 错题收进真实错题本 */
await ev(`document.querySelector('[data-ckcollect]').click()`); await sleep(400);
check('错题进现有错题本存储', await ev(
  `(JSON.parse(localStorage.getItem('usbTutorOptV1')||'{}').mistakes||[]).some(m=>String(m.q).includes('检查作业第2题')&&m.root==='计算错')&&document.getElementById('checkBox').textContent.includes('已收错题本')`));

/* 讲这题走现有讲题流程 */
await ev(`window.__teachClicked=0;document.getElementById('confirmVoiceBtn')
  .addEventListener('click',function(){window.__teachClicked++})`);
await ev(`document.querySelector('[data-ckteach]').click()`); await sleep(1200);
check('讲这题带题目/学生答案/错因进现有讲题', await ev(
  `window.__teachClicked>=1&&document.getElementById('voiceText').value.includes('58-29')&&document.getElementById('voiceText').value.includes('我写的答案：39')&&document.getElementById('voiceText').value.includes('计算错')&&__checkAPI.mode()==='teach'`));

/* 刷新还在 */
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
await ev(STUB);
await ev(`window.showPage('photo')`); await sleep(300);
check('刷新后默认回讲题模式', await ev(`__checkAPI.mode()==='teach'`));
await ev(`document.querySelector('[data-checkmode="check"]').click()`); await sleep(300);
check('刷新后检查结果还在、已收状态还在', await ev(
  `document.getElementById('checkBox').textContent.includes('检查 ·')&&document.getElementById('checkBox').textContent.includes('对 1 题')&&document.getElementById('checkBox').textContent.includes('已收错题本')`));

/* 服务器未更新（mode 不支持）明示未开通，不编造 */
await ev(`{const c=document.createElement('canvas');c.width=400;c.height=300;
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,400,300);
  const img=document.getElementById('photoPreview');img.src=c.toDataURL('image/png');
  document.getElementById('previewBox').classList.add('open')}`);
await sleep(400);
await ev(`window.__stubMode='notopen';document.getElementById('paperBtn').click()`);
await sleep(800);
check('服务器未开通明示、不假装检查成功', await ev(
  `document.getElementById('checkBox').textContent.includes('检查作业还没开通')&&document.getElementById('checkBox').textContent.includes('没有判对错')`));
check('失败不覆盖上次检查结果', await ev(`__checkAPI.result()&&__checkAPI.result().items.length===3`));
await ev(`window.__stubMode='ok'`);

/* 断网明示 + 存待讲题盒 */
await cdp('Network.enable');
await cdp('Network.emulateNetworkConditions',
  { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
await sleep(500);
await ev(`document.getElementById('paperBtn').click()`); await sleep(500);
check('断网明示检查要联网', await ev(
  `document.getElementById('checkBox').textContent.includes('检查作业要联网')&&document.getElementById('checkBox').textContent.includes('没有判对错')&&!!document.querySelector('[data-cksave]')`));
await ev(`document.querySelector('[data-cksave]').click()`); await sleep(700);
check('断网作业图存进待讲题盒', await ev(`__netAPI.queue().length===1`));
await cdp('Network.emulateNetworkConditions',
  { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
await sleep(500);

/* 清除这次检查 */
await ev(`document.querySelector('[data-checkmode="teach"]').click()`); await sleep(200);
await ev(`document.querySelector('[data-checkmode="check"]').click()`); await sleep(300);
await ev(`window.confirm=()=>true;document.getElementById('checkClearBtn').click()`);
await sleep(300);
check('清除后无记录不编造', await ev(
  `__checkAPI.result()===null&&document.getElementById('checkBox').textContent.includes('把写完的作业拍下来')`));

/* 切回讲题原流程不受影响（无登录时文字拆题） */
await ev(`document.querySelector('[data-checkmode="teach"]').click()`); await sleep(200);
await ev(`localStorage.removeItem('usbTutorServerToken');
  document.getElementById('photoOcrText').value='1. 计算 2+3。\\n2. 解方程 x-1=0。'`);
await ev(`document.getElementById('paperBtn').click()`); await sleep(700);
check('切回讲题识图拆题照常', await ev(
  `document.querySelectorAll('.paperq').length===2&&!!document.querySelector('[data-pqteach="0"]')&&document.getElementById('paperBox').style.display!=='none'`));

/* 大字护眼下可用 */
await ev(`document.body.classList.add('habit-eye');
  document.querySelector('[data-checkmode="check"]').click()`); await sleep(300);
check('大字护眼下检查页不横滑', await ev(
  `document.documentElement.scrollWidth<=window.innerWidth+1&&document.getElementById('checkBox').style.display!=='none'`));
await shot('私教优化_检查作业护眼.png');
await ev(`document.body.classList.remove('habit-eye')`);

check('无JS异常', errs.length === 0, errs.join(';').slice(0, 300));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
