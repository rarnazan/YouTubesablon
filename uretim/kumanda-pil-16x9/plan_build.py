#!/usr/bin/env python3
"""Kumanda/pil videosu: görsel plan üretici → plan.json, gorsel_plan.md. Süreler TASLAK (≈2,12 kelime/sn); ses üretilince hizalanır."""
import re, json
T = open('seslendirme.txt').read()
STIL = "Yatay 16:9, düz renkli hafif kâğıt dokulu vektör çizim, kalın koyu kontür; krem zemin, hardal sarısı vurgu, lacivert gölgeler; sade kadraj; alt üçte bir altyazı için boş"
KULL = "Kumandacı: yuvarlak yüzlü, kısa kahverengi saçlı, hardal sarısı kazaklı, lacivert pantolonlu, nokta gözlü sade bir yetişkin figür"
KUM = "Kumanda: koyu gri, ince, dikdörtgen, yuvarlatılmış köşeli televizyon kumandası; üstte küçük kırmızı güç tuşu, altında sıralı gri yuvarlak tuşlar; ucunda küçük mor-beyazımsı kızılötesi pencere"
PIL = "Pil: ince silindir AAA pil, altın-kahverengi gövde, uçları gümüş gri, üstte küçük «+» işareti"
TV = "Televizyon: düz ekranlı, koyu çerçeveli, ince ayaklı sade televizyon; kapalıyken ekran koyu gri, sol altta küçük kırmızı bekleme ışığı"
GRAF = "Grafik temsilidir; eksenlerde sayı ya da birim yok, yalnızca «zaman» ve «gerilim/akım» yazar"
# (başlangıç ifadesi, görüntünün işi, prompt gövdesi, temsili mi)
S = [
("Kumandaya basıyorsun, televizyon kıpırdamıyor.", "Mekânı ve sorunu kur; çözüm ipucu yok.", f"Oturma odasında kanepede oturan {KULL}, elinde {KUM}, televizyona doğrultmuş. {TV}, ekran kapalı. Geniş kadraj, kanepe ve sade bir halı.", 0),
("Tekrar basıyorsun, yine yok.", "Aynı tuş, aynı sonuç: ikinci deneme.", f"Yakın plan: bir başparmak {KUM} üzerindeki güç tuşuna basıyor; tuşun çevresinde ince bir basma halkası. Arkada bulanık, kapalı televizyon.", 0),
("Pilleri çıkarıp yerinde çeviriyorsun", "Tanıdık hareket: pili yerinde çevirmek.", f"Yakın plan: açık pil bölmeli {KUM}; bir el pili yerinde çeviriyor, pilin üstünde kıvrık bir dönme oku. {PIL}, iki adet. Başka ayrıntı yok.", 0),
("aynı tuşa bir daha basıyorsun.", "Aynı tuş, üçüncü basış.", f"Yakın plan: başparmak {KUM} üzerindeki aynı kırmızı güç tuşuna basıyor; tuşun çevresinde basma halkası. Arka plan bulanık.", 0),
("Televizyon açılıyor.", "Sonuç: televizyon çalışıyor.", f"{TV}, bu kez ekranı canlı ve renkli bir manzara çiziyor; önünde {KULL} şaşırmış, elinde {KUM}. Kanepe ve halı.", 0),
("Pil bitmişti.", "Pil «bitmiş» sanılıyor.", f"Masada iki adet {PIL}; üzerlerinde kırmızı, boş pil simgesi ve çarpı. Yanında kapağı açık {KUM}.", 0),
("Peki bitmiş bir pil", "Soru: neden çalıştı?", f"Masada aynı iki pil ve {KUM}; üstlerinde büyük hardal sarısı bir «?» işareti, sade.", 0),
("Bazen pil tamamen boş değildir.", "Pil boş değil: yarı dolu gösterge.", f"{PIL}, gövdesi yarı saydam; içinde alçak ama dolu bir seviye çizgisi. Kesit gösterimi temsilidir; seviye sayısı yazmaz.", 1),
("Yalnızca artık işini eskisi gibi yapamıyordur.", "Yeni ve yorulmuş pil karşılaştırması.", f"Yan yana iki {PIL}: solda parlak, düzgün yeni; sağda soluk, hafif çizik, mat yorgun pil. Altlarında «yeni» ve «yorgun» etiketleri.", 0),
("Kumanda sürekli akım çekmez.", "Akım–zaman grafiği: çoğu zaman sıfıra yakın.", f"Sade çizgi grafik: yatay eksen «zaman», dikey eksen «akım»; çizgi neredeyse yatay, düşük. Köşede küçük {KUM}. {GRAF}.", 1),
("Tuşa bastığın anda, kızılötesi ışık için çok kısa ve güçlü bir akım darbesi ister.", "Basınca kısa, dar, yüksek akım darbesi.", f"Aynı grafik; çizgide tek, dar ve yüksek bir tepe; yanında başparmak tuşa basıyor ve {KUM} ucunda mor-beyazımsı küçük bir ışık yanıyor. {GRAF}.", 1),
("Yeni pil bunu rahatça verir.", "Yeni pil darbede gerilimi koruyor.", f"Gerilim grafiği: düz, yüksek bir çizgi; darbe anında neredeyse hiç düşmüyor. Yanında parlak yeni {PIL}. {GRAF}.", 1),
("Yaşlanmış pilin içi ise zamanla direnç kazanır.", "Yaşlı pilin içi: dar geçit.", f"{PIL} kesiti: içinde sıkışmış, taneli, daralmış bir iç yol; yol üstünde küçük «direnç» etiketi. Temsilidir; gerçek iç yapı değil.", 1),
("Depoda su var ama boru daralmış gibi düşün.", "Benzetme: dolu depo, dar boru.", "Benzetme çizimi: dolu bir su deposu, altından ince bir boru çıkıyor ve ucunda kapalı bir musluk; üstte küçük «benzetme» etiketi. Sade, mavi su.", 1),
("Birden çok su isteyince akış zayıf kalıyor.", "Musluk açılınca ince bir akış.", "Aynı depo ve boru; musluk sonuna kadar açık ama ucundan yalnızca ince bir su çizgisi akıyor; yanında geniş, boş bir kova. «benzetme» etiketi.", 1),
("Pilin uçlarındaki gerilim o anda düşüyor.", "Gerilim darbe anında çöküyor.", f"Gerilim grafiği: yüksek düz çizgi, darbe anında keskin bir çukur; çukurun altında kesikli, kırmızı bir «devrenin sınırı» çizgisi. Yanında yorgun {PIL}. {GRAF}.", 1),
("Kumandanın devresi bu düşüşü görünce kendini sıfırlayabiliyor.", "Çukur sınırın altına inince devre sıfırlanıyor.", "Şema: küçük bir devre yongası, üzerinde dönen bir «sıfırla» oku; yanında aynı gerilim çukuru kırmızı sınırın altında. Temsili şema; gerçek devre değil.", 1),
("İşte «bastım, olmadı» dediğin an bu.", "Gündelik an: bastın, olmadı.", f"Oturma odası: {KULL} kanepede, elinde {KUM}; kafasının üstünde konuşma balonu «bastım, olmadı». {TV}, kapalı.", 0),
("Sonra pilleri çıkarıyorsun.", "Pilleri çıkarma.", f"Yakın plan: bir el {KUM} içinden iki {PIL} çıkarıyor; pil bölmesi açık ve boş.", 0),
("O birkaç saniyede pil dinleniyor.", "Pil dinleniyor: zaman geçiyor.", f"Masada iki {PIL}, yanlarında ibreli saniye gösteren küçük bir saat; sakin, dingin kompozisyon.", 0),
("Yük altında yorulan pilin içindeki kimyasal dağılım biraz toparlanıyor", "İç dağılım toparlanıyor.", f"{PIL} kesiti iki yan yana kare: solda taneciklerin bir uca yığıldığı «yorgun», sağda tanecikler daha dengeli yayılmış «dinlenmiş». Temsili; gerçek kimya şeması değil.", 1),
("ve gerilimi bir miktar yükseliyor.", "Gerilim biraz yükseliyor.", f"Gerilim grafiği: düşük çizgi, «dinlenme» bölgesinde küçük bir basamakla biraz yükseliyor; sayı yok. Yanında {PIL}. {GRAF}.", 1),
("Pillerde bilinen bir toparlanma etkisi bu.", "Terim kartı.", "Sade krem kart; ortada büyük, hardal sarısı vurgulu «toparlanma etkisi» yazısı ve altında küçük pil çizimi.", 0),
("Süresi kısa, kazancı küçük.", "Toparlanma kısa ve küçük.", f"Grafik: yükselen küçük bir tümsek, hemen ardından yeniden alçalan çizgi; tümsek üzerinde «kısa», «küçük» etiketleri. {GRAF}.", 1),
("Kumanda o ilk darbeyi alacak kadar enerji buluyor.", "Toparlanan gerilim darbeyi sınırın üstünde geçiriyor.", f"Grafik: darbe anında gerilim çukuru bu kez kırmızı sınırın üstünde kalıyor; yanında {KUM} ucunda mor-beyazımsı küçük ışık yanıyor. {GRAF}.", 1),
("İkinci bir neden daha var.", "İkinci neden: temas (açıklama henüz yok).", f"Açık pil bölmeli {KUM} yakın planı: pilin ucu ve metal yay çevresinde ince bir büyüteç halkası; başka ayrıntı yok.", 0),
("Pili yerinde çevirmek en çok onu çözüyor.", "Pili çevirmek: temasın yeri.", f"Yakın plan: bir el {PIL} pilini bölmede çeviriyor; pil ucu ile yay temas noktasında küçük bir parlama. Çevirme oku.", 0),
("Pilin uçlarını ve kumandadaki yayları zamanla ince bir oksit tabakası kaplar.", "Oksit tabakası: mikroskop kesiti.", f"Büyütülmüş kesit: parlak metal yay ucu ve pil ucu; yüzeylerde ince, mat gri-yeşil bir tabaka. «oksit tabakası» etiketi. Temsili büyütme; gerçek ölçek yok.", 1),
("Bu tabaka elektriği ya hiç geçirmez ya da çok az geçirir.", "Tabaka akımı tıkıyor.", "Aynı büyütülmüş kesit: yayın ucundan gelen kalın ok tabakaya çarpıp duruyor, yalnızca ince bir ok geçiyor. Sade, temsili.", 1),
("Pili çevirince yayın ucu o tabakayı kazıyor ve metale ulaşıyor.", "Kazıma: temiz metal ortaya çıkar.", "Aynı büyütülmüş kesit: yay ucu tabakayı kazıyor, altında parlak çıplak metal beliriyor; kalın ok artık geçiyor. Temsili büyütme.", 1),
("Bazen pilin kendisi hiç değişmemiştir.", "Pil aynı, değişen temas.", f"Aynı {PIL} iki karede de aynı; sol karede kapalı yeşil «temas yok» ışığı, sağda yanıyor. Başlıkta «aynı pil».", 1),
("Değişen yalnızca temastır.", "Vurgu: temas noktası.", f"Yakın plan: pil ucu ile yay arasındaki temas noktası hardal sarısı bir halkayla vurgulanıyor; çevresi sönük.", 0),
("Pilin ucunda beyaz, kristal bir tabaka görürsen", "Sızıntı: beyaz kristal birikinti.", f"Yakın plan: {PIL} üst ucunda küçük, beyaz, kristal gibi bir birikinti; çevresinde ince bir uyarı üçgeni. Temsili çizim.", 1),
("Çıplak elle dokunma, pili değiştir.", "Güvenlik: elle dokunma.", f"İkiye bölünmüş kare: solda çıplak bir el kristalli pile uzanıyor, üstünde kırmızı çarpı; sağda eldivenli ya da kâğıt mendilli bir el yeni {PIL} tutuyor, yeşil onay.", 0),
("Hangisi olduğunu anlamak için telefonunun kamerasını kullan.", "Teşhis: telefon kamerası.", f"{KULL} bir elinde telefon, diğerinde {KUM}; telefonun kamera uygulaması açık. Sade oda, ışık biraz loş.", 0),
("Kumandanın ucuna doğrult ve bir tuşa bas.", "Telefon kumanda ucuna doğrultulur.", f"Yan görünüş: telefon kamerası {KUM} ucuna doğrultulmuş; başparmak bir tuşa basıyor. Telefon ekranı küçük, kumandanın ucunu gösteriyor.", 0),
("Çoğu telefonda kızılötesi ışık, mor-beyazımsı bir ışık olarak görünür.", "Ekranda mor-beyazımsı ışık.", f"Telefon ekranının yakın planı: {KUM} ucunda parlak, mor-beyazımsı bir ışık noktası görünüyor; çevresi hafif ışıltılı.", 0),
("Bazı telefonlarda bu ışığı süzen bir filtre var.", "Filtreli telefon: ışık görünmüyor.", f"Telefon ekranı yakın plan: {KUM} ucu görünüyor ama ışık yok; kamera lensinin önünde küçük bir «filtre» etiketi, ekranda yalnızca koyu uç.", 0),
("Hiç görünmüyorsa başka bir telefonla dene.", "Başka telefon: ışık görünüyor.", f"Yan yana iki telefon, aynı {KUM} ucuna doğrultulmuş; soldaki ekranda ışık yok, sağdakinde mor-beyazımsı ışık parlıyor.", 0),
("Işık parlaksa kumanda iyi.", "Parlak ışık: kumanda iyi.", f"Telefon ekranında parlak mor-beyazımsı ışık; yanında yeşil onay işareti ve {KUM}.", 0),
("Sorun televizyonda ya da yöneltme açısındadır.", "Sorun başka yerde: yönelme.", f"Oturma odası, yandan bakış: {KULL} {KUM} kumandayı televizyon yerine kanepenin köşesine doğrultmuş; kumandadan çıkan ince ışık hattı televizyonu ıskalıyor. {TV}.", 0),
("Işık sönükse ya da yalnızca bazı tuşlarda yoksa", "Sönük ışık ve tuş tuş farklı sonuç.", f"İki panel: solda telefon ekranında çok sönük mor ışık; sağda {KUM} üzerindeki tuş ızgarası, bazı tuşlar için yanan, diğerleri için sönük küçük ışık ikonları.", 1),
("pil yorulmuştur veya tuşun altındaki pedin iletkenliği aşınmıştır.", "İki olası neden.", f"İki panel: solda yorgun {PIL}; sağda kumanda tuşunun lastik pedinin kesiti, altındaki siyah iletken noktacık aşınmış, yıpranmış. Temsili kesit.", 1),
("Bunların hiçbiri pili şarj etmiyor.", "Hile pili doldurmuyor.", f"{PIL} yanında gösterge: seviye aynı; üzerinde çarpılı şimşek simgesi, «şarj yok» etiketi.", 0),
("Çevirmek ya da dinlendirmek ona yalnızca biraz zaman kazandırır.", "Biraz zaman: küçük kum saati.", f"Küçük bir kum saati ve yanında yorgun {PIL}; kum saatinin yalnızca üst kısmında az kum akıyor. «biraz zaman» etiketi.", 0),
("Aynı tuşa üçüncü kez basmak zorunda kalıyorsan", "Üçüncü basış: sabır tükeniyor.", f"Yakın plan: başparmak {KUM} aynı tuşa basıyor; üç halka ve «3» rakamı. Arkada bulanık, kapalı televizyon.", 0),
("sıradaki iş bellidir: yeni pil.", "Çözüm: yeni pil.", f"Bir el yeni, parlak iki {PIL} tutuyor; yanında açık pil bölmeli {KUM}.", 0),
("Yenisini takmadan önce uçlara bir bak.", "Takmadan önce uçlara bak.", f"Yakın plan: açık pil bölmeli {KUM} üstünde bir büyüteç, yay ve pil yuvasının uçlarına bakıyor.", 0),
("Temiz, parlak ve kristalsiz olmalı.", "Final: temiz uçlar.", "Yakın plan: parlak, temiz metal yay ve pil ucu; yanında üç hardal sarısı onay işareti (temiz, parlak, kristalsiz) ve küçük ışıltılar. Sade, temiz son kare.", 0),
]
words = re.findall(r'\S+', T); norm = lambda s: re.sub(r'[^\wçğıöşü«»]', '', s.lower().replace('İ', 'i').replace('I', 'ı'))
nw = [norm(w) for w in words]
# paragraf sonlarında ek duraklama için kelime indeksi → zaman
pause_after = []; idx = 0
for para in re.split(r'\n\s*\n', T.strip()):
    idx += len(para.split()); pause_after.append(idx)
