# U盘AI私教 · 自托管服务器组合（Serv00 内测 + 正式 2GB VPS）

> 定位：`deploy-options.md` 讲「买哪台、备案与资质」；本文讲「机器到手后
> 软件怎么装、怎么备份、怎么监控」。配置模板全在 `server/deploy/`，
> 本文只讲顺序、取舍与验收。模板里没有任何真实密钥，`CHANGE_ME` 必须全换。
> 本文未在真实 Serv00/VPS 上执行过（无机器、无域名、无对象存储账号），
> 步骤按各组件官方文档的常规用法写，上线时逐项验收（见 §7 清单）。

## 0. 两条路线

| | Serv00 内测（现在） | 正式 2GB VPS（收费前） |
|---|---|---|
| 跑什么 | **只跑 Node 中转一个进程** + SQLite | Caddy + 中转 + Litestream + restic + Gatus + ntfy + Beszel + fail2ban |
| 为什么 | 512MB 共享主机，没 systemd/Docker/root，塞不下也不该塞监控栈 | 2GB 够全套（见 §6 内存预算），HTTPS/备份/告警齐全才敢收费 |
| HTTPS | Serv00 面板给域名开 | Caddy 自动申请/续期 |
| 数据 | `tutor.db`（Node < 22.5 时先 `data.json`） | `tutor.db`（SQLite WAL） |
| 备份 | 手动定期把数据文件拉回本地 | Litestream 分钟级复制 + restic 每日加密备份 |
| 监控 | 手动 `curl /health?deep=1` | Gatus 探活 + ntfy 推手机 + Beszel 看资源 |

中转代码两边同一份（`server/relay.mjs`），迁移就是拷数据文件 + 改环境变量。

## 1. 组件与许可（避开 AGPL）

| 组件 | 干什么 | 许可 | 备注 |
|---|---|---|---|
| Node.js + `node:sqlite` | 中转运行时 + SQLite（内置，零第三方包） | MIT / SQLite 公有领域 | SQLite 需 Node ≥ 22.5 |
| Caddy | 自动 HTTPS、反代、请求体上限、边缘限流（插件版） | Apache-2.0 | `rate_limit` 需 caddy-ratelimit 插件（MIT），标准包没有，见 §5.3 |
| Litestream | SQLite 持续复制到 S3 兼容存储 | Apache-2.0 | 复制 ≠ 备份，误删也会复制走 |
| restic | 每日加密备份 + 历史版本 | BSD-2-Clause | 与 Litestream 不同 bucket/不同密钥 |
| Gatus | 探活（公网浅检查 + 本机深度检查）+ 告警 | Apache-2.0 | 配置即代码，内存小，默认选它 |
| Uptime Kuma | Gatus 的界面化替代（二选一） | MIT | Node 进程内存大些，compose 里是可选 profile |
| ntfy | 自建推送，告警推到手机 | Apache-2.0 | deny-all 鉴权，防被当垃圾中转 |
| Beszel | CPU/内存/磁盘/容器资源监控 | MIT | hub + agent，agent 需 docker.sock 只读 |
| fail2ban | 封持续撞口令的 IP | GPL-2.0-or-later | 系统包独立运行，不与产品代码链接；非 AGPL |

刻意不用 Grafana / Zabbix 等 AGPL 组件——这套组合里没有 AGPL，
将来打包/商用不用背 AGPL 的源码开放义务。fail2ban 是 GPL，但它只是
宿主机上独立运行的系统工具，不进产品、不链接产品代码，常规使用无碍；
介意的话可以只用 Caddy 限流 + 应用层限流替代它。

**Gatus vs Uptime Kuma**：默认 Gatus（YAML 配置、约 30–60MB、和模板一起
版本化）。想要网页点选配置就换 Kuma（约 150–300MB），compose 里
`--profile kuma` 启用并停掉 Gatus，**不要两个同时跑**（2GB 浪费且告警重复）。

