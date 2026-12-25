---
title: "Yapımcı eğitimi"
description: "İlk görevimi nasıl denerim?"
---

## İlk görevimi nasıl denerim?

Bir örneği kopyala ve tek bir zafer koşulu bırak. Önce kazandırmaması gereken bir şey yap, sonra hedefi tamamla. Yalnızca ikincisi kazandırıyorsa bir dalga daha ekle.

<nav class="guide-links" data-search="Ara" aria-label="Sırada ne var?">

[Harita ve Kampanya Editörü](editors.md)  ·  [Eklenti Geliştirme](plugins.md)  ·  [Yerelleştirme](i18n.md)

</nav>

**Frostfang örneği (içerik paketi + harita)** → **İçeriği doğrula** → **Deneme oyunu**

**Yaratıcı ve Steam Atölyesi** sayfasından başla (ana menü, Haritalar ve Kampanyalar ya da Eklenti Yöneticisi). Steam yalnızca yayımlamak için gerekir.

## Ortak adımlar

1. **Yeni proje**: bir şablon, ad ve klasör seç. Pencere projenin nereye konacağını gösterir.
2. **Projeyi düzenle**: değiştir, sonra kaydet. Denetim, deneme oyunu ve yayımlama kaydedilmiş dosyaları kullanır.
   - Eklenti, eklenti editöründe açılır.
   - Harita ya da kampanya, **Harita / Kampanya Editörünü Aç** ile ayrı bir pencerede açılır. Orada yalnızca projenin gerektirdiği içerik vardır.
3. **İçeriği doğrula**: her sorunun yerini söyler. Editörü orada açmak için soruna çift tıkla.
4. **Deneme oyunu**: yalnızca bu proje ve gerektirdikleriyle ayrı bir oyun. Raporda neyin yüklendiği yazar. Oyun açıkken tick süresini, belleği ve resim atlasını “iyi”den “çok ağır”a kadar değerlendirir.
5. **Dışa aktar…**: saklamak ya da paylaşmak için ZIP ya da klasör olarak kaydet. Proje kimliği değişmez.
6. **Atölye'de yayımla**: önce Steam'i aç.
   - İlk deneme için **Gizli** seç.
   - **Kontrol et ve gözden geçir**'e, sonra **Yayını gönder**'e tıkla. Ondan önce Steam'e hiçbir şey gönderilmez.
   - Yayımlamak, öğenin yüklenip yüklenmediğini denemez. Onu **Atölyeye Göz At** içinde bul, **Abone ol**'a tıkla ve **Abonelikler**'de kullanılabilir görünmesini bekle.

## Frostfang örneği (bitmiş bir içerik paketi ve haritası)

Açıp inceleyebileceğin bitmiş bir örnek.

- Pakette bir kahraman sınıfı (Ayaz Muhafızı), bir canavar (Kırağı Yetisi), sınıfı getiren salon, canavarın çıktığı in, iki yetenek, bir araştırma ve adlı bir boss var. Her birinin kendi resmi ve sesi var.
- Harita bu paketi gerektirir. Boss'u yenince kazanırsın.
- **Yeni proje**'de öteki Atölye kategorilerinin de bitmiş örnekleri var. Adları **Örnek:** ve kategoriyle başlar. Her biri kendi projen olarak kopyalanır.

1. Haritayı arazi editöründe aç ve **Nesneler…** düğmesine bas. Her tanımın oyundaki hangi şeyi temel aldığını görürsün. Bir sayıyı ya da adı değiştir, kaydet ve haritaya yerleştir.
2. **Deneme oyunu**'na bas. Haritayı kaydeder, sonra yalnızca bu paketle oynatır.
3. Önce paketi, sonra haritayı yayımla. Yayımlama penceresi paketin Atölye öğesini gerekli öğe olarak önerir.

## Harita

32×32 bir harita. Bir şato, onun iki kare doğusunda 100 altınlık bir sandık ve 500 başlangıç altını var. Sandıkları toplayınca kazanırsın.

