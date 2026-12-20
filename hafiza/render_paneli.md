# Canlı render paneli

**Amaç:** Kullanıcı başka sayfada olsa bile her render'ın ilerlemesini gerçek zamanlı görsün.

- Artifact: https://claude.ai/artifact/UitPrGSwqhfcMnP3tSUY9z  · slug `e07fe939-ed1d-432a-ae4b-e36358f6358d` (kaynak: `renderpanel/index.html`, db yeteneği bildirilmiş: `{db:{}}`).
- Sayfa `renders` koleksiyonunu `onSnapshot` ile dinler (son 10, `startedAt` azalan). Kullanıcının sekmeyi açık bırakması yeter.

## Belge şeması: `renders/<id>`
```
title, status ("running"|"done"|"error"), percent (0-100), stage, stages[]
frame, totalFrames, startedAt (ms), updatedAt (ms), output (metin), log[] (son ~12 satır),
preview (küçük JPEG data URL, ≤ ~6 KB; render_clip.js preview.txt üretir)
```
Aşamalar: `["Metin","Ses","Sahneler","Kareler","Kodlama","Yayın"]`.

## Protokol (her render'da)
1. **Başlamadan önce** `db_write set renders/<id>` ile `status:"running"`, `startedAt`, aşamalar. (İlk yazıda `ifVersion` gerekmez.)
2. Render'ı **arka planda** başlat (`render_clip.js`, `progress.json` + `preview.txt` yazar).
3. ~15–20 sn'de bir `progress.json` oku → `db_write merge` (mevcut belgede **`ifVersion` zorunlu**: önce `db_get` ile `version` al). Aynı anda tek yazma; art arda yazma arası ≥2 sn.
4. Bitince `status:"done"`, `percent:100`, `output`, `updatedAt`. Hata olursa `status:"error"` + log.
5. Kullanıcıya panel bağlantısını **render başlarken** ver, sonuçla birlikte tekrarlama.

## Not
İlk kullanımda (tuz v2) render 4 sn'de bitti; ara güncelleme düşmedi, bitiş yazıldı. Uzun render'larda (uzun video, 1080p, çok kare) protokol adım 3 işler.