## 2. 应用层现状（已确认，不用重做）

中转 `server/relay.mjs` 已有，部署时是分层关系、不是替代关系：

- **应用层限流**（固定窗口，`RATE_LIMIT_*` 可调）：auth 20/分钟/IP、
  tutor 30/分钟/用户、pair 30/分钟/用户、upload 20/分钟/IP，超限 429。
  Caddy 边缘限流挡的是大流量刷接口，应用层挡的是账号级滥用，
  fail2ban 封的是持续撞口令的 IP，三层各管一段。
- **请求体上限**：中转 12MB（413），图片 data URI 上限约 7.5MB；
  Caddyfile 按路径再收紧（auth 16KiB、讲题/上传 12MiB、其余 64KiB）。
- **深度健康检查** `GET /health?deep=1`（或 `/health/deep`）：查数据文件
  可写、完整性（SQLite `quick_check` / JSON 可解析）、磁盘余量、
  模型密钥与邀请码是否已配置、是否强制鉴权；**不调模型**、不回路径和
  用户数，关键项失败返回 503。浅检查 `GET /health` 保持旧形状
  `{ok, model}`。生产经 Caddy 时公网访问深度检查被挡成 404，
  Gatus 从本机直连探。演示邀请码 `AI2026` 没换时深度检查故意报 503。
- **可信代理 IP**：`TRUST_PROXY=true` 时限流按 `X-Forwarded-For` 首个 IP
  分桶。只在「中转只绑 127.0.0.1 + Caddy 是唯一入口」时开（正式 VPS）；
  Serv00 直连时**不要开**，会被伪造 IP 绕过限流。
- 密码 scrypt 哈希、token 只存哈希、额度上游成功才扣、并发不透支——
  都是既有实现，本次未动。

## 3. 数据：data.json → SQLite 迁移

现状：旧部署是 `data.json`（整文件原子替换写）。新代码双后端：
`DATA_FILE` 以 `.db/.sqlite/.sqlite3` 结尾自动用 SQLite（WAL），
其余用 JSON；也可 `DATA_BACKEND=json|sqlite` 显式指定。
SQLite 的好处是能用 Litestream 分钟级复制，JSON 只能文件级备份。

迁移二选一（都保留密码哈希、额度、未过期 token，学生不用重注册）：

```bash
# 方式 A：离线迁移（推荐）。先停中转，避免迁移期间有人注册/扣额度。
node server/migrate-data-json.mjs /var/lib/usb-tutor/data.json /var/lib/usb-tutor/tutor.db
# 然后 relay.env 里 DATA_FILE 改成 tutor.db，启动，curl 深度检查核对。

# 方式 B：启动时一次性导入。relay.env 加一行，空库时自动导入：
#   DATA_FILE=/var/lib/usb-tutor/tutor.db
#   DATA_JSON_IMPORT=/var/lib/usb-tutor/data.json
# 导入日志会提示；核对无误后删掉 DATA_JSON_IMPORT 这一行再重启。
```

注意：

- 目标库已有用户时迁移脚本拒绝覆盖（`--force` 才覆盖），方式 B 也只在
  空库时导入，不会覆盖现有数据。
- 旧 `data.json` 迁移后**改名留档不要删**（如 `data.json.bak-日期`），
  新库跑稳一周再处理；回滚就是把 `DATA_FILE` 改回旧 JSON 重启
  （回滚会丢迁移后新注册/新扣的额度，只作最后手段）。
- SQLite 需 Node ≥ 22.5（内置 `node:sqlite`）。Serv00 若 Node 版本不够，
  先继续 `data.json`，迁 VPS 时再迁移——不要为了 SQLite 在共享主机上
  乱装二进制。
- 当前 SQLite `save()` 是单事务全量同步两张表（与 JSON 同语义），
  内测/小规模足够；用户到数千后应拆逐行仓储。单进程独占写入，
  不要多实例共用同一库文件。
