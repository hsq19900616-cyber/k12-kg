#!/usr/bin/env node
// 批量生成一人一码邀请码清单（免费使用）。
// 正式生成（部署新版服务器后，管理员口令走环境变量，不写代码不发聊天）：
//   ADMIN_TOKEN=你的管理员口令 node scripts/gen_invites.mjs 50
// 可选环境变量：SERVER_BASE（默认线上地址）、INVITE_QUOTA（默认2000）、INVITE_DAYS（默认180）
// 生成的清单 CSV 存到 ~/workspace/your_files/AI私教_邀请码清单_日期.csv
// 清单含邀请码属敏感，只给老师本人保管，一个学生发一个，不要公开、不要群发。
// 本地示例（看格式用，码不可用）：node scripts/gen_invites.mjs --demo
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const demo = process.argv.includes('--demo');
const count = Math.max(1, Math.min(500,
  Math.floor(Number(process.argv.find((a) => /^\d+$/.test(a))) || 50)));
const outDir = path.join(os.homedir(), 'workspace', 'your_files');
fs.mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString().slice(0, 10).replaceAll('-', '');

function writeCsv(file, codes, note) {
  const lines = ['序号,邀请码,发给谁（自己填）,已用打勾', ...codes.map((c, i) =>
    `${i + 1},${c},,`)];
  fs.writeFileSync(file, '﻿' + lines.join('\n') + '\n', { mode: 0o600 });
  console.log(note);
  console.log(`清单文件：${file}（共 ${codes.length} 个，一人一码）`);
}

if (demo) {
  const codes = Array.from({ length: 5 }, (_, i) =>
    `AI-DEMO-000${i + 1}-示例不可用`);
  writeCsv(path.join(outDir, `AI私教_邀请码清单_示例${stamp}.csv`), codes,
    '这是本地示例清单，只看格式，里面的码不能注册。正式码等新版部署后生成。');
  process.exit(0);
}

const adminToken = process.env.ADMIN_TOKEN || '';
if (!adminToken) {
  console.error('没设 ADMIN_TOKEN。先在服务器环境变量里设管理员口令，'
    + '再用 ADMIN_TOKEN=口令 node scripts/gen_invites.mjs 50 生成。');
  process.exit(1);
}
const base = (process.env.SERVER_BASE
  || 'https://k12-kg-production.up.railway.app').replace(/\/+$/, '');
const quota = Math.floor(Number(process.env.INVITE_QUOTA) || 2000);
const days = Math.floor(Number(process.env.INVITE_DAYS) || 180);
const res = await fetch(`${base}/admin/invites/generate`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-admin-token': adminToken },
  body: JSON.stringify({ count, quota, days }),
});
const data = await res.json().catch(() => ({}));
if (!res.ok || !Array.isArray(data.codes)) {
  console.error(`生成失败：服务器返回 ${res.status} ${data.error || ''}`
    + '（新版未部署或管理员口令不对时会出现）');
  process.exit(1);
}
writeCsv(path.join(outDir, `AI私教_邀请码清单_${stamp}.csv`), data.codes,
  `已生成 ${data.codes.length} 个一人一码邀请码（每码 ${data.quota} 轮 / ${data.days} 天，免费）。`
  + '一个学生发一个，用过即失效；清单只自己保管，不要公开。');
