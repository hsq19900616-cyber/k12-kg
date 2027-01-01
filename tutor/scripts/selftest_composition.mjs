// 作文思路自测：入口卡/学段类型过滤/空题目拦截/提纲/好句插入/草稿保存刷新删除
// node scripts/selftest_composition.mjs [--shots]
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-comp-'));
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
await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride',
  { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp('Page.navigate', { url: 'file://' + EXP.split(path.sep).map(encodeURIComponent).join('/') });
await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
check('打开直接讲题页', await ev(`document.getElementById('lecturePage').classList.contains('active')`));
check('底部仍6项', await ev(`document.querySelectorAll('.bottomnav [data-nav]').length===6`));
check('讲题页有作文卡且在英语卡下方', await ev(
  `!!document.getElementById('compCard')&&document.getElementById('engCard')?.nextSibling===document.getElementById('compCard')&&document.getElementById('compCard').textContent.includes('作文思路')`),
  await ev(`document.getElementById('compCard')?.textContent.trim().slice(0,70)`));
check('讲题页无试卷入口', await ev(`![...document.querySelectorAll('#lecturePage button')].some(b=>/试卷/.test(b.textContent))`));
check('手机首屏不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));
await ev(`document.getElementById('compCard').scrollIntoView({block:'center'})`); await sleep(400);
await shot('私教优化_作文入口卡.png');

/* 进作文页：默认小学，议论文不显示；切高中才出现 */
await ev(`document.getElementById('compCard').click()`); await sleep(400);
check('作文页打开', await ev(`document.getElementById('compPage').classList.contains('active')`));
check('默认小学且无议论文类型', await ev(
  `document.querySelector('[data-compstage="小学"]').classList.contains('on')&&!document.querySelector('[data-comptype="议论文"]')`),
  await ev(`document.querySelector('[data-compstage].on')?.textContent+' path='+localStorage.getItem('usbTutorPathV1')`));
await ev(`document.querySelector('[data-compstage="高中"]').click()`); await sleep(300);
check('高中显示议论文', await ev(`!!document.querySelector('[data-comptype="议论文"]')`));
await ev(`document.querySelector('[data-compstage="小学"]').click()`); await sleep(300);
check('切回小学议论文消失', await ev(`!document.querySelector('[data-comptype="议论文"]')`));
check('作文页手机不横滑', await ev(`document.documentElement.scrollWidth<=window.innerWidth+1`));

/* 空题目被拦；点选题目生成提纲 */
await ev(`document.getElementById('compGen').click()`); await sleep(300);
check('空题目被拦并提示先填题目', await ev(
  `document.getElementById('compMsg').textContent.includes('先填题目')&&document.getElementById('compOutline').innerHTML===''`),
  await ev(`document.getElementById('compMsg').textContent`));
await ev(`document.querySelector('[data-comptopic="难忘的一件事"]').click()`); await sleep(200);
check('点选题目填入输入框', await ev(`document.getElementById('compTitle').value==='难忘的一件事'`));
await ev(`document.getElementById('compGen').click()`); await sleep(700);
check('提纲含题目且分段带引导问题', await ev(
  `document.getElementById('compOutline').textContent.includes('难忘的一件事')&&document.querySelectorAll('#compOutline .compsec').length>=4&&document.getElementById('compOutline').textContent.includes('想一想')`),
  await ev(`document.querySelectorAll('#compOutline .compsec').length+'段'`));
check('提纲明示写自己的事', await ev(
  `document.getElementById('compOutline').textContent.includes('自己的事')`));
await shot('私教优化_作文思路.png');

/* 朗读只读提纲本身，有停止 */
await ev(`window.__spoken='';window.__stopped=0;window.__speakText=t=>{window.__spoken=t};window.__stopSpeak=()=>{window.__stopped++}`);
await ev(`document.getElementById('compRead').click()`); await sleep(200);
check('朗读提纲含题目不读按钮', await ev(
  `window.__spoken.includes('难忘的一件事')&&!window.__spoken.includes('朗读提纲')&&window.__stopped>=1`));
await ev(`document.getElementById('compStop').click()`); await sleep(200);
check('停止朗读按钮可用', await ev(`window.__stopped>=2`));

/* 好句插入草稿 + 自己写字数变化 */
const before = await ev(`__composition.count(document.getElementById('compDraft').value)`);
await ev(`document.querySelector('#compSents .compsent').click()`); await sleep(300);
check('点好句插入草稿', await ev(
  `document.getElementById('compDraft').value.length>5&&document.getElementById('compCount').textContent.includes('已写')`),
  await ev(`document.getElementById('compCount').textContent`));
const afterSent = await ev(`__composition.count(document.getElementById('compDraft').value)`);
check('插入后字数增加', afterSent > before, `${before}→${afterSent}`);
await ev(`{const ta=document.getElementById('compDraft');ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}`);
await cdp('Input.insertText', { text: '这是我自己的事，我记得很清楚。' });
await sleep(300);
const afterType = await ev(`__composition.count(document.getElementById('compDraft').value)`);
check('自己写后字数继续增加且对照参考字数', afterType > afterSent
  && await ev(`document.getElementById('compCount').textContent.includes('参考约 300 字')`),
  await ev(`document.getElementById('compCount').textContent`));

/* 保存一篇，再新写一篇保存，列表两篇 */
await ev(`document.getElementById('compSave').click()`); await sleep(300);
check('保存草稿进列表', await ev(
  `__composition.drafts().length===1&&document.getElementById('compDraftList').textContent.includes('难忘的一件事')`));
check('入口卡显示已存草稿数', await ev(
  `document.getElementById('compCard').textContent.includes('已存草稿 1 篇')`),
  await ev(`document.getElementById('compCard').textContent.trim().slice(0,70)`));
await ev(`document.getElementById('compNew').click()`); await sleep(300);
await ev(`{const t=document.getElementById('compTitle');t.value='我的妈妈';t.dispatchEvent(new Event('input',{bubbles:true}));
  const d=document.getElementById('compDraft');d.value='妈妈每天都很早起床。';d.dispatchEvent(new Event('input',{bubbles:true}))}`);
await ev(`document.getElementById('compSave').click()`); await sleep(300);
check('支持多篇草稿', await ev(
  `__composition.drafts().length===2&&document.getElementById('compDraftList').textContent.includes('我的妈妈')`));

/* 打开存好的草稿继续写 */
await ev(`[...document.querySelectorAll('[data-compopen]')].find(b=>b.closest('.compdraftrow').textContent.includes('难忘的一件事')).click()`);
await sleep(400);
check('打开旧草稿恢复题目和正文', await ev(
  `document.getElementById('compTitle').value==='难忘的一件事'&&document.getElementById('compDraft').value.includes('我自己的事')`));

/* 刷新后草稿还在 */
await cdp('Page.reload'); await sleep(1800);
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(700);
check('刷新后入口卡显示2篇草稿', await ev(
  `document.getElementById('compCard').textContent.includes('已存草稿 2 篇')`),
  await ev(`document.getElementById('compCard').textContent.trim().slice(0,80)`));
await ev(`document.getElementById('compCard').click()`); await sleep(400);
check('刷新后作文页草稿列表和正文都在', await ev(
  `document.getElementById('compDraftList').textContent.includes('难忘的一件事')&&document.getElementById('compDraftList').textContent.includes('我的妈妈')&&document.getElementById('compDraft').value.includes('我自己的事')`));

/* 删除一篇（确认后） */
await ev(`window.confirm=()=>true`);
await ev(`[...document.querySelectorAll('[data-compdel]')].find(b=>b.closest('.compdraftrow').textContent.includes('我的妈妈')).click()`);
await sleep(300);
check('删除草稿后列表只剩一篇', await ev(
  `__composition.drafts().length===1&&!document.getElementById('compDraftList').textContent.includes('我的妈妈')`));

check('无JS异常', errs.length === 0, errs.join(';').slice(0, 300));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
