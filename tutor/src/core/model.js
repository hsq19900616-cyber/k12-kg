// 模型适配器：统一接口 tutorTurn / explainNode。
// 真模型经自有服务器中转（验激活码、扣额度、转发模型）；
// 模型厂商 API 密钥只放服务器，绝不进 U盘、绝不硬编码在本文件或任何客户端代码里。
//
// GPT 与国产模型都保留（用户 2026-12-25 决定）：供应商在服务器配置里切换，
// U盘程序不动。国内版默认国产模型直连（不用 VPN）；海外版可切 GPT；
// 不走境外中转灰色路线给国内用户供 GPT。最终用哪家，内测对比后拍板
// （对比计划见方案文档「模型对比测试」与 docs/model-providers.md）。
import { getNode } from './knowledge.js';

/** 可选模型供应商登记表（仅元信息；密钥与实际切换都在服务器）。 */
export const MODEL_PROVIDERS = {
  deepseek: { name: 'DeepSeek', region: 'cn', vision: true, note: '国内直连，性价比候选' },
  qwen: { name: '通义千问', region: 'cn', vision: true, note: '国内直连，视觉模型候选' },
  doubao: { name: '豆包', region: 'cn', vision: true, note: '国内直连，语音生态候选' },
  kimi: { name: 'Kimi', region: 'cn', vision: true, note: '国内直连，长上下文候选' },
  gpt: { name: 'GPT（OpenAI）', region: 'overseas', vision: true, note: '海外版可选；国内版不走境外中转灰色路线' },
  mock: { name: '本地模拟', region: 'local', vision: false, note: '演示/测试，不耗额度' },
};
export const DEFAULT_PROVIDER_BY_EDITION = { cn: 'deepseek', overseas: 'gpt' };

/**
 * 接口约定：
 *   tutorTurn(input) -> Promise<{say, boardCommands, nodeRefs, expectAnswer, done, recognizedQuestion?}>
 *     input: {question?, studentAnswer?, history?, grade?, subject?, image?}
 *     image: 题目截图的 base64 data URI（看屏讲题）；recognizedQuestion: 模型逐字识别到的题目原文。
 *     say: 语音/字幕文本；boardCommands: buildBoardPlan 的结构化指令；
 *     nodeRefs: 本段可点击深挖的节点 id；expectAnswer: 是否等学生回答；done: 本题讲完。
 *   explainNode(nodeId) -> Promise<节点解说卡>（本地库命中不耗模型费）
 */
// 只接受图片 data URI（不接受外链 URL）；与 server/relay.mjs 同步。
export const IMAGE_DATA_URI_RE = /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/;

export class ModelAdapter {
  async tutorTurn() { throw new Error('ModelAdapter.tutorTurn 未实现'); }
  async explainNode(nodeId) {
    const n = getNode(nodeId);
    if (!n) throw new Error(`本地公式库没有节点 ${nodeId}`);
    return n;
  }
}

// 自由落体题引导脚本（样品第 2 题）：不直接给答案，一步步引导，板书逐笔写。
export const MOCK_SCRIPT = [
  {
    say: '先想一想：「第2秒内」是从第几秒到第几秒？我先在板书上画时间轴。',
    boardCommands: [
      { type: 'text', text: '第2秒：1秒到2秒', x: 30, y: 18, size: 46, color: 'blue', regionId: 'second2' },
      { type: 'timeline', x: 60, y: 118, length: 380, size: 46, color: 'ink',
        ticks: [{ at: 0, label: '0秒' }, { at: 0.5, label: '1秒' }, { at: 1, label: '2秒' }],
        segments: [{ from: 0, to: 0.5, color: 'green' }, { from: 0.5, to: 1, color: 'blue' }] },
    ],
    nodeRefs: ['second2'], expectAnswer: true, done: false,
    accept: ['1', '一', '1秒到2秒', '第一秒末'],
    hint: '看时间轴蓝段：第 2 秒内是 1 秒末到 2 秒末这一段，不是前 2 秒。',
  },
  {
    say: '对。自由落体下落高度用哪个公式？写出来看看。',
    boardCommands: [
      { type: 'formula', text: 'h=½gt^2', x: 30, y: 196, size: 46, color: 'blue', regionId: 'formula' },
    ],
    nodeRefs: ['formula'], expectAnswer: true, done: false,
    accept: ['h', '½', 'gt', '二分之一'],
    hint: '由静止下落，h 等于二分之一 g t 的平方。不懂点板书上的公式，我详细讲。',
  },
  {
    say: '好。g 取 10，前 2 秒一共落多少？前 1 秒呢？两个相减就是第 2 秒内的。',
    boardCommands: [
      { type: 'text', text: '20-5=15米', x: 30, y: 262, size: 46, color: 'red' },
    ],
    nodeRefs: ['formula', 'second2'], expectAnswer: true, done: false,
    accept: ['15', '二十', '20'],
    hint: '前 2 秒：½×10×4=20 米；前 1 秒：½×10×1=5 米。相减得多少？',
  },
  {
    say: '答对了，第 2 秒内落 15 米，选 C。记住：第 n 秒内要用前 n 秒减前 n−1 秒。',
    boardCommands: [
      { type: 'text', text: '选C✓', x: 330, y: 262, size: 46, color: 'red' },
      { type: 'circle', x: 320, y: 252, w: 170, h: 64, color: 'red' },
    ],
    nodeRefs: [], expectAnswer: false, done: true,
    accept: [], hint: '',
  },
];

