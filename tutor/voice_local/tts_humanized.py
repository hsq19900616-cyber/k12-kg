#!/usr/bin/env python3
"""MeloTTS 真人感调优试听生成。

旧版：默认 VITS 参数、整句 speed=1.0、句间统一 0.35s。
新版：老师口语稿 + 短分句 + 按语义变速 + 长短停顿 + 轻微提高
noise_scale/noise_scale_w 增加韵律变化，并做静音裁剪、淡入淡出和响度统一。
云端真人音仍是产品里的可选引擎；本脚本只调内置离线 MeloTTS。
"""
import os
import subprocess
import time

import numpy as np
import sherpa_onnx
import soundfile as sf

BASE = os.path.expanduser("~/workspace/usb_ai_tutor/voice_local/models/vits-melo-tts-zh_en")
OUT_DIR = os.path.expanduser("~/workspace/your_files")

BEFORE_LINES = [
    "同学们好，我们来看这道题。一个小球从静止开始自由下落，重力加速度取十。",
    "先别急着算。你想一想，题目问的是第二秒内，还是前两秒？这两个可不一样。",
    "对啦，第二秒内，就是从第一秒末到第二秒末这一段。答对了，你真棒！",
    "我们用公式，位移等于二分之一 g t 的平方。代入数字，二十减五，等于十五米。",
    "这道题的终极原因，是没有分清时间段。记住这个坑，下次就不会错啦。",
]

# (文本, 语速, 句后停顿秒, 音高倍率, 语气)
# 语速不是全程一个数：提问放慢并留思考停顿，肯定/鼓励稍快，公式和数字放慢重读。
AFTER_CLAUSES = [
    ("嗯，好。", 0.94, 0.28, 1.01, "开场语气词"),
    ("咱们先别急着算，啊。", 0.94, 0.42, 0.99, "安抚"),
    ("先看清题目问的，", 0.97, 0.16, 1.01, "引导"),
    ("到底是第二秒内，还是前两秒？", 0.89, 0.78, 1.045, "提问+思考停顿"),
    ("这两个呀，听着差不多，", 0.99, 0.18, 1.015, "口语转折"),
    ("意思可不一样。", 0.91, 0.52, 0.975, "强调"),
    ("对啦，就是这一段：", 1.02, 0.24, 1.035, "肯定"),
    ("从第一秒末，到第二秒末。", 0.89, 0.46, 0.99, "关键信息放慢"),
    ("答对了，很好！", 1.06, 0.32, 1.055, "鼓励"),
    ("思路一下就清楚了。", 1.00, 0.54, 1.025, "鼓励收束"),
    ("接下来，咱们套公式。", 0.96, 0.36, 1.00, "转场"),
    ("位移，等于二分之一，g，t 的平方。", 0.87, 0.48, 0.985, "公式重音"),
    ("代进去算一算：", 0.98, 0.22, 1.01, "引导计算"),
    ("二十，减五……", 0.88, 0.42, 0.995, "数字放慢+悬念停顿"),
    ("等于十五米。", 0.92, 0.52, 0.98, "结论"),
    ("所以，选 C。", 0.93, 0.44, 0.97, "结论"),
    ("记住这个坑，啊。", 0.94, 0.24, 1.005, "提醒"),
    ("下次再遇到，就不会错啦。", 0.99, 0.20, 1.02, "亲切收尾"),
]


def make_tts(noise_scale, noise_scale_w, length_scale):
    cfg = sherpa_onnx.OfflineTtsConfig(
        model=sherpa_onnx.OfflineTtsModelConfig(
            vits=sherpa_onnx.OfflineTtsVitsModelConfig(
                model=f"{BASE}/model.onnx",
                lexicon=f"{BASE}/lexicon.txt",
                tokens=f"{BASE}/tokens.txt",
                dict_dir=f"{BASE}/dict",
                noise_scale=noise_scale,
                noise_scale_w=noise_scale_w,
                length_scale=length_scale,
            ),
            provider="cpu",
            num_threads=2,
            debug=False,
        ),
        rule_fsts=f"{BASE}/date.fst,{BASE}/number.fst,{BASE}/phone.fst",
    )
    return sherpa_onnx.OfflineTts(cfg)


def trim_silence(x, sr, threshold=0.006, keep_ms=35):
    """裁掉模型每句自带的首尾长静音，只留一点自然气口。"""
    idx = np.flatnonzero(np.abs(x) > threshold)
    if len(idx) == 0:
        return x
    keep = int(sr * keep_ms / 1000)
    return x[max(0, idx[0] - keep): min(len(x), idx[-1] + keep + 1)]


def fade(x, sr, ms=9):
    n = min(len(x) // 2, int(sr * ms / 1000))
    if n <= 1:
        return x
    y = x.copy()
    ramp = np.linspace(0.0, 1.0, n, dtype=np.float32)
    y[:n] *= ramp
    y[-n:] *= ramp[::-1]
    return y


def pitch_shift(x, sr, factor):
    """逐分句微调音高（提问/鼓励上扬，强调/结论下沉），时长不变。"""
    if abs(factor - 1.0) < 0.001:
        return x
    proc = subprocess.run(
        ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1",
         "-i", "pipe:0", "-af", f"rubberband=pitch={factor:.4f}",
         "-f", "f32le", "-ar", str(sr), "-ac", "1", "pipe:1"],
        input=x.astype(np.float32).tobytes(), stdout=subprocess.PIPE, check=True)
    y = np.frombuffer(proc.stdout, dtype=np.float32).copy()
    return y if len(y) else x

