import Link from "next/link";
import { buttonVariants, Icon } from "tamga-ui";
import { ArrowRight, Layout, Shapes, SquaresFour, Translate } from "tamga-ui/icons";

/* Dört sayı kartının glifleri, `sayiKartlari` ile AYNI sırada. Kit Phosphor'un
   tamamını da geçiriyor; bunlar kürasyonlu kümede yok ama aynı kapıdan geliyor. */
const SAYI_GLIF = [SquaresFour, Layout, Translate, Shapes];
import { TanitimBasligi } from "@/components/shell";
import { SiteSahnesi, UrunSahnesi } from "@/components/acilis-sahneleri";
import { Baslamak } from "@/components/baslamak";
import { CanliOnizleme } from "@/components/canli";
import { findPage, navFor } from "@/content/nav";
import { KATMAN_GIRIS, yol } from "@/content/yollar";
import SAYILAR from "@/content/counts.json";
import KAPI_DEMO from "@/content/kapi-demo.json";
import { KapiZinciri } from "@/components/kapilar";
import { Masalar } from "@/components/masalar";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * Tanıtım sayfası — ve bilerek dokümandan AYRI.
 *
 * Bir zamanlar burası dokümanın kabuğunun içindeydi: yanında 81 satırlık bir
 * menü vardı ve "bu nedir" diye gelen birine hiçbir şey anlatmıyordu. Şimdi
 * kendi düzeninde, tam genişlikte, kendi tip ölçeğiyle.
 *
 * DÖRT ZİYARETÇİ VAR ve bu sayfa ikisi için: Ercüment ya da bir müşteri
 * ("nasıl görünüyor"), ve npm'den gelen bir yabancı ("bu ne"). Ekipten biri ve
 * projeye katılan bir freelancer zaten doğrudan dokümana gidiyor — onlara üst
 * şeritteki bağlantı yeter.
 *
 * SAYFA KENDİ KANITI. Buradaki her bileşen `tamga-ui`'den geliyor; ekran
 * görüntüsü, mockup ya da yeniden çizilmiş bir taklit yok. Bir kit tanıtımının
 * kendi kitini kullanmaması, söylediği şeyi çürütür.
 */

/**
 * SAYILAR YAZILMIYOR, SAYILIYOR.
 *
 * Bu sayfa "doksan altı bileşen", "elli yedi sınıf", "altı kapı" diyordu;
 * gerçek sayılar 102, 83 ve 13'tü. Üçü de bir zamanlar doğruydu ve hiçbiri
 * güncellenmedi. Bir tasarım sisteminin ana sayfasındaki yanlış sayı, o
 * sistemin disiplinine dair verebileceği en kötü reklam. `counts.json` her
 * build'de kaynaktan üretiliyor.
 */
const S = SAYILAR;
const SITE_SAYI = SAYILAR.siteBilesen;

