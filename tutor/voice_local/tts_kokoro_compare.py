#!/usr/bin/env python3
"""Kokoro v1.1-zh int8 试听对比：同一讲题稿，3 个中文音色。
A 女声 sid=3 (zf_001) / B 女声 sid=28 / C 男声 sid=58
先用 Paraformer 回听校验可懂度，再生成完整版。
"""
import os, subprocess, time, difflib
import numpy as np, sherpa_onnx, soundfile as sf

BASE = os.path.expanduser("~/workspace/usb_ai_tutor/voice_local/models/kokoro-int8-multi-lang-v1_1")
OUT = os.path.expanduser("~/workspace/your_files")

CLAUSES = [
    ("嗯，好。",0.94,0.28),("咱们先别急着算，啊。",0.94,0.42),
    ("先看清题目问的，",0.97,0.16),("到底是第二秒内，还是前两秒？",0.89,0.78),
    ("这两个呀，听着差不多，",0.99,0.18),("意思可不一样。",0.91,0.52),
    ("对啦，就是这一段：",1.02,0.24),("从第一秒末，到第二秒末。",0.89,0.46),
    ("答对了，很好！",1.06,0.32),("思路一下就清楚了。",1.00,0.54),
    ("接下来，咱们套公式。",0.96,0.36),("位移，等于二分之一，g，t 的平方。",0.87,0.48),
    ("代进去算一算：",0.98,0.22),("二十，减五……",0.88,0.42),
    ("等于十五米。",0.92,0.52),("所以，选 C。",0.93,0.44),
    ("记住这个坑，啊。",0.94,0.24),("下次再遇到，就不会错啦。",0.99,0.20),
]
TEST = "先看清题目问的，到底是第二秒内，还是前两秒？这两个意思可不一样。"

def make_tts():
    cfg = sherpa_onnx.OfflineTtsConfig(
        model=sherpa_onnx.OfflineTtsModelConfig(
            kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
                model=f"{BASE}/model.int8.onnx", voices=f"{BASE}/voices.bin",
                tokens=f"{BASE}/tokens.txt", data_dir=f"{BASE}/espeak-ng-data",
                dict_dir=f"{BASE}/dict",
                lexicon=f"{BASE}/lexicon-us-en.txt,{BASE}/lexicon-zh.txt",
            ), provider="cpu", num_threads=2, debug=False),
        rule_fsts=f"{BASE}/date-zh.fst,{BASE}/number-zh.fst,{BASE}/phone-zh.fst",
    )
    return sherpa_onnx.OfflineTts(cfg)

def trim(x, sr, th=0.006, keep_ms=35):
    idx = np.flatnonzero(np.abs(x) > th)
    if len(idx)==0: return x
    k=int(sr*keep_ms/1000)
    return x[max(0,idx[0]-k):min(len(x),idx[-1]+k+1)]

def fade(x,sr,ms=9):
    n=min(len(x)//2,int(sr*ms/1000))
    if n<=1: return x
    y=x.copy(); r=np.linspace(0,1,n,dtype=np.float32); y[:n]*=r; y[-n:]*=r[::-1]; return y

def normalize(x,target=0.16,cap=0.92):
    rms=float(np.sqrt(np.mean(x*x))) if len(x) else 0
    if rms<=0: return x
    g=target/rms; peak=float(np.max(np.abs(x)))*g
    if peak>cap: g*=cap/peak
    return np.clip(x*g,-0.98,0.98).astype(np.float32)

def synth(tts,sid):
    parts=[]; gen=0.0
    for text,speed,pause in CLAUSES:
        cfg=sherpa_onnx.GenerationConfig(); cfg.sid=sid; cfg.speed=speed; cfg.silence_scale=0.12
        t0=time.time(); a=tts.generate(text,cfg); gen+=time.time()-t0
        parts.append(fade(trim(np.array(a.samples,dtype=np.float32),a.sample_rate),a.sample_rate))
        parts.append(np.zeros(int(a.sample_rate*pause),dtype=np.float32))
    return normalize(np.concatenate(parts)),tts.sample_rate,gen

def write_mp3(x,sr,stem):
    wav=f"/tmp/{stem}.wav"; mp3=os.path.join(OUT,f"{stem}.mp3")
    sf.write(wav,x,sr)
    subprocess.run(["ffmpeg","-y","-v","error","-i",wav,"-codec:a","libmp3lame","-b:a","96k",mp3],check=True)
    return mp3

def main():
    t0=time.time(); tts=make_tts(); print(f"load {time.time()-t0:.2f}s sr={tts.sample_rate} speakers={tts.num_speakers}")
    # candidate intelligibility check
    cands=[3,12,28,44,57,58,72,88,102]
    samples={}
    for sid in cands:
        cfg=sherpa_onnx.GenerationConfig(); cfg.sid=sid; cfg.speed=0.95
        t0=time.time(); a=tts.generate(TEST,cfg); dt=time.time()-t0
        x=np.array(a.samples,dtype=np.float32); samples[sid]=x
        print(f"sid={sid} test audio {len(x)/a.sample_rate:.2f}s gen {dt:.2f}s RTF {dt/(len(x)/a.sample_rate):.3f}")
    # ASR back-check
    base=os.path.expanduser("~/workspace/usb_ai_tutor/voice_local/models/sherpa-onnx-paraformer-zh-2023-09-14")
    rec=sherpa_onnx.OfflineRecognizer.from_paraformer(paraformer=f"{base}/model.int8.onnx",tokens=f"{base}/tokens.txt",num_threads=2,provider="cpu",debug=False)
    ref="先看清题目问的到底是第二秒内还是前两秒这两个意思可不一样"
    for sid,x in samples.items():
        sr=tts.sample_rate; n=int(len(x)*16000/sr)
        y=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x).astype(np.float32)
        s=rec.create_stream(); s.accept_waveform(16000,y); rec.decode_stream(s)
        txt=s.result.text.replace(" ","")
        print(f"ASR sid={sid} sim={difflib.SequenceMatcher(None,ref,txt).ratio():.3f} text={txt}")
    del rec
    versions=[(3,"U盘AI私教_语音A_Kokoro女声"),(28,"U盘AI私教_语音B_Kokoro女声2"),(58,"U盘AI私教_语音C_Kokoro男声")]
    audios=[]
    for sid,stem in versions:
        x,sr,gen=synth(tts,sid); p=write_mp3(x,sr,stem); audios.append((stem,x,sr))
        print(f"{stem} sid={sid} audio {len(x)/sr:.2f}s gen {gen:.2f}s RTF {gen/(len(x)/sr):.3f} -> {p}")
    # combined compare with labels spoken by version A voice
    parts=[]
    for label,(stem,x,sr) in zip(["版本 A。","版本 B。","版本 C。"],audios):
        cfg=sherpa_onnx.GenerationConfig(); cfg.sid=3; cfg.speed=0.95
        a=tts.generate(label,cfg)
        parts.append(normalize(fade(trim(np.array(a.samples,dtype=np.float32),sr),sr)))
        parts.append(np.zeros(int(sr*0.6),dtype=np.float32)); parts.append(x)
        parts.append(np.zeros(int(sr*1.0),dtype=np.float32))
    comp=normalize(np.concatenate(parts))
    p=write_mp3(comp,audios[0][2],"U盘AI私教_语音对比_Kokoro三版")
    print(f"compare {len(comp)/audios[0][2]:.2f}s -> {p}")

if __name__=="__main__":
    main()
