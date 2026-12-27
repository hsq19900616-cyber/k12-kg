// 自有服务器中转：U盘/体验版程序 -> 本服务 -> 模型厂商。
// 模型密钥只从服务器环境变量读（DEEPSEEK_API_KEY），绝不进 U盘、绝不硬编码、绝不记录日志。
//
// 接口：
//   GET  /health          -> {ok:true, model}
//   POST /auth/register   {username, inviteCode, password, stage?, grade?}
//                         -> {token, user:{username,stage,grade}, quota}
//   POST /auth/login      {username, password} -> {token, user, quota}
//   GET  /me              (Bearer token) -> {user, quota, used}
//   POST /pair/create     (Bearer token) -> {pairId, code, uploadPath, expiresAt, ttlSec}
//                         通用扫码传题：电脑生成一次性配对码（默认5分钟过期），
//                         二维码内容 = 服务器地址 + uploadPath，手机/儿童手表/平板
//                         扫码打开上传页拍照传题；码用一次即失效。
//   GET  /upload?code=... 扫码打开的上传页（免登录，靠一次性配对码；含小图
//                         放大增强/锐化去噪/自动裁白边/低清提示，见页面内脚本）
//   POST /pair/upload     {code, image, meta?} -> {ok:true}（码一次性，过期410）
//   GET  /pair/poll?pairId=... (Bearer token) -> {status:'waiting'|'received'|'expired',
//                         image?, meta?} 图片只交付一次，取走即删。
//   POST /tutor           (Bearer token) {question?, image?, studentAnswer?, history?,
//                         grade?, subject?, mode?:'tutor'|'interrupt'|'deepdive', context?}
//                         -> {recognizedQuestion, say, boardCommands, nodeRefs,
//                             expectAnswer, done, usage, latencyMs, quotaLeft}
//
// 配置（环境变量）：
//   DEEPSEEK_API_KEY  模型密钥（必填，生产环境在服务器上设置）
//   DEEPSEEK_MODEL    默认 deepseek-flash
//   INVITE_CODES      注册邀请码，逗号分隔。未设置时仅本地演示用 AI2026，
//                     生产环境必须设置自己的邀请码（启动时会打印警告）。
//   INITIAL_QUOTA     每用户初始额度（轮），默认 100；每轮成功讲题扣 1，
//                     额度不足返回 402，上游失败不扣。
//   DATA_FILE         用户/额度持久化文件，默认 server/data.json
//                     （含密码 scrypt 哈希与 token 哈希，不含明文；见 .gitignore）
//   PORT              默认 8787
//   CORS_ORIGIN       默认 *（体验版跨域）；生产可收紧为自有域名
//   TOKEN_TTL_DAYS    登录 token 有效期，默认 30 天
//   PAIR_TTL_SEC      扫码配对码有效期（秒），默认 300；上传后图片在服务器
//                     内存保留待电脑取走的时长默认 600 秒，取走即删、不落盘。
//
// 运行：DEEPSEEK_API_KEY=... INVITE_CODES=... node server/relay.mjs
// 正式启动（node server/relay.mjs）强制鉴权；以旧签名 createRelayServer({apiKey,
// fetchImpl}) 直接调用（不传 dataFile/inviteCodes/initialQuota）是本地演示/旧测试
// 兼容模式，/tutor 不带 token 也可调用——生产部署不要这样用。
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_MODEL = 'deepseek-flash';
// 仅本地演示邀请码；生产必须用 INVITE_CODES 环境变量覆盖。
const DEMO_INVITE_CODE = 'AI2026';

export const TUTOR_SYSTEM = `你是中小学一对一私教。学生给你一道题或回答，你不要直接给答案，用提问引导思考，一步一步来。
只输出一个JSON对象，不要markdown代码块，格式：
{"say":"对学生说的话，含一个引导问题","boardCommands":[{"type":"text或formula","text":"板书内容","x":30,"y":18,"size":46,"color":"blue或red或ink","regionId":"可选节点id"}],"nodeRefs":["公式节点id"],"expectAnswer":true,"done":false}
板书每轮只写关键一步，y坐标逐行递增至少60，公式用如 h=½gt^2 的写法。学生答对才推进，答错给提示不推进。`;

// 看屏讲题（input.image 为题目截图 data URI）时追加：先逐字复述识别到的题目，
// 再引导提问、不给答案。recognizedQuestion 供客户端核对/展示读题结果。
export const TUTOR_IMAGE_INSTRUCTION = `学生发来的是题目截图。先逐字识别图中题目（题干和全部选项，含数字、单位和符号），把识别到的题目原文放进JSON的"recognizedQuestion"字段，不要改写、不要补全看不清的字；然后照常只用提问引导思考，不要直接给答案。只输出一个JSON对象，格式：
{"recognizedQuestion":"识别到的题目原文","say":"对学生说的话，含一个引导问题","boardCommands":[{"type":"text或formula","text":"板书内容","x":30,"y":18,"size":46,"color":"blue或red或ink","regionId":"可选节点id"}],"nodeRefs":["公式节点id"],"expectAnswer":true,"done":false}`;

