// 整卷拍题自测：拆分/点哪题讲哪题/错题，不连讲不自动讲。
// node scripts/selftest_voice_singleton.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html');
const PORT = 9351; let pass=0, fail=0;
const check=(n,ok,x='')=>{console.log(`${ok?'✓':'✗'} ${n}${x?' '+x:''}`);ok?pass++:fail++};
function findChrome(){ if(process.env.CHROME_BIN)return process.env.CHROME_BIN;
  const cache=path.join(os.homedir(),'.cache','ms-playwright');
  if(fs.existsSync(cache))for(const d of fs.readdirSync(cache).sort().reverse())
    for(const rel of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome','chrome-linux64/chrome']){
      const p=path.join(cache,d,rel); if(fs.existsSync(p))return p;}
  return 'chromium';}
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-voice1-'));
const chrome=spawn(findChrome(),['--headless','--disable-gpu','--no-sandbox',
 `--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=390,844','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,msgId=0;const pending=new Map(),errs=[];
async function connect(){for(let i=0;i<50;i++){try{
  const list=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page=list.find(t=>t.type==='page');
  if(page){ws=new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
    ws.onmessage=ev=>{const m=JSON.parse(ev.data);
      if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}
      if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails?.exception?.description||'err')};
    return;}}catch{} await sleep(200);} throw new Error('CDP失败');}
const cdp=(method,params={})=>new Promise(res=>{const id=++msgId;pending.set(id,res);ws.send(JSON.stringify({id,method,params}))});
async function ev(e){const r=await cdp('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});
  if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,400));
  return r.result?.result?.value;}
await connect();await cdp('Page.enable');await cdp('Runtime.enable');
await cdp('Page.navigate',{url:'file://'+EXP.split(path.sep).map(encodeURIComponent).join('/')});
await sleep(1600);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(600);

await ev(`document.querySelector('[data-nav="lecture"]').click()`);await sleep(400);
await ev(`showPage('photo')`);await sleep(400);
check('识图按钮存在且无连讲',await ev(`document.getElementById('paperBtn').textContent.includes('识图')&&document.getElementById('confirmPhotoBtn').textContent.includes('识图')&&!document.getElementById('paperChainBtn')`));
check('无体验版字样',await ev(`!document.body.innerText.includes('体验版')&&document.title.includes('正式版')`));
check('拆分解析',await ev(`window.__paperAPI.splitPaperText(['1. 第一题？','A.1 B.2','2、第二题。','（3）第三题。'].join(String.fromCharCode(10))).length===3`));
await ev(`document.getElementById('photoOcrText').value=['1. 计算 2+3。','2. 解方程 x-1=0。','3. 求面积。'].join(String.fromCharCode(10))`);
await ev(`document.getElementById('paperBtn').click()`);await sleep(600);
let st=await ev(`window.__paperAPI.state()`);
check('每题一张卡且有讲题按钮',st.count===3&&await ev(`document.querySelectorAll('.paperq').length===3&&[...document.querySelectorAll('[data-pqteach]')].every(b=>b.textContent.trim()==='讲题')`),JSON.stringify(st));
check('不自动讲题',await ev(`!document.getElementById('lecturePage').classList.contains('active')`));
await ev(`document.querySelector('[data-pqmistake="1"]').click()`);await sleep(300);
check('收进错题本',await ev(`window.__paperAPI.state().statuses[1]==='mistake'`));
await ev(`document.querySelector('[data-pqteach="0"]').click()`);await sleep(800);
check('逐题选讲进讲题页',await ev(`document.getElementById('lecturePage').classList.contains('active')`));
check('题目带入讲题',await ev(`document.getElementById('voiceText').value.length>5`));
check('无JS异常',errs.length===0,errs.join(';').slice(0,200));
console.log(`\n${pass}/${pass+fail} 通过`);
chrome.kill();process.exit(fail?1:0);
