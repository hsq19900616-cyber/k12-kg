#!/usr/bin/env python3
"""生成程序文件夹模板 usb_layout/ 的全设备启动入口（幂等）。

程序文件夹最终长这样（拷到电脑/平板即可）：
  开始使用.html            ← 电视/投影/手机文件管理器打开这个：自动检测+大按钮选设备
  点我启动-电脑.html        ← 浏览器打开，电脑模式
  点我启动-手机平板.html    ← 手机/平板模式（安卓OTG文件管理器打开）
  点我启动-电视.html        ← 电视模式（大字+遥控方向键）
  点我启动-投影仪.html      ← 投影模式（更大字+高对比）
  点我启动-Windows.exe      ← Tauri构建产物改名（占位说明，构建后替换）
  点我启动-Mac.app          ← Tauri构建产物改名（占位说明，构建后替换）
  AI私教.html            ← 正式版单文件副本（本脚本从 your_files 同步）
  使用说明.md / data/ / update/

各入口只是带 ?device= 参数跳转到 AI私教.html；不带参数打开也会
自动检测设备，右上角可手动切换。电视/投影没有 exe 可跑，走电视自带
浏览器打开 HTML 这条路；电视没浏览器时只能投屏或接盒子，说明里已写清。

    python3 scripts/build_usb_layout.py
"""
import pathlib
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
LAYOUT = ROOT / "usb_layout"
EXP = ROOT.parent / "your_files" / "AI私教_正式版.html"
APP = "AI私教.html"

REDIRECT = """<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0;url={app}?device={mode}">
<title>AI私教 · {label}启动</title>
<style>body{{font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#F3F0E9;color:#182420;
display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px}}
a{{display:inline-block;background:#0C5B4C;color:#fff;font-size:26px;font-weight:700;text-decoration:none;
padding:22px 44px;border-radius:18px}}p{{font-size:19px;color:#4A5751;line-height:1.7}}</style></head>
<body><div><p>正在以{label}模式打开AI私教…<br>没自动打开就点下面大按钮</p>
<a href="{app}?device={mode}">打开AI私教（{label}模式）</a></div>
<script>location.replace(encodeURI("{app}")+"?device={mode}")</script></body></html>
"""

CHOOSER = """<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI私教 · 开始使用</title>
<style>
*{box-sizing:border-box}body{font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;
background:#F3F0E9;color:#182420;margin:0;padding:clamp(20px,4vh,56px) clamp(16px,3vw,64px);min-height:100dvh}
h1{font-size:clamp(30px,5vw,54px);margin:0 0 10px}
p{font-size:clamp(17px,2.4vw,24px);color:#4A5751;line-height:1.7;margin:0 0 28px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:clamp(14px,1.6vw,28px);width:100%}
a{display:block;background:#fff;border:3px solid #E3DED2;border-radius:22px;padding:clamp(24px,3vw,48px) clamp(20px,2.4vw,40px);
text-decoration:none;color:#182420;font-size:clamp(22px,3vw,30px);font-weight:700;line-height:1.4}
a span{display:block;font-size:16px;font-weight:500;color:#4A5751;margin-top:8px;line-height:1.6}
a.rec{border-color:#0C5B4C;background:#E4EFEA}
a.rec:after{content:"✓ 已自动检测到这台设备，选这个";display:block;margin-top:12px;font-size:16px;color:#0C5B4C}
a:focus-visible{outline:5px solid #E8A33D;outline-offset:3px}
.note{margin-top:30px;font-size:clamp(16px,1.2vw,22px);color:#4A5751;line-height:1.8;width:100%}
</style></head><body>
<h1>AI私教</h1>
<p>选你正在用的设备打开。认错了没关系，进程序后右上角随时能切换。
电视和投影仪用遥控方向键移动、确认键打开。</p>
<div class="grid">
<a data-mode="desktop" href="AI私教.html?device=desktop">💻 电脑<span>Windows / Mac 浏览器打开；桌面程序版双击「点我启动-Windows.exe / Mac.app」</span></a>
<a data-mode="phone" href="AI私教.html?device=phone">📱 手机 / 平板<span>安卓用文件管理器打开本页；iPhone 用浏览器打开网址，或用电脑扫码传题</span></a>
<a data-mode="tv" href="AI私教.html?device=tv">📺 电视<span>大字界面，遥控方向键+确认键操作</span></a>
<a data-mode="projector" href="AI私教.html?device=projector">📽️ 投影仪<span>更大字+高对比，投影发白也看得清</span></a>
</div>
<p class="note">电视/投影仪打不开本页（没有浏览器或不支持打开本地文件）时：把电脑或手机画面投屏到电视/投影，
再在电脑/手机上打开私教，效果一样。讲题需要联网；断网可看本地题库、实验台和板书演示。</p>
<script>
(function(){
var ua=navigator.userAgent||"",w=innerWidth,touch=(navigator.maxTouchPoints||0)>0,mode="desktop";
if(/projector|xgimi|jmgo|dangbei|极米|坚果|当贝/i.test(ua))mode="projector";
else if(/smart-?tv|tizen|web0s|webos|netcast|hbbtv|android tv|google tv|bravia|vidaa|fire ?tv|appletv|roku|mitv|coocaa/i.test(ua))mode="tv";
else if(/iphone|ipad|android/i.test(ua)||(touch&&w<1180))mode="phone";
var el=document.querySelector('a[data-mode="'+mode+'"]');
if(el){el.classList.add("rec");el.focus()}
document.addEventListener("keydown",function(ev){
 var dirs={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};
 if(!(ev.key in dirs))return;
 var list=[].slice.call(document.querySelectorAll("a")),i=list.indexOf(document.activeElement);
 var n=list[(i+dirs[ev.key]+list.length)%list.length];
 if(n){n.focus();ev.preventDefault()}
});
})();
</script></body></html>
"""


def main():
    LAYOUT.mkdir(exist_ok=True)
    assert EXP.exists(), f"正式版不存在: {EXP}"
    shutil.copyfile(EXP, LAYOUT / APP)
    (LAYOUT / "开始使用.html").write_text(CHOOSER, encoding="utf-8")
    for fname, mode, label in [
        ("点我启动-电脑.html", "desktop", "电脑"),
        ("点我启动-手机平板.html", "phone", "手机/平板"),
        ("点我启动-电视.html", "tv", "电视"),
        ("点我启动-投影仪.html", "projector", "投影仪"),
    ]:
        (LAYOUT / fname).write_text(
            REDIRECT.format(app=APP, mode=mode, label=label), encoding="utf-8")
    print(f"U盘模板已更新: {LAYOUT}")
    for p in sorted(LAYOUT.iterdir()):
        print(f"  {p.name}  {p.stat().st_size if p.is_file() else ''}")


if __name__ == "__main__":
    main()
