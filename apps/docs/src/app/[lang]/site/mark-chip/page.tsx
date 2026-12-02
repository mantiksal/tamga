import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { MarkChipOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/mark-chip", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    cipler: [
      { key: "new", label: "Yeni", count: 12 },
      { key: "planned", label: "Planlandı", count: 5 },
      { key: "shipped", label: "Yayında", count: 31 },
      { key: "bug", label: "Hata", count: 4, swatch: "#d9534f" },
      { key: "idea", label: "Fikir", count: 18, swatch: "#3e9a5c" },
    ],
    giris: (
      <>
        Bir listeyi süzen çip. Birden çok çip birlikte açık olabilir; açık olan <strong>işaret rengiyle dolar</strong>{" "}
        (<code>aria-pressed</code>). Tek bir seçim gerekiyorsa çip değil{" "}
        <Xref to="site/mark-tabs">Mark tabs</Xref>.
      </>
    ),
    sayi: (
      <>
        <code>count</code> o süzgeçle kaç satırın kalacağını söyler; okuyucu basmadan önce sonucu görür.{" "}
        <code>swatch</code> bir kategorinin rengini taşıyan küçük kare: herhangi bir CSS rengi, kit renk adı
        bilmiyor.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        Durum bildiren çip panel katmanında: <Xref to="status-chip">Status chip</Xref> bir şeyin hâlini söyler,
        basılmaz. Bu çip basılır ve listeyi değiştirir.
      </>
    ),
    k2: <>Telefonda çip şeridi sarmaz, yana kayar: süzgeçler listenin üstünde tek satır kalsın.</>,
  },
  en: {
    cipler: [
      { key: "new", label: "New", count: 12 },
      { key: "planned", label: "Planned", count: 5 },
      { key: "shipped", label: "Shipped", count: 31 },
      { key: "bug", label: "Bug", count: 4, swatch: "#d9534f" },
      { key: "idea", label: "Idea", count: 18, swatch: "#3e9a5c" },
    ],
    giris: (
      <>
        A chip that filters a list. Several chips may be on at once; an active one{" "}
        <strong>fills with the mark colour</strong> (<code>aria-pressed</code>). If only one choice is allowed, use{" "}
        <Xref to="site/mark-tabs">Mark tabs</Xref> instead.
      </>
    ),
    sayi: (
      <>
        <code>count</code> says how many rows that filter leaves; the reader sees the outcome before pressing.{" "}
        <code>swatch</code> is a small square in a category&apos;s colour: any CSS colour, the kit knows no colour
        names.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        A chip that reports a state lives in the app layer: <Xref to="status-chip">Status chip</Xref> says how
        a thing is and is never pressed. This chip is pressed, and it changes the list.
      </>
    ),
    k2: <>On a phone the chip strip does not wrap, it scrolls sideways: the filters stay one row above the list.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/mark-chip")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<MarkChip
  label="Planlandı"
  count={5}
  pressed={filtre.includes("planned")}
  onToggle={() => degistir("planned")}
/>
<MarkChip label="Hata" count={4} swatch="#d9534f" pressed={…} onToggle={…} />`}>
        <BrandSahne labels={dict.brand}>
          <MarkChipOrnek chips={t.cipler} />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.sayi}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="MarkChip" lang={lang} />
    </>
  );
}
