// 题库大扩真点自测：典型3300 / 教材每章40分页 / 路径练习95分页 / 学习中心100 / 历年卷重题率
// node scripts/expand/selftest_expand.mjs
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const HTML = path.join(ROOT, '..', 'your_files', 'U盘AI私教_正式版.html'); const PORT = 9351;
const SHOT = path.join(ROOT, '..', 'goals', 'u-ai-mvp', 'files');
function findChrome() { if (process.env.CHROME_BIN) return process.env.CHROME_BIN; const c = path.join(os.homedir(), '.cache', 'ms-playwright'); if (fs.existsSync(c)) for (const d of fs.readdirSync(c).sort().reverse()) for (const r of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome']) { const p = path.join(c, d, r); if (fs.existsSync(p)) return p } return 'chromium' }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'expand-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--window-size=430,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms)); let ws, msgId = 0; const pending = new Map(), errs = [];
async function connect() { for (let i = 0; i < 50; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const pg = l.find(t => t.type === 'page'); if (pg) { ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej }); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails?.exception?.description || 'ex')) }; return } } catch { } await sleep(200) } throw new Error('CDP失败') }
const cdp = (m, p = {}) => new Promise(r => { const id = ++msgId; pending.set(id, r); ws.send(JSON.stringify({ id, method: m, params: p })) });
async function ev(x) { const r = await cdp('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.result?.exceptionDetails) throw new Error(x.slice(0, 80) + ' :: ' + (r.result.exceptionDetails.exception?.description || '')); return r.result?.result?.value }
const res = []; const check = (n, ok, d = '') => { res.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (d ? ' — ' + d : '')); if (!ok) process.exitCode = 1 };
async function shot(f) { await sleep(400); const r = await cdp('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(SHOT, { recursive: true }); fs.writeFileSync(path.join(SHOT, f), Buffer.from(r.result.data, 'base64')); console.log('截图 ' + f) }
try {
  await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 430, height: 900, deviceScaleFactor: 2, mobile: true });
  const t0 = Date.now();
  await cdp('Page.navigate', { url: 'file://' + HTML }); await sleep(2500);
  console.log('首屏加载约 ' + (Date.now() - t0) + 'ms');
  await ev(`(()=>{const b=document.getElementById('guestBtn');if(b)b.click()})()`); await sleep(1200);

  check('典型题型330型3300题', await ev(`window.__typicalAPI.types===330&&window.__typicalAPI.questions===3300`));
  check('扩量API口径', await ev(`window.__expandAPI.pathTotal===62800&&window.__expandAPI.textbookTotal===16680`));
  check('教材API每章40共16680', await ev(`window.__textbookAPI.perChapter===40&&window.__textbookAPI.totalQuestions===16680`));

  // 典型详情10题
  await ev(`window.showPage('typical')`); await sleep(700);
  await ev(`document.querySelector('.typcard').click()`); await sleep(600);
  check('典型详情10题', await ev(`document.querySelectorAll('.typq').length===10`));
  await shot('私教扩题_典型题型详情10题.png');
  await ev(`document.querySelector('.typopts button').click()`); await sleep(400);
  check('典型答题判分出解析', await ev(`document.querySelector('.typwhy.show')!==null`));

  // 教材40题分页
  await ev(`window.showPage('textbook')`); await sleep(700);
  check('教材页显示每章40题', await ev(`document.getElementById('textbookPage').textContent.includes('每章 40 题')`));
  await ev(`document.querySelector('.tbcard').click()`); await sleep(900);
  check('教材章内第一页10题', await ev(`document.querySelectorAll('.tbq').length===10&&document.getElementById('textbookPage').textContent.includes('本章 40 题')`));
  await shot('私教扩题_教材章40题分页.png');
  const firstStem = await ev(`document.querySelector('.tbstem').textContent`);
  await ev(`document.querySelector('[data-tbp="next"]').click()`); await sleep(600);
  check('教材翻页题目变化', await ev(`document.querySelector('.tbstem').textContent`) !== firstStem);
  await ev(`document.querySelector('.tbopts button').click()`); await sleep(400);
  check('教材答题判分', await ev(`document.querySelector('.tbwhy.show')!==null`));

  // 学习路径练习95分页
  await ev(`window.showPage('path')`); await sleep(900);
  await ev(`(()=>{const b=document.querySelector('.linebtn');if(b)b.click()})()`); await sleep(900);
  check('路径展开练习区95题分页', await ev(`!!document.querySelector('.pathpractice')&&document.querySelectorAll('.ppq').length===10&&document.querySelector('.pathpractice').textContent.includes('100 题')`));
  await ev(`document.querySelector('.pathpractice').scrollIntoView()`); await sleep(400);
  await shot('私教扩题_路径练习分页.png');
  await ev(`document.querySelector('[data-ppq="0"]').click()`); await sleep(400);
  check('路径练习判分', await ev(`document.querySelector('.ppwhy.show')!==null`));
  await ev(`document.querySelector('[data-pp="next"]').click()`); await sleep(500);
  check('路径练习翻页', await ev(`document.querySelector('.ppstem').textContent.includes('第 11 题')`));

  // 历年卷相邻年份重题率（数学/语文/英语/物理/化学）
  const overlap = await ev(`(async()=>{
    const out={};
    for(const subj of ['数学','语文','英语','物理','化学','生物','地理','历史','道德与法治']){
      const sets={};
      for(const year of [2025,2024,2023]){
        window.__examAPI.setup(); await new Promise(r=>setTimeout(r,250));
        const sb=document.querySelector('[data-exsubj="'+subj+'"]'); if(sb)sb.click();
        await new Promise(r=>setTimeout(r,200));
        document.querySelector('[data-expaper="zhongkaoHistory"]').click();
        await new Promise(r=>setTimeout(r,200));
        document.querySelector('[data-exyear="'+year+'"]').click();
        await new Promise(r=>setTimeout(r,200));
        document.getElementById('examStart').click();
        await new Promise(r=>setTimeout(r,350));
        sets[year]=window.__examAPI.state().questions;
      }
      const inter=(a,b)=>a.filter(x=>b.includes(x)).length;
      out[subj]={pool25:sets[2025].length,ov2524:inter(sets[2025],sets[2024]),ov2423:inter(sets[2024],sets[2023])};
    }
    return out;
  })()`);
  console.log('历年中考卷相邻年份重题数/25:', JSON.stringify(overlap));
  check('历年卷相邻年份重题≤3/25', Object.values(overlap).every(v => v.ov2524 <= 3 && v.ov2423 <= 3), JSON.stringify(overlap));
  await shot('私教扩题_试卷页.png');

  check('无横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));
  check('无JS异常', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log('自测 ' + res.filter(Boolean).length + '/' + res.length);
} finally { chrome.kill(); }
