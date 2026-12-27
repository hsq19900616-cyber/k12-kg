import time, sherpa_onnx, soundfile as sf, numpy as np, os
base=os.path.expanduser("~/workspace/usb_ai_tutor/voice_local/models/sherpa-onnx-paraformer-zh-2023-09-14")
t0=time.time()
rec=sherpa_onnx.OfflineRecognizer.from_paraformer(paraformer=f"{base}/model.int8.onnx",tokens=f"{base}/tokens.txt",num_threads=2,provider="cpu",debug=False)
print(f"load {time.time()-t0:.2f}s")
# use bundled test wav + our TTS sample first 8s
for path in [f"{base}/test_wavs/0.wav", os.path.expanduser("~/workspace/your_files/U盘AI私教_内置语音试听.wav")]:
    x,sr=sf.read(path,dtype="float32")
    if x.ndim>1: x=x[:,0]
    if sr!=16000:
        n=int(len(x)*16000/sr); x=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x).astype(np.float32); sr=16000
    x=x[:16000*10]
    s=rec.create_stream(); t0=time.time(); s.accept_waveform(sr,x); rec.decode_stream(s); dt=time.time()-t0
    print(f"{os.path.basename(path)} audio={len(x)/sr:.1f}s decode={dt:.2f}s RTF={dt/(len(x)/sr):.3f}")
    print("TEXT:",s.result.text)
