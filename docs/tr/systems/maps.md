---
title: "Haritalar ve Arazi"
description: "Hedefe neden ulaşılamıyor?"
---

## Hedefe neden ulaşılamıyor?

1. Kamera: kaydırmak için sağ fare tuşunu basılı tutup sürükle. Yakınlaştırmak için fare tekerleğini çevir.

2. Karanlık arazi keşfedilmemiştir. Kahramanlar yürüdükçe sisi kaldırır; en uzağa kolcular gider. Açılan arazi haritada kalır, ama canavarlar yalnızca bir kahramanın o an görebildiği yerde görünür.

3. Krallığınız bir in tespit etti. Harita katmanlarını açıp kapatmak için Katmanlar'a (M) tıklayın: bilinen tehditler, ikmal, yoldaki altın, ekip işleri ve büyü menzili.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Binalar](../gameplay/buildings.md)  ·  [Düşman Kaleleri](enemy-buildings.md)  ·  [Harita ve Kampanya Editörleri](../development/editors.md)

</nav>

## arazi işleri

Haritada kareleri işaretle, gerisini doğru işçiler halletsin. Altın işaretlerken ödenir; iş başlamadan iptal edilirse tamamı iade edilir.

Bir iş seç, sonra bir kareye tıkla ya da harita üzerinde sürükle.

| Ad | İşlev |
| --- | --- |
| Yol | Köylüler açık, yapı bulunmayan zemine taş yol döşer. |
| Çimen | Druidler kumu, karı, çamuru, çayırı veya ormanı açık çayırlığa dönüştürür. |
| Ağaç | Druidler ağaç yetiştirir; kare, hareketi yavaşlatan ve görüşü kesen ormana dönüşür. |
| Bitki | Druidler açık araziye kır çiçekleri ve çalılar eker. |
| Dağ | Cüceler açık araziyi yavaş geçilen dağlara yükseltir. Bitişik dağ kareleri birlikte daha da yükselir. |
| Kazı | Cüceler bir tünelin veya işaretli başka bir karenin bitişiğindeki kayayı kazar. İşaretlemek için yer altına geç. |
| Maden | Dağdan altı mevsim boyunca mevsim başına 20 altın çıkar. |
| Tünel | Bir dağ karesinden yol geçir. |
| Geçit savunması | Geçidi döşe. Karakol ve kuleler düşmanı yavaşlatır. İşaret kuleleri menzili, burçlar etkiyi artırır. |
| Asma köprü | 1–4 su karesi için kıyıyı seç. Genel bakıştan yönet, dört mevsim sonra aynı kıyıda onar. |

## Arazi Türleri

| Arazi | Geçilebilir | Hareket Maliyeti | Konumu | Düşman Oluşumu |
|-------|-------------|------------------|-----------------|----------------|
| **Çayırlık** | Evet | 1 | Düz | Dev Sıçan, Haydut, Harpi |
| **Orman** | Evet | 2 | Biraz yüksek | Slime, Zombi, Dev Kurt, Dev Örümcek, Karanlık Tarikatçı |
| **Dağ** | Evet | 3 | Yüksek | Goblin, İskelet, Ejderha, Ork Kabadayı, Goblin Okçu, Trol |
| **Su** | Hayır | -- | Alçak | -- |
| **Kasaba** | Evet | 1 | Düz | -- |
| **Yol** | Evet | 1 | Düz | -- |
| **Bataklık** | Evet | 3 | Biraz çukur | -- |
| **Çöl** | Evet | 2 | Biraz yüksek | Kum Hortlağı |
| **Çamur** | Evet | 2 | Biraz çukur | -- |
| **Kar** | Evet | 1 | Biraz yüksek | Dev Sıçan, Haydut, Harpi |
| **Tepeler** | Evet | 1 | Yüksekçe | Dev Sıçan, Haydut, Harpi |
| **Çorak arazi** | Evet | 2 | Biraz yüksek | Kum Hortlağı |
| **Çiçekli çayır** | Evet | 1 | Düz | Dev Sıçan, Haydut, Harpi |
| **Bozkır** | Evet | 1 | Düz | Dev Sıçan, Haydut, Harpi |