RATE = 2.12
def tm(i): return i / RATE + .30 * sum(1 for p in pause_after if p <= i)
pos = 0; plan = []
for k, (q, isi, pr, tem) in enumerate(S):
    qs = [norm(x) for x in q.split()]; j = None
    for i in range(pos, len(nw) - len(qs) + 1):
        if nw[i:i + len(qs)] == qs: j = i; break
    assert j is not None, ("EŞLEŞMEDİ", k + 1, q)
    plan.append(dict(sahne=k + 1, baslangic=q, **{"is": isi}, prompt=pr + (" Temsili çizimdir." if tem else "") + " " + STIL + ".", temsili=bool(tem), _i=j)); pos = j
dur = tm(len(words)) + .6
for k, p in enumerate(plan):
    p['baslangic_sn'] = round(tm(p.pop('_i')), 2); p['bitis_sn'] = round(tm(plan[k + 1]['_i']) if k + 1 < len(plan) else dur, 2)
plan[0]['baslangic_sn'] = 0.0
json.dump(plan, open('plan.json', 'w'), ensure_ascii=False, indent=1)
fm = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
md = ["# Görsel plan — Bitti Dediğin Pil Kumandayı Neden Bir Kez Daha Çalıştırır?", "",
      f"Biçim: yatay 16:9 · {len(plan)} sahne · süreler **TASLAK** (≈2,12 kelime/sn, toplam ≈{fm(dur)}); ses üretilince kelime hizalamasından düzeltilecek.", "",
      "**Kurgu notları:** Stil geçici (düz vektör, kâğıt dokulu, tuvalet videosuyla aynı palet); stil/karakter seçilince güncellenecek. Grafikler, kesitler, mikroskop görüntüleri ve su deposu benzetmesi **temsilidir** (sayı ve birim yok, gerçek ölçüm değil). Sonuç ipucu söz gelmeden açılmıyor: «toparlanma etkisi» ve «temas» ancak ilgili cümlede çıkar. Kapı/insan oranı kuralı burada kumanda-el-vücut oranlarına uygulanır (kumanda el boyunda).", "",
      "**Tekrar eden öğeler (her promptta aynı sözcüklerle):**", f"- {KULL}", f"- {KUM}", f"- {PIL}", f"- {TV}", f"- Stil: {STIL}", "",
      "| No | Başlangıç ifadesi (seslendirmeden) | ≈Zaman | Görüntünün işi |", "|---|---|---|---|"]
for p in plan: md.append(f"| {p['sahne']} | «{p['baslangic']}» | {fm(p['baslangic_sn'])} | {p['is']}{' (temsili)' if p['temsili'] else ''} |")
md += ["", "## Promptlar", ""]
for p in plan: md += [f"**{p['sahne']} · «{p['baslangic']}»**", "", p['prompt'], ""]
open('gorsel_plan.md', 'w').write('\n'.join(md))
print(len(plan), 'sahne; süre ≈', fm(dur), '; son sahne', plan[-1]['baslangic'])
print('ortalama', round(dur / len(plan), 1), 'sn; en kısa', min(p['bitis_sn'] - p['baslangic_sn'] for p in plan), 'en uzun', max(p['bitis_sn'] - p['baslangic_sn'] for p in plan))
