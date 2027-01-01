// 语音稳定 + 投影白屏兜底：上游重试/缓存/失败不扣额度/前端标记
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRelayServer, callSpeechify, clearTtsCache } from '../server/relay.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const okRes = (txt) => ({ ok: true, json: async () => ({
  audio_data: Buffer.from(txt).toString('base64'), billable_characters_count: 4 }) });

test('callSpeechify：上游 503 抖动自动重试一次成功', async () => {
  clearTtsCache();
  let calls = 0;
  const fetchImpl = async () => (++calls === 1
    ? { ok: false, status: 503, json: async () => ({}) }
    : okRes('retry-mp3'));
  const r = await callSpeechify('重试这一句。', { apiKey: 'test', fetchImpl });
  assert.equal(calls, 2);
  assert.equal(r.audio.toString(), 'retry-mp3');
  assert.equal(r.cached, false);
});

test('callSpeechify：相同句子走缓存，不重复合成不计字', async () => {
  clearTtsCache();
  let calls = 0;
  const fetchImpl = async () => { calls++; return okRes('cache-mp3'); };
  const a = await callSpeechify('记住这个方法。', { apiKey: 'test', fetchImpl });
  const b = await callSpeechify('记住这个方法。', { apiKey: 'test', fetchImpl });
  assert.equal(calls, 1);
  assert.equal(a.cached, false);
  assert.equal(b.cached, true);
  assert.equal(b.billableCharacters, 0);
});

test('/tts：游客合成失败不扣每日额度，成功后才扣', async () => {
  clearTtsCache();
  let calls = 0;
  const speechifyFetchImpl = async () => {
    calls++;
    if (calls <= 2) return { ok: false, status: 500, json: async () => ({}) };
    return okRes('guest-ok');
  };
  const srv = createRelayServer({ apiKey: 'test', requireAuth: true,
    fetchImpl: async () => { throw new Error('不应调模型'); },
    speechifyApiKey: 'test', speechifyFetchImpl, ttsGuestDayChars: 4 });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const post = (text) => fetch(`http://127.0.0.1:${port}/tts`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }) });
  const fail = await post('你好老师'); // 上游连败两次（含重试）→ 502
  assert.equal(fail.status, 502);
  const ok = await post('你好老师'); // 失败没扣额度，这次还能合成
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('x-tts-cache'), 'miss');
  await ok.arrayBuffer();
  const over = await post('再来一句'); // 成功已扣满 4 字
  assert.equal(over.status, 402);
  srv.close();
});

test('前端：语音超时重试缓存 + 首屏兜底 + 健康检查不卡死', () => {
  const html = fs.readFileSync(path.join(ROOT, 'server', 'app.html'), 'utf8');
  for (const marker of ['ttsBlobCache', '云端语音超时', 'watchdog',
    'bootFallback', '连接较慢，点这里重试', 'cloudAborts',
    "fetchJSON('/health?deep=1',{method:'GET',noRetry:true},6000)",
    '拍作业题', '口算练习']) {
    assert.ok(html.includes(marker), `缺标记 ${marker}`);
  }
  const formal = fs.readFileSync(
    path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'), 'utf8');
  assert.ok(html.includes('/app-typical-data.js'), '服务器页典型数据应拆分'); assert.ok(formal.includes('全科开讲') && html.includes('全科开讲'), '正式版与服务器页封面应同步');
});
