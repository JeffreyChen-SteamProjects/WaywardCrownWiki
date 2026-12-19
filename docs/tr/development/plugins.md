---
title: "Eklenti Geliştirme"
description: "Değişiklikler neden görünmüyor?"
---

## Değişiklikler neden görünmüyor?

**Yerel projeler** → **İçeriği doğrulama** → **Oyun testi**

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Yapımcı eğitimi](creator-tutorial.md)  ·  [Uluslararasılaştırma](i18n.md)  ·  [Harita ve Kampanya Editörleri](editors.md)

</nav>

Değişiklikler bir sonraki oyunda geçerli olur. Mevcut oturum yüklü içeriğini korur.

Yeni tanımlar, ad alanlı bir kimlik ve yerleşik bir davranış şablonu kullanır. Geçersiz kılmalar yerleşik kimliği korur ve mevcut içeriği etkiler.

## Oluşturma ve deneme

Ana menü, harita veya eklenti yöneticisinden Creator / Workshop'u açın. Tek harita, iki aşamalı kampanya, eklenti veya bağlı eklentili patron öğreticisi oluşturun; çevrimdışı düzenleyin, kaydedin, doğrulayın ve deneyin. Yerel projeler, abonelikler, yayınlar, arama ve görevler yönetilir. «Krallık görevi» şablonu brifingi, ödülleri, dalgaları ve adı olan bir boss'u bulunan tek seviyelik bir krallık seferi oluşturur. Bir ZIP'i, harita dosyasını ya da proje klasörünü «İçeriği içe aktar» düğmesiyle ya da çalışma alanına bırakarak içe aktarın; «Dışa aktar…» bir ZIP ya da klasör yazar, «Klasörü aç» bir projenin dosyalarını gösterir. İkisi de bir klasör sorar (sonuncusu yeniden önerilir), orada kullanılan bir ad ad-2, ad-3… olur ve Steam'in indirdiği içeriğe hiçbir şey yazılmaz. Her proje önizlemesi, türü, sürümü, yazarı, bu oyunun onu yükleyip yükleyemeyeceği ve son doğrulamasının sonucuyla listelenir; her listede arama ve tür filtresi vardır ve boşsa nedenini söyler, seçili projenin ayrıntıları lisansını, oyun sürümlerini, gereksinimlerini ve klasörünü verir. «Yeni proje» şablonları her birinin ne oluşturduğuyla listeler ve bir şey yazılmadan önce projenin nereye gideceğini gösterir. Doğrulama, kahramanların şatodan yürüyerek ulaşamadığı kaleler, sandıklar ve yerleştirilmiş boss'lar için uyarır (zafer onlara bağlıysa hata verir) ve bir haritayı 64 kale, 256 sandık ve 32 yerleştirilmiş boss ile sınırlar; haritadaki bir karede bulunan soruna çift tıklamak editörü orada açar. Harita ve kampanya editörü, yalnızca projenin bağımlılıklarını yükleyen ayrı bir pencerede açılır; böylece oyuncunun kurduğu içerik ne görünür ne de engel olur; doğrudan projeye kaydeder. Projenin çalışma alanından açılan bir editörde kaydedilmemiş değişiklikleri varken doğrulama, dışa aktarma, deneme ve yayın bekler: kaydedilmiş dosyaları kullanırlar. Eklenti editöründe bir boss'un evreleri bir tablodur (her birinin başladığı can, yetenekleri) ve bir yeteneğin sayısı, sınırı ve uyarı süresinin kendi alanları vardır. Eklenti editörü her düzenlemeden kısa süre sonra kaydedilmemiş çalışmanın bir taslağını ayarların yanında, projenin dışında tutar; çökmeden sonra proje yeniden açılınca geri yüklemeyi önerir. Eklenti editöründe «Çoğalt» bir tanımı yeni bir kimlikle kopyalar, başka bir tanımın andığı tanım o kullanım kalkana kadar silinemez ve «Oyundan kopyala…» oyunun bir aktörünün kendi kimliğiyle tam kopyasını ekler; bu kopya kullanıldığı her yerde aslının yerini alır ama oyunun dosyalarına dokunmaz. Sınıflar, düşmanlar, binalar, kaleler ve araştırmaların bir özellik formu var (özellik aralıkları ve gelişim, düşürülen altın, fiyatlar, binanın topladığı sınıf, kalenin gönderdikleri, araştırmanın uygulandığı şeyler); temel tanımdan gelen değerler gri görünür, oyunun sınırları dışındaki ya da bilinmeyen bir kimliği anan değer hemen işaretlenir; bağımlılıklar bir tabloda düzenlenir. Varlıklar sekmesi bırakılan dosyaları alır, her görüntünün görünen alanını oyunun boyut ve bellek sınırlarıyla birlikte gösterir, onu arazi ya da simge olarak önizler, bir kaynak ve emeği geçen satırı tutar, onu kullanan tanımları listeler ve atar; bir dosyayı tüm kullanımlarıyla yeniden adlandırır, hâlâ kullanılan bir dosyayı kaldırmaz ve olmayan bir dosyayı anan alanları var olan bir dosyaya yönlendirir. Bir deneme oyunu, yüklediklerinin listesiyle açılır (yükleme sırasıyla her eklenti ve eklediği ya da yerine geçtiği tanımlar, atlanan eklentiler ve nedenleri); çalışma alanı aynı listeyi gösterir ve denenen eklentinin atlanan bir tanımını sorun listesine koyar; bir tanım tablosundaki sorunu açmak eklenti editöründe o tanıma götürür.

