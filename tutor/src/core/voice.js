// 语音输入 + 朗读 + 板书同步（里程碑2子任务B）。
//
// 全部用浏览器原生接口，不买服务、不调付费 API：
//   识别：SpeechRecognition / webkitSpeechRecognition（中文）
//   朗读：speechSynthesis（挑中文音色，语速可调）
// 无接口 / 无权限 / Node 环境自动降级模拟模式：可注入假识别文本、
// 朗读只记录队列不发声，接口与真模式完全一致，上层不用分支。
//
// 同步策略（说到哪写到哪）：
//   segmentSync 把 say 按标点切成小段，boardCommands 按比例摊到各段；
//   SyncPlayer 逐段「朗读该段 ∥ 逐笔写该段板书」，两边都完才进下一段。
//   插话（开始说话/点语音按钮）立即停笔停说；恢复时板书从当前笔续写、
//   该段朗读从头重说（TTS 无法可靠地从句中续读，重说一小段最稳）。

// ---------- 分段对齐（纯函数） ----------

const CLAUSE_END = /[。！？!?；;…，、：:\n]/;

/**
 * 把 say 切成朗读小段：先按句末/分句标点切（保留标点），
 * 过短的碎片（如「对。」）并入下一段，免得朗读一字一顿。
 */
export function splitSentences(say) {
  const text = String(say ?? '').trim();
  if (!text) return [];
  const raw = [];
  let buf = '';
  for (const ch of text) {
    buf += ch;
    if (CLAUSE_END.test(ch)) { raw.push(buf); buf = ''; }
  }
  if (buf) raw.push(buf);
  const pieces = [];
  let pending = ''; // 攒着的碎片，拼到下一段前面（如开头的「对。」）
  for (const part0 of raw.map((s) => s.trim()).filter(Boolean)) {
    const part = pending + part0;
    pending = '';
    if (part.length >= 5) { pieces.push(part); continue; }
    // 碎片：句末碎片并入上一段（如「选C。」），其余攒给下一段（如「记住：」）
    if (pieces.length && /[。！？!?]$/.test(part)) pieces[pieces.length - 1] += part;
    else pending = part;
  }
  if (pending) {
    if (pieces.length) pieces[pieces.length - 1] += pending;
    else pieces.push(pending);
  }
  return pieces;
}

/**
 * say 与 boardCommands 分段对齐。
 * 返回 [{index, text, commands, commandIndexes}]，不变量：
 *   - 各段 text 拼接 == say（去首尾空白后）
 *   - 各段 commands 拼接 == boardCommands 原序，不丢不重
 * 分配：第 j 条指令落到第 floor(j × 段数 / 指令数) 段——
 *   段多指令少时指令摊开（说到哪写到哪，后段可纯朗读）；
 *   指令多段少时一段写多行（朗读先完，板书写完才进下一段）。
 */
export function segmentSync(say, boardCommands) {
  const commands = Array.isArray(boardCommands) ? boardCommands : [];
  const pieces = splitSentences(say);
  if (!pieces.length && !commands.length) return [];
  if (!pieces.length) {
    return [{ index: 0, text: '', commands: [...commands], commandIndexes: commands.map((_, i) => i) }];
  }
  const segments = pieces.map((text, index) => ({ index, text, commands: [], commandIndexes: [] }));
  commands.forEach((cmd, j) => {
    const seg = segments[Math.min(segments.length - 1, Math.floor((j * segments.length) / commands.length))];
    seg.commands.push(cmd);
    seg.commandIndexes.push(j);
  });
  return segments;
}

// ---------- 中文音色挑选 ----------

/** 从 getVoices() 里挑中文音色：zh-CN 优先，其次 zh*，普通话/中文名加分，本地音色加分。 */
export function pickChineseVoice(voices) {
  const list = Array.isArray(voices) ? voices : [];
  let best = null, bestScore = -1;
  for (const v of list) {
    const lang = String(v.lang || '').toLowerCase().replace('_', '-');
    if (!lang.startsWith('zh') && !/chinese|普通话|中文|國語|国语/.test(String(v.name || '').toLowerCase())) continue;
    let score = 0;
    if (lang === 'zh-cn') score += 40;
    else if (lang.startsWith('zh')) score += 25;
    if (/普通话|xiaoxiao|yunxi|tingting|meijia|sin-ji/.test(String(v.name || '').toLowerCase())) score += 10;
    if (/中文|chinese/.test(String(v.name || '').toLowerCase())) score += 6;
    if (v.localService) score += 4;
    if (v.default) score += 2;
    if (score > bestScore) { best = v; bestScore = score; }
  }
  return best;
}

