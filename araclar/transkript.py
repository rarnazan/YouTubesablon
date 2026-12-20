#!/usr/bin/env python3
"""Videodan zaman kodlu transkript çıkarır (faster-whisper, 'small').
Kullanım: python3 transkript.py video.mp4 cikti/tr.txt [dil=en]
Not: faster-whisper'ın av sürümü 'metadata_errors' hatası verirse (bu ortamda verdi),
sesi ffmpeg ile 16 kHz mono wav'a çevirip numpy dizisi olarak veriyoruz (aşağıdaki gibi).
Tam transkript depoya konmaz (telif); yalnızca yerelde üretilir. Zaman kodu ≈ ±1 sn."""
import subprocess, sys, os, numpy as np
video, out = sys.argv[1], sys.argv[2]; lang = sys.argv[3] if len(sys.argv) > 3 else "en"
os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
wav = out + ".wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
from faster_whisper import WhisperModel
m = WhisperModel("small", compute_type="int8")
audio = np.frombuffer(open(wav, "rb").read()[44:], dtype="int16").astype("float32") / 32768
segs, _ = m.transcribe(audio, language=lang)
with open(out, "w") as f:
    for s in segs: f.write(f"[{s.start:6.1f}-{s.end:6.1f}] {s.text.strip()}\n")
os.remove(wav)
