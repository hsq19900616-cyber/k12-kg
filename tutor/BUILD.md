# U盘AI私教 · 构建说明

Tauri 2.x（Rust + 系统 WebView），前端是 `src/` 下的静态文件（无打包工具，
`tauri.conf.json` 里 `frontendDist: ../src`、`withGlobalTauri: true`，
前端用 `window.__TAURI__.core.invoke(...)` 调 Rust 命令）。

## 通用准备（每个构建机一次）

1. 装 Rust：https://rustup.rs （Windows 选 MSVC 工具链，默认即是）
2. 装 Tauri CLI（二选一）：
   - `cargo install tauri-cli --version "^2" --locked`
   - 或 `npm i -D @tauri-apps/cli@^2`（命令把 `cargo tauri` 换成 `npx tauri`）
3. 生成全套图标（Windows .ico / Mac .icns 等，首次及换图标时）：
   `cargo tauri icon src-tauri/icons/icon.png`

以下命令都在项目根目录 `usb_ai_tutor/` 执行。

## 开发运行

```bash
cargo tauri dev        # 打开悬浮小窗；改 src/ 前端文件需重启或刷新窗口
```

只验 Rust 侧能否编译（不打包、不开窗）：

```bash
cd src-tauri && cargo check
```

## Linux 构建

依赖（Ubuntu 24.04 / Debian 系）：

```bash
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file \
  libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev \
  libgtk-3-dev patchelf pkg-config
```

构建：

```bash
cargo tauri build --no-bundle   # 产物 src-tauri/target/release/usb-ai-tutor
cargo tauri build               # 另出 .deb/.AppImage（U盘版不需要）
```

Linux 不是出货平台，此构建主要用于验证代码可编译；透明全屏批注层在
Wayland 下的置顶/穿透行为与 Windows/Mac 不同，不要拿 Linux 效果验收批注层。

## Windows 构建（出货：便携 exe 放U盘根目录）

准备：Visual Studio Build Tools（勾「使用 C++ 的桌面开发」）+ Rust MSVC 工具链。

```powershell
cargo tauri build --no-bundle
# 产物 src-tauri\target\release\usb-ai-tutor.exe
# 拷到U盘根目录改名「点我启动-Windows.exe」（见 usb_layout/启动器说明.md）
```

### WebView2 依赖（重要）

Tauri 在 Windows 上用系统 WebView2 运行时渲染界面，exe 本身不带浏览器内核：

- Win11、较新的 Win10 一般已自带 WebView2，插U盘双击即可。
- 老系统/精简系统可能没有：程序会打不开或白屏。解决办法是装微软官方
  Evergreen WebView2 Runtime（免费，约 2MB 引导程序联网装，或 ~130MB 离线包）。
  使用说明里已写给用户；量产时也可把离线安装包放进 `update/` 兜底。
- `tauri.conf.json` 里 `bundle.windows.webviewInstallMode: downloadBootstrapper`
  只对 NSIS 安装包版生效（安装时联网下 WebView2）；U盘便携 exe 没有安装步骤，
  这个设置帮不上忙，不要误以为设了就万事大吉。

### Windows 代码签名

不签名的后果：SmartScreen 弹「Windows 已保护你的电脑 / 未知发布者」，
很多用户直接关掉。正式出货前必须签：

1. 买代码签名证书（OV 需积累信誉、EV 立即有信誉；需企业/个人身份验证，
   这是上架前必须花的钱，见方案第 1.3/8 节）。
2. 签名（证书在 .pfx 时；EV 证书通常在硬件令牌/云签服务上，按厂商工具走）：

```powershell
signtool sign /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 `
  /f cert.pfx /p <密码> usb-ai-tutor.exe
