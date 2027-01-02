// 全设备适配真点自测：无头 Chromium 模拟电脑/手机/平板/电视/投影仪。
//   node scripts/selftest_device.mjs
// 验：UA自动检测、入口参数、手动切换持久化、电视大字/宽版心、
// 遥控方向键移动焦点、返回键、U盘入口文件与模板副本一致。截图存 your_files。
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EXP = path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html');
const LAYOUT = path.join(ROOT, 'usb_layout');
const PORT = 9337;
let pass = 0, fail = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? '✓' : '✗'} ${name}${extra ? ' ' + extra : ''}`);
  ok ? pass++ : fail++;
};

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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tutor-device-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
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
          if (m.method === 'Runtime.exceptionThrown')
            pageErrors.push(m.params.exceptionDetails?.exception?.description || 'exception');
        };
        return;
      }
    } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error('CDP 连接失败');
}
const cdp = (method, params = {}) => new Promise((res) => {
  const id = ++msgId; pending.set(id, res);
  ws.send(JSON.stringify({ id, method, params }));
});
async function ev(expr) {
  const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400));
  return r.result?.result?.value;
}
async function goto(url, { ua, w, h, touch = false }) {
  await cdp('Emulation.setDeviceMetricsOverride',
    { width: w, height: h, deviceScaleFactor: 1, mobile: touch && w < 700 });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: touch });
  if (ua) await cdp('Network.setUserAgentOverride', { userAgent: ua });
  await cdp('Page.navigate', { url });
  await sleep(1400);
}
async function shot(name) {
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  const p = path.join(ROOT, '..', 'your_files', name);
  fs.writeFileSync(p, Buffer.from(r.result.data, 'base64'));
  return p;
}
const fileUrl = (p, q = '') => 'file://' + p.split(path.sep).map(encodeURIComponent).join('/') + q;

await connect();
await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Network.enable');

/* 1. 电视 UA 自动检测（三星 Tizen） */
await goto(fileUrl(EXP), {
  ua: 'Mozilla/5.0 (SMART-TV; Linux; Tizen 6.5) AppleWebkit/537.36 (KHTML, like Gecko) SamsungBrowser/4.0 TV Safari/537.36',
  w: 1920, h: 1080 });
await ev(`[...document.querySelectorAll('button')].find(b=>/游客体验/.test(b.textContent))?.click()`);
await sleep(900);
let s = await ev(`({mode:document.documentElement.dataset.device,src:document.documentElement.dataset.deviceSource,
  body:parseFloat(getComputedStyle(document.body).fontSize),
  wrap:Math.max(0,...[...document.querySelectorAll('.appwrap')].map(e=>e.getBoundingClientRect().width)),
  sw:document.getElementById('deviceSwitch')?.textContent,
  navBtn:document.querySelector('.bottomnav button').getBoundingClientRect().height})`);
check('电视UA自动检测=tv', s.mode === 'tv' && s.src === 'auto', JSON.stringify(s));
check('电视大字+宽版心+大导航', s.body >= 21 && s.wrap >= 1200 && s.navBtn >= 70);
check('右上角切换器显示电视模式', /电视模式/.test(s.sw || ''));
await shot('device_tv.png');

/* 2. 遥控方向键移动焦点 */
await ev(`document.querySelector('[data-nav="lecture"]').focus()`);
const before = await ev(`document.activeElement.dataset.nav||document.activeElement.textContent.trim().slice(0,10)`);
await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight' });
await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight' });
await sleep(200);
const after = await ev(`document.activeElement.dataset.nav||document.activeElement.textContent.trim().slice(0,10)`);
check('遥控右键焦点移动', before !== after, `${before} -> ${after}`);
await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowUp', code: 'ArrowUp' });
await sleep(200);
const up = await ev(`document.activeElement.id||document.activeElement.textContent.trim().slice(0,16)`);
check('遥控上键焦点上移', !!up && up !== after, String(up));

/* 3. 投影入口参数 + 高对比 */
await goto(fileUrl(EXP, '?device=projector'), { w: 1920, h: 1080 });
s = await ev(`({mode:document.documentElement.dataset.device,src:document.documentElement.dataset.deviceSource,
  body:parseFloat(getComputedStyle(document.body).fontSize),
  muted:getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()})`);
check('投影入口=projector大字高对比', s.mode === 'projector' && s.src === 'entry' && s.body >= 23, JSON.stringify(s));
await shot('device_projector.png');

/* 4. 手动切换到电视并持久化，刷新后仍电视（参数已被清掉） */
await ev(`document.getElementById('deviceSwitch').click()`);
await sleep(150);
await ev(`document.querySelector('#deviceMenu button[data-mode="tv"]').click()`);
await sleep(200);
s = await ev(`({mode:document.documentElement.dataset.device,saved:localStorage.getItem('usb-tutor-device-mode'),url:location.search})`);
check('手动切电视+保存+清参数', s.mode === 'tv' && s.saved === 'tv' && !s.url.includes('device='), JSON.stringify(s));
await goto(fileUrl(EXP), { w: 1280, h: 800 });
s = await ev(`({mode:document.documentElement.dataset.device,src:document.documentElement.dataset.deviceSource})`);
check('刷新后记住手动电视', s.mode === 'tv' && s.src === 'manual', JSON.stringify(s));
await ev(`window.__deviceAdapt.choose('auto')`);

/* 5. 手机 / 平板 / 电脑自动检测 */
await goto(fileUrl(EXP), {
  ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  w: 390, h: 844, touch: true });
check('手机UA=phone', await ev(`document.documentElement.dataset.device`) === 'phone');
await goto(fileUrl(EXP), {
  ua: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/604.1',
  w: 1024, h: 1366, touch: true });
check('平板UA=tablet', await ev(`document.documentElement.dataset.device`) === 'tablet');
await goto(fileUrl(EXP), {
  ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
  w: 1440, h: 900 });
s = await ev(`({mode:document.documentElement.dataset.device,wrap:Math.max(0,...[...document.querySelectorAll('.appwrap')].map(e=>e.getBoundingClientRect().width))})`);
check('电脑UA=desktop版心放宽', s.mode === 'desktop' && s.wrap >= 800, JSON.stringify(s));

/* 6. detect() 纯逻辑：投影UA / 安卓电视 / 大屏无悬停 */
const pure = await ev(`[
  __deviceAdapt.detect({ua:'Mozilla/5.0 (Linux; Android 11; XGIMI Horizon) Projector',width:1920,touch:false}).mode,
  __deviceAdapt.detect({ua:'Mozilla/5.0 (Linux; Android TV 12; BRAVIA)',width:1920,touch:false}).mode,
  __deviceAdapt.detect({ua:'Mozilla/5.0',width:1920,touch:false,hoverNone:true,pointerCoarse:true}).mode,
  __deviceAdapt.detect({ua:'Mozilla/5.0 (Windows NT 10.0)',width:1920,touch:false,hoverNone:false,pointerCoarse:false}).mode]`);
check('detect纯逻辑 投影/安卓TV/大屏无悬停/电脑大屏',
  JSON.stringify(pure) === '["projector","tv","tv","desktop"]', JSON.stringify(pure));

/* 7. U盘入口：开始使用页自动推荐 + 电视入口跳转 */
await goto(fileUrl(path.join(LAYOUT, '开始使用.html')), {
  ua: 'Mozilla/5.0 (SMART-TV; Linux; Tizen 6.5) SamsungBrowser/4.0 TV Safari/537.36', w: 1920, h: 1080 });
s = await ev(`({rec:document.querySelector('a.rec')?.dataset.mode,links:document.querySelectorAll('a').length})`);
check('开始使用页电视自动推荐', s.rec === 'tv' && s.links === 4, JSON.stringify(s));
await shot('device_chooser_tv.png');
await goto(fileUrl(path.join(LAYOUT, '点我启动-电视.html')), { w: 1920, h: 1080 });
await sleep(600);
check('点我启动-电视跳转到电视模式',
  await ev(`document.documentElement.dataset.device`) === 'tv');

/* 8. 文件一致性 */
const expSize = fs.statSync(EXP).size;
check('U盘模板副本与正式版一致', fs.statSync(path.join(LAYOUT, 'AI私教.html')).size === expSize);
for (const f of ['开始使用.html', '点我启动-电脑.html', '点我启动-手机平板.html', '点我启动-电视.html', '点我启动-投影仪.html'])
  check(`入口存在 ${f}`, fs.existsSync(path.join(LAYOUT, f)));
const desk = fs.readFileSync(path.join(ROOT, 'src', 'index.html'), 'utf8');
check('桌面版已同步设备模块', desk.includes('DEVICE-ADAPT:START') && desk.includes('desktop-bridge.js'));
check('无JS异常', pageErrors.length === 0, pageErrors.slice(0, 2).join(' | '));

console.log(`\n设备自测 ${pass}/${pass + fail} 通过`);
chrome.kill();
process.exit(fail ? 1 : 0);
