---
title: "Eklenti Geliştirme"
description: "Değişiklikler neden görünmüyor?"
---

## Değişiklikler neden görünmüyor?

İçeriğindeki değişiklikler sonraki oyunda geçerli olur. Oynadığın oyun, yüklediği içerikle devam eder. Projeyi ve bağımlılıklarını denetle, sonra yeni bir oyun başlat.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Yapımcı eğitimi](creator-tutorial.md)  ·  [Yerelleştirme](i18n.md)  ·  [Harita ve Kampanya Editörü](editors.md)

</nav>

**Yerel projeler** → **İçeriği doğrula** → **Deneme oyunu**

## Oluşturma ve deneme

**Yaratıcı ve Steam Atölyesi**'ni ana menüden, Haritalar ve Kampanyalar'dan ya da Eklenti Yöneticisi'nden aç. [Yapımcı eğitimi](creator-tutorial.md) her şablonu anlatır. Kendi projelerini Steam olmadan oluşturabilir, denetleyebilir, deneyebilir, içe ve dışa aktarabilirsin.

### Projeler

- **Yerel projeler**, her projenin son denetimini ve bu oyunda yüklenip yüklenemeyeceğini gösterir. Lisansını, oyun sürümlerini, gereksinimlerini ve klasörünü görmek için birini seç.
- **İçeriği içe aktar** bir ZIP, harita dosyası ya da proje klasörü alır. Bunları sayfanın üstüne de bırakabilirsin.
- **Dışa aktar…** ZIP ya da klasör kaydeder. **Klasörü aç** projenin dosyalarını gösterir.
- Seçtiğin klasörde aynı ad varsa yenisi ad-2, ad-3 diye devam eder. Steam'in içerik indirdiği klasörü seçemezsin.
- Yerel bir projenin editörünü açmak için üzerinde Enter'a bas.
- Önce editörde kaydet. Kaydedilmemiş değişiklik varken denetim, dışa aktarma, deneme oyunu ve yayımlama bekler.

### Doğrulama ve deneme oyunu

- Bir haritada en fazla 64 kale, 256 sandık ve 32 yerleştirilmiş boss olabilir.
- Kahramanlar şatodan bir kaleye, sandığa ya da yerleştirilmiş boss'a yürüyemiyorsa uyarı alırsın. Zafer için gerekliyse bu bir hatadır.
- Dosya yolları, dosya sınırları, listeler ve tetikleyici döngüleri de denetlenir.
- Sorunun ait olduğu harita karesini ya da tanımı açmak için soruna çift tıkla.
- Deneme oyunu bir listeyle başlar: yükleme sırasıyla eklentiler, her birinin ne eklediği ya da değiştirdiği, hangilerinin neden atlandığı.
- Oyun sürerken rapor tick süresini, belleği ve resim atlasını “iyi”, “izlenmeli” ya da “çok ağır” diye değerlendirir ve neyin işe yarayacağını söyler.

### Eklenti editörü

- **Çoğalt**, bir tanımı yeni bir ID ile kopyalar.
- Başka bir tanımın kullandığı tanımı silemezsin.
- Sınıfların, düşmanların, binaların, kalelerin ve araştırmaların bir özellik formu var. Orada nitelik aralıkları ve artışı, düşen altın, fiyatlar, binanın getirdiği sınıf, kalenin gönderdikleri ve araştırmanın neye uygulandığı yazar. Bilinmeyen bir ID hemen işaretlenir.
- Bir boss'un evreleri tablodadır: her evrenin hangi CP'de başladığı ve yetenekleri. Yeteneğin sayısı, sınırı ve uyarı süresi için ayrı alanlar var.
- Kaydedilmemiş iş taslak olarak saklanır. Oyun çökerse geri almak için projeyi yeniden aç.

**Varlıklar** sekmesinde:

- İçe aktarmak için dosyaları bırak. Her resmin görünen alanı boyut ve bellek sınırlarıyla birlikte gösterilir. Resmi arazi ya da simge olarak önizleyebilirsin.
- Her dosyanın bir kaynak ve emek satırı, bir de onu kullanan tanımların listesi var. Listeyi değiştirebilirsin.
- Bir dosyanın adını değiştirince onu kullanan her şey güncellenir. Kullanılan dosya kaldırılamaz.
- Bir alan eksik bir dosyayı gösteriyorsa ona başka bir dosya seçebilirsin.

### Kopyalar

