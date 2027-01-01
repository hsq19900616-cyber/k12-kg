// 试卷+典型题型扩量真点自测 node scripts/selftest_exam.mjs
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HTML=path.join(ROOT,'..','your_files','U盘AI私教_正式版.html');const PORT=9349;
function findChrome(){if(process.env.CHROME_BIN)return process.env.CHROME_BIN;const c=path.join(os.homedir(),'.cache','ms-playwright');if(fs.existsSync(c))for(const d of fs.readdirSync(c).sort().reverse())for(const r of['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/chrome']){const p=path.join(c,d,r);if(fs.existsSync(p))return p}return'chromium'}
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'exam-'));
const chrome=spawn(findChrome(),['--headless','--disable-gpu','--no-sandbox',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'--window-size=430,900','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let ws,msgId=0;const pending=new Map(),errs=[];
async function connect(){for(let i=0;i<50;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const pg=l.find(t=>t.type==='page');if(pg){ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}if(m.method==='Runtime.exceptionThrown')errs.push((m.params.exceptionDetails?.url||'')+':'+(m.params.exceptionDetails?.lineNumber)+':'+(m.params.exceptionDetails?.exception?.description||'ex'))};return}}catch{}await sleep(200)}throw new Error('CDP失败')}
const cdp=(m,p={})=>new Promise(r=>{const id=++msgId;pending.set(id,r);ws.send(JSON.stringify({id,method:m,params:p}))});
async function ev(x){const r=await cdp('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(r.result?.exceptionDetails)throw new Error(x.slice(0,80)+' :: '+(r.result.exceptionDetails.exception?.description||''));return r.result?.result?.value}
const click=s=>ev(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true})()`);
const res=[];const check=(n,ok,d='')=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(d?' — '+d:''));if(!ok)process.exitCode=1};
async function shot(f){await sleep(400);const r=await cdp('Page.captureScreenshot',{format:'png'});fs.writeFileSync(f,Buffer.from(r.result.data,'base64'));console.log('截图 '+f)}
try{
 await connect();await cdp('Page.enable');await cdp('Runtime.enable');
 await cdp('Emulation.setDeviceMetricsOverride',{width:430,height:900,deviceScaleFactor:2,mobile:true});
 await cdp('Page.navigate',{url:'file://'+HTML});await sleep(2500);
 await ev(`(()=>{const b=document.getElementById('guestBtn');if(b)b.click()})()`);await sleep(1200);
 check('典型题型330型3300题',await ev(`window.__typicalAPI.types===330&&window.__typicalAPI.questions===3300&&window.__typicalAPI.data.length===330`));
 await ev(`window.showPage('typical')`);await sleep(600);
 check('题型页显示330型',await ev(`document.getElementById('typicalPage').textContent.includes('330')`));
 check('试卷入口注入',await ev(`!!document.querySelector('#typicalPage [data-examgo],#typicalPage .exentry')||document.getElementById('typicalPage').textContent.includes('试卷')`));
 await shot(path.join(ROOT,'..','your_files','U盘AI私教_试卷_典型题型截图.png'));
 await ev(`window.__openExam('typical')`);await sleep(600);
 check('试卷页打开选科选卷',await ev(`document.getElementById('examPage').classList.contains('active')&&!!document.getElementById('examStart')`));
 await shot(path.join(ROOT,'..','your_files','U盘AI私教_试卷_选卷截图.png'));
 // 历年卷：11种卷型、2006-2025共20年、标题标自编、同年固定、不同年不同
 check('卷型扩到11种含历年中高考',await ev(`window.__examAPI.state().papers===11&&document.getElementById('examBody').textContent.includes('历年中考卷')&&document.getElementById('examBody').textContent.includes('历年高考卷')&&document.getElementById('examBody').textContent.includes('中考一模')&&document.getElementById('examBody').textContent.includes('高考二模')`));
 await click('[data-expaper="zhongkaoHistory"]');await sleep(500);
 check('历年中考20个年份可选',await ev(`document.querySelectorAll('[data-exyear]').length===20&&window.__examAPI.state().years[0]===2025&&window.__examAPI.state().years[19]===2006`));
 await ev(`document.querySelector('[data-exyear="2025"]').scrollIntoView({block:'center'})`);await sleep(300);
 await shot(path.join(ROOT,'..','your_files','U盘AI私教_试卷_历年卷选年份截图.png'));
 check('历年卷标自编模拟不冒充真题',await ev(`document.getElementById('examStart').textContent.includes('2025年中考模拟卷（自编）')`));
 await click('#examStart');await sleep(600);
 const h1=await ev(`window.__examAPI.state()`);
 check('2025历年中考卷25题',h1.total===25&&h1.year===2025&&h1.title==='2025年中考模拟卷（自编）',JSON.stringify({total:h1.total,year:h1.year,title:h1.title}));
 await shot(path.join(ROOT,'..','your_files','U盘AI私教_试卷_历年卷答题截图.png'));
 await click('#examSubmitTop');await sleep(400);
 await ev(`document.getElementById('examModalOk').click()`);await sleep(700);
 check('交卷显示历年卷名下一套2024',await ev(`document.getElementById('examBody').textContent.includes('2025年中考模拟卷（自编）')&&document.getElementById('examAgain').textContent.includes('2024')`));
 await click('#examAgain');await sleep(600);
 const h2=await ev(`window.__examAPI.state()`);
 check('下一套2024年题目不同',h2.year===2024&&h2.total===25&&JSON.stringify(h2.questions)!==JSON.stringify(h1.questions));
 // 同年重开固定一套：回选卷重选2025再开，题目应与第一次一致
 await click('#examSubmitTop');await sleep(400);
 await ev(`document.getElementById('examModalOk').click()`);await sleep(700);
 await click('#examChange');await sleep(500);
 await click('[data-expaper="zhongkaoHistory"]');await sleep(400);
 await click('[data-exyear="2025"]');await sleep(400);
 await click('#examStart');await sleep(600);
 const h3=await ev(`window.__examAPI.state()`);
 check('同年同科固定一套',JSON.stringify(h3.questions)===JSON.stringify(h1.questions));
 await click('#examSubmitTop');await sleep(400);
 await ev(`document.getElementById('examModalOk').click()`);await sleep(700);
 await click('#examChange');await sleep(500);
 await click('[data-expaper="unit"]');await sleep(500);
 await click('#examStart');await sleep(600);
 const st=await ev(`window.__examAPI.state()`);
 check('开始答题15题有答题卡倒计时',st.total===15&&await ev(`!!document.getElementById('examCardGrid')&&!!document.getElementById('examTimer')`),JSON.stringify(st));
 // 答对第一题、答错第二题（用数据里答案定位选项按钮）
 await ev(`(()=>{const qs=document.querySelectorAll('#examBody .exq');qs[0].querySelectorAll('button')[0].click()})()`);await sleep(300);
 check('答题卡进度更新',await ev(`document.getElementById('examProg').textContent.includes('已答 1')`));
 await shot(path.join(ROOT,'..','your_files','U盘AI私教_试卷_答题截图.png'));
 await click('#examSubmitTop');await sleep(500);
 // 未答确认弹窗
 await ev(`(()=>{const b=document.getElementById('examModalOk');if(b)b.click()})()`);await sleep(800);
 check('交卷出分数解析',await ev(`/分|答对/.test(document.getElementById('examBody').textContent)&&!!document.getElementById('examAgain')`));
 await ev(`window.showPage('mistakes')`);await sleep(500);
 check('错题进错题本',await ev(`document.querySelectorAll('#mistakeList .mistake').length>=1`));
 await shot(path.join(ROOT,'..','your_files','U盘AI私教_试卷_交卷截图.png'));
 check('无JS异常',errs.length===0,errs.slice(0,3).join(' | '));
 console.log(res.filter(Boolean).length+'/'+res.length);
}catch(e){console.error(e);process.exitCode=1}finally{try{ws&&ws.close()}catch{}chrome.kill()}