- 数据文件含密码/token 哈希：权限 0600、目录 0700，不进 git、不进 U盘。
  仓库 `.gitignore` 目前只忽略了 `server/data.json`，正式机数据放
  `/var/lib/usb-tutor/`（仓库外）天然避开；本地若在仓库里生成 `.db`
  文件，不要提交。

## 4. Serv00 内测落地

Serv00 是共享主机（FreeBSD、无 root/systemd/Docker、512MB），
只跑中转，模板在 `server/deploy/serv00/`：

1. 上传代码（至少 `server/relay.mjs`、`server/migrate-data-json.mjs`、
   `server/deploy/serv00/`），确认 `node -v`：≥ 22.5 用 SQLite，
   否则 `relay.env` 里把 `DATA_FILE` 指到 `data.json`。
2. `cp serv00/relay.env.example serv00/relay.env`，填 DeepSeek 密钥、
   自己的邀请码、面板分配的 `PORT`，`chmod 600 relay.env`。
3. 面板里建 Node 应用/域名，启动命令指 `server/deploy/serv00/start.sh`
   （它设数据目录、封顶 Node 堆 384MB、`TRUST_PROXY=false` 后 exec 中转），
   面板给域名开 HTTPS。面板的具体菜单以 Serv00 实际界面为准，本文不编。
4. 验收：`curl https://你的域名/health` 返回 `{ok:true,...}`；
   `curl 'https://你的域名/health?deep=1'` 返回 `ok:true`
   （Serv00 没有 Caddy 挡深度检查，它只回布尔状态、不回路径/用户数，
   内测可接受；介意的话内测期也别把域名公开传播）。
   注册一个测试号、讲一轮题、看额度扣减。
5. 备份：每周（或每次发邀请码后）把 `~/usb-tutor-data/` 里的数据文件
   拉回本地存一份。Serv00 免费档无 SLA、海外延迟不可预测，
   只作内测/备用，**不要在 Serv00 上收费**。
6. 迁 VPS 时：停 Serv00 中转 → 拉数据文件 → 按 §3 迁移（如还是 JSON）
   → VPS 上 `DATA_FILE` 指向它启动 → 学生端接口地址切新域名。

## 5. 正式 2GB VPS 落地

### 5.1 前提

- 一台 2核2G Linux VPS（选型/备案/资质见 `deploy-options.md`），
  SSH 密钥登录、关密码登录、防火墙只开 22/80/443。
- 一个域名，DNS 加四条 A 记录指向 VPS：`api`、`status`、`ntfy`、`beszel`
  （选 Kuma 再加 `kuma`）。Caddy 靠域名自动签证书，解析没生效证书签不下来。
- 一个 S3 兼容对象存储账号（Litestream 与 restic 各一个 bucket、
  各一把最小权限密钥；可以同厂商不同 bucket，更稳是不同厂商）。
- Node ≥ 22.5（系统包或官方 tarball 装到 `/usr/local/bin`，
  不要用 nvm——systemd 服务用户读不到 home 里的 Node）。

### 5.2 目录与用户

```bash
useradd --system --home /var/lib/usb-tutor --shell /usr/sbin/nologin usb-tutor
install -d -o usb-tutor -g usb-tutor -m 0700 /var/lib/usb-tutor
install -d -m 0700 /etc/usb-tutor
install -d -o caddy -g caddy /var/log/caddy        # 装完 Caddy 后
mkdir -p /opt/usb-tutor /srv/usb-tutor/{gatus,ntfy-cache,ntfy-lib,beszel,uptime-kuma}
# 代码拷到 /opt/usb-tutor（至少 server/），模板拷到 /opt/usb-tutor/deploy/
```

按 `server/deploy/env.example` 的分段，把真值拆进
`/etc/usb-tutor/relay.env`、`/etc/usb-tutor/litestream.env`、
`/etc/usb-tutor/restic.env`、`/opt/usb-tutor/deploy/.env`，全部 `chmod 600`。
restic 仓库密码单独生成存 `/etc/usb-tutor/restic-password`（0600），
并**离线抄一份**（密码管理器/纸）——丢了它备份全废。

