---
title: "Görev Sistemi"
description: "Görevi neden kimse almıyor?"
---

## Görevi neden kimse almıyor?

1. Fiyatını koymak için bir ödül bayrağı dik. Ödüller panelini aç, Ödül Koy'a tıkla, sonra haritada bir kareyi, düşmanı ya da kampı seç. Sikkenin riske değip değmeyeceğine kahramanlar kendileri karar verir; kimin kabul edeceğini ve kalanların neden yanaşmadığını görmek için bayrağı seç.

2. Ödülünüzü henüz kimse üstlenmedi. Her kahramanın neye ihtiyaç duyduğunu ve ne kadar ödülle ikna olacağını görmek için bayrağı seçin.

3. Kurtarma bayrakları muhafız çeker. Şansı kontrol et ve av fermanı çıkar.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Maceraperestler](adventurers.md)  ·  [Düşman Kaleleri](../systems/enemy-buildings.md)  ·  [Savaş Sistemi](../systems/combat.md)

</nav>

**Keşfet** → **Öldür** · Savun · Uyarı · Kurtar

## Görev Türleri

| Tür | Varsayılan Ödül | Tehlike | Şan | Etki |
|-----|-----------------|---------|-----|------|
| **Keşif** | 200a | 0.2 | 0.3 | Maceraperestler hedef konuma gider, yol boyunca savaş sisini dağıtır; bayrak yürüyerek ulaşılabilen bir yere konmalıdır |
| **Öldürme** | 200a | 0.8 | 0.9 | Belirlenmiş bir hedefi (düşman veya Düşman Kalesi) yok eder |
| **Savunma** | 200a | 0.5 | 0.6 | Zamanlayıcı dolana kadar hedef binanın çevresinde devriye gezer |
| **Uyarı** | 50a ücret | — | — | Bir noktayı yasak bölge olarak işaretler: hiç kabul edilmez ve ödeme yapılmaz; 8. seviyenin altındaki kahramanlar çevresindeki 25 karo içindeki her şeyden uzak durur |
| **Kurtar** | — | — | — | Kurtarma bayrakları muhafız çeker. Şansı kontrol et ve av fermanı çıkar. |

### Yerleştirme, artırma ve iptal

- Öldürme görevi bir düşmana veya bir Düşman Kalesine, Savunma görevi ise binalarınızdan birine veya Kaleye yerleştirilmelidir
- Verilmiş bir görevin ödülü +100a veya +500a artırılabilir
- İptal etmek ödülü iade eder; nöbeti başlamış bir Savunma görevi hariç

## Strateji İpuçları

1. **Oyunun başlarında Keşif Görevleri ile başlayın** — düşmanları ve kaynakları bulmak için savaş sisini dağıtmanız gerekir
2. **Düşman Kaleleri yakınına Öldürme Görevleri yerleştirin** — maceraperestleri tehditleri yok etmeye yönlendirin
3. **Önemli binaların yakınına Savunma Görevleri yerleştirin** — bunları diğer maceracılar alır; Muhafızlar zaten orada devriye gezer
4. **Ödülleri maceraperest kişiliğine göre ayarlayın** — her görev için fazla ödeme yapmanız gerekmez

## Maceraperestler Görevleri Nasıl Seçer

Maceraperestler **kişiliklerine** ve **görev özelliklerine** göre çekicilik hesaplar:

- **Ödül**, kahramanın açgözlülüğüyle tartılır
- **Şan**, şeref isteğiyle tartılır
- **Tehlike**, temkiniyle tartılır ve eksiltir
- **Keşif bonusu**, merakıyla tartılır
- **Mesafe**, eksiltir
- **Düşük can**, eksiltir

Ödüller ve mesafe maceraperestin seviyesine göre ölçeklenir ve bazı görevler doğrudan reddedilir (seviye × 20 altından düşük bir ödül, bir Uyarı işareti veya 8. seviyenin altındaki kahramanlar için bir uyarı bölgesi içindeki görev). Her parçanın nasıl sayıldığı [Maceraperestler](adventurers.md) sayfasındadır.

:::tip[Pratik İpuçları]
- **Kolcular** yüksek meraka sahiptir ve Keşif Görevleri için en uygunudur
- **Savaşçılar** yüksek şerefe sahiptir ve Öldürme Görevleri için en uygunudur
- **Muhafızlar** asla görev almaz: binalarınızın çevresinde devriye gezer ve saldırıya uğrayan binaya koşarlar
- Ödülü artırmak isteksiz maceraperestleri bir görevi kabul etmeye ikna edebilir
:::

## Savunma Görevi Mekanikleri

Savunma Görevleri, maceraperestlerin hedefin yakınında **sürekli devriye gezmesini** gerektirir:

| Ayar | Değer |
|------|-------|
| Gerekli devriye süresi | 12 saniye |

Bir Savunma Görevini kabul ettikten sonra maceraperest hedefin yakınında ileri geri devriye gezer. Yeterli devriye süresi biriktiğinde görev tamamlanır: nöbet yerindeki kahramanlar ödülü paylaşır ve nöbet sırasında bir düşman görüş alanına girdiyse her biri 25 XP kazanır.

## Öldürme Görevi Mekanikleri

Öldürme Görevleri **belirli bir hedef** belirler:

- Belirli bir düşman olabilir
- Bir Düşman Kalesi olabilir

Hedef yok edildiğinde görev otomatik olarak tamamlanır. Görevi kabul eden maceraperestler hedefin konumuna gitmeyi öncelikli olarak hedefler.

