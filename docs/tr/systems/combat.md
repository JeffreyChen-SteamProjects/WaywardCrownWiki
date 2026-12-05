---
title: "Savaş Sistemi"
---

Savaş tamamen otomatiktir. Maceraperestler ve düşmanlar birbirlerinin saldırı menzilinde olduklarında çatışmaya girerler.

---

## Savaş Akışı

1. **Tespit** — Bir maceraperest görüş alanındaki bir düşmanı fark eder (saniyede birkaç kez çevresine bakar)
2. **Yaklaşma** — Düşman görünürde ama saldırı menzili dışındaysa, maceraperest takip eder
3. **Saldırı** — Saldırı menzili içine girildiğinde her iki taraf da savaşmaya başlar
4. **Çözüm** — Darbeler saniyede bir iner

---

## Hasar Hesaplama

### Maceraperest Düşmana Saldırıyor

| Tür | Hasar |
|-----|---------------|
| Yakın dövüş | Saldırısının iki katı (ATK × 2) |
| Uzun menzil | Merminin taşıdığı saldırısı (ATK) |

### Düşman Macerapereste Saldırıyor

Hasar = (düşmanın ATK değeri + rastgele 0 ile 2 arası) × 2

### Savunma

Alınan hasar = hasardan hedefin DEF değeri düşülür, ama her zaman en az 1'dir

### Kaçınma

| Kaynak | Kaçınma Oranı |
|--------|---------------|
| Maceraperest temel kaçınma | %10 + %1 × AGI (≤ %70) |
| Düşman temel kaçınması | %5 |
| Kolcu "Kaçınma" yeteneği | +%15 |
| Hırsız: Kaçınma | +%10 |
| Hırsız: Gölge Dansı | +%18 |
| Kolcu: Rüzgar Kıran | +%25 |
| Kaçan maceraperest | en az %60 (kendi oranı daha yüksekse o) |

---

## Mermi Sistemi

Uzaktan savaşan her birim kendine özgü bir mermi fırlatır; böylece bir atış, uçan şeye bakılarak tanınır. Diğer sınıflar 3 karoya ulaşsa da yakın dövüşte savaşır:

| Sınıf | Mermi Türü |
|-------|------------|
| Kolcu | Ok |
| İz Sürücü | Cirit |
| Yol Bekçisi | Arbalet oku |
| Büyücü | Ateş topu |
| Tılsım Ustası | Işık kıymığı |
| Goblin Okçu (düşman) | Kaba ok |
| Karanlık Tarikatçı (düşman) | Karanlık küre |
| Ejderha (düşman) | Alev püskürtüsü |

Mermiler ateşlendikten sonra hedefe doğru uçar ve isabet ettiğinde hasar verirler. Her biri uçtuğu yöne göre çizilir: haritada yukarı doğru uçan arkadan, enine uçan yandan görünür.

---

## Ok Kulesi

Ok Kulesi otomatik bir savunma binasıdır:

| Özellik | Değer |
|---------|-------|
| Saldırı menzili | 20 karo |
| Temel hasar | 16 + 8 × (Lv − 1) |
| Yükseltme ölçeklemesi | Seviye ile artar |

Ok Kuleleri menzil içindeki en yakın düşmana otomatik olarak saldırır.

---

## Deneyim Ödülleri

| Kaynak | XP |
|--------|-----|
| Vuruş başına (Damlama) | Öldürme XP'sinin 1/5'i |
| Slime Öldürme | 10 XP |
| Goblin Öldürme | 25 XP |
| İskelet Öldürme | 40 XP |
| Zombi Öldürme | 60 XP |
| Ejderha Öldürme | 150 XP |

:::note[Damlama XP]
Bir maceraperest her düşmana vurduğunda — yakın dövüş veya mermiyle — o düşmanın öldürme XP'sinin 1/5'ini alır. Bu, son darbeyi vurmasa bile maceraperestlerin deneyim kazanmasını sağlar.
:::

---

## Savaş Yapay Zekası

### Maceraperest Kaçış Koşulları

- Canının %30'unun altında
- Kaçış olasılığı Güvenlik kişilik özelliğinden etkilenir
- Bir kaleyi soymaya giden ya da soyan hırsız, görüş alanındaki her canavarı (ve kalenin çevresindekileri) kendi gücüyle karşılaştırır; kazanamayacağına karar verirse altını bırakıp kaçar
- Savaşan bir kahraman hırsızlık denemez: dövüş bitene kadar yeni bir soyguna başlamaz ve altın almaz. Yarım kalan soygun bekletilir; dövüş bitince kahraman devam etmeye cesaret edip edemeyeceğini yeniden tartar

### İksir Kullanımı

| Koşul | Davranış |
|-------|----------|
| HP < %30 | Acil iksir kullanımı |
| HP < %50 | İksir kullanımı |

### Düşman Hedef Önceliği

1. Savaştaki maceraperestler (pasifist olmayanlar)
2. İnşaatçılar (pasifistler)
3. Ok Kuleleri gibi tehdit oluşturan binalar
4. Kale
5. Diğer binalar

Zehir, kayıtta kalan süresini, sonraki hasar anını ve öldürme sahibini korur. Hırsız zehri sunak veya hamamda arındırılır; kalkanlar kalır. Bossun temel kontrol direncinden sonra sabit 10 saniyelik aralıkta tekrarlanan kontroller %100, %50 ve %25 süreyle işler; sonraki denemeler aralık bitene kadar etkisizdir. Daha kısa yeniden uygulama mevcut kontrolü kısaltmaz; denemeler sıfırlamayı ertelemez. Normal düşmanlar bu bağışıklığı kazanmaz.

Görevler, zorunlu ve isteğe bağlı hedefler içeren en fazla sekiz sıralı aşamaya sahip olabilir. Tamamlanan aşamalar ve ek sonuçlar kaydedilir; ek hedefin başarısızlığı temel zaferi engellemez. Adlandırılmış düşman ve kaleler gerçekten ölmelidir: yaşayan hedefi kaldırmak tamamlanma sayılmaz. Koruma, görev sonuna kadar ilk dost birimi veya binayı izler; yerine konanı kabul etmez. Yazarlar şöhret, sonlu dalgalar ve hedef listeleri kullanabilir; eksik başvurular oyundan önce reddedilir.

**Simyacı · Simyacılar loncası** — 230 Altın, HP 750, Lv.2 → 320, Lv.3 → 480. Menzil 8 kare. Önce müttefiklerden yalnızca zehri temizler. Zehir, 2 kare yarıçapında en fazla 8 düşmana 5sn boyunca 4 can/sn uygular. En fazla 6 şişe, pazar veya loncada tanesi 30 altın. Boss zehri sınırlıdır; malzemesiz iğne atar.