### 5.3 Caddy（自动 HTTPS + 反代 + 请求体 + 边缘限流）

两个版本二选一，区别只在边缘限流：

- `Caddyfile.stock`：官方标准包直接用。限流靠应用层 + fail2ban。
  **建议先用这个上线**，少维护一个自建二进制。
- `Caddyfile`：含 `rate_limit` 指令，需带 caddy-ratelimit 插件的 Caddy
  （`xcaddy build --with github.com/mholt/caddy-ratelimit` 自建，
  或官网下载页勾选插件）。代价是 Caddy 升级要自己重建、盯插件兼容；
  真被刷接口时再换不迟，换文件重启即可，应用层限流一直都在。

```bash
cp server/deploy/Caddyfile.stock /etc/caddy/Caddyfile   # 或 Caddyfile
# 改 ntfy-server.yml 里的 base-url 域名、gatus/compose 的 DOMAIN
mkdir -p /etc/systemd/system/caddy.service.d
cp server/deploy/systemd/caddy-override.conf /etc/systemd/system/caddy.service.d/override.conf
# 编辑 override：DOMAIN / ACME_EMAIL / OPS_BCRYPT_HASH（caddy hash-password 生成，
# 哈希里的 $ 在 systemd 里要写成 $$，模板已示范）
caddy validate --config /etc/caddy/Caddyfile
systemctl daemon-reload && systemctl restart caddy
```

Caddyfile 已处理：四子域名反代到本机端口、api 按路径限请求体、
深度健康检查公网 404、安全响应头、api 访问日志 JSON 落文件（fail2ban 用）。

### 5.4 中转 + Litestream（systemd）

```bash
cp server/deploy/systemd/usb-tutor-relay.service /etc/systemd/system/
cp server/deploy/systemd/litestream.service /etc/systemd/system/
# litestream 配置按版本选：litestream version 看是 >=0.5 还是 0.3.x
cp server/deploy/litestream.yml /etc/litestream.yml     # 或 litestream.v0.3.yml
systemctl daemon-reload
systemctl enable --now usb-tutor-relay
curl -s http://127.0.0.1:8787/health?deep=1            # 先本机核对 ok:true
systemctl enable --now litestream                       # 中转切 SQLite 后才启
journalctl -u litestream -n 50                          # 看复制是否报错
```

relay.env 正式机要点：`HOST=127.0.0.1`、`TRUST_PROXY=true`、
`DATA_FILE=/var/lib/usb-tutor/tutor.db`、邀请码换自己的、
`CORS_ORIGIN` 正式收紧为自有域名。

Litestream 恢复演练（上线前做一次，别等出事才试）：

```bash
litestream restore -config /etc/litestream.yml -o /tmp/tutor-restore.db /var/lib/usb-tutor/tutor.db
# 对恢复出的库跑完整性检查，并抽查用户数与线上一致
```

### 5.5 监控栈（Docker Compose：Gatus + ntfy + Beszel）

按发行版官方文档装 Docker Engine + Compose 插件后：

```bash
cd /opt/usb-tutor/deploy
docker compose up -d            # gatus + ntfy + beszel hub
docker compose ps && docker compose logs --tail=50
```

然后依次初始化（顺序有依赖：ntfy 的 token 要填回 Gatus）：

1. **ntfy**：建管理员、给 topic 授权、建 token，手机装 ntfy App
   登录自建服务器订阅该 topic：
   ```bash
   docker compose exec ntfy ntfy user add --role=admin ops
   docker compose exec ntfy ntfy access ops tutor-alerts rw
   docker compose exec ntfy ntfy token add ops   # token 填进 .env 的 NTFY_TOKEN
   ```
   改完 `.env` 后 `docker compose up -d` 让 Gatus 拿到 token。
   手动发一条测试推送，手机收到才算通。
