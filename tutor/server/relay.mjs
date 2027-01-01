// 自有服务器中转：AI私教程序 -> 本服务 -> 模型厂商。免费使用，凭邀请码注册，一人一码。
// 多模型自动切换：免费优先（Gemini -> 豆包 -> 通义 -> 百度 -> 腾讯 ->
// Groq -> SambaNova -> 魔搭 -> OpenRouter -> NVIDIA -> Cohere -> 智谱 ->
// Cerebras试用 -> Cloudflare -> HuggingFace -> 硅基流动），全部免费的限流/
// 额度用完/报错后最后才用付费 DeepSeek。
// 模型密钥只从服务器环境变量读，绝不进 U盘、绝不硬编码、绝不记录日志。
//
// 接口：
//   GET  /health          -> {ok:true, model}（浅检查，向后兼容）
//   GET  /health?deep=1   -> 深度检查（亦可 /health/deep）：数据文件可写/完整性、
//                         磁盘余量、模型与邀请码是否已配置、是否强制鉴权；
//                         不调模型、不回路径/用户数。任一关键项失败返回 503。
//                         生产经 Caddy 时应只允许本机监控访问（见 server/deploy/）。
//   POST /auth/register   {username, inviteCode, password, stage?, grade?}
//                         -> {token, user:{username,stage,grade}, quota}
//   POST /auth/login      {username, password} -> {token, user, quota}
//   GET  /me              (Bearer token) -> {user, quota, used, quotaInfo, usage}
//   GET  /payment/info    -> 免费说明（不收费、无套餐无收款码）
//   POST /admin/invites/generate (x-admin-token) {count,quota?,days?}
//                         -> 批量生成一次性邀请码（一人一码，明文只回这一次）
//   GET  /admin/invites/status (x-admin-token) -> 邀请码总数/已用/未用（不回码）
//   POST /quota/redeem    (Bearer token) {code} -> 兑换码加额度/延到期
//   POST /admin/grant     (x-admin-token) {username, quota, days} -> 人工补额度（免费）
//   POST /admin/order/confirm (x-admin-token) {orderId} -> 确认订单并发额度
//   POST /pair/create     (Bearer token) -> {pairId, code, uploadPath, expiresAt, ttlSec}
//                         通用扫码传题：电脑生成一次性配对码（默认5分钟过期），
//                         二维码内容 = 服务器地址 + uploadPath，手机/儿童手表/平板
//                         扫码打开上传页拍照传题；码用一次即失效。
//   GET  /upload?code=... 扫码打开的上传页（免登录，靠一次性配对码；含小图
//                         放大增强/锐化去噪/自动裁白边/低清提示，见页面内脚本）
//   POST /pair/upload     {code, image, meta?} -> {ok:true}（码一次性，过期410）
//   GET  /pair/poll?pairId=... (Bearer token) -> {status:'waiting'|'received'|'expired',
//                         image?, meta?} 图片只交付一次，取走即删。
//   POST /generate        六项目生成引擎（classroom_outline/classroom_scenes/
//                         animation/story_text/story_art/lingo_turn/kb_answer/
//                         review_gen），成功扣1轮，无预置内容
//   GET  /brain           知识库目录+三层记忆+复习卡+掌握度（按账号）
//   POST /brain/doc       导入资料切块索引；/brain/doc/delete 删除
//   POST /brain/search    检索资料片段；/brain/sync 同步记忆
//   POST /tts             (Bearer token) {text} -> audio/mpeg（Speechify 听澜
//                         tinglan / simba-3.5）；未配置 SPEECHIFY_API_KEY 时
//                         503 {fallback:'local'}，客户端明示回退本地语音。
//   GET  /models          (Bearer token) 模型列表+本人选择（只回是否已填，
//                         绝不回显任何 API 密钥）
//   POST /models/pref     {mode:'auto'|'provider', providerId?} 选自动切换或指定一家
//   POST /models/key      {providerId, apiKey, model?, url?} 本机填自己的 API
//                         （AES-256-GCM 加密存账号，url 仅 Cloudflare 且限官方域名）
//   POST /models/key/delete {providerId} 删除自己的 API
//   POST /models/key-pair/create (Bearer token) -> 扫码填 API 一次性配对码
//   GET  /fill-key?code=... 手机扫码打开的填 API 页（免登录靠一次性码）
//   POST /models/key-pair/submit {code, providerId, apiKey, model?, url?}
//   GET  /models/key-pair/poll?pairId=... (Bearer token) waiting|done|expired
//   POST /tutor           (Bearer token) {question?, image?, studentAnswer?, history?,
//                         grade?, subject?, mode?:'tutor'|'interrupt'|'deepdive'|'paper'|'check', context?}
//                         -> {recognizedQuestion, say, boardCommands, nodeRefs,
//                             expectAnswer, done, usage, latencyMs, quotaLeft}
//
// 配置（环境变量）：
//   多模型（至少配一个；配了几个就按免费优先顺序自动切换，DeepSeek 永远最后）：
//   GEMINI_API_KEY    Gemini 免费档（Google AI Studio 创建，不绑卡才是
//                     免费档；GEMINI_MODEL 默认 gemini-3.6-flash，看图同模型）
//   ARK_API_KEY       豆包（火山方舟）密钥；先在控制台开通模型并领免费
//                     额度/协作奖励（DOUBAO_MODEL 默认 doubao-seed-2-2-turbo-
//                     261215，看图同模型；额度规则以控制台为准）
//   DASHSCOPE_API_KEY 通义千问（阿里云百炼）密钥，用新人免费额度；务必在
//                     百炼控制台打开「用完即停」，否则额度用完会转按量付费
//                     （QWEN_MODEL 默认 qwen3.8-flash，看图同模型）
//   QIANFAN_API_KEY   百度千帆（文心）V2 密钥，用新人免费额度；额度用完
//                     前在控制台关按量/设预算（BAIDU_MODEL 默认
//                     ernie-5.5-flash-preview，纯文字，看图自动跳过）
//   TOKENHUB_API_KEY  腾讯 TokenHub（混元）密钥，用新人每模型免费额度；
//                     在控制台给 Key 设额度上限防转付费（TENCENT_MODEL
//                     默认 hy4-flash，纯文字，看图自动跳过）
//   GROQ_API_KEY      Groq 免费档（console.groq.com 创建，免卡；
//                     GROQ_MODEL 默认 openai/gpt-oss-120b，纯文字跳过看图）
//   SAMBANOVA_API_KEY SambaNova 免费档（cloud.sambanova.ai 创建，免卡，
//                     约20次/天；SAMBANOVA_MODEL 默认 gpt-oss-120b，纯文字）
//   MODELSCOPE_API_KEY 魔搭 API-Inference 令牌（须绑实名阿里云、每日领
//                     魔粒；MODELSCOPE_MODEL 默认
//                     deepseek-ai/DeepSeek-V4.1-Flash-1017，模型ID须照抄
//                     模型页完整ID，纯文字跳过看图）
//   OPENROUTER_API_KEY OpenRouter 免费模型（:free / openrouter/free，
//                     20次/分、50次/天；OPENROUTER_MODEL 默认
//                     openrouter/free，看图同模型。切勿把模型改成付费款）
//   NVIDIA_API_KEY    NVIDIA NIM 免费端点（build.nvidia.com 创建；
//                     NVIDIA_MODEL 默认 meta/llama-3.3-70b-instruct，
//                     纯文字跳过看图；免费端点为原型用途）
//   ZHIPU_API_KEY     智谱密钥，用免费模型（GLM_MODEL 默认 glm-4-flash，
//                     看图 GLM_VISION_MODEL 默认 glm-4v-flash）
//   COHERE_API_KEY    Cohere 试用密钥（免卡，约1000次/月、非生产用途；
//                     COHERE_MODEL 默认 command-a-plus-05-2026，看图同模型）
//   CEREBRAS_API_KEY  Cerebras 试用额度（须绑支付方式、$5/30天，不是
//                     长期免费，不想绑卡就别配；CEREBRAS_MODEL 默认
//                     gpt-oss-120b，纯文字跳过看图）
//   CLOUDFLARE_API_KEY + CLOUDFLARE_AI_URL Cloudflare Workers AI 免费档
//                     （每日免费 Neurons；URL 须自己拼账号ID：
//                     https://api.cloudflare.com/client/v4/accounts/<账号ID>
//                     /ai/v1/chat/completions；CLOUDFLARE_MODEL 默认
//                     @cf/meta/llama-3.3-70b-instruct-fp8-fast，纯文字）
//   HF_TOKEN          Hugging Face 推理额度（每月少量免费额度；HF_MODEL
//                     默认 meta-llama/Llama-3.3-70B-Instruct，纯文字）
//   SILICONFLOW_API_KEY 硅基流动密钥（须实名），只用标价免费的小模型
//                     （SILICONFLOW_MODEL 默认 Qwen/Qwen3-8B，纯文字跳过
//                     看图；切勿改成收费模型，否则会扣余额/代金券）
//   DEEPSEEK_API_KEY  DeepSeek 密钥（付费兜底，最后才用；
//                     DEEPSEEK_MODEL 默认 deepseek-flash）
//   USER_API_KEY_SECRET 用户自填 API 密钥的加密主密钥（生产务必设置并妥善
//                     保管，丢了已存密钥解不开）；未设时在 DATA_FILE 旁生成
//                     0600 权限的 .userkey-secret 文件（勿进 Git/勿随库分发）。
//   MODEL_PROVIDER_ORDER 可选，逗号分隔调整免费家顺序，如 groq,gemini；
//                     id: gemini,doubao,qwen,baidu,tencent,groq,sambanova,
//                     modelscope,openrouter,nvidia,cohere,glm,cerebras,
//                     cloudflare,huggingface,siliconflow；
//                     DeepSeek 仍强制排最后。没配密钥的家自动跳过。
//   SPEECHIFY_API_KEY Speechify 语音密钥（可选；只放服务器环境变量，
//                     绝不进 U盘/GitHub/客户端。未设置时 /tts 返回 503
//                     并明示回退本地语音，不假装云端朗读）
//   SPEECHIFY_VOICE_ID 默认 tinglan（听澜，用户已确认）
//   SPEECHIFY_MODEL   默认 simba-3.5
//   ADMIN_TOKEN        管理员口令（生成一人一码邀请码/补额度）；旧 INVITE_CODES 已作废忽略
//                     （500轮、90天到期），不带则用 INITIAL_QUOTA/QUOTA_DAYS。
//                     未设置时仅本地演示用 AI2026，生产必须设置自己的邀请码。
//   INITIAL_QUOTA     每用户初始额度（轮），默认 100；每轮成功讲题扣 1，
//                     额度不足/已到期返回 402，上游失败不扣。
//   QUOTA_DAYS        初始有效天数，默认 90；0 表示不过期。
//   REDEEM_CODES      兑换码，格式同邀请码 CODE:500:90；每账号每码限兑一次。
//   ADMIN_TOKEN       管理员令牌（人工收款后 /admin/grant 开通）；未设则禁用。
//   PAYMENT_WECHAT_QR_URL / PAYMENT_ALIPAY_QR_URL  收款码图片地址（可选；
//                     未设时客户端明示“收款码占位、尚未开通”，不假装能付）。
//   PAYMENT_CONTACT   收款/开通联系方式说明（可选，如微信号，老师自行填写）。
//   DATA_FILE         用户/额度持久化文件，默认 server/data.json（含密码
//                     scrypt 哈希与 token 哈希，不含明文）。以 .db/.sqlite/
//                     .sqlite3 结尾时改用 SQLite（WAL，Node >= 22.5 内置
//                     node:sqlite，无第三方依赖），可由 Litestream 复制；
//                     也可用 DATA_BACKEND=json|sqlite 显式指定。
//   DATA_JSON_IMPORT  仅 SQLite 且库为空时：启动时一次性导入旧 data.json
//                     （迁移用，导入后应改名留档并去掉此变量，见
//                     docs/server-selfhosted.md；也可离线跑
//                     server/migrate-data-json.mjs）
//   PORT / HOST       默认 8787 / 全部网卡；正式 VPS 经 Caddy 反代时设
//                     HOST=127.0.0.1，只让本机 Caddy 能直连中转。
//   TRUST_PROXY       =true 时按 X-Forwarded-For 首个 IP 做限流（仅当本机
//                     Caddy 是唯一入口、且中转只绑 127.0.0.1 时开启；直连
//                     公网时开启会被伪造 IP 绕过限流）
//   RATE_LIMIT_*      应用层固定窗口限流（默认每 60 秒：auth 20/IP、
//                     tutor 30/用户、pair 30/用户、upload 20/IP）：
//                     RATE_LIMIT_WINDOW_MS / _AUTH / _TUTOR / _PAIR / _UPLOAD
//   CORS_ORIGIN       默认 *（体验版跨域）；生产可收紧为自有域名
//   TOKEN_TTL_DAYS    登录 token 有效期，默认 30 天
//   PAIR_TTL_SEC      扫码配对码有效期（秒），默认 300；上传后图片在服务器
//                     内存保留待电脑取走的时长默认 600 秒，取走即删、不落盘。
//
// 运行：GEMINI_API_KEY=... ARK_API_KEY=... GROQ_API_KEY=...
//   DEEPSEEK_API_KEY=... INVITE_CODES=... node server/relay.mjs
//   （免费家密钥有哪个配哪个，没配的自动跳过；全不配只剩 DeepSeek）
// 正式启动（node server/relay.mjs）强制鉴权；以旧签名 createRelayServer({apiKey,
// fetchImpl}) 直接调用（不传 dataFile/inviteCodes/initialQuota）是本地演示/旧测试
// 兼容模式，/tutor 不带 token 也可调用——生产部署不要这样用。
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import zlib from 'node:zlib';
import {
  VENDOR_MODULES, openmaicPrompt, formatAgentsForPrompt, srsNext,
  lingoSystem, visualSkill, deeptutorMastery, storycraftPrompt, manimCharter,
} from './vendor-bridge.mjs';

export const DEFAULT_MODEL = 'deepseek-flash';

// ---------- 多模型自动切换：免费优先，DeepSeek 最后 ----------
// 顺序理由：会过期/按日刷新的免费额度先用（Gemini 按日限流、豆包每日
// 免费额度、通义/百度/腾讯新人额度），再用长期免费档（Groq/OpenRouter/
// NVIDIA/智谱），硅基流动免费小模型最弱放免费组最后；DeepSeek 付费兜底。
// 各家都走 OpenAI 兼容 chat/completions，切换只换地址/密钥/模型名。
// vision:false 的是纯文字免费模型，看图题自动跳过不浪费一次失败调用。
// 没配密钥的家自动跳过；某家限流(429)/额度用完(402 等)/报错/超时/返回
// 空或 JSON 坏了，就自动换下一家并冷却（DeepSeek 兜底不受冷却阻挡，
// 且免费家超时预算给它预留时间，不让它没时间答）。
export const MODEL_PROVIDERS = [
  {
    id: 'gemini', label: 'Gemini（免费档）', free: true,
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    keyEnvs: ['GEMINI_API_KEY', 'GOOGLE_API_KEY'],
    modelEnv: 'GEMINI_MODEL', defaultModel: 'gemini-3.6-flash',
    visionModelEnv: 'GEMINI_VISION_MODEL',
  },
  {
    id: 'doubao', label: '豆包（火山方舟免费额度）', free: true,
    url: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
    keyEnvs: ['ARK_API_KEY', 'DOUBAO_API_KEY', 'VOLCENGINE_API_KEY'],
    modelEnv: 'DOUBAO_MODEL', defaultModel: 'doubao-seed-2-2-turbo-261215',
    visionModelEnv: 'DOUBAO_VISION_MODEL',
    extraBody: { thinking: { type: 'disabled' } }, // 关深度思考，直出 JSON
  },
  {
    id: 'qwen', label: '通义千问（免费额度）', free: true,
    url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    keyEnvs: ['DASHSCOPE_API_KEY', 'QWEN_API_KEY'],
    modelEnv: 'QWEN_MODEL', defaultModel: 'qwen3.8-flash',
    visionModelEnv: 'QWEN_VISION_MODEL',
    // 关思考模式：讲题要结构化 JSON 直出，思考只会吃输出额度拖慢速度
    extraBody: { enable_thinking: false },
  },
  {
    id: 'baidu', label: '百度文心（千帆免费额度）', free: true, vision: false,
    url: 'https://qianfan.baidubce.com/v2/chat/completions',
    keyEnvs: ['QIANFAN_API_KEY', 'BAIDU_API_KEY', 'ERNIE_API_KEY'],
    modelEnv: 'BAIDU_MODEL', defaultModel: 'ernie-5.5-flash-preview',
    visionModelEnv: 'BAIDU_VISION_MODEL',
  },
  {
    id: 'tencent', label: '腾讯混元（TokenHub免费额度）', free: true, vision: false,
    url: 'https://tokenhub.tencentmaas.com/v1/chat/completions',
    keyEnvs: ['TOKENHUB_API_KEY', 'TENCENT_API_KEY', 'HUNYUAN_API_KEY'],
    modelEnv: 'TENCENT_MODEL', defaultModel: 'hy4-flash',
    visionModelEnv: 'TENCENT_VISION_MODEL',
  },
  {
    id: 'groq', label: 'Groq（免费档）', free: true, vision: false,
    url: 'https://api.groq.com/openai/v1/chat/completions',
    keyEnvs: ['GROQ_API_KEY'],
    modelEnv: 'GROQ_MODEL', defaultModel: 'openai/gpt-oss-120b',
    visionModelEnv: 'GROQ_VISION_MODEL',
    maxOutputTokens: 3000, // 免费档每分钟 token 上限低，输出别开太大
  },
  {
    id: 'sambanova', label: 'SambaNova（免费档）', free: true, vision: false,
    url: 'https://api.sambanova.ai/v1/chat/completions',
    keyEnvs: ['SAMBANOVA_API_KEY'],
    modelEnv: 'SAMBANOVA_MODEL', defaultModel: 'gpt-oss-120b',
    visionModelEnv: 'SAMBANOVA_VISION_MODEL',
  },
  {
    id: 'modelscope', label: '魔搭 ModelScope（每日免费额度）', free: true, vision: false,
    url: 'https://api-inference.modelscope.cn/v1/chat/completions',
    keyEnvs: ['MODELSCOPE_API_KEY', 'MODELSCOPE_TOKEN'],
    modelEnv: 'MODELSCOPE_MODEL', defaultModel: 'deepseek-ai/DeepSeek-V4.1-Flash-1017',
    visionModelEnv: 'MODELSCOPE_VISION_MODEL',
  },
  {
    id: 'openrouter', label: 'OpenRouter（免费模型）', free: true,
    url: 'https://openrouter.ai/api/v1/chat/completions',
    keyEnvs: ['OPENROUTER_API_KEY'],
    modelEnv: 'OPENROUTER_MODEL', defaultModel: 'openrouter/free',
    visionModelEnv: 'OPENROUTER_VISION_MODEL',
  },
  {
    id: 'nvidia', label: 'NVIDIA NIM（免费端点）', free: true, vision: false,
    url: 'https://integrate.api.nvidia.com/v1/chat/completions',
    keyEnvs: ['NVIDIA_API_KEY', 'NIM_API_KEY'],
    modelEnv: 'NVIDIA_MODEL', defaultModel: 'meta/llama-3.3-70b-instruct',
    visionModelEnv: 'NVIDIA_VISION_MODEL',
  },
  {
    id: 'cohere', label: 'Cohere（试用密钥）', free: true,
    url: 'https://api.cohere.ai/compatibility/v1/chat/completions',
    keyEnvs: ['COHERE_API_KEY'],
    modelEnv: 'COHERE_MODEL', defaultModel: 'command-a-plus-05-2026',
    visionModelEnv: 'COHERE_VISION_MODEL',
  },
  {
    id: 'glm', label: '智谱 GLM（免费模型）', free: true,
    url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    keyEnvs: ['ZHIPU_API_KEY', 'GLM_API_KEY', 'BIGMODEL_API_KEY'],
    modelEnv: 'GLM_MODEL', defaultModel: 'glm-4-flash',
    visionModelEnv: 'GLM_VISION_MODEL', defaultVisionModel: 'glm-4v-flash',
    maxOutputTokens: 4096, // 免费 Flash 输出上限，超了整请求会被拒
  },
  {
    id: 'cerebras', label: 'Cerebras（试用额度）', free: true, vision: false,
    url: 'https://api.cerebras.ai/v1/chat/completions',
    keyEnvs: ['CEREBRAS_API_KEY'],
    modelEnv: 'CEREBRAS_MODEL', defaultModel: 'gpt-oss-120b',
    visionModelEnv: 'CEREBRAS_VISION_MODEL',
  },
  {
    id: 'cloudflare', label: 'Cloudflare Workers AI（免费档）', free: true, vision: false,
    url: '', urlEnv: 'CLOUDFLARE_AI_URL', // 地址含账号ID，须用环境变量给全
    keyEnvs: ['CLOUDFLARE_API_KEY', 'CF_API_TOKEN'],
    modelEnv: 'CLOUDFLARE_MODEL', defaultModel: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    visionModelEnv: 'CLOUDFLARE_VISION_MODEL',
  },
  {
    id: 'huggingface', label: 'Hugging Face（免费额度）', free: true, vision: false,
    url: 'https://router.huggingface.co/v1/chat/completions',
    keyEnvs: ['HF_TOKEN', 'HUGGINGFACE_API_KEY'],
    modelEnv: 'HF_MODEL', defaultModel: 'meta-llama/Llama-3.3-70B-Instruct',
    visionModelEnv: 'HF_VISION_MODEL',
  },
  {
    id: 'siliconflow', label: '硅基流动（免费小模型）', free: true, vision: false,
    url: 'https://api.siliconflow.cn/v1/chat/completions',
    keyEnvs: ['SILICONFLOW_API_KEY', 'SILICON_FLOW_API_KEY'],
    modelEnv: 'SILICONFLOW_MODEL', defaultModel: 'Qwen/Qwen3-8B',
    visionModelEnv: 'SILICONFLOW_VISION_MODEL',
    extraBody: { enable_thinking: false },
  },
  {
    id: 'deepseek', label: 'DeepSeek（付费兜底）', free: false,
    url: 'https://api.deepseek.com/chat/completions',
    keyEnvs: ['DEEPSEEK_API_KEY'],
    modelEnv: 'DEEPSEEK_MODEL', defaultModel: DEFAULT_MODEL,
    visionModelEnv: 'DEEPSEEK_VISION_MODEL',
  },
];