- İçe aktarılan klasör ya da ZIP ve **Yerel düzenlenebilir kopya oluştur** ile yapılan kopya kendi proje kimliğini alır. Yazarı, kaynağı ve lisansı korur. Aslının Atölye öğesinden güncelleme almaz.
- Steam'deki asıl proje salt okunur kalır.
- Lisans boşsa onu paylaşma iznin yoktur.
- Bir kopya yayımlarken inceleme adımı aslının projesini, sürümünü, yazarını, öğe sayfasını ve koşullarını gösterir. Göndermek için atfı koruduğunu ve koşullara uyduğunu onayla. Lisans yoksa yazarından iznin olduğunu onayla.
- Abone olduğun asıl proje güncellendiyse kopyanın ayrıntılarında yazar.

### Yayımlama

Yayımlamak için Steam ve oyunun Atölye'yi destekleyen bir sürümü gerekir.

1. Önce gerekli eklentileri yayımla.
2. Sayfa adımında başlığı ve metni yaz. Her dil için ayrı sayfa yazabilirsin. Başka bir dil kullanan oyuncular varsayılan sayfayı görür.
3. 1 MiB'den küçük bir önizleme resmi ekle. Projeden oluşturabilir ya da bir resmi kare olarak kırpabilirsin.
4. İstersen sekiz ekran görüntüsü daha ekle. Sıralarını değiştirebilir, altlarına yazı koyabilirsin.
5. Projenin türü dışında etiketler seç: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. Bağımlılıklar adımında gerekli eklentilerin öğe kimliklerini onayla. Aynı uygulamaya ait olmalılar.
7. İnceleme adımında son yayından beri eklenen, değişen ve kaldırılan dosyalara bak.
8. **Yayını gönder**'e tıkla. Tam olarak incelediğin şey gönderilir.
9. Öğene abone ol ve yüklenip yüklenmediğine bak. Yayımlamak bunu denemez.

- Geri ve İleri (Alt+Sol, Alt+Sağ) adımlar arasında geçiş yapar. Sorun varsa o adım açılır ve alan çerçevelenir.
- Pencereyi kapatsan da yükleme sürer. Yalnızca hazırlanırken iptal edebilirsin.
- Beş dakika ilerlemeyen yükleme bırakılır.
- Başarısız bir görev neyin ters gittiğini, sonra ne yapacağını ve WS-PERM-R15 gibi bir kodu gösterir. İçerik ya da kota sınırı aşıldıysa Steam'in sınırlarını listeler.
- Sonuç bilinmiyorsa yeniden denemeden önce **Steam'de kontrol et**'e tıkla.

Bir öğeyi güncellemek için:

- **Yayınlarım** altında onu seç. Güncellemenin hangi sayfa alanlarını, dosyaları ve gerekli öğeleri değiştireceğini görürsün.
- İçeriği yeniden göndermeden yalnızca sayfayı, önizlemeleri ve bağımlılıkları güncelleyebilirsin.
- **Sayfayı Steam'den al…**, Steam'deki sayfayı taslağınla karşılaştırır. Almak istediğin alanları işaretle.

### Abone olunan öğeler

- Açıklamasını ve gerekli öğelerini görmek için **Atölyeye Göz At** içinde bir öğe seç. Kurulduktan sonra bu oyunda çalışıp çalışmayacağını ve neyi değiştirebileceğini de görürsün.
- Bir öğe, Steam onu kurduktan ve denetimden geçtikten sonra kullanılır. Bu oyun onu okuyabilmeli. Gerektirdiği her proje kabul edilen bir sürümle kurulu olmalı ve gereksinimler döngü oluşturmamalı.
- İki öğe aynı projeyi taşıyorsa önce senin eklentin, sonra en eski öğe kullanılır.
- Steam bir öğeyi güncellerken kurulu sürüm kullanılmaya devam eder.
- **Abonelikler** her öğenin durumunu gösterir: Steam'i bekliyor, indiriliyor, denetim bekliyor, kullanılabilir, gerektirdiği bir şey eksik ya da nedeniyle birlikte başarısız.
- Disk dolduğu için ya da başka bir nedenle indirme başarısız olursa sorunu gider ve **İndirmeyi yeniden dene**'ye bas.
- **Öğe sayfasını aç**, kullanılamayan bir öğenin sayfasını gösterir.
- Steam yoksa abone olunan öğeler yüklenmez.
- Demo ve tam oyun ayrı uygulamalardır. Her birinin kendi öğeleri, taslakları ve içerik profilleri var. Her Steam hesabının da öyle.

### Kayıtlar ve değişen içerik

- Bir kayıt yüklenmeden önce oyun, kaydın hangi içerikle yapıldığına bakar. Güncellenen, kapatılan, aboneliği biten ya da kullanılamayan her projeyi ve şimdi açık olan başka içerikleri listeler. Kabul edersen kayıt, saklanan kopyasıyla yüklenir.
- Yüklenemezse oyun nedenini söyler: kullanılabilir kopya yok, oyun güncellendi, Steam hesabı ya da uygulama farklı, ya da Steam açık değil. Kayıt dosyası ve oynadığın oyun değişmez.
- **Abonelikler** içindeki **Saklanan içerik…**, kopyaları ve onlara gereken kayıtları listeler. Gereksiz olanları orada kaldır. Bir kaydın kullandığı kopyayı kaldırmadan önce sorulur. Çalışan oyunun kullandığı kopya kaldırılamaz.