const T = {
  tr: {
    canliTitle: "Senin markan bu panelde ve bu sitede nasıl görünürdü?",
    canliBody:
      "Aşağıdaki panel ve site Tamga'nın bileşenleriyle kuruldu ve gerçekten çalışıyor: menüde gezin, hesapları süz, seç, arşivle; sekmeden siteye geç. Sonra yukarıdan kendi ürününün adını ve marka rengini gir; panel de site de o an senin markana döner.",
    canli: {
      daralt: "Menüyü daralt",
      genislet: "Menüyü genişlet",
      masa: "Kontrol masası",
      canli: "canlı",
      ad: "Ürününün adı",
      adIpucu: "Menüde, sekmede ve adres çubuğunda.",
      renk: "Marka rengin",
      ozelRenk: "Kendi rengim",
      kutular: [
        { hex: "#1e4fd8", label: "Tamga mavisi" },
        { hex: "#e02938", label: "Kırmızı" },
        { hex: "#0f766e", label: "Zümrüt" },
        { hex: "#7c3aed", label: "Mor" },
        { hex: "#d97706", label: "Kehribar" },
        { hex: "#0a1f3d", label: "Lacivert" },
        { hex: "#db2777", label: "Pembe" },
        { hex: "#65a30d", label: "Yeşil" },
      ],
      kontrast: "Kontrast",
      kontrastIyi: "Düğme yazısı okunuyor.",
      kontrastZayif: "Düğme yazısı bu renkte zorlanıyor.",
      temaMenu: "Tema ve menü",
      acik: "Açık",
      koyu: "Koyu",
      dar: "Dar",
      genis: "Geniş",
      tasi: "Bunu projene taşı",
      sifirla: "Baştan başlat",
      ara: "Panelde ara",
      hesapAra: "Hesap ara",
      profil: "Profil",
      gorunumAyarlari: "Görünüm ayarları",
      cikis: "Çıkış yap",
      genelBakis: "Genel bakış",
      hesaplar: "Hesaplar",
      ayarlar: "Ayarlar",
      yeniHesap: "Yeni hesap",
      kaydet: "Kaydet",
      kpi: [
        ["Aktif kullanıcı", "12.480", "son 30 gün", 8],
        ["Yeni hesap", "184", "bu hafta", 23],
        ["Aylık gelir", "₺842K", "bu ay", 12],
        ["Açık destek", "17", "bugün", -31],
      ] as [string, string, string, number][],
      gelir: "Gelir · 30 gün",
      gelirSeriler: ["Abonelik", "Tek seferlik"],
      gelirGunler: ["1", "5", "10", "15", "20", "25", "30"],
      planDagilimi: "Plan dağılımı",
      planlar: ["Ücretsiz", "Pro", "Kurumsal"],
      hesapBirimi: "hesap",
      hedefler: "Bu ayın hedefleri",
      hedef: [
        ["Yeni hesap", 72],
        ["Yenileme oranı", 91],
        ["Destek yanıtı", 46],
      ] as [string, number][],
      kurulum: "Kurulum",
      adimlar: ["Hesap", "Ekip", "Ödeme", "Yayın"],
      sonSiparisler: "Son siparişler",
      siparisler: [
        ["#1042", "Ayşe Demir", "Teslim edildi", "positive"],
        ["#1041", "Mert Aksoy", "Hazırlanıyor", "elevated"],
        ["#1040", "Zeynep Kaya", "İade sürecinde", "caution"],
        ["#1039", "Can Öztürk", "Kargoda", "info"],
      ] as [string, string, string, string][],
      siparisNo: "No",
      musteri: "Müşteri",
      etiketler: ["Öncelikli", "Yeni", "Kurumsal"],
      rapor: "Rapor indir",
      haftalik: "Haftalık kayıt",
      gunler: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"] as const,
      sonHareketler: "Son hareketler",
      hareketler: [
        ["Ayşe Demir kurumsal plana geçti", "2 dk"],
        ["Mert Aksoy davet edildi", "1 sa"],
        ["Zeynep Kaya askıya alındı", "3 gün"],
        ["Yedekleme tamamlandı", "dün"],
      ] as const,
      durum: "Durum",
      durumlar: ["Tümü", "Aktif", "Davetli", "Askıda"] as const,
      plan: "Plan",
      son: "Son",
      hesap: "Hesap",
      secili: "hesap seçili",
      arsivle: "Arşivle",
      vazgec: "Vazgeç",
      bosSuzgec: "Bu süzgeçle hesap kalmadı.",
      oncekiSayfa: "Önceki sayfa",
      sonrakiSayfa: "Sonraki sayfa",
      sayfaNo: "Sayfa {n}",
      sayfaOzet: "{ilk}–{son} / {toplam}",
      yerel: "tr-TR",
      kayitSonra: "Şu tarihten sonra",
      takvim: {
        previousMonth: "Önceki ay",
        nextMonth: "Sonraki ay",
        open: "Takvimi aç",
        clear: "Tarihi temizle",
      },
      kapat: "Kapat",
      detay: "Hesap detayı",
      gorunum: "Görünüm",
      panelKapsam: "panel",
      urunAdi: "Ürün adı",
      urunAdiNot: "Menüde, sekmede ve adres çubuğunda.",
      markaRengi: "Marka rengi",
      markaRengiNot: "Palet ve iki tema bu tek renkten üretilir.",
      tema: "Tema",
      temaNot: "Sistem",
      kenarMenusu: "Kenar menüsü",
      kenarMenusuNot: "Serbest",
      bildirimler: "Bildirimler",
      bildirimSecenek: ["Yeni hesap açılınca", "Plan değişince", "Haftalık özet"] as const,
      sil: "Sil",
      silBaslik: "Hesabı sil",
      silGovde: "{ad} ve bu hesaba bağlı bütün veriler kalıcı olarak silinecek.",
      silindi: "silindi",
      logo: "Logo",
      logoNot: "Geniş menüde duran tam logo.",
      amblem: "Amblem",
      amblemNot: "Dar menüdeki kare işaret. Yoksa baş harf çizilir.",
      ornegeDon: "Örneğe dön",
      gorsel: {
        name: "Görsel",
        upload: "Yükle",
        replace: "Değiştir",
        remove: "Kaldır",
        empty: "Henüz görsel yok",
        errorType: "Yalnız PNG, JPG ya da SVG.",
        errorSize: "Dosya çok büyük.",
        errorUnreadable: "Dosya okunamadı.",
      },
      hesapMenu: "Hesap menüsü",
      arsivlendi: "hesap arşivlendi",
      kaydedildi: "Yeni hesap oluşturuldu",
      hesapAdi: "Selin Er",
      hesapPosta: "selin",
      sekme: "Önizleme",
      sekmePanel: "Yönetim paneli",
      sekmeSite: "Web sitesi",
      siteSekmesi: "Site",
      /* Web sitesi sekmesinin örnek sözlüğü: aynı markanın kamuya açık yüzü. */
      /* Web sitesi sekmesinin örnek sözlüğü: aynı markanın kamuya açık yüzü. Ürün uydurma:
         küçük işletmeler için vardiya planlama. {ad} ürün adıyla doluyor. */
      site: {
        sayfalar: ["Özellikler", "Çözümler", "Fiyatlandırma"],
        dene: "Ücretsiz dene",
        eyebrow: "Kafe · Mağaza · Restoran · 14 gün ücretsiz",
        heroOnce: "Ekibinin haftasını planlamak için ",
        heroVurgu: "beş tabloya",
        heroSonra: " ihtiyacın yok.",
        heroLead: "Vardiyayı sürükle, izni onayla, puantajı kapat. Tek uygulama, herkesin telefonunda.",
        indir: ["Web'de aç", "iPhone", "Android"],
        not: "14 gün ücretsiz · Kredi kartı gerekmez · Hesap açmana gerek yok",
        karolar: ["Vardiya", "İzin", "Puantaj", "Takas", "Bordro"],
        sahneOnce: "Hafta ",
        sahneVurgu: "beş dakikada",
        sahneSonra: " hazır.",
        sahneLead: "Ekibini ekle, kuralı bir kez söyle; {ad} haftayı kurar, sen yalnız onaylarsın.",
        adim1: "Ekibini ekle.",
        adim2: "Kuralı söyle.",
        ekip: ["Ayşe Demir", "Mert Aksoy", "Zeynep Kaya", "Can Öztürk", "Elif Şahin"],
        kural: "Hafta sonu en az iki kişi. Ayşe pazartesi izinli, Mert kapanışı sevmez, Can haftada en çok 30 saat.",
        ornek: "Başka örnek gör",
        haftaBaslik: "Hafta hazır",
        gunler: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"],
        vardiyalar: ["Sabah", "Akşam", "Kapanış"],
        bandOnce: "Bir şubeye değil, ",
        bandVurgu: "hepsine",
        bandSonra: " aynı anda.",
        bandMetin: "Şubeyi seç, kuralı bir kez yaz; 48 şube de olsa hepsinin haftası aynı anda kurulur.",
        bandEtiket: "Şube tipleri",
        subeler: [
          ["Kafe", "6 kişi"],
          ["Mağaza", "12 kişi"],
          ["Restoran", "18 kişi"],
          ["Depo", "9 kişi"],
          ["Eczane", "4 kişi"],
        ] as [string, string][],
        rozet: ["48", "şube"] as [string, string],
        yapmazOnce: "Ne ",
        yapmazVurgu: "yapmadığını",
        yapmazSonra: " da söyleyelim.",
        yapmazLead: "Benzer araçların çoğu bu dört şeyi yapıyor. {ad} bilerek yapmıyor.",
        yapmaz: [
          ["Fazla mesaiyi saklamaz.", "Haftalık saat sınırı aşılınca kırmızı yanar; müdüre değil, önce çalışana görünür."],
          ["Kağıt çıktı istemez.", "Hafta herkesin telefonunda; değişince herkes aynı anda görür, pano aramaz."],
          ["Kişi başı ücret almaz.", "Şubenin ücreti sabit; ekibe üç kişi eklemek faturayı değiştirmez."],
          ["Hesap açtırmaz.", "Çalışan linke dokunur, haftasını görür. Parola yok, uygulama mağazası yok."],
        ] as [string, string][],
        fiyatOnce: "Her şube için ",
        fiyatVurgu: "tek fiyat",
        fiyatSonra: ".",
        fiyatLead: "Ekibin kaç kişi olursa olsun. Yıllık ödersen iki ay bizden.",
        paketler: [
          ["Kafe", "₺290", "/ ay", ["10 kişiye kadar", "Vardiya ve izin", "Telefonda hafta"]],
          ["Mağaza", "₺590", "/ ay", ["30 kişiye kadar", "Puantaj ve takas", "Şube raporu"]],
          ["Zincir", "₺1.490", "/ ay", ["Sınırsız kişi", "Bütün şubeler", "Bordroya aktarım"]],
        ] as [string, string, string, string[]][],
        enSevilen: "En sevilen paket",
        satinAl: "Başla",
        ctaOnce: "Pazartesi sabahı ",
        ctaVurgu: "hazır bir hafta",
        ctaSonra: " ile başla.",
        ctaMetin: "14 gün ücretsiz. Vazgeçersen tek tıkla kapat; verin sende kalır.",
        ctaRozet: "Bu hafta 1.240 vardiya planlandı",
        altSutunlar: [
          ["Ürün", ["Özellikler", "Fiyatlandırma", "Yol haritası"]],
          ["Şirket", ["Hakkında", "Blog", "İletişim"]],
          ["Yardım", ["Kurulum", "Sık sorulanlar", "Durum"]],
        ] as [string, string[]][],
        telif: "© 2026 {ad}. Tüm hakları saklıdır.",
      },
    },
    markAdi: "Tamga amblemi",
    acilis: {
      eyebrow: "Açık kaynak",
      title: "Yazılım ürünleri ve web siteleri için açık kaynak tasarım sistemi.",
      lead: "Tablo, form, filtre gibi ürün bileşenlerini ve hero, tanıtım, kapanış gibi site bölümlerini tek pakette topluyor. İkisi aynı renk ve yazı ayarlarını paylaştığı için ürününüzle siteniz aynı markadan görünür. Dokümanı Türkçe ya da İngilizce okuyabilirsiniz.",
      urun: {
        ust: "01 · Product UI",
        sayi: `${SAYILAR.bilesen} bileşen`,
        baslik: "Ürün Arayüzleri",
        metin:
          "Tablolar, formlar, filtreler ve hazır ekran düzenleriyle uygulamanızın farklı bölümlerini oluşturun.",
        git: "Bileşenleri keşfet",
      },
      site: {
        ust: "02 · Website UI",
        sayi: `${SITE_SAYI} bileşen`,
        baslik: "Web Siteleri",
        metin:
          "Hero, menü, içerik ve CTA gibi hazır bölümlerle web sitenizi oluşturun. Bileşenlerin renklerini markanıza göre ayarlayabilirsiniz.",
        git: "Bileşenleri keşfet",
      },
      ortak: "Ortak temel",
      ortakMetin: "Aynı token'lar, tema ve ikonlar",
      /* İki sahnenin örnek sözlüğü: var olmayan bir ürün ve onun geri bildirim sitesi, ad vermeden. */
      urunSahne: {
        ciro: "Ciro",
        ciroDeger: "₺48.2K",
        siparisler: "Siparişler",
        kaydet: "Kaydet",
        vazgec: "Vazgeç",
        satirlar: [
          ["#1042", "Teslim edildi", "positive"],
          ["#1041", "Hazırlanıyor", "elevated"],
          ["#1040", "İade sürecinde", "caution"],
        ] as [string, string, string][],
        yeniHesap: "Yeni hesap",
        yeniHesapDeger: "184",
        ekip: ["Ayşe Demir", "Mert Aksoy", "Zeynep Kaya", "Can Öztürk"],
      },
      siteSahne: {
        etiket: "En sevilen",
        baslikOnce: "Önerini ",
        vurgu: "paylaş",
        baslikSonra: ", oyla, izle.",
        sirala: "Sırala",
        secenekler: [
          { value: "trend", label: "Yükselen" },
          { value: "top", label: "En çok destek" },
          { value: "new", label: "En yeni" },
        ],
        soz: "Bu hafta en çok desteklenen öneri karanlık mod oldu. 212 oy.",
        gonder: "Öneri gönder",
        asama: "Geliştiriliyor",
        destek: { on: "Destekledin", off: "Destekle", name: "Destekle" },
      },
    },
    ctaRepo: "GitHub",

    tokenEyebrow: "Token katmanı",

    whatTitle: "İçinde ne var",
    whatLead: "İki yüzün de her parçası. Hepsi senin renginde.",

    startTitle: "Üç adım. Beş dakika bile sürmüyor.",
    startBody:
      "Tamga sıradan bir npm paketi; ürün arayüzü de web sitesi de aynı paketten çıkıyor. Kur, stilini bağla, ilk bileşeni yaz. Yeni bir proje ya da bir sunucu gerekmiyor; var olan React projen yeterli.",
    gereksinim: ["React 19", "Tailwind v4", "Node 20+"] as const,
    baslamak: {
      sekme: "Hangi yüz için",
      adimlar: [
        ["Kur", "tek bir paket"],
        ["Stili bağla", "CSS dosyana üç satır"],
        ["İlk ekranı yaz", "bileşeni içe al, kullan"],
      ] as const,
      adimlarSite: [
        ["Kur", "aynı paket"],
        ["Stili bağla", "bir satır daha: site katmanının stili"],
        ["İlk sayfayı yaz", "bileşeni site katmanından içe al"],
      ] as const,
      dosya2: "src/app/globals.css",
      dosya3: "src/app/page.tsx",
      adres: "localhost:3000",
      bekliyor: "bekliyor",
      calisiyor: "çalışıyor",
      ipucu1: "Paket kuruldu. Stili bağlayınca bileşenler giyinir.",
      ipucu2: "Stil bağlandı. İlk bileşeni yazınca burada görünür.",
      ipucu3: "Kaydet'e bas: senin ilk Tamga ekranın.",
      ipucu3Site: "Senin ilk Tamga sayfan.",
      kaydet: "Kaydet",
      yayinda: "Yayında",
      kaydedildi: "Kaydedildi",
      siteEtiket: "Yeni",
      siteBaslik: "Haftan,",
      siteVurgu: "bir bakışta",
      rehber: "Kurulum rehberi",
      sablon: "Hazır ekranla başla",
    },

    componentsBody:
      "Her bileşenin kendi sayfası var: canlı örnek, kurallar, tipten üretilmiş props tablosu ve ilgili bileşenler. Türkçe ve İngilizce.",

    nameEyebrow: "Adı nereden geliyor",
    nameTitle: "Bir damganın işi, her yüzeyde aynı kalmaktı.",
    nameP1:
      "Tamga, bozkır halklarının hayvana, eşyaya ve taşa vurduğu mühürdü; bir şeyin kime ait olduğunu tek bakışta söylerdi. Kaşgarlı Mahmud, on birinci yüzyılda Oğuz boylarını sayarken yirmi birinin damgasını da çizmişti.",
    nameP2:
      "Bu işaretler süslü olsun diye değil, tanınsın diye çizildi. Kayaya kazınırken de sikkeye basılırken de kendisi kalması gerekiyordu.",
    nameP3:
      "Bir tasarım sisteminden beklediğimiz de bu: hangi ekranı açarsan aç, kimin ürünü olduğu belli olsun.",

    live: "Yayında",
    waiting: "Bekliyor",
    quiet: "Sessiz",
    score: "Örnek skor 87 / 100",
    good: "İyi",
    orders: "Sipariş",
    stock: "Stok",
    stockMeta: "48 kalem",
    cardBody: "Gövde, başlıkla aynı yatay ritmi paylaşır.",
    notify: "Bildirimler",

    /* Bölüm etiketleri numaralı: sayfa bir sıra izliyor ve okuyucu nerede
       olduğunu numaradan biliyor. */
    b05: "05 · Adı nereden geliyor",
    sayiKartlari: [
      [`${SAYILAR.bilesen}`, "bileşen", "Düğmeden takvime, tablodan diyaloğa."],
      [`${SAYILAR.sablon}`, "hazır ekran şablonu", "Liste, detay, ayarlar, giriş, pano…"],
      [`${SAYILAR.sayfa}`, "sayfa doküman", "Her biri Türkçe ve İngilizce."],
      [`${SAYILAR.ikon}`, "ikon", "Her üründe aynı anlama gelen."],
    ] as const,
    zincirTitle: `Her sürüm yayımlanmadan önce ${SAYILAR.kontrol} kontrolden geçiyor.`,
    zincirBody: `Kontrollerden biri bile takılırsa sürüm npm'e gönderilmiyor. Aşağıdan bir hata seçip kontrolleri çalıştırın, nerede takıldığını görün.`,
    zincir: {
      baslik: "Sürüm öncesi kontroller",
      canlandirma: "canlandırma",
      komut: "$ pnpm verify",
      soru: "Bir hata ekleyin",
      oynat: "Baştan oynat",
      seritAdi: "{n} adım, sırayla",
      kosuyor: "{n}. adım çalışıyor · {ad}",
      durdu: "{n}. adımda durdu",
      kalan: "Sonraki {n} adım hiç çalışmadı.",
      gecti: "Bütün adımlar geçti: sürüm yayımlanabilir.",
      basarisiz: "Kontrol başarısız oldu. Sorun giderilmeden sürüm yayımlanamaz.",
      nedenOnemli: "Neden önemli",
      varsayim:
        "Bu bir canlandırma, kontroller şu an çalışmıyor. Örneklerdeki hatalar kodda yok; her biri bir kez kasten yapılıp zincir koşturuldu ve çıktı satırları o koşudan.",
      ozet: "{n} adım: {k} kural kontrolü ve {d} derleme ve test adımı. Sayılar verify betiğinden üretiliyor.",
      incele: "Kontrolleri incele",
      inceleHref: "https://github.com/mantiksal/tamga/blob/main/GELISTIRME.md",
      kategoriler: { urun: "Ürün Arayüzleri", site: "Web Siteleri", ortak: "İki alan", dokuman: "Doküman", derleme: "Derleme ve test" },
      senaryolar: {
        yok: {
          ad: "Hata yok",
          baslik: `${SAYILAR.kontrol} kontrolün hepsi çalıştı, hiçbiri takılmadı.`,
          sonuc: "",
        },
        fizik: {
          ad: "Gölgeyi kenardan ayır",
          baslik:
            "Gölgenin rengi kenarın rengiyle aynı değil. Hiçbir şey hata vermez, yüzey yalnız ucuz hissettirir ve kimse nedenini bulamaz.",
          sonuc: "Sürüm yayımlanmadı.",
        },
        ceviri: {
          ad: "Bir metni çevirmeden bırak",
          baslik:
            "Bir sözlük anahtarı yalnız bir dilde var. Sayfa açılır, o dili kullanan kişi boş bir yer görür ve kimse hata bildirmez.",
          sonuc: "Sürüm yayımlanmadı.",
        },
        tema: {
          ad: "Koyu temada bir rengi unut",
          baslik:
            "Renk açık temada tanımlı, koyuda değil. Patlamaz: sessizce açık temanın değerine düşer, ve marka gece yarım kalır.",
          sonuc: "Sürüm yayımlanmadı.",
        },
        kontrast: {
          ad: "Okunmayan bir renk seç",
          baslik:
            "Yazı zeminin üstünde 2.17 kontrast veriyor, en az 4.5 olmalı. Bu eşiğin altındaki yazı birçok ekranda okunmuyor.",
          sonuc: "Sürüm yayımlanmadı.",
        },
      },
    },
    masaBody:
      "Tablodan takvime, diyalogdan bildirime: hepsi aynı fizikle basılıyor, aynı gölgeyle yükseliyor. Masadaki her parça çalışıyor; bir kategoriye gel, o aile öne çıksın.",
    siteMasa: {
      ozet: "site bileşeni",
      ozetVurgu: "· bunların {k}'i bu masada, hepsi çalışıyor",
      kategoriler: ["Masadakiler", "Layout", "Navigation", "Forms", "Content"] as const,
      alt: "{n} site bileşeninin {k}'i",
      altVurgu: "bu masada. Adlar kodda yazılacak adlar; açıklamalar dokümanın kendi satırı.",
      hepsiniGor: "Hepsini gör",
      karo: {
        heroOnce: "Ekibinin haftasını planlamak için ",
        heroVurgu: "beş tabloya",
        heroSonra: " ihtiyacın yok.",
        heroLead: "Vardiyayı sürükle, izni onayla, puantajı kapat. Tek uygulama, herkesin telefonunda.",
        indir: ["Web'de aç", "iPhone", "Android"] as const,
        not: "14 gün ücretsiz · Kredi kartı gerekmez",
        bolumBaslik: "Hafta",
        bolumLead: "Ekibini ekle, kuralı bir kez söyle; haftayı biz kurarız, sen yalnız onaylarsın.",
        eyebrow: "Kafe · Mağaza · Restoran",
        sayfalar: ["Özellikler", "Çözümler", "Fiyatlar"] as const,
        dene: "Ücretsiz dene",
        menu: "Çözümler",
        menuler: ["Kafe", "Mağaza", "Restoran"] as const,
        ctaOnce: "Pazartesi sabahı ",
        ctaVurgu: "hazır bir hafta",
        ctaSonra: " ile başla.",
        ctaMetin: "14 gün ücretsiz. Vazgeçersen tek tıkla kapat; verin sende kalır.",
        sirala: "Sırala",
        secenekler: ["Yükselen", "En çok destek", "En yeni"] as const,
        cip: "Kafe",
        karolar: ["Vardiya", "İzin", "Bordro", "Takas", "Puantaj"] as const,
        promptEtiket: "Ne planlayalım?",
        promptYer: "Hafta sonu en az iki kişi…",
        promptEylem: "Kur",
        vurguOnce: "Kural bir kez, hafta ",
        vurgu: "hazır",
        durak: "Fiyatlandırma",
        etiketler: ["En sevilen", "Yeni"] as const,
        asama: "Aşama",
        asamaSatirlari: [
          ["Kafe Kadıköy", 4],
          ["Mağaza Nişantaşı", 3],
          ["Restoran Bebek", 1],
        ] as [string, number][],
        secimAd: "Şube tipi",
        secimler: ["Kafe", "Mağaza", "Restoran"] as const,
        destek: { on: "Destekledin", off: "Destekle", name: "Destekle" },
        panelBaslik: "Bir kez söyle, her hafta uygulansın",
        panelSoz: "Hafta sonu en az iki kişi, kapanışı sevmeyen kapanışa yazılmaz. Kural bir kez girilir.",
        panelDugme: "Kuralları gör",
        kaydirici: "Önce ve sonra",
        once: "Önce",
        sonra: "Sonra",
        kucukResim: "Görsel",
        altSutunlar: [
          ["Ürün", ["Özellikler", "Fiyatlar", "Yol haritası"]],
          ["Çözümler", ["Kafe", "Mağaza", "Restoran"]],
          ["Şirket", ["Hakkında", "Blog", "İletişim"]],
          ["Yardım", ["Kurulum", "Sık sorulanlar", "Durum"]],
        ] as [string, string[]][],
        telif: "© 2026 · Tüm hakları saklıdır.",
      },
    },
    masa: {
      renk: "Rengin",
      renkDegistir: "değiştir",
      ozet: "bileşen",
      ozetVurgu: "· bunların {k}'i bu masada, hepsi çalışıyor",
      kategoriler: [
        "Masadakiler",
        "Veri",
        "Form",
        "Eylem",
        "Blok",
        "Grafik",
        "Katman",
        "Geri bildirim",
        "Gezinme",
      ] as const,
      alt: "{n} bileşenin 15'i",
      altVurgu: "bu masada. Hepsi aynı token'lardan, hepsi iki temada.",
      hepsiniGor: "Hepsini gör",
      karo: {
        tabloAdi: "Hesap tablosu",
        hesap: "Hesap",
        durum: "Durum",
        mrr: "Aylık",
        secili: "seçili",
        sirala: "Sırala",
        satirSec: "Satırı seç",
        oncekiAy: "Önceki ay",
        sonrakiAy: "Sonraki ay",
        kaydet: "Kaydet",
        vazgec: "Vazgeç",
        duzenle: "Düzenle",
        sil: "Sil",
        bildirimler: "Bildirimler",
        otomatikYedek: "Otomatik yedek",
        aylik: "Aylık",
        yillik: "Yıllık",
        fatura: "Faturalama",
        ara: "Ara",
        plan: "Plan",
        tarih: "Tarih",
        suzgecYok: "Süzgeç yok · bir alana tıkla",
        tumFiltreler: "Tüm filtreler",
        hepsiniTemizle: "Hepsini temizle",
        temizle: "Temizle",
        uygula: "Uygula",
        eslesmeYok: "Eşleşen yok",
        tumu: "Tümü",
        ac: "seç",
        kaldir: "filtresini kaldır",
        baslangic: "Başlangıç",
        bitis: "Bitiş",
        gelir: "₺842K",
        gelirArtis: "+12%",
        skor: "Sağlık skoru",
        hesabiSil: "Hesabı sil",
        hesabiSilGovde: "Ayşe Demir ve 3 aboneliği kalıcı olarak silinecek.",
        diyalogAc: "Diyaloğu aç",
        kapat: "Kapat",
        bildirimYok: "Kaydet'e bas, bir bildirim düşsün.",
        bildirimBaslik: "Değişiklikler kaydedildi",
        bildirimAlt: "Yeni ayarlar bütün ekibe uygulandı.",
        adimlar: ["Hesap", "Ekip", "Ödeme", "Bitti"] as const,
        devam: "Devam",
        geri: "Geri",
        birak: "Dosyayı buraya bırak",
        secDosya: "bilgisayardan seç",
        ipucu: "PNG, JPG · en çok 4 MB",
        dosyaKaldir: "Kaldır",
        sola: "Sola al",
        saga: "Sağa al",
        kapakEtiketi: "kapak",
        sekmeler: ["Genel", "Ekip", "Faturalar"] as const,
        segment: ["Gün", "Hafta", "Ay"] as const,
        esik: "Eşik",
        artir: "Artır",
        azalt: "Azalt",
        yayinda: "Yayında",
        beklemede: "Beklemede",
        hata: "Hata",
        okunmamis: "okunmamış bildirim",
        proPlan: "Pro plan",
        eylemler: "Eylemler",
        kopyala: "Kopyala",
        arsivle: "Arşivle",
        kopyalandi: "Kopyalandı",
        menuIpucu: "Düğmelerin üstüne gel: menü ve ipucu açılır.",
        durumlar: ["Etkin", "Beklemede", "Askıda"] as const,
        planlar: ["Ücretsiz", "Pro", "Kurumsal"] as const,
      },
    },
    hepsiniGoster: "Hepsini göster",
    footerNote: "MIT lisansı",
    footerBy: "Mantıksal Yazılım A.Ş.",
    footerRepo: "GitHub'da incele",
  },
  en: {
    canliTitle: "What would your brand look like in this panel, and on this site?",
    canliBody:
      "The panel and the site below are built from Tamga's components and really work: walk the menu, filter the accounts, select them, archive them; switch to the site on the tab. Then type your own product name and brand colour above; the panel and the site both turn into your brand.",
    canli: {
      daralt: "Collapse menu",
      genislet: "Expand menu",
      masa: "Control desk",
      canli: "live",
      ad: "Your product's name",
      adIpucu: "In the menu, the tab and the address bar.",
      renk: "Your brand colour",
      ozelRenk: "My own colour",
      kutular: [
        { hex: "#1e4fd8", label: "Tamga blue" },
        { hex: "#e02938", label: "Red" },
        { hex: "#0f766e", label: "Emerald" },
        { hex: "#7c3aed", label: "Purple" },
        { hex: "#d97706", label: "Amber" },
        { hex: "#0a1f3d", label: "Navy" },
        { hex: "#db2777", label: "Pink" },
        { hex: "#65a30d", label: "Green" },
      ],
      kontrast: "Contrast",
      kontrastIyi: "The text on the button is readable.",
      kontrastZayif: "The text on the button struggles at this colour.",
      temaMenu: "Theme and menu",
      acik: "Light",
      koyu: "Dark",
      dar: "Narrow",
      genis: "Wide",
      tasi: "Take this to your project",
      sifirla: "Start over",
      ara: "Search the panel",
      hesapAra: "Search accounts",
      profil: "Profile",
      gorunumAyarlari: "Appearance settings",
      cikis: "Sign out",
      genelBakis: "Overview",
      hesaplar: "Accounts",
      ayarlar: "Settings",
      yeniHesap: "New account",
      kaydet: "Save",
      kpi: [
        ["Active users", "12,480", "last 30 days", 8],
        ["New accounts", "184", "this week", 23],
        ["Monthly revenue", "$842K", "this month", 12],
        ["Open tickets", "17", "today", -31],
      ] as [string, string, string, number][],
      gelir: "Revenue · 30 days",
      gelirSeriler: ["Subscriptions", "One-off"],
      gelirGunler: ["1", "5", "10", "15", "20", "25", "30"],
      planDagilimi: "Plans",
      planlar: ["Free", "Pro", "Enterprise"],
      hesapBirimi: "accounts",
      hedefler: "This month's goals",
      hedef: [
        ["New accounts", 72],
        ["Renewal rate", 91],
        ["Support response", 46],
      ] as [string, number][],
      kurulum: "Setup",
      adimlar: ["Account", "Team", "Billing", "Launch"],
      sonSiparisler: "Latest orders",
      siparisler: [
        ["#1042", "Ayşe Demir", "Delivered", "positive"],
        ["#1041", "Mert Aksoy", "Being prepared", "elevated"],
        ["#1040", "Zeynep Kaya", "Return in progress", "caution"],
        ["#1039", "Can Öztürk", "Shipped", "info"],
      ] as [string, string, string, string][],
      siparisNo: "No",
      musteri: "Customer",
      etiketler: ["Priority", "New", "Enterprise"],
      rapor: "Download report",
      haftalik: "Sign-ups this week",
      gunler: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const,
      sonHareketler: "Recent activity",
      hareketler: [
        ["Ayşe Demir moved to Enterprise", "2 m"],
        ["Mert Aksoy was invited", "1 h"],
        ["Zeynep Kaya was suspended", "3 d"],
        ["Backup finished", "yesterday"],
      ] as const,
      durum: "State",
      durumlar: ["All", "Active", "Invited", "Suspended"] as const,
      plan: "Plan",
      son: "Last seen",
      hesap: "Account",
      secili: "accounts selected",
      arsivle: "Archive",
      vazgec: "Cancel",
      bosSuzgec: "No account matches this filter.",
      oncekiSayfa: "Previous page",
      sonrakiSayfa: "Next page",
      sayfaNo: "Page {n}",
      sayfaOzet: "{ilk}–{son} of {toplam}",
      yerel: "en-GB",
      kayitSonra: "Joined after",
      takvim: {
        previousMonth: "Previous month",
        nextMonth: "Next month",
        open: "Open the calendar",
        clear: "Clear the date",
      },
      kapat: "Close",
      detay: "Account detail",
      gorunum: "Appearance",
      panelKapsam: "panel",
      urunAdi: "Product name",
      urunAdiNot: "In the menu, the tab and the address bar.",
      markaRengi: "Brand colour",
      markaRengiNot: "The palette and both themes come from this one colour.",
      tema: "Theme",
      temaNot: "System",
      kenarMenusu: "Sidebar",
      kenarMenusuNot: "Free",
      bildirimler: "Notifications",
      bildirimSecenek: ["When an account is created", "When a plan changes", "Weekly summary"] as const,
      sil: "Delete",
      silBaslik: "Delete the account",
      silGovde: "{ad} and everything attached to this account will be deleted for good.",
      silindi: "deleted",
      logo: "Logo",
      logoNot: "The full logo, on the wide menu.",
      amblem: "Mark",
      amblemNot: "The square sign on the narrow menu. Without it, the initial is drawn.",
      ornegeDon: "Back to the sample",
      gorsel: {
        name: "Image",
        upload: "Upload",
        replace: "Replace",
        remove: "Remove",
        empty: "No image yet",
        errorType: "PNG, JPG or SVG only.",
        errorSize: "The file is too large.",
        errorUnreadable: "The file could not be read.",
      },
      hesapMenu: "Account menu",
      arsivlendi: "accounts archived",
      kaydedildi: "New account created",
      hesapAdi: "Selin Er",
      hesapPosta: "selin",
      sekme: "Preview",
      sekmePanel: "Admin panel",
      sekmeSite: "Website",
      siteSekmesi: "Site",
      site: {
        sayfalar: ["Features", "Solutions", "Pricing"],
        dene: "Try it free",
        eyebrow: "Café · Shop · Restaurant · 14 days free",
        heroOnce: "You don't need ",
        heroVurgu: "five spreadsheets",
        heroSonra: " to plan your team's week.",
        heroLead: "Drag a shift, approve a leave, close the timesheet. One app, on everyone's phone.",
        indir: ["Open on the web", "iPhone", "Android"],
        not: "14 days free · No card needed · No account to create",
        karolar: ["Shifts", "Leave", "Timesheet", "Swap", "Payroll"],
        sahneOnce: "The week, ready in ",
        sahneVurgu: "five minutes",
        sahneSonra: ".",
        sahneLead: "Add your team, state the rule once; {ad} builds the week, you only approve.",
        adim1: "Add your team.",
        adim2: "State the rule.",
        ekip: ["Ayşe Demir", "Mert Aksoy", "Zeynep Kaya", "Can Öztürk", "Elif Şahin"],
        kural: "At least two people on weekends. Ayşe is off on Mondays, Mert dislikes closing, Can works at most 30 hours a week.",
        ornek: "See another example",
        haftaBaslik: "The week is ready",
        gunler: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        vardiyalar: ["Morning", "Evening", "Closing"],
        bandOnce: "Not one branch, ",
        bandVurgu: "all of them",
        bandSonra: " at once.",
        bandMetin: "Pick the branch, write the rule once; with 48 branches the whole week is built at the same time.",
        bandEtiket: "Branch types",
        subeler: [
          ["Café", "6 people"],
          ["Shop", "12 people"],
          ["Restaurant", "18 people"],
          ["Warehouse", "9 people"],
          ["Pharmacy", "4 people"],
        ] as [string, string][],
        rozet: ["48", "branches"] as [string, string],
        yapmazOnce: "Let's also say what it ",
        yapmazVurgu: "doesn't do",
        yapmazSonra: ".",
        yapmazLead: "Most similar tools do these four things. {ad} doesn't, on purpose.",
        yapmaz: [
          ["Doesn't hide overtime.", "When the weekly limit is crossed it turns red; the employee sees it first, not the manager."],
          ["Doesn't want a printout.", "The week is on everyone's phone; when it changes everyone sees it at once, nobody looks for the board."],
          ["Doesn't charge per person.", "A branch pays a flat price; adding three people doesn't change the bill."],
          ["Doesn't make you sign up.", "An employee taps a link and sees the week. No password, no app store."],
        ] as [string, string][],
        fiyatOnce: "One price ",
        fiyatVurgu: "per branch",
        fiyatSonra: ".",
        fiyatLead: "However many people are on the team. Pay yearly and two months are on us.",
        paketler: [
          ["Café", "$9", "/ mo", ["Up to 10 people", "Shifts and leave", "The week on the phone"]],
          ["Shop", "$19", "/ mo", ["Up to 30 people", "Timesheet and swaps", "Branch report"]],
          ["Chain", "$49", "/ mo", ["Unlimited people", "Every branch", "Export to payroll"]],
        ] as [string, string, string, string[]][],
        enSevilen: "Most loved plan",
        satinAl: "Get started",
        ctaOnce: "Start Monday with ",
        ctaVurgu: "a week already planned",
        ctaSonra: ".",
        ctaMetin: "14 days free. Close it with one click if it's not for you; your data stays yours.",
        ctaRozet: "1,240 shifts planned this week",
        altSutunlar: [
          ["Product", ["Features", "Pricing", "Roadmap"]],
          ["Company", ["About", "Blog", "Contact"]],
          ["Help", ["Setup", "FAQ", "Status"]],
        ] as [string, string[]][],
        telif: "© 2026 {ad}. All rights reserved.",
      },
    },
    markAdi: "The Tamga mark",
    acilis: {
      eyebrow: "Open source",
      title: "An open source design system for software products and websites.",
      lead: "It brings product components such as tables, forms and filters, and site sections such as heroes, intros and closings, into one package. The two share the same colour and type settings, so your product and your website look like one brand. The docs are in Turkish and English.",
      urun: {
        ust: "01 · Product UI",
        sayi: `${SAYILAR.bilesen} components`,
        baslik: "Product UI",
        metin:
          "Build the parts of your application from tables, forms, filters and ready-made screen layouts.",
        git: "Browse the components",
      },
      site: {
        ust: "02 · Website UI",
        sayi: `${SITE_SAYI} components`,
        baslik: "Website UI",
        metin:
          "Build your website from ready-made sections: a hero, a menu, content and a call to action. The components take the colours of your brand.",
        git: "Browse the components",
      },
      ortak: "Shared foundation",
      ortakMetin: "The same tokens, theme and icons",
      urunSahne: {
        ciro: "Revenue",
        ciroDeger: "$48.2K",
        siparisler: "Orders",
        kaydet: "Save",
        vazgec: "Cancel",
        satirlar: [
          ["#1042", "Delivered", "positive"],
          ["#1041", "Being prepared", "elevated"],
          ["#1040", "Return in progress", "caution"],
        ] as [string, string, string][],
        yeniHesap: "New accounts",
        yeniHesapDeger: "184",
        ekip: ["Ayşe Demir", "Mert Aksoy", "Zeynep Kaya", "Can Öztürk"],
      },
      siteSahne: {
        etiket: "Most loved",
        baslikOnce: "Share your ",
        vurgu: "idea",
        baslikSonra: ", vote, watch it ship.",
        sirala: "Sort",
        secenekler: [
          { value: "trend", label: "Rising" },
          { value: "top", label: "Most supported" },
          { value: "new", label: "Newest" },
        ],
        soz: "This week's most supported idea was dark mode. 212 votes.",
        gonder: "Send an idea",
        asama: "In progress",
        destek: { on: "Supported", off: "Support", name: "Support" },
      },
    },
    ctaRepo: "GitHub",

    tokenEyebrow: "The token layer",
    proofNote:
      "None of this is a screenshot. Every button, tag and card comes out of the package, and gets redrawn when the theme changes.",

    whatTitle: "What's inside",
    whatLead: "Every piece of both faces. All of them in your colour.",

    startTitle: "Three steps. It takes under five minutes.",
    startBody:
      "Tamga is an ordinary npm package; the product UI and the website come out of the same one. Install it, wire up the stylesheet, write your first component. You do not need a new project or a server; the React project you already have is enough.",
    gereksinim: ["React 19", "Tailwind v4", "Node 20+"] as const,
    baslamak: {
      sekme: "Which face",
      adimlar: [
        ["Install", "a single package"],
        ["Wire up the style", "three lines in your CSS file"],
        ["Write the first screen", "import a component and use it"],
      ] as const,
      adimlarSite: [
        ["Install", "the same package"],
        ["Wire up the style", "one more line: the site layer's stylesheet"],
        ["Write the first page", "import a component from the site layer"],
      ] as const,
      dosya2: "src/app/globals.css",
      dosya3: "src/app/page.tsx",
      adres: "localhost:3000",
      bekliyor: "waiting",
      calisiyor: "running",
      ipucu1: "The package is installed. Wire up the style and the components get dressed.",
      ipucu2: "The style is wired. Write the first component and it shows up here.",
      ipucu3: "Press Save: your first Tamga screen.",
      ipucu3Site: "Your first Tamga page.",
      kaydet: "Save",
      yayinda: "Live",
      kaydedildi: "Saved",
      siteEtiket: "New",
      siteBaslik: "Your week,",
      siteVurgu: "at a glance",
      rehber: "Installation guide",
      sablon: "Start from a screen",
    },

    componentsBody:
      "Every component has its own page: a live example, the rules, a props table generated from the types, and what it relates to. In English and Turkish.",

    nameEyebrow: "Where the name comes from",
    nameTitle: "A tamga had one job: to stay itself on any surface.",
    nameP1:
      "A tamga was the mark steppe peoples burned into livestock, pressed onto goods and cut into stone. It said at a glance whose something was. Writing in the eleventh century, Mahmud al-Kashgari listed the Oghuz tribes and drew twenty-one of their marks.",
    nameP2:
      "These signs were not drawn to be admired. They were drawn to be recognized, and to survive being cut into rock or struck onto a coin.",
    nameP3:
      "That is what we want from a design system: whichever screen you open, it is clear whose product it is.",

    live: "Live",
    waiting: "Waiting",
    quiet: "Quiet",
    score: "Example score 87 / 100",
    good: "Good",
    orders: "Orders",
    stock: "Stock",
    stockMeta: "48 items",
    cardBody: "The body shares the header's horizontal rhythm.",
    notify: "Notifications",

    b05: "05 · Where the name comes from",
    sayiKartlari: [
      [`${SAYILAR.bilesen}`, "components", "From a button to a calendar, a table to a dialog."],
      [`${SAYILAR.sablon}`, "ready-made screens", "List, detail, settings, sign-in, overview…"],
      [`${SAYILAR.sayfa}`, "documentation pages", "Every one of them in Turkish and English."],
      [`${SAYILAR.ikon}`, "icons", "Each meaning the same thing in every product."],
    ] as const,
    zincirTitle: `Every release passes ${SAYILAR.kontrol} checks before it is published.`,
    zincirBody: `If even one check fails, the release is never sent to npm. Pick a mistake below, run the checks, and see where it stops.`,
    zincir: {
      baslik: "Pre-release checks",
      canlandirma: "replay",
      komut: "$ pnpm verify",
      soru: "Introduce a mistake",
      oynat: "Play again",
      seritAdi: "{n} steps, in order",
      kosuyor: "Running step {n} · {ad}",
      durdu: "Stopped at step {n}",
      kalan: "The remaining {n} steps never ran.",
      gecti: "Every step passed: the release can ship.",
      basarisiz: "A check failed. The release cannot ship until it is fixed.",
      nedenOnemli: "Why it matters",
      varsayim:
        "This is a replay; the checks are not running now. None of these mistakes are in the code: each one was introduced once, the chain was run, and the output lines are from that run.",
      ozet: "{n} steps: {k} rule checks and {d} build and test steps. The numbers come from the verify script.",
      incele: "Browse the checks",
      inceleHref: "https://github.com/mantiksal/tamga/blob/main/GELISTIRME.md",
      kategoriler: { urun: "Product UI", site: "Website UI", ortak: "Both", dokuman: "Docs", derleme: "Build and test" },
      senaryolar: {
        yok: {
          ad: "No mistake",
          baslik: `All ${SAYILAR.kontrol} checks ran and none of them stopped.`,
          sonuc: "",
        },
        fizik: {
          ad: "Give the shadow its own colour",
          baslik:
            "The shadow no longer matches the border. Nothing errors; the surface merely starts to feel cheap and nobody can say why.",
          sonuc: "The release did not ship.",
        },
        ceviri: {
          ad: "Leave a string untranslated",
          baslik:
            "A dictionary key exists in one language only. The page still opens, the reader of that language sees a blank, and nobody reports it.",
          sonuc: "The release did not ship.",
        },
        tema: {
          ad: "Forget a colour in dark mode",
          baslik:
            "The colour is defined in light and missing in dark. Nothing breaks: it silently falls back to the light value, and the brand is half-finished at night.",
          sonuc: "The release did not ship.",
        },
        kontrast: {
          ad: "Pick an unreadable colour",
          baslik:
            "The text sits at 2.17 contrast against its ground; 4.5 is the floor. Below that line text is unreadable on many screens.",
          sonuc: "The release did not ship.",
        },
      },
    },
    masaBody:
      "From a table to a calendar, a dialog to a notification: all of them are pressed with the same physics and lift with the same shadow. Every piece on the board works; hover a category and that family comes forward.",
    siteMasa: {
      ozet: "site components",
      ozetVurgu: "· {k} of them on this board, all working",
      kategoriler: ["On the board", "Layout", "Navigation", "Forms", "Content"] as const,
      alt: "{k} of {n} site components",
      altVurgu: "on this board. The names are the ones you write in code; the descriptions are the docs' own line.",
      hepsiniGor: "See them all",
      karo: {
        heroOnce: "You don't need ",
        heroVurgu: "five spreadsheets",
        heroSonra: " to plan your team's week.",
        heroLead: "Drag a shift, approve a leave, close the timesheet. One app, on everyone's phone.",
        indir: ["Open on the web", "iPhone", "Android"] as const,
        not: "14 days free · No card needed",
        bolumBaslik: "The week,",
        bolumLead: "Add your team, state the rule once; we build the week, you only approve.",
        eyebrow: "Café · Shop · Restaurant",
        sayfalar: ["Features", "Solutions", "Pricing"] as const,
        dene: "Try it free",
        menu: "Solutions",
        menuler: ["Café", "Shop", "Restaurant"] as const,
        ctaOnce: "Start Monday with ",
        ctaVurgu: "a week already planned",
        ctaSonra: ".",
        ctaMetin: "14 days free. Close it with one click if it's not for you; your data stays yours.",
        sirala: "Sort",
        secenekler: ["Rising", "Most supported", "Newest"] as const,
        cip: "Café",
        karolar: ["Shifts", "Leave", "Payroll", "Swap", "Timesheet"] as const,
        promptEtiket: "What shall we plan?",
        promptYer: "At least two people on weekends…",
        promptEylem: "Build",
        vurguOnce: "One rule, the week is ",
        vurgu: "ready",
        durak: "Pricing",
        etiketler: ["Most loved", "New"] as const,
        asama: "Stage",
        asamaSatirlari: [
          ["Café Kadıköy", 4],
          ["Shop Nişantaşı", 3],
          ["Restaurant Bebek", 1],
        ] as [string, number][],
        secimAd: "Branch type",
        secimler: ["Café", "Shop", "Restaurant"] as const,
        destek: { on: "Supported", off: "Support", name: "Support" },
        panelBaslik: "Say it once, it applies every week",
        panelSoz: "At least two people on weekends; whoever dislikes closing is never put on closing. The rule is entered once.",
        panelDugme: "See the rules",
        kaydirici: "Before and after",
        once: "Before",
        sonra: "After",
        kucukResim: "Picture",
        altSutunlar: [
          ["Product", ["Features", "Pricing", "Roadmap"]],
          ["Solutions", ["Café", "Shop", "Restaurant"]],
          ["Company", ["About", "Blog", "Contact"]],
          ["Help", ["Setup", "FAQ", "Status"]],
        ] as [string, string[]][],
        telif: "© 2026 · All rights reserved.",
      },
    },
    masa: {
      renk: "Your colour",
      renkDegistir: "change",
      ozet: "components",
      ozetVurgu: "· {k} of them on this board, all working",
      kategoriler: [
        "On the board",
        "Data",
        "Form",
        "Action",
        "Block",
        "Chart",
        "Layer",
        "Feedback",
        "Navigation",
      ] as const,
      alt: "15 of {n} components",
      altVurgu: "are on this board. All from the same tokens, all in both themes.",
      hepsiniGor: "See them all",
      karo: {
        tabloAdi: "Account table",
        hesap: "Account",
        durum: "State",
        mrr: "Monthly",
        secili: "selected",
        sirala: "Sort",
        satirSec: "Select row",
        oncekiAy: "Previous month",
        sonrakiAy: "Next month",
        kaydet: "Save",
        vazgec: "Cancel",
        duzenle: "Edit",
        sil: "Delete",
        bildirimler: "Notifications",
        otomatikYedek: "Automatic backup",
        aylik: "Monthly",
        yillik: "Yearly",
        fatura: "Billing",
        ara: "Search",
        plan: "Plan",
        tarih: "Date",
        suzgecYok: "No filter · click a field",
        tumFiltreler: "All filters",
        hepsiniTemizle: "Clear all",
        temizle: "Clear",
        uygula: "Apply",
        eslesmeYok: "No match",
        tumu: "All",
        ac: "select",
        kaldir: "filter, remove",
        baslangic: "Start",
        bitis: "End",
        gelir: "₺842K",
        gelirArtis: "+12%",
        skor: "Health score",
        hesabiSil: "Delete the account",
        hesabiSilGovde: "Ayşe Demir and 3 subscriptions will be deleted for good.",
        diyalogAc: "Open the dialog",
        kapat: "Close",
        bildirimYok: "Press Save and a notification drops in.",
        bildirimBaslik: "Changes saved",
        bildirimAlt: "The new settings apply to the whole team.",
        adimlar: ["Account", "Team", "Payment", "Done"] as const,
        devam: "Continue",
        geri: "Back",
        birak: "Drop the file here",
        secDosya: "or choose from your computer",
        ipucu: "PNG, JPG · 4 MB at most",
        dosyaKaldir: "Remove",
        sola: "Move left",
        saga: "Move right",
        kapakEtiketi: "cover",
        sekmeler: ["General", "Team", "Invoices"] as const,
        segment: ["Day", "Week", "Month"] as const,
        esik: "Threshold",
        artir: "Increase",
        azalt: "Decrease",
        yayinda: "Live",
        beklemede: "Pending",
        hata: "Failed",
        okunmamis: "unread notifications",
        proPlan: "Pro plan",
        eylemler: "Actions",
        kopyala: "Copy",
        arsivle: "Archive",
        kopyalandi: "Copied",
        menuIpucu: "Hover the buttons: the menu and the tooltip open.",
        durumlar: ["Active", "Pending", "Suspended"] as const,
        planlar: ["Free", "Pro", "Enterprise"] as const,
      },
    },
    hepsiniGoster: "Show all",
    footerNote: "MIT licence",
    footerBy: "Mantıksal Yazılım A.Ş.",
    footerRepo: "Browse on GitHub",
  },
};



