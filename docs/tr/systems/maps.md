---
title: "Haritalar ve Arazi"
description: "Hedefe neden ulaşılamıyor?"
---

## Hedefe neden ulaşılamıyor?

Şatonun kapısından hedefin yanındaki boş bir kareye giden yola bak. Arazi işi vermeden önce orayı yeniden keşfettir: açılan yer haritada kalır ama düşmanlar yer değiştirmiş olabilir.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Binalar](../gameplay/buildings.md)  ·  [Düşman Kaleleri](enemy-buildings.md)  ·  [Harita ve Kampanya Editörü](../development/editors.md)

</nav>

1. Haritayı kaydırmak için sağ fare tuşunu basılı tutup sürükle. Yakınlaştırmak için tekerleği çevir.

2. Karanlık yerler henüz keşfedilmedi. Kahramanlar yürüdükçe açılır, en uzağa kolcular gider. Canavarları yalnızca krallığının o an gördüğü yerlerde görürsün.

3. Katmanlar'a (M) tıkla. Bilinen tehditleri, ikmali, yoldaki altını, ekip işlerini ve büyülerin erimini haritada gösterir.

## Arazi işleri

Bir iş seç, sonra bir kareye tıkla ya da haritada sürükle. Uygun işçiler gelip yapar. Ücreti kareyi işaretlerken ödersin. İş başlamadan iptal edersen tamamı döner.

| Ad | İşlev |
| --- | --- |
| Yol | Köylüler binasız, açık yere döşer. |
| Çimen | Druidler kumu, karı, çamuru, çayırı ya da ormanı çimene çevirir. |
| Ağaç | Druidler kareyi ormana çevirir. Orman yavaşlatır ve görüşü keser. |
| Bitki | Druidler açık yere çiçek ve çalı diker. |
| Dağ | Cüceler açık yeri dağa çevirir. Dağı geçmek yavaştır. Yan yana dağ kareleri daha da yükselir. |
| Kazı | Cüceler bir tünelin ya da işaretli başka bir karenin yanındaki kayayı kazar. Önce yer altına geç. |
| Maden | Bir dağ altı mevsim boyunca mevsim başına 20 altın verir. |
| Tünel | Bir dağ karesinden yol geçirir. |
| Geçit savunması | Dağların arasındaki geçide yol döşer. Yakındaki Muhafız Mevzisi ya da Ok Kulesi düşmanı yavaşlatır. İşaret Ateşi daha uzağa erişir, Burç daha çok yavaşlatır. |
| Asma köprü | 1–4 su karesinin yanındaki kıyıya tıkla. Krallık özetinden kaldır ya da indir. Dört mevsim sonra aynı kıyıdan onar. |

## Arazi Türleri

| Arazi | Geçilebilir | Hareket Maliyeti | Konumu | Düşman Oluşumu |
|-------|-------------|------------------|-----------------|----------------|
| **Çayırlık** | Evet | 1 | Düz | Dev Sıçan, Haydut, Harpi |
| **Orman** | Evet | 2 | Biraz yüksek | Balçık, Zombi, Dev Kurt, Karanlık Tarikatçı, Dev Örümcek, Lağımcı, Goblin şamanı, Haydut sabotajcı, Lanet bağlayıcı |
| **Dağ** | Evet | 3 | Yüksek | Goblin, İskelet, Ejderha, Ork Kabadayı, Goblin Okçu, Trol, Mızrakçı, Kalkan Taşıyıcı, Kuşatma Canavarı, Düşman nekromans, Hayalet avcısı, Vampir yarasa |
| **Su** | Hayır | — | Alçak | — |
| **Kasaba** | Evet | 1 | Düz | — |
| **Yol** | Evet | 1 | Düz | — |
| **Bataklık** | Evet | 3 | Biraz çukur | Zehir tükürücü, Bölünen balçık |
| **Çöl** | Evet | 2 | Biraz yüksek | Kum Hortlağı, Zehirli akrep, Kumtaşı muhafızı |
| **Çamur** | Evet | 2 | Biraz çukur | — |
| **Kar** | Evet | 1 | Biraz yüksek | Çayırlıkla aynı |
| **Tepeler** | Evet | 1 | Yüksekçe | Çayırlıkla aynı |
| **Çorak arazi** | Evet | 2 | Biraz yüksek | Çölle aynı |
| **Çiçekli çayır** | Evet | 1 | Düz | Çayırlıkla aynı |
| **Bozkır** | Evet | 1 | Düz | Çayırlıkla aynı |

:::tip[Hareket Maliyeti]
Düşük sayı daha hızlı demektir. Yol, döşendiği karenin maliyetini 1 yapar. En çok dağda ve bataklıkta (3) işe yarar.
:::

## Hazine Sandıkları

| Özellik | Değer |
|---------|-------|
| Başlangıç sayısı | 1000 × 1000 haritada 250, küçük haritada daha az, en az 10 |
| Altın aralığı | 20 ~ 55 altın |
| Konum | Kasaba dışındaki geçilebilir yerler |

Kahramanlar üzerinden geçtikleri sandığı açar. “Hazine Duyusu” araştırmasıyla %50 fazla altın alırlar. Açılan sandık oyun süresiyle iki dakika sonra kaybolur. Üstüne bina kurabilirsin.

## Harita Özellikleri

| Özellik | Değer |
|---------|-------|
| Varsayılan boyut | 1000 × 1000 kare |
| Ayarlanabilir aralık | 250 ~ 1000 kare |

## Harita Oluşturma

Sandbox haritaları her seferinde rastgeledir:

- Şato ve Kasaba, haritanın orta yarısında rastgele bir yerde durur. Bazı arazi şekillerinde yerleri başkadır
- Düşman kaleleri şatodan uzaktadır
- Dağlar sıradağın ortasına, tepeler de yanlarındaki dağlara doğru yükselir
- Yamaca ya da dağa kurulan bina, altındaki yeri düzler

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
| Kıyı | Şatonun arkası deniz. Denize bina kurulmaz, oradan düşman gelmez. |
| Bataklık | Haritanın çoğu bataklık ve gölettir, bataklıkta yavaş yürünür. Şatodan kenarlara beş kuru yol gider. |
| Çöl | Haritayı kum ve kaya kaplar, kumda yavaş yürünür. Orman ve çayır yalnızca vahalarda vardır. |
<!-- land-shapes:end -->

## Sırada ne var?

- [İnşaat neden durdu?](../gameplay/buildings.md)
- [Baskınları nasıl durdururum?](enemy-buildings.md)
- [Oynanabilir bir harita nasıl yapılır?](../development/editors.md)
- [Wayward Crown](../index.md)
