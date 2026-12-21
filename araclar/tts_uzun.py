#!/usr/bin/env python3
"""Uzun metin için TTS: bölümlere ayırır, her bölümü aynı ayar+seed ile üretir, sonra ses seviyesini (LUFS) ve konuşma hızını
bölümler arasında eşitleyip tek dosyada birleştirir → «her dakika aynı» ses.
Kullanım: python3 tts_uzun.py <metin.txt> <çıktı_klasörü> [voice_id] [hedef_hiz_kelime_sn]
  hedef hız verilmezse bölümlerin ortanca hızı kullanılır. Hız farkı ±%12'yi aşarsa atempo sınırlanır (yapaylık olmasın).
Çıktı: voice.mp3 (birleşik), words.json ([kelime, başlangıç, bitiş]), rapor.json (bölüm başına hız/seviye/tempo).
Ayarlar ortam değişkenleriyle: TTS_MODEL (varsayılan eleven_v3), TTS_STAB (.5), TTS_SEED (7), TTS_LUFS (-16), TTS_MAXCH (800), TTS_GAP (.35)."""
import sys, os, json, base64, subprocess, re, statistics, urllib.request
txt, out = sys.argv[1], sys.argv[2]; voice = sys.argv[3] if len(sys.argv) > 3 else "CPS2Dw63aVtqRvprgFMi"
target = float(sys.argv[4]) if len(sys.argv) > 4 else None
E = os.environ.get; MAXCH = int(E("TTS_MAXCH", 800)); GAP = float(E("TTS_GAP", .35)); LUFS = float(E("TTS_LUFS", -16)); SEED = int(E("TTS_SEED", 7))
MODEL = E("TTS_MODEL", "eleven_v3"); os.makedirs(out, exist_ok=True)
paras = [p.strip() for p in open(txt).read().split("\n\n") if p.strip()]
chunks, cur = [], ""
for p in paras:
    if cur and len(cur) + len(p) > MAXCH: chunks.append(cur); cur = p
    else: cur = (cur + "\n\n" + p) if cur else p
if cur: chunks.append(cur)

def tts(text):
    vs = {"stability": float(E("TTS_STAB", .5))} if MODEL == "eleven_v3" else {"stability": float(E("TTS_STAB", .5)), "similarity_boost": .75, "style": 0, "use_speaker_boost": True}
    body = json.dumps({"text": text, "model_id": MODEL, "language_code": "tr", "voice_settings": vs, "seed": SEED}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128", data=body, headers={"Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req, timeout=180)); a = d["alignment"]; words = []; cur = ""; s = pe = None
    for c, x, y in zip(a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]):
        if c in " \n":
            if cur: words.append([cur, round(s, 3), round(pe, 3)]); cur = ""
        else:
            if not cur: s = x
            cur += c; pe = y
    if cur: words.append([cur, round(s, 3), round(pe, 3)])
    return base64.b64decode(d["audio_base64"]), words

def lufs(path):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", path, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r); return float(m[-1]) if m else None

info = []
for i, c in enumerate(chunks):
    f = f"{out}/c{i}.mp3"
    if not os.path.exists(f) or not os.path.exists(f"{out}/c{i}.json"):
        a, w = tts(c); open(f, "wb").write(a); json.dump(w, open(f"{out}/c{i}.json", "w"), ensure_ascii=False)
    w = json.load(open(f"{out}/c{i}.json")); sp = w[-1][2] - w[0][1]
    info.append(dict(i=i, chars=len(c), kelime=len(w), baslangic=w[0][1], bitis=w[-1][2], hiz=round(len(w) / sp, 3), lufs=lufs(f)))
    print(info[-1], flush=True)
med = statistics.median(x["hiz"] for x in info); tgt = target or med
parts = []; allw = []; t0 = 0.0
for x in info:
    i = x["i"]; w = json.load(open(f"{out}/c{i}.json")); st = max(0, x["baslangic"] - .08); en = x["bitis"] + .25
    tempo = min(1.12, max(.88, tgt / x["hiz"])) if abs(tgt / x["hiz"] - 1) > .02 else 1.0
    x["tempo"] = round(tempo, 3)
    o = f"{out}/n{i}.wav"
    af = f"atrim={st}:{en},asetpts=PTS-STARTPTS" + (f",atempo={tempo}" if tempo != 1.0 else "") + f",loudnorm=I={LUFS}:TP=-1.5:LRA=7"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{out}/c{i}.mp3", "-af", af, "-ar", "44100", "-ac", "1", o], check=True)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", o]))
    for k, a, b in w: allw.append([k, round((a - st) / tempo + t0, 2), round((b - st) / tempo + t0, 2)])
    parts.append(o); x["sure"] = round(d, 2); t0 += d + GAP
lst = f"{out}/liste.txt"; sil = f"{out}/sil.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(GAP), sil], check=True)
open(lst, "w").write("".join(f"file '{os.path.abspath(p)}'\nfile '{os.path.abspath(sil)}'\n" for p in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "libmp3lame", "-b:a", "128k", f"{out}/voice.mp3"], check=True)
json.dump(allw, open(f"{out}/words.json", "w"), ensure_ascii=False)
for x in info: x["lufs_sonra"] = lufs(f"{out}/n{x['i']}.wav")
json.dump(dict(hedef_hiz=round(tgt, 3), bolumler=info), open(f"{out}/rapor.json", "w"), ensure_ascii=False, indent=1)
tot = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{out}/voice.mp3"]))
print("toplam", round(tot, 1), "sn;", len(allw), "kelime; hedef hız", round(tgt, 3)); [print(x) for x in info]
