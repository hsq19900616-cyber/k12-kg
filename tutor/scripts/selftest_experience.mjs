// 正式版真点自测：无头 Chromium（CDP）真实点击全流程。
//   node scripts/selftest_experience.mjs [正式版html路径]
// 覆盖：游客登录→讲题页→学习中心四学段抽科（小学语文/初中化学/高中地理/奥数）
// 进知识点做题、答错探针刨根问底、深挖节点、错题本/计划/家长报告/好友/
// 徽章/拍照/语音/板书回归；截图 docs/study-all-subjects.png 与
// docs/study-olympiad.png。Chromium 路径可用 CHROME_BIN 覆盖。
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HTML = process.argv[2] || path.join(ROOT, '..', 'your_files', 'U盘AI私教_正式版.html');
const PORT = 9333;

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(cache)) {
    for (const d of fs.readdirSync(cache).sort().reverse()) {
      for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell',
        'chrome-linux/chrome', 'chrome-linux64/chrome']) {
        const p = path.join(cache, d, rel);
        if (fs.existsSync(p)) return p;
      }
    }
  }
  return 'chromium';
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-selftest-'));
const chrome = spawn(findChrome(), [
  '--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=1280,900', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, msgId = 0;
const pending = new Map();
const pageErrors = [];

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
            pageErrors.push(m.params.exceptionDetails?.exception?.description
              || m.params.exceptionDetails?.text || 'exception');
          }
          if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
            pageErrors.push('console: ' + m.params.args.map((a) => a.value || a.description).join(' '));
          }
        };
        return;
      }
    } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error('Chromium CDP 连接失败');
}
function cdp(method, params = {}) {
  const id = ++msgId;
  return new Promise((res) => {
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function ev(expr) {
  const r = await cdp('Runtime.evaluate', {
    expression: expr, returnByValue: true, awaitPromise: true,
  });
  if (r.result?.exceptionDetails) {
    throw new Error('页面执行失败: ' + expr.slice(0, 120) + ' :: ' +
      (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text));
  }
  return r.result?.result?.value;
}
async function waitFor(expr, label, timeout = 8000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    if (await ev(`!!(${expr})`)) return;
    await sleep(150);
  }
  throw new Error('等待超时: ' + label);
}
const click = (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});
  if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true})()`);
const clickText = (sel, text) => ev(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})]
  .find(x=>x.textContent.trim()===${JSON.stringify(text)}||x.textContent.includes(${JSON.stringify(text)}));
  if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true})()`);
const text = (sel) => ev(`(document.querySelector(${JSON.stringify(sel)})||{}).textContent||''`);

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok: !!ok, detail });
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ' — ' + detail : ''));
  if (!ok) process.exitCode = 1;
}
async function shot(file) {
  await sleep(350);
  const r = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(file, Buffer.from(r.result.data, 'base64'));
  console.log('截图 ' + file + ' ' + fs.statSync(file).size + ' 字节');
}

// 做当前题：mode='wrong' 故意答错并走完探针；mode='right' 答对。返回题型。
async function answerCurrent(mode) {
  const info = await ev(`(()=>{const q=practiceState.list[practiceState.pos];
    return {type:q.type,answerIndex:q.answerIndex,options:q.options.length}})()`);
  if (info.type === 'choice') {
    const i = mode === 'right' ? info.answerIndex
      : (info.answerIndex + 1) % info.options;
    await click(`#practice .opts button[data-i="${i}"]`);
  } else {
    await ev(`document.getElementById('fillAnswer').value='自测作答'`);
    await click('#showAnswerBtn');
    await waitFor(`document.querySelector('#answerSlot .answerbox')`, '参考答案显示');
    await click(mode === 'right' ? '#selfRightBtn' : '#selfWrongBtn');
  }
  if (mode === 'wrong') {
    await waitFor(`document.querySelector('#rootcause.open .opts button')`, '探针出现');
    let probes = 0;
    for (let guard = 0; guard < 4; guard++) {
      const hasProbe = await ev(`!!document.querySelector('#rootcause .probeprog')`);
      if (!hasProbe) break;
      probes++;
      await click('#rootcause .opts button[data-i="0"]');
      await waitFor(`document.getElementById('probeNextBtn')`, '探针反馈');
      await click('#probeNextBtn');
      await sleep(120);
    }
    const conclusion = await text('#rootcause');
    check('探针刨根问底（≥2道+根源结论）',
      probes >= 2 && conclusion.includes('根源'), `探针${probes}道`);
    await click('#probeDoneBtn');
    await waitFor(`document.getElementById('nextInSetBtn')`, '回练习解析');
  } else {
    await waitFor(`document.getElementById('nextInSetBtn')`, '答对反馈');
  }
  return info.type;
}

