#!/usr/bin/env python3
"""ÜCRETSİZ, YEREL TTS (Piper) — ElevenLabs'e alternatif; tts_elevenlabs.py ile aynı çıktı: voice.mp3 + words.json.
Kullanım: python3 tts_yerel.py <metin.txt | "metin"> <çıktı_klasörü> [hiz=1.0] [model.onnx]
  hiz: 1.0 normal; 1.1 daha hızlı (length_scale = 1/hiz).
Kurulum (bir kez): pip install piper-tts ; ses modeli (Türkçe, 63 MB):
  https://huggingface.co/rhasspy/piper-voices/resolve/main/tr/tr_TR/dfki/medium/tr_TR-dfki-medium.onnx  (+ .onnx.json)
  → varsayılan konum: $PIPER_MODEL veya girdi/piper/tr_TR-dfki-medium.onnx
!!! LİSANS: tr_TR-dfki sesinin veri seti CC BY-NC-SA 4.0 (ticari kullanım YOK). Gelirli YouTube kanalında kullanma;
    taslak/özel önizleme için uygun. Ticari serbest bir Türkçe Piper sesi bulunursa yalnız model yolunu değiştir.
Kelime zamanları YAKLAŞIKTIR: cümleler ayrı üretilir (cümle sınırları kesin), cümle içinde kelimeler harf sayısına göre dağıtılır (±0.15 sn).
Her cümle sonrası 0.28 sn, paragraf sonrası 0.55 sn duraklama; ses -16 LUFS'a eşitlenir."""
import sys, os, re, json, wave, subprocess, warnings
warnings.filterwarnings("ignore")
import numpy as np
from piper import PiperVoice, SynthesisConfig
src, out = sys.argv[1], sys.argv[2]; hiz = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
model = sys.argv[4] if len(sys.argv) > 4 else os.environ.get("PIPER_MODEL", os.path.join(os.path.dirname(__file__), "..", "girdi", "piper", "tr_TR-dfki-medium.onnx"))
text = open(src).read() if os.path.exists(src) else src
os.makedirs(out, exist_ok=True)
v = PiperVoice.load(model); SR = v.config.sample_rate
cfg = SynthesisConfig(length_scale=1.0 / hiz, noise_scale=.6, noise_w_scale=.5)
paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
pcm = []; words = []; t = 0.0
def add(a): global t; pcm.append(a); t += len(a) / SR
for pi, p in enumerate(paras):
    sents = [s.strip() for s in re.split(r"(?<=[.!?…])\s+", p.replace("\n", " ")) if s.strip()]
    for s in sents:
        ch = [c.audio_int16_array for c in v.synthesize(s, cfg)]
        a = np.concatenate(ch) if ch else np.zeros(0, "int16"); dur = len(a) / SR
        ws = s.split(); wt = np.array([max(2, len(re.sub(r"\W", "", w))) for w in ws], float); wt /= wt.sum(); x = t
        for w, f in zip(ws, wt): words.append([w, round(x, 2), round(x + f * dur * .94, 2)]); x += f * dur
        add(a); add(np.zeros(int(.28 * SR), "int16"))
    add(np.zeros(int(.27 * SR), "int16"))  # paragraf için toplam .55
raw = os.path.join(out, "ham.wav")
with wave.open(raw, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.concatenate(pcm).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5:LRA=7", "-ar", "44100", "-ac", "1", "-b:a", "128k", os.path.join(out, "voice.mp3")], check=True)
os.remove(raw); json.dump(words, open(os.path.join(out, "words.json"), "w"), ensure_ascii=False)
print(f"{len(words)} kelime, {t:.1f} sn; model={os.path.basename(model)}")
