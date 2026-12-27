#!/bin/sh
# Serv00 内测启动脚本：只跑 Node 中转一个进程（512MB 内存不跑监控栈）。
# Serv00 是共享主机：没有 systemd/Docker/root，端口与域名由面板分配，
# 进程守护靠面板的 Node 应用功能（或面板给的启动方式），本脚本只负责
# 把环境变量设对并 exec 中转。面板若要求填启动命令，填本脚本路径。
# 先决条件：node -v >= 22.5 才能用 SQLite（tutor.db）；版本不够就把
# DATA_FILE 改成 data.json 先跑，升级/迁 VPS 时再迁移（见部署文档）。
set -eu
cd "$(dirname "$0")/../../.."   # serv00 在 server/deploy/ 下，上三级回 usb_ai_tutor 根目录

# 密钥与邀请码放同目录 relay.env（0600，不要进 git/U盘），格式 KEY=VALUE
if [ -f server/deploy/serv00/relay.env ]; then
  set -a; . server/deploy/serv00/relay.env; set +a
fi
: "${DEEPSEEK_API_KEY:?请在 serv00/relay.env 填 DEEPSEEK_API_KEY}"
: "${INVITE_CODES:?请在 serv00/relay.env 填 INVITE_CODES（不要用演示码 AI2026）}"

# 数据放家目录下独立目录，不与代码混放，方便单独备份/迁移
DATA_DIR="${USB_TUTOR_DATA_DIR:-$HOME/usb-tutor-data}"
mkdir -p "$DATA_DIR"
chmod 700 "$DATA_DIR" 2>/dev/null || true
export DATA_FILE="${DATA_FILE:-$DATA_DIR/tutor.db}"
# 端口：面板分配的填在 relay.env 的 PORT；本地自测默认 8787
export PORT="${PORT:-8787}"
# Serv00 前面没有自建 Caddy，不要开 TRUST_PROXY（会被伪造 IP 绕限流）；
# HTTPS 由 Serv00 面板给域名开，学生端只连 https 地址。
export TRUST_PROXY=false
# 512MB 内存封顶 Node 堆，防图片请求 OOM 拖死进程
exec node --max-old-space-size=384 server/relay.mjs