async function scenario(stage, subject, { fullSet = false, deep = false } = {}) {
  await clickText('#stageChips button', stage);
  await sleep(100);
  await clickText('#subjChips button', subject);
  await sleep(100);
  await clickText('#gradeChips button', '全部年级');
  await sleep(100);
  const info = await ev(`__studyAPI.subjectInfo(${JSON.stringify(stage)},${JSON.stringify(subject)})`);
  const kpCount = await ev(`document.querySelectorAll('#units [data-kp]').length`);
  check(`${stage}·${subject} 目录`, kpCount === info.kps,
    `${kpCount} 知识点 / ${info.questions} 题 / ${info.probes} 探针`);
  // 点第二个知识点看讲解
  await ev(`document.querySelectorAll('#units [data-kp]')[1].click()`);
  await sleep(100);
  const detail = await text('#kpDetail');
  check(`${stage}·${subject} 知识点讲解`, detail.length > 40 && detail.includes('开始练习'),
    detail.slice(0, 40).replace(/\s+/g, ' '));
  if (deep) {
    let opened = false;
    for (let i = 0; i < kpCount && !opened; i++) {
      await ev(`document.querySelectorAll('#units [data-kp]')[${i}].click()`);
      await sleep(60);
      if (await ev(`!!document.querySelector('#kpDetail [data-deep]')`)) {
        await click('#kpDetail [data-deep]');
        await sleep(150);
        const dd = await text('#deepBox');
        opened = dd.includes('深挖') && dd.includes('定义');
        check(`${stage}·${subject} 深挖节点可点开`, opened, dd.slice(0, 40).replace(/\s+/g, ' '));
        if (await ev(`!!document.querySelector('#deepBox .ddlink')`)) {
          await click('#deepBox .ddlink');
          await sleep(150);
          check('深挖正文链接跳转+返回', await ev(`!!document.getElementById('deepBackBtn')`));
          await click('#deepBackBtn');
          await sleep(100);
        }
        await click('#deepCloseBtn');
      }
    }
    if (!opened) check(`${stage}·${subject} 深挖节点可点开`, false, '未找到深挖按钮');
    await ev(`document.querySelectorAll('#units [data-kp]')[1].click()`);
    await sleep(100);
  }
  await click('#startPracticeBtn');
  await waitFor(`practiceState && practiceState.list.length===100`, '100题练习开始');
  const t1 = await answerCurrent('wrong');
  check(`${stage}·${subject} 首题答错触发探针`, true, '题型 ' + t1);
  if (fullSet) {
    for (let i = 0; i < 99; i++) {
      await click('#nextInSetBtn');
      await sleep(100);
      await answerCurrent('right');
    }
    await click('#nextInSetBtn');
    await sleep(150);
    const done = await text('#practice');
    check(`${stage}·${subject} 做完100题结算`, done.includes('练习完成') && done.includes('99 / 100'), done.slice(0, 60));
  }
}