/** Bir katmanın kartı: üstte sahnesi, altta numarası, sayısı, adı, cümlesi ve kapısı. */
function KatmanKarti({
  t,
  href,
  children,
}: {
  t: (typeof T)[Locale]["acilis"]["urun"];
  href: string;
  children: React.ReactNode;
}) {
  return (
    <article className="home-katman">
      <div className="home-katman-sahne">{children}</div>
      <div className="home-katman-govde">
        <p className="home-katman-ust">
          {/* Etiket İngilizce ("Website UI"): `lang` olmadan Türkçe büyük harf "WEBSİTE" basıyordu. */}
          <span lang="en">{t.ust}</span>
          <span aria-hidden className="home-katman-cizgi" />
          <span className="home-katman-sayi">{t.sayi}</span>
        </p>
        <h2 className="home-katman-baslik">{t.baslik}</h2>
        <p className="home-katman-metin">{t.metin}</p>
        <Link href={href} className={`${buttonVariants()} no-underline`}>
          {t.git}
          <Icon icon={ArrowRight} size="xs" weight="bold" />
        </Link>
      </div>
    </article>
  );
}

/* Site masasının karo açıklamaları dokümanın kendi tek satırından (nav blurb): ikinci bir metin
   yazılmıyor, karo sayfasının özetini taşıyor. */
