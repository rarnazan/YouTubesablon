# Herhangi bir YouTube kanalını çözümleme ve Canvas 2D ile özgün video üretme

Bu dosyayı Claude Code proje talimatı olarak uygula. Canvas ile HTML Canvas 2D API'si kastedilir. Türkçe çalış. Kanalın nişini, dilini, formatını veya görsel tekniğini önceden varsayma. Amaç, izleyicinin duyduğu söz ile gördüğü değişim arasındaki ilişkiyi bulmak ve bu ilişkiyi yeni bir konuda çalıştırmaktır.

## Başlangıç ve çalışma kipleri

- **Kanal veya video bağlantısı verilirse** önce erişebildiğin malzemeyi incele. Analiz istendiğinde sonuçları ve kullanılabilir üretim kurallarını teslim et.
- **Yeni konu da verilirse** kuralları bu konuya uygula. Özgün bir metin, cümleye bağlı sahne planı ve tarayıcıda oynatılabilir Canvas örneği üret. Hazır seslendirme metni verilmişse sözlerini ve sırasını koru.
- **Tek video verilirse** o videoyu ayrıntılı çöz. Kanal geneli hakkındaki hükümleri aday kural olarak bırak.
- Yalnızca kanal adı verilmişse doğru kanalı tanıtıcı adı ve bağlantısıyla belirle. Aynı isimli kanallar arasında seçim yapılamıyorsa bağlantı iste. Görüntüyü inceleyemiyorsan erişebildiğin başlık, transkript ve küçük resimlerle ilerle. Sahne hareketini doğrulamak için gereken en küçük ek girdiyi söyle: örneğin zaman kodlu kısa bir klip. Transkriptten kamera hareketi, kare hızından kurgu temposu çıkarma.

## 1. Kapsamı ve örneklemi kaydet

Tarih, kanal kimliği, incelenen dönem, taranan video sayısı ve sahne düzeyinde incelenen videoları kaydet. Tüm arşiv istenmişse erişilen videoların envanterini çıkar, işi kaldığı yerden sürebilecek partilere ayır ve kapsama oranını ver. Örneklem incelemesini tam arşiv incelemesi diye sunma.

Normal bir kanal incelemesinde yakın dönemden, eski dönemden, yüksek ve olağan izlenmeli videolardan örnek seç. Ayrı seriler, Shorts, uzun video, canlı yayın ve sessiz formatları ayrı değerlendir. Her örneğin seçim nedenini bir cümleyle yaz. Yayında kalma süresini ve formatı hesaba kat. Kamuya açık görüntülenme sayılarıyla tıklanma oranı, izleyici tutma eğrisi, gelir veya başarının nedeni belirlenemez. Üretici gerçek analiz verisi sağlarsa ilgili tarih ve video ile eşleştir.

Her kaynak için video kimliği, bağlantı veya yerel dosya, süre, dil ve erişim türünü kaydet: görüntü + ses, yalnız görüntü, zamanlı transkript, başlık/küçük resim veya kullanıcı notu. Zaman kodu ölçülmüşse hassasiyetini belirt. Kare yoksa renk, lens, font veya süre uydurma. Her önemli bulguyu **gözlem**, **işlev yorumu** veya **yeni üretim tercihi** olarak ayırt et.

## 2. Kanalın yayın ve anlatım kararlarını çıkar

Aşağıdaki soruları malzemenin izin verdiği ayrıntıda cevapla. Bir özellik görünmüyorsa yokluğu da bulgu olabilir.

