# U盘 AI 私教 · MVP 工程

免安装桌面程序，放 U盘双击运行；看屏幕讲题、逐笔板书、公式点击深挖、
教材目录对齐+练习+测评+薄弱分析+刨根问底。模型在云端，经自有服务器中转，
API 密钥只放服务器，绝不进 U盘。方案见 `~/workspace/your_files/U盘AI私教_方案.md`。

## 目录

```
usb_ai_tutor/
├─ src/                  前端（Tauri WebView 加载，也可浏览器直接打开调试）
│  ├─ index.html         桌面前端（由 scripts/sync_experience.py 从体验版单文件同步，勿手改）
│  ├─ desktop-bridge.js  桌面桥：数据存U盘 data/、截屏讲题、批注层、紧急停止
│  ├─ app.js             旧界面逻辑（接 core 引擎；?demo=flow 完整流程演示，保留作引擎演示）
│  ├─ study-center.js    全学科学习中心逻辑（构建脚本内联进体验版单文件）
│  ├─ study-center.css   全学科学习中心样式（同上内联）
│  └─ core/              核心引擎（原生 ES 模块，无第三方依赖）
│     ├─ board.js        逐笔板书引擎（汉字笔画/公式图形路径/播放器）
│     ├─ knowledge.js    公式节点库/知识点图谱/教材目录/题库探针
│     ├─ content-*.js    全学科题库 23 科（小学3+初中9+高中9+奥数1+编程1，自研内容）
│     ├─ content-index.js 题库汇总索引：id 科名前缀映射/数量统计/全量校验
│     ├─ deepdive.js     公式点击深挖层级栈
│     ├─ rootcause.js    刨根问底状态机
│     ├─ profile.js      单用户档案/掌握度/薄弱排行/根源分布
│     ├─ model.js        模型适配器（本地模拟 + 中转 RemoteAdapter/看屏 tutorTurnImage）
│     ├─ voice.js        语音识别/朗读/说写同步（浏览器原生，自动降级模拟）
│     └─ license.js      激活码校验（本地模拟 + 服务器校验桩）
├─ scripts/
│  ├─ build_experience_content.mjs  题库压缩嵌入体验版单文件（幂等）
│  ├─ selftest_experience.mjs       无头 Chromium 真点自测+截图
│  └─ sync_experience.py            体验版同步为桌面前端 src/index.html
├─ server/relay.mjs      中转服务器（注册/登录/额度/限流/CORS，密钥只读服务器环境变量）
├─ server/data.json      运行时用户数据（密码/token 只存哈希，已 gitignore，不入库不进U盘）
├─ src-tauri/            Tauri 桌面骨架（悬浮窗+透明批注层）
├─ usb_layout/           U盘目录模板（data/ 配置档案、update/、使用说明）
├─ tests/                node --test 测试（core/relay/server/voice/flow 完整流程）
├─ docs/                 成本核算 cost.md、题图、里程碑截图 milestone1/2.png
└─ BUILD.md              各平台构建/签名说明
```

## 本地运行与测试

```bash
npm test                          # 全部测试（node --test tests/*.test.mjs，含完整流程演示）
python3 -m http.server -d src      # 浏览器打开 http://localhost:8000 调试界面
# 完整流程演示（录制数据，不调用真实模型）：http://localhost:8000/?demo=flow
```

看屏真调用需先起中转服务器并配置地址（客户端不带密钥）：打开页面时加
`?relay=https://你的中转地址`，或在浏览器 localStorage 写 `usb-tutor-relay`。
未配置时选图走内置演示数据（录制回放）并在界面明说，不假装识别了所选图片；
桌面版左下工具条有「截屏讲题」（系统截屏喂拍照预览流程；Mac 需屏幕录制权限）、「批注层」（全屏透明层逐字写板书，鼠标穿透）、「停止」；浏览器版无此工具条。
桌面版数据存程序旁 `data/`（state.json 账号/记录快照、config.json 出厂配置含默认服务器地址），换电脑插U盘接着用；界面里填的服务器地址优先于 config.json。

桌面版构建见 BUILD.md。Mac 签名公证需 Mac 机器+Apple 开发者账号，未覆盖。

## 全学科题库（src/core/content-*.js + content-index.js）

