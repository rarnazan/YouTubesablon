#!/usr/bin/env python3
"""ElevenLabs TTS + kelime zamanları. Anahtar gerekmez: api.elevenlabs.io proxy ile bağlı.
Kullanım: python3 tts_elevenlabs.py "Metin..." cikti_klasoru [hiz=1.12] [voice_id]
Varsayılan ses: Ramazan (klon, CPS2Dw63aVtqRvprgFMi; kullanıcı kararı, sorulmaz). Model: eleven_multilingual_v2, language_code=tr.
Çıktı: voice.mp3, words.json ([kelime, başlangıç, bitiş] sn). Hız 1.12 ≈ 10 sn'lik klip için uygun."""
import sys, os, json, base64, urllib.request
text, out = sys.argv[1], sys.argv[2]; speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
voice = sys.argv[4] if len(sys.argv) > 4 else "CPS2Dw63aVtqRvprgFMi"  # Ramazan (klon), kullanıcı kararı
os.makedirs(out, exist_ok=True)
body = json.dumps({"text": text, "model_id": "eleven_multilingual_v2", "language_code": "tr",
                   "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "speed": speed}}).encode()
req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_64",
                             data=body, headers={"Content-Type": "application/json"})
d = json.load(urllib.request.urlopen(req))
open(os.path.join(out, "voice.mp3"), "wb").write(base64.b64decode(d["audio_base64"]))
a = d["alignment"]; words = []; cur = ""; s = pe = None
for c, x, y in zip(a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]):
    if c in " \n":
        if cur: words.append([cur, round(s, 2), round(pe, 2)]); cur = ""
    else:
        if not cur: s = x
        cur += c; pe = y
if cur: words.append([cur, round(s, 2), round(pe, 2)])
json.dump(words, open(os.path.join(out, "words.json"), "w"), ensure_ascii=False)
print(json.dumps(words, ensure_ascii=False))
