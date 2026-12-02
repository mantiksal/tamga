import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { HoverMenuOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/hover-menu", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    dil: { label: "TR", aria: "Dil" },
    diller: ["Türkçe", "English"],
    urunler: { label: "Çözümler", aria: "Çözümler", items: ["Arka plan kaldırma", "Toplu düzenleme", "Pazaryeri ölçüleri"] },
    giris: (
      <>
        Üstüne gelince ya da klavyeyle odak içine girince açılan panel: bir site başlığının mega menüsü, bir dil
        menüsü. Açılış CSS&apos;te; fareyle de klavyeyle de çalışır, dokunmatikte tetikleyiciye basmak onu odaklar.
      </>
    ),
    tetik: (
      <>
        <code>href</code> verilirse tetikleyici bir bağlantıdır (bölümün kendi sayfası, örnekte Çözümler);
        verilmezse bir düğme (dil). Tetikleyicinin metni bir kodsa (&quot;TR&quot;) <code>ariaLabel</code> onun
        adını da verir. <code>triggerClassName</code> yanındaki bağlantılarla aynı görünmesini sağlar,{" "}
        <code>panelClassName</code> geniş bir mega menünün ölçüsünü.
      </>
    ),
    hiza: (
      <>
        <code>align</code> üç hizalama: <code>end</code> tetikleyicinin sağ kenarına, <code>start</code> sol
        kenarına, <code>bar</code> içinde durduğu şeridin sonuna. Ortadaki bir tetikleyiciden açılan geniş bir panel
        sayfanın dışına taşmasın diye <code>bar</code>; <Xref to="site/site-header">Site header</Xref> mega menüyü
        böyle açıyor.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        <strong>İçindeki bir bağlantıya tıklanınca kapanır.</strong> Sayfa değişse de fare üstünde ve odak bağlantıda
        kaldığı için menü açık görünürdü. Fare çıkınca ya da Tab gelince yeniden açılabilir. Esc odağı bırakır.
      </>
    ),
    k2: <>Bir karar isteyen ya da form taşıyan panel bu değil: panel katmanının <Xref to="popover">Popover</Xref>&apos;ı.</>,
  },
  en: {
    dil: { label: "EN", aria: "Language" },
    diller: ["Türkçe", "English"],
    urunler: { label: "Solutions", aria: "Solutions", items: ["Background removal", "Batch editing", "Marketplace sizes"] },
    giris: (
      <>
        A panel that opens on hover or when focus moves inside: a site header&apos;s mega menu, a language menu. The
        opening lives in CSS; it works with a mouse and a keyboard, and on touch pressing the trigger focuses it.
      </>
    ),
    tetik: (
      <>
        With <code>href</code> the trigger is a link (the section&apos;s own page, Solutions in the example);
        without, a button (the language). When the trigger&apos;s text is a code (&quot;EN&quot;),{" "}
        <code>ariaLabel</code> names it as well. <code>triggerClassName</code> makes it look like the links beside
        it, <code>panelClassName</code> sizes a wide mega menu.
      </>
    ),
    hiza: (
      <>
        <code>align</code> has three: <code>end</code> lines the panel up with the trigger&apos;s right edge,{" "}
        <code>start</code> with its left, <code>bar</code> with the end of the strip it sits in. A wide panel opening
        from a trigger in the middle uses <code>bar</code> so it does not run off the page;{" "}
        <Xref to="site/site-header">Site header</Xref> opens its mega menu that way.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        <strong>It closes when a link inside is clicked.</strong> Even after the page changed, the pointer stayed on
        it and focus on the link, so the menu looked open. It can open again once the pointer leaves or Tab comes.
        Esc drops the focus.
      </>
    ),
    k2: <>A panel that asks for a decision or holds a form is not this: use the app layer&apos;s <Xref to="popover">Popover</Xref>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/hover-menu")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<HoverMenu label="Çözümler" href="/cozumler" ariaLabel="Çözümler"
  align="bar" triggerClassName="tamga-site-nav-link"
  panelClassName="mega-menu">
  <MegaMenu />
</HoverMenu>

<HoverMenu label="TR" ariaLabel="Dil" triggerClassName="tamga-site-nav-link">
  <DilListesi />
</HoverMenu>`}>
        <BrandSahne labels={dict.brand}>
          {/* Alt boşluk açılan panele: örnek kutusunun altındaki metnin üstüne düşmesin. */}
          <div className="pb-36">
            <HoverMenuOrnek dil={t.dil} diller={t.diller} urunler={t.urunler} />
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.tetik}</P>
      <P>{t.hiza}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="HoverMenu" lang={lang} />
    </>
  );
}
