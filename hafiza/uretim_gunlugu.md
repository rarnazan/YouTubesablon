# Üretim günlüğü

| Tarih | Klip | Format | Metin/konu | Uygulanan kurallar | Not |
|---|---|---|---|---|---|
| 2026-12-20 | `uretim/tuz-klibi-v1-16x9` | 16:9, 10 sn | «Yola atılan tuz buzu neden eritir?» molekül kafesi anlatımı | R1 R2 R3 R5 | Talimat dosyaları (youtubemetin/Gorsellik) olmadan, deneme. Sahne tetikleri kelime hizalamasından. |
| 2026-12-20 | `uretim/tuz-klibi-v2-9x16` | 9:16, 10 sn | «Tuz buzu ısıtmıyor. Peki nasıl eritiyor?» −2 °C sabit ipucu + eş koşullu iki bardak (%10 tuz ≈ −6 °C) | R1 R2 R3 R5 (+youtubemetin, Görsellik) | v1'den farklı açı. Kaynak notu: %10 NaCl ≈ −6 °C, yayından önce doğrula. Render 3,8 sn. |

## Dersler
- v2: görüntü ipucunu (sabit −2 °C) önce gösterip söz açıklayınca sonuç kuralı iyi işledi; sonuç (buzun erimesi) yalnızca son cümlede.
- Bardak karşılaştırmasında sonucu «donar» kelimesinden önce göstermemek için sağ bardak ancak −6 °C'de donuyor.

**Not (2026-12-20):** v2 (9:16) format kararından önce yapıldı. Kullanıcı kararı: tüm videolar 16:9. v2'nin 16:9 sürümü yapılmadıysa yapılacaklar listesinde.

## Yapılacaklar
- [ ] tuz v2'yi 16:9 yerleşimle yeniden çiz (sahne koordinatları dikeyden yataya)
- 2026-12-20 · tuvalet-bekleme-16x9 · metin onaylandı (~3 dk, 511 kelime), görsel plan çıkarıldı (55 sahne, taslak süreler). Sıradaki: ses (TTS) → Canvas → render (canlı panel). Karakter/stil seçimi bekleniyor (varsayılan düz vektör).
- 2026-12-20 · tuvalet-bekleme-16x9 · ses üretildi (Ramazan CPS2…, hız 1,08, 206,1 sn); 55 sahnenin başlangıç zamanı kelime hizalamasından plan.json'a işlendi. Sıradaki: Canvas animasyonu + render.
- 2026-12-20 · tuvalet-bekleme-16x9 · Canvas video yapıldı (55 sahne, clip.js/data.js/index.html) ve render alındı: 3:26,7, 1280x720, 30 fps, 12 MB MP4 (repoya konmadı, >2 MB). Render süresi ≈94 sn (render_pipe.js, kare ffmpeg'e akıtıldı). İlk render'da sahne 53 oku kafadan geçiyordu → düzeltilip yeniden alındı. Ses/altyazı senkronu ve müzik/efekt ölçülmedi.
- 2026-12-20 · tuvalet-bekleme-16x9 · thumbnail: stüdyo artifact'ı (5 konsept) → kullanıcı D'yi seçti, 30 DAKİKA tarafına «ev kurmuş, elinde telefon» düşünce baloncuğu eklendi; PNG 1280x720 (170 KB).
- 2026-12-20 · tuvalet-bekleme-16x9 · başlık seçildi: «Tuvalet Sırası: Beynin Zamanı Uzatan 3 Hilesi». Paket: video MP4 + thumbnail + başlık hazır; açıklama/etiket yazılmadı.
- 2026-12-20 · tuvalet-bekleme-16x9 · yayın metni yazıldı (`yayin.md`: başlık, açıklama + 6 bölüm zamanı, hashtag, 16 etiket, yayın öncesi kontrol notları).

- 2026-12-20 · tuvalet-bekleme-16x9: SFX eklendi (≈60 olay + 7 döngü, sentezlenmiş). `uretim/tuvalet-bekleme-16x9/sfx.json`. Dinleme testi yapılmadı. Shorts (9:16, 48 sn) denemesi kullanıcı isteğiyle iptal edildi; yerelde yalnız metin/ses var.
- 2026-12-20 · analiz/04_sfx.md: 3 referans videodan SFX ölçümü (aday kurallar S1–S4, talimatlar/Sfx.md bölüm 7).
- 2026-12-21 · anlatici-deneme-16x9: 10 sn biçim denemesi (anlatıcı + arka plan + araya görsel). Onay bekliyor.
- 2026-12-21 · TTS varsayılanı eleven_v3 (kararlılık .5, 128 kbps) yapıldı; mevcut videolar yeniden seslendirilmedi.
- 2026-12-21 · tuvalet-bekleme-16x9: v3 sesle yeniden hizalandı (plan.json, data.js, sfx.json) ve render edildi: 4:05 sesli+SFX MP4 (14,9 MB, repoda yok).
- 2026-12-21 · Ses motoru kararı: ElevenLabs (v3). Yerel klon/Piper yedek araç olarak kaldı.
- 2026-12-21 · Kullanıcı isteğiyle videolar repoya eklendi (tuvalet v3 sesli+SFX 14,9 MB, anlatıcı denemesi 0,9 MB). Üçüncü taraf transkript/kare, ses referansı ve model ağırlıkları repo herkese açık olduğu için eklenmedi.
- 2026-12-21 · kumanda-pil-16x9: konu «pil bitmişken kumanda neden yeniden çalışır» · metin yazıldı (≈2:30), onay bekliyor; açı: arıza teşhisi (pil/temas/pad), kamera testi. Önceki tuvalet videosundan farklı yapı (3 hile değil).
- 2026-12-21 · kumanda-pil-16x9: metin onaylandı, görsel plan çıkarıldı (49 sahne, süreler taslak ≈2:28; plan_build.py). Ses/Canvas bekliyor.
- 2026-12-21 · Kumanda pili videosu (2:28, 16:9, 49 sahne): ElevenLabs v3 Ramazan; kullanıcı «ses hızı sondaki hali olsun» dedi → tüm ses sondaki bölümün hızına (2,108 k/sn) atempo 0.953 ile yavaşlatıldı, kelime zamanları ölçeklendi (141→147,8 sn). Render 69 sn, SFX 38 olay+2 döngü, −16,4 LUFS. Doğrulanacak: iç direnç/toparlanma etkisi atıfları; temsili sahneler işaretli. Dinleyerek senkron ve SFX doğrulanmadı.
