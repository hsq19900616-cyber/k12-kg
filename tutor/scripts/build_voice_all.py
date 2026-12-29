#!/usr/bin/env python3
"""所有讲解/分析统一语音注入体验版（幂等）。

1) 把主讲题的 speakText/stopSpeak 暴露为 window.__speakText/__stopSpeak
   （云端听澜优先、失败回退本地，实验台原语音按钮也靠它）；
   显式点击视为手势，清 lastSpoken 保证重复点能重读。
2) 注入 scripts/voice-all-module.html：动态讲解/分析区自动加
   「🔊 语音讲解 / 停止」条（解析、根源、深挖、薄弱、报告、错题、
   板书步、实验步骤/误差分析/练习解析/数据提示）。
注入后跑 sync_experience.py 同步桌面、build_usb_layout.py 更新U盘。
    python3 scripts/build_voice_all.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
EXP = ROOT.parent / "your_files" / "U盘AI私教_体验版.html"

html = EXP.read_text(encoding="utf-8")

EXPOSE = (
    " window.__speakText=function(t){gestureSeen=true;lastSpoken='';"
    "return speakText(t)};\n"
    " window.__stopSpeak=function(){stopSpeak()};\n"
)
if "__speakText=function" not in html:
    anchor = " function fillVoices(){"
    assert anchor in html, "找不到 fillVoices 锚点，无法暴露语音接口"
    html = html.replace(anchor, EXPOSE + anchor, 1)
    print("已暴露 __speakText/__stopSpeak")
else:
    print("语音接口已暴露，跳过")

module = (HERE / "voice-all-module.html").read_text(encoding="utf-8").strip()
html = re.sub(r"<!-- VOICEALL:START.*?<!-- VOICEALL:END -->\n?", "", html, flags=re.S)
assert "</body>" in html
html = html.replace("</body>", module + "\n</body>", 1)
EXP.write_text(html, encoding="utf-8")
print(f"已注入统一语音 -> {EXP}（{EXP.stat().st_size} 字节）")