// mode=interrupt：学生插话提问，针对当前步骤解答后引导回主线。
export const TUTOR_INTERRUPT_INSTRUCTION = `学生中途插话提问。先针对他问的这一点、结合当前讲解步骤解答清楚（这个疑问本身可以讲透，但不要直接给出原题的最终答案），然后用一句话把他引导回主线，衔接当前步骤的引导问题。expectAnswer 设为 true，done 设为 false。板书只写解答这个疑问的关键一步。`;

// mode=deepdive：公式/公理详细解说（定义、为什么、例子、误区），板书逐笔分行。
export const TUTOR_DEEPDIVE_INSTRUCTION = `学生点击了公式/公理要深挖。详细解说这个公式/公理，say 里依次讲清四点、保持口语不要太长：①定义是什么；②为什么成立（来源或推导思路，用学生能懂的话）；③一个具体例子；④常见误区。boardCommands 逐行写关键公式、例子算式和误区提醒（每行一条，y 坐标逐行递增至少60，逐笔呈现）。最后提一个检查理解的小问题，expectAnswer 设为 true，done 设为 false；不要直接替学生把原题做完。`;

export const TUTOR_MODES = ['tutor', 'interrupt', 'deepdive'];

// 只接受图片 data URI（不接受外链 URL，防 SSRF/盗链）；与 src/core/model.js 同步。
export const IMAGE_DATA_URI_RE = /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/;
export const MAX_IMAGE_CHARS = 10_000_000; // 约 7.5MB 二进制，够一张屏幕截图
const MAX_BODY_BYTES = 12_000_000; // 图片 data URI + JSON 的上限

export function validateImageDataUri(image) {
  if (typeof image !== 'string' || !IMAGE_DATA_URI_RE.test(image) || image.length > MAX_IMAGE_CHARS) {
    const e = new Error('input.image 必须是 png/jpeg/webp/gif 的 base64 data URI 且不超过约7.5MB');
    e.statusCode = 400;
    throw e;
  }
  return image;
}

function contextText(context) {
  if (context == null || context === '') return '';
  if (typeof context === 'string') return context.slice(0, 2000);
  try { return JSON.stringify(context).slice(0, 2000); } catch { return ''; }
}

/** 组装上游 messages：无图走纯文本，有图走 OpenAI 兼容多模态格式；mode 决定追加指令。 */
export function buildTutorMessages(input = {}) {
  const mode = input.mode ?? 'tutor';
  if (!TUTOR_MODES.includes(mode)) {
    const e = new Error(`mode 必须是 ${TUTOR_MODES.join('/')} 之一`);
    e.statusCode = 400;
    throw e;
  }
  const ctx = contextText(input.context);
  const ctxLabel = mode === 'interrupt' ? '当前讲解步骤' : mode === 'deepdive' ? '深挖对象' : '上下文';
  const qLabel = mode === 'interrupt' ? '学生插话提问' : mode === 'deepdive' ? '学生想深挖' : '题目';
  const user = [
    input.grade || input.subject ? `[${input.grade ?? ''}${input.subject ?? ''}]` : '',
    ctx ? `${ctxLabel}：${ctx}` : '',
    input.question ? `${qLabel}：${String(input.question).slice(0, 4000)}` : '',
    input.studentAnswer ? `学生回答：${String(input.studentAnswer).slice(0, 2000)}` : '',
    ...(Array.isArray(input.history) ? input.history.slice(-20) : [])
      .map((h) => `${h?.role === 'student' || h?.role === 'user' ? '学生' : '老师'}：${String(h?.text ?? h?.content ?? '').slice(0, 2000)}`),
  ].filter(Boolean).join('\n');

  const extra = [
    mode === 'interrupt' ? TUTOR_INTERRUPT_INSTRUCTION : '',
    mode === 'deepdive' ? TUTOR_DEEPDIVE_INSTRUCTION : '',
    input.image ? TUTOR_IMAGE_INSTRUCTION : '',
  ].filter(Boolean);
  const system = extra.length ? `${TUTOR_SYSTEM}\n${extra.join('\n')}` : TUTOR_SYSTEM;

  if (!input.image) {
    return [{ role: 'system', content: system }, { role: 'user', content: user }];
  }
  const image = validateImageDataUri(input.image);
  return [
    { role: 'system', content: system },
    {
      role: 'user',
      content: [
        { type: 'text', text: user || '请看图中的题目，先复述识别到的题目原文，再用提问引导我思考，不要直接给答案。' },
        { type: 'image_url', image_url: { url: image } },
      ],
    },
  ];
}