// ---------- VoiceIO：识别 + 朗读，统一接口，自动降级 ----------

export class VoiceIO {
  /**
   * @param {object} [opts]
   * @param {object} [opts.env] 注入环境（默认 globalThis；测试传假 SpeechRecognition/speechSynthesis）
   * @param {string} [opts.lang='zh-CN']
   * @param {number} [opts.rate=1] 朗读语速 0.5–2
   * @param {number} [opts.pitch=1]
   * @param {boolean} [opts.continuous=false] 识别持续模式
   * @param {boolean} [opts.interimResults=true] 识别中间结果
   * @param {boolean} [opts.speakEnabled=true] 朗读开关
   * @param {string|string[]} [opts.mockText] 模拟识别文本（队列，逐次消费）
   * @param {number} [opts.mockSpeakMs=0] 模拟朗读时长（测试插话用）
   * @param {(reason:string)=>void} [opts.onInterrupt] 开始说话等插话回调（上层停笔停说）
   * @param {(state:object)=>void} [opts.onState] 状态变化回调（更新按钮文案）
   */
  constructor(opts = {}) {
    this.env = opts.env || globalThis;
    this.lang = opts.lang || 'zh-CN';
    this.rate = 1;
    this.setRate(opts.rate ?? 1);
    this.pitch = opts.pitch ?? 1;
    this.continuous = !!opts.continuous;
    this.interimResults = opts.interimResults !== false;
    this.speakEnabled = opts.speakEnabled !== false;
    this.onInterrupt = opts.onInterrupt || null;
    this.onState = opts.onState || null;
    this.mockSpeakMs = opts.mockSpeakMs ?? 0;
    this._setTimeout = opts.setTimeout || ((fn, ms) => setTimeout(fn, ms));
    this._clearTimeout = opts.clearTimeout || ((t) => clearTimeout(t));

    this._Recognition = this.env.SpeechRecognition || this.env.webkitSpeechRecognition || null;
    this._synth = this.env.speechSynthesis || null;
    this._Utterance = this.env.SpeechSynthesisUtterance || null;
    // 权限被拒后置 true：识别降级模拟，不再反复弹权限
    this.recognitionDenied = false;

    this.listening = false;
    this.speaking = false;
    this.lastTranscript = '';
    this.lastError = null;
    /** 朗读记录队列（真/模拟都记）：[{text, rate, mock, status}] status: speaking/done/interrupted/skipped */
    this.speakQueue = [];
    this._mockQueue = [];
    if (opts.mockText) this.queueMockText(opts.mockText);
    this._rec = null;
    this._listen = null;      // {onText, onEnd, resolve, finalText, mockTimer}
    this._speakJobs = [];     // 待朗读 [{text, resolve, record}]
    this._speakCurrent = null;
    this._voice = null;
    this._refreshVoice();
    if (this._synth?.addEventListener) {
      this._synth.addEventListener('voiceschanged', () => this._refreshVoice());
    } else if (this._synth) {
      const prev = this._synth.onvoiceschanged;
      this._synth.onvoiceschanged = (...a) => { this._refreshVoice(); prev?.(...a); };
    }
  }

  get recognitionSupported() { return !!this._Recognition && !this.recognitionDenied; }
  get ttsSupported() { return !!(this._synth && this._Utterance); }
  /** 'native' 两样都有 / 'partial' 只有一样 / 'mock' 都没有（或权限被拒） */
  get mode() {
    const r = this.recognitionSupported, t = this.ttsSupported;
    return r && t ? 'native' : (r || t ? 'partial' : 'mock');
  }
  get state() {
    return {
      mode: this.mode, listening: this.listening, speaking: this.speaking,
      recognitionSupported: this.recognitionSupported, ttsSupported: this.ttsSupported,
      speakEnabled: this.speakEnabled, rate: this.rate, lastError: this.lastError,
    };
  }
  _emitState() { this.onState?.(this.state); }