1. Arazi editöründe araziyi boya, binaları, kaleleri ve sandıkları yerleştir. Kaydet.
2. **İçeriği doğrula**, kahramanların şatodan ulaşamadığı kale, sandık ya da boss için uyarır.
3. Yayımladığın her değişiklikte **Proje sürümü**'nü yükselt. Eski sürümle yapılan kayıtlar onun bir kopyasını saklar.

## Kampanya

İki bölüm, her birinin kendi haritası var. İki haritada da aynı şato ve sandık bulunur. Kampanya dosyası sırayı ve her bölümün başlığını, hikâye metnini ve başlangıç altınını belirler.

1. Arazi editöründe kampanya panelini aç. Bölüm sırasını, zafer koşullarını, hikâye metnini, aktarılanları ve tetikleyicileri ayarla.
2. **Deneme oyunu** istediğin bölümden başlayabilir.
3. Bir bölüm bir eklentinin birimlerini kullanıyorsa, o eklentinin projesini `>=1.0.0, <2.0.0` gibi bir sürüm aralığıyla **Bağımlılıklar**'a ekle.

## Krallık görevi (tek bölüm: brifing, ödüller, dalgalar, boss)

Tek bir krallık bölümü. İçinde brifing, kasaba, bir in, krallığın “Keşfet”, “Öldür” ve “Savun” bayrakları, önceden haber verilen iki dalga, adlı bir boss ve isteğe bağlı bir hedef var. Onu kampanya panelinde aç, sonra ortak adımları izle.

## Eklenti

Şablonda bir kahraman sınıfı, bir düşman, sınıfı getiren bir bina, düşmanı gönderen bir kale, bir yetenek, bir araştırma, bir olay, adlı bir boss, bir kare görünümü ve İngilizce bir dil dosyası var. Hepsi projenin kendi ad alanını kullanır.

1. **Nesneler** sekmesinde düzenle.
   - Çubuktan bir tür seç. Tanımlar oyundaki adı ve resmiyle listelenir, seçili olanın önizlemesi görünür.
   - **Yeni…** bir tanım ekler. Neyi temel alacağını seç ve ona bir ad ver.
   - Resmi ve sesi tanımın kendi satırlarında seç ya da içe aktar.
   - Özellik formundaki gri değerler temel tanımdan gelir. Oyunun sınırları dışındaki bir değer hemen işaretlenir.
   - Eklentinin her dili için adın altında bir satır var. **Dil ekle** ile eklentiye yeni bir dil eklersin.
   - Bir şato yolunun etkileri ve uzmanlıkları için tabloları, öteki metinleri için satırları var.
   - **Gelişmiş**, ID ile ekleme satırını ve tanımın JSON'unu gösterir.
2. Resim dosyalarını **Varlıklar** sekmesine bırak. Her biri boyut ve bellek sınırlarıyla birlikte gösterilir. Şablondaki kare görünümü örnek resim olarak `preview.png` kullanır, onu burada değiştir.
3. Gerekirse oyunun kendi içeriğinin yerine seninkini koy.
   - **Oyundan kopyala…**, oyundaki bir karakterin tam kopyasını özgün ID'siyle ekler. Kopyan, kullanıldığı her yerde aslının yerini alır.
   - Yerleşik bir ID'si olan tanım (örneğin tabanı `SLIME` olan `SLIME`), eklenti açıkken oyunun kendi balçığını değiştirir.
   - Birkaç eklenti aynı şeyi değiştiriyorsa hangisinin geçerli olduğunu **İçerik profilleri** gösterir.
4. Sürümleri ayarla. **Proje sürümü** projenin kendi sürümüdür. **Desteklenen oyun sürümleri** kabul ettiği oyun sürümlerinin aralığıdır (`*` hepsi demektir).

## Boss eğitimi (eklenti + iki bölümlük kampanya)

İçinde bir eklenti ve onu gerektiren iki bölümlük bir kampanya olan bir klasör. İkinci bölümü, eklentideki adlı boss'u yenerek kazanırsın.

1. Kampanyanın **Bağımlılıklar** alanında eklentinin projesi ve sürümü yazar, bu yüzden deneme oyunu eklentiyi de yükler.
2. Önce eklentiyi, sonra kampanyayı yayımla. Yayımlama penceresi eklentinin Atölye öğesini gerekli öğe olarak önerir.
3. Her değişiklikte eklentinin **Proje sürümü**'nü yükselt. Kampanyanın sürüm aralığını onu kabul edecek kadar geniş tut.

