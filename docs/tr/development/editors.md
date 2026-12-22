---
title: "Harita ve Kampanya Editörleri"
description: "Oynanabilir bir harita nasıl yapılır?"
---

## Oynanabilir bir harita nasıl yapılır?

1. Bir iş seç, sonra bir kareye tıkla ya da harita üzerinde sürükle.

2. Yerleştirmek için bir süsleme seçin veya yol boyamak için sürükleyip bırakın. Yerleştirilen nesneleri taşımak için Seç → Taşı'yı kullanın. R döndürür, Esc iptal eder, Delete seçili süslemeyi kaldırır ve Ctrl+Z / Ctrl+Y yeni yolları silmeden yol stillerini geri alır veya yineler. Harita düzenleyici aynı araçları paylaşır; editörde yerleştirilen süslemelerin iade değeri yoktur.

3. Kamera: kaydırmak için sağ fare tuşunu basılı tutup sürükle. Yakınlaştırmak için fare tekerleğini çevir.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Haritalar ve Arazi](../systems/maps.md)  ·  [Yapımcı eğitimi](creator-tutorial.md)  ·  [Eklenti Geliştirme](plugins.md)

</nav>

## Harita Editörü

Ana menüdeki **Yaratıcı ve Steam Atölyesi** ekranının üstündeki **Harita Editörü** düğmesi editörü yeni bir haritayla açar; yanındaki düğmeler "Haritalar ve Kampanyalar" ile "Eklenti Yöneticisi" ekranlarını açar ve çalışma alanı Steam olmadan da çalışır. Kaydedilen haritalar, ana menüdeki **Kampanyalar** düğmesinin açtığı harita yöneticisinin **Haritalar** sekmesinde listelenir, oynanır, düzenlenir, içe ve dışa aktarılır.


Bağımsız haritalar ve seferler hedefleri, yenilgi kurallarını, tetikleyicileri ve her biri dört koşullu en çok üç zafer planını paylaşır. Kaydetme ve yeniden açma kuralları, geri alma korunan hedef kimliklerini saklar. Eksik hedefler ve döngüsel dalga bağımlılıkları üzerine yazmayı engeller.

### Özellikler

- **Arazi Boyama** — Bir arazi türü seçip fırça ile haritaya boyayın (boyut 1 – 20) veya bir bölgeyi doldurun
- **Binalar ve birimler** — Oyuncu binaları, tacın kahramanları, Düşman Kaleleri, canavarlar ve hazine sandıkları yerleştirin, Kale'yi taşıyın veya silin. Editör yalnızca boş zemin ister: bir krallığın önce şato seviyesine, şato yoluna ya da bölümün iznine ihtiyaç duyacağı şeyler serbestçe yerleştirilir. Yol bir bina değil, arazilerden biridir
- **Rastgele Oluştur** — Başlangıç için rastgele bir harita oluşturun
- **Geri Al / Yinele** — En fazla 30 adım (Ctrl+Z / Ctrl+Y); geri alınacak ya da yinelenecek bir şey yokken düğmeler gri olur, başka bir harita boyutu seçmek boş bir harita başlatır ve eskisi tek bir Geri al ile geri gelir
- **Tuşlar ve geri bildirim** — E, Sil fırçasını seçer; F, Doldur'u açar ya da kapatır; [ ve ] fırçayı küçültüp büyütür; Ctrl+S kaydeder. Bu tuşlar Ayarlar > Tuşlar altında kendi gruplarında değiştirilebilir; oyunun tuşları ayrı denetlenir, bu yüzden bir tuş oyunda bir büyü, düzenleyicide bir fırça olabilir. Her fırça düğmesinin ipucu ne yaptığını söyler. Reddedilen bir yerleştirme nedenini durum satırında söyler, sürükleme ne kadar uzun olursa olsun bir sandık ya da canavar kare başına bir tane konur ve Sil, fırçanın boyadığı kadar uzağa uzanır (boyut 1 tek karedir). Kaydetme durum satırında bildirilir ve **Deneme oyunu** haritayı önce kaydeder.
- **Harita Ayarları** — Boyut (kenar başına 100 – 1000 karo), ad, yazar ve diğer ayrıntılar, başlangıç altını ve bir zafer koşulu
- **Kaydet/Yükle** — Haritayı kendi adıyla kaydedin; Kapat, Esc ve Yeni kaydedilmemiş değişiklikleri atmadan önce sorar (Kaydet / At / İptal) ve hiç kaydedilmemiş bir seferi atmak klasörünü de siler
- **Nesneler…** — Kahraman sınıflarını, canavarları, binaları, kaleleri ve bossları nesne editöründe kendi içerik paketinizde düzenleyin. Düğme paketlerinizi ve **Yeni içerik paketi…** seçeneğini listeler; kaydedilmiş bir harita gerekmez. Paket kendi başına duran bir eklentidir; kaydetmek içeriği yeniden yükler, böylece tanımladıkları hemen yerleştirilebilir. Bir harita ya da kampanya bir paketi ancak üzerinde o paketten bir şeyle kaydedildiğinde gerekli kılar
- **Deneme oyunu** — Kaydedilmiş haritayı ya da düzenlenen bölümdeki kampanyayı, gerekli kıldığı içerik paketleriyle ve başka hiçbir içeriğiniz olmadan ayrı bir oyunda başlatır
- **Tetikleyiciler** — Tetikleyici düzenleyicisi koşulları, eylemleri ve alanlarını oyunun dilinde adlandırır. **Haritada seç** siz bir kareye tıklayana kadar onu gizler ve o karenin sütununu ve satırını doldurur; İptal ise değişikliklerinizi atmadan önce sorar.
- **Haritada çizim** — Yuva genişlemesi düzenleyicisinde **Bölgeyi haritada çiz**, siz haritada iki köşeye tıklayana kadar onu gizler ve tablosunda seçili bölge o kutuyu alır. Bir kampanyanın Harita sekmesinde önizlemeye tıklamak, tabloda seçili düğümü tıkladığınız yere koyar ve önizleme yeniden çizilir.
- **Paneller** — Fırçalar ve haritanın kuralları (ya da kampanya), haritanın yanındaki sekmeli panellerdir: birini öbür tarafa ya da pencerenin dışına sürükleyin, kapatın ve **Paneller** ile geri getirin. Araziler, binalar, kaleler ve bosslar resimlerinden seçilir; editör ve açtığı pencereler (nesne editörü, tetikleyici editörü, harita ayrıntıları) ekranı kaplayacak şekilde büyütülebilir

