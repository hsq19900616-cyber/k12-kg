// 界面层：接 core 引擎（逐笔板书/公式深挖/模拟讲解/练习刨根问底/薄弱分析/语音同步）
import { buildBoardPlan, BoardPlayer } from './core/board.js';
import { getNode, getQuestion, getKnowledgePoint } from './core/knowledge.js';
import { DeepDiveStack } from './core/deepdive.js';
import { RootCauseSession } from './core/rootcause.js';
import { ProfileStore } from './core/profile.js';
import { MockTutorAdapter, RemoteAdapter, DEMO_RECORDED_IMAGE_TURN } from './core/model.js';
import { VoiceIO, SyncPlayer } from './core/voice.js';

const $ = (id) => document.getElementById(id);
const svg = $('board'), NS = 'http://www.w3.org/2000/svg';
const profile = new ProfileStore();
const tutor = new MockTutorAdapter();
let player = null, regionEls = new Map(), turnSeq = 0;
let activeRemote = null, remoteQuestion = ''; // 看屏真调用后的续讲上下文（题目文字）

// 语音：浏览器原生识别+朗读，无接口/无权限自动模拟降级（不报错、不耗额度）
// 开始说话即插话：onInterrupt 立即停笔停说（SyncPlayer.interrupt）
let sync;
const voice = new VoiceIO({
  onInterrupt: () => sync?.interrupt('listen'),
  onState: () => renderVoiceState(),
});
sync = new SyncPlayer({
  voice,
  createBoardPlayer,
  // 字幕随段推进：显示已讲到的部分，讲完即全文
  onSegment: (seg, i) => {
    $('say').textContent = sync.segments.slice(0, i + 1).map((s) => s.text).join('');
  },
  onState: ({ state }) => {
    if (state === 'paused') $('status').textContent = '● 已暂停（插话/深挖），恢复后继续';
    else if (state === 'playing') $('status').textContent = '● 讲解中…';
  },
});

const deep = new DeepDiveStack({
  onPause: () => sync.interrupt('deepdive'),
  onResume: () => { $('cardwrap').classList.remove('open'); sync.resume(); },
  onChange: renderCard,
});

// 按段造板书播放器（SyncPlayer 逐段调用；全局 player 供速度/写完按钮用）
function createBoardPlayer(commands) {
  const plan = buildBoardPlan(commands);
  regionEls = new Map();
  // 区域标记（写完才解锁显示）
  for (const r of plan.regions || []) {
    const g = document.createElementNS(NS, 'g');
    g.style.cssText = 'cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s';
    const cmd = commands.find((c) => c.regionId === r.regionId) || {};
    const x = (cmd.x ?? 24) - 6, y = (cmd.y ?? 10) - 8, w = 430, h = (cmd.size ?? 46) + 26;
    g.innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(214,58,47,0.001)"/>
      <line x1="${x + 4}" y1="${y + h - 2}" x2="${x + w - 4}" y2="${y + h - 2}" stroke="#d63a2f" stroke-width="2.5" stroke-dasharray="7 6" stroke-linecap="round"/>
      <circle cx="${x + w - 2}" cy="${y + 6}" r="11" fill="#d63a2f"/>
      <text x="${x + w - 2}" y="${y + 11}" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">?</text>`;
    g.addEventListener('click', () => { profile.recordDeepDive(r.regionId); updateArchive(); deep.open(r.regionId); });
    svg.appendChild(g); regionEls.set(r.regionId, g);
  }
  player = new BoardPlayer(plan, {
    speed: parseFloat($('speed').value),
    onStroke: (s, i, total) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', s.d); p.setAttribute('fill', 'none');
      p.setAttribute('stroke', s.color); p.setAttribute('stroke-width', s.width);
      p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(p);
      const L = p.getTotalLength();
      p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
      p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }],
        { duration: Math.max(40, s.durMs / parseFloat($('speed').value)), fill: 'forwards' });
    },
    onRegionUnlock: (regionId) => {
      const g = regionEls.get(regionId);
      if (g) { g.style.opacity = 1; g.style.pointerEvents = 'auto'; }
    },
  });
  return player;
}

