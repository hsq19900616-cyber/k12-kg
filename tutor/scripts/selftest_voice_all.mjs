// 所有讲解/分析语音自测：教材/典型/实验/解析/薄弱等按钮真点。
// node scripts/selftest_voice_all.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'U盘AI私教_体验版.html');
const DESK = path.join(ROOT, 'src', 'index.html');
const USB = path.join(ROOT, 'usb_layout', 'U盘AI私教.html');
const PORT = 9347; let pass = 0, fail = 0;
const check = (n, ok, x = '') => { console.log(`${ok ? '✓' : '✗'} ${n}${x ? ' ' + x : ''}`); ok ? pass++ : fail++; };
function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) for (const d of fs.readdirSync(cache).sort().reverse())
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
      const p = path.join(cache, d, rel); if (fs.existsSync(p)) return p;
    }
  return 'chromium';
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-voice-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map(), errs = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find(t => t.type === 'page');
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        ws.onmessage = ev => {
          const m = JSON.parse(ev.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
          if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails?.exception?.description || 'err');
        };
        return;
      }
    } catch {}
    await sleep(200);
  }
  throw new Error('CDP失败');
}
const cdp = (method, params = {}) => new Promise(res => { const id = ++msgId; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
async function ev(e) {
  const r = await cdp('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 300));
  return r.result?.result?.value;
}
const fileUrl = p => 'file://' + p.split(path.sep).map(encodeURIComponent).join('/');
async function goto(p) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await cdp('Page.navigate', { url: fileUrl(p) }); await sleep(1500);
  await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`); await sleep(700);
  // 捕获语音调用（主接口存在性另查；云端/本地真声 headless 听不到）
  await ev(`window.__spoken=[];window.__stopped=0;
    window.__origSpeak=window.__speakText;
    window.__speakText=t=>{window.__spoken.push(t);return true};
    window.__stopSpeak=()=>{window.__stopped++};`);
}
await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
await goto(EXP);
check('主语音接口已暴露', await ev(`typeof window.__origSpeak==='function'&&typeof window.__voiceExplain==='function'`));

/* 教材 */
await ev(`document.querySelector('[data-nav="textbook"]').click()`); await sleep(600);
await ev(`document.querySelector('.tbcard').click()`); await sleep(500);
const tb = await ev(`({bars:document.querySelectorAll('.tbdetail .tbvoicebar').length,
  stops:document.querySelectorAll('.tbdetail [data-voice-stop]').length})`);
check('教材核心/要点/例题/易错语音条', tb.bars >= 4 && tb.stops >= 4, JSON.stringify(tb));
await ev(`document.querySelector('.tbdetail [data-voice-text]').click()`); await sleep(200);
check('教材语音真点出文本', await ev(`window.__spoken.length>=1&&window.__spoken.at(-1).length>30`), await ev(`window.__spoken.at(-1)?.slice(0,40)`));
check('教材语音只读短句无长文', await ev(`window.__spoken.at(-1).length<=300&&!/你先猜|打个比方|停一停|先想一想/.test(window.__spoken.at(-1))`), await ev(`window.__spoken.at(-1)?.slice(0,60)`));
await ev(`document.querySelectorAll('[data-q="0"]')[0].click()`); await sleep(300);
check('教材练习解析语音', await ev(`!!document.querySelector('#tbWhy0 [data-voice-text]')`));
await ev(`document.querySelector('#tbWhy0 [data-voice-text]').click()`); await sleep(150);
check('教材解析朗读短句', await ev(`/^答[对错]/.test(window.__spoken.at(-1))&&window.__spoken.at(-1).length<=200`));

/* 典型题型 */
await ev(`document.querySelector('[data-nav="typical"]').click()`); await sleep(600);
await ev(`document.querySelector('.typcard').click()`); await sleep(500);
const typ = await ev(`({bars:document.querySelectorAll('.typdetail .typvoicebar').length})`);
check('典型讲解+3题板书语音条', typ.bars >= 4, JSON.stringify(typ));
await ev(`document.querySelector('.typdetail [data-voice-text]').click()`); await sleep(150);
check('典型讲解朗读', await ev(`window.__spoken.at(-1).length>20`));
check('典型语音老师带学话术', await ev(`/你先猜/.test(window.__spoken.at(-1))&&/口诀/.test(window.__spoken.at(-1))`), await ev(`window.__spoken.at(-1)?.slice(0,60)`));
await ev(`document.querySelectorAll('[data-q="0"]')[0].click()`); await sleep(300);
check('典型解析语音', await ev(`!!document.querySelector('#typWhy0 [data-voice-text]')`));
const before = await ev(`window.__spoken.length`);
await ev(`document.querySelector('[data-board="0"]').click()`); await sleep(300);
check('逐笔板书同步朗读', await ev(`window.__spoken.length>${before}&&/板书讲解/.test(window.__spoken.at(-1))`));
check('板书语音老师串联非念板书', await ev(`/你先猜/.test(window.__spoken.at(-1))&&/因为/.test(window.__spoken.at(-1))&&/口诀/.test(window.__spoken.at(-1))`), await ev(`window.__spoken.at(-1)?.slice(0,60)`));

/* 实验台 */
await ev(`document.querySelector('[data-nav="lab"]').click()`); await sleep(1200);
await ev(`(()=>{const c=[...document.querySelectorAll('#labPage button')].find(b=>/物理001|单摆/.test(b.textContent));c&&c.click()})()`);
await sleep(1200);
const lab = await ev(`({heads:[...document.querySelectorAll('#labPage h3')].map(h=>h.textContent.trim()),
  bars:document.querySelectorAll('#labPage .voicebar-all').length,
  orig:[...document.querySelectorAll('#labPage button')].some(b=>/语音讲解/.test(b.textContent))})`);
check('实验步骤/误差/练习语音条', lab.bars >= 3 && lab.orig, JSON.stringify(lab));
await ev(`(()=>{const h=[...document.querySelectorAll('#labPage h3')].find(x=>/误差分析|易错点分析/.test(x.textContent));
  const sec=h.closest('section');sec.querySelector('.voicebar-all button').click()})()`); await sleep(200);
check('误差分析朗读', await ev(`/误差分析|易错点分析/.test(window.__spoken.at(-1))`), await ev(`window.__spoken.at(-1)?.slice(0,40)`));

/* 动态分析区：解析/薄弱/报告/错题/深挖 */
await ev(`document.getElementById('feedback').innerHTML='<div class="why">题目解析：先找等量关系，再列方程求解。</div>';
  document.getElementById('report').style.display='block';
  document.getElementById('rank').innerHTML='<b>薄弱环节排行：</b>因式分解掌握度低，先补前置概念。';
  document.getElementById('deepBox').innerHTML='<h4>公式深挖</h4><p>定义与为什么成立的详细讲解文字。</p>';
  window.__voiceAllAPI.decorate();`);
await sleep(500);
const dyn = await ev(`({feedback:!!document.querySelector('.voicebar-all[data-for="#feedback"]'),
  report:!!document.querySelector('.voicebar-all[data-for="#report"]'),
  deep:!!document.querySelector('.voicebar-all[data-for="#deepBox"]')})`);
check('解析/薄弱/深挖自动语音条', dyn.feedback && dyn.report && dyn.deep, JSON.stringify(dyn));
await ev(`document.querySelector('.voicebar-all[data-for="#report"] button').click()`); await sleep(150);
check('薄弱分析朗读', await ev(`/薄弱/.test(window.__spoken.at(-1))`));
check('动态区语音老师串联', await ev(`/你先猜|先问自己/.test(window.__spoken.at(-1))&&/口诀/.test(window.__spoken.at(-1))`), await ev(`window.__spoken.at(-1)?.slice(0,60)`));
await ev(`document.querySelector('.voicebar-all[data-for="#report"] .voice-stop-all').click()`); await sleep(100);
check('停止按钮', await ev(`window.__stopped>=1`));
/* 只读讲解：界面说明/联动注释/合规注/版本标记不进语音 */
const meta = await ev(`(()=>{const s=window.__voiceAllAPI.stripMeta;
  const a=s('题型联动按中高考20年题型分类跳到典型题型练习（自编题，不是真题原文）。先看摆长，周期只跟摆长有关。版本：20261229 整卷拍题版（单例语音·老师讲解·不叠声）。点「记录这组数据」自动填一行。');
  const b=window.__stripSpeechMeta('正在朗读讲解（云端听澜或本地语音，听不到看下方步骤）。因为重力提供回复力，所以周期公式这样来。');
  const kp=document.getElementById('kpDetail');
  kp.innerHTML='<div class="crumb">初中·数学</div><h3>有理数</h3><p>正负数表示相反意义的量。</p><div class="formulabox"><b>公式 / 要点</b>0既不是正数也不是负数</div><div class="chainpos">知识链：第 2 层 · 掌握度 60</div><div class="kplinks"><span class="lab">公式/概念深挖：</span><button>相反数</button></div>';
  const kpt=window.__voiceAllAPI.textOf(kp);
  const labHeads=[...document.querySelectorAll('#labPage h3')].filter(h=>/原理动画演示|数据记录表/.test(h.textContent))
    .map(h=>!!h.closest('section')?.querySelector(':scope > .voicebar-all'));
  return {a,b,kpt,labHeads}})()`);
check('联动注释/版本/按钮说明不读', !/联动|自编|真题|版本|记录这组/.test(meta.a) && /摆长/.test(meta.a), meta.a);
check('主语音入口过滤状态小字', !/正在朗读|云端听澜/.test(meta.b) && /回复力/.test(meta.b), meta.b);
check('知识点只读讲解不读链层数', /有理数/.test(meta.kpt) && !/知识链|掌握度|深挖/.test(meta.kpt), meta.kpt);
check('原理动画/数据表无语音条', meta.labHeads.every(x => !x), JSON.stringify(meta.labHeads));
const shot = await cdp('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(path.join(ROOT, '..', 'your_files', 'voice_all.png'), Buffer.from(shot.result.data, 'base64'));

/* 三处同步 */
check('U盘副本与体验版一致', fs.readFileSync(EXP).equals(fs.readFileSync(USB)));
await goto(DESK);
check('桌面版语音接口', await ev(`typeof window.__origSpeak==='function'&&typeof window.__voiceExplain==='function'`));
check('无JS异常', errs.length === 0, errs.join(';').slice(0, 200));
console.log(`\n${pass}/${pass + fail} 通过`);
chrome.kill(); process.exit(fail ? 1 : 0);
