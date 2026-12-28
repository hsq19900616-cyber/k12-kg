// 支付/额度真点自测：起本地 relay + 无头 Chromium 打开体验版，
// 注册后把 base/token 写入 localStorage，点「我的」核对额度卡/占位/兑换/订单。
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRelayServer } from '../server/relay.mjs';
const ROOT=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HTML=process.argv[2]||path.join(ROOT,'..','your_files','U盘AI私教_体验版.html');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-pay-ui-'));
const relay=createRelayServer({dataFile:path.join(dir,'data.db'),inviteCodes:'INV500:500:90',redeemCodes:'REDEEM1:100:30',
  fetchImpl:async()=>({ok:true,json:async()=>({choices:[{message:{content:'{"say":"想想","boardCommands":[],"nodeRefs":[],"expectAnswer":true,"done":false}'}}]})})});
await new Promise(r=>relay.listen(0,'127.0.0.1',r));
const base=`http://127.0.0.1:${relay.address().port}`;
const reg=await (await fetch(base+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({username:'学生甲',inviteCode:'INV500',password:'secret1'})})).json();
function findChrome(){const c=path.join(os.homedir(),'.cache','ms-playwright');
  for(const d of fs.readdirSync(c).sort().reverse())for(const rel of['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome']){
    const p=path.join(c,d,rel); if(fs.existsSync(p))return p;} return 'chromium';}
const PORT=9341, profile=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-pay-chrome-'));
const chrome=spawn(findChrome(),['--headless','--disable-gpu','--no-sandbox',`--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,'--window-size=390,844','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,id=0; const pending=new Map(), errors=[];
for(let i=0;i<50;i++){try{const list=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page=list.find(t=>t.type==='page'); if(page){ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  ws.onmessage=ev=>{const m=JSON.parse(ev.data); if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}
    if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.text||'exception')}; break;}}catch{} await sleep(200);}
const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))});
const ev=async(expr)=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});
  if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result?.result?.value;};
let pass=0,fail=0; const check=(name,ok)=>{console.log((ok?'✔ ':'✘ ')+name); ok?pass++:fail++;};
try{
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate',{url:'file://'+HTML}); await sleep(2500);
  await ev(`localStorage.setItem('usbTutorServerBase',${JSON.stringify(base)});localStorage.setItem('usbTutorServerToken',${JSON.stringify(reg.token)});true`);
  await ev(`window.__payQuota.load(true)`); await sleep(800);
  let txt=await ev(`document.getElementById('payCard')?.innerText||''`);
  check('额度卡显示500轮',/500/.test(txt)); check('用量统计显示',/已讲题/.test(txt));
  check('到期日显示',/到期日/.test(txt)); check('微信占位明示',/微信收款码/.test(txt)&&/尚未开通/.test(txt));
  check('支付宝占位明示',/支付宝收款码/.test(txt)); check('套餐三档',/体验包/.test(txt)&&/学期卡/.test(txt));
  await ev(`document.getElementById('redeemInput').value='REDEEM1';document.getElementById('redeemBtn').click();true`); await sleep(900);
  txt=await ev(`document.getElementById('payCard')?.innerText||''`);
  check('兑换后600轮',/600/.test(txt));
  await ev(`document.getElementById('payOrderBtn').click();true`); await sleep(900);
  txt=await ev(`document.getElementById('payMsg')?.innerText||''`);
  check('订单待确认明示',/待老师确认|尚未开通/.test(txt)&&/订单号/.test(txt));
  const shot=await send('Page.captureScreenshot',{format:'png'});
  fs.writeFileSync(path.join(ROOT,'..','your_files','payment_quota.png'),Buffer.from(shot.result.data,'base64'));
  check('无JS异常',errors.length===0);
  console.log(`支付/额度自测 ${pass}/${pass+fail}`);
  if(fail)process.exitCode=1;
}finally{try{ws?.close()}catch{} chrome.kill(); relay.close();}
