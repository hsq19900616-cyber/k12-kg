// 自适应满屏自测：各设备尺寸下内容铺满、不横溢。node scripts/selftest_fullscreen.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html');
const PORT = 9339; let pass=0, fail=0;
const check=(n,ok,x='')=>{console.log(`${ok?'✓':'✗'} ${n}${x?' '+x:''}`); ok?pass++:fail++;};
function findChrome(){ if(process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache=path.join(os.homedir(),'.cache','ms-playwright');
  if(fs.existsSync(cache)) for(const d of fs.readdirSync(cache).sort().reverse())
    for(const rel of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome','chrome-linux64/chrome']){
      const p=path.join(cache,d,rel); if(fs.existsSync(p)) return p; }
  return 'chromium'; }
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-full-'));
const chrome=spawn(findChrome(),['--headless','--disable-gpu','--no-sandbox',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=1920,1080','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,msgId=0; const pending=new Map(), errs=[];
async function connect(){ for(let i=0;i<50;i++){ try{
  const list=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page=list.find(t=>t.type==='page');
  if(page){ ws=new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej;});
    ws.onmessage=ev=>{const m=JSON.parse(ev.data);
      if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
      if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails?.exception?.description||'err');};
    return; } }catch{} await sleep(200);} throw new Error('CDP失败'); }
const cdp=(method,params={})=>new Promise(res=>{const id=++msgId;pending.set(id,res);ws.send(JSON.stringify({id,method,params}));});
async function ev(e){const r=await cdp('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});
  if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,300));
  return r.result?.result?.value;}
const fileUrl=q=>'file://'+EXP.split(path.sep).map(encodeURIComponent).join('/')+q;
async function goto(q,{ua,w,h,touch=false}){ await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:touch&&w<700});
  await cdp('Emulation.setTouchEmulationEnabled',{enabled:touch});
  if(ua)await cdp('Network.setUserAgentOverride',{userAgent:ua});
  await cdp('Page.navigate',{url:fileUrl(q)}); await sleep(1300);
  await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`); await sleep(700); }
async function shot(name){const r=await cdp('Page.captureScreenshot',{format:'png'});
  fs.writeFileSync(path.join(ROOT,'..','your_files',name),Buffer.from(r.result.data,'base64'));}
const measure=()=>ev(`(()=>{const vw=innerWidth;
  const wrap=[...document.querySelectorAll('.page.active .appwrap,.page.active>*')].sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const nav=document.querySelector('.bottomnav');
  return {mode:document.documentElement.dataset.device,vw,
    wrap:wrap?Math.round(wrap.getBoundingClientRect().width):0,
    nav:nav?Math.round(nav.getBoundingClientRect().width):0,
    overflow:document.documentElement.scrollWidth-vw,
    bodyFont:parseFloat(getComputedStyle(document.body).fontSize)};})()`);
await connect(); await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Network.enable');
const cases=[
 ['手机390','?device=phone',{w:390,h:844,touch:true},'fullscreen_phone.png'],
 ['平板1024','?device=tablet',{w:1024,h:1366,touch:true},'fullscreen_tablet.png'],
 ['电脑1440','?device=desktop',{w:1440,h:900},'fullscreen_desktop.png'],
 ['电脑2560超宽','?device=desktop',{w:2560,h:1440},'fullscreen_ultrawide.png'],
 ['电视1920','?device=tv',{w:1920,h:1080},'fullscreen_tv.png'],
 ['投影1920','?device=projector',{w:1920,h:1080},'fullscreen_projector.png'],
];
for(const [name,q,opt,img] of cases){ await goto(q,opt); const s=await measure();
  check(`${name}满屏`, s.wrap>=s.vw*0.88 && s.nav>=s.vw*0.88 && s.overflow<=1, JSON.stringify(s));
  await shot(img); }
/* 实验台宽屏满屏 */
await goto('?device=desktop',{w:1920,h:1080});
await ev(`document.querySelector('[data-nav="lab"]')?.click()`); await sleep(900);
const lab=await ev(`(()=>{const r=document.getElementById('labRoot');const inner=r?.firstElementChild;
 return {vw:innerWidth,root:r?Math.round(r.getBoundingClientRect().width):0,
  inner:inner?Math.round(inner.getBoundingClientRect().width):0,
  overflow:document.documentElement.scrollWidth-innerWidth};})()`);
check('实验台1920满屏', lab.root>=lab.vw*0.88 && lab.overflow<=1, JSON.stringify(lab));
await shot('fullscreen_lab.png');
check('无JS异常',errs.length===0,errs.slice(0,2).join('|'));
console.log(`\n满屏自测 ${pass}/${pass+fail} 通过`);
chrome.kill(); process.exit(fail?1:0);
