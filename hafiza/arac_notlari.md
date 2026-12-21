# Araç notları (bu ortamda denenmiş, çalışan)

| İş | Araç | Not |
|---|---|---|
| Transkript | faster-whisper `small`, int8 (CPU) | `pip install faster-whisper`. `av` sürüm hatası (`metadata_errors`) → sesi wav'a çevirip numpy dizisi ver (`araclar/transkript.py`). 7 dk video ≈ 2–3 dk. |
| Sahne kesmeleri | ffmpeg `select='gt(scene,0.3)'` | Flaş/dissolve patlamaları peş peşe çıkar → 1,5 sn içindekileri tek küme say. |
| Kareler | ffmpeg `fps=1/3,scale=320:180,tile=8x8` | Sprite sayfası; panelde CSS background-position ile. 142 tek dosya yerine 3 sayfa. |
| TTS | ElevenLabs `with-timestamps` | Anahtar gerekmez (proxy). `speed` 0,7–1,2. Türkçe için `eleven_multilingual_v2` + `language_code=tr`. |
| Render | Playwright (önceden kurulu) + `araclar/render_clip.js` | 300 kare 720x1280 ≈ 4 sn (çok hızlı). `NODE_PATH=$(npm root -g)` gerekebilir. |
| Birleştirme | ffmpeg libx264 + aac | Sesi 0,3 sn geciktir (`-itsoffset`), `-af apad -t 10`. |
| Yayın | artifact `publish_files` | Çok dosyalı sayfa için; 140+ tek tek jpeg yerine sprite kullan. Veri tabanlı sayfa: önce yayınla, sonra `declare_capabilities {db:{}}`. |

## Dersler
- Canvas'ta `renderAt(t)` deterministik olmalı (tohumlu rastgele). Böylece render, sarma ve önizleme aynı kareyi verir.
- Altyazı tek satır sığmazsa cümleyi ≤4–5 kelimelik parçalara böl.
- Render çok hızlı bittiği için canlı panelde ara güncelleme düşmeyebilir; yine de başlangıç + bitiş yazılır (bkz. render_paneli.md).
- `tts_elevenlabs.py "$(cat seslendirme.txt)" ses 1.08 <voice_id>` uzun metinde de tek çağrıda çalıştı (3600 karakter, ~206 sn, hata yok). Hesaptaki seslere `GET /v1/voices` ile, paylaşılan kütüphaneye `/v1/shared-voices?search=` ile bakılır.
- `araclar/render_pipe.js <index.html> <voice.mp3> <out.mp4> <ilerleme_klasörü>`: uzun videoda kareleri diske yazmadan ffmpeg'e akıtır (6200 kare 94 sn, ~65 kare/sn). Sayfa global `DUR`, `renderAt(ctx,t)` ve canvas `#cv` sağlamalı. Panele preview.txt kopyalamak çok token tuttuğu için ara güncellemelerde yalnız yüzde/kare/log yazıldı.
- Canlı panelde büyük «Kalan ≈» geri sayımı eklendi (yüzdeden hesaplanır).
- Emoji glifleri headless Chromium'da çizilmiyor; yüz/göz ikonlarını Canvas ile çiz.

## SFX (ses efekti)
- ElevenLabs anahtarı `sound_generation` iznine sahip değil (401). Efektler `araclar/sfx_uret.py` ile numpy'dan sentezlenir; olaylar klibin `sfx.json` dosyasında (`events`: [sn, tür, kazanç], `loops`: tik-tak/kalp atışı). Türler: tick tock swish pop ding bip clunk blip thump lubdub riser chime.
- Çalıştır: `python3 araclar/sfx_uret.py <sfx.json> <voice.mp3> <video.mp4> <çıktı.mp4>` — video yeniden kodlanmaz, yalnız ses karışımı değişir (saniyeler sürer).
- SFX kazançları sese göre düşük tutulur (SFX ort. ≈ −37 dB, ses ≈ −15 dB). Dinlenerek ayarlanmadı; kullanıcı geri bildirimine göre kazanç/tür değiştir.

