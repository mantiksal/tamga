<p align="center">
  <a href="https://tamga.org.tr">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/tamga-dark.svg">
      <img src="apps/docs/public/tamga-light.svg" alt="Tamga" height="64">
    </picture>
  </a>
</p>

<h1 align="center">Yönetim panelleri ve onların web siteleri için açık kaynak tasarım sistemi.</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/tamga-ui"><img src="https://img.shields.io/npm/v/tamga-ui?color=1E4FD8&label=npm" alt="npm"></a>
  <a href="https://github.com/mantiksal/tamga/actions/workflows/verify.yml"><img src="https://img.shields.io/github/actions/workflow/status/mantiksal/tamga/verify.yml?label=pnpm%20verify" alt="pnpm verify"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/lisans-MIT-0A1F3D" alt="MIT"></a>
</p>

<p align="center">
  <a href="https://tamga.org.tr/tr">Doküman</a> ·
  <a href="https://tamga.org.tr/tr/docs/kurulum">Kurulum</a> ·
  <a href="https://tamga.org.tr/tr/docs/sablonlar">Hazır ekranlar</a> ·
  <a href="https://tamga.org.tr/tr/site">Web siteleri</a> ·
  <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://tamga.org.tr/tr"><img src="https://tamga.org.tr/readme-panel.png" alt="Tamga ile kurulmuş bir yönetim panelinin genel bakış ekranı" width="100%"></a>
</p>

Tamga, bir ürünün iki yüzü için tek görsel dil: insanların her gün içinde çalıştığı panel ve onları oraya getiren web sitesi. İkisi de aynı token'lar, aynı ölçü ve aynı gölge üstünde kurulur; ürün her yerde kendine benzer.

## Neler var

- **Bir panelin ihtiyaç duyduğu her parça.** Tablo, form, filtre, takvim, diyalog, bildirim, grafik. Tek ölçü, tek kenar, tek gölge.
- **Hazır ekranlar.** Liste, detay, ayarlar, giriş, pano. Bileşenlerden kurulmuş, kopyalayıp başlayabileceğin şablonlar.
- **Web siteleri için bir katman.** Açılış, bölüm, fiyatlandırma, SSS, referans, logo dizisi, karşılaştırma tablosu, zaman çizgisi, site başlığı ve altlığı. Panelle aynı token'lar, kurallarda tek fark: web sitesinde seçim kenarla çizilmez, markanın işaret rengiyle dolar.
- **Tek renkten marka.** Marka rengini ver, açık ve koyu temanın tamamı ondan üretilsin. Kod dalı açılmaz, bir renk kodu değişir.
- **Türkçe ve İngilizce.** Dokümanın her sayfası iki dilde.
- **Kendi kendini denetliyor.** Her sürüm yayımlanmadan önce aynı kapı zincirinden geçer: fizik, kontrast, tema paritesi, prop kapsamı, sürüm notu ve dahası. Biri takılırsa npm'e hiçbir şey gitmez.

## Gereksinimler

React 19 · Tailwind CSS v4 · Node 20+

## Kurulum

```bash
npm install tamga-ui
```

CSS dosyana üç satır ekle:

```css
@import "tailwindcss";
@import "tamga-ui/styles.css";
@source "../../node_modules/tamga-ui/dist";
```

> `@source` satırını atlama. Tailwind v4 `node_modules`'u kendiliğinden taramıyor; o satır olmadan bileşenler yarım görünür.

## Kullanım

```tsx
import { Button, StatusChip } from "tamga-ui";

export default function Page() {
  return (
    <>
      <Button variant="primary">Kaydet</Button>
      <StatusChip label="Yayında" state="positive" dot />
    </>
  );
}
```

Devamı [dokümanda](https://tamga.org.tr/tr/docs/kurulum).

## Web siteleri

<p align="center">
  <a href="https://tamga.org.tr/tr/site"><img src="https://tamga.org.tr/readme-website.png" alt="Tamga'nın site katmanıyla kurulmuş bir web sitesinin başlığı ve açılışı" width="100%"></a>
</p>

Site katmanı kendi girişinde durur; bir panel onun bedelini ödemez. Stilini bir kez içe aktar:

```css
@import "tamga-ui/site.css";
```

```tsx
import { Hero, Section, Highlight } from "tamga-ui/site";

export default function Home() {
  return (
    <Section ground="wash" pad="lg">
      <Hero
        eyebrow="Küçük ekipler için"
        title={<>Haftayı kurmak için <Highlight>beş tabloya</Highlight> ihtiyacın yok.</>}
        lead="Tek pano, tek takvim, bakılacak tek yer."
      />
    </Section>
  );
}
```

Bütün parçalar, canlı örnekleriyle: [tamga.org.tr/tr/site](https://tamga.org.tr/tr/site).

## Renkler

Her düğme, kenar ve zemin için ayrı renk seçmezsin. Kite marka rengini verirsin, gerisini o çıkarır: üstüne gelince koyulaşan ton, basılınca koyulaşan ton, seçili satırın arkasındaki açık renk, bunların üstünde okunacak yazının rengi, ve aynı takımın koyu tema hâli. Marka rengini değiştir, hepsi peşinden gelir.

**Panel için bu tek renktir.**

```ts
import { makePalette } from "tamga-ui/palette";

const { light, dark } = makePalette("#E02938");
```

**Web sitesi birkaç renk alır, çünkü sitenin panelde olmayan bir havası vardır.** Renkleri nereye gideceğiyle değil, ne iş yapacağıyla adlandırırsın:

- **Eylem (action)** tıklanan şeylerin rengi: düğmeler, bağlantılar, sayfanın ana çağrısı.
- **İşaret (mark)** "bu" diyen renk: seçili sekme, açık filtre, başlıktaki bir kelimenin arkasındaki vurgu.
- **Zemin (ground)** sayfanın arka planı, düz beyaz istemiyorsan. Vermezsen kit eylem renginden sessiz bir nötr türetir.
- **Örnekler (swatches)** kategori, karo ya da etiket için kullandığın ek adlı renkler; sitenin her yerinde aynı kalsınlar diye.

```ts
import { makeBrandPalette } from "tamga-ui/site";

const palette = makeBrandPalette({
  action: "#6D28D9",
  mark: "#14B8A6",
  ground: "#FAF7F2",
  swatches: { kafe: "#F59E0B", magaza: "#3B82F6" },
});
```

Bu renklerden biri kullanılmadan önce kit üstündeki yazının okunup okunmadığını ölçer. Bir ton yetersiz kalırsa geçecek kadar oynatılır, sonuç da hangilerinin neden oynatıldığını söyler. Kimsenin okuyamadığı bir düğmeyi yayına göndermezsin.

## Katkı

Kod MIT lisanslı; dilediğin gibi kullanabilirsin. Şimdilik dışarıdan pull request almıyoruz. Hata ya da öneri için [issue açabilirsin](https://github.com/mantiksal/tamga/issues).

## Lisans

[MIT](LICENSE) · [Mantıksal Yazılım A.Ş.](https://mantiksal.com)
