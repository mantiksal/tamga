import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { ComparisonTable } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/comparison-table", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    baslik: "Hangi kutu sana göre?",
    etiketler: { feature: "Özellik", yes: "Dahil", no: "Dahil değil" },
    planlar: [
      ["Solo", "Tek bilgisayar"],
      ["Ekip", "3 bilgisayara kadar"],
      ["Ajans", "10 bilgisayara kadar"],
    ] as [string, string][],
    satirlar: [
      ["Arka plan kaldırma", [true, true, true]],
      ["Pazaryeri ölçüleri", [true, true, true]],
      ["Toplu işlem", [false, true, true]],
      ["Koltuk", ["1", "3", "10"]],
      ["Öncelikli destek", [false, false, true]],
      ["Bu sürümün güncellemeleri", [true, true, true]],
    ] as [string, (boolean | string)[]][],
    al: "Satın al",
    giris: (
      <>
        Planların özellikleri yan yana, gerçek bir tablo: satırlar özellik, sütunlar plan. Hücre <code>true</code>{" "}
        ise dolu bir tik, <code>false</code> ise soluk bir çizgi, başka bir şeyse olduğu gibi (&quot;3 koltuk&quot;).
        Tik ve çizgi ekran okuyucuya <code>labels.yes</code> ve <code>labels.no</code> ile okunur; ilk sütunun
        başlığı <code>labels.feature</code>.
      </>
    ),
    sutun: (
      <>
        <code>featured</code> bir sütunu vurgu zeminine alır, başlıktan dibe kadar; genelde{" "}
        <Xref to="site/pricing-options">Pricing options</Xref>&apos;ta öne çıkan planla aynı. Sütun başına{" "}
        <code>action</code> tablonun dibinde, her plan kendi düğmesiyle. Dar ekranda tablo kendi kutusunda yatay
        kayar, sayfa kaymaz; ilk sütun 180 pikselden dar olmaz.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Tablo kartların yerine değil altına gelir: kartlar fiyatı ve kararı, tablo ayrıntıyı taşır. İkisi aynı planları aynı sırayla gösterir.</>,
    k2: <>Bir hücreye cümle yazılmaz: tik, çizgi ya da bir iki sözcük. Açıklama gerekiyorsa satırın <code>note</code>&apos;una.</>,
  },
  en: {
    baslik: "Which box is for you?",
    etiketler: { feature: "Feature", yes: "Included", no: "Not included" },
    planlar: [
      ["Solo", "One computer"],
      ["Team", "Up to 3 computers"],
      ["Agency", "Up to 10 computers"],
    ] as [string, string][],
    satirlar: [
      ["Background removal", [true, true, true]],
      ["Marketplace sizes", [true, true, true]],
      ["Bulk processing", [false, true, true]],
      ["Seats", ["1", "3", "10"]],
      ["Priority support", [false, false, true]],
      ["This version's updates", [true, true, true]],
    ] as [string, (boolean | string)[]][],
    al: "Buy",
    giris: (
      <>
        The plans&apos; features side by side, a real table: rows are features, columns plans. A cell that is{" "}
        <code>true</code> draws a filled check, <code>false</code> a faint dash, anything else as given (&quot;3
        seats&quot;). The check and the dash are read to a screen reader with <code>labels.yes</code> and{" "}
        <code>labels.no</code>; the first column&apos;s header is <code>labels.feature</code>.
      </>
    ),
    sutun: (
      <>
        <code>featured</code> puts one column on the accent ground, header to foot; usually the same plan that
        stands out in <Xref to="site/pricing-options">Pricing options</Xref>. An <code>action</code> per column
        sits in the table&apos;s foot, each plan with its own button. On a narrow screen the table scrolls inside
        its own box, the page does not; the first column never gets narrower than 180 pixels.
      </>
    ),
    kurallar: "Rules",
    k1: <>The table goes under the cards, not in their place: cards carry the price and the decision, the table the detail. Both show the same plans in the same order.</>,
    k2: <>No sentence in a cell: a check, a dash or a word or two. If something needs explaining, it goes in the row&apos;s <code>note</code>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/comparison-table")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<ComparisonTable
  caption="Hangi kutu sana göre?"
  labels={{ feature: "Özellik", yes: "Dahil", no: "Dahil değil" }}
  columns={[
    { name: "Solo", note: "Tek bilgisayar", action: <a href="/al?paket=solo" className="tamga-btn">Satın al</a> },
    { name: "Ekip", note: "3 bilgisayara kadar", featured: true, action: <a href="/al?paket=ekip" className="tamga-btn tamga-btn-primary">Satın al</a> },
    { name: "Ajans", note: "10 bilgisayara kadar", action: <a href="/al?paket=ajans" className="tamga-btn">Satın al</a> },
  ]}
  rows={[
    { label: "Arka plan kaldırma", values: [true, true, true] },
    { label: "Toplu işlem", values: [false, true, true] },
    { label: "Koltuk", values: ["1", "3", "10"] },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={760}>
            <ComparisonTable
              caption={t.baslik}
              labels={t.etiketler}
              columns={t.planlar.map(([ad, not], i) => ({
                name: ad,
                note: not,
                featured: i === 1,
                action: (
                  <button type="button" className={i === 1 ? "tamga-btn tamga-btn-primary" : "tamga-btn"}>
                    {t.al}
                  </button>
                ),
              }))}
              rows={t.satirlar.map(([etiket, degerler]) => ({ label: etiket, values: degerler }))}
            />
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.sutun}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="ComparisonTable" lang={lang} />
    </>
  );
}
