// 模型选择+扫码填API真点自测：本地起 relay(mock上游) + 无头Chrome
// node scripts/selftest_model.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRelayServer } from '../server/relay.mjs';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const okRes = (content) => ({ ok: true, status: 200,
  json: async () => ({ choices: [{ message: { content } }] }),
  text: async () => '', headers: { get: () => null } });
const srv = createRelayServer({
  providerKeys: { deepseek: 'server-key' },
  fetchImpl: async () => okRes('{"say":"好。","boardCommands":[],"nodeRefs":[],"done":true}'),
  inviteCodes: ['TEST:5:30'], requireAuth: true,
  userKeySecret: 'selftest-master-secret-32-chars-minimum',
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${srv.address().port}`;
const reg = await (await fetch(`${BASE}/auth/register`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'modelstu', inviteCode: 'TEST', password: 'secret1' }),
})).json();

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const c = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(c)) for (const d of fs.readdirSync(c).sort().reverse())
    for (const r of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome']) {
      const p = path.join(c, d, r); if (fs.existsSync(p)) return p;
    }
  return 'chromium';
}
const PORT = 9351;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'model-'));
const chrome = spawn(findChrome(), ['--headless', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--window-size=430,900', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map(), errs = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const pg = l.find((t) => t.type === 'page');
      if (pg) {
        ws = new WebSocket(pg.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        ws.onmessage = (e) => {
          const m = JSON.parse(e.data);
          if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
          if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails?.exception?.description || 'ex');
        };
        return;
      }
    } catch {}
    await sleep(200);
  }
  throw new Error('CDP失败');
}
const cdp = (m, p = {}) => new Promise((r) => { const id = ++msgId; pending.set(id, r); ws.send(JSON.stringify({ id, method: m, params: p })); });
async function ev(x) {
  const r = await cdp('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || x);
  return r.result?.result?.value;
}
const res = [];
const check = (n, ok, d = '') => { res.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (d ? ' — ' + d : '')); if (!ok) process.exitCode = 1; };
try {
  await connect(); await cdp('Page.enable'); await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 430, height: 900, deviceScaleFactor: 2, mobile: true });
  await cdp('Page.navigate', { url: `${BASE}/app` }); await sleep(2500);
  await ev(`localStorage.setItem('usbTutorServerBase',${JSON.stringify(BASE)});
            localStorage.setItem('usbTutorServerToken',${JSON.stringify(reg.token)});
            window.__modelSettings.load()`);
  await sleep(800);
  check('模型列表17家', await ev(`window.__modelSettings.state().providers.length===17`));
  check('下拉可选自动+每家', await ev(`document.getElementById('modelPref').options.length===18`));
  // 选指定 Groq
  await ev(`(()=>{const s=document.getElementById('modelPref');s.value='groq';s.dispatchEvent(new Event('change'))})()`);
  await sleep(600);
  check('指定一家已保存', await ev(`window.__modelSettings.state().pref.providerId==='groq'`));
  // 本机填 API（假密钥），保存后输入框清空、页面不回显
  await ev(`document.querySelector('[data-modelfill="groq"]').click()`);
  await sleep(300);
  await ev(`document.getElementById('modelKeyInput').value='sk-fake-selftest-key-9999';
            document.getElementById('modelKeySave').click()`);
  await sleep(700);
  check('填API后显示已填', await ev(`window.__modelSettings.state().providers.find(p=>p.id==='groq').ownKeyConfigured===true`));
  check('密钥不回显', await ev(`!document.body.innerHTML.includes('sk-fake-selftest-key-9999')&&document.getElementById('modelKeyInput').value===''`));
  // 扫码填 API 二维码生成
  await ev(`document.getElementById('modelScanBtn').click()`);
  await sleep(800);
  check('扫码二维码生成', await ev(`!!document.querySelector('#modelQr img')`));
  await ev(`window.showPage('mine');document.getElementById('modelBox').scrollIntoView({block:'start'})`);
  await sleep(500);
  const shot = await cdp('Page.captureScreenshot', { format: 'png' });
  const out = path.join(ROOT, '..', 'your_files', 'AI私教_模型选择扫码填API截图.png');
  fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log('截图 ' + out);
  check('无JS异常', errs.length === 0, errs.slice(0, 3).join(' | '));
  console.log(res.filter(Boolean).length + '/' + res.length);
} catch (e) { console.error(e); process.exitCode = 1; }
finally { try { ws && ws.close(); } catch {} chrome.kill(); srv.close(); srv.closeAllConnections?.(); }