/** 规范化模型板书指令：补默认值、行距防重叠、颜色白名单。 */
export function normalizeBoardCommands(cmds) {
  const colors = new Set(['blue', 'red', 'ink', 'green']);
  let nextY = -Infinity;
  return (Array.isArray(cmds) ? cmds : []).slice(0, 6).map((c) => {
    const size = Math.min(56, Math.max(28, Number(c.size) || 44));
    let y = Number(c.y) || 18;
    if (y < nextY) y = nextY;
    nextY = y + size + 14;
    return {
      type: c.type === 'formula' ? 'formula' : 'text',
      text: String(c.text ?? '').slice(0, 40),
      x: Math.max(10, Number(c.x) || 30), y, size,
      color: colors.has(c.color) ? c.color : 'blue',
      ...(c.regionId ? { regionId: String(c.regionId) } : {}),
    };
  }).filter((c) => c.text);
}

export function parseTutorJson(content) {
  const clean = String(content).trim().replace(/^```json\s*/i, '').replace(/```$/, '');
  let p;
  try { p = JSON.parse(clean); } catch {
    const e = new Error('模型返回无法解析');
    e.statusCode = 502;
    throw e;
  }
  return {
    recognizedQuestion: String(p.recognizedQuestion ?? ''),
    say: String(p.say ?? ''),
    boardCommands: normalizeBoardCommands(p.boardCommands),
    nodeRefs: Array.isArray(p.nodeRefs) ? p.nodeRefs.map(String) : [],
    expectAnswer: !!p.expectAnswer, done: !!p.done,
  };
}

async function callDeepSeek(input, { apiKey, fetchImpl = fetch, model = DEFAULT_MODEL, messages } = {}) {
  messages ??= buildTutorMessages(input); // 图片/mode 非法在此抛 400，不耗上游额度
  const t0 = Date.now();
  const res = await fetchImpl('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // apiKey 只进 Authorization 头；本地保险库代理注入 fetchImpl 时可不传，
      // 由代理在出站时换入真实密钥，本进程从不接触明文密钥。
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({
      model,
      messages,
      // 图片轮多一个 recognizedQuestion 字段、深挖轮解说更长，留足输出额度
      max_tokens: input.image ? 900 : input.mode === 'deepdive' ? 1100 : 700,
      temperature: 0.3,
    }),
    signal: AbortSignal.timeout(60_000), // 上游挂死不拖住请求；超时按上游失败不扣额度
  });
  if (!res.ok) {
    const e = new Error(`DeepSeek 返回 ${res.status}`);
    e.statusCode = 502;
    throw e;
  }
  let data;
  try { data = await res.json(); } catch {
    const e = new Error('模型返回无法解析');
    e.statusCode = 502;
    throw e;
  }
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string') {
    const e = new Error('模型返回为空');
    e.statusCode = 502;
    throw e;
  }
  return { ...parseTutorJson(content), usage: data.usage ?? null, latencyMs: Date.now() - t0 };
}

// ---------- 密码与 token（只存哈希，绝不明文） ----------
const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };

export function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(String(password), salt, SCRYPT.keylen, SCRYPT);
  return `scrypt$${SCRYPT.N}$${SCRYPT.r}$${SCRYPT.p}$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export function verifyPassword(password, stored) {
  try {
    const [scheme, N, r, p, saltHex, hashHex] = String(stored).split('$');
    if (scheme !== 'scrypt') return false;
    const expected = Buffer.from(hashHex, 'hex');
    // 参数来自存档文件：先限幅，防存档被改后用天文数字 N 把校验拖死。
    const n = Number(N), rr = Number(r), pp = Number(p);
    if (!(n >= 1024 && n <= 262144 && (n & (n - 1)) === 0
      && rr >= 1 && rr <= 32 && pp >= 1 && pp <= 16
      && expected.length >= 16 && expected.length <= 128)) return false;
    const actual = crypto.scryptSync(String(password), Buffer.from(saltHex, 'hex'),
      expected.length, { N: n, r: rr, p: pp });
    return crypto.timingSafeEqual(actual, expected);
  } catch { return false; }
}

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

/** 邀请码解析：数组或逗号分隔字符串；undefined 时回落本地演示码。 */
export function parseInviteCodes(value) {
  if (value === undefined || value === null) return [DEMO_INVITE_CODE];
  const list = Array.isArray(value) ? value : String(value).split(',');
  return list.map((s) => String(s).trim()).filter(Boolean);
}

function inviteCodeOk(code, codes) {
  if (typeof code !== 'string' || !code) return false;
  const given = Buffer.from(code);
  return codes.some((c) => {
    const want = Buffer.from(c);
    return given.length === want.length && crypto.timingSafeEqual(given, want);
  });
}

// ---------- 持久化（server/data.json，含哈希不含明文；测试传临时文件） ----------
function createStore(dataFile) {
  let data = { users: {}, tokens: {} };
  if (dataFile && fs.existsSync(dataFile)) {
    // 文件损坏时启动即报错，绝不静默清空用户数据
    data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    data.users ??= {};
    data.tokens ??= {};
  }
  const save = () => {
    if (!dataFile) return; // 纯内存（本地演示/旧测试兼容模式）
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
    const tmp = `${dataFile}.tmp-${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
    fs.renameSync(tmp, dataFile); // 原子替换，防写一半断电损坏
  };
  return { data, save };
}

