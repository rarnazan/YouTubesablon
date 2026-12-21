#!/usr/bin/env python3
"""ÜCRETSİZ, YEREL SES KLONU (Chatterbox Multilingual, MIT lisans) — Ramazan sesinin referans kaydından klon.
tts_elevenlabs.py ile aynı çıktı: voice.mp3 + words.json.
Kullanım (venv içinde): python tts_klon.py <metin.txt | "metin"> <çıktı_klasörü> [referans.wav] [abartı=0.5] [cfg=0.5] [hedef_hiz=2.1]
Kurulum (bir kez; ortam sıfırlanırsa tekrar):
  uv venv --python 3.11 /home/user/clone/venv && . /home/user/clone/venv/bin/activate
  uv pip install chatterbox-tts "setuptools<81"      # setuptools<81 olmazsa 'PerthImplicitWatermarker None' hatası verir
  Ağırlıklar ilk çalışmada huggingface.co'dan iner (≈3 GB; ağ izni: huggingface.co, cdn-lfs.huggingface.co).
Referans: 10+ sn temiz konuşma. Varsayılan girdi/ramazan_ref.wav (24 kHz mono; ElevenLabs Ramazan örneğinden çıkarıldı).
  Daha iyi sonuç için Ramazan'ın ORİJİNAL (gerçek) kaydından 10–20 sn kullan.
HIZ: yalnız CPU'da ≈6× gerçek zamandan yavaş (9 sn ses ≈ 56 sn). 4 dk'lık metin ≈ 25 dk.
NOT 1: Chatterbox çıktıya duyulmaz bir filigran (Perth) gömer; kapatılmamalı, YouTube «yapay içerik» beyanında dikkate al.
NOT 2: Kelime zamanları YAKLAŞIKTIR (≥140 karakterlik parçalar üretilir, parça içinde harf sayısına göre dağıtılır, ±0.3 sn; cümle başlangıçları için ayrıca hizalama gerekirse faster-whisper ile düzelt).
NOT 3: Kalite ElevenLabs v3'ten düşük olabilir; dinleyip karşılaştır. Lisans: model MIT; ses senin sesin (kendi kaydın)."""
import sys, os, re, json, wave, subprocess, warnings
warnings.filterwarnings("ignore")
import numpy as np, torch
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
src, out = sys.argv[1], sys.argv[2]
ref = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(__file__), "..", "girdi", "ramazan_ref.wav")
exa = float(sys.argv[4]) if len(sys.argv) > 4 else .5; cfg = float(sys.argv[5]) if len(sys.argv) > 5 else .5
hedef = float(sys.argv[6]) if len(sys.argv) > 6 else 2.1  # kelime/sn (konuşma anı); 0 = kapalı. Chatterbox hızı cümleden cümleye ±%40 oynar → her cümle hedefe çekilir (atempo, .8–1.25 ile sınırlı)
import hashlib
text = open(src).read() if os.path.exists(src) else src
os.makedirs(out, exist_ok=True); torch.manual_seed(7)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu"); SR = m.sr
paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
pcm = []; words = []; t = 0.0
def stretch(w, f):  # ffmpeg atempo: perde korunur
    p = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={f}", "-f", "f32le", "-"], input=w.astype("float32").tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, "float32").copy()
def add(a): global t; pcm.append(a); t += len(a) / SR
def chunks_of(p):  # kısa cümleler tek başına üretilince kuyruğa boşluk eklenir → ≥140 karakterlik parçalar (en çok 360)
    sents = [x.strip() for x in re.split(r"(?<=[.!?…])\s+", p.replace("\n", " ")) if x.strip()]; cur = ""; res = []
    for x in sents:
        if cur and len(cur) + len(x) > 360: res.append(cur); cur = x
        else: cur = (cur + " " + x) if cur else x
        if len(cur) >= 140: res.append(cur); cur = ""
    if cur: res.append(cur)
    return res
total = sum(len(chunks_of(p)) for p in paras); k = 0
for p in paras:
    for s in chunks_of(p):
        ck = os.path.join(out, "onbellek_" + hashlib.md5(f"{s}|{ref}|{exa}|{cfg}".encode()).hexdigest()[:12] + ".npy")
        if os.path.exists(ck): w = np.load(ck)
        else: w = m.generate(s, language_id="tr", audio_prompt_path=ref, exaggeration=exa, cfg_weight=cfg).squeeze().numpy(); np.save(ck, w)
        nz = np.where(np.abs(w) > .01)[0]; w = w[max(0, nz[0] - int(.03 * SR)):nz[-1] + int(.08 * SR)] if len(nz) else w
        ws = s.split()
        if hedef:
            pace = len(ws) / (len(w) / SR); f = min(1.25, max(.8, hedef / pace))
            if abs(f - 1) > .03: w = stretch(w, f)
        dur = len(w) / SR; wt = np.array([max(2, len(re.sub(r"\W", "", x))) for x in ws], float); wt /= wt.sum(); x0 = t
        for x, f in zip(ws, wt): words.append([x, round(x0, 2), round(x0 + f * dur * .94, 2)]); x0 += f * dur
        print(f"parça {k + 1}/{total}: {len(ws)} kelime, ham hız {len(ws) / (len(w) / SR):.2f} k/sn", flush=True)
        add(w.astype("float32")); add(np.zeros(int(.35 * SR), "float32")); k += 1
    add(np.zeros(int(.25 * SR), "float32"))
raw = os.path.join(out, "ham.wav"); a = np.clip(np.concatenate(pcm), -1, 1)
with wave.open(raw, "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((a * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5:LRA=7", "-ar", "44100", "-ac", "1", "-b:a", "128k", os.path.join(out, "voice.mp3")], check=True)
os.remove(raw); json.dump(words, open(os.path.join(out, "words.json"), "w"), ensure_ascii=False)
print(f"{len(words)} kelime, {t:.1f} sn")
