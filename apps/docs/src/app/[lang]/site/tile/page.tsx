import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { BrandSahne } from "@/components/brand-sahne";
import { Icon } from "tamga-ui";
import { Tile } from "tamga-ui/site";
import { ArrowsLeftRight, Scissors, Sparkle } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/tile", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    giris: (
      <>
        Eğik, kalın kenarlı bir ikon karosu: bir özelliği, bir kategoriyi, bir aracı simgeler. Rengi{" "}
        <code>color</code> ile çağırandan gelir (herhangi bir CSS rengi), eğimi <code>tilt</code> ile derece olarak.
      </>
    ),
    olcu: (
      <>
        <code>size</code> bir piksel sayısı ya da bir CSS uzunluğu. <code>weight</code> kenarın ve gölgenin
        kalınlığı: <code>sm</code> bir menü satırında, <code>md</code> bir listede, <code>lg</code> bir giriş
        bölümünde, <code>fluid</code> ölçüyle birlikte büyüyen bir karoda. <code>active</code> seçili karoyu
        işaretler (bir kategori listesinde).
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Karo süs değil, bir şeyi simgeler: yanında her zaman adı yazar. İkonun kendisi ekran okuyucuda gizli.</>,
  },
  en: {
    giris: (
      <>
        A tilted, heavy-edged icon tile: it stands for a feature, a category, a tool. Its colour comes from the
        caller through <code>color</code> (any CSS colour), its tilt through <code>tilt</code> in degrees.
      </>
    ),
    olcu: (
      <>
        <code>size</code> is a pixel count or a CSS length. <code>weight</code> is the thickness of edge and shadow:{" "}
        <code>sm</code> in a menu row, <code>md</code> in a list, <code>lg</code> in an opening section,{" "}
        <code>fluid</code> for a tile that grows with its size. <code>active</code> marks the selected tile (in a
        category list).
      </>
    ),
    kurallar: "Rules",
    k1: <>A tile is not decoration; it stands for something, and its name is always written beside it. The icon itself is hidden from screen readers.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/tile")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<Tile color="#7fdcb6" size={30} weight="sm"><Icon icon={Scissors} /></Tile>
<Tile color="#edcb6f" size={96} weight="lg" tilt={4}><Icon icon={Sparkle} /></Tile>`}>
        <BrandSahne labels={dict.brand}>
          <div className="flex flex-wrap items-end gap-6">
            <Tile color="#7fdcb6" size={30} weight="sm">
              <Icon icon={Scissors} size="xs" />
            </Tile>
            <Tile color="var(--color-accent-soft)" size={56} weight="md" tilt={-3}>
              <Icon icon={ArrowsLeftRight} size="md" />
            </Tile>
            <Tile color="#edcb6f" size={96} weight="lg" tilt={4}>
              <Icon icon={Sparkle} size="lg" />
            </Tile>
            <Tile color="var(--color-mark-bg)" size={56} weight="md" active>
              <Icon icon={Scissors} size="md" />
            </Tile>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.olcu}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="Tile" lang={lang} />
    </>
  );
}
