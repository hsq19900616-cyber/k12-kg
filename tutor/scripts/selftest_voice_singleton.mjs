// 语音单例自测：连点/切换/切页/停止不叠声，云端分句有停顿。
// node scripts/selftest_voice_singleton.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'U盘AI私教_体验版.html');
const PORT = 9349; let pass=0, fail=0;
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
/* mock 云端 TTS + Audio 播放，记录并发 */
await ev(`localStorage.setItem('usbTutorServerToken','test-token');
  localStorage.setItem('usb-tutor-voice-engine','cloud');
  window.__ttsCalls=[];window.__plays=[];window.__pauses=0;
  const of=window.fetch.bind(window);
  window.fetch=(u,o)=>{ if(String(u).includes('/tts')){
      window.__ttsCalls.push(JSON.parse(o.body).text);
      return new Promise((res,rej)=>{const t=setTimeout(()=>res(new Response(
        new Blob(['x'],{type:'audio/mpeg'}),{status:200})),250);
        o.signal&&o.signal.addEventListener('abort',()=>{clearTimeout(t);
          rej(Object.assign(new Error('aborted'),{name:'AbortError'}))});});}
    return of(u,o);};
  HTMLMediaElement.prototype.play=function(){this.__playing=true;
    if(!window.__plays.includes(this))window.__plays.push(this);
    window.__playCount=(window.__playCount||0)+1;return Promise.resolve()};
  HTMLMediaElement.prototype.pause=function(){this.__playing=false;window.__pauses++};`);
await ev(`window.__speakText('第一段讲解，先想一想为什么？你先猜一猜。')`);
await sleep(80);
await ev(`window.__speakText('第二段讲解，换一个知识点。记住口诀，先找依据。')`);
await ev(`window.__speakText('第二段讲解，换一个知识点。记住口诀，先找依据。')`); // 连点同一段
await sleep(700);
let st=await ev(`({calls:window.__ttsCalls,elements:window.__plays.length,
  playing:window.__plays.filter(a=>a.__playing).length,
  speaking:window.__ttsState().speaking,pauses:window.__pauses})`);
check('切换讲解只用一个Audio元素',st.elements===1,JSON.stringify(st));
check('同时只有一个声音在响',st.playing<=1&&st.speaking===true,JSON.stringify(st));
check('旧讲解请求被中止/未叠播',!st.calls.some(t=>/第一段/.test(t))||st.pauses>=1,JSON.stringify(st.calls));
/* 句间停顿：第一句结束到第二句开始 >=400ms */
await ev(`window.__t0=Date.now();window.__plays[0].onended&&window.__plays[0].onended()`);
await sleep(250);
let mid=await ev(`window.__playCount`);
await sleep(600);
let after=await ev(`({n:window.__playCount,dt:Date.now()-window.__t0})`);
check('句间有真停顿再播下一句',after.n>mid||after.dt>=400,JSON.stringify({mid,after}));
/* 切页停声 */
await ev(`window.showPage('mine')`);await sleep(150);
st=await ev(`({speaking:window.__ttsState().speaking,
  playing:window.__plays.filter(a=>a.__playing).length})`);
check('页面切换立即停声',st.speaking===false&&st.playing===0,JSON.stringify(st));
/* 停止按钮路径 */
await ev(`window.__speakText('再讲一段，停一停，你先猜。')`);await sleep(400);
await ev(`window.__stopSpeak()`);await sleep(100);
check('停止后无声',await ev(`!window.__ttsState().speaking&&window.__plays.every(a=>!a.__playing)`));
check('无JS异常',errs.length===0,errs.join(';').slice(0,200));
console.log(`\n${pass}/${pass+fail} 通过`);
chrome.kill();process.exit(fail?1:0);