## Uzun metin sesi (`araclar/tts_uzun.py`, 2026-12-21)
- Uzun metni ≤800 karakterlik bölümlere ayırır, aynı ayar+seed ile üretir, bölümleri LUFS (-16) ve konuşma hızı (kelime/sn) bakımından eşitler (atempo ±%12 sınırlı), 0,35 sn arayla birleştirir; birleşik `words.json` verir. Ölçü (tuvalet metni, v3): ham hız bölümler arasında 1,87–2,24 kelime/sn (±%9), seviye -14,5…-15,3 LUFS; eşitlemeden sonra hız 2,08–2,16, seviye -15,9…-16,5.
- v3 doğal hızı ≈2,12 kelime/sn → 511 kelime = 4:04 (eski v2 1,08 hızıyla 3:26). Süre kısıtı varsa metni kısalt; hızı model dışından zorlama.

## Ücretsiz yerel TTS (`araclar/tts_yerel.py`, 2026-12-21)
- Piper (`pip install piper-tts`) + `girdi/piper/tr_TR-dfki-medium.onnx` (63 MB, git dışı; HuggingFace `rhasspy/piper-voices`). Çıktı ElevenLabs aracıyla aynı: `voice.mp3` + `words.json` (kelime zamanları cümle bazında kesin, cümle içi harf sayısına göre dağıtılmış ≈±0,15 sn).
- **LİSANS UYARISI:** dfki sesinin veri seti CC BY-NC-SA 4.0 → ticari/gelirli kanalda KULLANMA. Taslak/önizleme için uygun. Türkçe'de ticari serbest, kaliteli ücretsiz TTS bulunamadı (Coqui XTTS ve MMS-TTS de ticari değil; edge-tts resmî değil ve bu ortamda sertifika hatası verdi).
- Kalite: ElevenLabs v3'ten daha düz/yapay (kullanıcı dinleyip karar verecek). Örnek: aynı cümle 14,1 sn (hız 1.0), 13,1 sn (1.12).

## Ücretsiz yerel Ramazan klonu (`araclar/tts_klon.py`, 2026-12-21)
- Kullanıcının isteği: «benim sesim» ücretsiz/yerel. Chatterbox Multilingual (MIT, Türkçe var) ile referans kayıttan klon. Kurulum: python3.11 venv (`/home/user/clone/venv`), `uv pip install chatterbox-tts "setuptools<81"`; ağırlıklar huggingface.co'dan (≈3 GB). Referans: `girdi/ramazan_ref.wav` (git dışı; ElevenLabs örneğinden çıkarıldı → gerçek kayıtla daha iyi olur).
- Hız: yalnız CPU, ≈6× gerçek zamandan yavaş (9,1 sn ses = 56 sn; 4 dk ≈ 25 dk). Çıktıya Perth filigranı gömülür (kapatma).
- Eski `tts_yerel.py` (Piper) NC lisanslı olduğu için yalnız taslak; ticari kullanım için tts_klon.py tercih. Kalite karşılaştırması kullanıcı dinlemesine bağlı.
- (klon hız bulgusu, 2026-12-21) Chatterbox hızı üretimden üretime çok oynuyor (aynı cümle 2,6 ile 1,6 kelime/sn); 2–3 kelimelik kısa cümlelerde kuyruğa 1–2 sn boşluk ekliyor (0,7 kelime/sn). Bu yüzden `tts_klon.py` ≥140 karakterlik parçalar üretir, her parçanın hızını `hedef_hiz` (varsayılan 2,1 kelime/sn) değerine çeker (atempo .8–1.25) ve üretimleri önbelleğe alır (`onbellek_*.npy`; ayar değişince tekrar üretmeden yeniden karıştırır). Kullanıcı ilk klonu «fazla hızlı» buldu (tek çağrı ≈2,6 k/sn).
