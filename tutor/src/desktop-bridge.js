// AI私教 · 桌面桥（Tauri 版专用，浏览器打开时自动 inert）
//
// 体验版单文件是界面/功能基准；桌面版由 scripts/sync_experience.py 把体验版
// 同步为 src/index.html 并注入本文件。本桥负责三件事：
// 1. 数据存U盘：localStorage 全部键快照 <-> 程序旁 data/state.json；
//    data/config.json 的 server.endpoint 作为默认服务器地址（界面里填的优先）。
// 2. 桌面工具条：截屏讲题（调 Rust capture_screen，结果喂进拍照预览流程）、
//    批注层开关（把当前板书文字发到全屏透明层逐字书写）、紧急停止。
// 3. 批注层窗口（?window=overlay）：透明全屏，只显示板书，不挡操作（鼠标穿透）。
(function () {
  'use strict';
  var T = window.__TAURI__;
  var isOverlay = new URLSearchParams(location.search).get('window') === 'overlay';

  // ---------- 批注层窗口 ----------
  if (isOverlay) {
    document.addEventListener('DOMContentLoaded', function () {
      document.body.classList.add('overlay-mode');
      var wrap = document.createElement('div');
      wrap.id = 'overlayBoard';
      wrap.innerHTML = '<canvas id="overlayCanvas"></canvas>' +
        '<div id="overlayHint">批注层已打开 · 板书会写在这里 · Ctrl+Shift+Esc 紧急停止</div>';
      document.body.appendChild(wrap);
      var canvas = document.getElementById('overlayCanvas');
      var ctx = canvas.getContext('2d');
      var timer = null;
      function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
      resize(); addEventListener('resize', resize);
      function drawLines(lines) {
        clearInterval(timer);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        document.getElementById('overlayHint').style.display = lines.length ? 'none' : '';
        // 右侧板书区逐字书写（模拟逐笔），不遮挡左侧题目
        var x0 = Math.max(40, canvas.width * 0.52), y = 110, lh = 54;
        ctx.font = '34px "Kaiti SC","STKaiti","KaiTi","Noto Serif SC",serif';
        ctx.fillStyle = '#0C5B4C';
        var li = 0, ci = 0;
        timer = setInterval(function () {
          if (li >= lines.length) { clearInterval(timer); return; }
          var line = lines[li];
          ci++;
          ctx.clearRect(x0 - 8, y + li * lh - 40, canvas.width - x0, lh);
          ctx.fillText(line.slice(0, ci), x0, y + li * lh);
          if (ci >= line.length) { li++; ci = 0; }
        }, 90);
      }
      if (T && T.event) {
        T.event.listen('overlay-board', function (e) { drawLines((e.payload && e.payload.lines) || []); });
        T.event.listen('emergency-stop', function () { drawLines([]); });
      }
    });
    return;
  }

  if (!T || !T.core) return; // 浏览器版：什么都不做，体验版原样
  var invoke = T.core.invoke;

  // ---------- 1. 数据存U盘 data/ ----------
  var saveTimer = null;
  function snapshot() {
    var out = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      out[k] = localStorage.getItem(k);
    }
    return JSON.stringify(out);
  }
  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      invoke('write_data_file', { name: 'state.json', content: snapshot() })
        .catch(function (e) { console.warn('数据写入U盘失败', e); });
    }, 400);
  }
  var origSet = localStorage.setItem.bind(localStorage);
  var origRemove = localStorage.removeItem.bind(localStorage);
  localStorage.setItem = function (k, v) { origSet(k, v); scheduleSave(); };
  localStorage.removeItem = function (k) { origRemove(k); scheduleSave(); };

  // 启动恢复：data/state.json + data/config.json 有内容且与本机不同 -> 灌入后刷新一次
  if (!sessionStorage.getItem('usbTutorDesktopRestored')) {
    Promise.all([
      invoke('read_data_file', { name: 'state.json' }).catch(function () { return null; }),
      invoke('read_data_file', { name: 'config.json' }).catch(function () { return null; })
    ]).then(function (res) {
      var changed = false;
      try {
        var defaultBase = 'https://k12-kg-production.up.railway.app';
        var validBase = function (v) {
          var s = String(v || '').trim().replace(/\/+$/, '');
          return /^https?:\/\/[^\s]+$/i.test(s) ? s : '';
        };
        if (res[0]) {
          var state = JSON.parse(res[0]);
          Object.keys(state).forEach(function (k) {
            var v = k === 'usbTutorServerBase' ? (validBase(state[k]) || defaultBase) : state[k];
            if (localStorage.getItem(k) !== v) { origSet(k, v); changed = true; }
          });
        }
        if (res[1]) {
          var cfg = JSON.parse(res[1]);
          var ep = validBase(cfg && cfg.server && cfg.server.endpoint);
          var current = validBase(localStorage.getItem('usbTutorServerBase'));
          var next = current || ep || defaultBase;
          if (localStorage.getItem('usbTutorServerBase') !== next) {
            origSet('usbTutorServerBase', next); changed = true;
          }
        } else if (!validBase(localStorage.getItem('usbTutorServerBase'))) {
          origSet('usbTutorServerBase', defaultBase); changed = true;
        }
      } catch (e) { console.warn('U盘数据读取失败，按本机数据继续', e); }
      sessionStorage.setItem('usbTutorDesktopRestored', '1');
      if (changed) location.reload();
    });
  }

  // ---------- 2. 桌面工具条 ----------
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('div');
    bar.id = 'desktopBar';
    bar.innerHTML =
      '<button id="deskShot" type="button">截屏讲题</button>' +
      '<button id="deskOverlay" type="button">批注层</button>' +
      '<button id="deskStop" type="button" class="danger">停止</button>' +
      '<span id="deskMsg" role="status"></span>';
    document.body.appendChild(bar);
    var msg = document.getElementById('deskMsg');
    function say(t) { msg.textContent = t; }

    document.getElementById('deskShot').onclick = function () {
      say('正在截屏…');
      invoke('capture_screen').then(function (dataUrl) {
        // 喂进体验版拍照预览流程：预览确认后走真模型/模拟讲解，与拍照一致
        var preview = document.getElementById('photoPreview');
        var box = document.getElementById('previewBox');
        if (preview && box) {
          preview.src = dataUrl;
          box.classList.add('open');
          if (window.showPage) window.showPage('photo');
          say('已截屏，确认题目在框内后点「确认，开始讲解」');
        } else say('截屏成功，但拍照页未就绪');
      }).catch(function (e) { say('截屏失败：' + e); });
    };

    document.getElementById('deskOverlay').onclick = function () {
      // 把当前板书/讲解文字发到批注层逐字书写
      var lines = [];
      document.querySelectorAll('#boardText, #boardStepNote').forEach(function (el) {
        var t = (el.textContent || '').trim();
        if (t) lines.push(t.slice(0, 60));
      });
      if (!lines.length) lines = ['先在小窗里开始讲题，板书会同步写到这里。'];
      invoke('toggle_overlay').then(function (visible) {
        if (visible && T.event) T.event.emit('overlay-board', { lines: lines.slice(0, 8) });
        say(visible ? '批注层已打开（鼠标穿透，不挡操作）' : '批注层已关闭');
      }).catch(function (e) { say('批注层开关失败：' + e); });
    };

    document.getElementById('deskStop').onclick = function () {
      invoke('emergency_stop').then(function () { say('已停止：批注层已隐藏'); });
      try { if (window.__stopSpeak) window.__stopSpeak(); else speechSynthesis.cancel(); } catch (e) {}
    };

    if (T.event) T.event.listen('emergency-stop', function () {
      try { if (window.__stopSpeak) window.__stopSpeak(); else speechSynthesis.cancel(); } catch (e) {}
      say('已紧急停止');
    });

    invoke('get_data_dir').then(function (dir) {
      say('数据存本机 data/');
    }).catch(function (e) { say('数据目录不可用：' + e); });
  });
})();
