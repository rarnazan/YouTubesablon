# 04 · Referans videolarda ses efekti (SFX) ölçümü

Kaynak: kullanıcının attığı 3 video (Açlık 7:07, BPD 5:45, Tuz 5:09). Yöntem: Whisper kelime zamanları ile konuşma maskesi çıkarıldı; **konuşmanın olmadığı ≥0,35 sn'lik aralıklarda** ses olayları ve zemin seviyesi ölçüldü (numpy STFT, spektral akış tepeleri). Ses dosyası ve örnek ses depoya konmadı; yalnız sayılar.

## Ölçülenler
| | Açlık | BPD | Tuz |
|---|---|---|---|
| Konuşmasız aralık (toplam / video) | 46,5 / 427 sn (%11) | 53,3 / 345 sn (%15) | 39,8 / 309 sn (%13) |
| Aralıklardaki zemin, konuşmanın altında (ortanca / en sessiz %10) | −8 / −18 dB | −16 / −27 dB | −9 / −17 dB |
| Kısa, ayrık olay (aralıklarda) | 7 (≈1/dk): 3 tık, 4 vuuş | 30 (≈5/dk): 16 tık, 11 vuuş, 3 tok | 4 (≈0,8/dk): 4 tok |
| Sert kesme sayısı | 13 | 53 | 105 |
| Kesmeden ≤0,35 sn sonra gelen olay | 0 | 10 (%20 civarı) | 0 |
| Zemin düzlüğü (düşük = tonlu) | 0,52 (gürültüsü yüksek) | 0,21 | 0,27 |

Uzun (>2,5 sn) sönümlü «karışık» olaylar (toplam 63) ayrı bir kategori olarak bırakıldı: bunlar çoğunlukla müzik/ambiyans geçişi ya da konuşma kuyruğu olabilir, ayrık SFX değil.

## Ne söylenebilir (aday, 3 video)
- **S1.** Anlatım neredeyse kesintisiz (konuşmasız aralık %11–15). Efektler konuşmanın **altında/yanında** yaşamak zorunda; aralıklara sığdırmak yetmez.
- **S2.** Üç videonun ikisinde (Açlık, Tuz) konuşmasız aralıklarda ayrık efekt neredeyse yok (≤1/dk); BPD'de var (≈5/dk, çoğu tık ve vuuş). **Efekt yoğunluğu videoya göre değişiyor**, kanal geneli kural değil.
- **S3.** Sert kesme ile efekt eşleşmesi zayıf: kesmelerin yalnız ≈%20'si (BPD) ve hiçbiri (Açlık, Tuz) hemen ardından efektli. Yani «her kesmede vuuş» kuralı bu örneklerde yok.
- **S4.** Konuşmanın −17 ile −27 dB altında sürekli bir zemin var (müzik ya da ambiyans). Müzik mi gürültü mü olduğu bu ölçümle kesinleşmedi; BPD ve Tuz'da zemin daha tonlu (müzik ihtimali yüksek), Açlık'ta daha gürültülü.

## Ölçemediklerim
- Konuşmanın **üstüne binen** efektler (konuşma ile aynı anda duyulanlar). Ses ayrıştırma aracı yok.
- Efektin ne olduğu (türü): sınıflandırma kaba; «tık/vuuş/tok» etiketleri spektral tahmin, dinleyerek doğrulanmadı.
- Efekt ile ekrandaki olay eşleşmesi (yalnız kesmelerle denendi; çarpı/rakam/çıkartma anları ayrıca eşlenmedi).
- Müziğin türü, ritmi, ses seviyesi eğrisi.

## Kendi videoyla karşılaştırma
Tuvalet videomda (3:27) ≈60 olay + 7 döngü var (≈17 olay/dk + döngüler). Referansların konuşmasız aralıklarında ölçülen 1–9/dk ile doğrudan karşılaştırılamaz (benim olaylarımın çoğu konuşma altında), ama **referanslardan sık olabilir**; dinleyip gerekirse seyrelt.