- Ödül, hedefin 20 karo çevresindeki, görevi üstlenmiş kahramanlar arasında eşit olarak bölünür ve her biri 30 XP kazanır; hiçbir özellik ödülü artırmaz
- Bir Düşman Kalesine karşı maceraperestler önce Kale tarafında yaklaşık 22 karo uzakta toplanır ve (kalenin büyüklüğüne göre) 2–5 tanesi vardığında ya da ilk maceraperest ödülü aldıktan 24 saniye sonra birlikte saldırır

## Ödül kuralları

Ödül, asıldığı andan itibaren ilanın içinde durur:

- **Süre**: bir ödül 1, 3 veya 5 dakikalık süreyle asılabilir. Süre dolunca ödenmemiş ödül hazineye döner.
- **İadeler**: iptal etmek ödülü geri verir; nöbeti başlamış bir savunma ödülü hariç. Hedefi ortadan kalkan ve ödenecek kimsesi olmayan ödül de geri döner. Bir bayrak haritadaki sağ tık menüsünden ya da seçildiğinde kendi panelindeki düğmeyle kaldırılır; ikisi de neyin geri geldiğini söyler. İptal edilen bir ödüle kahramanlar zaten yürüyorsa, geri gelenin onda biri yol parası olarak onlara eşit paylarla gider.
- **Kime ödenir**: keşif ödülü oraya varan kahramana ödenir; av ödülü, öldürme yerinin yakınındaki üstlenenler arasında eşit paylaşılır; savunma ödülü, nöbet yerindeki üstlenenler arasında paylaşılır. Ölü bir kahramana asla ödeme yapılmaz. İşin yakınında olup son 30 saniyede bir başkasını iyileştiren, koruyan ya da onun yerine duran kahraman da onlarla birlikte pay alır.
- **İtibar emek ister**: altın her zaman ödenir, ama itibar ve deneyim yalnızca asıldığında keşfedilmemiş olan arazi, bir öldürme ya da bir düşmanın görüş alanına girdiği nöbet için verilir.
- **Yoldaşlık**: kahramanlar birinin zaten üstlendiği keşif ödülünü bırakır, paylaşılan ödülü kendi payı olarak sayar ve başkaları katıldıkça bir kaleyi daha az korkutucu bulur.
- **Seferler**: bir kaleye asılan av ödülü, ekibi önce şato tarafındaki toplanma noktasında toplar. Yeterli kahraman gelince ya da 24 saniye sonra yola çıkar; yalnız kalan gönüllü kaleye tek başına girmeyi göze alırsa devam eder, yoksa ödülden vazgeçer; toplanma sayısından bir fazla kahraman alır, daha fazlasını almaz; iksiri az olan kahraman alabiliyorsa önce satın alır; tamamı düşen ya da eve dönen ekip yeniden toplanır. Ödül paneli kimlerin toplandığını, diğerlerinin ne kadar bekleneceğini ve tahmini şansı gösterir.
- **Tehlike**: av ödülleri, görülmüş bir kalenin yanındaki keşif ödülleri ve ücretsiz bir kale yürüyüşü, her kahramanın hazırlığına (saldırı, can, iksirler, zırh, ödülü zaten almış kahramanlar ve işin bir handan ya da şatodan ne kadar uzak olduğu) göre tartılır. Cesur kahramanlar temkinlilerden daha kötü şansları kabul eder ve hiçbir ödül tehlikeli bir işi daha güvenli yapmaz. Çekinen bir kahraman fikrini neyin değiştireceğini söyler (alabileceği ya da bulamadığı iksirler, işe daha yakın bir han, ödülde bir kahraman daha) ve bu olunca gider. Ödülü olan bir kahraman ona ulaşan her şeyle savaşır, ama başka bir şeyin peşine düşmeden önce ödüle döner ve şansı çöken tehlikeli işten vazgeçer. Kimsenin ödemediği işler (bir kaleye yürümek ya da onu yağmalamak) bir buçuk kat daha iyi şans ister.
- **Kurtarma**: kurtarma ödülü bir vergi tahsildarına ya da kervana asılır ve onu izler. Ödülü alan kahramanlar yanına yürür ve yanında kalır; refakatçisi varken canavarlardan kaçmayı bırakır ve onlar savaşırken işine devam eder. Yolda 4 saniye boyunca eşlik edildikten sonra şatoda (kervan: ya da ticaret karakolunda) durduğunda ve 8 kare içinde canavar yoksa, ödül yanındaki sahipleri arasında eşit paylaşılır; henüz yola çıkmamış birinin yanında beklemek sayılmaz. Yalnızca yaralıysa ya da bir canavar görüş alanına girdiyse itibar ve deneyim kazandırır; kaybedilirse ödül geri döner. Bir vergi tahsildarına ya da kervana çift tıklamak bu ödülü asar.
- **Asma paneli**: hazinenin şimdi ne ödediğini ve haritayı işaret ederken ödülün neyi hedefleyeceğini gösterir. Bir tıklamanın birkaç şeyi kastedebileceği yerde (öldürme ödülü için bir noktaya üşüşmüş canavarlar, kurtarma ödülü için taşıyıcılar, bir kahramana yönelen büyü için imlecin altındaki birkaç yaralı kahraman) bunların listesi çıkar ve ödül ya da büyü seçilene gider.
- **Bahşedilen ödüller**: bir harita ya da kampanya bölümü taç adına kendiliğinden ödül asabilir; hazineye maliyeti yoktur ve hiçbir şey geri dönmez.

## Sırada ne var?

- [Kahraman gruptan neden ayrıldı?](adventurers.md)
- [Baskınları nasıl durdururum?](../systems/enemy-buildings.md)
- [Geri çekilmek mümkün mü?](../systems/combat.md)
- [Wayward Crown](../index.md)
