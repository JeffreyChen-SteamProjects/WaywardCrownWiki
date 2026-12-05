---
title: "Haritalar ve Arazi"
---

Harita yukarıdan eğik bir açıyla, baklava biçimli karolar hâlinde görünür ve birçok arazi türü içerir.

---

## Harita Özellikleri

| Özellik | Değer |
|---------|-------|
| Varsayılan boyut | 1000 x 1000 karo |
| Ayarlanabilir aralık | 250 ~ 1000 karo |

---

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

---

## Savaş Sisi

Harita üç görünürlük katmanına sahiptir:

| Durum | Görünüş | Açıklama |
|-------|-----------|----------|
| **Keşfedilmemiş** | Tamamen karanlık | Hiçbir maceraperest veya bina tarafından görülmemiş |
| **Keşfedilmiş** | Loş | Daha önce görülmüş ama şu anda görüş alanında değil |
| **Görünür** | Tamamen aydınlık | Şu anda bir maceraperestin veya binanın görüş alanında |

**Ne, nerede çizilir.** Sizin olan her zaman çizilir: binalar, kahramanlar, köylüler, vergi tahsildarları, kervanlar ve ödül bayrakları, kimsenin görmediği yerde de. Bir in ya da antik kalıntı, herhangi bir parçası görüldüğü anda çizilir ve çizili kalır. O andan sonra kahramanlar da ini bilir ve kendiliklerinden üzerine gidebilir. Canavarlar yalnızca bir kahraman onları görürken çizilir. Bir boyutsal yarığın portalları, zeminleri görüldüğü anda mor ışık halkaları olarak çizilir.

### Görüş Kaynakları

| Kaynak | Görüş Menzili |
|--------|---------------|
| Kale | 30 karo |
| Maceraperest (temel) | 8 karo |
| Büyücü (menzilli) | 12 karo |
| Kolcu (menzilli) | 11 karo |
| Savunma binası (Ok Kulesi) | 16 karo |
| Normal bina | 7 karo |
| Düşman kalesi yapısı | 10 karo |

:::note[Menzilli Maceraperest Görüşü]
Büyücüler ve Kolcular tam olarak saldırı menzilleri kadar uzağı görür (12 ve 11 karo), böylece oyuncular saldırılan hedefleri görebilir.
:::

---

## Harita Oluşturma

Sandbox haritaları her seferinde rastgele yapılır:

1. Arazi yerleştirilir
2. Toprağa yükseklikleri verilir: dağlar eteklerinden sıranın ortasına doğru yükselir, tepeler çevreledikleri dağlara doğru tırmanır ve yamaçlar yumuşatılır; böylece yüksek yerler basamak gibi değil yamaç gibi görünür. Haritası kendi yüksekliklerini getirmeyen bir bölüm (eğitim, demo krallığı, seferler) bunları araziden aynı şekilde alır. Bir yamaçta ya da dağda kurulan bina, alanının ortalama yüksekliğine düzlenmiş zeminde durur.
3. Kale ve Kasaba alanı, haritanın orta yarısında rastgele bir noktaya yerleştirilir
4. Hazine sandıkları vahşi doğaya dağıtılır: 1000 × 1000 karoluk bir haritada 250, daha küçük bir haritada alanıyla orantılı olarak daha az, ama asla 10'dan az
5. Düşman kaleleri Kaleden uzağa yerleştirilir

---

## Hazine Sandıkları

| Özellik | Değer |
|---------|-------|
| Başlangıç sayısı | 1000 × 1000 haritada 250, daha küçük haritada orantılı olarak daha az, en az 10 |
| Altın aralığı | 20 ~ 55 altın |
| Konum | Kasaba dışındaki geçilebilir alanlar |

Maceraperestler hazine sandıklarının üzerinden geçtiklerinde otomatik olarak toplarlar. "Hazine Duyusu" araştırma yeteneği ile altın miktarı +%50 artar. Açılmış bir sandık, kapağı arkaya devrik hâlde oyun zamanıyla iki dakika yerinde kalır, sonra kaybolur. İnşaata engel olmaz ve üzerine konan bina onu kaldırır.
