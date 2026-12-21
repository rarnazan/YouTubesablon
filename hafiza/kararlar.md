# Kararlar ve varsayılanlar

## Kullanıcının verdiği kararlar
- Dil: **Türkçe** (yanıtlar, metin, UI, promptlar).
- Çalışma talimatı: `talimatlar/kanal-cozumle-canvas.md` (kanal çözümleme + Canvas 2D üretim); metin için `talimatlar/youtubemetin.md`; görsel plan için `talimatlar/Gorsellik.md`. Dosyalar projede olduğunda kullanılır.
- Sonuçlar **artifact paneli** olarak verilir (tarayıcıda oynar/gezilir). Video üretildiyse **MP4 de gönderilir**.
- **Her render'da canlı render paneli kurulur** (başka sekmede açık olsa bile ilerleme gerçek zamanlı görünsün): bkz. `render_paneli.md`.
- Birden çok video analizi tek panelde sekmeli verilir; son sekme «Ortak kurallar».
- Ek video geldikçe kurallar güncellenir (hangi kural kaç videoda).
- Videolar için deneme klipleri 10 sn.
- **Format: tüm videolar 16:9 (yatay)** (kullanıcı kararı, 2026-12-20). Görsel promptlar, Canvas boyutu (1280x720) ve altyazı yerleşimi buna göre. 9:16 yalnızca kullanıcı özellikle isterse.

