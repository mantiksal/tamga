import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { SiteHeaderOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/site-header", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    metin: {
      label: "Site",
      pages: [
        { key: "features", label: "Özellikler" },
        { key: "pricing", label: "Fiyatlar" },
        { key: "docs", label: "Doküman" },
      ],
      solutions: { label: "Çözümler", menuLabel: "Çözümler", items: ["Arka plan kaldırma", "Toplu düzenleme", "Pazaryeri ölçüleri"] },
      menu: { openMenu: "Menüyü aç", closeMenu: "Menüyü kapat", menu: "Site menüsü" },
      cta: "Giriş yap",
    },
    giris: (
      <>
        Bir kamusal sitenin başlığı: kimlik, sayfalar ve sağda bir şerit (dil, tema, hesap, indirme). Ürünün kabuğu{" "}
        <Xref to="templates">AppShell</Xref>; bu onun sitedeki karşılığı. Menülerin <strong>içeriği sitenin</strong>,
        çerçevesi ve davranışı burada.
      </>
    ),
    ton: (
      <>
        <code>tone</code> iki zemin: <code>surface</code> sayfanın kendi zemini, <code>accent</code> marka renginde
        açık mürekkepli zemin (marka renginde bir giriş bölümüyle açılan sayfa için). <code>solidOnScroll</code>{" "}
        ile marka zemini sayfa kayınca yüzeye döner; <code>solid</code> açılışı marka renginde olmayan bir sayfada
        onu baştan yüzeyde tutar. <code>brand</code> ve <code>aside</code> bir işlev de olabilir: o anki hâli alır ve
        her zemin için ayrı bir logo verebilir.
      </>
    ),
    gosterge: (
      <>
        <code>indicator</code> okuru nasıl işaretlediğini seçer: <code>underline</code> bulunduğu sayfanın altına
        işaret renginde çizgi çeker (<code>active</code>); <code>highlight</code> üstüne gelinen bağlantının arkasına
        işaretleyici bandı çizer, sayfası az ve sesli bir site için. <code>navAlign</code> sayfaları kimliğin yanına (
        <code>start</code>) ya da şeride (<code>end</code>) yaslar; <code>navEnd</code> sayfalardan sonra bir dil
        menüsü gibi bir parça koyar.
      </>
    ),
    telefon: (
      <>
        <strong>Telefon menüsü.</strong> <code>mobileMenu</code> verilirse 1024 pikselin altında sayfalar bir menü
        düğmesine, düğme başlığın zemininde tam ekran bir panele dönüşür: sayfa kaymaz, Esc kapatır, panel her
        açılışta baştan kurulur. İçeriği kapatma işlevini alır. Verilmezse sayfalar telefonda başlığın altında yana
        kayan bir şerit olur. Bir sayfanın altında mega menü için <Xref to="site/hover-menu">Hover menu</Xref>.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        <code>linkComponent</code> yönlendiricinin bağlantısını verir (Next&apos;te <code>Link</code>); verilmezse
        düz <code>&lt;a&gt;</code>. Dışa giden bir sayfa <code>external</code> taşır ve yeni sekmede açılır.
      </>
    ),
    k2: <>Genişliği site verir: <code>--site-wrap</code> sitenin sütunu, çizgi tam genişlikte.</>,
  },
  en: {
    metin: {
      label: "Site",
      pages: [
        { key: "features", label: "Features" },
        { key: "pricing", label: "Pricing" },
        { key: "docs", label: "Docs" },
      ],
      solutions: { label: "Solutions", menuLabel: "Solutions", items: ["Background removal", "Batch editing", "Marketplace sizes"] },
      menu: { openMenu: "Open menu", closeMenu: "Close menu", menu: "Site menu" },
      cta: "Sign in",
    },
    giris: (
      <>
        A public site&apos;s header: the identity, the pages, and a strip on the right (language, theme, account, a
        download). The product&apos;s shell is <Xref to="templates">AppShell</Xref>; this is its counterpart on a
        site. The menus&apos; <strong>content is the site&apos;s</strong>; their frame and behaviour live here.
      </>
    ),
    ton: (
      <>
        <code>tone</code> has two grounds: <code>surface</code> the page&apos;s own, <code>accent</code> the brand
        colour with light ink (for a page that opens on a brand-coloured section). With <code>solidOnScroll</code>{" "}
        the brand ground turns to the surface once the page scrolls; <code>solid</code> keeps it on the surface from
        the start on a page that does not open in the brand colour. <code>brand</code> and <code>aside</code> may be
        functions: they receive the current state and can give a logo for each ground.
      </>
    ),
    gosterge: (
      <>
        <code>indicator</code> picks how the reader is marked: <code>underline</code> draws a mark-colour rule under
        the page they are on (<code>active</code>); <code>highlight</code> draws a highlighter band behind the link
        under the pointer, for a site whose pages are few and loud. <code>navAlign</code> puts the pages next to the
        identity (<code>start</code>) or against the strip (<code>end</code>); <code>navEnd</code> adds a part after
        them, such as a language menu.
      </>
    ),
    telefon: (
      <>
        <strong>The phone menu.</strong> Given <code>mobileMenu</code>, below 1024px the pages give way to a menu
        button and the button to a full screen panel on the header&apos;s ground: the page does not scroll, Esc
        closes it, the panel is built afresh on every opening. Its content receives a close function. Without it the
        pages become a strip under the header that scrolls sideways on a phone. For a mega menu under a page, see{" "}
        <Xref to="site/hover-menu">Hover menu</Xref>.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        <code>linkComponent</code> gives the router&apos;s link (<code>Link</code> in Next); plain{" "}
        <code>&lt;a&gt;</code> when absent. A page that leaves the site carries <code>external</code> and opens in a
        new tab.
      </>
    ),
    k2: <>The site gives the width: <code>--site-wrap</code> is the site&apos;s column, the rule runs full width.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/site-header")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<SiteHeader
  label="Site"
  brand={({ solid }) => <Logo koyu={!solid} />}
  nav={[
    { key: "features", label: "Özellikler", href: "/ozellikler" },
    { key: "solutions", label: "Çözümler", href: "/cozumler", menu: <MegaMenu />, menuLabel: "Çözümler" },
    { key: "pricing", label: "Fiyatlar", href: "/fiyatlar" },
  ]}
  active={null}
  tone="accent"
  solidOnScroll
  indicator="highlight"
  navAlign="end"
  linkComponent={Link}
  aside={({ solid }) => <IndirButonu dolu={solid} />}
  labels={{ openMenu: "Menüyü aç", closeMenu: "Menüyü kapat", menu: "Site menüsü" }}
  mobileMenu={(kapat) => <TelefonMenusu onClose={kapat} />}
/>`}>
        <BrandSahne labels={dict.brand}>
          <SiteHeaderOrnek metin={t.metin} kip="surface" />
          <SiteHeaderOrnek metin={t.metin} kip="accent" />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.ton}</P>
      <P>{t.gosterge}</P>
      <P>{t.telefon}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="SiteHeader" lang={lang} />
    </>
  );
}
