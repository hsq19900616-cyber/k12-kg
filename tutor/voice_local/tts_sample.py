import time, sherpa_onnx, soundfile as sf, numpy as np, os
base=os.path.expanduser("~/workspace/usb_ai_tutor/voice_local/models/vits-melo-tts-zh_en")
cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
 vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f"{base}/model.onnx",lexicon=f"{base}/lexicon.txt",tokens=f"{base}/tokens.txt",dict_dir=f"{base}/dict"),
 provider="cpu",num_threads=2,debug=False),
 rule_fsts=f"{base}/date.fst,{base}/number.fst,{base}/phone.fst")
t0=time.time(); tts=sherpa_onnx.OfflineTts(cfg); print(f"load {time.time()-t0:.2f}s sr={tts.sample_rate} speakers={tts.num_speakers}")
lines=[
 "同学们好，我们来看这道题。一个小球从静止开始自由下落，重力加速度取十。",
 "先别急着算。你想一想，题目问的是第二秒内，还是前两秒？这两个可不一样。",
 "对啦，第二秒内，就是从第一秒末到第二秒末这一段。答对了，你真棒！",
 "我们用公式，位移等于二分之一 g t 的平方。代入数字，二十减五，等于十五米。",
 "这道题的终极原因，是没有分清时间段。记住这个坑，下次就不会错啦。",
]
audios=[]; total_gen=0
for i,txt in enumerate(lines):
    t0=time.time(); a=tts.generate(txt,sid=0,speed=1.0); dt=time.time()-t0; total_gen+=dt
    dur=len(a.samples)/a.sample_rate
    print(f"line{i+1} gen={dt:.2f}s audio={dur:.2f}s RTF={dt/dur:.3f} :: {txt[:20]}")
    audios.append(np.array(a.samples,dtype=np.float32)); audios.append(np.zeros(int(a.sample_rate*0.35),dtype=np.float32))
out=np.concatenate(audios)
sf.write(os.path.expanduser("~/workspace/your_files/U盘AI私教_内置语音试听.wav"),out,tts.sample_rate)
print(f"total gen={total_gen:.2f}s audio={len(out)/tts.sample_rate:.2f}s")
