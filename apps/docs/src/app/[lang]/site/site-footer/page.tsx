import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { SiteFooter } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/site-footer", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    sutunlar: [
      { key: "urun", title: "PROGRAM", links: [{ key: "a", label: "Özellikler", href: "#" }, { key: "b", label: "Fiyatlar", href: "#" }] },
      { key: "yardim", title: "YARDIM", links: [{ key: "c", label: "Kullanım kılavuzu", href: "#" }, { key: "d", label: "İletişim", href: "#" }] },
      { key: "yasal", title: "YASAL", navLabel: "Yasal belgeler", wide: true, links: [{ key: "e", label: "Gizlilik", href: "#" }, { key: "f", label: "Kullanım koşulları", href: "#" }] },
    ],
    telif: "© 2026 Örnek",
    giris: (
      <>
        Sitenin altlığı, marka zemininde: başlıklı bağlantı sütunları, ince bir çizgi ve alt satır. Sütunların
        çerçevesi burada, alt satırın içeriği (telif, ödeme işaretleri, sosyal bağlantılar) sitenin.
      </>
    ),
    sutun: (
      <>
        Her sütun bir başlık ve bağlantılar. <code>navLabel</code> verilen sütun bir <code>nav</code> olur (yasal
        belgeler gibi ayrı bir gezinme); <code>wide</code> telefonda iki sütun kaplar. Dışarı giden bir bağlantı{" "}
        <code>external</code> taşır. Başlık marka zemininde okunuyorsa işaret renginde, okunmuyorsa açık yazıda (
        <code>--color-mark-on-accent</code>, <Xref to="site/palette">Palet</Xref> ölçer).
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Bağlantılar üstüne gelince başlıktaki gibi işaretleyici bandı alır; <Xref to="site/site-header">Site header</Xref> ile aynı dil.</>,
  },
  en: {
    sutunlar: [
      { key: "urun", title: "PRODUCT", links: [{ key: "a", label: "Features", href: "#" }, { key: "b", label: "Pricing", href: "#" }] },
      { key: "yardim", title: "HELP", links: [{ key: "c", label: "User guide", href: "#" }, { key: "d", label: "Contact", href: "#" }] },
      { key: "yasal", title: "LEGAL", navLabel: "Legal documents", wide: true, links: [{ key: "e", label: "Privacy", href: "#" }, { key: "f", label: "Terms of use", href: "#" }] },
    ],
    telif: "© 2026 Example",
    giris: (
      <>
        The site&apos;s footer on the brand ground: columns of links under headings, a thin rule and a bottom row.
        The columns&apos; frame lives here; the bottom row&apos;s content (copyright, payment marks, social links) is
        the site&apos;s.
      </>
    ),
    sutun: (
      <>
        Each column is a heading and its links. A column given <code>navLabel</code> becomes a <code>nav</code> (a
        separate navigation, such as legal documents); <code>wide</code> spans two columns on a phone. A link that
        leaves the site carries <code>external</code>. The heading is in the mark colour when it reads on the brand
        ground, otherwise in the light text (<code>--color-mark-on-accent</code>, measured by the{" "}
        <Xref to="site/palette">Palette</Xref>).
      </>
    ),
    kurallar: "Rules",
    k1: <>Links take the highlighter band on hover, as in the header; the same language as <Xref to="site/site-header">Site header</Xref>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/site-footer")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<SiteFooter
  linkComponent={Link}
  columns={[
    { key: "urun", title: "PROGRAM", links: [{ key: "ozellik", label: "Özellikler", href: "/ozellikler" }] },
    { key: "yasal", title: "YASAL", navLabel: "Yasal belgeler", wide: true, links: belgeler },
  ]}
  bottom={<><Telif /><OdemeIsaretleri /><Sosyal /></>}
/>`}>
        <BrandSahne labels={dict.brand}>
          <div className="w-full overflow-hidden rounded-(--radius-card)">
            <SiteFooter columns={t.sutunlar} bottom={<span>{t.telif}</span>} />
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.sutun}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="SiteFooter" lang={lang} />
    </>
  );
}