## İsteğe bağlı harabe verileri

Bir haritada ya da kampanya bölümünde en fazla iki harabe olabilir. Bunları harabe editöründe (**Harabe dalları**) ayarla.

- Harabe, haritada zaten duran bir binaya konan Antik işaret kulesi, Mühürlü mezar ya da Kayıp istasyondur.
- Bir harabe, sabit seçeneklerinden en fazla iki karar sunar. Başka bir şey kabul edilmez.
- Harabeyi bulmak bedavadır ve süre başlatmaz.

## İsteğe bağlı goblin ikmali

Bir haritada ya da kampanya bölümünde en fazla dört Goblin Kampı karakol kurabilir. Listeye almadığın kamplar her zamanki gibi baskın yapar.

Goblinler şunları yapar:

- Bir ikmal taşıyıcısı ve eskortları kurulacak yere yürür. İş, taşıyıcı varınca başlar ve yaşayan bir işçi ister.
- Konvoylar, eskortlar, savunucular ve baskınlar tek bir birim sınırını paylaşır: kaynak başına en fazla dört tur ve 64 yeni birim.
- Oyuncular keşfettikleri taşıyıcıya “Öldür” ödülü koyabilir. Taşıyıcı ölünce yükü yok olur ve üretim gecikir. Eskortları savaşmaya devam eder.
- Karakola yapılırken de saldırılabilir. Bitene kadar yeni savunucusu olmaz.
- Karakol yıkılırsa henüz çıkmamış baskınlar gecikir ve zayıflar. Akıncılar yine ana inde toplanır.
- Ana in yıkılırsa yeni üretim durur. Yaşayan birimler ve karakollar kalır.
- Karakollar ve yıkıntıları zafer için sayılmaz.

Harita ya da kampanya editöründeki **İn genişlemesi** formunda ayarla:

- Haritada zaten duran en fazla dört Goblin Kampı seç.
- Koruma, hazırlık, teslim, inşaat, toplanma ve bekleme sürelerini ayarla. Süreler oyun saniyesidir, 0,2 adımla değişir.
- Tur sayısını, ortak birim sınırını ve eskortları ayarla.
- Kaynak başına en fazla sekiz yasak dikdörtgen işaretle.
- Haritadaki karakol sınırını birden dörde kadar ayarla. Konvoy yola çıkmadan bir yer ayırır, karakol da yıkılana kadar o yeri tutar. Boş yer yoksa öteki kaynaklar bekler ve birim göndermez.
- Genişlemeyi kapatmak için haritadaki bütün kaynakları temizle.
- Haritada açık olsa bile bir kampanya bölümü genişlemeyi kapatabilir. Kapatmazsa ve kendi listesi boşsa haritanın ayarlarını kullanır.
- Aynı kaynak iki kez seçilmişse, kaynak haritada yoksa ya da dikdörtgen haritanın dışındaysa form kaydedilmez.

Önceden uyarı veren canavar ve boss yetenekleri, hedef seçmek için bir kullanım menzili (1–32 kare) alabilir. Yarıçap yine vurduğu alandır. Yeteneği kullanan ölürse uyarı iptal olur.

Haritadaki **Düşman ikmal istihbaratı** katmanı inleri, karakolları, konvoyları ve yolları krallığın son gördüğü hâliyle gösterir. Bir yolda en fazla on altı nokta tutulur. Yeniden keşfedince güncellenir.

Sandbox Modu'nda **Goblinler ileri karakol kurar** baştan açıktır. Kampanyalar kendi ayarlarını kullanır.

## Şablonlarda asla bulunmayanlar

Şablonda gerçek bir Atölye öğe kimliği, Steam hesabı ya da tam dosya yolu yoktur. Proje kimliğini senin bilgisayarın üretir. Dosya adları projeye göre yazılır.

## Sırada ne var?

- [Oynanabilir bir harita nasıl yapılır?](editors.md)
- [Değişiklikler neden görünmüyor?](plugins.md)
- [Dili nasıl değiştiririm?](i18n.md)
- [Wayward Crown](../index.md)