const USERNAME_RE = /^[\p{L}\p{N}_-]{2,32}$/u;
const publicUser = (u) => ({ username: u.username, stage: u.stage ?? '', grade: u.grade ?? '' });

/**
 * 创建中转服务器。
 * @param {object} [opts]
 * @param {string} [opts.apiKey] 模型密钥，默认读 DEEPSEEK_API_KEY；注入 fetchImpl
 *   （测试 mock / 本地保险库代理）时可不传，本进程不接触明文密钥。
 * @param {Function} [opts.fetchImpl] 上游 fetch 注入（测试/本地代理用）
 * @param {string} [opts.model] 默认 DEEPSEEK_MODEL 或 deepseek-flash
 * @param {string} [opts.dataFile] 持久化文件；不传为纯内存演示模式
 * @param {string|string[]} [opts.inviteCodes] 默认读 INVITE_CODES，未设用演示码
 * @param {number} [opts.initialQuota] 默认读 INITIAL_QUOTA 或 100
 * @param {boolean} [opts.requireAuth] /tutor 是否强制 Bearer token。默认：传了
 *   dataFile/inviteCodes/initialQuota 或 REQUIRE_AUTH=true 时强制；旧签名直调
 *   （本地演示/旧测试）不强制。正式启动入口始终强制。
 * @param {string} [opts.corsOrigin] 默认 CORS_ORIGIN 或 *
 * @param {{windowMs?:number, auth?:number, tutor?:number}} [opts.rateLimits] 简单限流
 * @param {number} [opts.pairTtlMs] 扫码配对码有效期，默认 PAIR_TTL_SEC 或 300 秒
 * @param {number} [opts.pairHoldMs] 上传后图片待取走保留时长，默认 600 秒
 */

