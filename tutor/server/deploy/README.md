# 服务器部署配置模板

完整说明、顺序与验收清单见 [`docs/server-selfhosted.md`](../../docs/server-selfhosted.md)。
本目录只放可直接拷到服务器改占位符的模板，不含任何真实密钥。

| 文件 | 用途 | 拷到服务器哪里 |
|---|---|---|
| `env.example` | 全部环境变量模板（分段拆文件） | `/etc/usb-tutor/*.env`、compose `.env` |
| `Caddyfile` | Caddy 自动 HTTPS 反代 + 边缘限流 + 请求体上限（需 caddy-ratelimit 插件版 Caddy） | `/etc/caddy/Caddyfile` |
| `Caddyfile.stock` | 同上但无插件，官方标准 Caddy 包可直接用 | `/etc/caddy/Caddyfile` |
| `gatus.yaml` | Gatus 监控（公网浅检查 + 本机深度检查 + ntfy 告警） | compose 同目录，挂 `/config/config.yaml` |
| `litestream.yml` / `litestream.v0.3.yml` | SQLite 持续复制到 S3 兼容存储（按版本二选一） | `/etc/litestream.yml` |
| `ntfy-server.yml` | ntfy 自建推送（deny-all 鉴权） | compose 同目录 |
| `docker-compose.yml` | Gatus + ntfy + Beszel（agent/kuma 为可选 profile） | `/opt/usb-tutor/deploy/` |
| `restic-backup.sh` | restic 每日加密备份（SQLite 一致性快照） | `/usr/local/sbin/usb-tutor-backup` |
| `systemd/usb-tutor-relay.service` | 中转 Node 守护 + 内存封顶 + 加固 | `/etc/systemd/system/` |
| `systemd/litestream.service` | Litestream 守护 | `/etc/systemd/system/` |
| `systemd/restic-backup.{service,timer}` | 每日 03:30 备份 | `/etc/systemd/system/` |
| `systemd/caddy-override.conf` | Caddy 的 DOMAIN/邮箱/口令哈希注入 | `/etc/systemd/system/caddy.service.d/override.conf` |
| `fail2ban/jail.local`、`fail2ban/filter.d/caddy-auth.conf` | 封持续撞口令的 IP | `/etc/fail2ban/` |
| `serv00/start.sh`、`serv00/relay.env.example` | Serv00 内测：只跑 Node 中转 | 随代码上传，面板启动命令指它 |

两条路线：

- **Serv00 内测**：只跑 Node 中转 + SQLite（或 Node 版本不够时先 data.json），
  不跑 Caddy/监控/备份栈；备份靠手动拉数据文件 + 迁 VPS 时迁移。
- **正式 2GB VPS**：Caddy（自动 HTTPS）+ 中转 + Litestream + restic +
  Gatus（或 Uptime Kuma）+ ntfy + Beszel + fail2ban，全套见部署文档。

许可：全部组件避开 AGPL，清单见部署文档「许可」一节。
