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

// 自由落体题引导脚本（样品第 2 题）：按真老师思路一轮只推一步，不照本宣科——
// 首轮问题引入+生活场景+一个可答小问题；后续每轮先承接学生回答（肯定/纠偏）
// 再推导一步并讲清与上一步的关系；收尾先口诀+迁移小问，答完才结束。
// say 是口语话术（短句、停顿、提问），板书只写关键词/算式不抄 say，
// note 写推理理由（为什么这一步、与上一步关系），不复述板书。
export const MOCK_SCRIPT = [
  {
    say: '先别急着套公式。这题最容易错的，不是计算，是没分清时间段。'
      + '想象一块橡皮从桌边掉下去，旁边放个秒表。你觉得题目问的第2秒内这一段，是从第几秒到第几秒？',
    boardCommands: [
      { type: 'text', text: '第2秒内=?', x: 30, y: 18, size: 46, color: 'blue', regionId: 'second2',
        note: '先分清问的是哪一段时间，时间段错了后面全错' },
      { type: 'timeline', x: 60, y: 118, length: 380, size: 46, color: 'ink',
        ticks: [{ at: 0, label: '0秒' }, { at: 0.5, label: '1秒' }, { at: 1, label: '2秒' }],
        segments: [{ from: 0, to: 0.5, color: 'green' }, { from: 0.5, to: 1, color: 'blue' }] },
    ],
    nodeRefs: ['second2'], expectAnswer: true, done: false,
    accept: ['1', '一', '1秒到2秒', '第一秒末'],
    hint: '先别急，卡在时间段这一步很正常。题目只要其中一段，不是前2秒整段。'
      + '看时间轴的蓝段，再想想：这一段是从第几秒到第几秒？',
  },
  {
    say: '对，你抓住了，就是后面那一段。时间段分清了，下一步才轮到算路程。'
      + '橡皮是越掉越快的。你还记得由静止下落时，高度和时间的平方有什么关系吗？',
    boardCommands: [
      { type: 'formula', text: 'h=½gt^2', x: 30, y: 196, size: 46, color: 'blue', regionId: 'formula',
        note: '由静止越掉越快，平均速度是末速度的一半，所以有½；时间越久速度越大，所以有平方' },
    ],
    nodeRefs: ['formula'], expectAnswer: true, done: false,
    accept: ['h', '½', 'gt', '二分之一', '平方'],
    hint: '没关系，先不背公式。想想橡皮越掉越快，时间变成两倍，路程会比两倍还多。'
      + '由静止下落，高度和时间的平方有什么关系？',
  },
  {
    say: '对，就是它。刚才这个式子，算的是从松手到某一刻的总路程。'
      + '所以我们先算到第2秒末这一整段。g 取十，前两秒一共落了多少米？',
    boardCommands: [
      { type: 'formula', text: 'h₂=½×10×2²', x: 30, y: 262, size: 46, color: 'blue',
        note: '先求前2秒的总路程，后面才能从里面切出第2秒那一段' },
    ],
    nodeRefs: ['formula', 'second2'], expectAnswer: true, done: false,
    accept: ['20', '二十'],
    hint: '就差代入了。把时间换成两秒、g 换成十，再算一遍：前两秒一共落了多少米？',
  },
  {
    say: '对，二十米。不过这是整段的，题目只要后面那一段。'
      + '所以还得把前一秒那段算出来，一会儿扣掉。照同样的办法，前一秒落了多少米？',
    boardCommands: [
      { type: 'formula', text: 'h₁=½×10×1²', x: 30, y: 328, size: 46, color: 'blue',
        note: '和上一步同一个式子，只换时间；算出前1秒，才能从总路程里扣掉它' },
    ],
    nodeRefs: ['formula', 'second2'], expectAnswer: true, done: false,
    accept: ['5', '五'],
    hint: '和上一步一模一样，只是时间换成一秒。照同样的办法，前一秒落了多少米？',
  },
  {
    say: '对，五米。现在两段都有了。整段减去前面那段，剩下的正好是题目问的那一段。'
      + '那二十减五，等于多少米？',
    boardCommands: [
      { type: 'text', text: '20−5=?', x: 30, y: 394, size: 46, color: 'red',
        note: '上两步分别算出整段和前段，相减剩下的就是第2秒内那一段' },
    ],
    nodeRefs: ['formula', 'second2'], expectAnswer: true, done: false,
    accept: ['15', '十五'],
    hint: '前面两段都算出来了，别急。整段是二十米，扣掉前面五米，剩下多少米？',
  },
  {
    say: '对，十五米，选 C。记住一句口诀：第几秒内，就用前几秒，减去它前面那一秒。'
      + '那我换个问法，要是问第3秒内，你会用哪两个总路程相减？',
    boardCommands: [
      { type: 'text', text: '第n秒内=前n−前(n−1)', x: 30, y: 460, size: 40, color: 'red',
        note: '把这道题的做法抽成口诀，换成第几秒都照这个减法走' },
    ],
    nodeRefs: [], expectAnswer: true, done: false,
    accept: ['前3', '前三', '45', '25'],
    hint: '差一点。口诀里是前几秒，减它前面那一秒。换成第3秒内，该用哪两个总路程相减？',
  },
  {
    say: '对，就是前三秒减前两秒。记住：第几秒内，前几秒减前面那一秒。'
      + '下次碰到这种问法，先分时间段，再相减，就不会错了。',
    boardCommands: [
      { type: 'text', text: '15m·选C✓', x: 330, y: 526, size: 46, color: 'red',
        note: '结论与选项对上，收尾只留结果和口诀' },
      { type: 'circle', x: 320, y: 516, w: 220, h: 64, color: 'red' },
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

/**
 * 学生回答是否命中本步可接受答案。纯数字答案按独立数字匹配，
 * 避免「15」误命中「5」、「15米」误当首轮的「1」。
 */
export function answerMatches(answer, accept) {
  const text = String(answer ?? '');
  return (accept ?? []).some((a) => (/^\d+$/.test(a)
    ? new RegExp(`(?<!\\d)${a}(?!\\d)`).test(text)
    : text.includes(a)));
}

/** 本地模拟讲解：无网/演示/测试用，不耗额度。答对推进、答错先肯定对处再纠偏提示、不推进。 */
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
        && !answerMatches(answer, cur.accept)) {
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