async function playTurnResult(r, my) {
  if (my !== turnSeq) return r; // 已被新一轮取代，不回写界面
  $('say').textContent = r.say;
  // 说到哪写到哪：say 分段朗读，boardCommands 分段逐笔写（无板书也朗读）
  await sync.play(r.say, r.boardCommands || []);
  if (my === turnSeq && r.done) $('status').textContent = '● 讲解完成';
  return r;
}
async function tutorTurn(answer = '') {
  const my = ++turnSeq;
  // 看屏真调用后，后续回答继续走中转服务器（只带题目文字，不重发图片）；否则本地模拟
  const r = activeRemote
    ? await activeRemote.tutorTurn({ question: remoteQuestion, studentAnswer: answer })
    : await tutor.tutorTurn({ studentAnswer: answer });
  return playTurnResult(r, my);
}
$('startBtn').onclick = () => {
  stopVoiceQuietly(); sync.stop(); activeRemote = null; remoteQuestion = '';
  tutor.reset(); svg.innerHTML = ''; tutorTurn();
};
// 文字/语音回答共用：说「这个公式不懂」同样触发公式深挖
function submitAnswer(raw) {
  const v = String(raw ?? '').trim();
  $('answer').value = '';
  if (/公式.*不懂|不懂.*公式|定理不懂/.test(v)) {
    profile.recordDeepDive('formula'); updateArchive(); deep.open('formula'); return;
  }
  tutorTurn(v);
}
$('sendBtn').onclick = () => submitAnswer($('answer').value);
$('answer').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('sendBtn').click(); });
$('finishBtn').onclick = () => { sync.finish(); };
$('speed').oninput = () => { $('speedLab').textContent = parseFloat($('speed').value).toFixed(1) + '×'; player?.setSpeed(parseFloat($('speed').value)); };

// 公式深挖卡
function linkify(text) {
  return String(text || '').replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g,
    (_, id, label) => `<a class="klink" data-node="${id}">${label}</a>`);
}
function renderCard() {
  const id = deep.current();
  if (!id) { $('cardwrap').classList.remove('open'); return; }
  const n = getNode(id);
  const crumbs = deep.breadcrumbs().map((c) =>
    c.id === id ? `<span><b>${c.title}</b></span>` : `<button data-depth="${c.depth}">${c.title}</button>`).join(' › ');
  $('kcard').innerHTML = `<div class="crumbs">${crumbs}</div>
    <h3>${n.title}</h3><div class="formula">${n.formula || ''}</div>
    <p><b>定义</b> ${linkify(n.definition)}</p><p><b>为什么成立</b> ${linkify(n.why)}</p>
    <p><b>例子</b> ${linkify(n.example)}</p><p><b>常见误解</b> ${linkify(n.misconception)}</p>
    <div class="nav"><button class="ghost" id="kback">返回上一层</button>
    <button id="khome">回到主讲解，继续板书</button></div>`;
  $('cardwrap').classList.add('open');
  $('kcard').querySelectorAll('[data-node]').forEach((a) => a.onclick = () => {
    profile.recordDeepDive(a.dataset.node); updateArchive(); deep.push(a.dataset.node);
  });
  $('kcard').querySelectorAll('[data-depth]').forEach((b) => b.onclick = () => deep.jumpTo(+b.dataset.depth));
  $('kback').onclick = () => deep.back();
  $('khome').onclick = () => deep.home();
}
function updateArchive() {
  const top = profile.deepDiveStats()[0];
  $('archive').textContent = top
    ? `学习档案：最常点开「${getNode(top.nodeId)?.title || top.nodeId}」×${top.count}（薄弱点）`
    : '学习档案：暂无点击记录';
}