signtool verify /pa usb-ai-tutor.exe
```

3. 必须带时间戳（`/tr`），否则证书过期后已发出的 exe 会被判不可信。
4. 证书和密码绝不进代码仓库/U盘；签名在构建机本地或 CI 的密钥管理里做。

## Mac 构建（出货：.app 放U盘根目录）

> ⚠️ **未覆盖**：Mac 版必须在一台真 Mac 上构建和签名，本机（Linux）无法验证。
> 交叉编译出不了可用的签名 .app，不要尝试在 Linux/Windows 上硬凑。

准备：Mac + Xcode Command Line Tools + Rust；
出货还需 **Apple Developer Program 账号（99 美元/年）** 做签名与公证——
不签不公证的 .app 从U盘打开会被 Gatekeeper 拦截（用户右键「打开」可绕，
但吓退用户且每次换机都要绕，正式版不可接受）。

```bash
cargo tauri build --bundles app
# 产物 src-tauri/target/release/bundle/macos/USB-AI-Tutor.app
# 整个拷到U盘根目录改名「点我启动-Mac.app」
```

签名+公证（Tauri CLI 支持用环境变量自动做，证书先导入钥匙串）：

```bash
export APPLE_CERTIFICATE="<Developer ID Application 证书的 base64 .p12>"
export APPLE_CERTIFICATE_PASSWORD="<.p12 密码>"
export APPLE_SIGNING_IDENTITY="Developer ID Application: <你的名字/公司> (<TeamID>)"
export APPLE_ID="<Apple 开发者账号邮箱>"
export APPLE_PASSWORD="<App 专用密码>"
export APPLE_TEAM_ID="<TeamID>"
cargo tauri build --bundles app   # 自动签名、提交公证、装订票据
```

注意：屏幕录制/麦克风权限在 Mac 上按 .app 的签名身份记忆，
换签名证书 = 用户要重新授权；`identifier`（`cn.usbaitutor.desktop`，
占位值）正式版前换成自己域名下的 ID 后不要再改。

## 版本与出厂

1. 改版本号：`src-tauri/Cargo.toml` 与 `src-tauri/tauri.conf.json` 两处 `version` 同步。
2. `usb_layout/data/config.json` 填正式 `server.endpoint`；全盘确认无任何密钥。
3. 按 `usb_layout/启动器说明.md` 组装U盘镜像，干净机器双击验收后再量产。

## 本机 Linux 构建验证记录

2026-12-25 在本机（Ubuntu 24.04、root）实测：

- rustup minimal 装 stable：`cargo 1.101.0` / `rustc 1.101.0`，约 2 分 40 秒。
- apt 装 Tauri Linux 依赖（libwebkit2gtk-4.1-dev 等，见上）：约 6 分钟，
  装后 `webkit2gtk-4.1 = 2.52.6`、`gtk+-3.0 = 3.24.41`。
  小插曲：apt 源里的 nodesource/github-cli 两个无关源会触发网络授权等待，
  临时移走、只用 Ubuntu 官方源装完后已恢复原样。
- `cargo fetch` 拉依赖：tauri 解析为 **2.13.1**（tauri-build 2.8.1），生成 `Cargo.lock`。
- `CARGO_BUILD_JOBS=2 cargo check`：**通过，exit=0，2 分 28 秒，无 warning/error**，
  尾行原文：`Finished 'dev' profile [unoptimized + debuginfo] target(s) in 2m 28s`
  （含 `Compiling usb-ai-tutor v0.1.0`，即本骨架 main.rs 与 tauri.conf.json、
  capabilities 均通过 Tauri 构建期校验）。
- 随后 `cargo build`（debug 链接验证）进行中本机服务重启被中断（SIGTERM，
  非代码错误），且重启后 apt 装的系统包已丢失（系统层不持久，`~/.cargo` 还在），
  故链接产物与 GUI 实际开窗**未验证**；要复验需重装上面 apt 依赖后
  `cd src-tauri && cargo build`。Windows/Mac 构建与签名同理未在本机覆盖。

## 桌面整合构建验证（2026-12-26）

体验版同步进 Tauri 前端后（src/index.html + desktop-bridge.js，Rust 新增
read_data_file/write_data_file/capture_screen 命令），本机 Linux 验证结果见
2026-12-26 本机（Ubuntu 24.04、webkit2gtk-4.1 2.52.6、gtk+-3.0 3.24.41、
cargo 1.101.0）实测：`cargo check` 通过（3 分 49 秒，无 warning）；
`cargo build` 通过（4 分 07 秒，debug 产物 target/debug/usb-ai-tutor 209MB，
release 体积小得多，出货用 release）；Xvfb 虚拟屏实际运行：登录页正常渲染、
桌面工具条（截屏讲题/批注层/停止）可见、data/records 自动创建，
截图 docs/desktop-login.png。途中修一个真 bug：批注层隐藏时设鼠标穿透
在 Linux 上 panic（tao window() 为 None），已改到每次显示时设置。
未覆盖：release 构建、Windows/Mac 真机构建与签名公证、真机截屏权限、
批注层真机置顶/穿透观感、语音识别在桌面 WebView 的可用性。Windows 便携 exe 与 Mac .app 仍须在对应系统构建；
签名缺口不变：Windows 代码签名证书、Apple Developer 账号（99 美元/年）
+公证，未购买前出货会有 SmartScreen/Gatekeeper 拦截提示。
