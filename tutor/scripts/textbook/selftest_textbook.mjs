// 典型题型自测：入口/筛选/判分/板书/满屏。node scripts/typical/selftest_typical.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const EXP = path.join(ROOT, '..', 'your_files', 'U盘AI私教_体验版.html');
const DESK = path.join(ROOT, 'src', 'index.html');
const PORT = 9342; let pass=0, fail=0;
const check=(n,ok,x='')=>{console.log(`${ok?'✓':'✗'} ${n}${x?' '+x:''}`); ok?pass++:fail++;};
function findChrome(){ if(process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache=path.join(os.homedir(),'.cache','ms-playwright');
  if(fs.existsSync(cache)) for(const d of fs.readdirSync(cache).sort().reverse())
    for(const rel of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome','chrome-linux64/chrome']){
      const p=path.join(cache,d,rel); if(fs.existsSync(p)) return p; }
  return 'chromium'; }
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-tb-'));
const chrome=spawn(findChrome(),['--headless','--disable-gpu','--no-sandbox',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=390,844','about:blank'],{stdio:'ignore'});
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
const fileUrl=p=>'file://'+p.split(path.sep).map(encodeURIComponent).join('/');
async function goto(p,w,h){ await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<700});
  await cdp('Page.navigate',{url:fileUrl(p)}); await sleep(1400);
  await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`); await sleep(800); }

await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await goto(EXP,390,844);
const api=await ev(`window.__textbookAPI&&{chapters:__textbookAPI.chapters,books:__textbookAPI.books,stages:__textbookAPI.stages}`);
check('教材章/册', api&&api.chapters>200&&api.books>50, JSON.stringify(api));
const nav7=await ev(`(()=>{const bs=[...document.querySelectorAll('.bottomnav [data-nav]')];return{labels:bs.map(b=>b.textContent.trim()),widths:bs.map(b=>Math.round(b.getBoundingClientRect().width)),fonts:bs.map(b=>getComputedStyle(b).fontSize),overflow:document.documentElement.scrollWidth-innerWidth}})()`);
check('底部7项顺序不挤', JSON.stringify(nav7.labels)===JSON.stringify(['首页','讲题','学习路径','实验台','典型题型','教材','我的'])&&nav7.overflow<=1, JSON.stringify(nav7));
await ev(`document.querySelector('[data-nav="textbook"]').click()`); await sleep(600);
check('点教材导航进教材页且高亮', await ev(`document.getElementById('textbookPage').classList.contains('active')&&document.querySelector('[data-nav="textbook"]').classList.contains('on')`));
const shotNav=await cdp('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(path.join(ROOT,'..','your_files','nav7_textbook.png'),Buffer.from(shotNav.result.data,'base64'));
await ev(`document.querySelector('[data-nav="path"]')?.click()`); await sleep(700);
check('学习路径有实时教材入口', await ev(`!!document.querySelector('#pathPage .tbentry')`));
await ev(`document.querySelector('#pathPage .tbentry').click()`); await sleep(600);
const list=await ev(`({active:document.getElementById('textbookPage').classList.contains('active'),
  cards:document.querySelectorAll('.tbcard').length,
  overflow:document.documentElement.scrollWidth-innerWidth,
  wrap:Math.round(document.querySelector('.tbwrap').getBoundingClientRect().width),vw:innerWidth})`);
check('教材列表满屏无横溢', list.active&&list.cards===api.chapters&&list.overflow<=1&&list.wrap>=list.vw*0.9, JSON.stringify(list));
await ev(`[...document.querySelectorAll('#tbStages button')].find(b=>b.dataset.v==='初中').click()`); await sleep(300);
const junior=await ev(`document.querySelectorAll('.tbcard').length`);
check('初中筛选', junior>30, String(junior));
await ev(`[...document.querySelectorAll('#tbSubjects button')].find(b=>b.dataset.v==='物理').click()`); await sleep(300);
const phy=await ev(`document.querySelectorAll('.tbcard').length`);
check('初中物理筛选', phy>=8, String(phy));
const ver=await ev(`(()=>{const bs=[...document.querySelectorAll('#tbVersions button')];return{labels:bs.map(b=>b.textContent),api:__textbookAPI.families,combos:__textbookAPI.subjectVersions}})()`);
check('版本自选齐全', ver.labels.join(',').includes('北师大')&&ver.labels.join(',').includes('苏教')&&ver.labels.join(',').includes('沪教')&&ver.labels.join(',').includes('粤教')&&ver.combos>=25, JSON.stringify(ver));
await ev(`[...document.querySelectorAll('#tbVersions button')].find(b=>b.textContent==='粤教').click()`); await sleep(400);
const yue=await ev(`({meta:document.querySelector('.tbcard .tbmeta')?.textContent,family:__textbookAPI.family(),saved:localStorage.getItem('usbTutorTextbookVersionV1')})`);
check('选粤教版对应物理', /粤沪版/.test(yue.meta)&&yue.family==='粤教'&&yue.saved==='粤教', JSON.stringify(yue));
await ev(`document.querySelector('.tbcard').click()`); await sleep(500);
const det=await ev(`({h3:document.querySelector('.tbdetail h3')?.textContent,
  points:document.querySelectorAll('.tbsec li').length,
  ex:!!document.querySelector('.tbex'),pit:!!document.querySelector('.tbpit'),
  qs:document.querySelectorAll('.tbq').length,overflow:document.documentElement.scrollWidth-innerWidth})`);
check('章详情概念/例题/易错/练习', det.points>=5&&det.ex&&det.pit&&det.qs>=2&&det.overflow<=1, JSON.stringify(det));
const teach=await ev(`(()=>{const el=document.querySelector('.tbteacher');const v=document.querySelector('.tbteacher [data-voice-text]')?.getAttribute('data-voice-text')||'';
  return {vis:!!el,text:el?.innerText||'',voice:v}})()`);
check('老师带学可见区块六段', teach.vis&&['先想一想','生活里这样看','一步步推','停一停，你先猜','易错为什么错','一句口诀'].every(k=>teach.text.includes(k)), teach.text.slice(0,80));
check('教材语音是老师话术非念要点', /先想一想|先问自己|不背书/.test(teach.voice)&&teach.voice.includes('你先猜')&&teach.voice.includes('口诀')&&teach.voice.includes('因为')&&teach.voice.includes('所以')&&!/概念精讲：/.test(teach.voice), teach.voice.slice(0,80));
await ev(`document.querySelectorAll('[data-q="0"]')[0].click()`); await sleep(200);
await ev(`document.querySelectorAll('[data-q="1"]')[0].click()`); await sleep(300);
check('练习判分出成绩', await ev(`/答对/.test(document.getElementById('tbScore').textContent)&&document.getElementById('tbWhy0').classList.contains('show')`));
const whyTalk=await ev(`document.querySelector('#tbWhy0 [data-voice-text]')?.getAttribute('data-voice-text')||''`);
check('练习解析老师思路语音', whyTalk.includes('题目解析')&&whyTalk.includes('停一停')&&whyTalk.includes('口诀'), whyTalk.slice(0,80));
const shot=await cdp('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(path.join(ROOT,'..','your_files','textbook_detail.png'),Buffer.from(shot.result.data,'base64'));
await ev(`document.getElementById('tbBack').click()`); await sleep(400);
check('返回教材列表', await ev(`document.querySelectorAll('.tbcard').length>0`));
/* 桌面1920满屏 */
await goto(EXP,1920,1080);
await ev(`window.__textbookAPI.open('path')`); await sleep(600);
const wide=await ev(`({overflow:document.documentElement.scrollWidth-innerWidth,
  wrap:Math.round(document.querySelector('.tbwrap').getBoundingClientRect().width),vw:innerWidth,
  cards:document.querySelectorAll('.tbcard').length})`);
check('1920满屏', wide.overflow<=1&&wide.wrap>=wide.vw*0.9&&wide.cards>200, JSON.stringify(wide));
const shot2=await cdp('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(path.join(ROOT,'..','your_files','textbook_list_tv.png'),Buffer.from(shot2.result.data,'base64'));
/* 桌面版同步 */
await goto(DESK,1280,800);
check('桌面版有教材', await ev(`!!window.__textbookAPI&&__textbookAPI.chapters>200`));
check('无JS异常', errs.length===0, errs.join(';').slice(0,200));
console.log(`\n${pass}/${pass+fail} 通过`);
chrome.kill(); process.exit(fail?1:0);