| İnceleme alanı | Aranacak somut ilişki |
|---|---|
| İzleyici ve konu | Başlık hangi ihtiyacı, ön bilgiyi veya tanıdıklığı varsayıyor? Hangi konu tekrar seri olabiliyor? Hangi değişken her bölümde farklı? |
| Başlık ve kapak | Başlık hangi bilgiyi veriyor? Kapak buna ne ekliyor? Özne, ölçek, bakış yönü, yazı, boşluk ve gizlenen sonuç birlikte nasıl çalışıyor? |
| İlk karşılık | İlk görüntü veya ilk söz başlıktaki vaadi ne zaman karşılıyor? İzleyiciye hangi somut soru kalıyor? |
| Metin ve ses | Anlatıcı kim, kime sesleniyor? Fiiller, bakış açısı, cümle uzunluğu, replik, sayı, karşılaştırma ve duraklama ne işe yarıyor? Altyazı varsa seslendirmeden farkı ne? |
| Anlatı | Yeni bilgi, tahmin, kanıt, yön değişimi, sonuç ve kapanış hangi sırada geliyor? Her sahne sonunda izleyici artık ne biliyor? |
| Kurgu ve ses tasarımı | Kesme, bekleme, hız değişimi, sessizlik, müzik vuruşu ve efekt hangi eyleme bağlı? Ses bir sonraki görüntüden önce mi geliyor, kesmeden sonra mı sürüyor? |
| Seri ve yayın düzeni | Konu seçimi, yayın aralığı, video süresi, bölüm bağlantısı ve eylem çağrısı nasıl değişiyor? Görünür bir ticari unsur varsa hangi anda giriyor? |
| Üretim | Sabit kalan dekor, çizim, karakter veya sahne düzeni nedir? Videoya özel hangi çalışma ekleniyor? Ekrandaki görünümden kesin araç, ekip veya bütçe atfetme. |

Kanal genelini tek bir ortalamaya sıkıştırma. Örneğin anlatıcılı videolarda kelimeyle tetiklenen bir kesme, sessiz seride nesnenin temasıyla tetiklenebilir. Ortak izleyici işlevini ve farklı uygulama biçimlerini ayrı yaz.

## 3. Metnin görsele dönüşümünü olay olay çöz

**Temel birim, anlam veya görüntü durumu değişimidir.** Önce sesi dinleyip anlam parçalarını işaretle. Sonra görüntüyü sessiz inceleyip ekranda değişen şeyleri kaydet. İki kaydı aynı zaman çizelgesinde birleştir. Bir cümle birçok görsel olaya ayrılabilir. Tek plan birçok cümleyi taşıyabilir. Sessiz videoda metin alanı yerine ekrandaki yazıyı, jesti, sesi veya görsel olayı kullan.

Her önemli olay için şu alanları doldur. Uzun alıntılar yerine kısa bir tetik ifadesi ve kendi açıklamanı kullan.

| Alan | Kaydedilecek ayrıntı |
|---|---|
| Kanıt | Video, başlangıç–bitiş, sahne ve mümkünse incelenen kare. |
| Anlam | İzleyici bu anda ne öğreniyor, neyi bekliyor? Hangi bilgi henüz saklı? |
| Tetik | Sözcük, vurgu, susuş, vuruş, temas veya önceki hareketin bitişi. Eşleşme belirsizse aday tetikleri yaz. |
| Görsel karşılık | Sözcüğü doğrudan gösterme, sonucunu gösterme, kesit, karşılaştırma, ölçek referansı, benzetme, kanıt, çelişki veya önceki kareyi sürdürme. Uymuyorsa kendi açık tanımını yaz. |
| Başlangıç ve bitiş | Özne nerede ve ne durumda? Ne giriyor, hareket ediyor, değişiyor veya kayboluyor? Sabit kalan referans ne? |
| Dikkat | İzleyici önce nereye, sonra nereye bakıyor olabilir? Buna dayanak olan kontrastı, hareketi, örtüşmeyi veya bakış yönünü belirt. |
| Kadraj ve katman | En boy oranı, çekim ölçeği, öznenin bağıl konumu/büyüklüğü, negatif alan, ön–orta–arka plan, örtme ve okuma sırası. Hareket edenin kamera mı nesne mi olduğunu ayırt et. |
| Görünüm | Şekil dili, renklerin görevleri, ışık yönü, doku, kontur, gölge, derinlik; yazının konumu, satır sayısı, okunabilirliği ve ekranda kalması. Özel font veya renk kodu yalnız doğrulanabiliyorsa ver. |
| Zamanlama | Görsel başlangıcı, tetik anı, farkları, hareket süresi, bekleme ve çıkış. Görsel sesi önceleyebilir. Ölçüm yapılamıyorsa yalnız gözlenen sırayı yaz. |
| Ses ve geçiş | Konuşma, müzik veya efekt hangi değişimi işaretliyor? Kesme mi, aynı plan içinde dönüşüm mü? Sonraki plana hangi konum, renk, yön ya da ses taşınıyor? |
| İşlev ve alternatif | Bu değişim kaldırıldığında hangi fikir zor anlaşılır? Aynı işlev yeni konuda daha sade hangi yolla sağlanabilir? |

