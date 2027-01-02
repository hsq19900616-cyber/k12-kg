// 160 实验台真点验证：无头 Chromium（CDP）打开体验版，游客登录后
// 真点底部「实验台」，数清 160 个/各科数量与编号，科目筛选，
// 每科打开 1 个实验真拖滑杆（鼠标事件）、勾步骤、填数据表、
// 做配套练习交卷，验证返回列表原位置，并回归其它底部导航页。
//   node scripts/lab160/verify_lab160.mjs [体验版html路径]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const HTML = process.argv[2] || path.join(ROOT, "..", "your_files", "AI私教_体验版.html");
const PORT = 9334;

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const cache = path.join(os.homedir(), ".cache", "ms-playwright");
  if (fs.existsSync(cache)) {
    for (const d of fs.readdirSync(cache).sort().reverse()) {
      for (const rel of [
        "chrome-headless-shell-linux64/chrome-headless-shell",
        "chrome-linux/chrome",
        "chrome-linux64/chrome",
      ]) {
        const p = path.join(cache, d, rel);
        if (fs.existsSync(p)) return p;
      }
    }
  }
  return "chromium";
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "lab160-verify-"));
const chrome = spawn(
  findChrome(),
  [
    "--headless", "--disable-gpu", "--no-sandbox",
    `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    "--window-size=1280,900", "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, msgId = 0;
const pending = new Map();
const pageErrors = [];

async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        ws.onmessage = (ev) => {
          const m = JSON.parse(ev.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
          if (m.method === "Runtime.exceptionThrown") {
            pageErrors.push(m.params.exceptionDetails?.exception?.description
              || m.params.exceptionDetails?.text || "exception");
          }
          if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") {
            pageErrors.push("console: " + m.params.args.map((a) => a.value || a.description).join(" "));
          }
        };
        return;
      }
    } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error("Chromium CDP 连接失败");
}
function cdp(method, params = {}) {
  const id = ++msgId;
  return new Promise((res) => {
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function ev(expr) {
  const r = await cdp("Runtime.evaluate", {
    expression: expr, returnByValue: true, awaitPromise: true,
  });
  if (r.result?.exceptionDetails) {
    throw new Error("页面执行失败: " + expr.slice(0, 120) + " :: " +
      (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text));
  }
  return r.result?.result?.value;
}
async function waitFor(expr, label, timeout = 10000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    if (await ev(`!!(${expr})`)) return;
    await sleep(150);
  }
  throw new Error("等待超时: " + label);
}
const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: !!ok, detail });
  console.log((ok ? "PASS" : "FAIL") + " " + name + (detail ? " — " + detail : ""));
  if (!ok) process.exitCode = 1;
}
async function shot(file) {
  await sleep(350);
  const r = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(r.result.data, "base64"));
  console.log("截图 " + file + " " + fs.statSync(file).size + " 字节");
}
// 列表卡片：#labRoot 内文本含「<科目>001」式编号的 button（仅列表视图）
const cardsExpr = `[...document.querySelectorAll('#labRoot button')]
  .map(b=>({b, m:b.textContent.match(/(物理|化学|数学|生物|地理)(\\d{3})/)}))
  .filter(x=>x.m && x.b.offsetParent!==null)`;

try {
  await connect();
  await cdp("Page.enable");
  await cdp("Runtime.enable");
  const vw = Number(process.env.LAB160_WIDTH || 1280);
  await cdp("Emulation.setDeviceMetricsOverride",
    { width: vw, height: vw < 600 ? 844 : 900, deviceScaleFactor: 1, mobile: vw < 600 });
  await cdp("Page.navigate", { url: "file://" + HTML });
  await waitFor(`window.__labAPI && document.getElementById('guestBtn')`, "页面加载");
  check("__labAPI 总量", await ev(
    `__labAPI.count===160 && JSON.stringify(__labAPI.subjects.map(s=>s.count))==='[50,40,30,20,20]'`),
    await ev(`JSON.stringify(__labAPI)`));

  await ev(`document.getElementById('guestBtn').click()`);
  await sleep(600);
  // 真点底部导航「实验台」
  await ev(`document.querySelector('[data-nav="lab"]').click()`);
  await waitFor(`document.getElementById('labPage').classList.contains('active')
    && document.querySelector('#labRoot h2')`, "实验台页打开");
  await sleep(400);

  const counts = await ev(`(()=>{const c=${cardsExpr};
    const by={}; c.forEach(x=>{by[x.m[1]]=(by[x.m[1]]||0)+1});
    return {total:c.length, by,
      first:c[0]?.m[0], last:c[c.length-1]?.m[0],
      codes:c.map(x=>x.m[0])};})()`);
  check("列表 160 个实验", counts.total === 160, `共 ${counts.total}`);
  check("各科数量 50/40/30/20/20",
    counts.by["物理"] === 50 && counts.by["化学"] === 40 && counts.by["数学"] === 30
    && counts.by["生物"] === 20 && counts.by["地理"] === 20,
    JSON.stringify(counts.by));
  check("编号齐全（物理001…地理020）",
    ["物理001", "物理050", "化学001", "化学040", "数学001", "数学030",
     "生物001", "生物020", "地理001", "地理020"].every((c) => counts.codes.includes(c))
    && new Set(counts.codes).size === 160,
    `首 ${counts.first} 尾 ${counts.last} 唯一 ${new Set(counts.codes).size}`);
  const pad = await ev(`(()=>{const c=${cardsExpr}[0].b;const s=getComputedStyle(c);
    return {l:parseFloat(s.paddingLeft),t:parseFloat(s.paddingTop),
      bw:s.borderTopWidth,bs:s.borderTopStyle}})()`);
  // px-5/py-4 为 1.25rem/1rem，满屏自适应会放大根字号，故按比例验而非写死 px
  check("卡片 Tailwind 内边距/边框生效（px-5 py-4 border）",
    pad.l >= 20 && Math.abs(pad.l / pad.t - 1.25) < 0.02 &&
    pad.bw === "1px" && pad.bs === "solid",
    `${pad.l}px/${pad.t}px/${pad.bw}/${pad.bs}`);
  await shot("/tmp/lab160/lab-list.png");

  // 科目筛选
  await ev(`[...document.querySelectorAll('.lab160-chips button')]
    .find(b=>b.textContent.startsWith('化学')).click()`);
  await sleep(300);
  const chemVisible = await ev(`(${cardsExpr}).length`);
  check("筛选化学只剩 40 个", chemVisible === 40, `可见 ${chemVisible}`);
  await ev(`[...document.querySelectorAll('.lab160-chips button')]
    .find(b=>b.textContent.startsWith('全部')).click()`);
  await sleep(300);
  check("筛选全部恢复 160 个", (await ev(`(${cardsExpr}).length`)) === 160);

  // 每科打开 1 个实验：拖滑杆 + 引导/数据表/练习
  for (const subj of ["物理", "化学", "数学", "生物", "地理"]) {
    let opened = null;
    for (let idx = 0; idx < 6 && !opened; idx++) {
      const title = await ev(`(()=>{const c=${cardsExpr}
        .filter(x=>x.m[1]===${JSON.stringify(subj)});
        const card=c[${idx}]; if(!card) return null;
        card.b.scrollIntoView({block:'center'}); card.b.click();
        return card.b.textContent.slice(0,60);})()`);
      if (!title) break;
      await sleep(500);
      const hasSlider = await ev(
        `!!document.querySelector('#labRoot input[type="range"]')`);
      if (hasSlider) { opened = title; break; }
      await ev(`[...document.querySelectorAll('#labRoot button')]
        .find(b=>b.textContent.includes('返回实验台列表'))?.click()`);
      await sleep(400);
    }
    check(`${subj} 打开带滑杆的实验`, !!opened, opened || "前 6 个均无滑杆");
    if (!opened) continue;

    const sections = await ev(`document.getElementById('labRoot').textContent`);
    check(`${subj} 详情含引导/数据表/误差或易错/练习`,
      sections.includes("步骤引导") && sections.includes("数据记录表")
      && (sections.includes("误差分析") || sections.includes("易错点分析"))
      && sections.includes("配套练习"));

    // 加强层：原理动画/语音/题型联动入口 + 数据画图区
    const enh = await ev(`(()=>{const t=document.getElementById('labRoot').textContent;
      const btns=[...document.querySelectorAll('#labRoot button')].map(b=>b.textContent.trim());
      return {anim:t.includes('原理动画演示'), chart:t.includes('数据自动画图'),
        voice:btns.some(b=>b.includes('语音讲解')), exam:btns.some(b=>b.includes('中高考题型联动')),
        pause:btns.some(b=>b.includes('暂停动画')||b.includes('播放动画')),
        svg:!!document.querySelector('#labRoot svg[data-lab-anim]'),
        scene:document.querySelector('#labRoot svg[data-lab-anim]')?.dataset.scene};})()`);
    check(`${subj} 加强层动画/画图/语音/联动齐全`,
      enh.anim && enh.chart && enh.voice && enh.exam && enh.pause && enh.svg, JSON.stringify(enh));
    if (subj === "物理") {
      await ev(`[...document.querySelectorAll('#labRoot button')]
        .find(b=>b.textContent.includes('语音讲解')).click()`);
      await sleep(400);
      check("物理 语音讲解入口可点有提示", await ev(
        `document.getElementById('labRoot').textContent.includes('朗读')`));
      await ev(`[...document.querySelectorAll('#labRoot button')]
        .find(b=>b.textContent.trim()==='停止')?.click()`);
      await ev(`document.querySelector('#labRoot svg[data-lab-anim]')
        .scrollIntoView({block:'center',behavior:'instant'})`);
      await sleep(300);
      await shot("/tmp/lab160/lab-enhance.png");
    }

    // 真拖滑杆：鼠标按下轨道左端拖到右端
    await ev(`document.querySelector('#labRoot input[type="range"]')
      .scrollIntoView({block:'center',behavior:'instant'})`);
    await sleep(300);
    const box = await ev(`(()=>{const s=document.querySelector('#labRoot input[type="range"]');
      const r=s.getBoundingClientRect();
      return {x:r.x,y:r.y,w:r.width,h:r.height,value:s.value,min:s.min,max:s.max,
        label:s.getAttribute('aria-label')};})()`);
    const y = box.y + box.h / 2;
    await cdp("Input.dispatchMouseEvent",
      { type: "mousePressed", x: box.x + 4, y, button: "left", clickCount: 1 });
    await cdp("Input.dispatchMouseEvent",
      { type: "mouseMoved", x: box.x + box.w - 4, y, button: "left" });
    await cdp("Input.dispatchMouseEvent",
      { type: "mouseReleased", x: box.x + box.w - 4, y, button: "left", clickCount: 1 });
    await sleep(300);
    const after = await ev(
      `document.querySelector('#labRoot input[type="range"]').value`);
    check(`${subj} 拖滑杆数值变化`, String(after) !== String(box.value),
      `${box.label}: ${box.value} -> ${after}（范围 ${box.min}~${box.max}）`);
    if (subj === "物理") await shot("/tmp/lab160/lab-detail-physics.png");

    // 快捷记录：点「记录这组数据」应把滑杆值+读数填进数据表第一空行，再点填第二行
    const recBtn = await ev(`(()=>{const b=[...document.querySelectorAll('#labRoot button')]
      .find(x=>x.textContent.includes('记录这组数据'));
      if(!b) return null; b.scrollIntoView({block:'center',behavior:'instant'});
      const r=b.getBoundingClientRect();
      return {text:b.textContent.trim(), w:r.width, h:r.height};})()`);
    check(`${subj} 详情有明显快捷记录按钮`, !!recBtn && recBtn.h >= 44,
      recBtn ? `${recBtn.text} ${Math.round(recBtn.w)}x${Math.round(recBtn.h)}` : "无按钮");
    await sleep(250);
    await ev(`[...document.querySelectorAll('#labRoot button')]
      .find(x=>x.textContent.includes('记录这组数据')).click()`);
    await sleep(400);
    const rec1 = await ev(`(()=>{const rows=[...document.querySelectorAll('#labRoot table tbody tr')]
      .map(tr=>[...tr.querySelectorAll('textarea')].map(i=>i.value));
      const msg=[...document.querySelectorAll('#labRoot [role="status"]')].map(x=>x.textContent).find(t=>t.includes('已记录'))||'';
      return {rows, msg};})()`);
    check(`${subj} 快捷记录填入数据表第1行`,
      rec1.rows[0]?.some((v) => v.trim()) && rec1.msg.includes("已记录到数据表第 1 行"),
      JSON.stringify(rec1.rows[0]) + " | " + rec1.msg);
    await ev(`[...document.querySelectorAll('#labRoot button')]
      .find(x=>x.textContent.includes('记录这组数据')).click()`);
    await sleep(400);
    const rec2 = await ev(`(()=>{const rows=[...document.querySelectorAll('#labRoot table tbody tr')]
      .map(tr=>[...tr.querySelectorAll('textarea')].map(i=>i.value));
      const msg=[...document.querySelectorAll('#labRoot [role="status"]')].map(x=>x.textContent).find(t=>t.includes('已记录'))||'';
      return {rows, msg};})()`);
    check(`${subj} 再点记录填入第2行（不覆盖第1行）`,
      rec2.rows[1]?.some((v) => v.trim())
      && JSON.stringify(rec2.rows[0]) === JSON.stringify(rec1.rows[0])
      && rec2.msg.includes("已记录到数据表第 2 行"),
      JSON.stringify(rec2.rows[1]) + " | " + rec2.msg);
    const cellBox = await ev(`(()=>{const tas=[...document.querySelectorAll('#labRoot table textarea')];
      const filled=tas.filter(x=>x.value.trim());
      const r=filled[0]?.getBoundingClientRect();
      const table=document.querySelector('#labRoot table');
      const wrap=table?.parentElement;
      const tr=table?.getBoundingClientRect();
      return {n:tas.length, w:r?Math.round(r.width):0, h:r?Math.round(r.height):0,
        tableW:tr?Math.round(tr.width):0, wrapW:wrap?wrap.clientWidth:0,
        viewport:window.innerWidth,
        noHScroll: wrap? wrap.scrollWidth<=wrap.clientWidth+1 : false,
        tableFits: tr? tr.left>=-1 && tr.right<=window.innerWidth+1 : false,
        longVisible: filled.every(x=>x.scrollHeight<=x.clientHeight+2)};})()`);
    check(`${subj} 数据表一屏全显不横滚、格高够可换行`,
      cellBox.noHScroll && cellBox.tableFits && cellBox.h>=52 && cellBox.longVisible,
      JSON.stringify(cellBox));
    if (subj === "物理") {
      await ev(`document.querySelector('#labRoot table').scrollIntoView({block:'center',behavior:'instant'})`);
      await sleep(300);
      await shot("/tmp/lab160/lab-quick-record.png");
    }

    // 勾第一步 + 填数据表第一格
    await ev(`document.querySelector('#labRoot input[type="checkbox"]').click()`);
    await ev(`(()=>{const i=document.querySelector('#labRoot table textarea');
      const set=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set;
      set.call(i,'验证123'); i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
    await sleep(200);
    check(`${subj} 步骤可勾+数据表可填`, await ev(
      `document.querySelector('#labRoot input[type="checkbox"]').checked
       && document.querySelector('#labRoot table textarea').value==='验证123'`));

    // 配套练习：每题选 A 后交卷
    for (let q = 1; q <= 3; q++) {
      await ev(`document.querySelector('#labRoot button[aria-label^="第 ${q} 题选项 A"]')?.click()`);
      await sleep(120);
    }
    await ev(`[...document.querySelectorAll('#labRoot button')]
      .find(b=>b.textContent.trim()==='交卷判分')?.click()`);
    await sleep(300);
    const score = await ev(`document.getElementById('labRoot').textContent
      .match(/得分 \\d+\\/3/)?.[0] || ''`);
    check(`${subj} 练习可答并判分`, !!score, score);
    await sleep(800); // LabDeep 防抖 600ms 后保存
    check(`${subj} 进度已存 localStorage`, await ev(
      `Object.keys(localStorage).some(k=>k.startsWith('lab-progress:'))`));

    await ev(`[...document.querySelectorAll('#labRoot button')]
      .find(b=>b.textContent.includes('返回实验台列表'))?.click()`);
    await sleep(500);
    check(`${subj} 返回列表`, (await ev(`(${cardsExpr}).length`)) === 160);
  }

  // 返回列表原位置：滚到深处一张卡，打开再返回，scrollY 应回到原处
  const beforeY = await ev(`(()=>{const c=${cardsExpr}
    .find(x=>x.m[0]==='地理010'); const top=c.b.getBoundingClientRect().top+window.scrollY;
    window.scrollTo({top:top-120,behavior:'instant'}); return window.scrollY;})()`);
  await sleep(200);
  await ev(`(${cardsExpr}).find(x=>x.m[0]==='地理010').b.click()`);
  await sleep(500);
  const detailY = await ev(`window.scrollY`);
  await ev(`[...document.querySelectorAll('#labRoot button')]
    .find(b=>b.textContent.includes('返回实验台列表'))?.click()`);
  await sleep(600);
  const afterY = await ev(`window.scrollY`);
  check("打开实验回顶部、返回列表原位置",
    detailY < 50 && Math.abs(afterY - beforeY) <= 4,
    `打开前 ${beforeY} 详情 ${detailY} 返回后 ${afterY}`);

  // 题型联动：打开物理001点联动，应跳典型题型并带搜索词；数据错误提示在详情出现
  await ev(`(${cardsExpr}).find(x=>x.m[0]==='物理001').b.click()`);
  await sleep(600);
  // 填两行相同数据触发重复提示 + 画图
  await ev(`(()=>{const tas=[...document.querySelectorAll('#labRoot table tbody tr')];
    const set=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set;
    const fill=(tr,vals)=>[...tr.querySelectorAll('textarea')].forEach((ta,i)=>{
      set.call(ta,vals[i]??''); ta.dispatchEvent(new Event('input',{bubbles:true}));});
    fill(tas[0],['1','8','0.5','2.0']); fill(tas[1],['1','8','0.5','2.0']);
    fill(tas[2],['2','8','0.5','2.8']);})()`);
  await sleep(500);
  const chartErr = await ev(`(()=>{const t=document.getElementById('labRoot').textContent;
    return {chart:!!document.querySelector('#labRoot svg[aria-label^="数据图"]'),
      dup:t.includes('重复记录'), trend:t.includes('个数据点')};})()`);
  check("数据自动画图+重复错误提示", chartErr.chart && chartErr.dup && chartErr.trend,
    JSON.stringify(chartErr));
  await ev(`[...document.querySelectorAll('#labRoot button')]
    .find(b=>b.textContent.includes('中高考题型联动')).click()`);
  await sleep(900);
  const examJump = await ev(`({active:document.getElementById('typicalPage')?.classList.contains('active'),
    kw:document.getElementById('typSearch')?.value||''})`);
  check("题型联动跳典型题型带搜索词", examJump.active && examJump.kw.length>0, JSON.stringify(examJump));
  await ev(`document.querySelector('[data-nav="lab"]').click()`);
  await sleep(500);

  // 其它底部导航页回归
  for (const [nav, pageId] of [["lecture", "lecturePage"],
                               ["path", "pathPage"], ["mine", "minePage"]]) {
    await ev(`document.querySelector('[data-nav="${nav}"]').click()`);
    await sleep(400);
    check(`底部导航 ${nav} 页可达`, await ev(
      `document.getElementById('${pageId}').classList.contains('active')
       && !document.getElementById('labPage').classList.contains('active')`));
  }
  await ev(`document.querySelector('[data-nav="lab"]').click()`);
  await sleep(500);
  check("再回实验台仍 160 个", (await ev(`(${cardsExpr}).length`)) === 160);

  check("页面无 JS 错误", pageErrors.length === 0, pageErrors.slice(0, 3).join(" | "));
} catch (e) {
  check("验证脚本跑完", false, String(e && e.message || e));
  if (pageErrors.length) console.log("页面错误:", pageErrors.slice(0, 5));
} finally {
  const passed = results.filter((r) => r.ok).length;
  console.log(`\n${passed}/${results.length} 通过`);
  try { ws && ws.close(); } catch { /* ignore */ }
  chrome.kill();
}