2. **Beszel**：打开 `https://beszel.域名` 建管理员 → Add System 拿到
   KEY/TOKEN 填进 `.env` → `docker compose --profile agent up -d`。
   在 hub 里给磁盘/内存设告警阈值，通知渠道选 ntfy（填自建地址+topic+token）。
3. **Gatus**：打开 `https://status.域名`（Caddy basicauth 口令），
   四个端点应全绿；故意停一次中转（`systemctl stop usb-tutor-relay`），
   约 3 分钟后手机应收到 ntfy 告警，恢复后收到 resolved，再启回中转。
   这一步不做，等于没装监控。
4. 选 Kuma 替代 Gatus 时：`docker compose --profile kuma up -d` 并
   `docker compose stop gatus`，在 Kuma 界面加 `https://api.域名/health`
   关键词监控、证书到期、ntfy 通知，Caddyfile 里取消 kuma 子域名注释。

**盲区提醒**：ntfy 和 Gatus 都在同一台 VPS 上，整机宕机/网络断时
告警发不出来。要防整机宕，另加一个机外探活：云厂商自带监控、
另一台小机上的探活、或外部免费探活服务 ping `https://api.域名/health`，
告警走它自己的通道。这件事模板解决不了，上线时单独安排。

### 5.6 restic 每日备份

```bash
cp server/deploy/restic-backup.sh /usr/local/sbin/usb-tutor-backup
chmod 750 /usr/local/sbin/usb-tutor-backup
cp server/deploy/systemd/restic-backup.{service,timer} /etc/systemd/system/
# 首次初始化仓库（只做一次）
set -a; . /etc/usb-tutor/restic.env; set +a; restic init
systemctl daemon-reload && systemctl enable --now restic-backup.timer
systemctl start restic-backup.service        # 立刻手动跑一次
journalctl -u restic-backup -n 50            # 看快照是否生成
restic snapshots --tag usb-tutor
```

脚本做：SQLite 在线一致性快照（`sqlite3 .backup` 或 Node `VACUUM INTO`，
绝不直拷活文件）/ 旧 data.json、配置与密钥 env、监控数据、Caddy 证书
一起加密备份；保留日 7 / 周 4 / 月 6；失败推 ntfy（配了才推）。
不备份 restic 密码文件本身。

恢复演练（上线前 + 每季度）：

```bash
restic restore latest --tag usb-tutor --target /tmp/restore-test
# 核对 /tmp/restore-test 里 tutor.db 快照完整性与用户数，演练完删掉
```

### 5.7 fail2ban

```bash
cp server/deploy/fail2ban/jail.local /etc/fail2ban/jail.local
cp server/deploy/fail2ban/filter.d/caddy-auth.conf /etc/fail2ban/filter.d/
# 编辑 jail.local：ignoreip 加自己的管理 IP
# 先拿真实日志验过滤器命中，再启用（别只看文件放好了）
fail2ban-regex /var/log/caddy/api-access.log /etc/fail2ban/filter.d/caddy-auth.conf
systemctl enable --now fail2ban
fail2ban-client status caddy-auth
```

阈值故意放宽（10 分钟 10 次 401/403 封 1 小时）：学校/小区共用出口 IP
时封 IP 会误伤同 NAT 学生，应用层限流先挡，fail2ban 只封持续撞口令的。

## 6. 2GB 内存预算（估算，上线后以 Beszel 实测为准）

| 进程 | 估算占用 | 封顶 |
|---|---|---|
| 中转 Node | 80–200MB（图片请求时冲高） | systemd `MemoryMax=512M` |
| Caddy | 30–80MB | — |
| Litestream | 20–50MB | `MemoryMax=256M` |
| Gatus | 30–60MB | compose `mem_limit: 128m` |
| ntfy | 30–80MB | `128m` |
| Beszel hub + agent | 40–100MB | `256m` + `64m` |
| fail2ban | 30–60MB | — |
| restic（每日瞬时） | 100–300MB | `MemoryMax=512M`，凌晨跑 |
| 系统 + Docker 本身 | 200–400MB | — |
| **合计常驻** | **约 0.5–1.0GB** | 2GB 有余量；换 Kuma 再加约 150–300MB |