/**
 * 按环境变量/注入项组装供应商链（只组装，不发请求）。
 * opts.apiKey/opts.model 是旧签名（= DeepSeek）；opts.providerKeys /
 * opts.providerModels 可按 id 注入（测试用）。返回项含 apiKey，
 * 对外展示前必须用 router.status() 脱敏，绝不把 apiKey 回给客户端。
 */
export function buildModelProviders(opts = {}) {
  const env = opts.env ?? process.env;
  const byId = new Map(MODEL_PROVIDERS.map((d) => [d.id, d]));
  let order = MODEL_PROVIDERS.map((d) => d.id);
  const orderRaw = opts.providerOrder ?? env.MODEL_PROVIDER_ORDER;
  if (orderRaw) {
    const wanted = String(orderRaw).split(',').map((s) => s.trim().toLowerCase())
      .filter((id, i, a) => byId.has(id) && a.indexOf(id) === i);
    // 未点名的免费家按默认顺序补在后面；DeepSeek 强制最后，不许排前面
    order = [...wanted.filter((id) => id !== 'deepseek'),
      ...order.filter((id) => id !== 'deepseek' && !wanted.includes(id)),
      'deepseek'];
  }
  return order.map((id) => {
    const def = byId.get(id);
    const keyFromEnv = def.keyEnvs.map((n) => env[n]).find((v) => v);
    const apiKey = opts.providerKeys?.[id]
      ?? (id === 'deepseek' ? (opts.apiKey ?? keyFromEnv) : keyFromEnv)
      ?? '';
    const model = opts.providerModels?.[id]
      ?? (id === 'deepseek' ? opts.model : undefined)
      ?? env[def.modelEnv] ?? def.defaultModel;
    const visionModel = opts.providerVisionModels?.[id]
      ?? env[def.visionModelEnv] ?? def.defaultVisionModel ?? model;
    const url = (def.urlEnv && env[def.urlEnv]) || def.url;
    return { ...def, url, apiKey, model, visionModel,
      configured: Boolean(apiKey && url) };
  });
}

const QUOTA_RE = /quota|insufficient|balance|exhaust|额度|余额|用完|欠费|resource_exhausted/i;

function cooldownMsFor(status, bodyText, retryAfter) {
  const ra = Number(retryAfter);
  if (Number.isFinite(ra) && ra > 0) return Math.min(ra * 1000, 24 * 3600_000);
  const raDate = Date.parse(retryAfter ?? '');
  if (Number.isFinite(raDate) && raDate > Date.now()) {
    return Math.min(raDate - Date.now(), 24 * 3600_000);
  }
  if (status === 402 || QUOTA_RE.test(bodyText ?? '')) return 30 * 60_000; // 额度用完：半小时后再试
  if (status === 429) return 60_000; // 限流：一分钟后再试
  if (status === 401 || status === 403 || status === 404) return 10 * 60_000; // 密钥/模型名问题
  if (status >= 500) return 30_000;
  return 0; // 其余 4xx 多半是请求本身问题，换一家试但不冷却
}

/**
 * 供应商路由器：按链顺序逐家调用，成功即返回；失败自动换下一家。
 * call({messages, maxTokens, temperature, timeoutMs, perAttemptMs,
 *       needsVision, parse}) -> {result, usage, provider, model,
 *       attempts, latencyMs}。parse(content) 抛错也算这家失败、换下一家。
 * 全部失败抛 502，message 只列各家状态码，不含密钥和上游原文。
 */
export function createModelRouter(providers, { fetchImpl = fetch, now = Date.now } = {}) {
  const state = new Map(providers.map((p) => [p.id, { cooldownUntil: 0, lastStatus: null }]));
  const usable = providers.filter((p) => p.configured);
  return {
    providers,
    configured: usable.length > 0,
    /** 脱敏状态（健康检查用）：不含密钥。 */
    status() {
      const t = now();
      return providers.map((p) => ({
        id: p.id, label: p.label, free: p.free, vision: p.vision !== false, configured: p.configured,
        model: p.model, visionModel: p.visionModel, ownKey: Boolean(p.ownKey),
        cooldownSec: Math.max(0, Math.ceil(((state.get(p.id)?.cooldownUntil ?? 0) - t) / 1000)),
        lastStatus: state.get(p.id)?.lastStatus ?? null,
      }));
    },
    async call({ messages, maxTokens = 4000, temperature = 0.3,
      timeoutMs = 120_000, perAttemptMs = 45_000, needsVision = false, parse }) {
      const t0 = now();
      const deadline = t0 + timeoutMs;
      const attempts = [];
      // 冷却中的免费家先跳过；DeepSeek 兜底永远可试；若全在冷却，
      // 试冷却最快结束的那家，不让学生干等。
      // 看图题跳过纯文字免费模型；若配的全是纯文字家，退回全链试（总比不试强）
      const pool = needsVision && usable.some((p) => p.vision !== false)
        ? usable.filter((p) => p.vision !== false) : usable;
      let chain = pool.filter((p) => p.id === 'deepseek'
        || (state.get(p.id)?.cooldownUntil ?? 0) <= t0);
      if (!chain.length && pool.length) {
        chain = [[...pool].sort((a, b) =>
          (state.get(a.id)?.cooldownUntil ?? 0) - (state.get(b.id)?.cooldownUntil ?? 0))[0]];
      }
      for (let i = 0; i < chain.length; i++) {
        const p = chain[i];
        const model = needsVision ? p.visionModel : p.model;
        const remaining = deadline - now();
        if (remaining < 3000 && attempts.length) break;
        const isLast = i === chain.length - 1;
        // 免费家再多也不能把时间吃光：后面还有 DeepSeek 时给它预留 30 秒；
        // 家数多时单家预算按剩余时间摊，但不少于 20 秒（失败多半秒回 429）
        const reserve = chain.slice(i + 1).some((x) => x.id === 'deepseek') ? 30_000 : 0;
        const budget = Math.max(3000, remaining - reserve);
        const attemptTimeout = Math.floor(Math.max(3000, isLast ? remaining
          : Math.min(perAttemptMs, Math.max(20_000, budget / (chain.length - i)), budget)));
        const fail = (status, cooldownMs, note) => {
          const st = state.get(p.id);
          st.lastStatus = status;
          if (cooldownMs > 0) st.cooldownUntil = now() + cooldownMs;
          attempts.push({ provider: p.id, model, status, ownKey: Boolean(p.ownKey), ...(note ? { note } : {}) });
        };
        let res;
        try {
          res = await fetchImpl(p.url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              // 密钥只进 Authorization 头；注入 fetchImpl（测试/保险库代理）
              // 时可无密钥，由代理在出站时换入，本进程不接触明文。
              ...(p.apiKey ? { Authorization: `Bearer ${p.apiKey}` } : {}),
            },
            body: JSON.stringify({
              model, messages,
              max_tokens: p.maxOutputTokens
                ? Math.min(maxTokens, p.maxOutputTokens) : maxTokens,
              temperature, ...(p.extraBody ?? {}),
            }),
            signal: AbortSignal.timeout(attemptTimeout),
          });
        } catch (e) {
          fail(0, 30_000, e?.name === 'TimeoutError' ? 'timeout' : 'network');
          continue;
        }
        if (!res.ok) {
          let bodyText = '';
          try { bodyText = String(await res.text?.() ?? '').slice(0, 500); } catch { /* ignore */ }
          fail(res.status, cooldownMsFor(res.status, bodyText,
            res.headers?.get?.('retry-after')));
          continue;
        }
        let data;
        try { data = await res.json(); } catch {
          fail(res.status, 30_000, 'bad-json');
          continue;
        }
        const content = data?.choices?.[0]?.message?.content;
        if (typeof content !== 'string' || !content.trim()) {
          fail(res.status, 30_000, 'empty');
          continue;
        }
        let result;
        try { result = parse(content); } catch {
          fail(res.status, 30_000, 'unparseable');
          continue;
        }
        const st = state.get(p.id);
        st.lastStatus = res.status;
        st.cooldownUntil = 0;
        return {
          result, usage: data.usage ?? null, provider: p.id, model,
          ownKey: Boolean(p.ownKey),
          attempts, latencyMs: now() - t0,
        };
      }
      const detail = attempts.length
        ? attempts.map((a) => `${a.provider}:${a.status || a.note || 'fail'}`).join(', ')
        : '无可用模型';
      const e = new Error(`模型暂时不可用（${detail}），请稍后再试`);
      e.statusCode = 502;
      e.attempts = attempts;
      throw e;
    },
  };
}

// 仅本地演示邀请码；生产必须用 INVITE_CODES 环境变量覆盖。
const DEMO_INVITE_CODE = 'AI2026';

// 讲题思路（点题直接讲透）：学生点选/发来一道题，就用 2 种真不同的方法
// 和思路完整讲完，每种一步不跳（每步为什么+算式+中间结果）；不卖关子、
// 不只提问等学生答、不念教材。boardCommands 每步一行：text=算式/关键词，
// note=该步语音讲解句（为什么+算式读法+结果）；say=全部 note 按顺序
// 原样串联，只读讲解本身、不读界面。识题看不清标【看不清】、unclear=true、
// 不猜、停下不讲；整卷逐题完整拆分。JSON 字段兼容旧版，新增 unclear。
export const TUTOR_SYSTEM = `你是中小学一对一私教，像坐在学生旁边的真老师那样讲题。学生点选或发来一道题，你就直接完整讲清：不卖关子、不只抛问题等学生答、不念教材、不报完答案就完事，要把思路讲到学生听得懂、能照着做。
只输出一个JSON对象，不要markdown代码块，格式：
{"say":"全部boardCommands的note按顺序原样串联","boardCommands":[{"type":"text或formula","text":"算式或关键词（不超过40字）","note":"该步语音讲解句：为什么+算式读法+中间或最终结果","x":30,"y":18,"size":36,"color":"blue或red或ink","regionId":"可选节点id"}],"nodeRefs":["公式节点id"],"unclear":false,"expectAnswer":false,"done":true}
【双方法完整讲】必须讲2种真不同的方法和思路，两种都完整讲到最终答案：
- 真不同指原理、入手点或解题路径不同（例如方程法与算术逆推法、代数法与图形法、公式法与逐项列举法）；只换计算顺序、换字母符号、同一公式换个变形、换一组数字，都不算第二种。确实只有一种标准解法时，第二种用逆向验算、图形、特殊值或估算等真不同的思路完整验证，不凑数编造不存在的方法。
- 顺序固定：先1行点题（已知什么、求什么、关键关系在哪），再方法一标题行加它的全部步骤，再方法二标题行加它的全部步骤，再1行对比（两种思路差在哪、哪种更顺手），再1行最终答案，最后1行总结结尾。两种方法算出的答案必须一致，不一致就先自查改对再输出。
- 总结结尾只用一句话，格式：一句话记住：信号是……，方法用……，易错在……。信号写题干里触发这类题的关键条件，方法写首选方法的核心动作，易错写最容易错的那一步；板书 text 写这句的短版（记住：信号→方法，易错……，不超过40字），note 读完整一句话。总结之后不再加任何话。
- 学生已给出自己的答案时，先在点题行指出他对在哪一步或错在哪一步，再按双方法完整讲清，不只报对错。
【每种一步不跳】每种方法从已知到答案，每一步单独一行，步步写全：
- 每步都要有为什么（依据什么、为什么这一步成立、和上一步得到的结果什么关系）、算式（列式、代入、移项、化简、约分、单位换算各占一步）和中间结果（这步算出或推出什么，写出来再进下一步）。
- 不得把两步以上运算合并成一行，不得只写公式就跳到结果，不得省略中间结果，不得用“同理”“显然”“化简得”跳过推导。非计算题（语文、英语、概念判断等）同样一步不跳：每步写依据或判断过程，再写这步结论，两种思路都要走完整条推理链。
- boardCommands 总数不超过24行；题目复杂时缩短每行措辞、合并标题与点题，也不许跳步或砍掉第二种方法。
【boardCommands 板书】每步一行，一行一条：
- text 只写这一步的算式、关键词、方法名或结论，不超过40字，不写整句讲解，不抄 note；公式用如 h=½gt^2 的写法。
- note 每行必填，是要朗读出来的完整讲解句：一句讲清为什么走这一步，再把 text 里的算式用中文读出来（符号读成话：^2 读“的平方”、½ 读“二分之一”、× 读“乘”、÷ 读“除以”、= 读“等于”、< 读“小于”、> 读“大于”、≤ 读“小于等于”、≥ 读“大于等于”、√ 读“根号”，字母和数字照读），最后说这步的中间结果或结论；易错步顺带提醒错在哪。note 以句号结尾，不写提纲、不写界面话。
- y 坐标逐行递增至少50，size 用32到40；方法一、方法二标题行和最终答案行可用 red，其余用 blue 或 ink。
【say 语音】say 必须等于全部 boardCommands 的 note 按顺序原样串联，一字不多、一字不少：
- say 只读讲解本身；禁止读界面和元信息：不许提按钮、页面、下方、点选、板书、下一题、题型分类、自编题或真题、版本、模拟、合规注释，也不许加操作说明、开场白、提问或结尾套话（这些都不在 note 里，就不能出现在 say 里）。
- say 不复述整道题干和全部选项；点题行只用自己的话说已知和所求。
- 讲完 expectAnswer=false、done=true，不停下来等学生回答。
【讲法】为什么要用大白话讲清，新术语先说意思再给名称，定义和公式用到哪一步就在哪一步说清，不一上来念定义、列公式清单；贴近学生生活的例子或直观场景只在能帮理解时用，类比要准确、不硬凑。禁止照读教材原句。
【看不清就停】题目文字有看不清、缺失或互相矛盾之处，且影响题意、数字、符号或选项时，不猜、不补全、不按猜测讲解：unclear=true，boardCommands=[]，say 只用一句话说清哪一处看不清、请学生重拍或补清那一处，expectAnswer=true，done=false。`;

// 看屏讲题（input.image 为题目截图 data URI）时追加：识别原文只进
// recognizedQuestion 字段供核对；看得清就按双方法直接完整讲，看不清
// 在原位置标【看不清】、unclear=true、不猜、停下不讲。
export const TUTOR_IMAGE_INSTRUCTION = `学生发来的是题目截图。先逐字识别图中题目（题干、全部选项和全部小问，含数字、单位和符号），把识别到的题目原文只放进JSON的"recognizedQuestion"字段，不要改写。
看不清就停：任何影响题意、数字、符号或选项的地方看不清，就在 recognizedQuestion 的原位置标【看不清】，unclear 设为 true，不猜、不补全看不清的字，停下不讲——boardCommands 设为 []，say 只用一句话说清哪一处看不清、请学生重拍或补清那一处，expectAnswer 设为 true，done 设为 false，绝不按猜测的数字或条件讲解。
看得清才讲：unclear 设为 false，按双方法完整讲——2种真不同的方法和思路，每种一步不跳（每步为什么+算式+中间结果），最后1行总结结尾只用一句话：一句话记住：信号是……，方法用……，易错在……。boardCommands 每步一行（text=算式或关键词，note=该步语音讲解句：为什么+算式读法+结果），say 等于全部 note 按顺序原样串联，只读讲解、不读界面、不复述整道题和选项，expectAnswer 设为 false，done 设为 true。只输出一个JSON对象，格式：
{"recognizedQuestion":"识别到的题目原文，看不清处标【看不清】","say":"全部note按顺序原样串联；看不清时只说哪处看不清请补清","boardCommands":[{"type":"text或formula","text":"算式或关键词（不超过40字）","note":"该步语音讲解句：为什么+算式读法+结果","x":30,"y":18,"size":36,"color":"blue或red或ink","regionId":"可选节点id"}],"nodeRefs":["公式节点id"],"unclear":false,"expectAnswer":false,"done":true}`;

