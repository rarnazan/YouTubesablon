#!/usr/bin/env python3
"""ÜCRETSİZ, YEREL SES KLONU (Chatterbox Multilingual, MIT lisans) — Ramazan sesinin referans kaydından klon.
tts_elevenlabs.py ile aynı çıktı: voice.mp3 + words.json.
Kullanım (venv içinde): python tts_klon.py <metin.txt | "metin"> <çıktı_klasörü> [referans.wav] [abartı=0.5] [cfg=0.5]
Kurulum (bir kez; ortam sıfırlanırsa tekrar):
  uv venv --python 3.11 /home/user/clone/venv && . /home/user/clone/venv/bin/activate
  uv pip install chatterbox-tts "setuptools<81"      # setuptools<81 olmazsa 'PerthImplicitWatermarker None' hatası verir
  Ağırlıklar ilk çalışmada huggingface.co'dan iner (≈3 GB; ağ izni: huggingface.co, cdn-lfs.huggingface.co).
Referans: 10+ sn temiz konuşma. Varsayılan girdi/ramazan_ref.wav (24 kHz mono; ElevenLabs Ramazan örneğinden çıkarıldı).
  Daha iyi sonuç için Ramazan'ın ORİJİNAL (gerçek) kaydından 10–20 sn kullan.
HIZ: yalnız CPU'da ≈6× gerçek zamandan yavaş (9 sn ses ≈ 56 sn). 4 dk'lık metin ≈ 25 dk.
NOT 1: Chatterbox çıktıya duyulmaz bir filigran (Perth) gömer; kapatılmamalı, YouTube «yapay içerik» beyanında dikkate al.
NOT 2: Kelime zamanları YAKLAŞIKTIR (cümleler ayrı üretilir; cümle içi harf sayısına göre dağıtılır, ±0.15 sn).
NOT 3: Kalite ElevenLabs v3'ten düşük olabilir; dinleyip karşılaştır. Lisans: model MIT; ses senin sesin (kendi kaydın)."""
import sys, os, re, json, wave, subprocess, warnings
warnings.filterwarnings("ignore")
import numpy as np, torch
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
src, out = sys.argv[1], sys.argv[2]
ref = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(__file__), "..", "girdi", "ramazan_ref.wav")
exa = float(sys.argv[4]) if len(sys.argv) > 4 else .5; cfg = float(sys.argv[5]) if len(sys.argv) > 5 else .5
text = open(src).read() if os.path.exists(src) else src
os.makedirs(out, exist_ok=True); torch.manual_seed(7)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu"); SR = m.sr
paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
pcm = []; words = []; t = 0.0
def add(a): global t; pcm.append(a); t += len(a) / SR
total = sum(len(re.split(r"(?<=[.!?…])\s+", p)) for p in paras); k = 0
for p in paras:
    for s in [s.strip() for s in re.split(r"(?<=[.!?…])\s+", p.replace("\n", " ")) if s.strip()]:
        w = m.generate(s, language_id="tr", audio_prompt_path=ref, exaggeration=exa, cfg_weight=cfg).squeeze().numpy()
        # cümle başı/sonu sessizliklerini kırp
        nz = np.where(np.abs(w) > .01)[0]; w = w[max(0, nz[0] - int(.03 * SR)):nz[-1] + int(.08 * SR)] if len(nz) else w
        dur = len(w) / SR; ws = s.split(); wt = np.array([max(2, len(re.sub(r"\W", "", x))) for x in ws], float); wt /= wt.sum(); x0 = t
        for x, f in zip(ws, wt): words.append([x, round(x0, 2), round(x0 + f * dur * .94, 2)]); x0 += f * dur
        add(w.astype("float32")); add(np.zeros(int(.28 * SR), "float32")); k += 1; print(f"{k}/{total}", flush=True)
    add(np.zeros(int(.27 * SR), "float32"))
raw = os.path.join(out, "ham.wav"); a = np.clip(np.concatenate(pcm), -1, 1)
with wave.open(raw, "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((a * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5:LRA=7", "-ar", "44100", "-ac", "1", "-b:a", "128k", os.path.join(out, "voice.mp3")], check=True)
os.remove(raw); json.dump(words, open(os.path.join(out, "words.json"), "w"), ensure_ascii=False)
print(f"{len(words)} kelime, {t:.1f} sn")