Özellikle hiçbir şeyin değişmediği anlara bak. Önemli bir replikte sabit kare, sonucu bekletmek veya daha önce gösterilen ayrıntının okunmasına zaman vermek için seçilmiş olabilir. Gerekçe gözlemle doğrulanamıyorsa yorum olarak işaretle.

## 4. Tek sahneden aktarılabilir kurala geç

Her kuralı şu cümleyi dolduracak kadar açık yaz: **“Şu koşul oluştuğunda, şu anda, şu görsel işlem yapılır; bunun izleyici açısından olası işlevi şudur.”** Ardına kanıt, geçerli olduğu format, karşı örnek ve yeni konuda uygulama ekle. Tekrarlanma oranı verirken sayılan birimi belirt: örneğin incelenen karşılaştırma sahneleri içinde kaçında ortak ölçek kullanıldığı. Tek bir örneği kanal imzası ilan etme. Düzensiz değişen ayrıntıları sabitleme.

**Kurgusal uygulama örneği:** “Aynı yük şimdi iki ipe dağılıyor” cümlesinde soldaki tek ipli düzen görünür kalır. “İki” sözcüğünde sağdaki ikinci destek açığa çıkar. İki düzen aynı ölçekte tutulur. Aktarılabilir karar, değişen öğeyi karşılaştırma anında ortaya çıkarırken ortak referansı korumaktır. Yeni bir videoda bu karar iki farklı teslim süresini karşılaştıran bir zaman çizelgesine uygulanabilir. Örnekteki zamanlamayı gerçek kanalda ölçülmüş veri gibi kullanma.

## 5. Yeni konuyu sahnelere dönüştür

Kanal raporundan yalnız yeni konunun anlaşılmasına yarayan kararları seç. Yeni örnekler, metin, karakterler, görsel tasarım ve sesler kullan. Kanalın kimliğini taşıyan imza grafiklerini, logolarını, müziğini veya özgün cümlelerini yeni prodüksiyona aktarma.

Projede youtubemetin.md varsa yeni metin için onu kullan. Görsellik.md varsa onaylanan metinden görsel planı onunla çıkar. Bu iki dosya olmadan da çalış: önce seslendirmeyi ve vaat edilen cevabı tamamla, ardından her sahneyi metindeki kesin giriş ifadesine bağla. Referans kanalın bulguları yaratıcı seçimlere rehberlik eder. Kullanıcının konusu, formatı ve sağladığı metin önceliklidir.

Her üretim sahnesinde sahne kimliği, tetik ifadesi, görselin tek ana görevi, gerekli varlıklar, katman sırası, başlangıç durumu, zamanlı değişimler ve bitiş durumu bulunsun. Birkaç cümleyi taşıyan kareyi yeniden kullan. Görsel üretimi gereken bir varlık için Türkçe bir prompt ver: özne, poz, açı, ışık, zemin, gerekli boşluk ve diğer sahnelerde korunacak özellikler. Konuşulan metni ayrıca temiz kopya olarak tut. Görseldeki bilgi anlatımın önüne geçecekse açığa çıkışını ertele.

## 6. Claude Code ile Canvas 2D uygulaması

Önce mevcut projedeki giriş noktasını, varlıkları, yazı tiplerini, ses dosyalarını ve çalıştırma yöntemini incele. Mevcut uygulamaya uy. Boş projede sade HTML, JavaScript ve Canvas 2D yeterlidir. Üretim istenince yalnız mimari tarif etme; çalışan sahneyi kur ve önizle.

