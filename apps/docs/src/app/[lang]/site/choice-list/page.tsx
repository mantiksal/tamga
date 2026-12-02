import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { ChoiceListOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/choice-list", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    etiket: "Kategori",
    ogeler: [
      { value: "bg", label: "Arka plan", count: 24, color: "#7fdcb6", glyph: "scissors" as const },
      { value: "format", label: "Biçim", count: 9, color: "#bfe3f6", glyph: "swap" as const },
      { value: "ai", label: "Yapay zekâ", count: 17, color: "#edcb6f", glyph: "sparkle" as const },
      { value: "bug", label: "Hata", count: 6, color: "#f3c9b5", glyph: "bug" as const },
    ],
    giris: (
      <>
        Bir yan sütunda dikey bir seçim: kategoriler, konular. Her satırın başında bir simge (çoğunlukla bir{" "}
        <Xref to="site/tile">Tile</Xref>), sonunda bir sayı. Seçili satır işaret rengiyle dolar.
      </>
    ),
    secim: (
      <>
        Seçim kaldırılabilir: seçili satıra yeniden basınca <code>onChange</code> <code>null</code> alır ve liste
        süzülmemiş hâline döner. Bu yüzden ayrı bir &quot;Tümü&quot; satırı gerekmez.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Birden çok seçim gerekiyorsa bu değil: <Xref to="site/mark-chip">Mark chip</Xref>.</>,
  },
  en: {
    etiket: "Category",
    ogeler: [
      { value: "bg", label: "Background", count: 24, color: "#7fdcb6", glyph: "scissors" as const },
      { value: "format", label: "Format", count: 9, color: "#bfe3f6", glyph: "swap" as const },
      { value: "ai", label: "AI", count: 17, color: "#edcb6f", glyph: "sparkle" as const },
      { value: "bug", label: "Bug", count: 6, color: "#f3c9b5", glyph: "bug" as const },
    ],
    giris: (
      <>
        A vertical choice in a side column: categories, topics. Each row starts with a glyph (usually a{" "}
        <Xref to="site/tile">Tile</Xref>) and ends with a count. The selected row fills with the mark colour.
      </>
    ),
    secim: (
      <>
        The choice can be cleared: pressing the selected row again hands <code>onChange</code> a <code>null</code>{" "}
        and the list returns unfiltered. No separate &quot;All&quot; row is needed.
      </>
    ),
    kurallar: "Rules",
    k1: <>If several may be picked, this is not it: <Xref to="site/mark-chip">Mark chip</Xref>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/choice-list")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<ChoiceList
  label="Kategori"
  value={kategori}
  onChange={setKategori}
  items={kategoriler.map((k) => ({
    value: k.id,
    label: k.ad,
    count: k.sayi,
    media: <Tile color={k.renk} size={26} weight="sm"><Icon icon={k.ikon} /></Tile>,
  }))}
/>`}>
        <BrandSahne labels={dict.brand}>
          <ChoiceListOrnek label={t.etiket} items={t.ogeler} />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.secim}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="ChoiceList" lang={lang} />
    </>
  );
}