  setRate(rate) {
    this.rate = Math.max(0.5, Math.min(2, Number(rate) || 1));
    return this.rate;
  }
  setSpeakEnabled(on) {
    this.speakEnabled = !!on;
    if (!this.speakEnabled) this.stopSpeak();
    this._emitState();
    return this.speakEnabled;
  }

  _refreshVoice() {
    try { this._voice = pickChineseVoice(this._synth?.getVoices?.() || []); }
    catch { this._voice = null; }
    return this._voice;
  }
  get voice() { return this._voice || this._refreshVoice(); }

  // ----- 模拟注入 -----
  /** 排队假识别文本：下次 startListen（模拟模式）时交付。 */
  queueMockText(text) {
    for (const t of Array.isArray(text) ? text : [text]) this._mockQueue.push(String(t));
    return this._mockQueue.length;
  }
  /** 立即注入识别文本：正在听就当场交付并结束，否则排队。 */
  injectText(text) {
    if (this.listening && this._listen) {
      this._listen.onText?.(String(text), { final: true, interim: '', mock: true });
      this._finishListen(String(text), { mock: true, injected: true });
    } else {
      this.queueMockText(text);
    }
  }

  // ----- 插话 -----
  /**
   * 插话：停朗读 + 通知上层（停板书）。开始说话时自动触发；
   * 点语音按钮等场景也可直接调。返回是否真的打断了朗读。
   */
  interrupt(reason = 'interrupt') {
    const wasSpeaking = this.speaking || this._speakJobs.length > 0;
    this.stopSpeak();
    this.onInterrupt?.(reason);
    return wasSpeaking;
  }