Harita, yerleştirdiğiniz kahramanları ve canavarları saklar: oyun başladığında orada dururlar. Oyun sürerken başka kahramanlar işe alınır ve başka canavarlar doğar.

### Arazi Türleri

- Çayırlık, Orman, Dağ, Su, Çöl, Yol, Çamur, Bataklık, Kar, Tepeler, Çorak arazi, Çiçekli çayır

### Bir Haritanın Sakladıkları

Kaydedilen bir harita şunları saklar:

- Arazisini
- Yüksekliklerini
- Binalar, Düşman Kaleleri, hazine sandıkları ve yerleştirilen kahramanlar ile canavarlar
- Kale konumu
- Harita ayrıntıları, başlangıç altını ve zafer koşulu

## Kampanya Editörü

Kampanyalar, harita yöneticisinin **Kampanyalar** sekmesinde (ana menüdeki **Kampanyalar** düğmesi) oluşturulur, açılır, içe ve dışa aktarılır. Bir kampanyayı açmak harita editörünü bir kampanya paneliyle başlatır; böylece her seviyenin haritasını ve ayarlarını tek bir yerde düzenlersiniz.

### Özellikler

- **Seviye Sıralama** — Seviyeleri ok düğmeleriyle yukarı ve aşağı taşıyın
- **Zafer Koşulları** — Her seviye için zafer koşulları belirleyin; *Bir türün her yapısını yok et* için kale türü de buna dahildir
- **Hikaye Metni** — Giriş ve tamamlama metinlerini ayarlayın
- **Başlangıç Kaynakları** — Her seviye için başlangıç altınını belirleyin
- **Aktarma** — Önceki seviyeden altını, maceraperestleri ve araştırmayı koruyun
- **Bina Kısıtlamaları** — Oyuncunun kullanabileceği bina türlerini kısıtlayın
- **Tetikleyiciler** — Bir seviye için mesajları ve bina kilit açmalarını betikleyin
- **Krallık alanları** — Seviyenin başlangıç şato seviyesi, süre sınırı, brifingin önerisi ve en çok iki isteğe bağlı buluntu
- **Ek hedefler ve yenilgiler** — Zorunlu ya da isteğe bağlı daha fazla zafer koşulu ve daha fazla kaybetme yolu (düşen kahramanlar, kaybedilen binalar ya da kervanlar), Ekle ve Kaldır düğmeli iki tabloda
- **Hedefin kaynağı** — Bir zafer hedefinin altında: boss haritaya mı yerleştirildi yoksa bir tetikleyici mi başlatıyor, kale türü oyunun mu yoksa bir eklentinin mi ve haritada kaç tane var; ek hedefin hedefi aynısını ipucunda söyler

### Zafer Koşulu Seçenekleri

Düzenleyiciler bunları kendi dilinizde, adlarıyla listeler.

