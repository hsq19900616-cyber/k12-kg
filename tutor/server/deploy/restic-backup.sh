#!/bin/sh
# U盘AI私教 · restic 每日备份（BSD-2-Clause 的 restic 本体，仓库加密）
# 安装：cp restic-backup.sh /usr/local/sbin/usb-tutor-backup && chmod 750
# 配置：/etc/usb-tutor/restic.env（0600，见 env.example 第 4 段）
# 首次使用先初始化仓库（只做一次）：  set -a; . /etc/usb-tutor/restic.env; restic init
# 备份内容：SQLite 一致性快照（或旧 data.json）、中转/Caddy/监控配置、
#           Gatus/ntfy/Beszel 数据、Caddy 证书。不备份 restic 密码文件本身
#           （密码离线保管；把密码和备份放一起等于没加密）。
# 与 Litestream 的分工：Litestream 管分钟级恢复，restic 管误删/写坏/
# 整机丢了的历史版本；两者用不同 bucket/不同密钥。
set -eu

ENV_FILE="${RESTIC_ENV_FILE:-/etc/usb-tutor/restic.env}"
DATA_DIR="${USB_TUTOR_DATA_DIR:-/var/lib/usb-tutor}"
STAGE_DIR="$(mktemp -d /tmp/usb-tutor-backup.XXXXXX)"
trap 'rm -rf "$STAGE_DIR"' EXIT INT TERM

# 防并发（timer 与手动同时跑）
exec 9>/run/usb-tutor-backup.lock
if ! flock -n 9; then
  echo "已有备份在跑，跳过" >&2
  exit 0
fi

# shellcheck disable=SC1090
set -a; . "$ENV_FILE"; set +a
: "${RESTIC_REPOSITORY:?restic.env 缺 RESTIC_REPOSITORY}"
: "${RESTIC_PASSWORD_FILE:?restic.env 缺 RESTIC_PASSWORD_FILE}"

notify_fail() {
  # 备份失败推 ntfy（配了才推；推送失败不掩盖备份本身的失败）
  if [ -n "${NTFY_URL:-}" ] && [ -n "${NTFY_TOPIC:-}" ]; then
    curl -fsS -m 15 \
      ${NTFY_TOKEN:+-H "Authorization: Bearer $NTFY_TOKEN"} \
      -H "Title: U盘AI私教备份失败" -H "Priority: high" -H "Tags: warning" \
      -d "restic 备份在 $(hostname) 失败，请查 journalctl -u restic-backup" \
      "$NTFY_URL/$NTFY_TOPIC" >/dev/null 2>&1 || true
  fi
}
trap 'notify_fail' ERR 2>/dev/null || true

# --- 1) 数据库一致性快照：绝不直接拷正在写的 .db/-wal 文件 ---
if [ -f "$DATA_DIR/tutor.db" ]; then
  if command -v sqlite3 >/dev/null 2>&1; then
    sqlite3 "$DATA_DIR/tutor.db" ".backup '$STAGE_DIR/tutor.db'"
  elif command -v node >/dev/null 2>&1; then
    # 无 sqlite3 CLI 时用 Node 内置 node:sqlite 的 VACUUM INTO（在线一致快照）
    DB_SRC="$DATA_DIR/tutor.db" DB_DST="$STAGE_DIR/tutor.db" node -e '
      const { DatabaseSync } = require("node:sqlite");
      const db = new DatabaseSync(process.env.DB_SRC, { readOnly: true });
      db.prepare("VACUUM INTO ?").run(process.env.DB_DST);
      db.close();'
  else
    echo "找不到 sqlite3 或 node，无法做 SQLite 一致性快照，拒绝备份活文件" >&2
    notify_fail
    exit 1
  fi
fi
# 还在用旧 JSON 后端时一并备份（relay 原子替换写，拷贝到的必是完整一版）
[ -f "$DATA_DIR/data.json" ] && cp -p "$DATA_DIR/data.json" "$STAGE_DIR/data.json"

# --- 2) 收集要备份的路径（存在的才加，缺了不报错但会在日志里少一行） ---
set --
for p in "$STAGE_DIR" \
         /etc/usb-tutor/relay.env \
         /etc/usb-tutor/litestream.env \
         /etc/litestream.yml \
         /etc/caddy/Caddyfile \
         /opt/usb-tutor/deploy \
         /srv/usb-tutor \
         /var/lib/caddy; do
  [ -e "$p" ] && set -- "$@" "$p"
done
# 注意：/opt/usb-tutor/deploy/.env 含监控 token，随加密仓库一起备份；
# restic.env 含对象存储密钥也同理——所以仓库密码必须离线单独保管。

echo "== restic backup $(date -Is) =="
restic backup --tag usb-tutor --host "$(hostname)" \
  --exclude '*/.health-probe-*' \
  "$@"

# --- 3) 保留策略：日 7 / 周 4 / 月 6，prune 回收空间 ---
restic forget --tag usb-tutor --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune

# --- 4) 轻量校验（结构完整性；全量读数据校验建议每月手动跑一次
#         restic check --read-data，并做一次真实恢复演练） ---
restic check

echo "== 备份完成 $(date -Is) =="
restic snapshots --tag usb-tutor --latest 1