// 练习 + 刨根问底
const question = getQuestion('q-math-quad-1');
function renderPractice() {
  $('practice').innerHTML = `<p class="qstem">${question.stem}</p>
    <div class="opts">${question.options.map((o, i) => `<button data-i="${i}">${'ABCD'[i]}. ${o}</button>`).join('')}</div>`;
  $('practice').querySelectorAll('[data-i]').forEach((b) => b.onclick = () => answerPractice(+b.dataset.i));
}
function answerPractice(i) {
  const correct = i === question.answerIndex;
  profile.recordAnswer(question.knowledgePointId, correct);
  renderRank();
  if (correct) { $('rootcause').innerHTML = `<div class="feedback">答对了。${question.explanation}</div>`; return; }
  const session = new RootCauseSession({ question, chosenIndex: i });
  session.start();
  renderRoot(session, '答错了，先不给答案——我们刨根问底，找不会的终极原因。');
}
function renderRoot(session, head) {
  const box = $('rootcause');
  if (session.state === 'probing') {
    const p = session.currentProbe();
    box.innerHTML = `<div class="feedback">${head}<br><b>探针第${session.depth + 1}层：</b>${p.stem}
      <div class="opts" style="margin-top:10px">${p.options.map((o, i) => `<button data-i="${i}">${'ABCD'[i]}. ${o}</button>`).join('')}</div>
      <button class="ghost" id="rcSkip">先跳过，记待补清单</button></div>`;
    box.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => { session.answerProbe(+b.dataset.i); renderRoot(session, ''); });
    $('rcSkip').onclick = () => { session.skip(); profile.addPending({ questionId: question.id, status: 'pending' }); renderRoot(session, ''); };
  } else if (session.state === 'lesson') {
    const chain = session.rootChain();
    box.innerHTML = `<div class="feedback"><b>终极原因：</b>${chain.summary || chain.rootTitle || ''}<br>${session.lesson()?.text || session.lesson()?.lesson || ''}
      <br><button id="rcLesson">听懂了，做变式验证</button></div>`;
    $('rcLesson').onclick = () => { session.completeLesson(); renderRoot(session, ''); };
  } else if (session.state === 'variant') {
    box.innerHTML = `<div class="feedback"><b>变式验证：</b>方程 x²−7x+12=0 的解是？
      <div class="opts" style="margin-top:10px"><button data-ok="1">x=3 或 x=4</button><button data-ok="0">x=2 或 x=6</button></div></div>`;
    box.querySelectorAll('[data-ok]').forEach((b) => b.onclick = () => { session.answerVariant(b.dataset.ok === '1'); renderRoot(session, b.dataset.ok === '1' ? '' : '变式没过，换个讲法再补根源。'); });
  } else if (session.state === 'redo') {
    box.innerHTML = `<div class="feedback"><b>回原题重做：</b>${question.stem}
      <div class="opts" style="margin-top:10px">${question.options.map((o, i) => `<button data-i="${i}">${'ABCD'[i]}. ${o}</button>`).join('')}</div></div>`;
    box.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => { session.answerRedo(+b.dataset.i === question.answerIndex); renderRoot(session, ''); });
  } else if (session.state === 'retest') {
    profile.recordRootCause(session.rootChain()); renderRank();
    box.innerHTML = `<div class="feedback">闭环完成：根源已补齐，原题重做通过。明天复测一次，通过才更新掌握度。<br><b>根源链：</b>${session.rootChain().summary || ''}</div>`;
  } else if (session.state === 'skipped') {
    box.innerHTML = `<div class="feedback">已记入待补清单，下次学习优先处理。</div>`;
  } else {
    box.innerHTML = `<div class="feedback">${head} 状态：${session.state}</div>`;
  }
}
function renderRank() {
  const rows = profile.weakRanking(6);
  $('rank').innerHTML = rows.length ? rows.map((r) => {
    const name = getKnowledgePoint(r.knowledgePointId || r.id)?.title || r.title || r.knowledgePointId || r.id;
    const m = Math.round(r.mastery ?? r.score ?? 0);
    return `<div class="rankrow"><span class="name">${name}</span>
      <span class="track2"><span class="fill2" style="display:block;width:${m}%"></span></span><b>${m}</b></div>`;
  }).join('') : '<p class="hint">做几道练习后，这里显示薄弱排行。</p>';
}
renderPractice(); renderRank(); updateArchive();

// 面板开关
for (const id of ['allowSw', 'annoSw']) $(id).onclick = () => $(id).classList.toggle('on');
$('annoSw').addEventListener('click', () => {
  document.querySelector('.board').style.display = $('annoSw').classList.contains('on') ? '' : 'none';
});

