// 对比度一次性根治回归：静态深底覆盖 + 运行时守卫，四处同步不丢
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const files = {
  cover: path.join(ROOT, 'scripts/cover-module.html'),
  formal: path.join(ROOT, '..', 'your_files', 'AI私教_正式版.html'),
  server: path.join(ROOT, 'server/app.html'),
  desktop: path.join(ROOT, 'src/index.html'),
  usb: path.join(ROOT, 'usb_layout/AI私教.html'),
};

test('对比度根治：残留浅底子卡全覆盖 + 运行时守卫，四处同步', () => {
  for (const [name, p] of Object.entries(files)) {
    const html = fs.readFileSync(p, 'utf8');
    for (const s of ['对比度一次性根治', '__contrastGuard', '__contrastGuardAPI',
      '#textbookPage .tbex', '#textbookPage .tbpit', '#textbookPage .tbwhy',
      '#typicalPage .typwhy', '.pathpractice .ppwhy', '#examPage .exwhy',
      '#examPage .extop', '.fuserr', '.safetynote', '.qrbox .qrwait',
      '.chainnode.locked']) {
      assert.ok(html.includes(s), `${name} 缺少 ${s}`);
    }
    // 守卫阈值必须是 WCAG 4.5:1（大字 3:1）
    assert.ok(html.includes('?3:4.5'), `${name} 守卫阈值不对`);
  }
});
