#!/usr/bin/env node
// 离线迁移：旧 data.json -> SQLite 库（保留密码哈希/额度/token，学生不用重注册）。
//
// 用法（先停中转服务，避免迁移期间有人注册/扣额度写进旧 JSON）：
//   node server/migrate-data-json.mjs <旧data.json> <新tutor.db> [--force]
// 例：
//   node server/migrate-data-json.mjs /var/lib/usb-tutor/data.json /var/lib/usb-tutor/tutor.db
// 然后把环境变量 DATA_FILE 改成 tutor.db 再启动中转；旧 data.json 改名留档
// （如 data.json.bak-20261227），不要删，确认新库跑稳一周后再处理。
// 目标库已有用户时默认拒绝覆盖，--force 才覆盖。需要 Node >= 22.5。
import { migrateDataJsonToSqlite } from './relay.mjs';

const args = process.argv.slice(2).filter((a) => a !== '--force');
const force = process.argv.includes('--force');
if (args.length !== 2) {
  console.error('用法：node server/migrate-data-json.mjs <旧data.json> <新tutor.db> [--force]');
  process.exit(2);
}
try {
  const r = migrateDataJsonToSqlite(args[0], args[1], { force });
  console.log(`迁移完成：${r.users} 个用户、${r.tokens} 个 token -> ${r.dbFile}`);
  console.log('下一步：DATA_FILE 指向新库启动中转，curl /health?deep=1 核对，旧 data.json 改名留档勿删。');
} catch (e) {
  console.error(`迁移失败：${e.message}`);
  process.exit(1);
}