// ---- 语音输入 + 朗读开关 ----
// 按钮文案/提示随接口可用性走：真识别、只有朗读、模拟，三种都明说，不假装
function renderVoiceState() {
  const btn = $('voiceBtn'), hint = $('voiceHint');
  if (!btn) return;
  btn.classList.toggle('listening', voice.listening);
  if (voice.listening) {
    btn.textContent = '● 正在听…松开/再点结束';
    hint.textContent = '老师已暂停，听你说。说完自动发送；说「这个公式不懂」打开公式深挖。';
  } else if (voice.recognitionSupported) {
    btn.textContent = '点击说话（也可按住）';
    hint.textContent = voice.ttsSupported
      ? '语音识别与朗读用浏览器原生接口，不耗额度。插话会让老师停笔停说。'
      : '可语音回答；当前浏览器不支持朗读，老师的话看字幕。';
  } else {
    btn.textContent = '说话（模拟）';
    hint.textContent = voice.ttsSupported
      ? '当前浏览器不支持语音识别（或麦克风未授权）：点按钮为模拟，请打字回答；老师朗读可用。'
      : '当前浏览器不支持语音识别与朗读：点按钮为模拟，请打字回答，看字幕跟板书。';
  }
}
let suppressVoiceSubmit = false;
// 程序主动停听（开始讲题/紧急停止）时，识别收尾不自动发送旧文本
function stopVoiceQuietly() {
  if (voice.listening) suppressVoiceSubmit = true;
  voice.stopListen();
}
function startVoiceInput() {
  if (voice.listening) return;
  sync.interrupt('voiceBtn'); // 点按钮即插话停笔（startListen 也会触发 onInterrupt，幂等）
  voice.startListen(
    (text) => { $('answer').value = text; }, // 中间结果实时进回答框
    (text, info) => {
      renderVoiceState();
      if (suppressVoiceSubmit) { suppressVoiceSubmit = false; return; }
      if (text) { $('answer').value = text; submitAnswer(text); return; }
      // 没听到/模拟无文本：提示并恢复被打断的讲解（深挖开着则等深挖恢复）
      $('voiceHint').textContent = info.mock
        ? '模拟模式没有识别文本，请打字回答。'
        : '没听清，再点一次说话，或打字回答。';
      if (!deep.isOpen) sync.resume();
    },
  );
  renderVoiceState();
}
// 点击切换听/停；按住超过 0.5 秒松开即结束（按住说话）
let voicePressAt = 0;
$('voiceBtn').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  voicePressAt = Date.now();
  if (voice.listening) voice.stopListen();
  else startVoiceInput();
});
for (const ev of ['pointerup', 'pointercancel']) {
  $('voiceBtn').addEventListener(ev, () => {
    if (voice.listening && Date.now() - voicePressAt >= 500) voice.stopListen();
  });
}
$('voiceBtn').addEventListener('click', (e) => {
  if (e.detail !== 0) return; // 鼠标/触摸已由 pointerdown 处理；这里只兜键盘回车
  if (voice.listening) voice.stopListen();
  else startVoiceInput();
});
$('ttsSw').onclick = () => {
  const on = $('ttsSw').classList.toggle('on');
  voice.setSpeakEnabled(on); // 关：立即停读，板书照写；开：下一段起朗读
};
$('ttsRate').oninput = () => {
  $('ttsRateLab').textContent = voice.setRate(parseFloat($('ttsRate').value)).toFixed(1) + '×';
};
renderVoiceState();

$('stopBtn').onclick = () => {
  stopVoiceQuietly();
  deep.home(); // 先退出深挖（会触发 resume），随即整轮停掉，不会续讲
  sync.stop();
  player?.stop();
  $('status').textContent = '● 已紧急停止'; $('status').style.color = '#ff8a84';
  $('say').textContent = '已停止：不再看屏幕、不再操作。';
};