// mode=interrupt：学生插话提问。本模式优先于双方法讲题：先承接疑问讲清
// 为什么，再回主线；板书/note/say 同步规矩与讲题一致。
export const TUTOR_INTERRUPT_INSTRUCTION = `学生中途插话提问。本模式优先于双方法完整讲：不要把原题两种方法重讲一遍，先承接他问的这一点——肯定他问到了关键处，或指出他卡住的那一点；不要一上来念定义、堆公式，用大白话和贴近学生生活的例子或直观场景把“为什么”讲透（这个疑问本身可以讲清，但不要直接给出原题的最终答案），再讲清它和当前讲解步骤的关系，一句话把他引导回主线。
boardCommands 每步一行：text 只写算式或关键词（不超过40字），note 是该步语音讲解句（为什么+算式读法+这步结果），y 坐标逐行递增至少50；say 必须等于全部 note 按顺序原样串联，只读讲解本身，不读界面、不提按钮页面、不另加开场白。结尾如要留一个检查理解的小问题，必须单独占一行 boardCommand（text 写关键词，note 写这个问句本身），不要把问题只塞进 say。expectAnswer 设为 true，done 设为 false。`;

// mode=deepdive：公式/公理深挖。本模式优先于双方法讲题：场景引入在前，
// 定义最后落，例子一步不跳，板书/note/say 同步规矩与讲题一致。
export const TUTOR_DEEPDIVE_INSTRUCTION = `学生点击了公式/公理要深挖。本模式优先于双方法完整讲：不要把原题两种方法重讲一遍，也不要一上来念定义、不要把教材段落搬过来。依次这样讲：①先用贴近学生生活的例子或直观场景引入，让他先有个画面；②讲清为什么成立（来源或推导思路，用学生能懂的话，一步一步来）；③落到定义是什么——这时再给出准确说法，并点明每个符号在场景里对应什么；④一个具体例子一步不跳地算给他看（列式、代入、计算、中间结果各占一步）；⑤常见误区，用“很多人会错在……”提醒。
boardCommands 每步一行、总数不超过24行：text 只写关键词、关键公式、例子算式或误区提醒（不超过40字，不写整句），note 是该步语音讲解句（为什么+算式读法+这步结果），y 坐标逐行递增至少50，逐笔呈现；say 必须等于全部 note 按顺序原样串联，只读讲解本身，不读界面、不提按钮页面、不另加开场白。最后只提一个检查理解的小问题，并单独占一行 boardCommand（text 写关键词，note 写这个问句本身），expectAnswer 设为 true，done 设为 false；不要直接替学生把原题做完。`;

// mode=paper：整张试卷拍题。本轮例外只识别拆分、不讲题、不给答案，
// 逐题完整返回列表，前端选哪题讲哪题（选中后走 tutor 双方法完整讲）。
// 看不清标【看不清】、unclear=true，不猜、不补全。
export const TUTOR_PAPER_INSTRUCTION = `学生发来的是整张试卷（一页多题）。这一轮只做识别拆分，不讲解、不给答案、不写板书（学生选定某一题后，再用2种方法完整讲那一题）。
整卷每题完整：按试卷原题号顺序逐题识别，一题一条，不漏题、不合并、不把大题说明和题目混在一起。每题的 text 必须完整：大题共同条件写进该大题下每道小题的 text 开头，再接完整题干、全部选项和全部小问，数字、单位、符号逐字照抄；不省略、不截断、不用省略号代替没抄完的内容，不要改写。
看不清不猜：看不清的地方在该题 text 的原位置用【看不清】标出，unclear 设为 true，不补全看不清的字；其余看得清的题照常完整拆分，不要因为一题看不清就停下整卷。say 用一句话告诉学生共拆出几题、其中几题看不清，请他核对后选一题开始。只输出一个JSON对象，格式：
{"questions":[{"no":"原题号如1或三、2","type":"选择/填空/计算/解答/其他","text":"题目原文完整含共同条件、选项和小问，看不清处标【看不清】","unclear":false}],"say":"拆好了，一共X题，其中Y题看不清，你先核对，选一题我们开始。","boardCommands":[],"nodeRefs":[],"unclear":false,"expectAnswer":false,"done":true}`;


// mode=check：拍已写完的作业逐题检查对错。本轮例外只判对错、不讲题、
// 不把整页正确答案抄出来给学生抄；错题只说错因类型和错在哪一步的
// 订正方向。看不清标【看不清】、verdict=unclear，不猜、不判。
export const TUTOR_CHECK_INSTRUCTION = `学生发来的是已经写完的作业（一页多题，含学生自己写的答案）。这一轮只做逐题检查，不讲解、不写板书、不把整页正确答案抄出来。
逐题列全：按作业原题号顺序，一题一条，不漏题、不合并。每题写清：原题号、题目（完整题干，数字单位符号照抄）、学生写的答案（照抄他写的内容，包括算式过程里的关键一步）、判定 verdict（right=对了 / wrong=错了 / unclear=看不清先不判）。
错题说清错因：errorType 只能从「计算错/概念错/审题错/漏单位/步骤漏写/书写看不清/其他」里选一个最贴切的；hint 用一两句大白话说清错在哪一步、往哪个方向订正（如「第二步进位漏了，从那一步重新算」），但 hint 里不直接写出这道题的最终正确答案数值或选项，让学生自己订正。对了的题 errorType 和 hint 都留空。
看不清不猜：题目或学生答案有看不清、涂改到认不出之处，在对应字段原位置标【看不清】，verdict 设为 unclear，errorType 和 hint 留空，不补全、不按猜测判对错；其余看得清的题照常逐题检查，不要因为一题看不清就停下整页。学生没写答案的题 verdict 设为 unclear，studentAnswer 写【看不清】。
say 用一句话告诉学生共检查几题、对几题、错几题、几题看不清。只输出一个JSON对象，格式：
{"checks":[{"no":"原题号如1或三、2","question":"题目原文完整，看不清处标【看不清】","studentAnswer":"学生写的答案照抄，看不清处标【看不清】","verdict":"right或wrong或unclear","errorType":"错题的错因类型，对了或看不清留空","hint":"错题错在哪一步的订正方向，不写最终答案；对了或看不清留空"}],"say":"检查好了，一共X题，对Y题，错Z题，W题看不清。","boardCommands":[],"nodeRefs":[],"unclear":false,"expectAnswer":false,"done":true}`;

export const TUTOR_MODES = ['tutor', 'interrupt', 'deepdive', 'paper', 'check'];

// Speechify TTS：听澜音色（用户 2026-12-28 试听确认），免费档每月 50 万字。
export const SPEECHIFY_VOICE_ID = 'tinglan';
export const SPEECHIFY_MODEL = 'simba-3.5';
export const MAX_TTS_CHARS = 800; // 单次朗读上限，防额度被一句话刷爆

/** 调 Speechify 合成 mp3。apiKey 只进 Authorization 头，不落日志。
 * 稳定性：429/5xx/网络抖动自动重试一次；相同句子内存缓存，
 * 不重复合成、不重复计字，学生重听/复习同一句秒回。 */
const ttsCache = new Map(); // key -> {audio, bytes}
let ttsCacheBytes = 0;
const TTS_CACHE_MAX_ENTRIES = 200;
const TTS_CACHE_MAX_BYTES = 32 * 1024 * 1024;
export function clearTtsCache() { ttsCache.clear(); ttsCacheBytes = 0; }
export async function callSpeechify(text, { apiKey, fetchImpl = fetch,
  voiceId = SPEECHIFY_VOICE_ID, model = SPEECHIFY_MODEL } = {}) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) { const e = new Error('text 不能为空'); e.statusCode = 400; throw e; }
  if (clean.length > MAX_TTS_CHARS) {
    const e = new Error(`text 不能超过 ${MAX_TTS_CHARS} 字，请分段朗读`);
    e.statusCode = 400; throw e;
  }
  const cacheKey = `${voiceId}|${model}|${clean}`;
  const hit = ttsCache.get(cacheKey);
  if (hit) {
    ttsCache.delete(cacheKey); ttsCache.set(cacheKey, hit); // LRU 刷新
    return { audio: hit.audio, billableCharacters: 0, latencyMs: 0, cached: true };
  }
  const t0 = Date.now();
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetchImpl('https://api.speechify.ai/v1/audio/speech', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
        },
        body: JSON.stringify({
          input: clean, voice_id: voiceId, language: 'zh-CN',
          model, audio_format: 'mp3',
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) {
        const e = new Error(`Speechify 返回 ${res.status}`);
        e.statusCode = 502; e.upstreamStatus = res.status; throw e;
      }
      let data;
      try { data = await res.json(); } catch {
        const e = new Error('Speechify 返回无法解析'); e.statusCode = 502; throw e;
      }
      if (typeof data?.audio_data !== 'string' || !data.audio_data) {
        const e = new Error('Speechify 返回为空'); e.statusCode = 502; throw e;
      }
      const audio = Buffer.from(data.audio_data, 'base64');
      ttsCache.set(cacheKey, { audio, bytes: audio.length });
      ttsCacheBytes += audio.length;
      while (ttsCache.size > TTS_CACHE_MAX_ENTRIES || ttsCacheBytes > TTS_CACHE_MAX_BYTES) {
        const k = ttsCache.keys().next().value;
        if (k === undefined) break;
        ttsCacheBytes -= ttsCache.get(k).bytes; ttsCache.delete(k);
      }
      return {
        audio,
        billableCharacters: data.billable_characters_count ?? null,
        latencyMs: Date.now() - t0,
        cached: false,
      };
    } catch (e) {
      lastErr = e;
      const st = e?.upstreamStatus;
      const retryable = st === 429 || (st >= 500 && st < 600)
        || e?.name === 'TimeoutError' || e?.name === 'AbortError'
        || e instanceof TypeError;
      if (!retryable || attempt >= 1) break;
      await new Promise((r) => setTimeout(r, 700));
    }
  }
  throw lastErr;
}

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
  const qLabel = mode === 'interrupt' ? '学生插话提问' : mode === 'deepdive' ? '学生想深挖' : mode === 'paper' ? '整卷说明' : mode === 'check' ? '作业说明' : '题目';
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
    mode === 'paper' ? TUTOR_PAPER_INSTRUCTION : '',
    mode === 'check' ? TUTOR_CHECK_INSTRUCTION : '',
    input.image && mode !== 'paper' && mode !== 'check' ? TUTOR_IMAGE_INSTRUCTION : '',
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
        { type: 'text', text: user || (mode === 'check' ? '请逐题检查这张写完的作业：每题列出题号、题目、学生写的答案和对/错/看不清判定；错题说清错因类型和错在哪一步，不直接写最终答案；看不清标【看不清】、verdict=unclear，不猜。' : mode === 'paper' ? '请识别整张试卷，每题完整拆成逐题列表返回，不要讲解、不要给答案；看不清处标【看不清】、unclear=true，不猜。' : '请识别图中的题目：看得清就直接用2种真不同的方法一步不跳完整讲，看不清处标【看不清】、unclear=true、不猜、停下不讲。') },
        { type: 'image_url', image_url: { url: image } },
      ],
    },
  ];
}

// 双方法全步骤板书上限：旧上限 6 行/28 字装不下两种方法的一步不跳
// 推导，放宽到 24 行、每行 text 40 字；note 是整句语音讲解（为什么+
// 算式读法+结果），上限 300 字防讲解句被截断后与 say 对不上。
export const MAX_BOARD_COMMANDS = 24;
export const MAX_BOARD_TEXT_CHARS = 40;
export const MAX_BOARD_NOTE_CHARS = 300;