/**
 * 看屏演示录制数据：docs/question_physics_freefall.png 此前经中转实测识别准确，
 * 这里按题图原文录制回放。无服务器时界面走这份演示数据并明确标注，
 * 不假装识别了用户刚选的图；有服务器时走 RemoteAdapter.tutorTurnImage 真调用。
 */
export const DEMO_RECORDED_IMAGE_TURN = {
  imageFile: 'docs/question_physics_freefall.png',
  recognizedQuestion: '2. 一物体由静止开始做自由落体运动，取 g = 10 m/s²。'
    + '该物体在第 2 秒内下落的高度为（　）A. 5 m　B. 10 m　C. 15 m　D. 20 m',
  demo: true,
};

/** 本地模拟讲解：无网/演示/测试用，不耗额度。答对推进、答错给提示不推进。 */
export class MockTutorAdapter extends ModelAdapter {
  constructor(script = MOCK_SCRIPT) {
    super();
    this.script = script;
    this.step = -1; // 当前已呈现的脚本步；-1 表示还没开讲
  }

  reset() { this.step = -1; }

  async tutorTurn(input = {}) {
    const answer = String(input.studentAnswer ?? '').trim();
    const cur = this.script[this.step];
    // 学生在回答当前步的问题：答错给提示停在本步，答对才推进到下一步
    if (answer && cur?.expectAnswer && cur.accept.length
        && !cur.accept.some((a) => answer.includes(a))) {
      return { say: cur.hint, boardCommands: [], nodeRefs: cur.nodeRefs, expectAnswer: true, done: false, hint: true, step: this.step };
    }
    if (this.step < this.script.length - 1) this.step += 1;
    const next = this.script[this.step];
    return {
      say: next.say, boardCommands: next.boardCommands, nodeRefs: next.nodeRefs,
      expectAnswer: next.expectAnswer, done: next.done, step: this.step,
    };
  }
}

/**
 * 远程适配器桩：只连自有服务器中转接口。
 * 服务器负责：验激活码/额度 → 用服务器上的模型密钥调模型 → 返回结构化讲解。
 * 客户端只带激活令牌（getAuthToken 注入），不带任何模型密钥。
 */
export class RemoteAdapter extends ModelAdapter {
  /**
   * @param {object} opts
   * @param {string} opts.endpoint 自有服务器中转地址，如 https://api.example.com/tutor-relay
   * @param {() => (string|Promise<string>)} [opts.getAuthToken] 取激活令牌
   * @param {Function} [opts.fetchImpl] 注入 fetch（测试用），默认 globalThis.fetch
   */
  constructor(opts = {}) {
    super();
    if (!opts.endpoint) throw new Error('RemoteAdapter: 缺少自有服务器中转 endpoint');
    this.endpoint = String(opts.endpoint).replace(/\/$/, '');
    this.getAuthToken = opts.getAuthToken || (() => null);
    this.fetchImpl = opts.fetchImpl || globalThis.fetch;
    // 版本（cn/overseas）决定服务器默认供应商；provider 只是给服务器的偏好提示，
    // 服务器配置说了算，切换供应商不需要更新 U盘程序。
    this.edition = opts.edition || 'cn';
    this.provider = opts.provider || DEFAULT_PROVIDER_BY_EDITION[this.edition] || 'deepseek';
    if (!MODEL_PROVIDERS[this.provider]) throw new Error(`未知模型供应商 ${this.provider}`);
  }

  async _post(path, body) {
    if (!this.fetchImpl) throw new Error('当前环境没有 fetch，无法连接中转服务器');
    const token = await this.getAuthToken();
    const res = await this.fetchImpl(`${this.endpoint}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`中转服务器返回 ${res.status}`);
    return res.json();
  }

  async tutorTurn(input = {}) {
    const data = await this._post('/tutor', { ...input, edition: this.edition, providerHint: this.provider });
    return {
      recognizedQuestion: data.recognizedQuestion ?? '',
      say: data.say ?? '',
      boardCommands: data.boardCommands ?? [],
      nodeRefs: data.nodeRefs ?? [],
      expectAnswer: !!data.expectAnswer,
      done: !!data.done,
      quota: data.quota ?? null,
    };
  }

  /** 看屏讲题：题目截图（base64 data URI）透传中转服务器走多模态，返回含 recognizedQuestion。 */
  async tutorTurnImage(image, input = {}) {
    if (typeof image !== 'string' || !IMAGE_DATA_URI_RE.test(image)) {
      throw new Error('tutorTurnImage: image 必须是 png/jpeg/webp/gif 的 base64 data URI');
    }
    return this.tutorTurn({ ...input, image });
  }

  /** 本地库命中直接返回（不耗模型费）；未命中才问服务器生成并缓存。 */
  async explainNode(nodeId) {
    const local = getNode(nodeId);
    if (local) return local;
    return this._post('/explain', { nodeId });
  }
}
