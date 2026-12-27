// 桌面版整合测试：体验版功能基准已同步进 Tauri 前端 + 桌面桥/Rust 命令齐全
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const index = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8');
const bridge = readFileSync(new URL('../src/desktop-bridge.js', import.meta.url), 'utf8');
const mainRs = readFileSync(new URL('../src-tauri/src/main.rs', import.meta.url), 'utf8');
const conf = JSON.parse(readFileSync(new URL('../src-tauri/tauri.conf.json', import.meta.url), 'utf8'));

test('体验版完整功能在桌面前端', () => {
  for (const marker of ['邀请码', '拍照', '语音说题', '逐笔', '公式', '深挖',
    '错题本', '每日', '计划', '家长报告', '好友', '徽章', '难度', '服务器地址']) {
    assert.ok(index.includes(marker), `缺少功能标记: ${marker}`);
  }
  assert.ok(index.includes('desktop-bridge.js'), '未注入桌面桥');
});

test('桌面桥：数据存U盘/截屏/批注层/紧急停止', () => {
  for (const marker of ['state.json', 'config.json', 'capture_screen',
    'toggle_overlay', 'emergency_stop', 'overlay-board', 'photoPreview']) {
    assert.ok(bridge.includes(marker), `桌面桥缺少: ${marker}`);
  }
});

test('Rust 命令注册齐全且数据文件白名单', () => {
  for (const cmd of ['toggle_overlay', 'get_data_dir', 'read_data_file',
    'write_data_file', 'capture_screen', 'emergency_stop']) {
    assert.ok(mainRs.includes(cmd), `Rust 缺少命令: ${cmd}`);
  }
  assert.ok(mainRs.includes('"state.json" | "config.json"'), '数据文件白名单缺失');
});

test('双窗口：悬浮主窗 + 全屏透明批注层', () => {
  const [main, overlay] = conf.app.windows;
  assert.equal(main.label, 'main');
  assert.equal(main.alwaysOnTop, true);
  assert.equal(overlay.label, 'overlay');
  assert.equal(overlay.fullscreen, true);
  assert.equal(overlay.transparent, true);
  assert.equal(overlay.visible, false);
});
