// 典型题型自测：入口/筛选/判分/板书/满屏。node scripts/typical/selftest_typical.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const EXP = path.join(ROOT, '..', 'your_files', 'U盘AI私教_体验版.html');
const DESK = path.join(ROOT, 'src', 'index.html');
const PORT = 9341; let pass=0, fail=0;
const check=(n,ok,x='')=>{console.log(`${ok?'✓':'✗'} ${n}${x?' '+x:''}`); ok?pass++:fail++;};
function findChrome(){ if(process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache=path.join(os.homedir(),'.cache','ms-playwright');
  if(fs.existsSync(cache)) for(const d of fs.readdirSync(cache).sort().reverse())
    for(const rel of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome','chrome-linux64/chrome']){
      const p=path.join(cache,d,rel); if(fs.existsSync(p)) return p; }
  return 'chromium'; }
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-typ-'));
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
const api=await ev(`window.__typicalAPI&&{types:__typicalAPI.types,questions:__typicalAPI.questions,subjects:__typicalAPI.subjects}`);
check('题型/题数', api&&api.types===210&&api.questions===630, JSON.stringify(api));
/* 底部7项导航 */
const nav6=await ev(`(()=>{const bs=[...document.querySelectorAll('.bottomnav [data-nav]')];return{labels:bs.map(b=>b.textContent.trim()),widths:bs.map(b=>Math.round(b.getBoundingClientRect().width)),overflow:document.documentElement.scrollWidth-innerWidth}})()`);
check('底部7项顺序', JSON.stringify(nav6.labels)===JSON.stringify(['首页','讲题','学习路径','实验台','典型题型','教材','我的'])&&nav6.overflow<=1, JSON.stringify(nav6));
await ev(`document.querySelector('[data-nav="typical"]').click()`); await sleep(600);
check('点典型题型导航进题型页且高亮', await ev(`document.getElementById('typicalPage').classList.contains('active')&&document.querySelector('[data-nav="typical"]').classList.contains('on')`));
const shotNav=await cdp('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(path.join(ROOT,'..','your_files','nav6_typical.png'),Buffer.from(shotNav.result.data,'base64'));
/* 学习路径入口 */
await ev(`document.querySelector('[data-nav="path"]')?.click()`); await sleep(600);
check('学习路径有典型题型入口', await ev(`!!document.querySelector('#pathPage .typentry')`));
await ev(`document.querySelector('#pathPage .typentry').click()`); await sleep(600);
const list=await ev(`({active:document.getElementById('typicalPage').classList.contains('active'),
  cards:document.querySelectorAll('.typcard').length,
  overflow:document.documentElement.scrollWidth-innerWidth,
  wrap:Math.round(document.querySelector('.typwrap').getBoundingClientRect().width),vw:innerWidth})`);
check('题型列表210卡满屏无横溢', list.active&&list.cards===210&&list.overflow<=1&&list.wrap>=list.vw*0.9, JSON.stringify(list));
/* 科目筛选+搜索 */
await ev(`document.querySelector('[data-subj="数学"]').click()`); await sleep(300);
check('数学筛选44型', await ev(`document.querySelectorAll('.typcard').length`)===44);
await ev(`(()=>{const i=document.getElementById('typSearch');i.value='追赶';i.dispatchEvent(new Event('input',{bubbles:true}))})()`); await sleep(300);
const searchN=await ev(`document.querySelectorAll('.typcard').length`);
check('搜索追赶有结果', searchN>=1, 'n='+searchN);
/* 打开第一型，做3题判分 */
await ev(`document.querySelector('.typcard').click()`); await sleep(400);
check('详情3题', await ev(`document.querySelectorAll('.typq').length`)===3);
const teach=await ev(`(()=>{const el=document.querySelector('.typteacher');const v=document.querySelector('.typteacher [data-voice-text]')?.getAttribute('data-voice-text')||'';
  return {vis:!!el,text:el?.innerText||'',voice:v}})()`);
check('老师带学可见区块六段', teach.vis&&['先想一想','生活里这样看','一步步推','停一停，你先猜','易错为什么错','一句口诀'].every(k=>teach.text.includes(k)), teach.text.slice(0,80));
check('典型语音是老师话术非念intro', teach.voice.includes('你先猜')&&teach.voice.includes('口诀')&&teach.voice.includes('因为')&&teach.voice.includes('所以')&&!/这类题怎么做：/.test(teach.voice), teach.voice.slice(0,80));
await ev(`[0,1,2].forEach(q=>document.querySelector('[data-q="'+q+'"][data-o="0"]').click())`); await sleep(300);
const graded=await ev(`({why:[...document.querySelectorAll('.typwhy.show')].length,
  score:document.getElementById('typScore').textContent})`);
check('判分讲解+成绩', graded.why===3&&graded.score.includes('/3'), JSON.stringify(graded));
const whyTalk=await ev(`document.querySelector('#typWhy0 [data-voice-text]')?.getAttribute('data-voice-text')||''`);
check('典型解析老师思路语音', whyTalk.includes('题目解析')&&whyTalk.includes('停一停')&&whyTalk.includes('口诀'), whyTalk.slice(0,80));
/* 逐笔板书 */
await ev(`document.querySelector('[data-board="0"]').click()`); await sleep(2600);
const board=await ev(`(()=>{const b=document.getElementById('typBoard0');
  return {show:b.classList.contains('show'),text:b.innerText.slice(0,120),
  lines:[...b.querySelectorAll('.tbline')].filter(x=>x.textContent.trim()).length}})()`);
check('逐笔板书写出', board.show&&board.lines>=2&&board.text.length>20, JSON.stringify(board));
const shot=await cdp('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(path.join(ROOT,'..','your_files','typical_detail.png'),Buffer.from(shot.result.data,'base64'));
/* 讲题入口 */
await ev(`document.getElementById('typBack').click()`); await sleep(300);
await ev(`document.querySelector('[data-nav="lecture"]')?.click()`); await sleep(800);
check('讲题页有典型题型入口', await ev(`!!document.querySelector('#lecturePage .typentry')`));
/* 桌面版+电视满屏 */
await goto(DESK,1920,1080);
await ev(`window.__typicalAPI.open('path')`); await sleep(600);
const tv=await ev(`({cards:document.querySelectorAll('.typcard').length,
  overflow:document.documentElement.scrollWidth-innerWidth,
  wrap:Math.round(document.querySelector('.typwrap').getBoundingClientRect().width),vw:innerWidth})`);
check('桌面版1920满屏210卡', tv.cards===210&&tv.overflow<=1&&tv.wrap>=tv.vw*0.9, JSON.stringify(tv));
const shot2=await cdp('Page.captureScreenshot',{format:'png'});
fs.writeFileSync(path.join(ROOT,'..','your_files','typical_list_tv.png'),Buffer.from(shot2.result.data,'base64'));
check('无JS异常',errs.length===0,errs.slice(0,2).join('|'));
console.log(`\n典型题型自测 ${pass}/${pass+fail} 通过`);
chrome.kill(); process.exit(fail?1:0);
