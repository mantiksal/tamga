import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { MarkTabsOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site", lang);
}

const T = {
  tr: {
    giris: (
      <>
        Kitin panel katmanı yönetim ekranları için yazıldı. <strong>Site katmanı</strong> kamuya açık yüzeyler için:
        bir pazarlama sitesi, bir geri bildirim portalı, bir durum sayfası. Aynı paketin alt girişi,
        aynı token&apos;lar, aynı fizik; ayrı bir paket ya da ayrı bir tema değil.
      </>
    ),
    kurulum: "Kurulum",
    kurulumP: (
      <>
        Stilleri ayrı dosyada, yalnız site katmanını kullanan proje içe aktarır. Bileşenler <code>tamga-ui/site</code>&apos;den
        gelir; aynı dosyada panel katmanından da çekebilirsiniz, adlar çakışmaz.
      </>
    ),
    yasa: "Tek fark: seçim dolar",
    yasaP: (
      <>
        Panel katmanında seçili olan şey <strong>çerçevelenir</strong>, dolmaz: dolgu eylem demek (Yasa 2). Bir
        site ise &quot;buradasın, bunu seçtin, buna bak&quot; demek için başka bir renk ister. Site katmanında seçim{" "}
        <strong>işaret rengiyle</strong> (<code>--color-mark</code>) dolar ve oturur: kalkmaz, gölgesi yoktur.
        Eylem yine accent ile dolar. İşaret rengi asla düğme olmaz, ve <strong>yazı rengi de olmaz</strong>: bir
        dolgu ya da çizgidir. Bir markanın işaret rengi açık olabilir (turkuaz, sarı) ve açık zeminde yazı
        olarak okunmaz; dolgunun üstündeki yazı <code>--color-mark-ink</code>.
      </>
    ),
    ornek: "Seçili hücre işaret renginde. İki örnek marka arasında geçin: bileşen aynı, renk markanın.",
    sirala: "Sırala",
    secenekler: [
      { value: "trend", label: "Yükselen" },
      { value: "top", label: "En çok destek" },
      { value: "new", label: "En yeni" },
    ],
    ayni: "Aynı kalanlar",
    ayniP: (
      <>
        Token adları, Yasa 1 (kenar ve sert gölge aynı renk), Yasa 3 (renk sapma ve etkileşim içindir), yazı
        ölçeği, erişilebilirlik kuralları, ve kitin çeviri yapmaması. Bir site bileşeninin görünen her metni
        prop olarak gelir.
      </>
    ),
    ozgu: "Yalnız site katmanında olanlar",
    ozguP: (
      <>
        Maskot çıkartması (<Xref to="site/sticker">Sticker</Xref>), başlık işaretleyicisi (
        <Xref to="site/highlight">Highlight</Xref>), eğik karo (<Xref to="site/tile">Tile</Xref>) ve kutlama
        hareketi (<Xref to="site/count-toggle">Count toggle</Xref>). Kutlama yalnız kullanıcının kendi eylemine
        cevaptır ve hareket azaltma açıkken hiç oynamaz.
      </>
    ),
    sinir: "Ne zaman kullanılmaz",
    sinirP: (
      <>
        <strong>Bir panel site bileşeni kullanmaz.</strong> Panelin seçimi çerçevelenir; içinde dolan bir sekme
        görmek okuyucuya &quot;bu bir eylem&quot; der. Bir sitenin içinde panel gibi çalışan bir ekran varsa
        (yönetim sayfası), o ekran panel katmanındadır.
      </>
    ),
    adlar: "Adlar",
    adlarP: (
      <>
        Ad, parçanın sayfadaki <strong>görevini</strong> söyler. &quot;Brand&quot; öneki yok, onu içe aktarma yolu
        söylüyor. Panel katmanıyla çakışan ad yok: bir site iki katmanı aynı dosyada çekebiliyor, ve kapı
        (<code>extract-props</code>) çakışan bir adı yakalıyor. <code>Mark</code> öneki tek anlam taşır: seçilince
        işaret rengiyle dolar (<code>MarkTabs</code>, <code>MarkChip</code>).
      </>
    ),
    ornekMarka: "İki örnek marka",
    ornekMarkaP: (
      <>
        Bu bölümün her örneği iki markada çiziliyor: <strong>kum</strong> (kiremit eylem, lacivert seçim) ve{" "}
        <strong>mor</strong> (mor eylem, turkuaz seçim). İkisi de elle yazılmadı: birkaç renkten{" "}
        <Xref to="site/palette">Palet</Xref> üreticisiyle üretiliyor. Rengi bileşenin parçası sanmamak için
        ikisine de bakın.
      </>
    ),
    not: (
      <>
        Bu katman denemede: kararı ve sınırları <code>docs/adr/0005-brand-katmani.md</code>&apos;de.
      </>
    ),
  },
  en: {
    giris: (
      <>
        The kit&apos;s app layer was written for admin screens. The <strong>site layer</strong> is for public
        surfaces: a marketing site, a feedback portal, a status page. It is a sub-entry of the same package, with
        the same tokens and the same physics; not a separate package, not a separate theme.
      </>
    ),
    kurulum: "Installation",
    kurulumP: (
      <>
        Its styles live in their own file, imported only by a project that uses the site layer. Components come from{" "}
        <code>tamga-ui/site</code>; the same file may also import from the app layer, the names do not
        collide.
      </>
    ),
    yasa: "One difference: a selection fills",
    yasaP: (
      <>
        In the app layer the selected thing is <strong>framed</strong>, never filled: a fill means an action
        (Law 2). A site needs another colour to say &quot;you are here, you picked this, look at this&quot;. In
        the site layer a selection fills with the <strong>mark colour</strong> (<code>--color-mark</code>) and sits: it does
        not lift and has no shadow. Actions still fill with the accent. The mark colour is never a button, and{" "}
        <strong>never a text colour</strong> either: it is a fill or a rule. A brand&apos;s mark colour may be light
        (turquoise, yellow) and does not read as text on a light ground; text on the fill is{" "}
        <code>--color-mark-ink</code>.
      </>
    ),
    ornek: "The selected cell is in the mark colour. Switch between the two sample brands: the component is the same, the colour is the brand's.",
    sirala: "Sort",
    secenekler: [
      { value: "trend", label: "Rising" },
      { value: "top", label: "Most supported" },
      { value: "new", label: "Newest" },
    ],
    ayni: "What stays the same",
    ayniP: (
      <>
        Token names, Law 1 (the edge and the hard shadow share a colour), Law 3 (colour is for deviation and
        interaction), the type scale, the accessibility rules, and the kit never translating. Every visible text
        of a site component arrives as a prop.
      </>
    ),
    ozgu: "Only in the site layer",
    ozguP: (
      <>
        The mascot sticker (<Xref to="site/sticker">Sticker</Xref>), the heading highlighter (
        <Xref to="site/highlight">Highlight</Xref>), the tilted tile (<Xref to="site/tile">Tile</Xref>) and the
        celebration (<Xref to="site/count-toggle">Count toggle</Xref>). A celebration only answers the
        reader&apos;s own action, and it never plays with reduced motion on.
      </>
    ),
    sinir: "When not to use it",
    sinirP: (
      <>
        <strong>A panel does not use site components.</strong> A panel&apos;s selection is framed; a tab that
        fills inside it tells the reader &quot;this is an action&quot;. If a site holds a screen that works like a
        panel (an admin page), that screen belongs to the app layer.
      </>
    ),
    adlar: "Names",
    adlarP: (
      <>
        A name says the part&apos;s <strong>job</strong> on the page. There is no &quot;Brand&quot; prefix; the
        import path says that. No name collides with the app layer: a site may import both layers in one file,
        and a gate (<code>extract-props</code>) catches a colliding name. The <code>Mark</code> prefix means one
        thing: it fills with the mark colour when picked (<code>MarkTabs</code>, <code>MarkChip</code>).
      </>
    ),
    ornekMarka: "Two sample brands",
    ornekMarkaP: (
      <>
        Every example in this section is drawn in two brands: <strong>sand</strong> (terracotta action, navy
        selection) and <strong>violet</strong> (violet action, turquoise selection). Neither is written by hand:
        both come from a few colours through the <Xref to="site/palette">Palette</Xref> generator. Look at both,
        so as not to take the colour for part of the component.
      </>
    ),
    not: (
      <>
        This layer is a trial: the decision and its limits are in <code>docs/adr/0005-brand-katmani.md</code>.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <P>{t.giris}</P>
      <Note>{t.not}</Note>

      <H2>{t.kurulum}</H2>
      <P>{t.kurulumP}</P>
      <Demo
        labels={dict.demo}
        grid={false}
        code={`/* globals.css */
@import "tailwindcss";
@import "tamga-ui/styles.css";
@import "tamga-ui/site.css";

/* bileşen */
import { MarkTabs, Panel } from "tamga-ui/site";`}
      >
        <BrandSahne labels={dict.brand}>
          <MarkTabsOrnek label={t.sirala} options={t.secenekler} />
        </BrandSahne>
      </Demo>

      <H2>{t.yasa}</H2>
      <P>{t.yasaP}</P>
      <P>{t.ornek}</P>

      <H2>{t.ayni}</H2>
      <P>{t.ayniP}</P>

      <H2>{t.ozgu}</H2>
      <P>{t.ozguP}</P>

      <H2>{t.sinir}</H2>
      <P>{t.sinirP}</P>

      <H2>{t.adlar}</H2>
      <P>{t.adlarP}</P>

      <H2>{t.ornekMarka}</H2>
      <P>{t.ornekMarkaP}</P>
    </>
  );
}
