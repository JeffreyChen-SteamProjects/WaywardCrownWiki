---
title: "Kahramanlar"
description: "Kahraman gruptan neden ayrıldı?"
---

## Kahraman gruptan neden ayrıldı?

Listeler'i açmak için L'ye bas ve kahramanı seç. Panelinde nereye gittiği, ne kadar yaralı olduğu, nerede kaldığı ve yoldaşlarının kim olduğu yazar.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Ekipman ve Dükkânlar](equipment.md)  ·  [Savaş Sistemi](../systems/combat.md)  ·  [Araştırma ve Yetenekler](../systems/research.md)

</nav>

1. Loncası yıkılan kahraman bir süre şatoda kalır. Sınıfına uygun, boş yeri olan bir lonca kur, yoksa gider. Listeler'deki *Loncasız* filtresi bu kahramanları gösterir.

2. Ayrılmak isteyen kahramanın panelinde nedeni ve kalan süre yazar. *Ayrılmayı düşünüyor* filtresi hepsini listeler.

3. Yan yana savaşan kahramanlar yoldaş olur ve birbirine yardım eder.

## Sınıf Genel Bakışı

<!-- hero-classes:begin (written by tools/hero_docs.py from the game's data; do not edit) -->
İlk altısı her krallığa gelir. Diğerleri ancak kendi şato yollarının binaları varsa gelir.

| Sınıf | Şato yolu | Toplandığı bina | Can | Saldırı | Saldırı menzili | Yetenekler |
|---|---|---|---|---|---|---|
| **Savaşçı** | — | Kışla | 56–120 | GÜÇ | 3 | Güçlü Darbe, Kalkan Duvarı, Berserker, Savaş Lordu, Savaş Narası |
| **Büyücü** | — | Büyücü Kulesi | 20–52 | ZKA | 12 | Ateş Oku, Mana Kalkanı, Zincir Şimşek, Baş Büyücü, Ateş Kasırgası |
| **Kolcu** | — | Kolcu Kulübesi | 36–80 | ÇVK | 11 | Hassas Atış, Kaçınma, Çoklu Atış, Kartal Gözü, Rüzgâr Kıran |
| **Muhafız** | — | Muhafız Mevzisi | 40–96 | GÜÇ | 3 | Teyakkuz, Tahkim, Kışkırtma, Kale, Yakın Koruma |
| **İnşaatçı** | — | İnşaatçılar Loncası | 24–56 | — | 3 | Hızlı Onarım, Takviye, Usta Zanaat, Mimar, Acil Onarım |
| **Hırsız** | — | Hırsızlar Loncası | 28–64 | ÇVK | 3 | Sırttan Bıçaklama, Kaçınma, Yankesici, Gölge Dansı, Sıvışma |
| **Kalkan Şövalyesi** | Koruyucu | Burç | 72–136 | GÜÇ | 3 | Teyakkuz, Kalkan Duvarı, Kışkırtma, Kale, Yemin Kalkanı, Vekil Yemini, İmdada Koşu |
| **Hospitalye** | Koruyucu | Sığınak Tapınağı | 40–80 | ZKA | 3 | Teyakkuz, Mana Kalkanı, Tahkim, Kale, Şifa Duası |
| **İz Sürücü** | Yaban | Yaban Kampı | 40–84 | ÇVK | 11 | Hassas Atış, Kaçınma, Çoklu Atış, Kartal Gözü, Avcı İşareti |
| **Hayvan Bekçisi** | Yaban | Hayvan Ocağı | 52–108 | GÜÇ | 3 | Güçlü Darbe, Kaçınma, Berserker, Kartal Gözü, Şahin Vuruşu, İz Sürme, Yoldaş Hayvan, Yoldaş Siperi, Şifalı Ot Yardımı |
| **Mezar Şövalyesi** | Ölümsüz | Kemiklik | 76–140 | GÜÇ | 3 | Güçlü Darbe, Kalkan Duvarı, Berserker, Savaş Lordu, Kemik Zırh |
| **Ölüm Büyücüsü** | Ölümsüz | Kripta | 32–72 | ZKA | 3 | Ateş Oku, Mana Kalkanı, Zincir Şimşek, Baş Büyücü, Solduran Mühür, Kemik Muhafız, Ruh Borcu |
| **Mareşal** | Düzen | Zabıta Konağı | 64–124 | GÜÇ | 3 | Teyakkuz, Kalkan Duvarı, Kışkırtma, Savaş Lordu, Kuşatma Düzeni, Toplanma Emri, Alarm Devriyesi |
| **Yol Bekçisi** | Düzen | Geçiş Karakolu | 44–92 | ÇVK | 10 | Hassas Atış, Kaçınma, Çoklu Atış, Kartal Gözü, Kervan Muhafızı |
| **Yeminli Savaşçı** | Yiğitlik | Savaş Salonu | 68–132 | GÜÇ | 3 | Güçlü Darbe, Kaçınma, Berserker, Savaş Lordu, Yaran Darbe, Surlara Hücum, Kan Çılgınlığı |
| **Sancaktar** | Yiğitlik | Levazım Deposu | 56–112 | GÜÇ | 3 | Güçlü Darbe, Kalkan Duvarı, Kışkırtma, Savaş Lordu, Yılmaz Nara |
| **Büyü Kılıcı** | Gizem | Akademi | 48–100 | ZKA | 3 | Ateş Oku, Kaçınma, Zincir Şimşek, Baş Büyücü, Yaran Işık, Faz Adımı, Rün Karşılığı |
| **Tılsım Ustası** | Gizem | Tınlayan Kule | 32–70 | ZKA | 11 | Ateş Oku, Mana Kalkanı, Zincir Şimşek, Baş Büyücü, Rün Koruması |
| **Refakatçi** | Ticaret | Tüccar Loncası | 64–120 | GÜÇ | 3 | Teyakkuz, Kalkan Duvarı, Kışkırtma, Kale, Yük Muhafızı, Cebri Yürüyüş, Kafile Görevi |
| **Kervancı** | Ticaret | Kervan Deposu | 44–92 | ÇVK | 3 | Hassas Atış, Kaçınma, Çoklu Atış, Kartal Gözü, Yol İşareti |
| **Engizitör** | Zorbalık | Mahkeme | 52–104 | ZKA | 3 | Ateş Oku, Mana Kalkanı, Kışkırtma, Baş Büyücü, Dehşet Damgası, Demir Yemin |
| **İnfazcı** | Zorbalık | Haraç Dairesi | 72–136 | GÜÇ | 3 | Güçlü Darbe, Kalkan Duvarı, Berserker, Savaş Lordu, Zincir Hükmü |
| **Simyacı** | — | Simyacılar Loncası | 36–68 | ZKA | 8 | Ölçülü İğneler, Saha Önlüğü, Hassas Karışım, Damıtma Ustası, Saha Simyası |
| **Cüce** | — | Cüce Salonu | 72–120 | GÜÇ | 3 | Taştan Doğan, Demir Sakal, Çekiç Ritmi, Dağın Yüreği, Yer Yaran, Taş Deri |
| **Druid** | — | Druid Korusu | 44–76 | ZKA | 8 | Kabuk Beden, Yaban Dinçliği, Yaprak Fırtınası, Ormanın Yüreği, Dolanan Kökler, Yenilenme, Diken Patlaması |
<!-- hero-classes:end -->

## Ayrıntılı İstatistikler

| Sınıf | CP | GÜÇ | ÇVK | ZKA | ŞNS |
| --- | --- | --- | --- | --- | --- |
| Savaşçı | 56–120 | 2–6 | 1–3 | 1–2 | 1–3 |
| Büyücü | 20–52 | 1–1 | 1–2 | 3–7 | 1–4 |
| Kolcu | 36–80 | 1–4 | 2–5 | 1–3 | 1–4 |
| Muhafız | 40–96 | 1–3 | 1–2 | 1–2 | 1–2 |
| İnşaatçı | 24–56 | 1–2 | 1–4 | 1–2 | 1–3 |
| Hırsız | 28–64 | 1–3 | 2–6 | 1–3 | 2–5 |
| Kalkan Şövalyesi | 72–136 | 2–5 | 1–2 | 1–2 | 1–2 |
| Hospitalye | 40–80 | 1–3 | 1–3 | 2–5 | 1–3 |
| İz Sürücü | 40–84 | 1–4 | 3–6 | 1–3 | 1–4 |
| Hayvan Bekçisi | 52–108 | 2–5 | 2–4 | 1–2 | 1–3 |
| Mezar Şövalyesi | 76–140 | 3–6 | 1–3 | 1–2 | 1–3 |
| Ölüm Büyücüsü | 32–72 | 1–2 | 1–3 | 3–6 | 1–3 |
| Mareşal | 64–124 | 2–5 | 1–3 | 1–3 | 1–3 |
| Yol Bekçisi | 44–92 | 2–4 | 2–5 | 1–3 | 1–3 |
| Yeminli Savaşçı | 68–132 | 3–6 | 1–3 | 1–2 | 1–3 |
| Sancaktar | 56–112 | 2–5 | 2–4 | 1–3 | 1–3 |
| Büyü Kılıcı | 48–100 | 2–4 | 2–4 | 2–5 | 1–3 |
| Tılsım Ustası | 32–70 | 1–2 | 1–3 | 3–6 | 1–4 |
| Refakatçi | 64–120 | 2–5 | 1–3 | 1–2 | 1–3 |
| Kervancı | 44–92 | 2–4 | 2–5 | 1–3 | 2–4 |
| Engizitör | 52–104 | 2–4 | 1–3 | 2–5 | 1–3 |
| İnfazcı | 72–136 | 3–6 | 1–3 | 1–2 | 1–3 |
| Simyacı | 36–68 | 1–2 | 2–4 | 3–5 | 1–3 |
| Cüce | 72–120 | 2–4 | 1–2 | 1–2 | 1–3 |
| Druid | 44–76 | 1–2 | 2–3 | 2–5 | 1–3 |

## Kişilik Sistemi

Her kahramanın 0,0 ile 1,0 arasında dört değeri vardır. Hangi ödülü alacağı bunlara bağlıdır:

| Özellik | Yükseldikçe |
|---------|-------------|
| **Açgözlülük** | Paraya daha çok önem verir |
| **Güvenlik** | Tehlikeden daha çok kaçınır |
| **Şan** | Savaşmayı daha çok sever |
| **Merak** | Keşfetmeyi daha çok sever |

Kahramanın ayrıntılarında her biri bir sözcükle yazar: 0,35'in altı **düşük**, 0,7'ye kadar **orta**, 0,7 ve üstü **yüksek**.

**Kahraman bir ödüle nasıl puan verir**:

- Para: her 60 altın 1 puandır, açgözlülükle çarpılır. 2. seviyeden itibaren seviye × 0,6'ya bölünür.
- Şan, şan isteğiyle çarpılıp eklenir. Tehlike, güvenlikle çarpılıp çıkarılır.
- Keşfet ödülü 0,3 × merak kadar fazla puan alır. İtibarın da biraz ekler.
- Mesafe puan düşürür, seviye yükseldikçe daha az.
- Can %40'ın altındaysa tehlike iki kez daha sayılır.
- Kahraman en yüksek puanlı ödülü alır, puan 0,1'den yüksekse.

Bunları hep reddeder:

- **Uyarı** bayraklarını. 8. seviyenin altındaysa o bölgenin içindeki her ödülü.
- **Seviye × 10** altından az ödülleri.
- Muhafızlar hiç ödül almaz. Kasabada devriye gezerler.

## Durum Sistemi

Kahramanın ayrıntılarında ne yaptığı yazar: **Boşta**, **Ödüle gidiyor**, **Keşfediyor**, **Devriyede**, **Onarıyor** (yalnızca İnşaatçılar), **Savaşıyor**, **Dönüyor** ya da **Dinleniyor**.

## Konaklama Sistemi

- Canı azalan kahraman, boş yatağı olan en yakın yerde dinlenir: kendi loncası, bir Han ya da bir Yaban Kampı.
- İki yer neredeyse aynı uzaklıktaysa kendi loncasına gider (8 kare daha yakın sayılır). Canını kurtarmak için kaçan kahraman en yakın yere gider.
- Şato yalnızca loncası olmayan kahramanları alır. Loncası doluysa kahraman orada yatak bekler.
- Kahraman **Dinleniyor** durumundayken haritada değildir ve zarar görmez. Canı dolunca çıkar.
- Her binada **3** yatak vardır. Handa 1. seviyenin üstündeki her seviye için bir yatak daha olur.
- Bina yıkılırsa içindeki herkes haritaya geri çıkar.

## Seviye Atlama Sistemi

| Öğe | Açıklama |
|-----|----------|
| En yüksek seviye | 20 |
| Sonraki seviye için TP | 1. seviyede 40, sonra her seviyede 1,6 katı (2. seviyede 64, 3. seviyede yaklaşık 102) |
| Her vuruş | Öldürme TP'sinin 1/5'i |
| Öldürme | Son darbeyi vuran kahraman altının ve TP'nin %60'ını alır. Kalanı en çok 3 yardımcı bölüşür |
| Ödül | Keşfet 15 TP, Savun 25 TP, Öldür 30 TP |

- Yardımcı, 6 kare içinde savaşan kahramandır. 10 kare içinde olup son 30 saniyede birini iyileştiren ya da ona kalkan veren de sayılır. Yardımcı yoksa hepsi öldürene kalır.
- Yeni seviye, sınıfın iki ana niteliğini ve canını yükseltir.

**Yetenek ağacı**:

- Her yeteneğin öğrenildiği bir seviye vardır. Bazıları önce başka bir yetenek ister. Kahraman öğrenebildiği her yeteneği kendisi öğrenir.
- Kahraman panelinde öğrenilen yetenekler kalın yazılır. Diğerleri gridir ve geleceği seviye yanında yazar.
- (etkin) yazan yetenekleri kahraman kendisi kullanır. Diğerleri hep çalışır.
- Kahramanlar sınıflarının bütün etkin yeteneklerini 1. seviyeden itibaren kullanabilir. Başta %50, 4. seviyeden itibaren %75, 7. seviyeden itibaren tam güçle çalışırlar. Bekleme süresi değişmez.

## İtibar harcamak

Sol üstteki levhada harcayabileceğin itibar ve kademen yazar. Kademe, bugüne kadar kazandığın bütün itibara bağlıdır, harcamak onu düşürmez.

| Ne | Bedel | Ne yapar |
|----|-------|----------|
| **Kıdemli kahraman çağır** | 40 itibar | Bir kahraman hemen loncaya katılır, en iyi kahramanından 2 seviye düşük olur (3–10. seviye). Loncada boş yer olmalı. |
| **Sıradaki kahramanın özelliğini seç** | 20 itibar | Loncaya sıradaki gelecek kahraman için 3 özellikten birini seçersin. Seçene kadar lonca kimseyi almaz. |
| **Kraliyet çağrısı** | 15 itibar | Bu ödülü bitene kadar daha çok kahraman ister. Her ödülde bir kez. Çok tehlikeliyse ya da az ödüyorsa yine reddederler. |
| **Dirilt** | 25 itibar + 500 altın | Ölen bir kahramanı her zamanki altının yarısına geri getirir. |

Düğmeyi görmek için loncayı, ödülü ya da ölen kahramanı seç. Düğme griyse neyin eksik olduğu yazar. Düğmeler 15 itibar kazandıktan sonra çıkar. İtibarla alabileceğin her şey Krallık sayfasında listelenir.

## Kahramanların kendi yaşamı

İşi olmayan kahraman kendine en uygun olanı seçer: bir ödül, kasabada bir iş ya da keşif.

### Kasabadaki işler

- Kahramanlar demirciden daha iyi ekipman, pazardan iksir alır, kütüphanede çalışır. Yaralı ya da yorgunsa eve döner.
- Handa 15 altına dinlenirler. Çeşme ve bahçe ücretsizdir. Görünürde canavar varken ya da bilinen bir in ayaktayken eğlenmeye gitmezler.
- Kahraman başladığı yolu bitirir. Yalnızca keşfi, 30 saniye sonra, açıkça daha iyi bir şey için bırakır. Ağır yaralıysa önce dinlenmeye gider.

### Av ve kaleler

- Gözü pek kahraman her seviyede bilinen bir kaleye kendiliğinden saldırır. Her kahraman kale soyabilir, en çok da hırsızlar.
- Ödül yokken bunu yalnızca açıkça daha güçlülerse yaparlar. Denk bir dövüş için ödül koyman gerekir.
- Bilinen bir ine saldırmak istemeyen kahraman, çevresindeki canavarları avlar.
- Kahramanlar bir canavarın son görüldüğü yerde üç dakika avlanır ya da sen oranın boş olduğunu görene kadar.

### Bir ekibe yardım

- İyileştiren, kalkan veren, yüreklendiren ya da başkasının yerine darbe alan kahramanlar, işleri yokken bir ekibi izler.
- 30 kare içinde, bir ödüle ya da ine giden veya savaşan en yakın kahramanı seçerler.
- Ekip ölünce, durunca ya da eve dönünce, kendileri yaralanınca ya da 2 dakika sonra ayrılırlar.

### Hafıza

Kahraman bazı şeyleri birkaç dakika unutmaz. Panelinde yazar.

- Loncası saldırıya uğradıysa Savun ödülleri onun için %30 daha değerlidir.
- Ağır yaralıyken bir kahraman ona yardım ettiyse ya da onunla bir ödülü bölüştüyse, o kahramanın aldığı ödülleri daha çok sever.
- Ağır yaralı eve kaçtıysa ya da böyle bir kahramanın düştüğünü gördüyse, o yerin 12 kare yakınında daha iyi şans ister.

### Loncası giden kahraman

- Loncası yıkılan kahraman, sınıfını toplayan ve yeri olan en yakın binaya taşınır. Yeniden kurduğun lonca da olur.
- O zamana kadar şatoda kalır: şatonun her seviyesi için 3 kahraman 5 dakika, fazlası 100 saniye.
- Süre dolunca üstündeki her şeyle gider. Günlük seni önceden uyarır, panelinde geri sayım vardır.

### Her sınıf neyi sever

- Savaşçılar ağır yaralanana kadar savaşır ve kalelere saldırmayı sever.
- Büyücüler kasabanın yakınında kalır, erken çekilir ve çalışmayı sever.
- Kolcular uzağa gider ve Keşfet ödüllerini sever.
- Hırsızlar en çok ödeyen ödülü alır ve kaleleri soyar.
- Muhafızlar ve İnşaatçılar kasabada kalır.
- Her kahraman biraz farklıdır. Eğilimleri panelinde yazar. Gözü pek ve meraklı bir kahraman şatodan daha uzağa gider.
- Kahramanlar önce kendi menzillerindeki bilinmeyen yerleri keşfeder, sonra biraz daha uzağa gider.

### Karşılık vermek

- Bir canavar kahramana vurursa kahraman her şeyi bırakıp o canavarın peşine düşer. Kaçındığı darbe de sayılır. Canavar görünmeyen bir yerden ateş ettiyse bile oraya yürür.
- Bütün sınıflar bunu yapar. İnşaatçılar yalnızca bu durumda dövüşür.
- Canavar ölünce, gözden kaybolunca ya da kahraman kaçmaya karar verince biter. Eve ya da dinlenmeye giden kahraman karşılık vermez.
- Kahramana vuran canavar 10 saniye haritada görünür.

### Öfke

- Yaralı kahraman öfkelenebilir. Yine iksir içer ama artık geri çekilmez. Kişiliği, canavarların hızı ve kaçış yolu bunu etkiler.
- Krallık sayfasındaki, acemileri koruyan ferman varken acemiler daha seyrek öfkelenir.
- Kahramanlar kendi loncaları saldırı altındayken de geri çekilmez.

### Kahraman panelini okumak

- Açık her ödül için kahramanın neden istemediği ve hangi ödüle razı olacağı yazar. Ödülün panelinde ikna edilmesi en kolay kahramanlar başta durur.
- En altta kahramanın son sekiz işi vardır: ekipman, çalışma, ödüller ve aldığı para, ona kimin yardım ettiği ve ne zaman eve kaçtığı.

## Kahramanlar ve taraflar

- Asiler, hainler ve insan casuslar, senin kahramanlarınla aynı sınıflara, yeteneklere, ekipmana ve iksirlere sahiptir. Kendi loncalarının altınını ve ikmalini kullanır, hâlâ ayakta olan bir kampta dinlenirler.
- Hain, adını ve geçmişini korur. Henüz bulmadığın casusun tarafı bilinmiyor diye görünür.
- Yabancı kahramanlar senin araştırmalarını ve lonca yerlerini kullanmaz.

**Boz ayı · Av şahini**: Hayvan Bekçisi bir tazı çağırır. 8. seviyeden itibaren menzilli düşmanlara karşı şahin, ağır zırha ya da üçlü bir sürüye karşı ayı, diğer durumlarda tazı çağırır. Hayvanlar onu yürüyerek izler, ganimet bırakmaz ve sonraki bölüme geçmez.

### Kalıcı yoldaşlar

- Tehlikeli canavarlarla birlikte savaşan kahramanlar silah arkadaşı olur.
- Ölmek üzere olan kahraman onu kimin iyileştirdiğini, kimin kalkan verdiğini ya da yerine darbe aldığını unutmaz.
- Yetenekleri birbirine uyan ve sık sık birlikte çalışan kahramanlar ortak olur.
- Her kahramanın en çok üç yoldaşı olur. Kayıtlarda ve kahramanları sonraki bölüme taşıyan kampanyalarda korunurlar.
- İkisi artık birlikte çalışmıyorsa zayıf bağlar silinir. Ölüm ya da ayrılık bağı bitirir.
- Yakında durmak ya da ganimet bölüşmek sayılmaz. Yoldaşlar saldırı ya da zırh vermez.

### Yoldaş davetleri

- Bir kale ödülünü alan kahraman, yakındaki boşta olan en çok üç yoldaşını davet edebilir. Dinlenen, savaşan, birini kurtaran ya da işi olan kahramanlar davet edilmez.
- Her biri kendi canına, ikmaline, tehlikeye, yola ve ödülden alacağı paya bakıp karar verir. Reddetmek bağı bozmaz.
- Davet, süresi dolana kadar ekipte bir yer tutar. Başka kahramanlar yine katılabilir.
- Yeni bir kampanya bölümünde açık davetler silinir, yoldaşlar kalır.

### Yoldaki yoldaşlar

- Bir kaleye giderken kahraman geride kalan yoldaşını bir kez bekleyebilir, en çok sekiz saniye ve güvenliyse.
- Başkalarına yardım eden kahramanlar, güvenle ulaşabiliyorlarsa önce yoldaşlarına gider.
- Yoldaşını kaybeden kahraman bir süre o yerin yakınında daha dikkatli olur.

### Yoldaşları anlamak

- Kahraman panelinde en çok üç yoldaş, nereden tanıştıkları ve nerede oldukları yazar. Yaşayan birini bulmak için adına tıkla.
- Ödülün panelinde kimin davet edildiği, ne cevap verdiği, nedeni ve kalan süre yazar.
- Kurtarmalar, birlikte yapılan işler ve kayıplar Kronik'e yazılır.

<!-- BEGIN COMBAT PAIRINGS -->
### Savaş birleşimleri

Her deneme sekiz Sv.8 kahraman ve 7000 altınlık bütçeyle başlar. Binalar, gerekli yükseltmeler, araştırmalar, sınırlı simya veya hücum ikmali, kahraman başına bir iksir ve 200 altın buna dahildir. Kalanı hazinededir. Kahramanlar kendileri yürür ve yetenek kullanır; onları binalar ve ödüllerle yönlendir. Düşmanlar en az Kıdemli olur ve görünmeyen uzak bir yerden gelir. Süre sınırı 20 dakikadır.

#### Kalkan dayanıklılığı

Kalkan ve iyileştirme yetmez. Ağır zırhı kırmak için hasar da gerekir.

| # | Kahramanlar | Binalar | Araştırma | Sermaye | Süre (sn) | Yaşayan | Hasar/sn | Şifa / kalkan emişi |
|---|---|---|---|---|---|---|---|---|
| 1 | Kalkan Şövalyesi ×2, Hospitalye ×2, Kolcu ×2, Büyücü ×2 | Burç, Sığınak Tapınağı, Büyücü Kulesi | Kalkan örgüsü, Şifa disiplini | 7000 | 80.6–122 | 8 | 33.42–46.49 | 77 / 66, 0 / 90 |
| 2 | Savaşçı ×2, Büyücü ×2, Kolcu ×4 | Kışla, Büyücü Kulesi, Kolcu Kulübesi | Savaş Taktikleri, Arkan Yakınlık | 7000 | 80–174.6 | 8 | 26.49–49.59 | 0 / 0, 0 / 0 |

#### Zehir kontrolü

Zehir, parayla aldığın şişeleri harcar. Arınan veya dağınık düşmanlara karşı zayıftır.

| # | Kahramanlar | Binalar | Araştırma | Sermaye | Süre (sn) | Yaşayan | Hasar/sn | Şifa / kalkan emişi |
|---|---|---|---|---|---|---|---|---|
| 1 | Simyacı ×2, Kalkan Şövalyesi ×2, Hospitalye ×2, Kolcu ×2 | Simyacılar Loncası, Burç, Sığınak Tapınağı, Arınma Sunağı | Aşındırıcı reaktifler, Kalkan örgüsü, Arındırma menzili | 7000 | 84–134 | 8 | 25.01–35.1 | 0 / 67, 62 / 49 |
| 2 | Büyücü ×3, Kolcu ×3, Savaşçı ×2 | Büyücü Kulesi, Kolcu Kulübesi, Arınma Sunağı | Arkan Yakınlık, Keskin Gözler, Arındırma menzili | 7000 | 92.6–104.6 | 8 | 29.16–31.97 | 0 / 0, 0 / 0 |

#### Menzilli kuleler

Kuleler yalnızca yakınını korur. Avcılar ve Lağımcılar korumasız arka hatta saldırır.

| # | Kahramanlar | Binalar | Araştırma | Sermaye | Süre (sn) | Yaşayan | Hasar/sn | Şifa / kalkan emişi |
|---|---|---|---|---|---|---|---|---|
| 1 | Muhafız ×2, Kolcu ×4, Yol Bekçisi ×2 | Muhafız Mevzisi, Kolcu Kulübesi, Geçiş Karakolu, Ok Kulesi, Ok Kulesi, Ayaz Kulesi, İşaret Ateşi | Don kafesi, İşaret mercekleri, Keskin Gözler | 7000 | 60.6–74 | 8 | 18.57–22.28 | 0 / 19, 0 / 0 |
| 2 | Savaşçı ×3, Büyücü ×2, Kolcu ×3 | Kışla, Büyücü Kulesi, Ok Kulesi, Ayaz Kulesi | Savaş Taktikleri, Don kafesi | 7000 | 72.6–86 | 8 | 17.79–23.28 | 0 / 0, 0 / 0 |

#### Hayvanlı sefer

Hayvanlar için bekçinin hayatta olması gerekir. Sağlam bir ön hat onları yavaşlatır.

| # | Kahramanlar | Binalar | Araştırma | Sermaye | Süre (sn) | Yaşayan | Hasar/sn | Şifa / kalkan emişi |
|---|---|---|---|---|---|---|---|---|
| 1 | Hayvan Bekçisi ×3, İz Sürücü ×3, Kolcu ×2 | Hayvan Ocağı, Yaban Kampı, Kolcu Kulübesi | Sürü eğitimi, Bekçi savunması, İsabetli uçuş | 7000 | 64–74 | 8 | 34.32–35.44 | 0 / 0, 0 / 0 |
| 2 | Savaşçı ×2, Kolcu ×3, Büyücü ×3 | Kışla, Kolcu Kulübesi, Büyücü Kulesi | Keskin Gözler, Savaş Taktikleri | 7000 | 64–72.6 | 8 | 30.34–32.45 | 0 / 0, 0 / 0 |

#### Yakın dövüş akını

Hızlı yakın dövüş hücumu, zehir bulutlarından ve dört yandan gelen atışlardan çok hasar alır.

| # | Kahramanlar | Binalar | Araştırma | Sermaye | Süre (sn) | Yaşayan | Hasar/sn | Şifa / kalkan emişi |
|---|---|---|---|---|---|---|---|---|
| 1 | Yeminli Savaşçı ×4, Sancaktar ×2, Kolcu ×2 | Savaş Salonu, Levazım Deposu, Kolcu Kulübesi | Kan yemini, Sancak muhafızı | 7000 | 58–66 | 8 | 18.27–22.66 | 0 / 0, 0 / 0 |
| 2 | Savaşçı ×4, Büyücü ×2, Kolcu ×2 | Kışla, Büyücü Kulesi, Kolcu Kulübesi | Savaş Taktikleri, Demir Deri | 7000 | 58.6–62 | 8 | 19.45–21.06 | 0 / 0, 0 / 0 |

#### Kuşatma yarma

Hücum ikmali sınırlıdır. Onu koru ve takviye gelmeden ini yık.

| # | Kahramanlar | Binalar | Araştırma | Sermaye | Süre (sn) | Yaşayan | Hasar/sn | Şifa / kalkan emişi |
|---|---|---|---|---|---|---|---|---|
| 1 | Sancaktar ×2, Yeminli Savaşçı ×2, Kolcu ×4 | Levazım Deposu, Savaş Salonu, Kolcu Kulübesi | Kuşatma ikmali, Kan yemini | 7000 | 98–102 | 8 | 46.89–46.99 | 0 / 0, 0 / 0 |
| 2 | Kolcu ×4, Savaşçı ×2, Büyücü ×2 | Kolcu Kulübesi, Kışla, Büyücü Kulesi | Keskin Gözler, Savaş Taktikleri | 7000 | 94–96.6 | 8 | 46.39–48.23 | 0 / 0, 0 / 0 |

<!-- END COMBAT PAIRINGS -->

## Sırada ne var?

- [Gelir hazineye ne zaman ulaşır?](equipment.md)
- [Geri çekilmek mümkün mü?](../systems/combat.md)
- [Araştırmayı nereden satın alırım?](../systems/research.md)
- [Wayward Crown](../index.md)