23 科全部接入体验版学习中心：学段（小学/初中/高中/奥数/编程）×学科可选，
编程为跨学段一条主链（小学图形化16→初中Python18→高中算法与数据结构18），
按年级/单元/知识点目录浏览，点知识点看讲解与公式要点，做该知识点
100 题（预置 5 题选择点选判分、填空/解答看参考答案自评，另有参数生成
95 题基础/中档/提高含复测，见 src/core/question-engine.js），答错触发该知识点
2 道探针刨根问底并给出根源结论，深挖节点可点开并沿正文链接跳转。
内容自研、仅对齐人教版教材目录，不复制教材原文/课后题。
每知识点预置恰 5 题 + 2 探针，另生成 95 题练习（共 100 题/点、62800 题）；
教材每章预置 2 题 + 生成 38 题（共 40 题/章、16680 题）；典型题型 330 型每型 10 题（共 3300 题）。原文件 id 跨科冲突（高中语文与高中化学
共用 sc01–sc24 等 24 知识点/120 题/48 探针）在索引层加科名前缀
（如 `senior-chinese:sc01`、`senior-chemistry:sc01`）解决，原文件不改。

| 学段 | 学科 | 知识点 | 题 | 探针 | 深挖节点 |
|---|---|---:|---:|---:|---:|
| 小学 | 语文 | 20 | 100 | 40 | 10 |
| 小学 | 数学 | 20 | 100 | 40 | 10 |
| 小学 | 英语 | 20 | 100 | 40 | 10 |
| 初中 | 语文 | 24 | 120 | 48 | 12 |
| 初中 | 数学 | 60 | 300 | 120 | 58 |
| 初中 | 英语 | 24 | 120 | 48 | 12 |
| 初中 | 物理 | 24 | 120 | 48 | 12 |
| 初中 | 化学 | 24 | 120 | 48 | 12 |
| 初中 | 生物 | 24 | 120 | 48 | 12 |
| 初中 | 道德与法治 | 24 | 120 | 48 | 12 |
| 初中 | 历史 | 24 | 120 | 48 | 12 |
| 初中 | 地理 | 24 | 120 | 48 | 12 |
| 高中 | 语文 | 24 | 120 | 48 | 12 |
| 高中 | 数学 | 24 | 120 | 48 | 12 |
| 高中 | 英语 | 24 | 120 | 48 | 12 |
| 高中 | 物理 | 42 | 210 | 84 | 30 |
| 高中 | 化学 | 24 | 120 | 48 | 12 |
| 高中 | 生物 | 24 | 120 | 48 | 12 |
| 高中 | 政治 | 24 | 120 | 48 | 12 |
| 高中 | 历史 | 24 | 120 | 48 | 12 |
| 高中 | 地理 | 24 | 120 | 48 | 12 |
| 奥数 | 奥数 | 30 | 150 | 60 | 15 |
| 编程 | 编程 | 52 | 260 | 104 | 26 |
| **总计** | **23 科** | **628** | **3140 预置（+59660 生成=62800）** | **1256** | **351** |

整个知识链（`src/core/knowledge-chain.js`）：628 知识点科内前置（含编程主链
51 条先修边）+ 133 条跨年级/跨学段衔接边（小学→初中→高中、奥数挂数学）
构成 759 边依赖图，
无环、全覆盖。学习中心显示整链地图（已掌握≥80/当前可学/未解锁），
前置没掌握提示先补最早一环并一键跳转，刨根根源落到链上节点，
薄弱按下游影响排序、计划按链拓扑序排；掌握度做题更新、存本机/U盘。

细粒度子环扩链（自研，不复制 EduGraph 数据）：用户选 C 只借鉴细粒度
先修图谱思路，子环内容派生自我们自己的讲解/公式/题库代表题/探针诊断/
深挖为什么，边为自研规则。每知识点拆概念理解→公式/要点→方法步骤→
审题拆解→例题示范→基础题型→变式训练→进阶题型→干扰项辨析→易错辨析→
探针自检→错因归类→深挖迁移→综合应用→限时仿真→复测巩固 16 子环
（5 题 2 探针入环，审题/干扰项/错因/仿真取题干、选项干扰项、探针诊断
与考频派生，限时仿真为自研仿真题、明示非真题），环内顺序边 +
跨知识点边（前置方法+易错+错因+深挖+复测→后续概念）+ 68 条跨
学科边（数学→物理/化学/生物/地理/编程、化学→生物、语文→史政地等，源深挖
环→目标概念环）+ 每科 6 个能力/素养节点（审题与信息提取→推理与建模
→变式迁移→规范表达与检验→综合探究→复盘与自主学习，挂代表知识点复测
环后，23 科共 138 个）。数理试点（数学全学段+奥数+物理 200 知识点→
3236 节点）校验后扩全科：628 知识点→10186 节点（10048 子环+138 能力
节点）/13536 边，无环，detail 10088 条互不相同。学习中心链地图显示子环
进度 x/16 与能力素养环，知识点详情显示细化十六环与「我会了」子环进度
（十六环全过知识点掌握度≥80）。