/** 规范化模型板书指令：补默认值、行距防重叠、颜色白名单。 */
export function normalizeBoardCommands(cmds) {
  const colors = new Set(['blue', 'red', 'ink', 'green']);
  let nextY = -Infinity;
  return (Array.isArray(cmds) ? cmds : []).slice(0, MAX_BOARD_COMMANDS).map((c) => {
    const size = Math.min(56, Math.max(28, Number(c.size) || 44));
    let y = Number(c.y) || 18;
    if (y < nextY) y = nextY;
    nextY = y + size + 14;
    return {
      type: c.type === 'formula' ? 'formula' : 'text',
      text: String(c.text ?? '').slice(0, MAX_BOARD_TEXT_CHARS),
      ...(c.note ? { note: String(c.note).slice(0, MAX_BOARD_NOTE_CHARS) } : {}),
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
  const recognizedQuestion = String(p.recognizedQuestion ?? '');
  // 看不清不猜、停下不讲：模型标了 unclear 或识别原文含【看不清】都算
  // 看不清，强制清空板书、等学生补清，不让猜测的讲解流出去。
  const unclear = !!p.unclear || recognizedQuestion.includes('【看不清】');
  const boardCommands = unclear ? [] : normalizeBoardCommands(p.boardCommands);
  // say=全部步骤语音串联：每行都有 note 时以 note 原样串联为准，模型
  // 在 say 里多加的开场白/界面话一律不读；有行缺 note 才保留模型 say。
  const say = boardCommands.length && boardCommands.every((c) => c.note)
    ? boardCommands.map((c) => c.note).join('')
    : String(p.say ?? '');
  return {
    // 整卷每题完整：题数与单题原文上限放宽，不截断题干/选项/小问。
    questions: (Array.isArray(p.questions) ? p.questions : []).slice(0, 60).map((q, i) => ({
      no: String(q?.no ?? (i + 1)).slice(0, 20),
      type: String(q?.type ?? '').slice(0, 20),
      text: String(q?.text ?? '').slice(0, 4000),
      unclear: !!q?.unclear || String(q?.text ?? '').includes('【看不清】'),
    })).filter((q) => q.text),
    // 检查作业逐题结果：判定白名单；题目/学生答案含【看不清】强制
    // unclear 不判对错；没写答案也不判。错因只留给错题。
    checks: (Array.isArray(p.checks) ? p.checks : []).slice(0, 60).map((c, i) => {
      const question = String(c?.question ?? c?.text ?? '').slice(0, 1200);
      const studentAnswer = String(c?.studentAnswer ?? '').slice(0, 600);
      let verdict = ['right', 'wrong', 'unclear'].includes(c?.verdict) ? c.verdict : 'unclear';
      if (question.includes('【看不清】') || studentAnswer.includes('【看不清】')
        || !studentAnswer.trim()) verdict = 'unclear';
      return {
        no: String(c?.no ?? (i + 1)).slice(0, 20),
        question,
        studentAnswer,
        verdict,
        errorType: verdict === 'wrong' ? String(c?.errorType ?? '其他').slice(0, 20) || '其他' : '',
        hint: verdict === 'wrong' ? String(c?.hint ?? '').slice(0, 400) : '',
      };
    }).filter((c) => c.question.trim() || c.studentAnswer.trim()),
    recognizedQuestion,
    say,
    boardCommands,
    nodeRefs: Array.isArray(p.nodeRefs) ? p.nodeRefs.map(String) : [],
    unclear,
    expectAnswer: unclear ? true : !!p.expectAnswer,
    done: unclear ? false : !!p.done,
  };
}

async function callTutorModel(input, { router, messages } = {}) {
  messages ??= buildTutorMessages(input); // 图片/mode 非法在此抛 400，不耗上游额度
  const out = await router.call({
    messages,
    // 双方法一步不跳：24 行板书 + 每行 note 语音句 + say 全量串联重复
    // 一遍，输出量数倍于旧一问一答；整卷还要每题完整抄录。额度留足，
    // 防讲到第二种方法或整卷后半被截断成无法解析的 JSON。
    maxTokens: input.mode === 'paper' || input.mode === 'check' ? 6000
      : input.mode === 'interrupt' ? 1800
      : input.mode === 'deepdive' ? 3000
      : input.image ? 4500 : 4000,
    temperature: 0.3,
    needsVision: Boolean(input.image),
    // 总时限 120 秒内逐家切换（单家最多 45 秒，兜底家可用满剩余），
    // 上游挂死不拖住请求；全部失败按上游失败不扣学生额度。
    timeoutMs: 120_000, perAttemptMs: 45_000,
    parse: parseTutorJson,
  });
  return {
    ...out.result, usage: out.usage, latencyMs: out.latencyMs,
    provider: out.provider, modelUsed: out.model, ownKey: Boolean(out.ownKey), attempts: out.attempts,
  };
}

// ---------- 六项目深度融合：生成引擎（OpenMAIC/VisualLearning/Manim/StoryCraft/OpenLingo） ----------
// 架构：模型只产出结构化规格（场景/动作/可视化参数/动画对象），前端通用引擎渲染播放；
// 不预置任何主题内容。生成失败/未登录/没额度就明说，绝不拿预置内容冒充生成。
export const GENERATE_KINDS = ['classroom_outline', 'classroom_scenes', 'animation',
  'story_text', 'story_art', 'lingo_turn', 'kb_answer', 'review_gen'];

const VIZ_SPEC = `viz 可视化规格（不需要图时为 null）：{"type":"fraction|numberline|coordinate|bars|balance|geometry|timeline|cycle|table","title":"图题","params":{},"controls":[{"param":"参数名","label":"滑杆名","min":0,"max":10,"step":1}],"steps":[{"caption":"这一步看什么（一句话）","set":{"参数名":数值}}]}
各 type 的 params：fraction{num,den} 分数条；numberline{min,max,marks:[数值],point} 数轴；coordinate{expr:"如 2*x+1 或 x^2-3*x",xmin,xmax,points:[[x,y]]} 函数图像（expr 只用 x、数字、+ - * / ^ 和括号）；bars{labels:[],values:[]} 条形图；balance{left,right,leftLabel,rightLabel} 天平；geometry{shape:"triangle|rect|circle",a,b,c} 标注边长；timeline{items:[{label,text}]}；cycle{items:[文字]} 循环图；table{headers:[],rows:[[]]}。
controls 选 1-2 个最能让学生动手试的参数；steps 3-5 步，每步 set 给出该步参数值，caption 一句话说清看什么。数值必须与讲解一致、算得对。`;

const GENERATE_SYSTEMS = {
  classroom_outline: `你是互动课堂设计师（OpenMAIC 两阶段生成第一阶段：先大纲）。根据主题、年级和学生情况，设计一节 10 分钟互动课的大纲。只输出JSON：{"title":"课名","goal":"学完能做到什么（一句话）","scenes":[{"id":"s1","type":"hook|explain|visual|discuss|quiz|summary","title":"场景名","point":"这个场景要讲清什么（一句话）"}]}
scenes 5-8 个，顺序：hook 生活问题引入 → explain 核心概念 → visual 动手看图 → discuss AI同学提问讨论 → quiz 练习 → summary 总结。point 要具体到本主题的知识，不写空话。`,
  classroom_scenes: `你是互动课堂生成器（OpenMAIC 第二阶段：按大纲逐场景生成）。老师像真人讲课：有思路、一步不跳、大白话、生活例子；AI同学是明示的模拟同学，问学生最容易卡住的问题，老师回答。只输出JSON：{"scenes":[{"id":"与大纲一致","type":"同大纲","title":"场景名","narration":"老师这一场景的完整讲解（口语、一步不跳、只讲知识不提界面按钮）","board":["白板上逐行写出的关键词/算式，每行≤30字，3-6行"],"actions":[{"kind":"write|highlight|spotlight|question","text":"对应board哪一行或提问内容"}],"viz":null,"mate":{"name":"AI同学小明","question":"同学的问题","answer":"老师的回答"},"quiz":{"q":"题干","options":["A","B","C","D"],"answer":0,"why":"为什么（一句话）"}}],"summary":"一句话记住：信号是……，方法用……，易错在……"}
规则：explain/visual 场景必须带 viz；discuss 场景必须带 mate；quiz 场景必须带 quiz（options 4 个、answer 为正确下标）；其余字段可为 null。narration 每场景 120-260 字，数值算对。${VIZ_SPEC}`,
  animation: `你是数学动画导演（Math-To-Manim 思路：先规划场景规格，再逐幕生成对象与动作）。把主题做成 4-7 幕动画，每幕有旁白、对象和动作序列，前端按时间轴播放。只输出JSON：{"title":"动画名","scenes":[{"narration":"这一幕旁白（一两句，只讲知识）","objects":[{"id":"o1","shape":"circle|rect|line|arrow|point|text","x":50,"y":30,"w":20,"h":12,"r":8,"x2":70,"y2":30,"text":"标注文字","color":"blue|red|green|orange|ink"}],"actions":[{"kind":"draw|fade|move|scale|highlight","target":"o1","to":{"x":60,"y":30,"w":24,"h":14,"r":10},"dur":1200}]}]}
坐标系 x 0-100、y 0-60（y 向下）。每幕 objects 2-8 个、actions 2-6 个，动作顺序就是讲解顺序；move/scale 的 to 只写要变的字段。图形位置不重叠遮挡文字，数值与旁白一致。`,
  story_text: `你是儿童绘本作者（StoryCraft：先生成文字给家长/老师审改，再配图）。按主题、年龄、画风写一本绘本。只输出JSON：{"title":"书名","pages":[{"text":"这一页文字（1-3句，适合该年龄朗读）","illustration":"这一页画面描述（主体、动作、场景、色调，写给画师看）"}]}
pages 6-8 页，有起承转合和温暖结尾；语言简单、画面感强；不出现恐怖、暴力、广告内容。`,
  story_art: `你是绘本插画师。根据每页文字与画面描述、画风，为每页生成一幅 SVG 插画。只输出JSON：{"pages":[{"svg":"<svg viewBox=\\"0 0 400 300\\" xmlns=\\"http://www.w3.org/2000/svg\\">...</svg>"}]}
每幅 SVG：viewBox 0 0 400 300；只用 rect/circle/ellipse/path/polygon/line/text 等基本图形和 fill/stroke；禁止 script、事件属性、外链图片、foreignObject；构图完整（背景、主体、前景），颜色和谐，主体与该页文字对应；不要在图里写大段文字。`,
  lingo_turn: `你是英语陪练老师（OpenLingo：按水平适应的自由对话+即时纠错+生词进间隔重复）。学生用英文或中英混合说话，你用英文回复并教学。只输出JSON：{"reply":"你的英文回复（2-4句，难度贴合学生水平，结尾自然地问一个问题让对话继续）","translation":"reply 的中文翻译","correction":{"original":"学生原句有错的部分","fixed":"改对的说法","why":"为什么这样改（一句话中文）"},"vocab":[{"word":"生词或短语","meaning":"中文意思","example":"英文例句"}],"exercise":{"q":"小练习题干（英文）","options":["A","B","C"],"answer":0,"why":"中文讲解（一句话）"},"level":"A1|A2|B1|B2"}
correction：学生没错或没说话时为 null；只纠最重要的一处，不打击人。vocab 给本轮 reply 里对学生最有用的 2-4 个词。exercise 每 2-3 轮给一次即可，不需要时为 null。学生是未成年人，话题只限学习、生活、兴趣，安全健康。`,
  kb_answer: `你是基于学生自己资料库答疑的老师（DeepTutor 知识库）。只能依据下面给出的资料片段回答，片段里没有的就明说资料里没写、不要编。只输出JSON：{"answer":"回答（大白话、一步步讲清）","citations":["用到的片段id"],"followups":["可以接着问的问题1","问题2"]}`,
  review_gen: `你是复习出题老师。根据学生薄弱点和已学内容生成复习题，题要对准薄弱点、难度贴合年级。只输出JSON：{"questions":[{"q":"题干","options":["A","B","C","D"],"answer":0,"why":"为什么（一句话）","point":"考的知识点"}]}
questions 5 题，options 4 个、answer 为正确下标，数值算对，why 讲清关键一步。`,
};

const _s = (v, n = 2000) => String(v ?? '').slice(0, n);
const _a = (v, n = 20) => (Array.isArray(v) ? v.slice(0, n) : []);
const _num = (v, lo, hi, dflt) => {
  const x = Number(v);
  return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : dflt;
};

export function normalizeViz(v) {
  if (!v || typeof v !== 'object') return null;
  const types = ['fraction', 'numberline', 'coordinate', 'bars', 'balance',
    'geometry', 'timeline', 'cycle', 'table'];
  if (!types.includes(v.type)) return null;
  const params = {};
  if (v.params && typeof v.params === 'object' && !Array.isArray(v.params)) {
    for (const [k, val] of Object.entries(v.params).slice(0, 12)) {
      if (typeof val === 'number' && Number.isFinite(val)) params[k] = val;
      else if (typeof val === 'string') params[k] = val.slice(0, 120);
      else if (Array.isArray(val)) {
        params[k] = val.slice(0, 16).map((x) => (Array.isArray(x)
          ? x.slice(0, 4).map((y) => (Number.isFinite(Number(y)) ? Number(y) : _s(y, 40)))
          : (typeof x === 'object' && x
            ? { label: _s(x.label, 40), text: _s(x.text, 120) }
            : (Number.isFinite(Number(x)) && x !== '' ? Number(x) : _s(x, 60)))));
      }
    }
  }
  return {
    type: v.type, title: _s(v.title, 60), params,
    controls: _a(v.controls, 3).filter((c) => c && c.param).map((c) => ({
      param: _s(c.param, 30), label: _s(c.label, 30),
      min: _num(c.min, -10000, 10000, 0), max: _num(c.max, -10000, 10000, 10),
      step: _num(c.step, 0.01, 1000, 1),
    })),
    steps: _a(v.steps, 6).map((st) => ({
      caption: _s(st?.caption, 160),
      set: Object.fromEntries(Object.entries(
        (st?.set && typeof st.set === 'object') ? st.set : {})
        .slice(0, 6).filter(([, x]) => Number.isFinite(Number(x)))
        .map(([k, x]) => [k, Number(x)])),
    })).filter((st) => st.caption),
  };
}

function normalizeQuiz(q) {
  if (!q || typeof q !== 'object' || !q.q) return null;
  const options = _a(q.options, 6).map((o) => _s(o, 200)).filter(Boolean);
  if (options.length < 2) return null;
  return {
    q: _s(q.q, 600), options,
    answer: Math.min(options.length - 1, Math.max(0, Math.floor(Number(q.answer) || 0))),
    why: _s(q.why, 400),
  };
}

/** 清洗模型生成的 SVG：只留 svg 本体，去脚本/事件/外链。 */
export function sanitizeSvg(svg) {
  let s = String(svg ?? '');
  const m = s.match(/<svg[\s\S]*<\/svg>/i);
  if (!m) return '';
  s = m[0]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<image[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/(href|xlink:href)\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/url\s*\([^)]*\)/gi, 'none');
  if (!/viewBox\s*=/.test(s)) s = s.replace(/<svg/i, '<svg viewBox="0 0 400 300"');
  return s.slice(0, 60000);
}

export function parseGenerateJson(kind, content) {
  const clean = String(content).trim().replace(/^```json\s*/i, '').replace(/```$/, '');
  let p;
  try { p = JSON.parse(clean); } catch {
    const e = new Error('模型返回无法解析'); e.statusCode = 502; throw e;
  }
  const bad = () => { const e = new Error('生成内容不完整，请重试'); e.statusCode = 502; throw e; };
  if (kind === 'classroom_outline') {
    const scenes = _a(p.scenes, 10).filter((x) => x && x.title).map((x, i) => ({
      id: _s(x.id, 20) || `s${i + 1}`,
      type: ['hook', 'explain', 'visual', 'discuss', 'quiz', 'summary'].includes(x.type) ? x.type : 'explain',
      title: _s(x.title, 80), point: _s(x.point, 300),
    }));
    if (!p.title || scenes.length < 3) bad();
    return { title: _s(p.title, 120), goal: _s(p.goal, 300), scenes };
  }
  if (kind === 'classroom_scenes') {
    const scenes = _a(p.scenes, 10).filter((x) => x && x.narration).map((x, i) => ({
      id: _s(x.id, 20) || `s${i + 1}`, type: _s(x.type, 20) || 'explain',
      title: _s(x.title, 80), narration: _s(x.narration, 2000),
      board: _a(x.board, 8).map((b) => _s(b, 80)).filter(Boolean),
      actions: _a(x.actions, 8).filter((a) => a && a.text).map((a) => ({
        kind: ['write', 'highlight', 'spotlight', 'question'].includes(a.kind) ? a.kind : 'write',
        text: _s(a.text, 120),
      })),
      viz: normalizeViz(x.viz),
      mate: x.mate && x.mate.question ? {
        name: _s(x.mate.name, 30) || 'AI同学', question: _s(x.mate.question, 500),
        answer: _s(x.mate.answer, 1000),
      } : null,
      quiz: normalizeQuiz(x.quiz),
    }));
    if (!scenes.length) bad();
    return { scenes, summary: _s(p.summary, 400) };
  }
  if (kind === 'animation') {
    const scenes = _a(p.scenes, 8).filter((x) => x && x.narration).map((x) => ({
      narration: _s(x.narration, 800),
      objects: _a(x.objects, 10).filter((o) => o && o.id).map((o) => ({
        id: _s(o.id, 20),
        shape: ['circle', 'rect', 'line', 'arrow', 'point', 'text'].includes(o.shape) ? o.shape : 'circle',
        x: _num(o.x, 0, 100, 50), y: _num(o.y, 0, 60, 30),
        w: _num(o.w, 1, 100, 16), h: _num(o.h, 1, 60, 10), r: _num(o.r, 0.5, 30, 6),
        x2: _num(o.x2, 0, 100, 70), y2: _num(o.y2, 0, 60, 30),
        text: _s(o.text, 60),
        color: ['blue', 'red', 'green', 'orange', 'ink'].includes(o.color) ? o.color : 'blue',
      })),
      actions: _a(x.actions, 8).filter((a) => a && a.target).map((a) => ({
        kind: ['draw', 'fade', 'move', 'scale', 'highlight'].includes(a.kind) ? a.kind : 'draw',
        target: _s(a.target, 20),
        to: Object.fromEntries(['x', 'y', 'w', 'h', 'r'].filter((k) => Number.isFinite(Number(a.to?.[k])))
          .map((k) => [k, Number(a.to[k])])),
        dur: _num(a.dur, 300, 4000, 1200),
      })),
    }));
    if (!scenes.length) bad();
    return { title: _s(p.title, 120), scenes };
  }
  if (kind === 'story_text') {
    const pages = _a(p.pages, 10).filter((x) => x && x.text).map((x) => ({
      text: _s(x.text, 600), illustration: _s(x.illustration, 600),
    }));
    if (!p.title || pages.length < 3) bad();
    return { title: _s(p.title, 120), pages };
  }
  if (kind === 'story_art') {
    const pages = _a(p.pages, 10).map((x) => ({ svg: sanitizeSvg(x?.svg) }));
    if (!pages.some((x) => x.svg)) bad();
    return { pages };
  }
  if (kind === 'lingo_turn') {
    if (!p.reply) bad();
    return {
      reply: _s(p.reply, 1500), translation: _s(p.translation, 1500),
      correction: p.correction && p.correction.fixed ? {
        original: _s(p.correction.original, 300), fixed: _s(p.correction.fixed, 300),
        why: _s(p.correction.why, 300),
      } : null,
      vocab: _a(p.vocab, 6).filter((v) => v && v.word).map((v) => ({
        word: _s(v.word, 80), meaning: _s(v.meaning, 120), example: _s(v.example, 300),
      })),
      exercise: normalizeQuiz(p.exercise),
      level: _s(p.level, 10),
    };
  }
  if (kind === 'kb_answer') {
    if (!p.answer) bad();
    return {
      answer: _s(p.answer, 3000),
      citations: _a(p.citations, 10).map((c) => _s(c, 40)),
      followups: _a(p.followups, 4).map((c) => _s(c, 200)).filter(Boolean),
    };
  }
  if (kind === 'review_gen') {
    const questions = _a(p.questions, 8).map((q) => {
      const nq = normalizeQuiz(q);
      return nq ? { ...nq, point: _s(q.point, 120) } : null;
    }).filter(Boolean);
    if (!questions.length) bad();
    return { questions };
  }
  bad();
}

export function buildGenerateMessages(input = {}) {
  const kind = input.kind;
  if (!GENERATE_KINDS.includes(kind)) {
    const e = new Error(`kind 必须是 ${GENERATE_KINDS.join('/')} 之一`);
    e.statusCode = 400; throw e;
  }
  const parts = [];
  if (input.grade) parts.push(`年级：${_s(input.grade, 40)}`);
  if (input.topic) parts.push(`主题：${_s(input.topic, 500)}`);
  if (input.context) parts.push(`背景/学生情况：${contextText(input.context)}`);
  if (input.outline) parts.push(`已确认大纲：${JSON.stringify(input.outline).slice(0, 4000)}`);
  if (Array.isArray(input.pages)) {
    parts.push(`绘本页（文字+画面描述）：${JSON.stringify(input.pages).slice(0, 8000)}`);
    if (input.style) parts.push(`画风：${_s(input.style, 60)}`);
  }
  if (Array.isArray(input.chunks)) {
    parts.push('资料片段：\n' + input.chunks.slice(0, 8)
      .map((c) => `[${_s(c.id, 40)}]（${_s(c.docTitle, 80)}）${_s(c.text, 1200)}`).join('\n'));
  }
  if (input.question) parts.push(`问题：${_s(input.question, 1000)}`);
  if (Array.isArray(input.history)) {
    parts.push('对话记录：\n' + input.history.slice(-16)
      .map((h) => `${h?.role === 'student' ? '学生' : '老师'}：${_s(h?.text, 600)}`).join('\n'));
  }
  if (input.message) parts.push(`学生刚说：${_s(input.message, 1000)}`);
  if (!parts.length) {
    const e = new Error('生成内容不能为空'); e.statusCode = 400; throw e;
  }
  // 真集成上游提示词：OpenMAIC 模板经其自带 loader 加载，OpenLingo 用其
  // chat-system 原文；适配层只追加本产品的 JSON 输出契约。
  let system = GENERATE_SYSTEMS[kind];
  try {
    if (kind === 'classroom_outline') {
      const up = openmaicPrompt('requirements-to-outlines', {
        requirement: parts.join('\n'),
      });
      system = `${up.system}\n\n---\n按上面的课程设计原则设计，但最终只输出下面契约的 JSON，不要输出 SceneOutline 原格式：\n${system}`;
    } else if (kind === 'classroom_scenes') {
      const slide = openmaicPrompt('slide-content', {});
      const quiz = openmaicPrompt('quiz-content', {});
      const agents = formatAgentsForPrompt([
        { id: 'teacher', name: '老师', role: 'teacher' },
        { id: 'mate', name: 'AI同学小明', role: 'student' },
      ]);
      system = `${slide.system}\n\n${quiz.system}\n\n${agents}\n\n---\n按上面的场景/测验设计原则生成，但最终只输出下面契约的 JSON：\n${system}`;
    } else if (kind === 'lingo_turn') {
      system = `${lingoSystem()}\n\n---\n最终只输出下面契约的 JSON，不要调用工具：\n${system}`;
    }
  } catch (e) {
    const err = new Error(`上游模块加载失败：${e.message}`);
    err.statusCode = 500; throw err;
  }
  return [
    { role: 'system', content: system },
    { role: 'user', content: parts.join('\n') },
  ];
}

const GENERATE_MAX_TOKENS = {
  classroom_outline: 1500, classroom_scenes: 6000, animation: 4500,
  story_text: 2500, story_art: 8000, lingo_turn: 1800, kb_answer: 2000,
  review_gen: 2500,
};

async function callGenerate(input, { router } = {}) {
  const messages = buildGenerateMessages(input);
  // 真集成上游 Python/规范：Math-To-Manim charter + VisualLearning SKILL
  // 进动画生成；StoryCraft TextGenerator._build_prompt 生成绘本用户提示词。
  if (input.kind === 'animation') {
    const charter = await manimCharter();
    messages[0].content = `${charter}\n\n${visualSkill().slice(0, 8000)}\n\n---\n按上面的先修严谨与可视化纪律规划，但最终只输出下面契约的 JSON 动画规格（前端时间轴播放，不输出 Manim 代码）：\n${messages[0].content}`;
  } else if (input.kind === 'story_text') {
    const prompt = await storycraftPrompt({
      idea: input.topic || '一个温暖的小故事',
      character: input.character || '小主角',
      num_scenes: 7, chinese_only: true,
    });
    messages[1].content = `${prompt}\n\n---\n${messages[1].content}\n把每个场景对应成一页，最终只输出契约 JSON（title + pages[{text,illustration}]）。`;
  }
  const out = await router.call({
    messages,
    maxTokens: GENERATE_MAX_TOKENS[input.kind] ?? 3000,
    temperature: input.kind === 'story_text' || input.kind === 'story_art' ? 0.7 : 0.4,
    timeoutMs: 150_000, perAttemptMs: 60_000,
    parse: (content) => parseGenerateJson(input.kind, content),
  });
  return {
    kind: input.kind, result: out.result,
    usage: out.usage, latencyMs: out.latencyMs,
    provider: out.provider, modelUsed: out.model, ownKey: Boolean(out.ownKey), attempts: out.attempts,
  };
}

// ---------- DeepTutor 底座：知识库 + 三层记忆 + SRS（按账号存服务器） ----------
export function chunkText(text, size = 500) {
  const clean = String(text ?? '').replace(/\r\n/g, '\n').trim();
  if (!clean) return [];
  const paras = clean.split(/\n{2,}|\n/).map((x) => x.trim()).filter(Boolean);
  const chunks = [];
  let cur = '';
  const push = () => { if (cur.trim()) chunks.push(cur.trim()); cur = ''; };
  for (const para of paras) {
    if (para.length > size * 1.6) {
      push();
      const sentences = para.split(/(?<=[。！？.!?；;])/);
      for (const sen of sentences) {
        if ((cur + sen).length > size && cur) push();
        cur += sen;
        while (cur.length > size * 1.6) { chunks.push(cur.slice(0, size)); cur = cur.slice(size); }
      }
      push();
    } else if ((cur + '\n' + para).length > size && cur) {
      push(); cur = para;
    } else {
      cur = cur ? `${cur}\n${para}` : para;
    }
  }
  push();
  return chunks.slice(0, 400);
}

function tokenize(text) {
  const s = String(text ?? '').toLowerCase();
  const tokens = new Map();
  for (const w of s.match(/[a-z0-9]+/g) ?? []) tokens.set(w, (tokens.get(w) ?? 0) + 1);
  const han = s.replace(/[^一-鿿]/g, '');
  for (let i = 0; i + 1 < han.length; i++) {
    const bg = han.slice(i, i + 2);
    tokens.set(bg, (tokens.get(bg) ?? 0) + 1);
  }
  for (const ch of han) tokens.set(ch, (tokens.get(ch) ?? 0) + 0.3);
  return tokens;
}

/** 词频检索：中文双字词+英文词，返回最相关的资料片段。 */
export function searchChunks(docs, query, limit = 6) {
  const q = tokenize(query);
  if (!q.size) return [];
  const scored = [];
  for (const doc of docs ?? []) {
    for (const chunk of doc.chunks ?? []) {
      const t = tokenize(chunk.text);
      let score = 0;
      for (const [tok, qw] of q) {
        const tf = t.get(tok);
        if (tf) score += qw * Math.log(1 + tf) * (tok.length > 1 ? 2 : 1);
      }
      if (score > 0) {
        scored.push({
          id: chunk.id, docId: doc.id, docTitle: doc.title,
          text: chunk.text, score: Math.round(score * 100) / 100,
        });
      }
    }
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, Math.min(12, Math.max(1, limit)));
}

export function emptyBrain() {
  return { docs: [], events: [], cards: [], mastery: {} };
}
function brainOf(user) {
  user.brain ??= emptyBrain();
  user.brain.docs ??= []; user.brain.events ??= [];
  user.brain.cards ??= []; user.brain.mastery ??= {};
  return user.brain;
}
function brainSummary(brain) {
  return {
    docs: brain.docs.map((d) => ({
      id: d.id, title: d.title, chunks: d.chunks.length,
      chars: d.chunks.reduce((n, c) => n + c.text.length, 0), createdAt: d.createdAt,
    })),
    events: brain.events.slice(0, 200),
    cards: brain.cards.slice(0, 1000),
    mastery: brain.mastery,
  };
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
  return Boolean(findCode(code, codes));
}
/** 解析 CODE 或 CODE:额度:天数；返回 {code, quota|null, days|null} 列表。 */
export function parseCodedQuota(value) {
  const list = Array.isArray(value) ? value : parseInviteCodes(value);
  return list.map((entry) => {
    const [code, q, d] = String(entry).split(':').map((x) => x.trim());
    const quota = q !== undefined && q !== '' && Number.isFinite(Number(q))
      ? Math.max(0, Math.floor(Number(q))) : null;
    const days = d !== undefined && d !== '' && Number.isFinite(Number(d))
      ? Math.max(0, Math.floor(Number(d))) : null;
    return { code, quota, days };
  }).filter((x) => x.code);
}
function findCode(code, entries) {
  if (typeof code !== 'string' || !code) return null;
  const given = Buffer.from(code.trim().toLowerCase());
  for (const e of entries) {
    const want = Buffer.from(e.code.trim().toLowerCase());
    if (given.length === want.length && crypto.timingSafeEqual(given, want)) return e;
  }
  return null;
}
// 免费使用：无套餐、无价格、无收款。保留导出名兼容旧引用，恒为空。
export const PAYMENT_PLANS = [];
/** 一次性邀请码生成：AI-XXXX-XXXX-XXXX，去掉易混字符。 */
export function generateInviteCode(randomBytes = crypto.randomBytes) {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(12);
  const chars = [...bytes].map((b) => alphabet[b % alphabet.length]);
  return `AI-${chars.slice(0, 4).join('')}-${chars.slice(4, 8).join('')}-${chars.slice(8, 12).join('')}`;
}
export const inviteHash = (code) => hashToken(String(code ?? '').trim().toLowerCase());
export function quotaInfo(user, now = Date.now()) {
  const expiresAt = Number(user.expiresAt) || 0;
  const daysLeft = expiresAt ? Math.ceil((expiresAt - now) / 86400000) : null;
  return {
    quotaLeft: user.quota, totalQuota: Number(user.totalQuota) || user.quota + (user.used || 0),
    used: user.used || 0, expiresAt: expiresAt || null, daysLeft,
    expired: Boolean(expiresAt && expiresAt < now),
    expiringSoon: Boolean(expiresAt && daysLeft !== null && daysLeft <= 7 && daysLeft >= 0),
    lowQuota: user.quota <= 10,
    usage: {
      tutorRounds: user.used || 0,
      ttsCalls: Number(user.ttsCalls) || 0,
      ttsChars: Number(user.ttsChars) || 0,
      lastUsedAt: Number(user.lastUsedAt) || null,
    },
  };
}
function grantQuota(user, quota, days, now = Date.now()) {
  const q = Math.max(0, Math.floor(Number(quota) || 0));
  const d = Math.max(0, Math.floor(Number(days) || 0));
  user.quota = (Number(user.quota) || 0) + q;
  user.totalQuota = (Number(user.totalQuota) || (Number(user.quota) - q) + (user.used || 0)) + q;
  if (d > 0) {
    const base = Math.max(now, Number(user.expiresAt) || 0);
    user.expiresAt = base + d * 86400000;
  }
  return quotaInfo(user, now);
}


// ---------- 用户自选模型 + 自填 API（加密存账号，绝不回显） ----------
// 用户可以在「我的」里选自动切换或指定一家，并扫码/在本机填自己的 API。
// 密钥用 AES-256-GCM 加密后存账号（AAD=用户名:供应商，防串号挪用），
// 接口只回 ownKeyConfigured 布尔，任何响应/日志都不出现密钥明文或尾号。
export function userKeyCipher(secret) {
  const key = crypto.createHash('sha256').update(String(secret)).digest();
  return {
    encrypt(username, providerId, apiKey) {
      const iv = crypto.randomBytes(12);
      const c = crypto.createCipheriv('aes-256-gcm', key, iv);
      c.setAAD(Buffer.from(`${username}:${providerId}`));
      const data = Buffer.concat([c.update(String(apiKey), 'utf8'), c.final()]);
      return {
        v: 1, iv: iv.toString('base64url'),
        tag: c.getAuthTag().toString('base64url'),
        data: data.toString('base64url'),
      };
    },
    decrypt(username, providerId, rec) {
      try {
        if (!rec || rec.v !== 1) return '';
        const d = crypto.createDecipheriv('aes-256-gcm', key,
          Buffer.from(rec.iv, 'base64url'));
        d.setAAD(Buffer.from(`${username}:${providerId}`));
        d.setAuthTag(Buffer.from(rec.tag, 'base64url'));
        return Buffer.concat([
          d.update(Buffer.from(rec.data, 'base64url')), d.final(),
        ]).toString('utf8');
      } catch { return ''; } // 主密钥换了/记录损坏：当未填，不抛错不回显
    },
  };
}

function resolveUserKeySecret(opts) {
  const given = opts.userKeySecret ?? process.env.USER_API_KEY_SECRET;
  if (given) return String(given);
  if (opts.dataFile) {
    // 未设环境变量时在数据文件旁生成独立密钥文件（0600），重启不丢；
    // 正式部署仍建议用 USER_API_KEY_SECRET 并单独备份。
    const file = `${path.resolve(opts.dataFile)}.userkey-secret`;
    try {
      const existing = fs.readFileSync(file, 'utf8').trim();
      if (existing.length >= 32) return existing;
    } catch { /* 不存在则生成 */ }
    const secret = crypto.randomBytes(32).toString('hex');
    try {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, secret, { mode: 0o600, flag: 'wx' });
      return secret;
    } catch {
      try { return fs.readFileSync(file, 'utf8').trim(); } catch { /* fallthrough */ }
    }
    console.warn('警告：用户 API 加密密钥文件写不进去，本次进程用临时密钥，重启后自填密钥需重填；请设置 USER_API_KEY_SECRET');
  }
  return crypto.randomBytes(32).toString('hex'); // 纯内存演示：进程内有效
}

const PROVIDER_IDS = new Set(MODEL_PROVIDERS.map((d) => d.id));
export function validateUserKeyInput(body) {
  const providerId = String(body?.providerId ?? '').trim().toLowerCase();
  if (!PROVIDER_IDS.has(providerId)) {
    const e = new Error('模型不存在'); e.statusCode = 400; throw e;
  }
  const apiKey = String(body?.apiKey ?? '').trim();
  if (apiKey.length < 8 || apiKey.length > 512 || /\s/.test(apiKey)) {
    const e = new Error('API 密钥格式不对（8-512 位、不能有空格）');
    e.statusCode = 400; throw e;
  }
  const model = String(body?.model ?? '').trim();
  if (model && (model.length > 120 || !/^[\w\-./:]+$/.test(model))) {
    const e = new Error('模型名格式不对'); e.statusCode = 400; throw e;
  }
  const url = String(body?.url ?? '').trim();
  if (url && providerId !== 'cloudflare') {
    const e = new Error('这家不用填地址'); e.statusCode = 400; throw e;
  }
  if (url && !/^https:\/\/api\.cloudflare\.com\/client\/v4\/accounts\/[A-Za-z0-9_-]+\/ai\/v1\/chat\/completions$/.test(url)) {
    const e = new Error('Cloudflare 地址不对'); e.statusCode = 400; throw e;
  }
  if (providerId === 'cloudflare' && !url) {
    const e = new Error('Cloudflare 还要填带账号 ID 的地址');
    e.statusCode = 400; throw e;
  }
  return { providerId, apiKey, model, url };
}

/** 手机扫码填 API 页：密码框输入，提交后清空，页面不回显密钥。 */
export function fillKeyPageHtml() {
  const options = MODEL_PROVIDERS.map((d) =>
    `<option value="${d.id}">${d.label}</option>`).join('');
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>填 API · AI私教</title>
<style>
body{font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;margin:0;background:#F6F3EC;color:#1C2A26}
.wrap{max-width:520px;margin:0 auto;padding:22px 18px 40px}
h1{font-size:26px;margin:6px 0 14px}label{display:block;font-weight:700;margin:16px 0 6px}
select,input{width:100%;box-sizing:border-box;border:1.5px solid #CFC8B8;border-radius:14px;padding:14px;font-size:16px;background:#fff}
.big{display:block;width:100%;border:0;border-radius:18px;padding:18px;font-size:19px;font-weight:800;margin-top:20px;cursor:pointer;background:#D9481F;color:#fff}
.msg{margin-top:14px;font-size:15px;line-height:1.75;font-weight:600}
</style></head><body><div class="wrap">
<h1>填 API</h1>
<label>模型</label><select id="provider">${options}</select>
<label>API 密钥</label>
<input id="apiKey" type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="粘贴密钥">
<label>模型名（可不填）</label>
<input id="model" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="不填用默认">
<div id="urlWrap" style="display:none"><label>Cloudflare 地址</label>
<input id="url" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="https://api.cloudflare.com/client/v4/accounts/账号ID/ai/v1/chat/completions"></div>
<button class="big" id="save">保存</button>
<div class="msg" id="msg"></div>
</div><script>
var code=new URLSearchParams(location.search).get('code')||'';
var msg=document.getElementById('msg');
if(!code)msg.textContent='链接里没有配对码，请重新扫电脑上的二维码。';
document.getElementById('provider').onchange=function(){
  document.getElementById('urlWrap').style.display=this.value==='cloudflare'?'block':'none';
};
document.getElementById('save').onclick=function(){
  var btn=this,keyEl=document.getElementById('apiKey');
  if(!code)return;
  btn.disabled=true;msg.textContent='正在保存…';
  fetch('/models/key-pair/submit',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({code:code,
      providerId:document.getElementById('provider').value,
      apiKey:keyEl.value,
      model:document.getElementById('model').value,
      url:document.getElementById('url').value})})
  .then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})})
  .then(function(res){
    keyEl.value='';
    if(res.ok){msg.textContent='✅ 已保存，看电脑屏幕。这个码已失效。';btn.style.display='none'}
    else{btn.disabled=false;msg.textContent='没保存上：'+(res.d.error||'请重新扫码再试')}
  }).catch(function(){keyEl.value='';btn.disabled=false;msg.textContent='网络不通，没保存上。连上网再点一次。'});
};
</script></body></html>`;
}

// ---------- 持久化（含哈希不含明文；测试传临时文件） ----------
// 两种后端，数据形状一致（{users, tokens} 内存对象 + save() 落盘）：
//  - json（默认）：data.json 原子替换写，零依赖、任何 Node 版本可跑；
//    缺点是整文件重写、只能靠文件级备份（restic），不能用 Litestream。
//  - sqlite：DATA_FILE 以 .db/.sqlite/.sqlite3 结尾或 DATA_BACKEND=sqlite
//    时启用，Node >= 22.5 内置 node:sqlite（无第三方包），WAL 模式，
//    可由 Litestream 持续复制。save() 在单事务内全量同步 users/tokens
//    两张表（与 JSON 同语义）；用户量到数千后应再拆逐行仓储，当前
//    内测/小规模足够。单进程独占写入，不要多实例共用同一库文件。
export function detectDataBackend(dataFile, backend) {
  const b = String(backend ?? process.env.DATA_BACKEND ?? '').trim().toLowerCase();
  if (b === 'json' || b === 'sqlite') return b;
  if (b) throw new Error(`DATA_BACKEND 必须是 json 或 sqlite，收到：${b}`);
  return dataFile && /\.(?:db|sqlite3?)$/i.test(dataFile) ? 'sqlite' : 'json';
}

function readDataJsonFile(file) {
  // 文件损坏时报错，绝不静默清空用户数据
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`数据文件形状不对（应为 {users, tokens}）：${file}`);
  }
  data.users ??= {};
  data.tokens ??= {};
  data.orders ??= {};
  data.invites ??= {};
  if (typeof data.users !== 'object' || typeof data.tokens !== 'object'
    || typeof data.orders !== 'object' || typeof data.invites !== 'object') {
    throw new Error(`数据文件 users/tokens/orders/invites 应为对象：${file}`);
  }
  return data;
}

function openSqlite(dataFile) {
  let DatabaseSync;
  try {
    ({ DatabaseSync } = createRequire(import.meta.url)('node:sqlite'));
  } catch {
    throw new Error(
      'SQLite 后端需要 Node >= 22.5（内置 node:sqlite）；当前 Node 不支持，'
      + '请升级 Node，或把 DATA_FILE 改回 data.json 继续用 JSON 后端');
  }
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  const db = new DatabaseSync(dataFile);
  try {
    db.exec(`PRAGMA journal_mode = WAL;
             PRAGMA synchronous = FULL;
             PRAGMA foreign_keys = ON;
             PRAGMA busy_timeout = 5000;
             CREATE TABLE IF NOT EXISTS users (
               username TEXT PRIMARY KEY, stage TEXT NOT NULL DEFAULT '',
               grade TEXT NOT NULL DEFAULT '', password_hash TEXT NOT NULL,
               quota INTEGER NOT NULL DEFAULT 0, used INTEGER NOT NULL DEFAULT 0,
               created_at INTEGER NOT NULL DEFAULT 0);
             CREATE TABLE IF NOT EXISTS tokens (
               token_hash TEXT PRIMARY KEY, username TEXT NOT NULL,
               created_at INTEGER NOT NULL DEFAULT 0,
               expires_at INTEGER NOT NULL DEFAULT 0);
             CREATE TABLE IF NOT EXISTS meta (
               key TEXT PRIMARY KEY, value TEXT NOT NULL);
             CREATE TABLE IF NOT EXISTS invites (
               code_hash TEXT PRIMARY KEY, quota INTEGER NOT NULL DEFAULT 0,
               days INTEGER NOT NULL DEFAULT 0,
               created_at INTEGER NOT NULL DEFAULT 0,
               used_by TEXT NOT NULL DEFAULT '',
               used_at INTEGER NOT NULL DEFAULT 0);
             CREATE TABLE IF NOT EXISTS orders (
               id TEXT PRIMARY KEY, username TEXT NOT NULL, plan_id TEXT NOT NULL,
               quota INTEGER NOT NULL DEFAULT 0, days INTEGER NOT NULL DEFAULT 0,
               status TEXT NOT NULL DEFAULT 'pending_manual',
               created_at INTEGER NOT NULL DEFAULT 0,
               confirmed_at INTEGER NOT NULL DEFAULT 0);`);
    // 旧库补列（额度/到期/用量），已有列忽略
    for (const col of ['expires_at INTEGER NOT NULL DEFAULT 0',
      'total_quota INTEGER NOT NULL DEFAULT 0',
      'tts_calls INTEGER NOT NULL DEFAULT 0',
      'tts_chars INTEGER NOT NULL DEFAULT 0',
      'last_used_at INTEGER NOT NULL DEFAULT 0',
      "redeemed_json TEXT NOT NULL DEFAULT '[]'",
      "tts_month TEXT NOT NULL DEFAULT ''",
      'tts_month_chars INTEGER NOT NULL DEFAULT 0',
      "invite_mark TEXT NOT NULL DEFAULT ''",
      "brain_json TEXT NOT NULL DEFAULT '{}'",
      "model_json TEXT NOT NULL DEFAULT '{}'"]) {
      try { db.exec(`ALTER TABLE users ADD COLUMN ${col}`); } catch { /* 已有 */ }
    }
    // 库文件含密码/token 哈希：收紧权限（WAL/SHM 随主文件同目录）
    for (const f of [dataFile, `${dataFile}-wal`, `${dataFile}-shm`]) {
      try { if (fs.existsSync(f)) fs.chmodSync(f, 0o600); } catch { /* 非 POSIX 忽略 */ }
    }
  } catch (e) { try { db.close(); } catch { /* ignore */ } throw e; }
  return db;
}

function loadSqliteData(db) {
  const data = { users: {}, tokens: {}, orders: {}, invites: {} };
  for (const r of db.prepare('SELECT * FROM users').all()) {
    let redeemed = [];
    try { redeemed = JSON.parse(r.redeemed_json || '[]'); } catch { redeemed = []; }
    data.users[r.username] = {
      username: r.username, stage: r.stage, grade: r.grade,
      passwordHash: r.password_hash, quota: r.quota, used: r.used,
      createdAt: r.created_at, expiresAt: r.expires_at || 0,
      totalQuota: r.total_quota || (r.quota + r.used),
      ttsCalls: r.tts_calls || 0, ttsChars: r.tts_chars || 0,
      lastUsedAt: r.last_used_at || 0,
      redeemed: Array.isArray(redeemed) ? redeemed : [],
      ttsMonth: r.tts_month || '', ttsMonthChars: r.tts_month_chars || 0,
      inviteMark: r.invite_mark || '',
      brain: (() => { try { return JSON.parse(r.brain_json || '{}'); } catch { return {}; } })(),
      modelSettings: (() => { try { return JSON.parse(r.model_json || '{}'); } catch { return {}; } })(),
    };
  }
  try {
    for (const r of db.prepare('SELECT * FROM orders').all()) {
      data.orders[r.id] = {
        id: r.id, username: r.username, planId: r.plan_id, quota: r.quota,
        days: r.days, status: r.status, createdAt: r.created_at,
        confirmedAt: r.confirmed_at || 0,
      };
    }
  } catch { /* 旧库无 orders 表时 openSqlite 已建，忽略 */ }
  try {
    for (const r of db.prepare('SELECT * FROM invites').all()) {
      data.invites[r.code_hash] = {
        quota: r.quota, days: r.days, createdAt: r.created_at,
        usedBy: r.used_by || '', usedAt: r.used_at || 0,
      };
    }
  } catch { /* 旧库无 invites 表时 openSqlite 已建，忽略 */ }
  for (const r of db.prepare('SELECT * FROM tokens').all()) {
    data.tokens[r.token_hash] = {
      username: r.username, createdAt: r.created_at, expiresAt: r.expires_at,
    };
  }
  return data;
}

function saveSqliteData(db, data) {
  const insUser = db.prepare(`INSERT INTO users
    (username, stage, grade, password_hash, quota, used, created_at,
     expires_at, total_quota, tts_calls, tts_chars, last_used_at, redeemed_json,
     tts_month, tts_month_chars, invite_mark, brain_json, model_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const insOrder = db.prepare(`INSERT INTO orders
    (id, username, plan_id, quota, days, status, created_at, confirmed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const insToken = db.prepare(`INSERT INTO tokens
    (token_hash, username, created_at, expires_at) VALUES (?, ?, ?, ?)`);
  const insInvite = db.prepare(`INSERT INTO invites
    (code_hash, quota, days, created_at, used_by, used_at)
    VALUES (?, ?, ?, ?, ?, ?)`);
  db.exec('BEGIN IMMEDIATE');
  try {
    db.exec('DELETE FROM tokens; DELETE FROM orders; DELETE FROM invites; DELETE FROM users;');
    for (const u of Object.values(data.users)) {
      insUser.run(u.username, u.stage ?? '', u.grade ?? '', u.passwordHash,
        Math.trunc(u.quota) || 0, Math.trunc(u.used) || 0, Math.trunc(u.createdAt) || 0,
        Math.trunc(u.expiresAt) || 0, Math.trunc(u.totalQuota) || 0,
        Math.trunc(u.ttsCalls) || 0, Math.trunc(u.ttsChars) || 0,
        Math.trunc(u.lastUsedAt) || 0, JSON.stringify(u.redeemed ?? []),
        u.ttsMonth ?? '', Math.trunc(u.ttsMonthChars) || 0, u.inviteMark ?? '',
        JSON.stringify(u.brain ?? {}), JSON.stringify(u.modelSettings ?? {}));
    }
    for (const o of Object.values(data.orders ?? {})) {
      insOrder.run(o.id, o.username, o.planId, Math.trunc(o.quota) || 0,
        Math.trunc(o.days) || 0, o.status ?? 'pending_manual',
        Math.trunc(o.createdAt) || 0, Math.trunc(o.confirmedAt) || 0);
    }
    for (const [hash, iv] of Object.entries(data.invites ?? {})) {
      insInvite.run(hash, Math.trunc(iv.quota) || 0, Math.trunc(iv.days) || 0,
        Math.trunc(iv.createdAt) || 0, iv.usedBy ?? '', Math.trunc(iv.usedAt) || 0);
    }
    for (const [hash, t] of Object.entries(data.tokens)) {
      insToken.run(hash, t.username, Math.trunc(t.createdAt) || 0, Math.trunc(t.expiresAt) || 0);
    }
    db.exec('COMMIT');
  } catch (e) {
    try { db.exec('ROLLBACK'); } catch { /* ignore */ }
    throw e;
  }
}

/**
 * 离线迁移：旧 data.json -> SQLite 库。保留密码哈希、额度与未过期 token，
 * 学生不用重新注册。目标库已有用户时拒绝（force=true 才覆盖）。
 * @returns {{users:number, tokens:number, dbFile:string}}
 */
export function migrateDataJsonToSqlite(jsonFile, dbFile, { force = false } = {}) {
  const data = readDataJsonFile(jsonFile);
  const db = openSqlite(dbFile);
  try {
    const existing = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    if (existing > 0 && !force) {
      throw new Error(`目标库已有 ${existing} 个用户，拒绝覆盖（确认要覆盖请加 --force）`);
    }
    saveSqliteData(db, data);
    const check = db.prepare('PRAGMA integrity_check').get();
    const verdict = Object.values(check)[0];
    if (verdict !== 'ok') throw new Error(`迁移后 integrity_check 未通过：${verdict}`);
    return {
      users: Object.keys(data.users).length,
      tokens: Object.keys(data.tokens).length,
      dbFile,
    };
  } finally { try { db.close(); } catch { /* ignore */ } }
}

function diskInfo(dir) {
  try {
    const s = fs.statfsSync(dir);
    const freeBytes = Number(s.bavail) * Number(s.bsize);
    const totalBytes = Number(s.blocks) * Number(s.bsize);
    const freePercent = totalBytes > 0 ? Math.round((freeBytes / totalBytes) * 1000) / 10 : null;
    // 余量过低时写库/备份都会先出问题，提前报不健康（不调模型）
    return { freeBytes, freePercent, ok: freeBytes >= 100 * 1024 * 1024 && (freePercent ?? 100) >= 5 };
  } catch { return { freeBytes: null, freePercent: null, ok: false }; }
}

function createStore(dataFile, opts = {}) {
  if (!dataFile) {
    // 纯内存（本地演示/旧测试兼容模式）：深度检查会如实报不可持久化
    return {
      data: { users: {}, tokens: {}, orders: {}, invites: {} }, save: () => {}, backend: 'memory',
      health: () => ({ backend: 'memory', writable: false, integrity: false }),
      close: () => {},
    };
  }
  const backend = detectDataBackend(dataFile, opts.backend);

  if (backend === 'sqlite') {
    const db = openSqlite(dataFile);
    let data = loadSqliteData(db);
    const importFile = opts.importJsonFile ?? process.env.DATA_JSON_IMPORT;
    if (importFile && Object.keys(data.users).length === 0 && fs.existsSync(importFile)) {
      data = readDataJsonFile(importFile);
      saveSqliteData(db, data);
      console.log(`已从 ${importFile} 一次性导入 ${Object.keys(data.users).length} 个用户到 SQLite；`
        + '请核对无误后改名留档旧 data.json 并去掉 DATA_JSON_IMPORT');
    } else if (importFile && Object.keys(data.users).length > 0) {
      console.warn('警告：SQLite 库已有用户，忽略 DATA_JSON_IMPORT（不会覆盖现有数据）');
    }
    return {
      data, backend,
      save: () => saveSqliteData(db, data),
      health: () => {
        let integrity = false; let writable = false; let journalMode = null;
        try {
          integrity = Object.values(db.prepare('PRAGMA quick_check').get())[0] === 'ok';
          journalMode = String(Object.values(db.prepare('PRAGMA journal_mode').get())[0] ?? '');
          // 写探针：事务内写 meta 再回滚，验证真能拿到写锁且不留痕
          db.exec('BEGIN IMMEDIATE');
          try {
            db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('health_probe', ?)")
              .run(String(Date.now()));
            writable = true;
          } finally { db.exec('ROLLBACK'); }
        } catch { /* writable/integrity 保持 false */ }
        return { backend, writable, integrity, journalMode };
      },
      close: () => { try { db.close(); } catch { /* ignore */ } },
    };
  }

  // JSON 后端
  let data = { users: {}, tokens: {}, orders: {}, invites: {} };
  if (fs.existsSync(dataFile)) data = readDataJsonFile(dataFile);
  const save = () => {
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
    const tmp = `${dataFile}.tmp-${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
    fs.renameSync(tmp, dataFile); // 原子替换，防写一半断电损坏
  };
  return {
    data, save, backend,
    health: () => {
      let writable = false; let integrity = false;
      const dir = path.dirname(dataFile);
      const probe = path.join(dir, `.health-probe-${process.pid}-${crypto.randomBytes(4).toString('hex')}`);
      try {
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(probe, 'ok', { mode: 0o600 });
        fs.unlinkSync(probe);
        writable = true;
        // 已有数据文件必须还能解析；尚不存在（还没人注册）不算损坏
        integrity = !fs.existsSync(dataFile)
          || (() => { readDataJsonFile(dataFile); return true; })();
      } catch {
        try { if (fs.existsSync(probe)) fs.unlinkSync(probe); } catch { /* ignore */ }
      }
      return { backend, writable, integrity };
    },
    close: () => {},
  };
}

const USERNAME_RE = /^[\p{L}\p{N}_-]{2,32}$/u;
const publicUser = (u) => ({ username: u.username, stage: u.stage ?? '', grade: u.grade ?? '' });

/**
 * 创建中转服务器。
 * @param {object} [opts]
 * @param {string} [opts.apiKey] DeepSeek 密钥（旧签名），默认读 DEEPSEEK_API_KEY；
 *   注入 fetchImpl（测试 mock / 本地保险库代理）时可不传。
 * @param {object} [opts.providerKeys] 按 id 注入各家密钥
 *   {gemini,doubao,qwen,baidu,tencent,groq,sambanova,modelscope,
 *   openrouter,nvidia,cohere,glm,cerebras,cloudflare,huggingface,
 *   siliconflow,deepseek}；不传则读各家环境变量（见文件头）。
 *   免费优先、DeepSeek 最后自动切换。
 * @param {object} [opts.providerModels] 按 id 覆盖模型名（测试用）
 * @param {string} [opts.providerOrder] 免费家顺序，默认读 MODEL_PROVIDER_ORDER
 * @param {Function} [opts.fetchImpl] 上游 fetch 注入（测试/本地代理用）
 * @param {string} [opts.speechifyApiKey] Speechify 密钥，默认读
 *   SPEECHIFY_API_KEY；未配置时 /tts 明示回退本地语音
 * @param {Function} [opts.speechifyFetchImpl] Speechify fetch 注入（测试用）
 * @param {string} [opts.model] DeepSeek 模型，默认 DEEPSEEK_MODEL 或 deepseek-flash
 * @param {string} [opts.dataFile] 持久化文件；不传为纯内存演示模式。
 *   .db/.sqlite/.sqlite3 结尾用 SQLite，其余用 JSON（见 detectDataBackend）
 * @param {string} [opts.dataBackend] 'json'|'sqlite'，默认读 DATA_BACKEND/后缀
 * @param {string} [opts.importJsonFile] SQLite 空库时一次性导入旧 data.json
 * @param {boolean} [opts.trustProxy] 默认读 TRUST_PROXY；仅本机 Caddy 反代时开
 * @param {string|string[]} [opts.inviteCodes] 默认读 INVITE_CODES，未设用演示码
 * @param {number} [opts.initialQuota] 默认读 INITIAL_QUOTA 或 100
 * @param {boolean} [opts.requireAuth] /tutor 是否强制 Bearer token。默认：传了
 *   dataFile/inviteCodes/initialQuota 或 REQUIRE_AUTH=true 时强制；旧签名直调
 *   （本地演示/旧测试）不强制。正式启动入口始终强制。
 * @param {string} [opts.corsOrigin] 默认 CORS_ORIGIN 或 *
 * @param {{windowMs?:number, auth?:number, tutor?:number, pair?:number,
 *   upload?:number}} [opts.rateLimits] 固定窗口限流，默认可由 RATE_LIMIT_* 覆盖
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
<title>拍照传题 · AI私教</title>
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
  const fetchImpl = opts.fetchImpl;
  // 多模型链：免费优先、DeepSeek 最后。旧签名直调（传了 apiKey/fetchImpl
  // 且没注入 providerKeys）只走 DeepSeek 一家，保持旧测试/演示行为；
  // 正式启动不传这些，读环境变量里配了密钥的全部免费家 + DeepSeek。
  const legacySingle = (opts.apiKey !== undefined || fetchImpl)
    && !opts.providerKeys && !opts.providerOrder;
  const providers = buildModelProviders({
    apiKey: opts.apiKey, model: opts.model,
    providerKeys: opts.providerKeys, providerModels: opts.providerModels,
    providerVisionModels: opts.providerVisionModels,
    providerOrder: opts.providerOrder,
    env: legacySingle ? {} : process.env,
  }).map((pr) => {
    if (legacySingle && pr.id !== 'deepseek') return { ...pr, apiKey: '', configured: false };
    // 注入 fetchImpl 时无密钥也可调（代理出站换入密钥）
    if (fetchImpl && (legacySingle || opts.providerKeys?.[pr.id] === '')) {
      return { ...pr, configured: true };
    }
    return pr;
  });
  const router = createModelRouter(providers, { fetchImpl: fetchImpl ?? fetch });
  const modelConfigured = router.configured || Boolean(fetchImpl);
  // /health 的 model = 当前第一选择（免费家配了就显示免费家）
  const model = providers.find((pr) => pr.configured)?.model
    ?? opts.model ?? process.env.DEEPSEEK_MODEL ?? DEFAULT_MODEL;
  const speechifyApiKey = opts.speechifyApiKey ?? process.env.SPEECHIFY_API_KEY;
  const speechifyFetchImpl = opts.speechifyFetchImpl;
  const speechifyVoiceId = opts.speechifyVoiceId
    ?? process.env.SPEECHIFY_VOICE_ID ?? SPEECHIFY_VOICE_ID;
  const speechifyModel = opts.speechifyModel
    ?? process.env.SPEECHIFY_MODEL ?? SPEECHIFY_MODEL;
  // 一人一码：只认老师批量生成的一次性邀请码。旧共用邀请码（环境变量
  // INVITE_CODES）已作废、永不接受；opts.inviteCodes 仅作测试/本地种子，
  // 每条也是一次性码。已用旧码注册的账号保留，登录不受影响。
  const inviteEntries = parseCodedQuota(opts.inviteCodes ?? '');
  const inviteCodes = inviteEntries.map((e) => e.code);
  const redeemEntries = parseCodedQuota(opts.redeemCodes ?? process.env.REDEEM_CODES ?? '');
  const adminToken = opts.adminToken ?? process.env.ADMIN_TOKEN ?? '';
  // 免费使用：不收费、无套餐、无收款码。只凭邀请码注册（一人一码）。
  const paymentInfo = {
    free: true, plans: [], configured: false,
    notice: 'AI私教免费使用，不收费。凭老师发的邀请码注册，一人一码；额度用完联系老师补，不要向任何人付款。',
  };
  const envQuota = Number(process.env.INITIAL_QUOTA);
  const initialQuota = opts.initialQuota
    ?? (process.env.INITIAL_QUOTA && Number.isFinite(envQuota)
      ? Math.max(0, Math.floor(envQuota)) : 100);
  const envDays = Number(process.env.QUOTA_DAYS);
  const initialDays = opts.initialDays
    ?? (process.env.QUOTA_DAYS && Number.isFinite(envDays)
      ? Math.max(0, Math.floor(envDays)) : 90);
  const requireAuth = opts.requireAuth
    ?? (process.env.REQUIRE_AUTH === 'true'
      || Boolean(opts.dataFile || opts.inviteCodes || opts.initialQuota !== undefined));
  const corsOrigin = opts.corsOrigin ?? process.env.CORS_ORIGIN ?? '*';
  const tokenTtlMs = (Number(process.env.TOKEN_TTL_DAYS) || 30) * 24 * 3600 * 1000;
  const trustProxy = opts.trustProxy ?? (process.env.TRUST_PROXY === 'true');
  const store = createStore(opts.dataFile, {
    backend: opts.dataBackend, importJsonFile: opts.importJsonFile,
  });
  store.data.invites ??= {};
  for (const e of inviteEntries) {
    const h = inviteHash(e.code);
    if (!store.data.invites[h]) {
      store.data.invites[h] = { quota: e.quota ?? 0, days: e.days ?? 0,
        createdAt: Date.now(), usedBy: '', usedAt: 0 };
    }
  }
  const startedAt = Date.now();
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
  const keyCipher = userKeyCipher(resolveUserKeySecret(opts));
  const keyPairs = new Map(); // pairId -> {codeHash, username, expiresAt, status, providerId}
  const userRouters = new Map(); // 缓存按账号路由器（保留冷却状态）
  const modelSettingsOf = (user) => {
    user.modelSettings ??= {};
    user.modelSettings.keys ??= {};
    if (!user.modelSettings.pref) user.modelSettings.pref = { mode: 'auto', providerId: '' };
    return user.modelSettings;
  };
  const ownKeyOf = (user, providerId) => {
    const rec = modelSettingsOf(user).keys[providerId];
    return rec ? keyCipher.decrypt(user.username, providerId, rec) : '';
  };
  const publicModels = (user) => {
    const ms = modelSettingsOf(user);
    return {
      pref: ms.pref,
      providers: providers.map((pr) => ({
        id: pr.id, label: pr.label, free: pr.free, vision: pr.vision !== false,
        model: ms.keys[pr.id]?.model || pr.model,
        serverConfigured: Boolean(pr.configured),
        ownKeyConfigured: Boolean(ownKeyOf(user, pr.id)),
        configured: Boolean(pr.configured || ownKeyOf(user, pr.id)),
      })),
    };
  };
  // 按账号组装路由器：自己的密钥优先于服务器密钥；指定一家就只用那家；
  // allowServer=false（额度用完/到期）时只走自己的密钥，不蹭服务器额度。
  const routerForUser = (user, allowServer) => {
    if (!user) return router;
    const ms = modelSettingsOf(user);
    const sig = hashToken(JSON.stringify([ms.pref, ms.keys, allowServer,
      providers.map((pr) => [pr.id, pr.configured, pr.model])]));
    const cacheKey = `${user.username}|${sig}`;
    if (userRouters.has(cacheKey)) return userRouters.get(cacheKey);
    let list = providers.map((pr) => {
      const own = ownKeyOf(user, pr.id);
      const rec = ms.keys[pr.id] ?? {};
      const url = pr.id === 'cloudflare' && rec.url ? rec.url : pr.url;
      if (own) {
        return { ...pr, url, apiKey: own, ownKey: true,
          model: rec.model || pr.model,
          visionModel: rec.model || pr.visionModel,
          configured: Boolean(url) };
      }
      if (!allowServer) return { ...pr, apiKey: '', ownKey: false, configured: false };
      return { ...pr, ownKey: false };
    });
    if (ms.pref.mode === 'provider' && PROVIDER_IDS.has(ms.pref.providerId)) {
      list = list.filter((pr) => pr.id === ms.pref.providerId);
    }
    const r = createModelRouter(list, { fetchImpl: fetchImpl ?? fetch });
    if (userRouters.size > 500) userRouters.clear();
    userRouters.set(cacheKey, r);
    return r;
  };
  const saveModelSettings = (user, mutate) => {
    const before = JSON.stringify(modelSettingsOf(user));
    mutate(modelSettingsOf(user));
    try { store.save(); } catch {
      user.modelSettings = JSON.parse(before);
      const e = new Error('服务器保存失败，请稍后再试'); e.statusCode = 500; throw e;
    }
    for (const k of [...userRouters.keys()]) {
      if (k.startsWith(`${user.username}|`)) userRouters.delete(k);
    }
  };

  // 应用层固定窗口限流（已存在，部署时与 Caddy 限流/fail2ban 分层）：
  // auth/upload 按 IP，tutor/pair 按用户（无用户时按 IP）。默认每 60 秒
  // auth 20、tutor 30、pair 30、upload 20，可用 RATE_LIMIT_* 环境变量调。
  const envInt = (name, fallback) => {
    const n = Number(process.env[name]);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
  };
  const rl = {
    windowMs: envInt('RATE_LIMIT_WINDOW_MS', 60_000),
    auth: envInt('RATE_LIMIT_AUTH', 20),
    tutor: envInt('RATE_LIMIT_TUTOR', 30),
    pair: envInt('RATE_LIMIT_PAIR', 30),
    upload: envInt('RATE_LIMIT_UPLOAD', 20),
    tts: envInt('RATE_LIMIT_TTS', 60),
    ...(opts.rateLimits ?? {}),
  };
  const buckets = new Map();
  const guestTtsChars = new Map(); // 游客听澜每日字数（按IP，内存）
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

  function clientIp(req) {
    // 经本机 Caddy 反代时 socket 地址恒为 127.0.0.1，不看转发头的话
    // auth/upload 限流会变成全站共用一个桶。仅 TRUST_PROXY=true（且
    // 中转只绑 127.0.0.1、Caddy 是唯一入口）时才信 X-Forwarded-For。
    if (trustProxy) {
      const first = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim();
      if (/^[0-9a-fA-F:.]{2,64}$/.test(first)) return first;
    }
    return req.socket.remoteAddress ?? 'unknown';
  }

  // 深度健康检查：不调模型、不回文件路径/用户数。结果缓存 5 秒，
  // 防监控高频轮询把写探针变成磁盘压力；关键项失败 -> 503。
  let deepCache = null;
  function deepHealth() {
    if (deepCache && Date.now() - deepCache.at < 5000) return deepCache.result;
    const data = store.health();
    const disk = opts.dataFile
      ? diskInfo(path.dirname(path.resolve(opts.dataFile)))
      : { freeBytes: null, freePercent: null, ok: false };
    const checks = {
      data,
      disk,
      modelConfigured,
      modelProviders: router.status(),
      ttsConfigured: Boolean(speechifyApiKey || speechifyFetchImpl),
      ttsVoice: speechifyVoiceId,
      demoInviteCode: false, oneTimeInvites: true,
      requireAuth,
      trustProxy,
    };
    const ok = Boolean(data.writable && data.integrity && disk.ok
      && checks.modelConfigured && requireAuth && !checks.demoInviteCode);
    const result = {
      ok, model, uptimeSec: Math.floor((Date.now() - startedAt) / 1000), checks,
    };
    deepCache = { at: Date.now(), result };
    return result;
  }

  const server = http.createServer(async (req, res) => {
    const send = (code, obj, headers = {}) => {
      res.writeHead(code, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Private-Network': 'true',
        'Access-Control-Max-Age': '86400',
        ...headers,
      });
      res.end(obj === undefined ? undefined : JSON.stringify(obj));
    };
    const fail = (code, message, headers) => send(code, { error: message }, headers);
    const ip = clientIp(req);
    const url = new URL(req.url, 'http://localhost');
    const { pathname } = url;

    try {
      if (req.method === 'OPTIONS') return send(204, undefined);

      // 同域名托管私教页面：手机直接打开 https://服务器/app 注册，
      // 避开 iOS 文件预览（file:// 不透明源）拦截跨域 fetch 的问题。
      if ((req.method === 'GET' || req.method === 'HEAD')
        && (pathname === '/' || pathname === '/app' || pathname === '/index.html')) {
        const here = path.dirname(fileURLToPath(import.meta.url));
        const candidates = [path.join(here, 'app.html'),
          path.join(here, '..', 'experience.html')];
        let html = null;
        for (const f of candidates) {
          try { html = fs.readFileSync(f); break; } catch { /* try next */ }
        }
        if (!html) return fail(404, '私教页面未部署');
        const etag = '"' + crypto.createHash('sha256').update(html).digest('hex').slice(0, 16) + '"';
        if (req.headers['if-none-match'] === etag) {
          res.writeHead(304, { ETag: etag, 'Cache-Control': 'no-cache' });
          return res.end();
        }
        const gz = zlib.gzipSync(html, { level: 9 });
        const useGz = /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
          ETag: etag,
          Vary: 'Accept-Encoding',
          ...(useGz ? { 'Content-Encoding': 'gzip' } : {}),
          'Content-Length': useGz ? gz.length : html.length,
        });
        return res.end(req.method === 'HEAD' ? undefined : (useGz ? gz : html));
      }

      // 典型题型数据拆分文件（app.html 过大拆出，推送与加载都更轻）
      if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/app-typical-data.js') {
        const here = path.dirname(fileURLToPath(import.meta.url));
        let js = null;
        try { js = fs.readFileSync(path.join(here, 'app-typical-data.js')); } catch { /* missing */ }
        if (!js) return fail(404, '题型数据未部署');
        const etag = '"' + crypto.createHash('sha256').update(js).digest('hex').slice(0, 16) + '"';
        if (req.headers['if-none-match'] === etag) {
          res.writeHead(304, { ETag: etag, 'Cache-Control': 'no-cache' });
          return res.end();
        }
        const gz = zlib.gzipSync(js, { level: 9 });
        const useGz = /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
        res.writeHead(200, {
          'Content-Type': 'text/javascript; charset=utf-8',
          'Cache-Control': 'no-cache',
          ETag: etag,
          Vary: 'Accept-Encoding',
          ...(useGz ? { 'Content-Encoding': 'gzip' } : {}),
          'Content-Length': useGz ? gz.length : js.length,
        });
        return res.end(req.method === 'HEAD' ? undefined : (useGz ? gz : js));
      }

      if (req.method === 'GET' && (pathname === '/health' || pathname === '/health/deep')) {
        const deep = pathname === '/health/deep'
          || ['1', 'true'].includes((url.searchParams.get('deep') ?? '').toLowerCase());
        if (!deep) return send(200, { ok: true, model }); // 浅检查保持旧形状
        const retry = rateLimited(`health:${ip}`, 30);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const result = deepHealth();
        return send(result.ok ? 200 : 503, result,
          { 'Cache-Control': 'no-store' });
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
        const name = username.trim();
        if (Object.keys(store.data.users).some(
          (k) => k.toLowerCase() === name.toLowerCase())) {
          return fail(409, '用户名已被注册');
        }
        // 一人一码：优先认老师批量生成的一次性邀请码，用过即失效绑定账号。
        store.data.invites ??= {};
        const genHash = typeof inviteCode === 'string' && inviteCode.trim()
          ? inviteHash(inviteCode) : '';
        const genInvite = genHash ? store.data.invites[genHash] : null;
        let invite = null;
        let consumeGen = null;
        if (genInvite) {
          if (genInvite.usedBy) {
            return fail(403, '这个邀请码已被使用（一人一码），请联系老师发新码');
          }
          invite = { code: String(inviteCode).trim(),
            quota: genInvite.quota || null, days: genInvite.days || null };
          consumeGen = genInvite;
        } else {
          return fail(403, '邀请码不正确或已作废，请填老师发的一人一码新邀请码');
        }
        const inviteMark = hashToken(String(invite.code).toLowerCase());
        const q0 = invite.quota ?? initialQuota;
        const d0 = invite.days ?? initialDays;
        const user = {
          username: name,
          stage: typeof stage === 'string' ? stage.slice(0, 20) : '',
          grade: typeof grade === 'string' ? grade.slice(0, 20) : '',
          passwordHash: hashPassword(password),
          quota: q0, totalQuota: q0, used: 0, createdAt: Date.now(),
          expiresAt: d0 > 0 ? Date.now() + d0 * 86400000 : 0,
          ttsCalls: 0, ttsChars: 0, ttsMonth: '', ttsMonthChars: 0,
          inviteMark, lastUsedAt: 0, redeemed: [],
        };
        store.data.users[name] = user;
        if (consumeGen) { consumeGen.usedBy = name; consumeGen.usedAt = Date.now(); }
        const token = issueToken(user);
        try { store.save(); } catch {
          delete store.data.users[name];
          delete store.data.tokens[hashToken(token)];
          if (consumeGen) { consumeGen.usedBy = ''; consumeGen.usedAt = 0; }
          return fail(500, '服务器保存失败，请稍后再试');
        }
        return send(200, { token, user: publicUser(user), quota: user.quota, quotaInfo: quotaInfo(user) });
      }

      if (req.method === 'POST' && pathname === '/auth/login') {
        const retry = rateLimited(`auth:${ip}`, rl.auth);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const { username, password } = await readJson(req);
        const user = typeof username === 'string'
          ? (store.data.users[username.trim()]
            || Object.values(store.data.users).find(
              (u) => u.username.toLowerCase() === username.trim().toLowerCase()))
          : undefined;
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
        return send(200, { token, user: publicUser(user), quota: user.quota, quotaInfo: quotaInfo(user) });
      }

      if (req.method === 'GET' && pathname === '/me') {
        const user = authenticate(req);
        if (!user) return fail(401, '未登录或登录已过期');
        return send(200, {
          user: publicUser(user), quota: user.quota, used: user.used,
          quotaInfo: quotaInfo(user), usage: quotaInfo(user).usage,
        });
      }

      if (req.method === 'GET' && pathname === '/payment/info') {
        return send(200, paymentInfo);
      }

      if (req.method === 'POST' && pathname === '/payment/order') {
        // 免费使用：没有套餐和订单，不收费。
        return send(200, { free: true, payment: paymentInfo,
          notice: 'AI私教免费使用，不用购买。凭邀请码注册，一人一码。' });
      }

      if (req.method === 'POST' && pathname === '/quota/redeem') {
        const user = authenticate(req);
        if (!user) return fail(401, '请先登录');
        const retry = rateLimited(`redeem:${user.username}`, 10);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const { code } = await readJson(req);
        const entry = findCode(code, redeemEntries);
        if (!entry) return fail(403, '兑换码不正确');
        user.redeemed ??= [];
        const mark = hashToken(entry.code);
        if (user.redeemed.includes(mark)) return fail(409, '这个兑换码你已经用过了');
        if (quotaInfo(user).expired && !(entry.days > 0)) {
          return fail(400, '账号已到期，这个兑换码不带天数，兑换了也用不了，未消耗此码；请联系老师换带天数的码');
        }
        const info = grantQuota(user, entry.quota ?? initialQuota, entry.days ?? initialDays);
        user.redeemed.push(mark);
        try { store.save(); } catch { return fail(500, '服务器保存失败，请稍后再试'); }
        return send(200, { ok: true, quota: user.quota, quotaInfo: info });
      }

      if ((req.method === 'POST' && pathname === '/admin/invites/generate')
        || (req.method === 'GET' && pathname === '/admin/invites/status')) {
        const retry = rateLimited(`admin:${ip}`, 10);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        if (!adminToken) return fail(503, '服务器未配置 ADMIN_TOKEN，邀请码生成未启用');
        const given = Buffer.from(String(req.headers['x-admin-token'] ?? ''));
        const want = Buffer.from(adminToken);
        if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) {
          return fail(403, '管理员令牌不正确');
        }
        store.data.invites ??= {};
        if (pathname === '/admin/invites/status') {
          const all = Object.values(store.data.invites);
          return send(200, { total: all.length,
            used: all.filter((x) => x.usedBy).length,
            unused: all.filter((x) => !x.usedBy).length });
        }
        const body = await readJson(req);
        const count = Math.max(1, Math.min(500, Math.floor(Number(body.count) || 0)));
        if (!Number(body.count)) return fail(400, 'count 需为 1-500');
        const quota = Math.max(0, Math.floor(Number(body.quota ?? 2000)) || 0);
        const days = Math.max(0, Math.floor(Number(body.days ?? 180)) || 0);
        const codes = [];
        for (let i = 0; i < count; i++) {
          let code = generateInviteCode();
          while (store.data.invites[inviteHash(code)]) code = generateInviteCode();
          store.data.invites[inviteHash(code)] = {
            quota, days, createdAt: Date.now(), usedBy: '', usedAt: 0 };
          codes.push(code);
        }
        try { store.save(); } catch {
          for (const c of codes) delete store.data.invites[inviteHash(c)];
          return fail(500, '服务器保存失败，邀请码未生成');
        }
        // 明文只在这一次响应里出现；服务器只存哈希。
        return send(200, { codes, count: codes.length, quota, days,
          notice: '一人一码，用过即失效。清单只发给对应学生，不要公开。' });
      }

      if (req.method === 'POST' && (pathname === '/admin/grant' || pathname === '/admin/order/confirm')) {
        const retry = rateLimited(`admin:${ip}`, 10);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        if (!adminToken) return fail(503, '服务器未配置 ADMIN_TOKEN，人工开通未启用');
        const given = Buffer.from(String(req.headers['x-admin-token'] ?? ''));
        const want = Buffer.from(adminToken);
        if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) {
          return fail(403, '管理员令牌不正确');
        }
        const body = await readJson(req);
        if (pathname === '/admin/grant') {
          const target = store.data.users[String(body.username ?? '').trim()];
          if (!target) return fail(404, '用户不存在');
          const info = grantQuota(target, body.quota, body.days);
          try { store.save(); } catch { return fail(500, '服务器保存失败'); }
          return send(200, { ok: true, username: target.username, quotaInfo: info });
        }
        const order = (store.data.orders ?? {})[String(body.orderId ?? '')];
        if (!order) return fail(404, '订单不存在');
        if (order.status === 'confirmed') return fail(409, '订单已确认过');
        const target = store.data.users[order.username];
        if (!target) return fail(404, '订单用户不存在');
        const info = grantQuota(target, order.quota, order.days);
        order.status = 'confirmed'; order.confirmedAt = Date.now();
        try { store.save(); } catch { return fail(500, '服务器保存失败'); }
        return send(200, { ok: true, order, quotaInfo: info });
      }

      if (req.method === 'POST' && pathname === '/tts') {
        const hasToken = /^Bearer\s+/i.test(req.headers.authorization ?? '');
        const user = authenticate(req);
        if (hasToken && !user) return fail(401, '登录已过期，请重新登录');
        // 游客也走听澜（限流+每日字数上限防刷），否则未登录直接本地机器人声
        const retry = rateLimited(`tts:${user?.username ?? ip}`, user ? rl.tts : Math.min(rl.tts, 20));
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        if (!speechifyApiKey && !speechifyFetchImpl) {
          return send(503, {
            error: '服务器未配置 SPEECHIFY_API_KEY，云端语音未开通',
            fallback: 'local',
            message: '已回退本地语音朗读',
          });
        }
        const input = await readJson(req);
        let guestKey = null, guestLen = 0;
        if (!user) {
          const cap = Math.max(0, Number(opts.ttsGuestDayChars
            ?? process.env.TTS_GUEST_DAY_CHARS) || 5000);
          const day = new Date().toISOString().slice(0, 10);
          const key = `${day}|${ip}`;
          const used = guestTtsChars.get(key) || 0;
          const len = String(input?.text ?? '').length;
          if (cap > 0 && used + len > cap) {
            return send(402, { error: '游客云端语音今日额度用完', fallback: 'local',
              message: '游客听澜额度用完，登录后继续听澜' });
          }
          guestKey = key; guestLen = len; // 合成成功后才计数，失败不扣游客额度
        }
        if (user && quotaInfo(user).expired) {
          return send(402, { error: '账号已到期，云端语音暂停', fallback: 'local',
            message: '账号已到期，已回退本地语音；续费后恢复听澜' });
        }
        const ttsMonth = new Date().toISOString().slice(0, 7);
        const ttsCap = Math.max(0, Number(
          opts.ttsUserMonthChars ?? process.env.TTS_USER_MONTH_CHARS) || 60000);
        if (user && ttsCap > 0) {
          if (user.ttsMonth !== ttsMonth) { user.ttsMonth = ttsMonth; user.ttsMonthChars = 0; }
          if ((Number(user.ttsMonthChars) || 0) + String(input?.text ?? '').length > ttsCap) {
            return send(402, { error: '本月云端语音额度用完', fallback: 'local',
              message: '本月听澜语音额度用完，已回退本地语音，下月恢复' });
          }
        }
        const result = await callSpeechify(input?.text, {
          apiKey: speechifyApiKey,
          fetchImpl: speechifyFetchImpl ?? fetch,
          voiceId: speechifyVoiceId, model: speechifyModel,
        });
        if (!user && guestKey && !result.cached) {
          guestTtsChars.set(guestKey, (guestTtsChars.get(guestKey) || 0) + guestLen);
          if (guestTtsChars.size > 10000) guestTtsChars.clear();
        }
        if (user) {
          user.ttsCalls = (Number(user.ttsCalls) || 0) + 1;
          const chars = result.cached ? 0
            : (Number(result.billableCharacters) || String(input?.text ?? '').length);
          user.ttsChars = (Number(user.ttsChars) || 0) + chars;
          user.ttsMonthChars = (Number(user.ttsMonthChars) || 0) + chars;
          user.lastUsedAt = Date.now();
          try { store.save(); } catch { console.error('语音用量持久化失败'); }
        }
        res.writeHead(200, {
          'Content-Type': 'audio/mpeg',
          'Content-Length': result.audio.length,
          'Access-Control-Allow-Origin': corsOrigin,
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Private-Network': 'true',
        'Access-Control-Max-Age': '86400',
          'Access-Control-Expose-Headers': 'X-TTS-Voice, X-TTS-Billable-Characters, X-TTS-Cache',
          'X-TTS-Voice': speechifyVoiceId,
          'X-TTS-Cache': result.cached ? 'hit' : 'miss',
          ...(result.billableCharacters != null
            ? { 'X-TTS-Billable-Characters': String(result.billableCharacters) } : {}),
          'Cache-Control': 'no-store',
        });
        return res.end(result.audio);
      }

      if (req.method === 'POST' && pathname === '/tutor') {
        const hasToken = /^Bearer\s+/i.test(req.headers.authorization ?? '');
        const user = authenticate(req);
        if (hasToken && !user) return fail(401, '登录已过期，请重新登录');
        if (!user && requireAuth) return fail(401, '请先登录');
        const retry = rateLimited(`tutor:${user?.username ?? ip}`, rl.tutor);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const input = await readJson(req);
        if (!input || typeof input !== 'object' || Array.isArray(input)) {
          return fail(400, '请求体必须是 JSON 对象');
        }
        const messages = buildTutorMessages(input); // mode/图片非法 400，不扣额度不调上游
        // 用自己的 API 不扣额度；额度用完/到期时只走自己的 API，
        // 服务器密钥成功才扣 1 轮。
        const info0 = user ? quotaInfo(user) : null;
        const allowServer = !user
          || (!info0.expired && user.quota - (pending.get(user.username) ?? 0) > 0);
        const userRouter = routerForUser(user, allowServer);
        if (!userRouter.configured) {
          if (user && !allowServer) {
            return send(402, {
              error: info0.expired ? '额度已到期，请联系老师续费开通' : '额度不足，请联系老师充值',
              expired: info0.expired, quotaLeft: user.quota, quota: user.quota, quotaInfo: info0,
            });
          }
          if (user && modelSettingsOf(user).pref.mode === 'provider') {
            return fail(400, '选的这个模型还没填 API，去「我的」里扫码填，或改回自动切换');
          }
          return fail(500, '服务器未配置模型密钥（免费家或 DEEPSEEK_API_KEY 至少配一个，见 relay.mjs 头部清单）');
        }
        if (user && allowServer) {
          pending.set(user.username, (pending.get(user.username) ?? 0) + 1);
        }
        try {
          const result = await callTutorModel(input, { router: userRouter, messages });
          if (user && !result.ownKey) { // 服务器密钥成功才扣 1 轮
            user.quota -= 1;
            user.used += 1;
            user.lastUsedAt = Date.now();
            try { store.save(); } catch { console.error('额度持久化失败（内存中已扣）'); }
          } else if (user) {
            user.lastUsedAt = Date.now();
            try { store.save(); } catch { /* 用量时间存不上不影响讲题 */ }
          }
          const quotaLeft = user ? user.quota : null;
          return send(200, { ...result, quotaLeft, quota: quotaLeft, quotaInfo: user ? quotaInfo(user) : null });
        } finally {
          if (user && allowServer) pending.set(user.username, Math.max(0, (pending.get(user.username) ?? 1) - 1));
        }
      }



      if (req.method === 'GET' && pathname === '/vendor') {
        return send(200, { modules: VENDOR_MODULES });
      }

      // 六项目深度融合：生成引擎 + 知识库/记忆（DeepTutor 底座）
      if (req.method === 'POST' && pathname === '/generate') {
        const hasToken = /^Bearer\s+/i.test(req.headers.authorization ?? '');
        const user = authenticate(req);
        if (hasToken && !user) return fail(401, '登录已过期，请重新登录');
        if (!user && requireAuth) return fail(401, '请先登录');
        const retry = rateLimited(`tutor:${user?.username ?? ip}`, rl.tutor);
        if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
        const input = await readJson(req);
        if (!input || typeof input !== 'object' || Array.isArray(input)) {
          return fail(400, '请求体必须是 JSON 对象');
        }
        buildGenerateMessages(input); // kind/内容非法 400，不扣额度
        const info0 = user ? quotaInfo(user) : null;
        const allowServer = !user
          || (!info0.expired && user.quota - (pending.get(user.username) ?? 0) > 0);
        const userRouter = routerForUser(user, allowServer);
        if (!userRouter.configured) {
          if (user && !allowServer) {
            return send(402, {
              error: info0.expired ? '额度已到期，请联系老师续费开通' : '额度不足，请联系老师充值',
              expired: info0.expired, quotaLeft: user.quota, quotaInfo: info0,
            });
          }
          if (user && modelSettingsOf(user).pref.mode === 'provider') {
            return fail(400, '选的这个模型还没填 API，去「我的」里扫码填，或改回自动切换');
          }
          return fail(500, '服务器未配置模型密钥（免费家或 DEEPSEEK_API_KEY 至少配一个，见 relay.mjs 头部清单）');
        }
        if (user && allowServer) pending.set(user.username, (pending.get(user.username) ?? 0) + 1);
        try {
          const result = await callGenerate(input, { router: userRouter });
          if (user && !result.ownKey) {
            user.quota -= 1; user.used += 1; user.lastUsedAt = Date.now();
            try { store.save(); } catch { console.error('额度持久化失败（内存中已扣）'); }
          } else if (user) {
            user.lastUsedAt = Date.now();
            try { store.save(); } catch { /* ignore */ }
          }
          const quotaLeft = user ? user.quota : null;
          return send(200, { ...result, quotaLeft, quota: quotaLeft, quotaInfo: user ? quotaInfo(user) : null });
        } finally {
          if (user && allowServer) pending.set(user.username, Math.max(0, (pending.get(user.username) ?? 1) - 1));
        }
      }

      if (pathname === '/brain' || pathname.startsWith('/brain/')) {
        const user = authenticate(req);
        if (!user) return fail(401, '请先登录，知识库和学习记忆按账号保存');
        const brain = brainOf(user);
        if (req.method === 'GET' && pathname === '/brain') {
          return send(200, brainSummary(brain));
        }
        if (req.method === 'POST' && pathname === '/brain/doc') {
          const retry = rateLimited(`brain:${user.username}`, 30);
          if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
          const body = await readJson(req);
          const title = String(body?.title ?? '').trim().slice(0, 120);
          const text = String(body?.text ?? '').slice(0, 200000);
          if (!title || text.trim().length < 20) return fail(400, '资料标题和正文（至少20字）都要有');
          if (brain.docs.length >= 50) return fail(400, '资料库最多50份，先删一份再加');
          const docId = `doc_${crypto.randomBytes(6).toString('hex')}`;
          const chunks = chunkText(text).map((t, i) => ({ id: `${docId}#${i + 1}`, text: t }));
          if (!chunks.length) return fail(400, '正文切不出内容');
          brain.docs.push({ id: docId, title, chunks, createdAt: Date.now() });
          try { store.save(); } catch { brain.docs.pop(); return fail(500, '服务器保存失败'); }
          return send(200, { doc: { id: docId, title, chunks: chunks.length }, docs: brainSummary(brain).docs });
        }
        if (req.method === 'POST' && pathname === '/brain/doc/delete') {
          const body = await readJson(req);
          const before = brain.docs.length;
          brain.docs = brain.docs.filter((d) => d.id !== body?.id);
          if (brain.docs.length === before) return fail(404, '这份资料不存在');
          try { store.save(); } catch { return fail(500, '服务器保存失败'); }
          return send(200, { ok: true, docs: brainSummary(brain).docs });
        }
        if (req.method === 'POST' && pathname === '/brain/mastery') {
          const body = await readJson(req);
          const attempts = Array.isArray(body?.attempts)
            ? body.attempts.slice(0, 200).map((x) => (x === true ? 1 : x === false ? 0 : Number(x) || 0))
            : [];
          return send(200, { mastery: await deeptutorMastery(attempts), source: 'DeepTutor compute_mastery' });
        }
        if (req.method === 'POST' && pathname === '/brain/srs') {
          const body = await readJson(req);
          return send(200, { ...srsNext(body?.state, body?.quality), source: 'OpenLingo calculateNextReview' });
        }
        if (req.method === 'POST' && pathname === '/brain/search') {
          const body = await readJson(req);
          const query = String(body?.query ?? '').slice(0, 1000);
          if (!query.trim()) return fail(400, '查询不能为空');
          return send(200, { chunks: searchChunks(brain.docs, query, Number(body?.limit) || 6) });
        }
        if (req.method === 'POST' && pathname === '/brain/sync') {
          const body = await readJson(req);
          if (Array.isArray(body?.events)) {
            const seen = new Set(brain.events.map((e) => e.id));
            for (const e of body.events.slice(0, 200)) {
              if (e && e.id && !seen.has(String(e.id))) {
                brain.events.unshift({
                  id: String(e.id).slice(0, 60), type: String(e.type ?? '').slice(0, 30),
                  text: String(e.text ?? '').slice(0, 300), point: String(e.point ?? '').slice(0, 120),
                  ok: e.ok === true ? true : e.ok === false ? false : null,
                  at: Number(e.at) || Date.now(),
                });
              }
            }
            brain.events = brain.events.sort((a, b) => b.at - a.at).slice(0, 500);
          }
          if (Array.isArray(body?.cards)) {
            const byFront = new Map(brain.cards.map((c) => [c.front, c]));
            for (const c of body.cards.slice(0, 1000)) {
              if (c && c.front) {
                byFront.set(String(c.front).slice(0, 300), {
                  front: String(c.front).slice(0, 300), back: String(c.back ?? '').slice(0, 600),
                  ease: Math.min(3, Math.max(1.3, Number(c.ease) || 2.5)),
                  interval: Math.min(365, Math.max(0, Number(c.interval) || 0)),
                  reps: Math.max(0, Math.floor(Number(c.reps) || 0)),
                  due: String(c.due ?? '').slice(0, 10),
                });
              }
            }
            brain.cards = [...byFront.values()].slice(0, 2000);
          }
          if (body?.mastery && typeof body.mastery === 'object' && !Array.isArray(body.mastery)) {
            for (const [k, v] of Object.entries(body.mastery).slice(0, 500)) {
              if (v && typeof v === 'object') {
                brain.mastery[String(k).slice(0, 120)] = {
                  seen: Math.max(0, Math.floor(Number(v.seen) || 0)),
                  ok: Math.max(0, Math.floor(Number(v.ok) || 0)),
                  lastAt: Number(v.lastAt) || 0,
                };
              }
            }
          }
          try { store.save(); } catch { return fail(500, '服务器保存失败'); }
          return send(200, brainSummary(brain));
        }
        return fail(404, 'not found');
      }


      // 用户自选模型 + 自填 API（扫码/直接填，加密存账号，绝不回显）
      if (pathname === '/models' || pathname.startsWith('/models/')
        || pathname === '/fill-key') {
        if (req.method === 'GET' && pathname === '/fill-key') {
          res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer',
            'X-Content-Type-Options': 'nosniff',
          });
          return res.end(fillKeyPageHtml());
        }
        if (req.method === 'POST' && pathname === '/models/key-pair/submit') {
          const retry = rateLimited(`keyfill:${ip}`, rl.upload);
          if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
          const body = await readJson(req);
          const code = normalizePairCode(body?.code);
          if (!code) return fail(400, '缺少配对码，请重新扫电脑上的二维码');
          const now = Date.now();
          for (const [id, kp] of keyPairs) if (kp.expiresAt < now && kp.status === 'waiting') keyPairs.delete(id);
          const codeHash = Buffer.from(hashToken(code));
          let found = null;
          for (const kp of keyPairs.values()) {
            if (!kp.codeHash) continue;
            const want = Buffer.from(kp.codeHash);
            if (want.length === codeHash.length && crypto.timingSafeEqual(want, codeHash)) found = kp;
          }
          if (!found) return fail(410, '配对码已失效或不存在，请重新扫电脑上的二维码');
          if (found.status !== 'waiting') return fail(409, '这个码已经用过了，请重新扫码');
          if (found.expiresAt < now) return fail(410, '配对码已过期，请重新扫电脑上的二维码');
          const target = store.data.users[found.username];
          if (!target) return fail(404, '账号不存在');
          const v = validateUserKeyInput(body); // 格式不对 400，码不消耗
          saveModelSettings(target, (ms) => {
            ms.keys[v.providerId] = {
              ...keyCipher.encrypt(target.username, v.providerId, v.apiKey),
              model: v.model, url: v.url, updatedAt: Date.now(),
            };
          });
          found.status = 'done'; found.providerId = v.providerId; found.codeHash = null;
          return send(200, { ok: true, providerId: v.providerId });
        }
        const user = authenticate(req);
        if (!user) return fail(401, '请先登录');
        if (req.method === 'GET' && pathname === '/models') {
          return send(200, publicModels(user));
        }
        if (req.method === 'POST' && pathname === '/models/pref') {
          const body = await readJson(req);
          const mode = body?.mode === 'provider' ? 'provider' : 'auto';
          const providerId = String(body?.providerId ?? '').trim().toLowerCase();
          if (mode === 'provider' && !PROVIDER_IDS.has(providerId)) {
            return fail(400, '模型不存在');
          }
          saveModelSettings(user, (ms) => {
            ms.pref = { mode, providerId: mode === 'provider' ? providerId : '' };
          });
          return send(200, publicModels(user));
        }
        if (req.method === 'POST' && pathname === '/models/key') {
          const retry = rateLimited(`keyfill:${user.username}`, rl.upload);
          if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
          const v = validateUserKeyInput(await readJson(req));
          saveModelSettings(user, (ms) => {
            ms.keys[v.providerId] = {
              ...keyCipher.encrypt(user.username, v.providerId, v.apiKey),
              model: v.model, url: v.url, updatedAt: Date.now(),
            };
          });
          return send(200, publicModels(user));
        }
        if (req.method === 'POST' && pathname === '/models/key/delete') {
          const body = await readJson(req);
          const providerId = String(body?.providerId ?? '').trim().toLowerCase();
          if (!PROVIDER_IDS.has(providerId)) return fail(400, '模型不存在');
          saveModelSettings(user, (ms) => { delete ms.keys[providerId]; });
          return send(200, publicModels(user));
        }
        if (req.method === 'POST' && pathname === '/models/key-pair/create') {
          const retry = rateLimited(`pair:${user.username}`, rl.pair);
          if (retry) return fail(429, '请求过于频繁，请稍后再试', { 'Retry-After': String(retry) });
          await readJson(req).catch(() => ({}));
          const now = Date.now();
          for (const [id, kp] of keyPairs) if (kp.expiresAt < now) keyPairs.delete(id);
          const code = makePairCode();
          const pairId = crypto.randomBytes(32).toString('base64url');
          const expiresAt = now + pairTtlMs;
          keyPairs.set(pairId, {
            codeHash: hashToken(code), username: user.username,
            expiresAt, status: 'waiting', providerId: '',
          });
          return send(200, {
            pairId, code, fillPath: `/fill-key?code=${code}`,
            expiresAt, ttlSec: Math.round(pairTtlMs / 1000),
          });
        }
        if (req.method === 'GET' && pathname === '/models/key-pair/poll') {
          const pairId = url.searchParams.get('pairId') ?? '';
          const kp = keyPairs.get(pairId);
          if (!kp) return send(200, { status: 'expired' });
          if (kp.username !== user.username) return fail(403, '这个配对不属于当前账号');
          if (kp.status === 'waiting' && kp.expiresAt < Date.now()) {
            keyPairs.delete(pairId); return send(200, { status: 'expired' });
          }
          if (kp.status === 'done') {
            const out = { status: 'done', providerId: kp.providerId };
            keyPairs.delete(pairId);
            return send(200, out);
          }
          return send(200, { status: 'waiting', expiresAt: kp.expiresAt });
        }
        return fail(404, 'not found');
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
  // 慢速攻击/挂死连接防护；讲题上游最长 60 秒，请求总时限留足余量
  server.headersTimeout = 15_000;
  server.requestTimeout = 180_000;
  server.keepAliveTimeout = 65_000;
  server.on('close', () => store.close());
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const port = Number(process.env.PORT) || 8787;
  const host = process.env.HOST || undefined; // VPS 经 Caddy 时设 127.0.0.1
  const dataFile = process.env.DATA_FILE
    || path.join(path.dirname(fileURLToPath(import.meta.url)), 'data.json');
  if (process.env.INVITE_CODES !== undefined) {
    console.warn('提示：旧共用邀请码 INVITE_CODES 已作废并被忽略；新学生一律一人一码，'
      + '用管理员口令批量生成（POST /admin/invites/generate）');
  }
  if (!process.env.ADMIN_TOKEN) {
    console.warn('警告：未设置 ADMIN_TOKEN，无法生成一人一码邀请码，新学生将无法注册');
  }
  const bootProviders = buildModelProviders({});
  const bootConfigured = bootProviders.filter((pr) => pr.configured);
  if (!bootConfigured.length) {
    console.warn('警告：未设置任何模型密钥（免费家或 DEEPSEEK_API_KEY，'
      + '清单见文件头），/tutor 与 /generate 将返回 500');
  } else {
    console.log('模型切换链（免费优先，DeepSeek 最后）：'
      + bootConfigured.map((pr) => `${pr.label}=${pr.model}`).join(' -> '));
    const missingFree = bootProviders.filter((pr) => pr.free && !pr.configured);
    if (missingFree.length) {
      console.log('提示：免费模型未配置密钥、将跳过：'
        + missingFree.map((pr) => `${pr.label}（${pr.keyEnvs[0]}）`).join('、'));
    }
  }
  if (!process.env.SPEECHIFY_API_KEY) {
    console.warn('提示：未设置 SPEECHIFY_API_KEY，/tts 将明示回退本地语音');
  }
  const server = createRelayServer({ dataFile, requireAuth: true });
  server.listen(port, host, () => console.log(
    `tutor relay on ${host ?? '*'}:${port}（鉴权已开启，数据文件 ${dataFile}，`
    + `后端 ${detectDataBackend(dataFile)}）`));
  // systemd/Serv00 停机时优雅退出：停接新请求、等在途讲题收尾、关库
  for (const sig of ['SIGTERM', 'SIGINT']) {
    process.on(sig, () => {
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 10_000).unref();
    });
  }
}
