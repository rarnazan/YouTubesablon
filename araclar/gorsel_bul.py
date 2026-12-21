#!/usr/bin/env python3
"""Wikimedia Commons'ta lisanslı görsel/video arar, lisans+yazar bilgisini kaydeder, önizleme indirir.
Kullanım: python3 gorsel_bul.py "<sorgu>" <çıktı_klasör> [adet=8] [bitmap|video=bitmap]
Çıktı: <klasör>/<n>.jpg (önizleme, 640 px) + <klasör>/adaylar.json (başlık, url, lisans, yazar, sayfa).
Yalnız CC0/Public domain/CC BY/CC BY-SA kabul edilir (NC/ND ve belirsiz lisanslar atlanır).
Ağ: commons.wikimedia.org + upload.wikimedia.org izinli olmalı. Telifli kapak/şema/logo ÇEKME."""
import sys, json, os, re, subprocess, urllib.parse, urllib.request
UA = "YouTubeSablonResearch/1.0 (educational video production)"
q, out = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 8; kind = sys.argv[4] if len(sys.argv) > 4 else "bitmap"
os.makedirs(out, exist_ok=True)
import time
def get(u, tries=5):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == tries - 1: raise
            time.sleep(6 * (k + 1))
if q.lower().startswith("cat:"):  # kategori gezinmesi (arama motoru meşgulken daha güvenilir)
    p = dict(action="query", generator="categorymembers", gcmtitle="Category:" + q[4:], gcmtype="file", gcmlimit=n * 4, prop="imageinfo",
             iiprop="url|extmetadata|size|mime", iiurlwidth=640, format="json")
else:
    p = dict(action="query", generator="search", gsrsearch=f"filetype:{kind} {q}", gsrnamespace=6, gsrlimit=n * 3, prop="imageinfo",
             iiprop="url|extmetadata|size|mime", iiurlwidth=640, format="json")
for k in range(6):
    d = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)))
    if "error" not in d: break
    print("  API hatası:", d["error"].get("code"), "— bekleyip yeniden deniyorum"); time.sleep(10 * (k + 1))
else: sys.exit("API yanıt vermedi")
ok = re.compile(r"^(CC0|Public domain|PD|CC BY(-SA)? \d|CC BY(-SA)?$|Attribution)", re.I)
res = []; tot = 0
for pg in sorted(d.get("query", {}).get("pages", {}).values(), key=lambda x: x.get("index", 0)):
    tot += 1; i = pg["imageinfo"][0]; m = i["extmetadata"]; lic = m.get("LicenseShortName", {}).get("value", "?")
    if not ok.search(lic) or "NC" in lic or "ND" in lic: continue
    if kind == "bitmap" and i["width"] < 1000: continue
    art = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "?")).strip()[:80]
    res.append(dict(baslik=pg["title"], url=i["url"], thumb=i.get("thumburl"), w=i["width"], h=i["height"], lisans=lic, yazar=art,
                    sayfa=i["descriptionurl"], mime=i["mime"]))
    if len(res) >= n: break
print(f"  ({tot} sonuç, {len(res)} uygun lisans/boyut)")
from PIL import Image
import io
for k, r in enumerate(res):
    time.sleep(1.5)
    try:
        if kind == "bitmap":  # thumb.wikimedia.org izinli değil → orijinali upload.wikimedia.org'dan al, yerelde küçült
            im = Image.open(io.BytesIO(get(r["url"]))).convert("RGB"); im.thumbnail((640, 640)); im.save(f"{out}/{k}.jpg", quality=85)
    except Exception as e: print("önizleme alınamadı", k, str(e)[:80])
    print(k, r["baslik"], r["w"], "x", r["h"], r["lisans"], "|", r["yazar"])
json.dump(res, open(f"{out}/adaylar.json", "w"), ensure_ascii=False, indent=1)