题库改动后重新嵌入体验版并同步桌面版（构建含全量校验：引用完整、
答案与选项一致、每点 5 题 2 探针，校验不过不构建）：

```bash
node scripts/build_experience_content.mjs   # 压缩嵌入体验版单文件（约1.44MB，含字符串表压缩）
python3 scripts/sync_experience.py          # 同步桌面前端 src/index.html
node scripts/selftest_experience.mjs        # 无头 Chromium 真点自测+截图
npm test                                    # 含 tests/content-index.test.mjs
```

学习中心截图：`docs/study-all-subjects.png`（全学科页）、
`docs/study-olympiad.png`（奥数页），由自测脚本真实渲染生成。

## 服务器中转（server/relay.mjs）

U盘/体验版只连自有中转，模型密钥只放服务器。接口：

| 接口 | 说明 |
|---|---|
| `GET /health` | `{ok:true, model}` |
| `POST /auth/register` | `{username, inviteCode, password, stage?, grade?}` → `{token, user, quota}`；邀请码错 403、用户名重复 409 |
| `POST /auth/login` | `{username, password}` → `{token, user, quota}`；错密码 401 |
| `GET /me` | Bearer token → `{user, quota, used}` |
| `POST /pair/create` | Bearer <redacted> → `{pairId, code, uploadPath, expiresAt, ttlSec}` 通用扫码传题一次性配对码（默认5分钟，`PAIR_TTL_SEC` 可调） |
| `GET /upload?code=` | 手机/儿童手表/平板扫码打开的传题页（免登录）：拍照/选图，小图本地放大增强+锐化去噪+自动裁白边+低清提示后上传 |
| `POST /pair/upload` | `{code, image, meta?}` 码一次性、用完即烧，过期 410 |
| `GET /pair/poll?pairId=` | Bearer <redacted> → `{status:waiting/received/expired, image?, meta?}` 图片只交付一次、取走即删、不落盘；别人的配对 403 |
| `POST /tutor` | Bearer token，`{question?, image?, studentAnswer?, history?, grade?, subject?, mode?, context?}` → `{recognizedQuestion, say, boardCommands, nodeRefs, expectAnswer, done, usage, latencyMs, quotaLeft}` |

`mode` 三种：`tutor`（默认，提问引导不给答案）、`interrupt`（学生插话提问，
针对当前步骤解答后引导回主线，`context` 传当前步骤）、`deepdive`（公式/公理
深挖：定义、为什么、例子、误区，板书逐行）。额度每轮成功讲题扣 1，上游
失败/非法输入不扣，额度不足 402；并发请求不透支。简单限流：auth 20 次/分/IP、
tutor 30 次/分/用户，超限 429。CORS 默认允许跨域（体验版），`CORS_ORIGIN` 可收紧。

```bash
# 生产/正式运行（强制鉴权）：密钥与邀请码只走环境变量，绝不写进代码或U盘
DEEPSEEK_API_KEY=... INVITE_CODES=你的邀请码1,你的邀请码2 \
INITIAL_QUOTA=100 PORT=8787 node server/relay.mjs
```

多模型自动切换（所有免费档优先，DeepSeek 最后）：Gemini → 豆包 → 通义
→ 百度文心 → 腾讯混元 → Groq → SambaNova → 魔搭 → OpenRouter →
NVIDIA NIM → Cohere → 智谱 → Cerebras（试用）→ Cloudflare Workers AI
→ Hugging Face → 硅基流动 → DeepSeek（付费兜底）。各家密钥环境变量与
默认模型见 `server/relay.mjs` 文件头和 `server/deploy/env.example`；
免费家限流/额度用完/报错/返回坏 JSON 自动换下一家并冷却，纯文字家看图
题自动跳过，全部免费不行才调 DeepSeek（且给它预留超时预算）；没配密钥
的家跳过，只配 DeepSeek 等于旧版。`MODEL_PROVIDER_ORDER` 可调免费家
顺序。讲题与生成接口共用同一链，响应带 `provider/modelUsed/attempts`
可查实际用了哪家。注意：通义须开「用完即停」、百度/腾讯须设预算上限、
OpenRouter 只用 `:free` 模型、硅基流动只用免费小模型，否则免费额度
用完会转付费；Cerebras 试用须绑支付方式，不想绑卡就别配；Mistral
已无免费 API，未接入。用户也可在「我的 → 模型」里自己选自动切换或
指定一家，并扫码（手机打开一次性配对页）或在本机填自己的 API：
密钥 AES-256-GCM 加密存账号（主密钥 `USER_API_KEY_SECRET`，未设时在
数据文件旁生成 0600 密钥文件），接口只回是否已填、绝不回显；自己的
密钥优先于服务器密钥，用自己的 API 不扣额度、额度用完也能用；指定
一家就只用那家，没填 API 会明说不偷偷切换。环境变量另有
`INVITE_CODES`（逗号分隔；未设置时仅本地演示用 `AI2026` 并打印警告，
**生产必须改**）、`INITIAL_QUOTA`（默认 100 轮）、`DATA_FILE`（默认
`server/data.json`）、`CORS_ORIGIN`、`TOKEN_TTL_DAYS`（默认 30）、
`PAIR_TTL_SEC`（扫码配对码有效期，默认 300 秒）。
用户数据持久化到 `server/data.json`：密码 scrypt 加盐哈希、token 只存
SHA-256 哈希，均无明文；文件已 gitignore，原子写入。注意：以旧签名
`createRelayServer({apiKey, fetchImpl})` 直接调用（不传 dataFile 等）是本地
演示/旧测试兼容模式，`/tutor` 不验 token，生产不要这样部署。

