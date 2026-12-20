# YouTubesablon

Referans YouTube videolarını çözümleyip (söz ↔ görüntü eşleşmesi), kurallarını yeni bir konuya uygulayan; Türkçe metin, görsel plan ve Canvas 2D animasyon üreten, sesli MP4'e render eden bir sistem.

**Nasıl çalışır:** `CLAUDE.md` akışı tanımlar, `hafiza/` oturumlar arası belleği tutar, `talimatlar/` üç ana talimat dosyasını içerir.

```
referans video → analiz/ → hafiza/kanal_kurallari.md
konu → talimatlar/youtubemetin.md → metin
metin → talimatlar/Gorsellik.md → sahne planı + promptlar
plan → Canvas 2D (uretim/) → render_clip.js → MP4  (+ canlı render paneli)
```

## Hızlı başlangıç
```bash
# 1. seslendirme + kelime zamanları
python3 araclar/tts_elevenlabs.py "Metin." uretim/yeni-klip 1.12
# 2. kareleri dök (clip sayfasında renderAt(c,t) tanımlı olmalı)
node araclar/render_clip.js uretim/yeni-klip/index.html uretim/yeni-klip/work/frames 30 10 cv
# 3. MP4
bash araclar/birlestir.sh uretim/yeni-klip/work/frames uretim/yeni-klip/voice.mp3 uretim/yeni-klip/klip.mp4
```
Bağımlılıklar: ffmpeg, Node + Playwright (Chromium), Python 3 (`faster-whisper` yalnızca transkript için).

## Mevcut üretimler
- `uretim/tuz-klibi-v1-16x9` — ilk deneme (molekül kafesi anlatımı)
- `uretim/tuz-klibi-v2-9x16` — talimat dosyalarıyla yeniden yapılan sürüm

Referans videoların tam transkripti ve kareleri bu depoda tutulmaz.