## Örnekler

Eklentinin dosyalarını eklenti editörü yazar. **Gelişmiş** her tanımı metin olarak gösterir. Bu, oyunun balçığını temel alan, CP'si daha yüksek bir balçık:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Bu yetenek 5 kare içindeki her şeye vurur:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Bu adlı boss o balçığı kullanır ve yeteneği CP'si yarıya inince kullanmaya başlar:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Boss'u bir haritada kullanmak için onu adlı bir karşılaşma olarak yerleştir ve zafer koşulunu *Adlı bir boss'u yen* yap. **Bağımlılıklar**'a eklentinin proje kimliğini ve `>=1.0.0, <2.0.0` gibi bir sürüm aralığı ekle.

## Tanımlar ve bağımlılıklar

- Bir eklenti sınıf, düşman, bina, kale, yetenek, araştırma, olay, adlı boss, varlık ve dil ekleyebilir.
- Yeni bir tanımın kendi ID'si olur: `namespace:name`. Oyunun davranış şablonlarından birini temel alır.
- Yerleşik bir ID'yi koruyan tanım, oyunun kendi tanımının yerini alır. Oyunun dosyaları hiç değişmez.
- Görünüm, bir karakterin ya da arazinin yalnızca resmini değiştirir. Sayılarına dokunmaz.

Oyundaki ya da gerekli bir eklentideki kahraman sınıfının, canavarın ya da adlı boss'un yalnızca bazı sayılarını değiştirmek için ID'sini koru ve `"adjust": true` ekle: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Nitelikleri ve aralıklarını, eğilimleri, ödülleri ve dirençleri değiştirebilirsin. Ad, resim, yetenekler ve yazmadığın sayılar aynı kalır.
- Birkaç eklentinin ayarları yükleme sırasıyla uygulanır.
- Proje overrides yeteneğini bildirmelidir.

İçerik, bağımlılıklarının gerektirdiği sırayla yüklenir. Bir bağımlılık eksikse, çakışıyorsa ya da döngü oluşturuyorsa içerik yüklenmez. Eski projeler biçimlerini ve sıralarını korur.

**İçerik profilleri** sonraki oyunun neyi yükleyeceğini belirler:

- Seçili eklentileri yükleme sırasıyla listeler. Her birinin kurulu, şu an kullanılan ve sonraki oyun için seçilen sürümünü gösterir.
- **Yukarı** ve **Aşağı**, bağımlılıkların izin verdiği yerde sırayı değiştirir. Sıra, aynı Steam hesabı ve uygulama için saklanır.
- Uygulamadan önce neyin açılıp kapanacağını listeler. Kapattığın bir eklentiyi kullanan haritaları, kampanyaları, eklentileri ve kayıtları da gösterir.
- Sorunun eklentisini bulmak için soruna çift tıkla. Bir harita ya da kampanya, gereken eklentileri önerebilir.
- Abone olduğun bir öğe sunulmuyorsa nedeni yazar. Örneğin kendi eklentilerinden birinin kopyasıdır.

## Varlıklar ve sınırlar