// ---- 看屏入口：选题目图片 → 中转服务器多模态读题；无服务器走演示数据并明说 ----
// 中转地址配置（密钥只在服务器，客户端不带）：URL 参数 ?relay=https://… 优先，
// 其次 localStorage['usb-tutor-relay']，其次 window.USB_TUTOR_RELAY。都没配 = 演示模式。
function relayEndpoint() {
  const fromUrl = new URLSearchParams(location.search).get('relay');
  let stored = '';
  try { stored = localStorage.getItem('usb-tutor-relay') || ''; } catch { /* 受限环境忽略 */ }
  const ep = String(fromUrl || stored || window.USB_TUTOR_RELAY || '').trim();
  return /^https?:\/\//.test(ep) ? ep : '';
}
const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g,
  (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function showScreenDemo() {
  // 演示数据：录制回放的识别结果，明确标注，不假装识别了用户刚选的图
  $('screenResult').innerHTML = '<b>演示数据（录制回放，未真调用）：</b>未配置中转服务器，'
    + '没有识别你选的图。下面是内置物理题此前实测的识别结果，讲解走本地模拟：<br>'
    + escapeHtml(DEMO_RECORDED_IMAGE_TURN.recognizedQuestion);
  $('conn').textContent = '演示数据（录制回放）· 未调用真实模型 · 配置中转服务器后可看屏真调用';
}

async function handleScreenImage(dataUri) {
  const endpoint = relayEndpoint();
  stopVoiceQuietly(); sync.stop(); svg.innerHTML = '';
  if (!endpoint) {
    activeRemote = null; remoteQuestion = '';
    showScreenDemo();
    tutor.reset();
    await tutorTurn();
    return;
  }
  $('screenResult').textContent = '正在把题目图片发给中转服务器读题…';
  $('status').textContent = '● 读题中…';
  try {
    const remote = new RemoteAdapter({ endpoint });
    const r = await remote.tutorTurnImage(dataUri, {});
    activeRemote = remote;
    remoteQuestion = r.recognizedQuestion || '';
    $('screenResult').innerHTML = '<b>识别到的题目：</b>'
      + escapeHtml(remoteQuestion || '（服务器未返回识别原文）');
    $('conn').textContent = '已连接中转服务器 · 看屏真调用（密钥只在服务器）';
    await playTurnResult(r, ++turnSeq);
  } catch (err) {
    activeRemote = null; remoteQuestion = '';
    $('screenResult').textContent = `读题失败：${err.message}。请确认中转服务器已启动、地址配置正确；`
      + '也可以点「开始讲题」先走本地模拟演示。没有假装识别成功。';
    $('status').textContent = '● 读题失败';
  }
}

$('screenBtn').onclick = () => $('screenFile').click();
$('screenFile').addEventListener('change', () => {
  const file = $('screenFile').files?.[0];
  $('screenFile').value = ''; // 允许重复选同一张图
  if (!file) return;
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) {
    $('screenResult').textContent = '只支持 png/jpeg/webp/gif 图片，请重新选。';
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    $('screenResult').textContent = '图片超过 8MB，请先裁剪题目区域再选（截图只截题目，识别更准也更省）。';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const preview = $('screenPreview');
    preview.src = reader.result;
    preview.hidden = false;
    handleScreenImage(reader.result);
  };
  reader.onerror = () => { $('screenResult').textContent = '图片读取失败，请重新选。'; };
  reader.readAsDataURL(file);
});
// 截取屏幕：待桌面端实现。Tauri 版需在 src-tauri 加截图命令并申请系统屏幕录制权限，
// 浏览器版无法截其他窗口，所以按钮禁用并明说，不做假按钮。

// ---- 完整流程演示入口：?demo=flow（录制数据串看题→讲题→深挖记录→答错刨根问底） ----
async function runDemoFlow() {
  if (navigator.webdriver) { // 无头截图/自动化：静音，免得 TTS 挂住同步播放
    voice.setSpeakEnabled(false);
    $('ttsSw').classList.remove('on');
  }
  $('speed').value = '2.4';
  $('speedLab').textContent = '2.4×';
  const preview = $('screenPreview');
  preview.onerror = () => { preview.hidden = true; }; // 只 serve src/ 时题图不在根目录，藏掉不留破图
  preview.src = '../docs/question_physics_freefall.png';
  preview.hidden = false;
  showScreenDemo();
  activeRemote = null; remoteQuestion = '';
  tutor.reset(); svg.innerHTML = '';
  await tutorTurn();               // 看题后第一步：时间轴
  await tutorTurn('1秒到2秒');     // 语音/文字回答后第二步：公式 h=½gt²（红色虚线可点深挖）
  profile.recordDeepDive('formula');
  updateArchive();
  answerPractice(2);               // 练习答错 → 刨根问底探针 + 薄弱排行更新
  if (navigator.webdriver) {       // 截图定格：笔画/区域动画直接跳到终态，免得截到半笔
    document.getAnimations().forEach((a) => { try { a.finish(); } catch { /* 已结束 */ } });
    svg.querySelectorAll('path').forEach((p) => { p.style.strokeDashoffset = 0; });
  }
  $('status').textContent = '● 演示完成（录制数据，未调用真实模型）';
}
if (new URLSearchParams(location.search).get('demo') === 'flow') runDemoFlow();