try {
  await connect();
  await cdp('Page.enable'); await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride',
    { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.navigate', { url: 'file://' + HTML });
  await waitFor(`window.__studyAPI && document.getElementById('guestBtn')`, '页面加载');
  const totals = await ev(`__studyAPI.totals`);
  check('题库总量嵌入', totals.subjects === 23 && totals.kps === 628 &&
    totals.questions === 3140 && totals.probes === 1256, JSON.stringify(totals));
  check('学段学科数', await ev(`__studyAPI.subjectsOf('小学').length===3 &&
    __studyAPI.subjectsOf('初中').length===9 && __studyAPI.subjectsOf('高中').length===9 &&
    __studyAPI.subjectsOf('奥数').length===1 && __studyAPI.subjectsOf('编程').length===1`));

  // 登录（游客）→ 直接讲题页，无首页、无入学诊断
  await click('#guestBtn'); await sleep(400);
  check('游客直接进讲题页无首页', await ev(
    `document.getElementById('lecturePage').classList.contains('active')&&!document.getElementById('homePage')&&!document.querySelector('[data-nav="home"]')&&!document.getElementById('toDiagBtn')&&!document.querySelector('.diagopt')&&!document.body.innerText.includes('入学诊断')`));
  check('底部导航6项讲题打头', await ev(
    `[...document.querySelectorAll('.bottomnav [data-nav]')].map(b=>b.dataset.nav).join(',')==='lecture,path,lab,typical,textbook,mine'`));
  await ev(`showPage('path')`); await sleep(400);
  check('学习路径小学到高中整条链', await ev(
    `document.getElementById('pathPage').classList.contains('active')&&__pathAPI.stages().join(',')==='小学,初中,高中'&&__pathAPI.line().length>100&&document.querySelectorAll('#pathBody .chainbridge').length===2&&document.querySelectorAll('#pathBody .linenode').length===__pathAPI.line().length&&!document.querySelector('#pathBody details.linegroup')&&!document.querySelector('.diagopt')`));
  check('线性路径每环可点无锁', await ev(
    `document.querySelectorAll('#pathBody [data-learn]').length>0&&!document.getElementById('pathBody').textContent.includes('🔒')`));
  // 点击知识点同页展开，不跳学习中心；再点收起
  await ev(`document.querySelector('#pathBody .linebtn').click()`); await sleep(300);
  check('路径点击同页展开不跳转', await ev(
    `document.getElementById('pathPage').classList.contains('active')&&
     document.querySelectorAll('#pathBody .lineexpand').length===1&&
     document.querySelector('#pathBody .lineexpand').textContent.includes('概念理解')&&
     !document.querySelector('#pathBody .lineexpand').textContent.includes('十六个子环')&&
     !document.getElementById('pathBody').textContent.includes('自评')&&
     document.querySelector('#pathBody .linebtn').getAttribute('aria-expanded')==='true'`));
  check('展开面板全宽文字不挤窄列', await ev(
    `(()=>{const p=document.querySelector('#pathBody .lineexpand');
      const row=p.querySelector('.expandrow p');
      return p.getBoundingClientRect().width>300&&
        row.getBoundingClientRect().width>p.getBoundingClientRect().width*0.8})()`));
  await ev(`document.querySelector('#pathBody .linebtn').click()`); await sleep(200);
  check('路径再点收起', await ev(
    `document.getElementById('pathPage').classList.contains('active')&&
     !document.querySelector('#pathBody .lineexpand')`));
  await ev(`showPage('home')`); await sleep(250);
  check('旧home路由落讲题页', await ev(
    `document.getElementById('lecturePage').classList.contains('active')`));
  await ev(`showPage('mine')`); await sleep(250);
  check('我的页学段含奥数与编程/初中9科', await ev(
    `[...document.getElementById('profileStage').options].some(o=>o.text==='奥数') &&
     [...document.getElementById('profileStage').options].some(o=>o.text==='编程') &&
     document.getElementById('profileSubject').options.length===9`));
  check('今日计划渲染', await ev(`document.querySelectorAll('#planTasks .task').length>=4`));
  await click('#checkinBtn'); await sleep(150);
  check('每日打卡', (await text('#checkinBtn')).includes('已打卡'));

  // 学习中心
  await ev(`showPage('study')`);
  await sleep(200);
  check('学习中心统计条', (await text('#studyStats')).includes('628'));
  check('难度自适应条', await ev(`!!document.getElementById('diffBar')`));
  // 细粒度子环扩链（自研）：全科 10186 节点、详情十六环、点「我会了」
  const fine = await ev(`__studyAPI.fineChain()`);
  check('细链子环总量', fine.kpCount === 628 && fine.nodes === 10186 &&
    fine.order === 10186 && fine.edges === 13536 && fine.cross === 68 &&
    fine.abilityNodes === 138 && fine.ability === 253,
    JSON.stringify(fine));
  const subs = await ev(`__studyAPI.subringsOf('junior-math:27')`);
  check('因式分解十六子环', subs.length === 16 &&
    subs.map((x) => x.type).join(',') ===
      'concept,formula,method,reading,example,drill,variant,challenge,distractor,pitfall,probe,errorcause,deep,apply,mock,review' &&
    subs[3].detail.includes('审题拆解') && subs[4].detail.includes('例题示范') &&
    subs[5].detail.includes('基础题型') && subs[6].detail.includes('变式训练') &&
    subs[8].detail.includes('干扰项辨析') && subs[9].detail.includes('分解不彻底') &&
    subs[10].detail.includes('自检探针') && subs[11].detail.includes('错因归类') &&
    subs[12].detail.includes('为什么成立') && subs[13].detail.includes('综合应用') &&
    subs[14].detail.includes('限时仿真') && subs[14].detail.includes('非真题') &&
    subs[15].detail.includes('复测探针'),
    subs.map((x) => x.label).join('→'));
  check('跨环先修边', await ev(
    `__studyAPI.subringsOf('junior-math:40')[0].prereqs.sort().join(',') ===
     'junior-math:27#deep,junior-math:27#errorcause,junior-math:27#method,junior-math:27#pitfall,junior-math:27#review'`));
  check('跨学科边', await ev(
    `__studyAPI.subringsOf('senior-physics:2')[0].prereqs.includes('senior-math:20#deep') &&
     __studyAPI.subringsOf('junior-physics:20')[0].prereqs.includes('junior-math:50#deep')`));
  check('能力素养节点', await ev(
    `__studyAPI.abilityOf('junior-math').length === 6 &&
     __studyAPI.abilityOf('junior-math')[0].label === '审题与信息提取' &&
     __studyAPI.abilityOf('junior-math')[0].prereqs.join(',') === 'junior-math:0#review'`));
  await ev(`__studyAPI.select('初中', '数学', '全部年级')`);
  await sleep(150);
  await ev(`document.querySelectorAll('#units [data-kp]')[27].click()`);
  await sleep(150);
  const detailFine = await text('#kpDetail');
  check('详情细化十六环渲染无长文', !detailFine.includes('十六个子环') && !detailFine.includes('自评') &&
    detailFine.includes('概念理解') && detailFine.includes('审题拆解') &&
    detailFine.includes('干扰项辨析') && detailFine.includes('错因归类') &&
    detailFine.includes('限时仿真') && detailFine.includes('复测巩固') &&
    (await ev(`document.querySelectorAll('#kpDetail [data-subring]').length`)) === 16 &&
    (await text('#chainMap')).includes('能力素养环'));
  check('链地图子环计数', (await text('#chainMap')).includes('子环'));
  await click('#kpDetail [data-subring="junior-math:27#concept"]');
  await sleep(150);
  check('子环我会了记进度（不算掌握）', await ev(
    `__studyAPI.fineStatusOf('junior-math:27#concept') !== 'mastered' &&
     document.querySelector('#kpDetail [data-subring="junior-math:27#concept"]')
       .textContent.includes('已会')`));
  await ev(`(()=>{const b=[...document.querySelectorAll('button')]
    .find(x=>x.textContent.trim()==='跳过引导'); if(b)b.click(); return !!b})()`);
  await sleep(250);
  await ev(`document.querySelector('.subrings').scrollIntoView({block:'center'})`);
  await sleep(200);
  await shot(path.join(ROOT, 'docs', 'knowledge-chain-fine.png'));

  await ev(`window.scrollTo(0,0)`);
  await waitFor(`!document.getElementById('toast').classList.contains('show')`, 'toast 消失', 5000).catch(()=>{});
  await shot(path.join(ROOT, 'docs', 'study-all-subjects.png'));

  await scenario('小学', '语文', { fullSet: true });
  await scenario('初中', '化学', { deep: true });
  await scenario('高中', '地理');
  await scenario('奥数', '奥数', { deep: true });
  await ev(`document.querySelector('.study').scrollIntoView()`);
  await shot(path.join(ROOT, 'docs', 'study-olympiad.png'));

  // 无入学诊断入口
  check('无入学诊断入口', await ev(`!document.getElementById('diagBtn')&&!document.body.innerText.includes('入学诊断')`));
  check('界面无说明话', await ev(`!document.body.innerText.includes('按句朗读')&&!document.body.innerText.includes('句间停顿')&&!document.body.innerText.includes('答对答错有鼓励')&&!document.body.innerText.includes('老师带学')`));
  check('空黑板不显示', await ev(`(()=>{const b=document.querySelector('.stage .board');return !document.getElementById('board').childElementCount&&getComputedStyle(b).display==='none'})()`));
  check('无假演示小窗/假开关', await ev(`!document.getElementById('allow')&&!document.getElementById('annoSw')&&!document.getElementById('cloudSyncBtn')&&!document.getElementById('scanDemoBtn')&&!document.body.textContent.includes('演示小窗')&&!document.body.textContent.includes('允许 AI 操作电脑')&&!document.body.textContent.includes('模拟题演示')&&!document.body.textContent.includes('正式版没有识别')&&!document.body.textContent.includes('今日概览为正式版模拟数据')&&!document.body.textContent.includes('正式版含模拟错题')`));
  check('讲题页只留拍照语音无大块', await ev(`!!document.querySelector('#lecturePage .lecturephoto')&&!!document.querySelector('#lecturePage .lecturevoice')&&!document.querySelector('#lecturePage .panel')&&!document.querySelector('#lecturePage .typentry')&&!document.querySelector('#lecturePage .paper h1')&&!document.getElementById('say')&&!document.body.textContent.includes('AI 私教说')&&!document.body.textContent.includes('把不会的题发给我')`));

  // 错题本（答错已自动收录）
  await ev(`showPage('mistakes')`); await sleep(200);
  const mistakes = await text('#mistakeList');
  check('错题本自动收录', mistakes.includes('根源'), mistakes.slice(0, 50).replace(/\s+/g, ' '));
  // 家长报告 / 徽章 / 好友 / 我的
  await ev(`showPage('parent')`); await sleep(200);
  check('家长报告', (await text('#parentCard')).includes('家长周报'));
  await ev(`showPage('badges')`); await sleep(200);
  check('激励徽章墙', (await text('#badgeWall')).length > 20);
  await ev(`showPage('friends')`); await sleep(200);
  check('好友页', (await text('#friendsPage')).includes('好友码'));
  await ev(`showPage('mine')`); await sleep(200);
  check('我的页', (await text('#minePage')).includes('学习档案') ||
    (await text('#minePage')).length > 50);
  // 拍照页 + 语音说题 → 讲题板书 + 插话提问
  await ev(`showPage('photo')`); await sleep(150);
  check('拍照页', await ev(`!!document.getElementById('takePhotoBtn')`));
  await ev(`showPage('voice')`); await sleep(150);
  await ev(`document.getElementById('voiceText').value='一元二次方程怎么解'`);
  await click('#confirmVoiceBtn');
  await waitFor(`document.getElementById('lecturePage').classList.contains('active')`, '语音进讲题');
  check('语音说题进讲题板书', await ev(`!!document.getElementById('board')`));
  await click('#askBtn'); await sleep(200);
  check('中途插话提问', await ev(`document.getElementById('askBox').classList.contains('open')`));
  // 退出 → 注册（邀请码）→ 进讲题页
  await ev(`showPage('mine')`); await sleep(150);
  await click('#logoutBtn');
  await waitFor(`document.getElementById('loginPage').classList.contains('active')`, '退出到登录');
  await ev(`document.querySelector('[data-authtab="reg"]')?.click()`);
  await sleep(100);
  await ev(`document.getElementById('regName').value='自测同学';
    document.getElementById('regInvite').value='AI2026';
    document.getElementById('regPassword').value='test1234';
    document.getElementById('regPassword2').value='test1234';`);
  await click('#regBtn');
  await waitFor(`document.getElementById('lecturePage').classList.contains('active')`, '注册进讲题页');
  check('注册（邀请码）进讲题页', true);

  check('页面无 JS 错误', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
  const passed = results.filter((r) => r.ok).length;
  console.log(`\n自测 ${passed}/${results.length} 通过`);
} finally {
  try { ws && ws.close(); } catch { /* noop */ }
  chrome.kill();
  fs.rmSync(profile, { recursive: true, force: true });
}