## Varsayılanlar (kullanıcı belirtmezse)
- Format **16:9**. Süre belirtilmezse youtubemetin.md'nin «uzun video» kipini kullan: her bölüm ana sorunun başka bir yönünü çözsün; süre belirtilmediyse önce konuya uygun bir süre öner (50–90 sn'lik Shorts varsayımı artık geçerli değil).
- Seslendirme: ElevenLabs Türkçe (Burcu), hız 1,12 → ~2,9 kelime/sn. Yapay ses olduğu belirtilir.
- Animasyon: Canvas 2D, `renderAt(t)` saf fonksiyon, 30 fps, sahne zamanları kelime hizalamasından.
- Altyazı: alt üçte bir, kısa parçalar, aktif kelime vurgulu (16:9'da tek satıra daha çok kelime sığar, yine de ≤6–7 kelime).

## Açık sorular
- Kanal nişi ve adı belirlenmedi (YouTube kanalı planı aşamasında).
- Görsel varlıklar şimdilik kodla çizilen basit vektörler; görsel üretim aracı bağlanırsa `Gorsellik.md` promptlarıyla üretilecek.

## Ses (kullanıcı kararı, 2026-12-20)
- Seslendirme sesi: ElevenLabs hesabındaki **«Ramazan»** (klonlanmış, Türkçe) — `CPS2Dw63aVtqRvprgFMi` (hesapta aynı adlı ikinci bir ses `3WeaU5BpDomRQyPiSMP1` var; kullanıcı ilkini seçti). Burcu artık varsayılan değil. **Kullanıcı: «Bir daha sesi sorma, bununla yap»** → her videoda bu ses kullanılır, ses sorulmaz.
- Uzun video hızı: 1,08 (≈2,5 kelime/sn). 511 kelime = 3:26.

## Thumbnail (kullanıcı seçimi, 2026-12-20) — tuvalet bekleme videosu
- Konsept **D · İki saat**: sol yarı «2 DAKİKA» (içerideki sakin kişi, mavi kazak), sağ yarı «30 DAKİKA» (bekleyen, endişeli, kırmızı-turuncu vurgu `#ff5a3c`). Kullanıcı isteği: 30 dakikalık tarafa **düşünce baloncuğu**: içerideki kişi tuvaletin üstünde oturup telefon oynuyor; baloncuk arka planı siyah, eşya yok (kullanıcı kararı), yalnız telefon ışığı parlıyor.
- Kaynak: `uretim/tuvalet-bekleme-16x9/thumbnail/` (studio.html, thumbnail_D_1280x720.png). Vurgu rengi, büyük punto, tek vaat: zaman algısı.

## YouTube başlığı (kullanıcı seçimi, 2026-12-20) — tuvalet bekleme videosu
- **«Tuvalet Sırası: Beynin Zamanı Uzatan 3 Hilesi»** (45 karakter). Aday olarak elenenler: «İçerideki Kişi Neden Hiç Çıkmayacakmış Gibi Gelir?» (önerilen), «Tuvalet Kapısının Önünde Zaman Neden Yavaşlar?», «Beklerken 2 Dakika Neden 30 Dakika Gibi Gelir?».
- Başlık "3 hile" diyor; videoda tam 3 hile (kapı bilgi vermez, saate bakmak, acele) var — tutarlı. Thumbnail (2/30 dakika) başlıkla aynı sayıları tekrar etmiyor.
- Thumbnail güncellemesi: **iki kişi de tuvaletin (WC kapısının) önünde bekliyor** — solda sakin (mavi kazak, «2 DAKİKA»), sağda gergin (sarı kazak, «30 DAKİKA», düşünce baloncuğunda siyah zeminde tuvalette telefon oynayan kişi).
- Thumbnail **ölçek kuralı** (kullanıcı: «dünya kurallarına göre, kapı boyu insana göre»): kapı yüksekliği ≈ insan boyunun 1,15–1,2 katı; iki kişi aynı ölçekte (s=1,05), kapı s=1,15. Sonraki görsellerde de nesne boyları gerçek orana yakın tutulacak (kapı, insan, tuvalet).

## SFX (kullanıcı geri bildirimi, 2026-12-20)
- İlk render'da ses efekti yoktu; kullanıcı «eksik: sfx» dedi. Bundan sonra her klipte SFX bulunur: sahne geçişi, sayı/çıkartma, saat tik-taki, gerilim vb. (`sfx.json` + `araclar/sfx_uret.py`). Müzik hâlâ yok (istenmedi).

## Biçim denemesi: anlatıcı + hareketli arka plan + araya dış görsel (2026-12-21)
- Kullanıcı fikri: ekranda konuşan anlatıcı karakter, hareketli arka plan, arada dış görsel girer ve üstüne fikir animasyonu (çember, alt çizgi, etiket) biner. 10 sn deneme: `uretim/anlatici-deneme-16x9/` (karakter = mavi kazaklı, ağzı kelime zamanına bağlı). Dış görsel şimdilik yer tutucu çizim; ağ Wikimedia/Unsplash'e kapalı, kullanıcı görsel yükleyebilir. Kullanıcı onayı bekleniyor.

## Ses ayarı (kullanıcı kararı, 2026-12-21)
- Eski ayar (eleven_multilingual_v2, 64 kbps, hız 1.08, stabilite .5) «robot gibi» bulundu. Üç ayar denendi; kullanıcı **B'yi seçti**: `eleven_v3`, kararlılık 0.5 (doğal), 128 kbps, ses CPS2 (Ramazan). Varsayılan oldu (`araclar/tts_elevenlabs.py`).
- v3'te hız (speed) ayarı yok → süre kelime sayısından tahmin edilemez; sahneler yine kelime hizalamasına bağlanır. Aynı metin v2'ye göre ≈%20 daha uzun sürdü (10,6 sn vs 8,6 sn).
- v3 ile uzun metin (3 dk) henüz denenmedi: karakter sınırı ve ton dalgalanması olabilir; uzun metni bölümlere bölerek üret ve birleştir.
- Mevcut MP4'ler (tuvalet 3:27) eski ayarla seslendirilmiş durumda.

## Tuvalet videosu yeni ses (2026-12-21)
- Kullanıcı v3 sesini «iyi» buldu. Video yeni sesle yeniden hizalandı/render edildi: 4:05 (önceden 3:27). Süre kısaltma kararı bekliyor (metin ≈100 kelime kısaltılabilir). Bölüm zamanları: 0:00, 0:28, 1:36, 2:20, 3:14, 3:34 (`yayin.md`).
- Yeni ses ve words.json `ses/` altında; render panelinde kayıt `renders/tuvalet-v3-ses-16x9`.

## Ses motoru (kullanıcı kararı, 2026-12-21)
- Yerel/ücretsiz alternatifler denendi (Piper: ticari değil; Chatterbox klon: yavaş, hız oynak). Kullanıcı **ElevenLabs ile devam** dedi. Varsayılan: `araclar/tts_elevenlabs.py` (eleven_v3, CPS2 Ramazan, 128 kbps); uzun metinde `tts_uzun.py`. `tts_yerel.py` ve `tts_klon.py` yedek olarak durur, kullanılmaz.
- Ses hızı tercihi (2026-12-21): kullanıcı ElevenLabs v3 sesini fazla hızlı bulursa «sondaki bölümün hızı» (≈2,1 kelime/sn) hedeflenir; tts_uzun çıktısı atempo ile yavaşlatılıp words.json aynı oranda ölçeklenir.
