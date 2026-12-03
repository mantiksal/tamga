# ADR-0005 · Brand katmanı

**Durum:** 🧪 Deneme · 2026-11-20 · `brand-ui` dalında, yayınlanmadı

## Bağlam

Kit panel için yazıldı ve dört yasası panelin yasası: bir formda seçili olan şey dolmaz,
çerçevelenir (Yasa 2); kontrollerin ölçüsü `--control`; tek parlaklık nabzı.

Kitle yapılan iki kamusal yüzey bu yasaların bir kısmını kendiliğinden, birbirinden habersiz
aynı biçimde esnetti:

- **Bir ürünün tanıtım sitesi** (kendi tasarım dili belgesinde): "Mor eylemdir, turkuaz 'buradasın /
  bunu seçtin / buna bak' işaretidir." · "Oturan kontroller (sekme, segment, çip) kalkmaz, seçilince dolar."
- **Bir geri bildirim portalı** (tasarım v23): kiremit eylem, lacivert seçim ve bilgi; sıralama
  sekmesi ve durum çipi lacivertle dolar.

İkisi de bunu kitin dışında, kendi bileşenleriyle yaptı. Portal açık kaynak olacak; kuran kişi
kitin üstüne yazılmış ikinci bir bileşen setiyle uğraşmamalı. Doküman sitesi de kendi şerit
kontrollerini kitin dışında yazıyor ve gerekçesi aynı yere işaret ediyor: "ölçü farkı bir
varyant değil bir katman farkı".

## Karar

Bir **brand katmanı** var: `tamga-ui/brand`, aynı paketin alt girişi. Stilleri ayrı dosyada
(`tamga-ui/brand.css`), yalnız onu kullanan proje içe aktarır.

> Uygulamada girişin adı **`site`** oldu (`tamga-ui/site`, `tamga-ui/site.css`, sınıf öneki
> `tamga-site-`), 2026-11: "brand" bir markanın kimliğini, "site" katmanın kapsamını söylüyor.
> Karar aynı; metindeki `brand` adı tarihtir.