另开 1–2GB swap 兜底（云厂商镜像常已带，没有就手动加 swapfile）。

## 7. 上线验收清单

- [ ] `curl https://api.域名/health` 返回 ok；`curl 'https://api.域名/health?deep=1'`
      返回 404（公网挡住）；本机 `curl 127.0.0.1:8787/health?deep=1` 返回 ok:true
- [ ] 注册/登录/讲题/扫码传题全流程真机走一遍，额度扣减正确
- [ ] 邀请码不是演示码、DeepSeek 密钥只在服务器 env 里（grep 代码与 U盘包确认无密钥）
- [ ] Gatus 四端点全绿；停中转演练收到 ntfy 告警 + 恢复通知
- [ ] Beszel 能看到本机 CPU/内存/磁盘，告警阈值已设
- [ ] Litestream 日志无报错，恢复演练成功一次
- [ ] restic 手动备份成功、快照可见、恢复演练成功一次、密码已离线保管
- [ ] fail2ban 两个 jail 都在跑（`fail2ban-client status`）
- [ ] 防火墙只开 22/80/443；中转 8787 与监控端口公网连不上（外部扫一遍）
- [ ] 机外探活已安排（防整机宕，见 §5.5 盲区提醒）
- [ ] DeepSeek 余额告警、服务器/域名续费提醒已设

## 8. 日常运维与故障恢复

- **看日志**：`journalctl -u usb-tutor-relay -f`、`journalctl -u caddy -f`、
  `docker compose logs -f gatus ntfy`。日志不记密钥与题目内容（既有实现）。
- **更新中转**：拷新代码到 `/opt/usb-tutor` → `systemctl restart usb-tutor-relay`
  → 深度检查。更新监控栈：改 compose 镜像 tag 后 `docker compose pull && docker compose up -d`，
  别无脑追 `latest`，先看 Beszel/Gatus/ntfy 的发行说明。
- **证书**：Caddy 自动续期，Gatus 盯 7 天到期告警；续期失败多半是
  DNS 改了或 80 端口被挡，先查这两处。
- **磁盘**：Beszel 告警 + 深度检查磁盘项；大头通常是 Docker 镜像、
  Caddy 日志（已设滚动）、restic 本地缓存。
- **误删/写坏数据**：Litestream 按时间点恢复到出事前，或 restic 恢复
  昨天的快照；恢复前先停中转，恢复后深度检查 + 抽查用户。
- **整机丢了**：新机按 §5 重装 → restic 恢复配置与数据（或 Litestream
  恢复库）→ DNS 切新 IP → 验收清单重走。restic 密码与对象存储密钥
  是恢复的命门，离线保管的那份就是为这一天。
- **每月**：`restic check --read-data` 全量校验一次 + 恢复演练；
  看一眼 DeepSeek 用量与额度异常用户。

## 9. 待拍板 / 未验证

- 域名、对象存储厂商、VPS 厂商未定（见 `deploy-options.md` 的选项与资质问题，
  本文不重复）。模板里的 `example.com` 与 bucket 名都是占位。
- Serv00 的 Node 版本、面板端口分配方式、HTTPS 开法需在账号里实测；
  若 Node < 22.5，Serv00 先用 `data.json`。
- Caddy 用 stock 还是插件版、Gatus 还是 Kuma，按 §5.3/§1 取舍，
  默认已给推荐（stock + Gatus），换起来都只是一两个文件的事。
- 全部模板未在真实机器上跑过：Caddyfile 需 `caddy validate`、
  compose 需 `docker compose config`、fail2ban 需 `fail2ban-regex`
  用真实日志验、Litestream 需对版本选文件——验收清单已逐项列明。