const SITE_KAROLARI = [
  "hero", "site-header", "hover-menu", "mark-tabs", "section-intro", "eyebrow", "cta-banner", "sticker", "tile",
  "prompt-bar", "highlight", "label-sticker", "heading-stop", "choice-list", "mark-chip", "count-toggle", "mark-thumb",
  "panel", "stage-meter", "before-after", "site-footer",
] as const;
function siteAciklamalari(lang: Locale): Record<string, string> {
  return Object.fromEntries(SITE_KAROLARI.map((k) => [`site/${k}`, findPage(`site/${k}`)?.blurb[lang] ?? ""]));
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = T[lang];

  return (
    <div className="min-h-dvh" style={{ background: "var(--color-band)" }}>
      <TanitimBasligi lang={lang} dict={dict} />

      <main className="mx-auto max-w-(--home-wrap) px-6">
        {/* ── Açılış ───────────────────────────────────────────────────
            EKRANI DOLDURMUYOR. `100vh` bir hero, sayfanın kendisini ilk karenin
            dışına iter, ve bu sayfanın işi bir şey satmak değil GÖSTERMEK: iki
            kartın sahnesi kitin kendi bileşenleriyle çizili. */}
        <section className="home-acilis">
          <p className="docs-eyebrow flex items-center gap-2">
            <span aria-hidden className="inline-block size-2" style={{ background: "var(--color-accent)" }} />
            {t.acilis.eyebrow}
            <span aria-hidden>·</span>
            {/* Ürünün adı İngilizce: `lang` olmadan Türkçe büyük harf "Design"i "DESİGN" yapıyordu. */}
            <span lang="en">Tamga Design System</span>
          </p>
          <h1 className="home-h1 mt-5">{t.acilis.title}</h1>
          <p className="home-lead mt-6">{t.acilis.lead}</p>

          <div className="home-cerceve">
            <div className="home-katmanlar">
              <KatmanKarti t={t.acilis.urun} href={yol(lang, KATMAN_GIRIS.urun)}>
                <UrunSahnesi t={t.acilis.urunSahne} />
              </KatmanKarti>
              <KatmanKarti t={t.acilis.site} href={yol(lang, KATMAN_GIRIS.site)}>
                <SiteSahnesi t={t.acilis.siteSahne} />
              </KatmanKarti>
            </div>
            {/* İki kart "ikisi tek paket" diyor; bu satır neyin ortak olduğunu söylüyor. */}
            <p className="home-ortak">
              <span className="home-ortak-ad">
                <Icon icon={SquaresFour} size="sm" weight="duotone" />
                {t.acilis.ortak}
              </span>
              <span className="home-ortak-metin">{t.acilis.ortakMetin}</span>
            </p>
          </div>
        </section>

        {/* ── 01 · Token katmanı ───────────────────────────────────────
            BÖLÜMÜN İDDİASI KENDİ ÜSTÜNDE DENENİYOR. "Ürün değişir, sistem
            yerinde kalır" cümlesinin altına üç ekran görüntüsü koymak iddiayı
            bir söz olarak bırakırdı. Seçici aynı DOM'u yeniden boyuyor. */}
        
        {/* 01 · CANLI ÖNİZLEME · sayfanın kalbi. Panel `AppShell` ile
            çiziliyor, içindeki her şey kitin bileşeni, rengi ziyaretçinin
            yazdığı hex'ten `makePalette` üretiyor. */}
        <section id="canli" className="home-bolum">
          <div className="home-bolum-bas">
            <h2 className="home-h2 mt-4">{t.canliTitle}</h2>
            <p className="home-lead mt-5">{t.canliBody}</p>
          </div>
          <CanliOnizleme labels={t.canli} />
        </section>

        {/* ── 02 · İçinde ne var ───────────────────────────────────────
            ALTI KART, VE HİÇBİRİ BAĞLANTI DEĞİL. Dördünün doküman sayfası var,
            ikisinin (erişilebilirlik, değişiklik günlüğü) yok; dördünü bağlayıp
            ikisini düz bırakmak, bağlantısı olmayan ikisini eksik gösterirdi.
            O yüzden altısı da okunan bir kart ve hiçbiri yükselmiyor. */}
        {/* 02 · BİLEŞENLER. Altı söz kartı buradaydı; yerini masa aldı çünkü
            aynı şeyi ANLATMAK ile GÖSTERMEK arasındaki fark bu sayfanın
            tamamının konusu. Kapı şeridi kaldı: altı sözü derleme anında tutan
            mekanizmanın adı orada, hikâyesi bir alttaki bölümde. */}
        <section id="icinde" className="home-bolum">
          <div className="home-bolum-bas">
            <h2 className="home-h2 mt-4">{t.whatLead}</h2>
            <p className="home-lead mt-5">{t.masaBody}</p>
          </div>

          <Masalar
            labels={{ sekme: t.canli.sekme, urun: dict.nav.product, site: dict.nav.site }}
            urun={{ labels: t.masa, bilesen: SAYILAR.bilesen, docsHref: yol(lang, "table") }}
            site={{ labels: t.siteMasa, aciklamalar: siteAciklamalari(lang), bilesen: SITE_SAYI, docsHref: yol(lang, "site") }}
          />
        </section>

        {/* ── 03 · Kurulum ─────────────────────────────────────────────
            Kod kartı dokümanınkiyle AYNI bileşen: tanıtımda başka bir kod
            bloğu çizmek, iki yerde iki ayrı doğru üretirdi. */}
        {/* 03 · KONTROLLER. Ziyaretçinin sözcüğü "kontrol", deponunki "kapı";
            burada okuyanın sözcüğü geçiyor. Kuralları anlatmıyor, zincirin
            takıldığını gösteriyor: sıra `verify` betiğinden, hata satırları
            gerçekten koşturulmuş dört ihlalin çıktısından geliyor. */}
        <section id="kontroller" className="home-bolum">
          <div className="home-bolum-bas">
            <h2 className="home-h2 mt-4">{t.zincirTitle}</h2>
            <p className="home-lead mt-5">{t.zincirBody}</p>
          </div>

          {/* DÖRT SAYI, hepsi `counts.json`dan: bir bileşen eklendiğinde bu
              kartlar da değişiyor. Elle yazılmış bir sayı ana sayfada en uzun
              yaşayan yalan. */}
          <div className="home-sayilar">
            {t.sayiKartlari.map(([sayi, ad, alt], i) => (
              <div key={ad} className="home-sayi-kart">
                <Icon icon={SAYI_GLIF[i]!} size="lg" weight="duotone" />
                <strong className="home-sayi">{sayi}</strong>
                <span className="home-sayi-ad">{ad}</span>
                <span className="home-sayi-alt">{alt}</span>
              </div>
            ))}
          </div>

          <KapiZinciri
            zincir={SAYILAR.zincir}
            kategori={KAPI_DEMO.kategori}
            senaryolar={KAPI_DEMO.senaryolar}
            labels={{
              ...t.zincir,
              /* Kontrol adları içerikte, sözlükte değil: `extract-counts` her
                 build'de hepsinin iki dilde bulunduğunu denetliyor. */
              adlar: Object.fromEntries(
                Object.entries(KAPI_DEMO.adlar).map(([anahtar, ad]) => [anahtar, ad[lang]]),
              ),
            }}
          />
        </section>

        <section id="kurulum" className="home-bolum">
          <div className="home-bolum-bas">
            <h2 className="home-h2 mt-4">{t.startTitle}</h2>
            <p className="home-lead mt-5">{t.startBody}</p>
            {/* ÜÇ GEREKSİNİM BAŞLIĞIN HEMEN ALTINDA: "ne gerekiyor" sorusu
                adımlardan ÖNCE soruluyor, ve cevabı üç kelime. */}
            <ul className="home-gereksinim mt-5">
              {t.gereksinim.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <Baslamak
            labels={t.baslamak}
            dict={dict}
            sekmeler={{ urun: dict.nav.product, site: dict.nav.site }}
            rehberHref={yol(lang, "installation")}
            siteHref={yol(lang, "site")}
            sablonHref={yol(lang, "templates")}
          />
        </section>

        {/* ── 04 · Bileşenler ──────────────────────────────────────── */}

        {/* ── 05 · Adı nereden geliyor ─────────────────────────────────
            SAYFANIN SONUNDA, BAŞINDA DEĞİL. Bir ziyaretçinin ilk sorusu "bu ne"
            ve "nasıl kuruyorum"; adın hikâyesi ancak o ikisi cevaplandıktan
            sonra ilgi çekiyor. */}
        <section className="home-bolum grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
          <span className="home-amblem">
            {/* AMBLEM İKİ RENKLİ VE MARKA RENGİNE DÖNMÜYOR: dış halka ile içteki
                sekiz kare ayrı renkte, ve bu işaretin kendisi · seçilen renge
                boyanınca tek renge düşüyor ve Tamga'nın amblemi olmaktan
                çıkıyordu. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/tamga-mark-light.svg" alt={t.markAdi} className="w-1/2 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/tamga-mark-dark.svg" alt={t.markAdi} className="hidden w-1/2 dark:block" />
          </span>
          <div>
                        <h2 className="home-h2 mt-4">{t.nameTitle}</h2>
            <div className="mt-7 flex flex-col gap-5 text-[length:var(--docs-text)] leading-relaxed text-ink-faint">
              <p className="m-0">{t.nameP1}</p>
              <p className="m-0">{t.nameP2}</p>
              {/* SON PARAGRAF MÜREKKEP RENGİNDE: hikâye orada bir KURALA
                  dönüşüyor, ve sayfanın bütün iddiası o cümlede toplanıyor. */}
              <p className="m-0 font-semibold text-ink">{t.nameP3}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--color-edge)] py-8">
        <div className="mx-auto flex max-w-(--home-wrap) flex-col gap-4 px-6 sm:flex-row sm:items-center">
          <span className="flex items-center gap-3 text-[length:var(--docs-crumb)] text-ink-faint">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/tamga-mark-light.svg" alt="" className="h-6 w-auto dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/tamga-mark-dark.svg" alt="" className="hidden h-6 w-auto dark:block" />
            {t.footerNote} ·{" "}
            <a href="https://mantiksal.com" target="_blank" rel="noopener noreferrer" className="tamga-link">
              {t.footerBy}
            </a>
          </span>
          <span className="flex items-center gap-6 sm:ml-auto sm:gap-5">
            <a
              href="https://github.com/mantiksal/tamga"
              target="_blank"
              rel="noopener noreferrer"
              className="tamga-link text-[length:var(--docs-crumb)]"
            >
              {t.footerRepo}
            </a>
            <a
              href="https://www.npmjs.com/package/tamga-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="tamga-link text-[length:var(--docs-crumb)]"
            >
              npm
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