  // ----- 语音识别 -----
  /**
   * 开始听。onText(text, {final, interim, mock}) 中间/最终结果；
   * onEnd(finalText, {mock, error}) 结束（只调一次）。
   * 返回 Promise<finalText>，与回调等价，方便 await。
   * 开始说话即插话：先停朗读并触发 onInterrupt（上层停笔）。
   */
  startListen(onText, onEnd, opts = {}) {
    if (onText && typeof onText === 'object') { opts = onText; onEnd = opts.onEnd; onText = opts.onText; }
    if (this.listening) return this._listen.promise;
    this.interrupt('listen');
    this.listening = true;
    this.lastError = null;
    let resolve;
    const promise = new Promise((r) => { resolve = r; });
    this._listen = { onText, onEnd, resolve, promise, finalText: '', mockTimer: null };
    this._emitState();

    if (!this.recognitionSupported) {
      // 模拟模式：交付排队的假文本（没有就空文本结束，上层显示模拟提示）
      const text = this._mockQueue.length ? this._mockQueue.shift() : '';
      this._listen.mockTimer = this._setTimeout(() => {
        if (!this.listening || !this._listen) return;
        if (text) this._listen.onText?.(text, { final: true, interim: '', mock: true });
        this._finishListen(text, { mock: true });
      }, opts.mockDelayMs ?? 30);
      return promise;
    }

    try {
      const rec = new this._Recognition();
      this._rec = rec;
      rec.lang = opts.lang || this.lang;
      rec.continuous = opts.continuous ?? this.continuous;
      rec.interimResults = opts.interimResults ?? this.interimResults;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        if (!this._listen) return;
        let interim = '';
        for (let i = e.resultIndex ?? 0; i < e.results.length; i++) {
          const r = e.results[i];
          const t = r[0]?.transcript ?? '';
          if (r.isFinal) this._listen.finalText += t;
          else interim += t;
        }
        const shown = (this._listen.finalText + interim).trim();
        this.lastTranscript = shown;
        this._listen.onText?.(shown, { final: !interim && !!this._listen.finalText, interim, mock: false });
        // 非持续模式拿到最终结果即可收尾（部分浏览器 onend 迟迟不来）
        if (!rec.continuous && this._listen.finalText && !interim) this.stopListen();
      };
      rec.onerror = (e) => {
        const error = e?.error || 'unknown';
        this.lastError = error;
        if (error === 'not-allowed' || error === 'service-not-allowed' || error === 'audio-capture') {
          // 无权限/无麦克风：降级模拟。交付排队的假文本（通常为空），不报错卡死。
          this.recognitionDenied = true;
          const text = this._mockQueue.length ? this._mockQueue.shift() : '';
          if (text) this._listen?.onText?.(text, { final: true, interim: '', mock: true });
          this._finishListen(text, { mock: true, error });
        } else if (error === 'no-speech' || error === 'aborted') {
          this._finishListen(this._listen?.finalText?.trim() || '', { mock: false, error });
        } else {
          this._finishListen(this._listen?.finalText?.trim() || '', { mock: false, error });
        }
      };
      rec.onend = () => {
        if (this.listening) this._finishListen(this._listen?.finalText?.trim() || '', { mock: false });
      };
      rec.start();
    } catch (err) {
      // 构造/启动失败同样降级模拟，不抛给上层
      this.lastError = String(err?.message || err);
      this.recognitionDenied = true;
      const text = this._mockQueue.length ? this._mockQueue.shift() : '';
      this._listen.mockTimer = this._setTimeout(() => {
        if (text) this._listen?.onText?.(text, { final: true, interim: '', mock: true });
        this._finishListen(text, { mock: true, error: this.lastError });
      }, 0);
    }
    return promise;
  }

  /** 停止听：真模式 rec.stop() 等 onend 收尾；模拟模式立即以已有文本收尾。 */
  stopListen() {
    if (!this.listening || !this._listen) return;
    if (this._rec) {
      try { this._rec.stop(); } catch { /* 已停 */ }
      // 兜底：onend 不来也不能挂死
      const listen = this._listen;
      this._setTimeout(() => {
        if (this._listen === listen && this.listening) {
          this._finishListen(listen.finalText.trim(), { mock: false });
        }
      }, 800);
    } else {
      this._finishListen(this._listen.finalText.trim(), { mock: true });
    }
  }

  _finishListen(text, info = {}) {
    const listen = this._listen;
    if (!listen) return;
    this._listen = null;
    const rec = this._rec;
    this._rec = null;
    this.listening = false;
    try { rec?.stop?.(); } catch { /* 已停/注入收尾时确保关麦 */ }
    if (listen.mockTimer) this._clearTimeout(listen.mockTimer);
    this.lastTranscript = text;
    this._emitState();
    listen.onEnd?.(text, info);
    listen.resolve(text);
  }

  // ----- 朗读 TTS -----
  /**
   * 朗读一段文本，排队顺序播放。返回 Promise<{text, mock, interrupted, skipped}>：
   * 正常读完 interrupted=false；被 stopSpeak/插话打断 interrupted=true；
   * 朗读开关关/空文本 skipped=true 立即返回。模拟模式只记录队列。
   */
  speak(text, opts = {}) {
    const clean = String(text ?? '').trim();
    const record = { text: clean, rate: opts.rate ? Math.max(0.5, Math.min(2, opts.rate)) : this.rate, mock: !this.ttsSupported, status: 'queued' };
    this.speakQueue.push(record);
    if (!clean || !this.speakEnabled) {
      record.status = 'skipped';
      return Promise.resolve({ text: clean, mock: record.mock, interrupted: false, skipped: true });
    }
    return new Promise((resolve) => {
      this._speakJobs.push({ text: clean, record, resolve, mockMs: opts.mockMs ?? this.mockSpeakMs });
      this._pumpSpeak();
    });
  }

  _pumpSpeak() {
    if (this._speakCurrent || !this._speakJobs.length) return;
    const job = this._speakJobs.shift();
    this._speakCurrent = job;
    this.speaking = true;
    job.record.status = 'speaking';
    this._emitState();
    const done = (interrupted) => {
      if (this._speakCurrent !== job) return; // 已被 stopSpeak 收尾
      this._speakCurrent = null;
      this.speaking = false;
      job.record.status = interrupted ? 'interrupted' : 'done';
      this._emitState();
      job.resolve({ text: job.text, mock: job.record.mock, interrupted, skipped: false });
      this._pumpSpeak();
    };
    job._done = done;
    if (!this.ttsSupported) {
      // 模拟朗读：记录队列，按 mockMs 占时（默认 0，板书时长本身就是节奏）
      job._timer = this._setTimeout(() => done(false), job.mockMs);
      return;
    }
    try {
      const u = new this._Utterance(job.text);
      u.lang = this.lang;
      u.rate = job.record.rate;
      u.pitch = this.pitch;
      const v = this.voice;
      if (v) u.voice = v;
      u.onend = () => done(false);
      u.onerror = (e) => {
        // cancel/interrupted 是 stopSpeak 的正常结果，不算错误
        if (e?.error && e.error !== 'canceled' && e.error !== 'interrupted') this.lastError = e.error;
        done(e?.error === 'canceled' || e?.error === 'interrupted');
      };
      this._synth.speak(u);
    } catch (err) {
      this.lastError = String(err?.message || err);
      job.record.mock = true;
      job._timer = this._setTimeout(() => done(false), job.mockMs);
    }
  }

  /** 立即停朗读：当前+排队全部以 interrupted 收尾（Promise 不挂死）。 */
  stopSpeak() {
    const jobs = [this._speakCurrent, ...this._speakJobs].filter(Boolean);
    this._speakJobs = [];
    if (this._speakCurrent?._timer) this._clearTimeout(this._speakCurrent._timer);
    this._speakCurrent = null;
    if (this.speaking) { this.speaking = false; this._emitState(); }
    try { this._synth?.cancel?.(); } catch { /* 忽略 */ }
    for (const job of jobs) {
      job.record.status = 'interrupted';
      job.resolve({ text: job.text, mock: job.record.mock, interrupted: true, skipped: false });
    }
  }
}

