import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Icon } from "tamga-ui";
import { ColorLabel } from "tamga-ui/site";
import { Bug, Lightbulb, PaintBrush, Rocket, Wrench } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/color-label", lang);
}

/* Renkler kullanıcı verisi gibi: açık sarı, açık yeşil, koyu mor; hepsi okunmalı. */
const KATEGORILER = [
  ["Tasarım", "#f2b705", PaintBrush],
  ["Fikir", "#7fdcb6", Lightbulb],
  ["Hata", "#e0442f", Bug],
  ["Altyapı", "#5e00d1", Wrench],
  ["Yayın", "#0e7c86", Rocket],
] as const;

const T = {
  tr: {
    adlar: ["Tasarım", "Fikir", "Hata", "Altyapı", "Yayın"] as const,
    giris: (
      <>
        Rengi veriden gelen etiket: bir kategori, bir konu, bir ekip. <code>color</code> kullanıcının seçtiği
        herhangi bir CSS rengi olabilir ve açık olabilir; etiket zemini rengin açık tonundan, yazı ve kenarı
        rengin mürekkeple koyulaştırılmış hâlinden türetir. Açık bir sarı da, koyu bir mor da aynı kalıpta okunur.{" "}
        <code>icon</code> metnin önünde kategorinin kendi glifi, süs.
      </>
    ),
    ne: (
      <>
        Kimlik için: &quot;bu hangi kategoride&quot;. Durum için değil, o <Xref to="site/stage-meter">Stage meter</Xref>{" "}
        ya da ürünün <code>StatusChip</code>&apos;i; seçim için değil, o <Xref to="site/mark-chip">Mark chip</Xref>.{" "}
        <code>size</code> <code>md</code> bir sırada ya da kartta, <code>sm</code> bir liste satırının içinde.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Renk veriden gelir, kitten değil: kit kategori rengi tanımlamaz, kullanıcının verdiğini okunur yapar.</>,
    k2: <>Bir satırda en çok iki etiket; üçüncüsü bir süzgeçtir. Etiket tıklanmaz; süzmek <Xref to="site/mark-chip">Mark chip</Xref>&apos;in işi.</>,
  },
  en: {
    adlar: ["Design", "Idea", "Bug", "Infrastructure", "Release"] as const,
    giris: (
      <>
        A label whose colour comes from data: a category, a topic, a team. <code>color</code> can be any CSS
        colour the user picked, and it can be light; the label derives its ground from the colour&apos;s light
        tint and its ink and edge from the colour darkened with ink. A light yellow and a dark purple read in
        the same pattern. <code>icon</code> is the category&apos;s own glyph before the text, decoration.
      </>
    ),
    ne: (
      <>
        For identity: &quot;which category is this&quot;. Not for state, that is the{" "}
        <Xref to="site/stage-meter">Stage meter</Xref> or the product&apos;s <code>StatusChip</code>; not for a
        choice, that is the <Xref to="site/mark-chip">Mark chip</Xref>. <code>size</code> <code>md</code> in a
        row or a card, <code>sm</code> inside a list row.
      </>
    ),
    kurallar: "Rules",
    k1: <>The colour comes from data, not from the kit: the kit defines no category colours, it makes the one the user gave readable.</>,
    k2: <>At most two labels in a row; a third is a filter. A label is not clicked; filtering is the <Xref to="site/mark-chip">Mark chip</Xref>&apos;s job.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/color-label")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<ColorLabel color={kategori.renk} icon={<Icon icon={PaintBrush} weight="bold" />}>
  {kategori.ad}
</ColorLabel>
<ColorLabel color="#7fdcb6" size="sm">Fikir</ColorLabel>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <div className="grid gap-5 px-2 py-2">
            <div className="flex flex-wrap items-center gap-3">
              {KATEGORILER.map(([, renk, glif], i) => (
                <ColorLabel key={renk} color={renk} icon={<Icon icon={glif} weight="bold" />}>
                  {t.adlar[i]}
                </ColorLabel>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-(--color-edge) pt-5">
              {KATEGORILER.map(([, renk], i) => (
                <ColorLabel key={renk} color={renk} size="sm">
                  {t.adlar[i]}
                </ColorLabel>
              ))}
            </div>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.ne}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="ColorLabel" lang={lang} />
    </>
  );
}