:::tip[Hareket Maliyeti]
Düşük sayılar daha hızlı hareket anlamına gelir. Yol ve Kasaba en düşük hareket maliyetine (1) sahipken, Dağ ve Bataklık en yüksek maliyete (3) sahiptir. Yolları iyi kullanmak maceraperest seyahat verimliliğini büyük ölçüde artırabilir.
:::

## Hazine Sandıkları

| Özellik | Değer |
|---------|-------|
| Başlangıç sayısı | 1000 × 1000 haritada 250, daha küçük haritada orantılı olarak daha az, en az 10 |
| Altın aralığı | 20 ~ 55 altın |
| Konum | Kasaba dışındaki geçilebilir alanlar |

Maceraperestler hazine sandıklarının üzerinden geçtiklerinde otomatik olarak toplarlar. "Hazine Duyusu" araştırma yeteneği ile altın miktarı +%50 artar. Açılmış bir sandık, kapağı arkaya devrik hâlde oyun zamanıyla iki dakika yerinde kalır, sonra kaybolur. İnşaata engel olmaz ve üzerine konan bina onu kaldırır.

## Harita Özellikleri

| Özellik | Değer |
|---------|-------|
| Varsayılan boyut | 1000 x 1000 karo |
| Ayarlanabilir aralık | 250 ~ 1000 karo |

## Harita Oluşturma

Sandbox haritaları her seferinde rastgele yapılır:

1. Arazi yerleştirilir
2. Toprağa yükseklikleri verilir: dağlar eteklerinden sıranın ortasına doğru yükselir, tepeler çevreledikleri dağlara doğru tırmanır ve yamaçlar yumuşatılır; böylece yüksek yerler basamak gibi değil yamaç gibi görünür. Haritası kendi yüksekliklerini getirmeyen bir bölüm (eğitim, demo krallığı, seferler) bunları araziden aynı şekilde alır. Bir yamaçta ya da dağda kurulan bina, alanının ortalama yüksekliğine düzlenmiş zeminde durur.
3. Kale ve Kasaba alanı, haritanın orta yarısında rastgele bir noktaya yerleştirilir (öteki arazi şekilleri onu kendi kurallarına göre yerleştirir)
4. Hazine sandıkları vahşi doğaya dağıtılır: 1000 × 1000 karoluk bir haritada 250, daha küçük bir haritada alanıyla orantılı olarak daha az, ama asla 10'dan az
5. Düşman kaleleri Kaleden uzağa yerleştirilir

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Arazinin şekli

| Arazinin şekli | |
| --- | --- |
| Rastgele | Başlarken sekiz arazi şeklinden biri çekilir. |
| Açık Arazi | Düşmanlar her yönden gelebilir. |
| Ada | Şato bir adadadır. Yalnızca üç ya da dört kara köprüsünden geçilir. |
| Dağ Geçidi | Dağlar haritayı böler ve tek bir geçit vardır. İstilalar yalnızca öbür taraftan gelir. |
| Büyük Irmak | Bir ırmak haritayı böler. Yalnızca üç sığ yerden geçilir. |
| Vadi | Şato iki sıradağın arasındadır. Vadi yalnızca iki ucundan açıktır. |
| Kıyı | Şatonun arkası denizdir. Denize bina yapılamaz ve oradan düşman gelmez. |
| Bataklık | Haritanın çoğu bataklık ve gölettir, bataklıkta yavaş yürünür. Şatodan kenarlara beş kuru yol gider. |
| Çöl | Haritayı kum ve kaya kaplar, kumda yavaş yürünür. Orman ve çayır yalnızca vahalarda vardır. |
<!-- land-shapes:end -->

## Sırada ne var?

- [İnşaat neden durdu?](../gameplay/buildings.md)
- [Baskınları nasıl durdururum?](enemy-buildings.md)
- [Oynanabilir bir harita nasıl yapılır?](../development/editors.md)
- [Wayward Crown](../index.md)
