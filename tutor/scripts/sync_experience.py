#!/usr/bin/env python3
"""把正式版单文件同步为 Tauri 桌面前端 src/index.html。

正式版（~/workspace/your_files/U盘AI私教_正式版.html）是界面/功能基准：
登录邀请码/讲题/拍照语音/逐笔板书/公式深挖/错题本/计划/家长报告/
好友/激励/难度自适应都在里面。桌面版不另写界面，只注入桌面桥
（src/desktop-bridge.js：数据存U盘 data/、截屏讲题、批注层、紧急停止）
和桌面样式。正式版更新后重跑本脚本即可：

    python3 scripts/sync_experience.py [正式版路径]
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else (
    ROOT.parent / "your_files" / "U盘AI私教_正式版.html")
DST = ROOT / "src" / "index.html"

DESKTOP_CSS = """
/* ===== 桌面版（Tauri）注入样式：工具条 + 批注层 ===== */
#desktopBar{position:fixed;left:12px;bottom:86px;z-index:60;display:flex;gap:8px;align-items:center;
 background:rgba(255,255,255,.92);border:1px solid var(--line,#E3DED2);border-radius:14px;
 padding:8px 10px;box-shadow:0 8px 24px rgba(24,36,32,.12);max-width:calc(100vw - 24px)}
#desktopBar button{border:1px solid var(--brand,#0C5B4C);color:var(--brand,#0C5B4C);background:#fff;
 border-radius:10px;padding:7px 12px;font-size:14px;font-weight:700;white-space:nowrap}
#desktopBar button.danger{border-color:var(--accent,#D9481F);color:var(--accent,#D9481F)}
#deskMsg{font-size:12px;color:var(--ink2,#4A5751);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.overlay-mode{background:transparent!important;padding:0}
body.overlay-mode>*:not(#overlayBoard){display:none!important}
#overlayBoard{position:fixed;inset:0;pointer-events:none}
#overlayCanvas{position:absolute;inset:0}
#overlayHint{position:absolute;right:36px;top:36px;color:var(--brand,#0C5B4C);
 background:rgba(255,255,255,.85);border:1px solid var(--line,#E3DED2);
 border-radius:12px;padding:10px 14px;font-size:15px}
"""

html = SRC.read_text(encoding="utf-8")
assert "U盘AI私教" in html and "</body>" in html, f"正式版文件不对: {SRC}"
for marker in ["拍照", "逐笔", "错题本", "家长报告", "邀请码"]:
    assert marker in html, f"正式版缺少功能标记: {marker}"

html = html.replace("<title>U盘AI私教 · 正式版</title>",
                    "<title>U盘AI私教</title>", 1)
html = html.replace("</style>", DESKTOP_CSS + "</style>", 1)
_idx = html.rfind("</body>")
html = html[:_idx] + '<script src="desktop-bridge.js"></script>\n' + html[_idx:]
header = ("<!-- 由 scripts/sync_experience.py 从正式版单文件生成，勿手改；"
          "改界面改正式版后重跑脚本。桌面桥见 desktop-bridge.js -->\n")
DST.write_text(header + html, encoding="utf-8")
print(f"已同步 {SRC} -> {DST}（{DST.stat().st_size} 字节）")
