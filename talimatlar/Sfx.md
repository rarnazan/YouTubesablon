# Sfx.md — Ses efekti (SFX) kuralları

Amaç: seslendirmeyi bozmadan, ekrandaki bir olayı duyurmak. Efekt bilgi taşımaz, vurgu taşır. Müzik bu dosyanın konusu değil.

## 1. Ne zaman efekt konur
Her efekt ekranda **görünen bir olaya** bağlanır. Olay yoksa efekt de yok.

| Ekrandaki olay | Efekt (`tür`) | Kazanç |
|---|---|---|
| Sahne/kadraj değişimi (yalnız önemli geçişler, her sahne değil) | `swish` | 0.14 |
| Rakam, çıkartma, kart açılışı | `pop` | 0.20 |
| «Hile 1/2/3» gibi numaralı madde yanması | `ding` | 0.25 |
| Telefon ekranına bakış, bildirim | `bip` | 0.20 |
| Kapı, kilit, kapanma | `clunk` | 0.25 |
| Saat, kronometre, zaman akışı | `tick` / `tock` döngüsü | 0.07–0.16 |
| Blok/nesne yerleşmesi, düşmesi | `thump` | 0.25 |
| Hata, çarpı, «yanlış/yapılmadı» | `blip` | 0.10–0.12 |
| Gerilim, sıkışma, alarm hâli | `lubdub` döngüsü + `riser` | 0.22 / 0.15 |
| Final, bitiş vurgusu | `chime` | 0.15 |

## 2. Karıştırma kuralları
- Konuşma her zaman önde: SFX ortalaması konuşmanın ≈ 20 dB altında (konuşma ≈ −15 dB, SFX ≈ −37 dB ortalama), SFX tepe ≈ −9 dB.
- Konuşmanın tam üstüne **sürekli** efekt binmesin. Döngü varsa kazancı ≤ 0.16, gerilim sahnesi hariç.
- Aynı efekt art arda çok sık gelmesin: swish her sahnede değil, yaklaşık 4 sahnede bir.
- Efekt görsel olaydan **0–0.15 sn sonra** gelsin (önce değil). Sahne başlangıçlarını `plan.json`, kelime zamanlarını `ses/words.json`'dan al.
- Sessizlik de efekttir: ciddi/açıklayıcı cümlelerde (kaynak, sınır, uyarı) efekt koyma.
- Yapılmamış/temsili sahneler (örn. «bu deney kapıda yapılmadı») için dikkat dağıtan eğlenceli efekt kullanma; en fazla hafif `blip`.

## 3. Üretim
ElevenLabs anahtarı `sound_generation` iznine sahip değil (401), bu yüzden efektler kodla sentezlenir (`araclar/sfx_uret.py`, yalnız numpy). Gerçek kayıt kadar doğal değildir; kullanıcı isterse kendi efekt dosyaları `girdi/sfx/` altına konup aracın `snd()` fonksiyonuna eklenir.

Her klibin klasöründe `sfx.json`:
```json
{
  "dur": 206.67,
  "events": [[10.84, "swish", 0.14], [22.95, "ding", 0.25]],
  "loops":  [{"from": 133.65, "to": 138.4, "rate": 1, "rate_end": 4, "gain": 0.12}]
}
```
- `events`: `[saniye, tür, kazanç]`
- `loops`: `from`–`to` arası `rate` (vuruş/sn) → `rate_end`; `alt` verilmezse tick/tock sırayla, `["lubdub"]` verilirse kalp atışı.

Çalıştırma (video yeniden kodlanmaz, saniyeler sürer):
```bash
python3 araclar/sfx_uret.py uretim/<klip>/sfx.json uretim/<klip>/ses/voice.mp3 <video.mp4> <cikis.mp4>
```
Sonra `tepe` çıktısına bak (≈ 0.3 civarı iyi) ve ortalama/tepe dB'yi `ffmpeg -af volumedetect` ile ölç.

## 4. İş akışına yerleşimi
1. Görsel plan çıkar → her sahne için «ekrandaki olay» zaten yazılı; SFX'i oradan türet.
2. Render → MP4 (sessiz efekt yok) → `sfx.json` yaz → `sfx_uret.py` ile efektli MP4.
3. Teslimde **efektli MP4** gönder; efektsiz sürümü saklamak istersen ayrı adlandır.
4. Kullanıcıya şunu açıkça söyle: efektlerin dinleme testi yapıldıysa yapıldı, yapılmadıysa «duyarak doğrulanmadı».

## 5. Örnek: tuvalet videosu (3:27)
`uretim/tuvalet-bekleme-16x9/sfx.json` — ≈ 60 olay + 7 döngü: 15 swish, 3 ding (1-2-3 rakamları), telefon bipleri, kapı kilidi, saat tik-takları (sahne 25 hızlanan, 37 hızlanan, 55 yavaş son), sıkışma sahnesinde kalp atışı, blok yığma thump'ları.

## 6. Kullanıcı kararı (2026-12-20)
İlk render'da SFX yoktu; kullanıcı «eksik: sfx» dedi. Bundan sonra her klipte SFX **varsayılan olarak** bulunur. Arka plan müziği şimdilik istenmedi.

## 7. Referans videolardan gelen bulgular (aday; ayrıntı `analiz/04_sfx.md`)
- Anlatım kesintisiz; efekt konuşmanın altında/yanında yaşar (konuşmasız aralık %11–15).
- Efekt yoğunluğu videoya göre değişir: Açlık/Tuz'da ayrık efekt çok az (≤1/dk), BPD'de daha çok (≈5/dk, tık + vuuş).
- «Her kesmede vuuş» kuralı doğrulanmadı (kesmelerin ≈%0–20'si efektli).
- Konuşmanın 17–27 dB altında sürekli bir zemin var (müzik/ambiyans olabilir; doğrulanmadı).
- Bunlar 3 videodan çıkan **adaylar**: kesin kural gibi uygulama; ilk klipte seyrek başla, dinleyip artır.
