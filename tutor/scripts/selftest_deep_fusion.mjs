// 深度融合真点自测：本地 mock 生成接口（仅测试夹具，产品无预置内容）
//   node scripts/selftest_deep_fusion.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HTML = path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html');
const PORT = 9347;

const RESULTS = {
  classroom_outline: { title: '分数加法', goal: '会通分相加', scenes: [
    { id: 's1', type: 'hook', title: '引入', point: '分蛋糕' },
    { id: 's2', type: 'visual', title: '看图', point: '分数条' },
    { id: 's3', type: 'discuss', title: '讨论', point: '为什么通分' },
    { id: 's4', type: 'quiz', title: '练习', point: '做题' },
    { id: 's5', type: 'summary', title: '总结', point: '记住' }] },
  classroom_scenes: { scenes: [
    { id: 's1', type: 'hook', title: '引入', narration: '一块蛋糕分给两个人，每人一半。', board: ['1/2 + 1/3 = ?'], actions: [], viz: null, mate: null, quiz: null },
    { id: 's2', type: 'visual', title: '看图', narration: '看分数条，平均分6份。', board: ['1/2 = 3/6', '1/3 = 2/6', '3/6+2/6=5/6'], actions: [],
      viz: { type: 'fraction', title: '分数条', params: { num: 5, den: 6 },
        controls: [{ param: 'num', label: '分子', min: 0, max: 6, step: 1 }],
        steps: [{ caption: '取5份', set: { num: 5 } }] }, mate: null, quiz: null },
    { id: 's3', type: 'discuss', title: '讨论', narration: '为什么先通分？', board: ['分母不同不能直接加'], actions: [], viz: null,
      mate: { name: 'AI同学小明', question: '分子直接加不行吗？', answer: '每份大小不同，要先统一。' }, quiz: null },
    { id: 's4', type: 'quiz', title: '练习', narration: '做一题。', board: [], actions: [], viz: null, mate: null,
      quiz: { q: '1/2+1/3=?', options: ['2/5', '5/6', '1/6', '2/6'], answer: 1, why: '通分后3/6+2/6=5/6。' } },
    { id: 's5', type: 'summary', title: '总结', narration: '记住先通分。', board: ['先通分再相加'], actions: [], viz: null, mate: null, quiz: null },
  ], summary: '一句话记住：信号是分母不同，方法用先通分，易错在分子直接加。' },
  animation: { title: '勾股定理', scenes: [
    { narration: '直角三角形两条直角边。', objects: [
      { id: 'tri', shape: 'line', x: 20, y: 45, x2: 70, y2: 45, text: 'a', color: 'blue' },
      { id: 'sq', shape: 'rect', x: 45, y: 25, w: 24, h: 16, text: 'c²', color: 'orange' }],
      actions: [{ kind: 'draw', target: 'tri', dur: 600 }, { kind: 'draw', target: 'sq', dur: 600 },
        { kind: 'highlight', target: 'sq', dur: 600 }] },
    { narration: '所以 a²+b²=c²。', objects: [
      { id: 'f', shape: 'text', x: 50, y: 30, text: 'a²+b²=c²', color: 'red' }],
      actions: [{ kind: 'fade', target: 'f', dur: 600 }] },
  ] },
  story_text: { title: '小猫怕黑', pages: [
    { text: '小猫咪咪怕黑。', illustration: '小猫在床边' },
    { text: '月亮姐姐陪着它。', illustration: '月亮和星星' },
    { text: '咪咪不怕了，睡着了。', illustration: '小猫睡觉' }] },
  story_art: { pages: [0, 1, 2].map((i) => ({
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#1E2A4A"/><circle cx="${120 + i * 70}" cy="110" r="46" fill="#F6C453"/><circle cx="200" cy="215" r="38" fill="#F2EFE6"/></svg>`,
  })) },
  lingo_turn: { reply: 'Hello! What did you do today?', translation: '你好！你今天做了什么？',
    correction: { original: 'I goes to school', fixed: 'I go to school', why: 'I 后面用原形 go。' },
    vocab: [{ word: 'brave', meaning: '勇敢', example: 'Be brave.' }],
    exercise: { q: 'She ___ to school.', options: ['go', 'goes', 'going'], answer: 1, why: 'She 后用 goes。' },
    level: 'A2' },
  kb_answer: { answer: '先通分，找最小公倍数。', citations: ['d1#1'], followups: ['怎么找最小公倍数？'] },
  review_gen: { questions: [{ q: '1/3+1/6=?', options: ['1/2', '2/9', '1/9', '2/3'], answer: 0, why: '2/6+1/6=3/6=1/2。', point: '通分' }] },
};
let docs = [];
const mock = http.createServer((req, res) => {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' });
    res.end(JSON.stringify(obj));
  };
  if (req.method === 'OPTIONS') return send(204, {});
  let body = '';
  req.on('data', (c) => { body += c; });
  req.on('end', () => {
    let j = {}; try { j = JSON.parse(body || '{}'); } catch { /* ignore */ }
    if (req.url === '/generate') return send(200, { kind: j.kind, result: RESULTS[j.kind], quotaLeft: 9 });
    if (req.url === '/brain' && req.method === 'GET') {
      return send(200, { docs, events: [], cards: [], mastery: {} });
    }
    if (req.url === '/brain/doc') {
      const doc = { id: 'd1', title: j.title, chunks: 2, chars: (j.text || '').length };
      docs = [doc]; return send(200, { doc, docs });
    }
    if (req.url === '/brain/search') {
      return send(200, { chunks: [{ id: 'd1#1', docId: 'd1', docTitle: '数学笔记', text: '分数加法先通分，找最小公倍数。', score: 9 }] });
    }
    if (req.url === '/brain/sync') return send(200, { docs, events: j.events || [], cards: j.cards || [], mastery: j.mastery || {} });
    if (req.url === '/brain/doc/delete') { docs = []; return send(200, { ok: true, docs }); }
    return send(404, { error: 'not found' });
  });
});
await new Promise((r) => mock.listen(0, r));
const mockBase = `http://127.0.0.1:${mock.address().port}`;

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) {
    for (const d of fs.readdirSync(cache).sort().reverse()) {
      for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome']) {
        const p = path.join(cache, d, rel);
        if (fs.existsSync(p)) return p;
      }
    }
  }
  return 'chromium';
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'deep-fusion-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=430,900', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; let msgId = 0; const pending = new Map(); const pageErrors = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        ws.onmessage = (ev) => {
          const m = JSON.parse(ev.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
          if (m.method === 'Runtime.exceptionThrown') {
            pageErrors.push(m.params.exceptionDetails?.exception?.description || 'exception');
          }
        };
        return;
      }
    } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error('CDP 连接失败');
}
function cdp(method, params = {}) {
  const id = ++msgId;
  return new Promise((res) => { pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
}
async function ev(expr) {
  const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) {
    throw new Error('页面执行失败: ' + expr.slice(0, 100) + ' :: '
      + (r.result.exceptionDetails.exception?.description || ''));
  }
  return r.result?.result?.value;
}
async function waitFor(expr, label, timeout = 10000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) { if (await ev(`!!(${expr})`)) return; await sleep(150); }
  throw new Error('等待超时: ' + label);
}
const click = (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true})()`);
const results = [];
function check(n, ok, d = '') { results.push({ n, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + n + (d ? ' — ' + d : '')); if (!ok) process.exitCode = 1; }
async function shot(f) {
  await sleep(400);
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(f, Buffer.from(r.result.data, 'base64')); console.log('截图 ' + f);
}
try {
  await connect();
  await cdp('Page.enable'); await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 430, height: 900, deviceScaleFactor: 2, mobile: true });
  await cdp('Page.navigate', { url: 'file://' + HTML });
  await sleep(2500);
  await ev(`localStorage.setItem('usbTutorServerBase',${JSON.stringify(mockBase)});localStorage.setItem('usbTutorServerToken','test-token');localStorage.removeItem('usbTutorBrainV2');location.reload()`);
  await sleep(2500);
  await ev(`(()=>{const b=document.getElementById('guestBtn');if(b)b.click();return !!b})()`);
  await sleep(1000);
  console.log('debug brain/paper/row', await ev(`[!!window.__brain,!!document.querySelector('.paper'),!!document.getElementById('fusRow')].join('/')`), pageErrors.slice(0,3));
  check('深度融合入口四按钮', await ev(`document.querySelectorAll('#fusRow button').length===4`));
  check('无预置主题按钮', await ev(`!document.querySelector('[data-topic]')&&!document.querySelector('[data-scene]')&&!document.querySelector('[data-theme]')`));
  await shot(path.join(ROOT, '..', 'your_files', 'AI私教_正式版_深度融合讲题页截图.png'));

  // 课堂两阶段
  await click('[data-fusgo="classroom"]'); await sleep(400);
  await ev(`document.getElementById('clsTopic').value='分数加法'`);
  await click('#clsOutline');
  await waitFor(`document.getElementById('clsGen')`, '大纲生成');
  check('大纲可编辑5幕', await ev(`document.querySelectorAll('[data-point]').length===5`));
  await click('#clsGen');
  await waitFor(`document.getElementById('clsBoard')`, '课堂生成');
  await click('#clsNext'); await sleep(400);
  check('可视化分数条+滑杆', await ev(`!!document.querySelector('#clsViz svg')&&!!document.querySelector('#clsViz input[type=range]')`));
  await shot(path.join(ROOT, '..', 'your_files', 'AI私教_正式版_深度融合课堂截图.png'));
  await click('#clsNext'); await sleep(300);
  check('AI同学讨论', await ev(`document.getElementById('classroomPage').textContent.includes('AI模拟同学')`));
  await click('#clsNext'); await sleep(300);
  await ev(`document.querySelectorAll('#clsQuiz .fusopt')[0].click()`); await sleep(400);
  check('答错进卡+薄弱点', await ev(`window.__brain.D.cards.length>=1&&window.__brain.D.mastery['分数加法'].seen>=1`));
  await click('#clsNext'); await sleep(300); await click('#clsFinish'); await sleep(400);
  check('总结结尾', await ev(`document.getElementById('classroomPage').textContent.includes('一句话记住')`));

  // 动画
  await ev(`window.showPage('lecture')`); await sleep(300);
  await click('[data-fusgo="anim"]'); await sleep(400);
  await ev(`document.getElementById('animTopic').value='勾股定理'`);
  await click('#animGen');
  await waitFor(`document.getElementById('animPlay')`, '动画生成');
  await click('#animPlay'); await sleep(900);
  check('动画播放中', await ev(`document.getElementById('animPlay').textContent==='暂停'`));
  await ev(`const s=document.getElementById('animScrub');s.value=900;s.dispatchEvent(new Event('input'))`);
  await sleep(300);
  check('动画拖动到第二幕', await ev(`document.getElementById('animNarr').textContent.includes('第2幕')`));
  await shot(path.join(ROOT, '..', 'your_files', 'AI私教_正式版_深度融合动画截图.png'));

  // 绘本
  await ev(`window.showPage('lecture')`); await sleep(300);
  await click('[data-fusgo="story"]'); await sleep(400);
  await ev(`document.getElementById('storyTheme').value='小猫怕黑'`);
  await click('#storyGen');
  await waitFor(`document.getElementById('storyArt')`, '故事文字');
  check('绘本先审文字3页', await ev(`document.querySelectorAll('[data-pg]').length===3`));
  await click('#storyArt');
  await waitFor(`document.getElementById('bkNext')`, '绘本插画');
  check('绘本SVG翻页', await ev(`!!document.querySelector('.fuspage svg')`));
  await click('#bkNext'); await sleep(300);
  check('绘本第二页', await ev(`document.getElementById('storyPage').textContent.includes('2 / 3')`));
  await shot(path.join(ROOT, '..', 'your_files', 'AI私教_正式版_深度融合绘本截图.png'));

  // 陪练自由对话
  await ev(`window.showPage('lecture')`); await sleep(300);
  await click('[data-fusgo="lingo"]');
  await waitFor(`document.querySelectorAll('#lgChat .fusbub').length>=3`, '陪练开场');
  check('陪练纠错+生词进卡', await ev(`document.getElementById('lingoPage').textContent.includes('I go to school')&&window.__brain.D.cards.some(c=>c.front==='brave')`));
  await shot(path.join(ROOT, '..', 'your_files', 'AI私教_正式版_深度融合陪练截图.png'));

  // 知识库+记忆
  await ev(`window.showPage('memory')`); await sleep(600);
  check('记忆三层', await ev(`['最近学了','薄弱点','已掌握'].every(t=>document.getElementById('memoryPage').textContent.includes(t))`));
  await ev(`document.getElementById('kbTitle').value='数学笔记';document.getElementById('kbText').value='分数加法先通分，找最小公倍数，分母相同分子相加。'.repeat(2)`);
  await click('#kbAdd');
  await waitFor(`document.getElementById('kbDocs').textContent.includes('数学笔记')`, '资料导入');
  await ev(`document.getElementById('kbQ').value='分数加法怎么做'`);
  await click('#kbAsk');
  await waitFor(`document.getElementById('kbAns').textContent.includes('最小公倍数')`, '资料答疑');
  check('资料答疑带出处', await ev(`document.getElementById('kbAns').textContent.includes('出自《数学笔记》')`));
  check('作品库有课堂动画绘本', await ev(`window.__brain.D.library.length>=3`));
  await shot(path.join(ROOT, '..', 'your_files', 'AI私教_正式版_深度融合记忆截图.png'));
  check('无JS异常', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
  console.log(results.filter((r) => r.ok).length + '/' + results.length);
} catch (e) { console.error(e); process.exitCode = 1; } finally {
  try { ws && ws.close(); } catch { /* ignore */ }
  chrome.kill(); mock.close();
}
