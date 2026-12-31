#!/usr/bin/env python3
"""语音稳定 + 投影白屏修复注入正式版，同步服务器页与桌面版。幂等。

语音根因（2026-12-31 查）：前端 /tts 请求无超时，上游慢时整段讲解卡死；
失败不重试，一次抖动就整段回退机器人声；相同句子反复合成；
播放 onended 不触发时队列永不推进；云端分块 110 字合成延迟大。
投影根因：首屏靠脚本激活页面，弱设备脚本慢/报错只剩标题底栏；
健康检查 GET 重试 3 次×20 秒，徽章「正在连接」最长卡约 62 秒。

改正式版后重跑：python3 scripts/build_stability.py
"""
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODULE = (ROOT / "scripts" / "stability-module.html").read_text(encoding="utf-8")
EXP = ROOT.parent / "your_files" / "U盘AI私教_正式版.html"
SERVER = ROOT / "server" / "app.html"

html = EXP.read_text(encoding="utf-8")
assert "U盘AI私教" in html and "</body>" in html

def patch(old, new, name):
    global html
    if new in html:
        print(f"已含 {name}，跳过")
        return
    assert old in html, f"找不到锚点：{name}"
    html = html.replace(old, new, 1)
    print(f"已修 {name}")

# 1) 云端分块变短：合成更快返回，句间停顿不变
patch("if(/[。！？；]$/.test(seg)||buf.length>=110)",
      "if(/[。！？；]$/.test(seg)||buf.length>=80)", "云端分块80字")

# 2) 中止控制器改集合：预取与当前请求都能被停掉，不残留
patch("let cloudAudio=null,cloudAbort=null,cloudUrl='',speakTimer=null,audioWake=null,",
      "let cloudAudio=null,cloudAborts=new Set(),cloudUrl='',speakTimer=null,audioWake=null,",
      "中止集合声明")
patch("try{if(cloudAbort)cloudAbort.abort()}catch(e){} cloudAbort=null;",
      "cloudAborts.forEach(c=>{try{c.abort()}catch(e){}});cloudAborts.clear();",
      "中止集合停旧")

# 3) fetchTtsBlob 整段替换：缓存 + 15秒超时 + 失败重试一次
start = html.find(" async function fetchTtsBlob(text,seq){")
end = html.find(" function playBlob(blob,seq){")
assert 0 < start < end, "找不到 fetchTtsBlob 段"
new_fetch = """ const ttsBlobCache=new Map(); // 相同句子不重复合成：省额度、少等待、少抖动
 async function fetchTtsBlob(text,seq){
   const key=text.slice(0,800);
   if(ttsBlobCache.has(key)){
     const hit=ttsBlobCache.get(key);
     ttsBlobCache.delete(key);ttsBlobCache.set(key,hit); // LRU 刷新
     return hit;
   }
   const cfg=cloudTtsConfig();if(!cfg)throw new Error('云端语音未开通');
   let lastErr=null;
   for(let attempt=0;attempt<2;attempt++){ // 一次抖动不整段回退机器人声
     if(seq!==speakSeq)throw Object.assign(new Error('已切换讲解'),{name:'AbortError'});
     const ctrl=new AbortController();cloudAborts.add(ctrl);
     const timer=setTimeout(()=>ctrl.abort(),15000); // 上游慢不许整段卡死
     try{
       const doFetch=tok=>fetch(cfg.base+'/tts',{method:'POST',
         headers:Object.assign({'Content-Type':'application/json'},tok?{'Authorization':'Bearer '+tok}:{}),
         body:JSON.stringify({text:key}),signal:ctrl.signal});
       let r=await doFetch(cfg.token);
       if(r.status===401&&cfg.token)r=await doFetch(''); // 登录过期先走游客听澜
       if(!r.ok){let msg='云端语音返回 '+r.status;
         try{const d=await r.json();msg=d.message||d.error||msg}catch(e){}
         const err=new Error(msg);err.status=r.status;throw err}
       const blob=await r.blob();
       if(seq!==speakSeq)throw Object.assign(new Error('已切换讲解'),{name:'AbortError'});
       ttsBlobCache.set(key,blob);
       while(ttsBlobCache.size>60)ttsBlobCache.delete(ttsBlobCache.keys().next().value);
       return blob;
     }catch(e){
       if(seq!==speakSeq)throw Object.assign(new Error('已切换讲解'),{name:'AbortError'});
       lastErr=(e&&e.name==='AbortError')?new Error('云端语音超时'):e;
       const st=lastErr.status;
       if(st===400||st===402)break; // 额度/参数问题重试没用，明示回退
       if(attempt<1)await new Promise(r=>setTimeout(r,700));
     }finally{clearTimeout(timer);cloudAborts.delete(ctrl)}
   }
   throw lastErr||new Error('云端语音失败')}
"""
if "ttsBlobCache" not in html:
    html = html[:start] + new_fetch + html[end:]
    print("已修 fetchTtsBlob 缓存/超时/重试")
else:
    print("已含 fetchTtsBlob 修复，跳过")

# 4) playBlob 看门狗：onended 不触发也不卡死队列
patch("""     let settled=false;
     const done=(ok,err)=>{if(settled)return;settled=true;
       a.onended=a.onerror=null;if(audioWake===wake)audioWake=null;
       err?reject(err):resolve(ok&&seq===speakSeq)};""",
      """     let settled=false,watchdog=setTimeout(()=>done(true),60000);
     const done=(ok,err)=>{if(settled)return;settled=true;clearTimeout(watchdog);
       a.onended=a.onerror=a.onloadedmetadata=null;if(audioWake===wake)audioWake=null;
       err?reject(err):resolve(ok&&seq===speakSeq)};
     a.onloadedmetadata=()=>{const d=a.duration;
       if(isFinite(d)&&d>0){clearTimeout(watchdog);
         watchdog=setTimeout(()=>done(true),Math.min(90000,d*1000/(a.playbackRate||1)+6000))}};""",
      "播放看门狗")

# 5) 健康检查不再卡 62 秒：6 秒超时、不重试，失败明示可点徽章重试
patch("const maxAttempt=((opts&&opts.method)||'GET')==='GET'?3:1;",
      "const maxAttempt=(opts&&opts.noRetry)?1:(((opts&&opts.method)||'GET')==='GET'?3:1);",
      "fetchJSON 可不重试")
patch("deep=await fetchJSON('/health?deep=1',{method:'GET'},20000);",
      "deep=await fetchJSON('/health?deep=1',{method:'GET',noRetry:true},6000);",
      "健康检查6秒")

# 6) 注入首屏兜底模块（最后一个 </body> 前）
html = re.sub(r"<!-- STABILITY:START.*?<!-- STABILITY:END -->\n?", "", html, flags=re.S)
idx = html.rfind("</body>")
assert idx > 0
html = html[:idx] + MODULE.rstrip() + "\n" + html[idx:]

for marker in ["ttsBlobCache", "云端语音超时", "watchdog", "bootFallback",
               "连接较慢，点这里重试", "拍作业题", "口算练习"]:
    assert marker in html, f"注入后缺少标记: {marker}"
assert html.count("<!-- STABILITY:START") == 1
assert html.count("<!-- HABIT:START") == 1, "习惯优化模块被覆盖了"

EXP.write_text(html, encoding="utf-8")
SERVER.write_text(html, encoding="utf-8")
print(f"已注入 {EXP}（{len(html.encode('utf-8'))} 字节），同步 {SERVER}")
subprocess.run([sys.executable, str(ROOT / "scripts" / "sync_experience.py")], check=True)
