# YouTubesablon — YouTube video üretim sistemi

Türkçe çalış. Bu depo, bir YouTube kanalı için **referans video çözümleme → özgün metin → görsel plan → Canvas 2D animasyon → render** hattıdır. Kanalın nişini, dilini, formatını veya görsel tekniğini önceden varsayma; kullanıcının konusu ve formatı önceliklidir.

## Her oturumun başında
1. `hafiza/README.md` → sonra `hafiza/kararlar.md` ve `hafiza/kanal_kurallari.md` oku. Kullanıcı bunları tekrar anlatmak zorunda kalmasın.
2. Yeni bir karar/tercih duyarsan **hemen** `hafiza/kararlar.md`'ye yaz. İş bitince `hafiza/uretim_gunlugu.md` ve gerekiyorsa `hafiza/arac_notlari.md`'yi güncelle.

## Hangi istek → hangi talimat
| İstek | Talimat dosyası | Çıktı yeri |
|---|---|---|
| Video/kanal bağlantısı, "analiz et", "kural çıkar" | `talimatlar/kanal-cozumle-canvas.md` (bölüm 1–4) | `analiz/NN_ad.md`, sonra `hafiza/kanal_kurallari.md` sayaçları |
| Konu verildi, "metin yaz", "Shorts" | `talimatlar/youtubemetin.md` | `uretim/<klip>/metin.md` (başlık + seslendirme; kaynak notu ayrı) |
| Metin onaylandı, "görsel plan" | `talimatlar/Gorsellik.md` | `uretim/<klip>/gorsel_plan.md` + `plan.json` (alıntı + Türkçe prompt) |
| Render sonrası ses efekti, «sfx» | `talimatlar/Sfx.md` | `uretim/<klip>/sfx.json` + efektli MP4 |
| "Klip yap / render / önizleme" | `talimatlar/kanal-cozumle-canvas.md` (bölüm 5–7) | `uretim/<klip>/` (index.html, clip.js, voice.mp3, mp4) |

Akış sırası: **metin tamamlanmadan görsel plan, görsel plan olmadan Canvas yok.** Hazır metin verildiyse sözlerini ve sırasını koru, yalnız görsel planı çıkar.

## Üretim kuralları (özet)
- Format: **her zaman 16:9** (kullanıcı kararı; Canvas 1280x720). Görsel promptlarda «yatay 16:9» yaz. 9:16 yalnız özellikle istenirse. Süre belirtilmediyse konuya uygun süre öner; bölümlü (uzun video) yapı.
- Sahneler cümleye değil **kelimeye** bağlanır; zamanları TTS kelime hizalamasından al (`araclar/tts_elevenlabs.py`). Ses yoksa süreleri «taslak» işaretle.
- `renderAt(t)` saf ve deterministik olmalı (tohumlu rastgele); ileri/geri sarmada birikim olmasın. Önizleme, sarma ve render aynı fonksiyonu kullanır.
- Görsel sonucu söz gelmeden açma. Görüntü ipucunu/eylemi göstersin, söz nedenini anlatsın.
- Doğruluk: sonucu belirleyen sayısal iddiaları doğrula ya da «kaynak notu»nda belirsizliği yaz. Yapılmamış deneyi yapılmış gibi anlatma.
- Başka kanalın imza grafiği, logosu, müziği, özgün cümleleri **aktarılmaz**; yalnız yapı/işlev kuralları.
- Tam transkript, video karesi ve kaynak videolar depoya **konmaz** (`.gitignore`, `girdi/`). Analizde kısa tetik ifadesi + kendi açıklaman yeter.

## Teslim biçimi (kullanıcı tercihi)
- Sonuç **artifact** olarak verilir (oynatılabilir/gezilebilir sayfa); çok videolu analizde sekmeli panel (`panel/`), son sekme «Ortak kurallar».
- Video üretildiyse **MP4 de gönderilir** (`SendUserFile`).
- **Her render'da canlı render paneli**: kullanıcı başka sayfada olsa bile ilerlemeyi gerçek zamanlı görsün. Protokol: `hafiza/render_paneli.md` (panel slug'ı orada). Render başlarken panel bağlantısını ver.
- Yanıt: kısa, düz Türkçe; ölçmediğini ölçülmüş gibi sunma (senkron, fps, ses). Doğruladığın şeyi ve doğrulayamadığını ayır.

## Araçlar (`araclar/`)
`transkript.py` (whisper small) · `kesme_analizi.sh` · `kareler_sprite.sh` · `tts_elevenlabs.py` (anahtarsız, proxy) · `render_clip.js` (Playwright, ilerleme dosyası yazar) · `birlestir.sh` (ffmpeg). Çalışan komutlar ve tuzaklar: `hafiza/arac_notlari.md`.

## Depo yapısı
```
CLAUDE.md          bu dosya
README.md          insanlar için kısa tanıtım
talimatlar/        kullanıcının verdiği 3 talimat dosyası (değiştirme; sürüm notu ekle)
hafiza/            kalıcı bellek (kararlar, kurallar, araç notları, panel protokolü, günlük)
analiz/            referans video kayıtları (01..NN)
panel/             sekmeli analiz paneli (transkript/kare yerelde üretilir)
renderpanel/       canlı render paneli kaynağı
uretim/            klipler: <konu>-<sürüm>-<oran>/
araclar/           betikler
girdi/             kaynak videolar (git dışı)
```

## Git
Küçük, anlamlı commit'ler; `claude/` dalları. Kullanıcı istemedikçe PR açma. Büyük ikili dosya (video) eklemeden önce boyutu söyle; 2 MB üstü MP4'leri varsayılan olarak ekleme.