本地实测（2026-12-26，经本地 HTTP 注册带 token 真讲 2 道，上游经保险库
连接器代理注入、密钥不落盘）：物理题图识别原文准确、板书 1 条、延迟
2.36 秒、1157 token；初中数学文字题板书 1 条、延迟 2.04 秒、431 token；
额度 100→99→98、used=2。`tests/server.test.mjs` 覆盖注册/登录/错邀请码/
查重/错密码/额度扣减/402/模式提示词/限流（mock 上游不耗额度）。

生产部署还缺：域名+HTTPS（反向代理）、服务器上配置真实密钥与强邀请码、
`CORS_ORIGIN` 收紧到自有域名、进程守护与日志监控、`data.json` 备份
（多实例需换数据库）、额度充值/后台管理、找回密码与 token 注销、
单用户日成本上限与异常告警、未成年人数据合规与留存策略。

## 里程碑

- [x] 里程碑1：工程骨架+核心引擎可运行（本目录）
- [x] 里程碑2：真模型+看屏+语音+成本+完整流程串联（2026-12-25）
  - 真模型/看屏：已接 DeepSeek（deepseek-flash 带看图），中转 server/relay.mjs
    图片轮走多模态并回 recognizedQuestion；物理题图（docs/question_physics_freefall.png）
    与数学题图（docs/question_math_quadratic.png）实测识别准确；结构化板书 3/3 可解析，
    延迟 1.7–3.7 秒/轮，约 460–530 token/轮。界面已加选图入口（预览+真调用/演示数据明示）。
  - 语音：src/core/voice.js（VoiceIO/SyncPlayer/segmentSync）已接 app.js——浏览器原生
    识别+朗读、说到哪写到哪、插话停笔停说、深挖暂停返回续写；无接口/无权限自动降级模拟。
  - 成本（docs/cost.md，2026-12-25 官方价）：Flash 主力+原生语音，模型费约
    ¥0.09–0.21/小时、月活学生约 ¥2.7–6.2/月（晚间非峰时取低端）；图片每张上限 1024 token，
    看图不是成本项；云端语音若上约 $0.2–0.5/小时，会反超模型费成主要成本。
  - 完整流程：tests/flow.test.mjs 用录制数据+本地模拟串看题→语音引导→逐笔板书同步→
    公式深挖续写→答错刨根问底→薄弱分析，全链路断言（不调用真实付费 API）；
    界面演示 ?demo=flow，截图 docs/milestone2.png（无头 Chromium 真实渲染）。
  - 服务器中转已完善（2026-12-26）：注册/登录（邀请码+scrypt 哈希）/额度扣减
    （402/上游失败不扣）/限流/CORS/三种 mode（tutor/interrupt/deepdive），
    本地 HTTP 真讲 2 道验证通过（见「服务器中转」章节）。
  - 未覆盖：生产服务器正式部署（域名/HTTPS/充值后台等，见上）、Tauri 桌面截图采集+屏幕录制权限、
    桌面 WebView 内语音接口可用性真机验证、云端语音选型、上下文膨胀与思考模式 token 实测、
    多供应商（GPT/通义/豆包/Kimi）内测对比拍板。
- [ ] 里程碑3：Windows/Mac 打包签名+U盘镜像
  - 桌面整合已完成（2026-12-26）：体验版完整功能同步进 Tauri（悬浮窗+批注层+
    截屏讲题+数据存U盘 data/），Linux cargo check/build 通过、Xvfb 实机渲染验证
    （docs/desktop-login.png，详见 BUILD.md）；剩 Windows/Mac 真机构建与签名公证。