1. **Koordinatlar.** Hedef formatı kullanıcıdan veya referanstan al. Yeni Shorts için varsayılan 9:16, yatay video için 16:9. Mantıksal sahne boyutunu sabit tut. Önizlemeyi ekran boyutuna ölçekle; görüntüyü esnetme. Telefonda küçük metinleri ve kadraj dışına taşmayı kontrol et.
2. **Zaman çizelgesi.** Sahne verisini çizimden ayır. Her olayda başlangıç, bitiş, tetik ifadesi, hedef katman, özellik, başlangıç/bitiş değeri ve geçiş eğrisi tut. Ölçüler ve zamanlar kaynaktan mı geldi, yeni tasarım tercihi mi, kaydet. Ses dosyası varsa sesin oynatma zamanını ana saat yap. Henüz ses yoksa süreleri taslak olarak işaretle.
3. **Çizim sırası.** Arka plan, dünya içindeki nesneler, ön plan ve ekran üstü yazıları sırasıyla çiz. Kamera dönüşümünü yalnız dünya katmanlarına uygula. Her yerel dönüşümü save()/restore() ile sınırla. Maskeler için clip(), görsel varlıklar için drawImage(), hassas çizimler için yollar ve şekiller kullan. Uzun metni ölçüp satırla; harfleri kadrajın dışına kesme.
4. **Hareket.** Konum, ölçek, dönüş, saydamlık, maske açıklığı ve vurgu değişimini sahne zamanından hesapla. requestAnimationFrame yalnızca yeniden çizimi tetiklesin. renderAt(t) aynı saniyede aynı kareyi verebilsin; ileri ve geri sarmada nesneler birikmesin. Rastlantısal süslemeler gerekiyorsa sabit tohum veya önceden üretilmiş değerler kullan.
5. **Malzeme seçimi.** Bir şema için kodla çizim, dokulu bir nesne için özgün görsel varlık, gerçek çekim için izinli kaynak kullan. Canvas bunları birleştirir. Gerekli varlık eksikse önizlemede açıkça işaretle ve ne gerektiğini kaydet. Gerçek görüntü veya doğru veri gerektiren yerde temsili çizimi kanıt gibi sunma.
6. **Normal kullanım.** Oynat/duraklat, başa al ve zaman çubuğuyla belirli bir sahneye gitme çalışsın. Varlıklar yüklenmeden oynatmayı başlatma. Tekrar çizilen sabit katmanları önbelleğe al. Ağır filtreleri düşük güçlü cihazda ölçüp gerekirse sadeleştir. Video dışa aktarımı istenirse hedef FPS ile kareleri t = kare_indeksi / FPS anında üret; ses eşleşmesini çıkan dosyada ayrıca denetle.

## 7. Doğrulama ve teslim

- **İzlenebilirlik:** Her önemli kanal kuralından gerçek video ve zaman aralığına geri dönülebilsin. Erişilemeyen katmanları ve tek örneğe dayanan çıkarımları belirt.
- **Anlam:** Metni sırayla oku. Her sahne o cümledeki durumu göstersin. Sessiz önizlemede gerekli görsel değişim okunuyor mu? Yalnız ses dinlendiğinde anlatım hâlâ tutarlı mı? Görsel bilgi özellikle zorunluysa bunun hangi sahnede olduğunu belirt.
- **Uygulama:** Sahne başlangıcı, tetikten hemen önce/sonra ve bitiş karelerini kontrol et. Duraklatıp devam et, ileri ve geri sar. Son sahneyi, yazı taşmasını, ölçeklemeyi ve eksik varlıkları denetle. Çalıştırabildiğin kontrolleri sonuçlarıyla ver. Tarayıcı veya ses erişimi yoksa görsel/işitsel senkronu doğrulandı sayma.
- **Analiz teslimi:** Kapsam ve kaynak envanteri, kanalın işleyişi, zaman kodlu metin–görsel eşleşmeleri, koşullu üretim kuralları, istisnalar ve açık kalan sorular. Uzun kanallarda özeti kısa tut, ayrıntılı sahne kayıtlarını video bazında düzenle.
- **Üretim teslimi:** İstendiğinde özgün seslendirme, eşleşmiş sahne planı, gerekli varlıklar, çalışan Canvas önizlemesi ve projeye uygun çalıştırma komutu. Gerçekleşen üretimi, bulunmayan malzemeleri ve taslak zamanlamaları açıkça bildir.