// ---------- SyncPlayer：逐段朗读 ∥ 板书，插话停、恢复续 ----------

export class SyncPlayer {
  /**
   * @param {object} opts
   * @param {VoiceIO} opts.voice
   * @param {(commands:object[], segment:object)=>object} opts.createBoardPlayer
   *        按段指令造板书播放器（BoardPlayer 或同接口：play/pause/resume/finish/stop）
   * @param {(segment:object, index:number, total:number)=>void} [opts.onSegment] 进入新段（更新字幕）
   * @param {(state:object)=>void} [opts.onState]
   */
  constructor(opts = {}) {
    if (!opts.voice) throw new Error('SyncPlayer: 缺少 voice');
    if (!opts.createBoardPlayer) throw new Error('SyncPlayer: 缺少 createBoardPlayer');
    this.voice = opts.voice;
    this.createBoardPlayer = opts.createBoardPlayer;
    this.onSegment = opts.onSegment || null;
    this.onState = opts.onState || null;
    this.state = 'idle'; // idle | playing | paused | done | stopped
    this.segments = [];
    this.segmentIndex = -1;
    this.board = null;   // 当前段 BoardPlayer
    this._gen = 0;
    this._speechDone = true;
    this._boardDone = true;
    this._speechPromise = null;
    this._boardPromise = null;
    this._finishing = false;
    this._resumeWaiters = [];
    this._promise = null;
  }

  get paused() { return this.state === 'paused'; }
  get playing() { return this.state === 'playing'; }
  _setState(s) { this.state = s; this.onState?.(this.snapshot()); }
  snapshot() {
    return {
      state: this.state, segmentIndex: this.segmentIndex,
      totalSegments: this.segments.length,
      segment: this.segments[this.segmentIndex] || null,
    };
  }

  /** 播放一轮讲解：say 分段朗读，boardCommands 分段逐笔写。返回完成 Promise<snapshot>。 */
  play(say, boardCommands) {
    this.stop(); // 上一轮未完先停干净，不叠声
    const gen = ++this._gen;
    this.segments = segmentSync(say, boardCommands);
    this.segmentIndex = -1;
    this._finishing = false;
    if (!this.segments.length) { this._setState('done'); return Promise.resolve(this.snapshot()); }
    this._setState('playing');
    this._promise = this._run(gen);
    return this._promise;
  }