| Zafer koşulu | Açıklama |
|-----|----------|
| **Hedef yok** | Serbest mod, zafer koşulu yok |
| **Her düşman yapıyı yok et** | Tüm düşman ileri karakollarını yok edin |
| **Bir süre hayatta kal** | Belirli bir süre boyunca hayatta kalın |
| **Altın biriktir** | Belirli miktarda altın biriktirin |
| **Bir türün her yapısını yok et** | Belirli bir türdeki ileri karakolu yok edin |
| **Şatoyu bir süre ayakta tut** | Kale'yi belirli bir süre savunun |
| **Her sandığı aç** | Tüm hazine sandıklarını toplayın |
| **Adı olan bir boss'u yen** | Haritaya yerleştirilen ya da bir tetikleyiciyle başlatılan adı olan bir boss'u yenin |
| **Kervan gidiş dönüşleri ve ayakta düşman yapısı kalmaması** | Belirli sayıda kervan turunu tamamlatın ve tüm düşman ileri karakollarını yok edin |
| **Zindandan ganimetle dön** | Bir ekibi belirli sayıda zindandan ganimetiyle geri getirin |
| **Tüm zorunlu görevleri tamamla** | Seviyenin tetikleyicilerinin verdiği her görev bitince kazanılır |

### Bir Kampanyanın Sakladıkları

Bir kampanya adını, yazarını ve açıklamasını, her seviyenin ayarlarını ve her seviye için bir haritayı kendi klasöründe bir arada saklar; harita yöneticisi onu bütün olarak dışa ve içe aktarır.

## Özel İçerik Paylaşımı

- Haritalar ve kampanyalar harita yöneticisinin dışa ve içe aktarma özelliğiyle paylaşılır
- İçe aktardığınız bir harita **Haritalar** sekmesinde listelenir ve ana menüden oynanmaya hazırdır
- İçe aktardığınız bir kampanya **Kampanyalar** sekmesinde ve ana menünün kampanyaları arasında listelenir
- Oyun Steam üzerinden çalışırken harita yöneticisindeki **Atölyede yayınla** haritalarından veya kampanyalarından birini Steam Atölyesi'ne koyar; abone olduklarınız listelerinde [Atölye] işaretiyle görünür. Bunları Steam güncel tuttuğu için düzenlenemez, yeniden adlandırılamaz ve silinemezler; **Kopyala** kendi haritanı oluşturur
- İçerik paketi kendi başına kurulur: paketi yayımlayın ya da ZIP dosyasını ayrıca paylaşın; onu kuran kişi, hiçbir harita olmadan sınıflarını, canavarlarını, binalarını ve kalelerini kendi oyunlarında bulur. Bir paketten bir şey yerleştiren harita ya da kampanya o eklentiyi gerektirir: önce paketi yayımlayın (yayımlama penceresi o zaman paketin Atölye öğesini gerekli öğe olarak önerir)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Kasabayı güzelleştir

**Araçlar**

On altı süsleme sabit fiyatla 10, 25 veya 50 altındır. Sekiz yol stili ücretsizdir. Taşıma, döndürme ve yeniden renklendirme ücretsizdir; kaldırma, ödenen bedelin yarısını öğe başına aşağı yuvarlayarak iade eder.

Süsleme: hizmet, çarpışma, gelir veya savaş bonusu sağlamaz ama her biri çevresini biraz görür. Taşımak ve döndürmek ücretsizdir.

Çeşmeler, bahçeler ve çan kuleleri Kasabayı güzelleştir → Süslemeler altında simge ve fiyatlarıyla yer alır. Bunları seçmek standart bina yerleştirmesini kullanır; etkilerini, bedellerini ve açılma kurallarını korur. Standart yol Ücretsiz yollar altındadır.

Yerleştirmek için bir süsleme seçin veya yol boyamak için sürükleyip bırakın. Yerleştirilen nesneleri taşımak için Seç → Taşı'yı kullanın. R döndürür, Esc iptal eder, Delete seçili süslemeyi kaldırır ve Ctrl+Z / Ctrl+Y yeni yolları silmeden yol stillerini geri alır veya yineler. Harita düzenleyici aynı araçları paylaşır; editörde yerleştirilen süslemelerin iade değeri yoktur.

Ücretsiz yol stilleri standart yol hızını korur. Boyamak için sürükleyip bırakın; stili temizlemek yola dokunmaz. Yüzeyler eğimleri ve arazi yüksekliğini takip eder.
<!-- town-beautification:end -->

Kahraman fırçasında sınıftan ayrı olarak Taç, Dost, Tarafsız veya Düşman tarafı seçilebilir; harita kaydı ile geri alma/yineleme bu kimliği korur.

## Sırada ne var?

- [Hedefe neden ulaşılamıyor?](../systems/maps.md)
- [İlk görevimi nasıl denerim?](creator-tutorial.md)
- [Değişiklikler neden görünmüyor?](plugins.md)
- [Wayward Crown](../index.md)