// ---------- 通用扫码传题（手机/儿童手表/平板扫码拍照 -> 电脑讲题） ----------
// 配对码一次性、短时过期；图片只存服务器内存、电脑取走即删、不落盘。
const PAIR_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // 去掉易混淆字符
export function makePairCode() {
  const bytes = crypto.randomBytes(10);
  let out = '';
  for (const b of bytes) out += PAIR_CODE_ALPHABET[b % PAIR_CODE_ALPHABET.length];
  return out;
}
export const normalizePairCode = (c) => String(c ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

/** 扫码上传页：大按钮拍照、手表小屏可用；小图在本地先放大增强再上传。 */
export function uploadPageHtml() {
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>拍照传题 · U盘AI私教</title>
<style>
body{font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;margin:0;background:#F6F3EC;color:#1C2A26}
.wrap{max-width:560px;margin:0 auto;padding:22px 18px 40px}
h1{font-size:26px;margin:6px 0 8px}p{line-height:1.75;color:#43534D;font-size:15px}
.tips{background:#fff;border:1px solid #E3DED2;border-radius:16px;padding:14px 16px;font-size:14px;line-height:1.8}
.tips b{color:#0C5B4C}
.big{display:block;width:100%;border:0;border-radius:18px;padding:20px;font-size:20px;font-weight:800;margin-top:16px;cursor:pointer}
.red{background:#D9481F;color:#fff}.white{background:#fff;color:#0C5B4C;border:1.5px solid #0C5B4C}
img#prev{width:100%;border-radius:16px;margin-top:16px;display:none;background:#101613}
.msg{margin-top:14px;font-size:15px;line-height:1.75;font-weight:600}
.warn{background:#FBF0D9;border:1px solid #EAD9A8;color:#6E520E;border-radius:14px;padding:12px 14px;margin-top:12px;font-size:14px;line-height:1.75;display:none}
label{display:flex;gap:8px;align-items:center;margin-top:14px;font-size:14.5px}
</style></head><body><div class="wrap">
<h1>拍照传题</h1>
<p>拍下不会的题，传到电脑上老师就开始讲。手机、儿童手表、平板都能用这个页面。</p>
<div class="tips"><b>拍得清的诀窍</b><br>· 一次只拍一道题，题目占满画面<br>· 手表像素低：靠近一点、拍大字题，整页试卷识别会差<br>· 纸面放平，避开反光和阴影</div>
<button class="big red" id="shoot">📷 拍照传题</button>
<button class="big white" id="album">从相册选图</button>
<input id="cam" type="file" accept="image/*" capture="environment" hidden>
<input id="alb" type="file" accept="image/*" hidden>
<img id="prev" alt="题目预览">
<div class="warn" id="warn"></div>
<label><input type="checkbox" id="trim" checked> 自动裁掉白边，只留题目区域</label>
<button class="big red" id="send" style="display:none">传到电脑，开始讲题 →</button>
<div class="msg" id="msg"></div>
</div><script>
var code=new URLSearchParams(location.search).get('code')||'';
var msg=document.getElementById('msg'),warn=document.getElementById('warn');
var ready=null; // {dataUrl,meta}
if(!code)msg.textContent='链接里没有配对码，请重新扫电脑上的二维码。';
document.getElementById('shoot').onclick=function(){document.getElementById('cam').click()};
document.getElementById('album').onclick=function(){document.getElementById('alb').click()};
document.getElementById('cam').onchange=function(e){handle(e.target.files[0])};
document.getElementById('alb').onchange=function(e){handle(e.target.files[0])};
document.getElementById('trim').onchange=function(){if(window.__lastFile)handle(window.__lastFile)};
// 小图增强：裁白边 -> 放大到1600宽 -> 去噪(轻模糊混合)+对比度+锐化；并估清晰度
function enhance(img){
  var W=img.naturalWidth,H=img.naturalHeight;
  var c=document.createElement('canvas');c.width=W;c.height=H;
  var x=c.getContext('2d');x.drawImage(img,0,0);
  var sx=0,sy=0,sw=W,sh=H,cropped=false;
  if(document.getElementById('trim').checked){
    try{
      var d=x.getImageData(0,0,W,H).data,minX=W,minY=H,maxX=-1,maxY=-1,step=Math.max(1,Math.floor(Math.max(W,H)/400));
      for(var yy=0;yy<H;yy+=step)for(var xx=0;xx<W;xx+=step){
        var i=(yy*W+xx)*4,lum=0.299*d[i]+0.587*d[i+1]+0.114*d[i+2];
        if(lum<205){if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(yy<minY)minY=yy;if(yy>maxY)maxY=yy}
      }
      if(maxX>minX&&maxY>minY&&((maxX-minX)<W*0.98||(maxY-minY)<H*0.98)){
        var pad=Math.round(Math.max(W,H)*0.02);
        sx=Math.max(0,minX-pad);sy=Math.max(0,minY-pad);
        sw=Math.min(W-sx,maxX-minX+pad*2);sh=Math.min(H-sy,maxY-minY+pad*2);cropped=true;
      }
    }catch(e){}
  }
  var scale=Math.min(8,Math.max(1,1600/sw));
  var ow=Math.min(2400,Math.round(sw*scale)),oh=Math.round(sh*ow/sw);
  var o=document.createElement('canvas');o.width=ow;o.height=oh;
  var ox=o.getContext('2d');ox.imageSmoothingEnabled=true;ox.imageSmoothingQuality='high';
  ox.drawImage(c,sx,sy,sw,sh,0,0,ow,oh);
  var blurVar=999;
  try{
    var id=ox.getImageData(0,0,ow,oh),px=id.data,src=new Uint8ClampedArray(px);
    // 清晰度估计：灰度拉普拉斯方差（小图先放大后测，阈值偏宽松）
    var gw=Math.min(320,ow),gh=Math.max(1,Math.round(oh*gw/ow)),gray=new Float32Array(gw*gh);
    for(var gy=0;gy<gh;gy++)for(var gx=0;gx<gw;gx++){
      var si=(Math.floor(gy*oh/gh)*ow+Math.floor(gx*ow/gw))*4;
      gray[gy*gw+gx]=0.299*src[si]+0.587*src[si+1]+0.114*src[si+2];
    }
    var mean=0,n=0,vals=[];
    for(var ly=1;ly<gh-1;ly++)for(var lx=1;lx<gw-1;lx++){
      var v=gray[(ly-1)*gw+lx]+gray[(ly+1)*gw+lx]+gray[ly*gw+lx-1]+gray[ly*gw+lx+1]-4*gray[ly*gw+lx];
      vals.push(v);mean+=v;n++;
    }
    mean/=Math.max(1,n);var vv=0;for(var k=0;k<vals.length;k++)vv+=(vals[k]-mean)*(vals[k]-mean);
    blurVar=n?vv/n:0;
    // 去噪+对比度+锐化：3x3 轻模糊混合降噪，再 unsharp 锐化，对比度拉伸
    for(var py=0;py<oh;py++)for(var pxx=0;pxx<ow;pxx++){
      var idx=(py*ow+pxx)*4;
      for(var ch=0;ch<3;ch++){
        var center=src[idx+ch],sum=0,cnt=0;
        for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){
          var nx=pxx+dx,ny=py+dy;if(nx<0||ny<0||nx>=ow||ny>=oh)continue;
          sum+=src[(ny*ow+nx)*4+ch];cnt++;
        }
        var blurred=sum/cnt;
        var denoised=center*0.65+blurred*0.35;
        var sharp=denoised+(denoised-blurred)*1.1;
        px[idx+ch]=Math.max(0,Math.min(255,(sharp-128)*1.14+128));
      }
    }
    ox.putImageData(id,0,0);
  }catch(e){}
  var lowClear=(W<800||blurVar<60);
  return {dataUrl:o.toDataURL('image/jpeg',0.88),
    meta:{origWidth:W,origHeight:H,width:ow,height:oh,enhanced:true,cropped:cropped,
      blurVar:Math.round(blurVar),lowClear:lowClear}};
}
function handle(file){
  if(!file)return;window.__lastFile=file;
  var url=URL.createObjectURL(file),img=new Image();
  img.onload=function(){
    ready=enhance(img);
    var prev=document.getElementById('prev');prev.src=ready.dataUrl;prev.style.display='block';
    document.getElementById('send').style.display='block';
    if(ready.meta.lowClear){
      warn.style.display='block';
      warn.innerHTML='<b>这张图偏小/偏糊</b>（原图 '+ready.meta.origWidth+'×'+ready.meta.origHeight+'）。已自动放大增强，但识别可能出错。建议靠近重拍一道大字题；也可以就这样传，电脑上识别文字能改对再讲。';
    }else warn.style.display='none';
    msg.textContent='已放大增强（'+ready.meta.origWidth+'×'+ready.meta.origHeight+' → '+ready.meta.width+'×'+ready.meta.height+'），确认题目在画面里就点传到电脑。';
  };
  img.onerror=function(){msg.textContent='图片读不出来，换一张再拍。'};
  img.src=url;
}
document.getElementById('send').onclick=function(){
  if(!ready||!code)return;
  var btn=this;btn.disabled=true;msg.textContent='正在传到电脑…';
  fetch('/pair/upload',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({code:code,image:ready.dataUrl,meta:ready.meta})})
  .then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})})
  .then(function(res){
    if(res.ok){msg.textContent='✅ 已传到电脑，看电脑屏幕，老师开始讲了。这个码已失效，再传题请重新扫码。';btn.style.display='none'}
    else{btn.disabled=false;msg.textContent='没传上：'+(res.d.error||'请重新扫电脑上的二维码再试')}
  }).catch(function(){btn.disabled=false;msg.textContent='网络不通，没传上。连上网再点一次。'});
};
</script></body></html>`;
}

export function createRelayServer(opts = {}) {
  const apiKey = opts.apiKey ?? process.env.DEEPSEEK_API_KEY;
  const fetchImpl = opts.fetchImpl;
  const model = opts.model ?? process.env.DEEPSEEK_MODEL ?? DEFAULT_MODEL;
  const inviteCodes = parseInviteCodes(opts.inviteCodes ?? process.env.INVITE_CODES);
  const envQuota = Number(process.env.INITIAL_QUOTA);
  const initialQuota = opts.initialQuota
    ?? (process.env.INITIAL_QUOTA && Number.isFinite(envQuota)
      ? Math.max(0, Math.floor(envQuota)) : 100);
  const requireAuth = opts.requireAuth
    ?? (process.env.REQUIRE_AUTH === 'true'
      || Boolean(opts.dataFile || opts.inviteCodes || opts.initialQuota !== undefined));
  const corsOrigin = opts.corsOrigin ?? process.env.CORS_ORIGIN ?? '*';
  const tokenTtlMs = (Number(process.env.TOKEN_TTL_DAYS) || 30) * 24 * 3600 * 1000;
  const store = createStore(opts.dataFile);
  const pending = new Map(); // username -> 在途讲题数，防并发透支额度
  const pairTtlMs = opts.pairTtlMs ?? (Number(process.env.PAIR_TTL_SEC) || 300) * 1000;
  const pairHoldMs = opts.pairHoldMs ?? 600_000;
  const pairs = new Map(); // pairId -> {codeHash, username, expiresAt, status, image, meta, holdUntil}
  const sweepPairs = () => {
    const now = Date.now();
    for (const [id, pr] of pairs) {
      if ((pr.status === 'waiting' && pr.expiresAt < now)
        || (pr.status === 'received' && pr.holdUntil < now)) pairs.delete(id);
    }
  };
  let dummyHash = null; // 登录防枚举的占位哈希，懒生成

  // 简单固定窗口限流：auth 按 IP，tutor 按用户（无用户时按 IP）
  const rl = { windowMs: 60_000, auth: 20, tutor: 30, pair: 30, upload: 20, ...(opts.rateLimits ?? {}) };
  const buckets = new Map();
  function rateLimited(key, max) {
    const now = Date.now();
    let b = buckets.get(key);
    if (!b || now - b.start >= rl.windowMs) { b = { start: now, count: 0 }; buckets.set(key, b); }
    b.count += 1;
    if (buckets.size > 10_000) { // 防内存膨胀：清过期桶
      for (const [k, v] of buckets) if (now - v.start >= rl.windowMs) buckets.delete(k);
    }
    return b.count > max ? Math.max(1, Math.ceil((b.start + rl.windowMs - now) / 1000)) : 0;
  }

  function issueToken(user) {
    const token = crypto.randomBytes(32).toString('base64url');
    store.data.tokens[hashToken(token)] = {
      username: user.username, createdAt: Date.now(), expiresAt: Date.now() + tokenTtlMs,
    };
    return token;
  }

  function authenticate(req) {
    const m = /^Bearer\s+(.+)$/i.exec(req.headers.authorization ?? '');
    if (!m) return null;
    const rec = store.data.tokens[hashToken(m[1].trim())];
    if (!rec || rec.expiresAt < Date.now()) return null;
    return store.data.users[rec.username] ?? null;
  }

  async function readJson(req) {
    const declared = Number(req.headers['content-length']);
    if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
      const e = new Error('请求体过大');
      e.statusCode = 413;
      throw e;
    }
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        const e = new Error('请求体过大');
        e.statusCode = 413;
        throw e;
      }
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    if (!raw) return {};
    try { return JSON.parse(raw); } catch {
      const e = new Error('请求体不是合法 JSON');
      e.statusCode = 400;
      throw e;
    }
  }

  return http.createServer(async (req, res) => {
    const send = (code, obj, headers = {}) => {
      res.writeHead(code, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        ...headers,
      });
      res.end(obj === undefined ? undefined : JSON.stringify(obj));
    };
    const fail = (code, message, headers) => send(code, { error: message }, headers);
    const ip = req.socket.remoteAddress ?? 'unknown';
    const { pathname } = new URL(req.url, 'http://localhost');

    try {
      if (req.method === 'OPTIONS') return send(204, undefined);

      if (req.method === 'GET' && pathname === '/health') {
        return send(200, { ok: true, model });
      }

      if (req.method === 'POST' && pathname === '/auth/register') {
        const retry = rateLimited(`auth:${ip}`, rl.auth);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const { username, inviteCode, password, stage, grade } = await readJson(req);
        if (typeof username !== 'string' || !USERNAME_RE.test(username.trim())) {
          return fail(400, '用户名需为 2-32 位中文/字母/数字/下划线/连字符');
        }
        if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
          return fail(400, '密码需为 6-128 位');
        }
        if (!inviteCodeOk(inviteCode, inviteCodes)) return fail(403, '邀请码不正确');
        const name = username.trim();
        if (store.data.users[name]) return fail(409, '用户名已被注册');
        const user = {
          username: name,
          stage: typeof stage === 'string' ? stage.slice(0, 20) : '',
          grade: typeof grade === 'string' ? grade.slice(0, 20) : '',
          passwordHash: hashPassword(password),
          quota: initialQuota, used: 0, createdAt: Date.now(),
        };
        store.data.users[name] = user;
        const token = issueToken(user);
        try { store.save(); } catch {
          delete store.data.users[name];
          delete store.data.tokens[hashToken(token)];
          return fail(500, '服务器保存失败，请稍后再试');
        }
        return send(200, { token, user: publicUser(user), quota: user.quota });
      }

      if (req.method === 'POST' && pathname === '/auth/login') {
        const retry = rateLimited(`auth:${ip}`, rl.auth);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const { username, password } = await readJson(req);
        const user = typeof username === 'string' ? store.data.users[username.trim()] : undefined;
        // 用户不存在也走一遍 scrypt，避免靠响应时间枚举用户名
        dummyHash ??= hashPassword('dummy-password');
        const ok = user
          ? verifyPassword(password ?? '', user.passwordHash)
          : (verifyPassword(password ?? '', dummyHash), false);
        if (!ok) return fail(401, '用户名或密码不正确');
        const token = issueToken(user);
        try { store.save(); } catch {
          delete store.data.tokens[hashToken(token)];
          return fail(500, '服务器保存失败，请稍后再试');
        }
        return send(200, { token, user: publicUser(user), quota: user.quota });
      }

      if (req.method === 'GET' && pathname === '/me') {
        const user = authenticate(req);
        if (!user) return fail(401, '未登录或登录已过期');
        return send(200, { user: publicUser(user), quota: user.quota, used: user.used });
      }

      if (req.method === 'POST' && pathname === '/tutor') {
        const hasToken = /^Bearer\s+/i.test(req.headers.authorization ?? '');
        const user = authenticate(req);
        if (hasToken && !user) return fail(401, '登录已过期，请重新登录');
        if (!user && requireAuth) return fail(401, '请先登录');
        const retry = rateLimited(`tutor:${user?.username ?? ip}`, rl.tutor);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        if (!apiKey && !fetchImpl) return fail(500, '服务器未配置 DEEPSEEK_API_KEY');
        const input = await readJson(req);
        if (!input || typeof input !== 'object' || Array.isArray(input)) {
          return fail(400, '请求体必须是 JSON 对象');
        }
        const messages = buildTutorMessages(input); // mode/图片非法 400，不扣额度不调上游
        if (user) {
          const available = user.quota - (pending.get(user.username) ?? 0);
          if (available <= 0) {
            return send(402, { error: '额度不足，请联系老师充值', quotaLeft: 0, quota: 0 });
          }
          pending.set(user.username, (pending.get(user.username) ?? 0) + 1);
        }
        try {
          const result = await callDeepSeek(input, { apiKey, fetchImpl, model, messages });
          if (user) { // 上游成功才扣 1 轮
            user.quota -= 1;
            user.used += 1;
            try { store.save(); } catch { console.error('额度持久化失败（内存中已扣）'); }
          }
          const quotaLeft = user ? user.quota : null;
          return send(200, { ...result, quotaLeft, quota: quotaLeft });
        } finally {
          if (user) pending.set(user.username, Math.max(0, (pending.get(user.username) ?? 1) - 1));
        }
      }


      if (req.method === 'POST' && pathname === '/pair/create') {
        const hasToken = /^Bearer\s+/i.test(req.headers.authorization ?? '');
        const user = authenticate(req);
        if (hasToken && !user) return fail(401, '登录已过期，请重新登录');
        if (!user && requireAuth) return fail(401, '请先登录');
        const retry = rateLimited(`pair:${user?.username ?? ip}`, rl.pair);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        await readJson(req).catch(() => ({})); // 容忍空 body
        sweepPairs();
        const code = makePairCode();
        const pairId = crypto.randomBytes(32).toString('base64url');
        const expiresAt = Date.now() + pairTtlMs;
        pairs.set(pairId, {
          codeHash: hashToken(code), username: user?.username ?? null,
          expiresAt, status: 'waiting', image: null, meta: null, holdUntil: 0,
        });
        return send(200, {
          pairId, code, uploadPath: `/upload?code=${code}`,
          expiresAt, ttlSec: Math.round(pairTtlMs / 1000),
        });
      }

      if (req.method === 'GET' && pathname === '/upload') {
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        });
        return res.end(uploadPageHtml());
      }

      if (req.method === 'POST' && pathname === '/pair/upload') {
        const retry = rateLimited(`upload:${ip}`, rl.upload);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const body = await readJson(req);
        const code = normalizePairCode(body?.code);
        if (!code) return fail(400, '缺少配对码，请重新扫电脑上的二维码');
        sweepPairs();
        const codeHash = Buffer.from(hashToken(code));
        let found = null;
        for (const pr of pairs.values()) {
          if (!pr.codeHash) continue;
          const want = Buffer.from(pr.codeHash);
          if (want.length === codeHash.length && crypto.timingSafeEqual(want, codeHash)) found = pr;
        }
        if (!found) return fail(410, '配对码已失效或不存在，请重新扫电脑上的二维码');
        if (found.status !== 'waiting') return fail(409, '这个码已经用过了，请重新扫码');
        if (found.expiresAt < Date.now()) return fail(410, '配对码已过期，请重新扫电脑上的二维码');
        validateImageDataUri(body.image); // 非法图片 400，码不消耗
        found.image = body.image;
        found.meta = (body.meta && typeof body.meta === 'object' && !Array.isArray(body.meta))
          ? {
            origWidth: Number(body.meta.origWidth) || null,
            origHeight: Number(body.meta.origHeight) || null,
            width: Number(body.meta.width) || null,
            height: Number(body.meta.height) || null,
            enhanced: !!body.meta.enhanced, cropped: !!body.meta.cropped,
            lowClear: !!body.meta.lowClear,
            blurVar: Number.isFinite(Number(body.meta.blurVar)) ? Number(body.meta.blurVar) : null,
          } : null;
        found.status = 'received';
        found.codeHash = null; // 一次性：用完即烧
        found.holdUntil = Date.now() + pairHoldMs;
        return send(200, { ok: true });
      }

      if (req.method === 'GET' && pathname === '/pair/poll') {
        const pairId = new URL(req.url, 'http://localhost').searchParams.get('pairId') ?? '';
        const pr = pairs.get(pairId);
        if (!pr) return send(200, { status: 'expired' });
        const user = authenticate(req);
        if (pr.username && (!user || user.username !== pr.username)) {
          return fail(403, '这个配对不属于当前账号');
        }
        if (!user && requireAuth && !pr.username) return fail(401, '请先登录');
        if (pr.status === 'waiting') {
          if (pr.expiresAt < Date.now()) { pairs.delete(pairId); return send(200, { status: 'expired' }); }
          return send(200, { status: 'waiting', expiresAt: pr.expiresAt });
        }
        if (pr.holdUntil < Date.now()) { pairs.delete(pairId); return send(200, { status: 'expired' }); }
        const out = { status: 'received', image: pr.image, meta: pr.meta };
        pairs.delete(pairId); // 图片只交付一次，取走即删
        return send(200, out);
      }

      return fail(404, 'not found');
    } catch (e) {
      if (e.statusCode) return fail(e.statusCode, String(e.message || e));
      // 未预期错误只记服务端日志，不把内部细节（路径/上游信息）回给客户端。
      console.error('relay 未预期错误:', e);
      return fail(502, '服务器内部错误，请稍后再试');
    }
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const port = Number(process.env.PORT) || 8787;
  const dataFile = process.env.DATA_FILE
    || path.join(path.dirname(fileURLToPath(import.meta.url)), 'data.json');
  if (process.env.INVITE_CODES === undefined) {
    console.warn('警告：未设置 INVITE_CODES，正在使用本地演示邀请码，生产环境必须设置 INVITE_CODES');
  }
  if (!process.env.DEEPSEEK_API_KEY) {
    console.warn('警告：未设置 DEEPSEEK_API_KEY，/tutor 将返回 500');
  }
  createRelayServer({ dataFile, requireAuth: true })
    .listen(port, () => console.log(`tutor relay on :${port}（鉴权已开启，数据文件 ${dataFile}）`));
}