  async _run(gen) {
    for (let i = 0; i < this.segments.length; i++) {
      if (gen !== this._gen) return this.snapshot();
      const seg = this.segments[i];
      this.segmentIndex = i;
      this.onSegment?.(seg, i, this.segments.length);
      this._speechDone = !seg.text || this._finishing;
      this._boardDone = !seg.commands.length;
      this.board = seg.commands.length ? this.createBoardPlayer(seg.commands, seg) : null;
      if (this.board) {
        this._boardPromise = Promise.resolve(this.board.play())
          .then(() => { this._boardDone = true; });
        if (this._finishing) this.board.finish?.();
        else if (this.state === 'paused') this.board.pause?.();
      } else {
        this._boardPromise = Promise.resolve();
      }
      this._startSpeech(seg);
      // 等两边都完；被插话暂停时等 resume（resume 已重启朗读+续写板书）
      while (gen === this._gen) {
        await Promise.allSettled([this._boardPromise, this._speechPromise].filter(Boolean));
        if (gen !== this._gen) return this.snapshot();
        if (this.state === 'paused') { await this._waitResume(); continue; }
        if (this._speechDone && this._boardDone) break;
        if (!this._speechDone && !this._speechPromise) this._startSpeech(seg);
        // 朗读被外部停掉但没暂停（如关朗读开关）：视为该段说完，不卡死
        if (!this._speechDone && this._speechSettled) this._speechDone = true;
      }
    }
    if (gen === this._gen) { this.board = null; this._setState('done'); }
    return this.snapshot();
  }

  _startSpeech(seg) {
    this._speechSettled = false;
    if (!seg.text || this._finishing || this.state === 'paused') {
      this._speechPromise = Promise.resolve();
      if (!seg.text || this._finishing) { this._speechDone = true; this._speechSettled = true; }
      return;
    }
    this._speechPromise = this.voice.speak(seg.text).then((r) => {
      this._speechSettled = true;
      if (!r.interrupted || r.skipped) this._speechDone = true;
      // interrupted 且处于 paused：等 resume 重说；interrupted 但没暂停：主循环兜底放行
    });
  }

  _waitResume() {
    return new Promise((resolve) => this._resumeWaiters.push(resolve));
  }
  _signalResume() {
    const waiters = this._resumeWaiters;
    this._resumeWaiters = [];
    waiters.forEach((r) => r());
  }

  /**
   * 插话/暂停：立即停笔（board.pause，停在当前笔）+ 停说（stopSpeak）。
   * 深挖打开、点语音按钮、开始说话都走这里。幂等。
   */
  interrupt(_reason = 'interrupt') {
    if (this.state !== 'playing') return false;
    this._setState('paused');
    this.board?.pause?.();
    this.voice.stopSpeak();
    return true;
  }
  pause(reason) { return this.interrupt(reason); }

  /** 恢复：板书从当前笔续写，该段朗读从头重说（已说完的段只续板书）。 */
  resume() {
    if (this.state !== 'paused') return this._promise;
    this._setState('playing');
    this.board?.resume?.();
    const seg = this.segments[this.segmentIndex];
    if (seg && !this._speechDone) this._startSpeech(seg);
    this._signalResume();
    return this._promise;
  }

  /** 写完：停朗读，剩余板书立即写完（逐段 finish，不再朗读）。 */
  finish() {
    if (this.state !== 'playing' && this.state !== 'paused') return this.snapshot();
    this._finishing = true;
    this._speechDone = true;
    this.voice.stopSpeak();
    if (this.state === 'paused') this._setState('playing');
    this.board?.finish?.();
    this._signalResume();
    return this.snapshot();
  }

  /** 停掉整轮：停说、停笔、作废主循环。 */
  stop() {
    if (this.state === 'idle' || this.state === 'stopped') {
      this.voice.stopSpeak();
      return this.snapshot();
    }
    this._gen += 1;
    this.voice.stopSpeak();
    this.board?.stop?.();
    this.board = null;
    this._setState('stopped');
    this._signalResume();
    return this.snapshot();
  }
}