Bir klasörü ya da ZIP'i içe aktarmak ve düzenlenebilir bir kopya oluşturmak, kopyaya kendi proje kimliğini verir ve kendi referanslarını buna göre yeniden adlandırır; yazar, kaynak ve lisans korunur, kopya orijinalin Atölye öğesinden güncelleme almaz. Steam asılları salt okunurdur. Dosya yolları, dosya sınırları, listeler ve tetikleyici döngüleri denetlenir. Boş lisans yeniden dağıtım izni değildir. Bir kopya yayımlanırken inceleme, kaynağını (orijinalin projesi, sürümü, yazarı ve öğe sayfası) ve orijinal yazarın koşullarını gösterir; atfı koruduğunuzu ve koşullara uyduğunuzu ya da orijinal lisans vermiyorsa yazarından izin aldığınızı onaylamadan gönderilmez. Belirtilmemiş bir lisans her zaman paylaşma izni yok olarak görünür. Kopya ayrıntılarında orijinalini adlandırır ve abone olunan orijinal güncellendiğinde bunu söyler; Yerel düzenlenebilir kopya oluştur, Dışa aktar… ve Abonelikten çık ipuçları her birinin ne yaptığını açıklar.

Yayınlamak Steam gerektirir: sayfa ve görseli hazırlayın, dosyaların sabit bir anlık görüntüsünü inceleyin ve açıkça gönderin. Pencere kapanınca görevler sürer; hazırlık iptal edilebilir. Gönderilmiş/bilinmeyen sonuçlarda tekrar denemeden önce durum veya yeniden eşitleme gerekir. Bir yayın tek bir Steam hesabına, uygulamaya ve projeye aittir. Önizleme 1 MiB altında. Önce gerekli eklentileri yayınlayın ve harita/kampanya incelemesinde aynı uygulamadaki öğe kimliklerini doğrulayın. Yayın sihirbazı her dilin sayfa metnini ve öğenin ayrıntılarını kaydeder, ana görseli kareye kırpar ve en fazla sekiz ek görüntüyü sıralayıp kaldırır. Mevcut yayınlar içerik yeniden gönderilmeden yalnızca sayfa/bağımlılık güncellemesi yapabilir; görseller incelenen anlık görüntüye dahildir. Sihirbaz ana önizlemeyi projenin kendisinden oluşturabilir (bir haritanın arazisi ile şatosu, kaleleri ve sandıkları, bir seferin ilk bölümleri, bir eklentinin kendi görüntüleri; her biri başlığıyla), önizlemeyi yükleneceği hâliyle ve boyutuyla gösterir, her ekran görüntüsünün altına isteğe bağlı bir altyazı çizer ve bir taslağın andığı görüntülerden hangilerinin kaybolduğunu söyler. Üç adımı (sayfa, bağımlılıklar ve sürümler, inceleme) Geri ve İleri (Alt+Sol, Alt+Sağ) ile dolaşılır; bir sorun sizi adımına götürür ve alan düzenlenene dek çerçeveler, inceleme ise son yayından beri eklenen, değişen ve kaldırılan dosyaları sayar. Başarısız bir görev ne tür bir sorunla karşılaştığını (izin, Atölye sözleşmesi, yer, meşgul Steam, zaman aşımı, çevrim dışı Steam, denetimler, bilinmeyen sonuç, kesinti), sonra ne yapılacağını ve hesap, öğe ya da dosya adı içermeyen WS-PERM-R15 gibi bir kod söyler. Yayınlarım altında kendi öğelerinizden birini seçmek görünürlüğünü, sürümünü, oluşturma ve güncelleme zamanlarını, boyutunu, bağlı yerel projeyi ve o projeden yapılacak güncellemenin neyi değiştireceğini (sayfa alanları, dosyalar, gerekli öğeler) tek listede gösterir. Tarayıcıda bir öğe seçildiğinde açıklaması (ya da Steam'in açıklama vermediği) ve birbirinden ayrı iki bölüm gösterilir: Steam'in bildirdikleri (tür, gerekli öğeler, yazarın izin verdiği oyun dalları, yayında kaydedilen sürüm, güncelleme zamanı, boyut, oylar) ve Steam kurduktan sonra öğenin kendi proje ayrıntılarının söyledikleri (proje ve sürüm, bu derlemenin istenen oyun sürümlerini çalıştırıp çalıştıramayacağı, gereken projeler, neleri değiştirebileceği). Steam'in vermediği bilgi uydurulmaz. Abone olunan bir öğe ancak Steam onu kurduktan ve bir denetimden geçtikten sonra kullanılır: proje ayrıntıları bu oyun tarafından okunabilir ve gerektirdiği her proje kabul edilen bir sürümde, döngü olmadan kuruludur (aynı projeyi iki öğe veriyorsa kendi eklentiniz, yoksa en eski öğe geçerlidir). Steam'in güncellediği bir öğe, kurulu sürümüyle kullanılmaya devam eder. Abonelikler sekmesi, abone olunan her öğenin durumunu (Steam bekleniyor, bayt sayısıyla iniyor, denetim bekliyor, kullanılabilir, gerektirdiği eksik ya da başarısız ve nedeni) listeler; tarayıcı da seçili öğe için aynısını söyler. Steam'in tamamlayamadığı bir indirme, örneğin disk doluyken, siz İndirmeyi yeniden dene'ye basana kadar yeniden istenmez. Bir kayıt yüklenmeden önce oyun, kaydın yapıldığı içeriği denetler: kullanılan bir proje güncellendi, kapatıldı, aboneliği bırakıldı ya da kullanılamıyorsa veya başka içerik açıksa her birini söyler ve sorduktan sonra kaydı saklanan kopyasından yükler ya da neden yükleyemediğini (kullanılabilir kopya yok, bir oyun güncellemesi, başka bir Steam hesabı ya da uygulaması, Steam çalışmıyor) ve nasıl düzeltileceğini söyler; kayıt dosyası ve süren oyun olduğu gibi kalır. Abonelikler sekmesindeki Saklanan içerik… bu kopyaları ve onlara bağlı kayıtları listeler, denetler ve kullanılmayanları kaldırır; bir kaydın bağlı olduğu kopya yalnızca kayıtların adını veren bir onaydan sonra, çalışan oyunun kullandığı ise hiçbir zaman kaldırılmaz. Öğe ve proje ayrıntıları bu oyunun sürümünü ve Steam dalını da gösterir; Abonelikler sekmesindeki Öğe sayfasını aç kullanılamayan bir öğeyi gösterir. Oyun çalışırken Steam onu başka bir dala geçirirse bir bildirim bunu söyler ve hiçbir şey kendiliğinden yeniden başlamaz. Bir sayfanın etiketleri türü ile Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art arasından seçilenlerdir; sayfa adımı sayfası yazılan dilleri gösterir (başka her Steam dili varsayılan sayfayı görür) ve zaten yayımlanmış bir öğe için Sayfayı Steam'den al…, Steam'deki sayfayı taslakla alan alan karşılaştırır ve yalnızca işaretlenen alanları alır. Steam olmadan abone olunan öğeler yüklenmez ve saklanan kopyalar kullanılmaz; ikisi de bir Steam hesabına ve uygulamasına aittir (demo ve tam oyun ayrı uygulamalardır, her birinin kendi öğeleri, taslakları ve içerik profilleri vardır). Bunlara ihtiyaç duyan bir kayıt bunu söyler; kendi projelerinizi oluşturmak, denetlemek, denemek, dışa ve içe aktarmak çevrimdışı çalışır. Deneme çalışırken tik süresini, belleği ve sprite atlasını ölçer; çalışma alanı bunları deneme raporuna iyi, izlenmeli ya da çok ağır diye derecelendirip ne işe yarayacağıyla ekler. İçerik ya da kota yüzünden başarısız olan bir yüklemenin açıklaması Steam sınırlarını söyler; biten bir yükleme ise yayımlamak bunu sınamadığı için abone olup yüklendiğini denetlemeyi hatırlatır. Bir yükleme ancak beş dakika ilerlemezse bırakılır, tamamlanan ya da iptal edilen görevler bir hafta sonra listeden çıkar; çalışan hiçbir oyunun kullanmadığı test oturumları yenileri başlarken silinir, yerel bir projede Enter düzenleyicisini açar ve bu pencereler her dilde 1280 × 720 ekrana sığar.

## Örnekler

Eklenti editörü bir eklentinin dosyalarını sizin yerinize yazar. **Gelişmiş** görünümü her tanımı metin olarak gösterir; örneğin oyununkini temel alan, canı daha yüksek kendi balçığınız:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

5 kare içindeki her şeye vuran bir yetenek:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

ve bu balçığı temel alan, canının yarısında yeteneği kullanmaya başlayan adı olan bir boss:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Bir harita bu boss'u adı olan bir karşılaşma olarak yerleştirir ve *Adı olan bir boss'u yen* ile kazanılır; **Bağımlılıklar** altında eklentiyi proje kimliği ve `>=1.0.0, <2.0.0` gibi bir sürüm aralığıyla ister.

## Tanımlar ve bağımlılıklar

Sürümlü eklentiler yerleşik davranış şablonlarıyla bağımsız ad alanlı sınıflar, düşmanlar, binalar ve karakollar; ayrıca beceriler, araştırmalar, olaylar, adlandırılmış patronlar, varlıklar ve diller ekler. Yeni kimlikler `namespace:name` biçimindedir; yerleşik bir kimliği korumak oyunun kendi içeriğini geçersiz kılar. Oyunun kendi dosyaları asla değiştirilmez. Görünüm paketleri oyun değerlerini değiştirmeden karakter veya arazi resimlerini değiştirir. Bir oyuncu yapısı bir etki taşıyabilir: belirli bir seviyeye ulaşınca menzildeki düşmanlara ya da kahramanlara sabit aralıklarla kullandığı bir saldırı, iyileştirme, kalkan ya da durum yeteneği. Yetenekleri yalnızca varlıklar ve diller olan bir paket yalnızca görünümler (skins) ve diller içerebilir; oyunun kullanamadığı bir görsel ya da ses yerleşik olanı yerinde bırakır.

Oyunun ya da gerekli bir eklentinin zaten sahip olduğu bir kahraman sınıfının, canavarın veya adlı bir boss'un yalnızca bazı sayılarını değiştirmek için kimliğini koruyun ve girdiyi `"adjust": true` ile işaretleyin: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Yalnızca verilen sayılar değişir (nitelikler ve aralıkları, eğilimler, ödüller ve dirençler); adı, görseli ve becerileri olduğu gibi kalır. Birden çok eklentinin ayarları yükleme sırasına göre uygulanır ve proje overrides yeteneğini bildirir.

Her proje kendi proje kimliğini, yazarını, sürümünü, desteklenen oyun sürümlerini, varlıklarını ve bağımlılıklarını kaydeder. İçerik, bağımlılıklarını izleyen sabit bir sırayla yüklenir; eksik ya da çakışan bir bağımlılık ya da bir bağımlılık döngüsü yüklenmesini durdurur. Eski projeler kendi biçimlerini ve sıralarını korur. Profiller değişiklikleri önizler ve sonraki oyuna uygulanır. İçerik profilleri seçili eklentileri yükleme sırasıyla listeler; her birinin kaynağını ve kurulu, çalışan oyunda kullanılan ve sonraki için seçilen sürümünü gösterir. Yukarı ve Aşağı sırayı yalnızca bağımlılıkların izin verdiği yerde değiştirir ve sıra aynı Steam hesabı ve uygulamasındaki bir sonraki yüklemeye uygulanır. Hiçbir şey değişmeden önce profil, uygulamanın neyi açıp kapatacağını ve kapanan bir eklentiyi kullanan haritaları, kampanyaları, eklentileri ve kayıtları listeler; bir soruna çift tıklamak eklentisini bulur, bir harita ya da kampanya gereken eklentileri önerebilir ve sunulmayan bir abone öğesi (kendi eklentinizin bir kopyası gibi) nedenini söyler.

## Varlıklar ve sınırlar

| Ne | Varlıklar ve sınırlar |
|---|---|
| Yetenekler | saldırı, iyileştirme, kalkan, durum, çağırma |
| Bir sınıfın yetenek ağacı | pasif yetenekler, istenildiği kadar ve seviye başına birkaç tane; her biri, kahraman gerektirdiği yetenekleri (aynı sınıfın yetenekleri, asla döngü olmadan) edindiğinde kendi seviyesinde öğrenilir |
| Bir sınıfın aktif yetenekleri | aynı ağacın düğümleri: bir ilk yetenek (kök) ve ağaçtan büyüyen en çok 12 yetenek. Her biri eklentinin bir yeteneğidir (asla çağırma değil), kahraman gerektirdiği her yeteneği edindiğinde kendi seviyesinde öğrenilir (sınıfın en çok 8 yeteneği, pasif ya da aktif; ilki için yok) ve her biri kendi bekleme süresini bekler. İlk aktif yeteneği olmayan bir sınıf, temel sınıfınınkini korur |
| Bir canavarın kendi yetenekleri | sıradan bir canavarın kullandığı en çok 4 yetenek (saldırı, iyileştirme, kalkan, durum ya da çağırma; her biri kendi bekleme süresiyle, yalnızca görüşünde bir kahraman varken, iyileştirme hariç; uyarılı olan önce yerde işaretlenir) ve darbelerinin ve atışlarının isabet ettiği kahramanda bıraktığı bir durum yeteneği. Adı olan bir boss bunun yerine evrelerine göre kullanır |
| Bir yapının etkisi | saldırı, iyileştirme, kalkan ya da durum yeteneği (asla çağırma değil), yapı seviyesi 1–3'ten itibaren 2 saniyeden 12 dakikaya kadar bir aralıkla kullanılır; durumlar üst üste binmez |
| Araştırma | bir özelliği değiştirir |
| Şato yolları | yolun binaları (oyunun ya da eklentinin kendi binaları), etkileri ve şato seviyesi 3'te ekledikleri, oyunun kendi yollarının kullandığı adlarla, ve hiç ya da iki ve daha fazla uzmanlık. Yerleşik bir yolun kimliğini taşıyan yol o yolun yerini tümüyle alır; yeni bir kimlik bir yol ekler, oyununkilerden sonra listelenir ve yolların olduğu her yerde sunulur. Metinleri eklenti editöründe eklentinin her dilinde yazılır. Yolu artık yüklü olmayan bir krallık hiç yol seçmemiş gibi oynar, kaydı ise seçimi saklar |
| Olaylar | altın, düşman dalgası, özellik artışı |
| Bosslar | 1–8 evre; isteğe bağlı kendi özellikleri (can, saldırı, savunma); ad bir dil anahtarı olabilir |
| Görünümler | arazi, kahraman sınıfları, canavarlar, binalar, düşman kaleleri; yalnızca görünüm |
| Türe göre görsel ve ses | kahraman sınıfları ve canavarlar: bir animasyon sayfası ya da sprite ve bir ses; binalar: bir sprite ve bir simge; düşman kaleleri: bir sprite; yetenekler: bir efekt; arazi görünümleri: bir sprite (opak çizilir); bir birimin ya da binanın görünümü: giydirdiği şey gibi; geri kalanı kullanılmaz, uyarı verilir |
| Eklenti görselleri ve sesleri | tüm etkin paketler için 256 MiB çözülmüş görsel (genişlik × yükseklik × 4), bir dosya bir kez sayılır, aşılırsa yerleşik görsel kalır; bellekte 64 MiB eklenti sesi |
| Yalnızca görsel ve dil içeren bir paket | yalnızca görünümler ve diller; diğer tanımlar reddedilir |
| Animasyon sayfası | PNG: 24 sütun × 5 satır |
| Sprite, simge, yetenek efekti | PNG; kenar başına 8192 piksel, 16 milyon piksel |
| Ses | WAV; mono ya da stereo, en çok 30 saniye |
| Bağlantı noktası | yatayda 0–1, dikeyde 0–1 |
| Efekt kareleri | 1–64 |
| Önizleme | 1 MiB altında |
| Taşınabilir proje | en çok 2048 dosya, toplam 64 MiB, dosya başına 16 MiB |
| Harita | kenar başına en çok 2048 kare |
| Kampanya | en çok 127 bölüm haritası |
| Bir tetikleyicinin dalgası | şatoya ya da yola yürüyen 1–32 düşman |
| Bir tetikleyicinin açtığı zemin | 1–40 karelik bir yarıçap |
| Bir tetikleyicinin ödülü | 1–99999 altınlık bir ödül, 0–6000 tiklik bir süre (20 dakika) |
| Bir sınıfın keşif menzili | 10–400 kare |
| Bir sınıfın geri çekilme noktası | canının %15–%50'si |
| Bir sınıfın eğilimleri (keşif, avlanma, çalma, destek, her bayrak ve iş türü) | 0–3 |

## Oyun sürümü uyumluluğu

**Desteklenen oyun versiyonları**, bir projenin kabul ettiği oyun sürümlerini sınırlar. `*` eski projeler dahil hepsini kabul eder. Belirli bir aralık yalnızca sürümünü bildiren ve bu aralığa uyan bir oyun sürümü tarafından kabul edilir; aksi halde denetim, yükleme ve yayımlama reddedilir. Şimdilik `*` kullanın: oyun henüz bir aralığın eşleşebileceği bir yayın sürümü bildirmiyor. Bir projenin kendi sürümü ve Steam dal adları oyunun sürümü değildir.

## Sırada ne var?

- [İlk görevimi nasıl denerim?](creator-tutorial.md)
- [Dili nasıl değiştiririm?](i18n.md)
- [Oynanabilir bir harita nasıl yapılır?](editors.md)
- [Wayward Crown](../index.md)
