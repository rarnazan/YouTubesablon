# Kararlar ve varsayılanlar

## Kullanıcının verdiği kararlar
- Dil: **Türkçe** (yanıtlar, metin, UI, promptlar).
- Çalışma talimatı: `talimatlar/kanal-cozumle-canvas.md` (kanal çözümleme + Canvas 2D üretim); metin için `talimatlar/youtubemetin.md`; görsel plan için `talimatlar/Gorsellik.md`. Dosyalar projede olduğunda kullanılır.
- Sonuçlar **artifact paneli** olarak verilir (tarayıcıda oynar/gezilir). Video üretildiyse **MP4 de gönderilir**.
- **Her render'da canlı render paneli kurulur** (başka sekmede açık olsa bile ilerleme gerçek zamanlı görünsün): bkz. `render_paneli.md`.
- Birden çok video analizi tek panelde sekmeli verilir; son sekme «Ortak kurallar».
- Ek video geldikçe kurallar güncellenir (hangi kural kaç videoda).
- Videolar için deneme klipleri 10 sn.

## Varsayılanlar (kullanıcı belirtmezse)
- Shorts: **9:16**, yatay video: 16:9. Süre belirtilmezse metin 50–90 sn Shorts (youtubemetin.md).
- Seslendirme: ElevenLabs Türkçe (Burcu), hız 1,12 → ~2,9 kelime/sn. Yapay ses olduğu belirtilir.
- Animasyon: Canvas 2D, `renderAt(t)` saf fonksiyon, 30 fps, sahne zamanları kelime hizalamasından.
- Altyazı: alt üçte bir, kısa parçalar, aktif kelime vurgulu.

## Açık sorular
- Kanal nişi ve adı belirlenmedi (YouTube kanalı planı aşamasında).
- Görsel varlıklar şimdilik kodla çizilen basit vektörler; görsel üretim aracı bağlanırsa `Gorsellik.md` promptlarıyla üretilecek.