def normalize(x, target_rms=0.16, peak_cap=0.92):
    rms = float(np.sqrt(np.mean(np.square(x)))) if len(x) else 0.0
    if rms <= 0:
        return x
    gain = target_rms / rms
    peak = float(np.max(np.abs(x))) * gain
    if peak > peak_cap:
        gain *= peak_cap / peak
    return np.clip(x * gain, -0.98, 0.98).astype(np.float32)


def synth_before():
    tts = make_tts(0.667, 0.8, 1.0)
    parts = []
    gen = 0.0
    for text in BEFORE_LINES:
        t0 = time.time()
        a = tts.generate(text, sid=0, speed=1.0)
        gen += time.time() - t0
        parts.append(np.array(a.samples, dtype=np.float32))
        parts.append(np.zeros(int(a.sample_rate * 0.35), dtype=np.float32))
    return normalize(np.concatenate(parts)), tts.sample_rate, gen


def synth_after():
    # noise 略高于默认增加音高/时长变化；过高容易含糊，所以只小幅上调。
    # length_scale 1.02 让基础语速稍缓，逐句 speed 再做快慢对比。
    tts = make_tts(0.72, 0.86, 1.02)
    parts = []
    gen = 0.0
    for text, speed, pause, pitch, _kind in AFTER_CLAUSES:
        cfg = sherpa_onnx.GenerationConfig()
        cfg.sid = 0
        cfg.speed = speed
        cfg.silence_scale = 0.12
        t0 = time.time()
        a = tts.generate(text, cfg)
        gen += time.time() - t0
        seg = pitch_shift(trim_silence(np.array(a.samples, dtype=np.float32), a.sample_rate), a.sample_rate, pitch)
        parts.append(fade(seg, a.sample_rate))
        parts.append(np.zeros(int(a.sample_rate * pause), dtype=np.float32))
    return normalize(np.concatenate(parts)), tts.sample_rate, gen


def f0_stats(x, sr):
    """粗略自相关基频统计，只用于检查音高变化是否被压平。"""
    frame = int(sr * 0.04)
    hop = int(sr * 0.02)
    vals = []
    for start in range(0, max(0, len(x) - frame), hop):
        seg = x[start:start + frame].astype(np.float64)
        seg -= seg.mean()
        rms = np.sqrt(np.mean(seg * seg))
        if rms < 0.025:
            continue
        corr = np.correlate(seg, seg, mode="full")[frame - 1:]
        lo, hi = int(sr / 320), int(sr / 75)
        if hi >= len(corr):
            continue
        lag = lo + int(np.argmax(corr[lo:hi]))
        if corr[0] > 0 and corr[lag] / corr[0] > 0.45:
            vals.append(sr / lag)
    if not vals:
        return "F0 无有效帧"
    v = np.array(vals)
    return (f"F0 中位 {np.median(v):.0f}Hz，"
            f"四分位 {np.percentile(v, 25):.0f}-{np.percentile(v, 75):.0f}Hz，"
            f"IQR {np.percentile(v, 75)-np.percentile(v, 25):.0f}Hz，有效帧 {len(v)}")


def write_mp3(x, sr, stem):
    wav = f"/tmp/{stem}.wav"
    mp3 = os.path.join(OUT_DIR, f"{stem}.mp3")
    sf.write(wav, x, sr)
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", wav,
         "-codec:a", "libmp3lame", "-b:a", "96k", mp3],
        check=True,
    )
    return mp3


def main():
    before, sr, gen_before = synth_before()
    after, sr2, gen_after = synth_after()
    assert sr == sr2
    label_before_tts = make_tts(0.667, 0.8, 1.0)
    # 对比版加口头标签和长停顿，避免听者分不清哪段是哪版。
    labels = []
    for text in ("优化前。", "优化后。"):
        a = label_before_tts.generate(text, sid=0, speed=0.95)
        labels.append(normalize(fade(trim_silence(
            np.array(a.samples, dtype=np.float32), sr), sr)))
    compare = np.concatenate([
        labels[0], np.zeros(int(sr * 0.55), dtype=np.float32), before,
        np.zeros(int(sr * 1.0), dtype=np.float32),
        labels[1], np.zeros(int(sr * 0.55), dtype=np.float32), after,
    ])
    compare = normalize(compare)
    p_after = write_mp3(after, sr, "U盘AI私教_内置语音试听_真人感优化版")
    p_compare = write_mp3(compare, sr, "U盘AI私教_内置语音对比_优化前vs优化后")
    for name, x, gen in (("优化前", before, gen_before), ("优化后", after, gen_after)):
        print(f"{name}: 音频 {len(x)/sr:.2f}s，生成 {gen:.2f}s，"
              f"峰值 {np.max(np.abs(x)):.3f}，RMS {np.sqrt(np.mean(x*x)):.3f}，{f0_stats(x, sr)}")
    print(f"对比版: 音频 {len(compare)/sr:.2f}s")
    print(p_after)
    print(p_compare)


if __name__ == "__main__":
    main()
