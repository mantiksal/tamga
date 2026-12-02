import type { Locale } from "@/i18n/config";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Xref } from "@/components/xref";
import { BrandPalet } from "@/components/brand-palet";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/palette", lang);
}

const T = {
  tr: {
    giris: (
      <>
        Bir site birden çok renkle konuşur: bir eylem rengi, bir işaret rengi, bir zemin, karoların ve
        kategorilerin renkleri. <strong>Yalnız bunları girersiniz.</strong> Her rengin üstündeki yazı, tonların
        aileleri (hover, basılı, yumuşak, açık) ve koyu tema üreticiden gelir ve aynı anda ölçülür. Ürün
        katmanının tek renkten çalışan paletinin (<Xref to="theme">Tema</Xref>) brand karşılığı.
      </>
    ),
    dene: "Dene",
    kural: "Girilen renk olduğu gibi kalır",
    kuralP: (
      <>
        Tasarımcının seçtiği kum ya da mor kaybolmasın diye üretici bir rengi <strong>yalnız üstündeki yazı
        okunmuyorsa</strong> kaydırır, ve kaydırdığını söyler. Açık temanın zemini mürekkebi taşıyamayacak kadar
        koyuysa aynı ton ve doyumda okunur açıklığa çekilir. İşaret renginin üstündeki yazı kontrasta göre seçilir:
        turkuazın üstüne koyu, lacivertin üstüne açık.
      </>
    ),
    kullan: "Bir sitede",
    kullanP: (
      <>
        Renkleri sitenin ayarına yazın, paleti derlemede üretin. Kuran kişi CSS&apos;e dokunmaz.
      </>
    ),
    kacis: (
      <>
        <code>overrides</code> bir kaçış kapısı: tasarımın bilerek seçtiği bir token&apos;ı (lacivert bir düğme
        gölgesi, morla boyalı bir mürekkep) elle verir. O da ölçülür.
      </>
    ),
    olcumP: (
      <>
        Ölçüm ürün paletiyle aynı: metin için WCAG oranı (4.5), yüzey ve çizgi için açıklık farkı, odak halkası
        için 3:1. Üretici 12 ton, 4 açıklık ve 7 zeminin bütün birleşimlerinde sınanıyor.
      </>
    ),
    labels: {
      hazir: "Hazır ayar",
      kum: "Kum",
      mor: "Mor",
      action: "Eylem",
      actionNot: "Düğmeler. Zorunlu.",
      mark: "İşaret",
      markNot: "Seçim, buradasın. Zorunlu.",
      ground: "Zemin",
      groundNot: "Sayfanın rengi. İsteğe bağlı.",
      groundYok: "Zemini eylem renginden türet",
      ekler: "Ek renkler",
      ekNot: "Karolar, kategoriler, etiketler. Her biri --color-swatch-<ad> olur, yazısı ölçülerek seçilir.",
      ekEkle: "Renk ekle",
      ekAd: "Rengin adı",
      ekSil: "Kaldır",
      onizleme: "Önizleme",
      acik: "Açık",
      koyu: "Koyu",
      notlar: "Üreticinin notları",
      notYok: "Girilen her renk olduğu gibi kullanıldı.",
      sebep: { unreadable: "üstündeki yazı okunmuyordu", "too-dark": "açık tema için zemin fazla koyuydu" },
      olcum: "{toplam} ölçümün {gecen} tanesi geçti",
      gecmeyen: "Geçmeyen",
      css: "CSS",
      kopyala: "Kopyala",
      kopyalandi: "Kopyalandı",
      ornek: {
        sirala: "Sırala",
        siralar: [
          { value: "trend", label: "Yükselen" },
          { value: "new", label: "En yeni" },
        ],
        cipler: ["Planlandı", "Yayında"],
        destek: { on: "Destekliyorsun", off: "Destekle", name: "Öneriyi destekle" },
        baslikOnce: "Renklerini gir,",
        baslikVurgu: "gerisi hesaplanır",
        etiket: "Haftanın fikri",
        soz: "Bu kutu sitenin yüzeyi, kenarı ve mürekkebi.",
        dugme: "Ücretsiz dene",
      },
    },
  },
  en: {
    giris: (
      <>
        A site speaks in several colours: an action colour, a mark colour, a ground, the colours of its tiles and
        categories. <strong>You enter only those.</strong> The text on each colour, the families of tones (hover,
        pressed, soft, light) and the dark theme come from the generator and are measured at once. The brand
        counterpart of the app layer&apos;s one-colour palette (<Xref to="theme">Theme</Xref>).
      </>
    ),
    dene: "Try it",
    kural: "An entered colour stays as it is",
    kuralP: (
      <>
        So that a designer&apos;s sand or violet is not lost, the generator shifts a colour{" "}
        <strong>only when the text on it does not read</strong>, and says so. If the light theme&apos;s ground is too
        dark to carry the ink, it is moved to a readable lightness in the same hue and chroma. The text on the mark
        colour is chosen by contrast: dark on turquoise, light on navy.
      </>
    ),
    kullan: "On a site",
    kullanP: (
      <>
        Write the colours into the site&apos;s config and generate the palette at build time. Whoever installs it
        never touches the CSS.
      </>
    ),
    kacis: (
      <>
        <code>overrides</code> is an escape hatch: it hands over a token the design chose on purpose (a navy button
        shadow, an ink tinted with violet). It is measured too.
      </>
    ),
    olcumP: (
      <>
        The measure is the product palette&apos;s: the WCAG ratio for text (4.5), a lightness difference for
        surfaces and rules, 3:1 for the focus ring. The generator is tested on every combination of 12 hues, 4
        lightnesses and 7 grounds.
      </>
    ),
    labels: {
      hazir: "Preset",
      kum: "Sand",
      mor: "Violet",
      action: "Action",
      actionNot: "Buttons. Required.",
      mark: "Mark",
      markNot: "Selection, you are here. Required.",
      ground: "Ground",
      groundNot: "The page colour. Optional.",
      groundYok: "Derive the ground from the action colour",
      ekler: "Extra colours",
      ekNot: "Tiles, categories, labels. Each becomes --color-swatch-<name>, its text chosen by measurement.",
      ekEkle: "Add a colour",
      ekAd: "Colour name",
      ekSil: "Remove",
      onizleme: "Preview",
      acik: "Light",
      koyu: "Dark",
      notlar: "Generator notes",
      notYok: "Every entered colour was used as it is.",
      sebep: { unreadable: "the text on it did not read", "too-dark": "the ground was too dark for a light theme" },
      olcum: "{gecen} of {toplam} measurements passed",
      gecmeyen: "Failed",
      css: "CSS",
      kopyala: "Copy",
      kopyalandi: "Copied",
      ornek: {
        sirala: "Sort",
        siralar: [
          { value: "trend", label: "Rising" },
          { value: "new", label: "Newest" },
        ],
        cipler: ["Planned", "Shipped"],
        destek: { on: "Supporting", off: "Support", name: "Support the idea" },
        baslikOnce: "Enter your colours,",
        baslikVurgu: "the rest is worked out",
        etiket: "Idea of the week",
        soz: "This box is the site's surface, edge and ink.",
        dugme: "Try it free",
      },
    },
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const p = findPage("site/palette")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <P>{t.giris}</P>

      <H2>{t.dene}</H2>
      <BrandPalet labels={t.labels} />

      <H2>{t.kural}</H2>
      <P>{t.kuralP}</P>
      <Note>{t.olcumP}</Note>

      <H2>{t.kullan}</H2>
      <P>{t.kullanP}</P>
      <pre className="text-small overflow-auto rounded-(--radius-card) border border-(--color-edge) bg-(--color-sunk) p-4 font-mono">{`// site.ts
export const colors = {
  action: "#b8401b",
  mark: "#1f2a5c",
  ground: "#efe2cf",
  swatches: { sari: "#edcb6f" },
};

// app/layout.tsx
import { brandPaletteCss, makeBrandPalette } from "tamga-ui/site";
const css = brandPaletteCss(makeBrandPalette(colors));
<style dangerouslySetInnerHTML={{ __html: css }} />`}</pre>
      <Note>{t.kacis}</Note>
    </>
  );
}