| Ne | Varlıklar ve sınırlar |
|---|---|
| Yetenekler | saldırı, iyileştirme, kalkan, durum, çağırma |
| Bir sınıfın yetenek ağacı | istediğin kadar pasif yetenek, aynı seviyede birkaç tane olabilir |
| Bir sınıfın aktif yetenekleri | bir ilk yetenek ve aynı ağaçta en fazla 12 tane daha |
| Bir canavarın kendi yetenekleri | kullandığı en fazla 4 yetenek ve vuruşlarının kahramanda bıraktığı bir durum yeteneği |
| Bir binanın etkisi | tek bir saldırı, iyileştirme, kalkan ya da durum yeteneği, bina seviyesi 1–3'ten başlayarak 2 saniye ile 12 dakika arasında bir aralıkla kullanılır |
| Araştırma | bir niteliği değiştirir |
| Şato yolları | binalar, etkiler, şato seviyesi 3'te ekledikleri ve ya hiç uzmanlık ya da iki veya daha fazla uzmanlık |
| Olaylar | altın, düşman dalgası, nitelik artışı |
| Boss'lar | 1–8 evre, isteğe bağlı kendi CP, saldırı ve savunma değerleri, ad bir dil anahtarı olabilir |
| Görünümler | arazi, kahraman sınıfları, canavarlar, binalar, düşman kaleleri, yalnızca görünüm |
| Türe göre görsel ve ses | aşağıdaki listeye bak |
| Eklenti görselleri ve sesleri | açık olan bütün paketler için 256 MiB çözülmüş resim, bellekte tutulan 64 MiB ses |
| Yalnızca görsel ve dil içeren paket | yalnızca görünümler ve diller, başka tanımlar kabul edilmez |
| Animasyon sayfası | PNG: 24 sütun × 5 satır |
| Sprite, simge, yetenek efekti | PNG, kenar başına 8192 piksel, 16 milyon piksel |
| Ses | WAV, mono ya da stereo, en fazla 30 saniye |
| Bağlantı noktası | yatayda 0–1, dikeyde 0–1 |
| Efekt kareleri | 1–64 |
| Önizleme | 1 MiB'den küçük |
| Taşınabilir proje | en fazla 2048 dosya, toplam 64 MiB, dosya başına 16 MiB |
| Harita | kenar başına en fazla 2048 kare |
| Kampanya | en fazla 127 bölüm haritası |
| Bir tetikleyicinin dalgası | şatoya ya da yola yürüyen 1–32 düşman |
| Bir tetikleyicinin açtığı alan | 1–40 kare yarıçap |
| Bir tetikleyicinin ödülü | 1–99999 altın ödül, 0–6000 tick süre (20 dakika) |
| Bir sınıfın keşif menzili | 10–400 kare |
| Bir sınıfın geri çekilme noktası | CP'sinin %15–%50'si |
| Bir sınıfın eğilimleri (keşif, av, hırsızlık, destek, her bayrak ve iş türü) | 0–3 |

Yetenekler:

- Kahraman, gereken yetenekleri öğrendiyse bir yeteneği onun seviyesine gelince alır. Gereken yetenekler aynı sınıfın olmalı ve döngü oluşturmamalı.
- Aktif yetenek, eklentinin yeteneklerinden biridir ama çağırma olamaz. Sınıfın en fazla 8 pasif ya da aktif yeteneğini gerektirebilir. İlk yetenek hiçbirini gerektiremez. Her birinin kendi bekleme süresi var.
- İlk aktif yeteneği olmayan sınıf, temel sınıfınınkini korur.
- Canavarın kullandığı yetenekler saldırı, iyileştirme, kalkan, durum ya da çağırma olabilir. Her birinin kendi bekleme süresi var. İyileştirme dışındakileri yalnızca bir kahraman görürken kullanır. Uyarılı yetenek önce yeri işaretler. Adlı boss'lar ise evrelerine göre kullanır.
- Binanın etkisi menzildeki düşmanlara ya da kahramanlara uygulanır. Durumlar üst üste binmez.

Şato yolları:

- Bir yol oyunun binalarını ya da eklentinin kendi binalarını kullanabilir. Etkilerin adları oyunun kendi yollarındaki adlardır.
- Yerleşik bir yolun ID'sini taşıyan yol, onun yerini tamamen alır. Yeni bir ID, oyunun yollarının ardına yeni bir yol ekler.
- Metinlerini eklenti editöründe, eklentinin her dilinde yaz.
- Bir krallığın yolu artık yüklenmiyorsa, krallık yolu yokmuş gibi oynar. Kayıt seçimi saklar.

Türe göre görsel ve ses:

- Kahraman sınıfları ve canavarlar: bir animasyon sayfası ya da sprite ve bir ses.
- Binalar: bir sprite ve bir simge.
- Düşman kaleleri: bir sprite.
- Yetenekler: bir efekt.
- Arazi görünümleri: opak çizilen bir sprite.
- Bir birimin ya da binanın görünümü: giydirdiği şeyle aynı.
- Bunların dışındakiler kullanılmaz ve uyarı verir. Oyun bir resmi ya da sesi kullanamazsa yerleşik olanı kullanır.
- Bir resim 256 MiB'den genişlik × yükseklik × 4 kadar yer tutar, her dosya bir kez sayılır. Sınır aşılırsa yerleşik görsel kullanılır.

## Oyun sürümü uyumluluğu

**Desteklenen oyun sürümleri**, projeyi hangi oyun sürümlerinin kabul edeceğini belirler. Şimdilik hepsini kabul eden `*` kullan. Oyun henüz bir yayın sürümü bildirmiyor, bu yüzden aralık yazılan proje denetlenemez, yüklenemez ve yayımlanamaz. Projenin kendi sürümü ve Steam dal adları oyunun sürümü sayılmaz.

## Sırada ne var?

- [İlk görevimi nasıl denerim?](creator-tutorial.md)
- [Dili nasıl değiştiririm?](i18n.md)
- [Oynanabilir bir harita nasıl yapılır?](editors.md)
- [Wayward Crown](../index.md)