1. **Kapsam.** Kamuya açık yüzeyler: pazarlama siteleri, portallar, durum sayfaları. Panel
   ekranları ürün katmanında kalır; bir panel brand bileşeni kullanmaz.
   2026-12-02, tek istisna: panel, bir şeyin **sitedeki görünüşünü** gösteren yerde o görünüşü çizen
   site bileşenini kullanabilir (örnek: portalın Ayarlar › Kategoriler ekranı, kategori satırı ve "sitede
   böyle görünür" önizlemesi, `ColorLabel`). Panelin kendi işini anlatan yerlerde site bileşeni yok.
2. **Aynı kalanlar.** Token adları, Yasa 1 (kenar ve sert gölge aynı renk), Yasa 3 (renk sapma
   ve etkileşim içindir), yazı ölçeği, erişilebilirlik kuralları, kitin çeviri yapmaması.
3. **Değişen tek yasa, Yasa 2'nin brand hâli.** Eylem accent ile dolar. Seçim ve "buradasın"
   **işaret rengiyle** (`--color-mark`) dolar ve oturur: kalkmaz, gölgesi yoktur. İşaret rengi
   asla düğme olmaz, yazı rengi de olmaz: bir dolgu ya da çizgidir (açık bir işaret rengi, ör.
   turkuaz, açık zeminde yazı olarak okunmuyor). Dolgunun üstündeki yazı `--color-mark-ink`.
4. **Brand'e özgü olanlar.** Maskot çıkartması, başlık işaretleyicisi, eğik karo ve kutlama
   hareketi. Kutlama yalnız kullanıcının kendi eylemine cevaptır ve `prefers-reduced-motion`
   açıkken hiç oynamaz. Tek yazılı istisna (2026-12-02): `LogoSuite`nin akan şeridi (`flow`)
   kendiliğinden akar; karşılığında imlecin altında durur ve azaltılmış harekette hiç akmaz, duran
   bir sıra olur. Kapı (`check:site-katmani`) bu ikisini ölçer; ikinci bir istisna önce buraya yazılır.
5. **Paket biçimi.** Ayrı paket değil, alt giriş: tek kurulum, tek sürüm, tek token seti.

## Sonuçlar

- `--color-mark`, `-ink`, `-bg` çekirdek temada tanımlı (iki temada, `check:token-parity`
  altında). Ürün katmanında hiçbir bileşen onları okumuyor; mevcut projelerin görünümü değişmez.
- Brand bileşenleri ürün sözlüğü taşımaz: renk ve sözcük çağırandan gelir (`check:names` aynı).
- Ürün katmanının bir bileşeni brand'de "biraz farklı" kopyalanmaz. Brand'de bir şey yazmadan
  önce sorulur: bu fark yasadan mı (Yasa 2'nin brand hâli), yoksa zevkten mi? Zevkse tema işidir.

## İlk parti (deneme)

İşaret rengi · `MarkTabs` (dolu seçimli segment) · `MarkChip` (süzgeç çipi) · `CountToggle`
(kutlamalı sayılı buton) · `StageMeter` (aşama çubuğu) · `SiteHeader` (site başlığı) · `Panel`
(kalın yüzey, işaret kenarı, konuşma kuyruğu) · `Tile` (eğik ikon karosu, tanıtım sitesinden) ·
`ChoiceList` (ikonlu dikey seçim) · `HeadingStop` (başlık sonu kare nokta).

İkinci parti: `Sticker` (maskot çıkartması, görseli çağıran verir) · `LabelSticker` (eğik etiket) ·
`PromptBar` (içinde eylem olan tek kutu) · `MarkTabs` sekme kipi (`controls`) ve bitişik görünüm
(`look="bar"`) · `Tile` serbest boy ve seçili hâl. Ürün katmanında tek ek: `AvatarStack look`.

Üçüncü parti: `Highlight` (başlık işaretleyicisi) · `HoverMenu` (üstüne gelince açılan panel) ·
`SiteHeader`'ın marka zeminli hâli (`tone`, `solidOnScroll`), mega menüsü (`menu`), işaretleyicili
bağlantıları (`indicator="highlight"`) ve telefon menüsü (`mobileMenu`). Portalın kullanımı
değişmedi: yeni seçeneklerin hepsi isteğe bağlı.

Dördüncü parti (tanıtım sitesinin kalan tekrar eden parçaları): `Hero` (sayfa açılışı) ·
`SectionIntro` (bölüm başı) · `CTABanner` (kapanış bandı) · `SiteFooter` (altlık) · `Eyebrow`
(eşaralıklı etiket) · `MarkThumb` (küçük resim seçimi; seçim işaret renginde halka) · `BeforeAfter`
(önce/sonra kaydırıcısı). Paletin iki yeni token'ı: `accent-ink-soft` (marka zeminindeki ikincil
yazı) ve `mark-on-accent` (işaret rengi marka zemininde okunuyorsa kendisi, okunmuyorsa açık yazı).
İşaret rengi bu yüzden yalnız ÖLÇÜLÜP okunduğu yerde yazı olur.

Tüketiciler: geri bildirim portalı (Öneriler sayfası) ve tanıtım sitesi (`Segmented`, `Tile`, `Sticker`,
işaretleyici, başlık, mega menü, dil menüsü ve telefon menüsünün çerçevesi yerine brand). Tanıtım sitesinin
tekrar eden bütün parçaları artık brand'den.

## Palet

Ürün katmanının `makePalette`ı tek renkten çalışıyor; bir sitenin birkaç rengi var. Brand'in
`makeBrandPalette`ı girdi olarak yalnız markanın renklerini alır: eylem, işaret, isteğe bağlı zemin
ve adlı ek renkler. Yazı renkleri, tonların aileleri ve koyu tema üreticiden gelir; her çift ürün
paletinin eşikleriyle ölçülür (artı işaret yazısı, odak halkası 3:1, koyu temada açık kalın kenar).

- **Girilen renk olduğu gibi kalır.** Üretici bir rengi yalnız üstündeki yazı okunmuyorsa kaydırır
  ve `notes`ta söyler (sebep bir kod; kit metin taşımaz).
- **Koyu temada kalın kenar açık.** Ürün paletinin koyu kenarı koyu zeminde kayboluyordu; brand'in
  kimliği kalın kenar.
- `overrides` tasarımın bilerek seçtiği token'lar için; onlar da ölçülür.
- Sınama: 12 ton × 4 açıklık × 7 zemin ızgarası (`site/palette.test.ts`).
- Doküman sitesindeki iki örnek marka da artık bu üreticinin girdisi (`content/brand-markalar.ts`).

## Adlar

Primer Brand'in yolu: ad parçanın sayfadaki görevini söyler (`Hero`, `SectionIntro`, `CTABanner`),
"Brand" öneki yok, onu içe aktarma yolu söylüyor. Bir farkla: bizde bir site iki katmanı aynı
dosyada çekebiliyor, o yüzden brand'in hiçbir adı ürün katmanında yok (`extract-props` kapısı).
`Mark` öneki tek anlam taşır: seçilince işaret rengiyle dolar (`MarkTabs`, `MarkChip`).
2026-11-22: `Plate` → `Panel`, `TitleStop` → `HeadingStop`, `Mark` → `Highlight`.
2026-11-24: katmanın adı **Web Siteleri** (EN: Website UI), ürün katmanınınki **Ürün Arayüzleri**
(EN: Product UI). Giriş `tamga-ui/site`, stiller `tamga-ui/site.css`, sınıflar `.tamga-site-*`,
doküman adresleri `/tr/site/...` ve `/en/site/...`. Eski `brand` adı hiç yayımlanmadığı için
uyumluluk katmanı ya da yönlendirme yok. Marka paletini anlatan adlar kaldı (`makeBrandPalette`,
`brandPaletteCss`, `BrandColors`): onlar katmanı değil bir markanın renklerini adlandırıyor. Bu
belgede "brand katmanı" geçen yerler aynı katmandır.

## Yayından önce

Bu katman `main`e alınmadan: her bileşenin iki dilli doküman sayfası, brand yasası sayfası,
`extract-props` ve `check-data-props`un `brand/` dizinini de taraması, `pnpm verify` yeşil.
