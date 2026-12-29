// 优化自测：种子标模拟 / 首屏主线 / 语音导览自动翻页（无头 Chromium 真点）
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HTML = process.argv[2] || path.join(ROOT, '..', 'your_files', 'U盘AI私教_体验版.html');
const PORT = 9341;
function findChrome(){ if(process.env.CHROME_BIN) return process.env.CHROME_BIN;
 const cache=path.join(os.homedir(),'.cache','ms-playwright');
 if(fs.existsSync(cache)) for(const d of fs.readdirSync(cache).sort().reverse())
  for(const rel of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome','chrome-linux64/chrome']){
   const p=path.join(cache,d,rel); if(fs.existsSync(p)) return p; }
 return 'chromium'; }
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-opt-'));
const chrome=spawn(findChrome(),['--headless','--disable-gpu','--no-sandbox',
 `--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=390,844','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,msgId=0; const pending=new Map(),errors=[];
async function connect(){ for(let i=0;i<60;i++){ try{
 const list=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
 const page=list.find(t=>t.type==='page');
 if(page){ ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  ws.onmessage=ev=>{const m=JSON.parse(ev.data);
   if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}
   if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.text||'exception')};
  return; } }catch{} await sleep(200);} throw new Error('CDP连接失败'); }
function cdp(method,params={}){const id=++msgId;return new Promise(res=>{pending.set(id,res);
 ws.send(JSON.stringify({id,method,params}))});}
async function ev(expr){const r=await cdp('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});
 if(r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
 return r.result?.result?.value;}
let pass=0,fail=0;
function check(name,ok,extra=''){ console.log((ok?'PASS ':'FAIL ')+name+(extra?' '+extra:'')); ok?pass++:fail++; }
try{
 await connect();
 await cdp('Page.enable'); await cdp('Runtime.enable');
 await cdp('Page.navigate',{url:pathToFileURL(HTML).href});
 await sleep(2500);
 // 游客登录进首页
 await ev(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>/游客|直接体验|先体验/.test(x.textContent));if(b)b.click();return !!b})()`);
 await sleep(1500);
 check('优化API存在', await ev(`!!window.__optimizeAPI`));
 check('无种子假统计标签', await ev(`window.__optimizeAPI.seedTags()===0`),
   await ev(`'tags='+window.__optimizeAPI.seedTags()`));
 check('首页无假统计标签', await ev(`!document.querySelector('#homePage .today .seedtag')`));
 check('我的无假统计标签', await ev(`!document.querySelector('#minePage .today .seedtag')`));
 const order=await ev(`(()=>{const w=document.querySelector('#homePage .appwrap');
   return [...w.children].map(e=>e.id||e.className).join('|')})()`);
 check('首屏顺序hero→下一步→次要→计划/更多',
   /simplehero.*nextStepCard.*quickrow.*planCard.*moreHomeBtn/.test(order),order);
 check('coregrid隐藏不抢主线', await ev(
   `getComputedStyle(document.querySelector('#homePage .coregrid')).display==='none'`));
 // 今日计划/打卡不能成死入口：展开更多功能须同步展开计划卡
 await ev(`window.showPage('home')`);await sleep(400);
 await ev(`document.getElementById('moreHomeBtn').click()`);await sleep(400);
 check('展开更多功能可见今日计划与打卡', await ev(
   `!document.getElementById('planCard').hidden &&
    document.getElementById('checkinBtn').getBoundingClientRect().width>0`));
 await ev(`document.getElementById('moreHomeBtn').click()`);await sleep(300);
  await ev(`window.showPage('home')`);await sleep(600);
 check('主按钮存在且全宽', await ev(`(()=>{const b=document.querySelector('#nextStepCard .nextbig');
   return !!b&&b.getBoundingClientRect().width>250})()`));
 // 语音导览自动翻页：缩短延时，打开引导
 await ev(`window.__guideDelayMs=700;localStorage.setItem('usbTutorGuideVoice','1')`);
 await ev(`window.showPage('home')`);await sleep(500);
 await ev(`document.getElementById('guideEntryBtn').click()`);
 await sleep(400); check('首页语音导览入口', await ev(`!!document.getElementById('guideEntryBtn')`));
 check('导览语音按钮出现', await ev(`!!document.getElementById('obVoiceBtn')`));
  const t1=await ev(`document.getElementById('obTitle').textContent`);
 await sleep(1600);
   const t2=await ev(`document.getElementById('obTitle').textContent`);
 check('导览读完自动翻页', t1!==t2, t1+' -> '+t2);
 check('无JS异常', errors.length===0, errors.join(';'));
 console.log(`\n优化自测 ${pass}/${pass+fail}`);
 if(fail) process.exitCode=1;
} finally { chrome.kill(); }
