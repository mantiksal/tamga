import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Panel, Sticker } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/panel", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    soz: "Bu hafta en çok desteklenen öneri karanlık mod oldu. Sen de bir fikir paylaş.",
    bilgi: "Canlı: son bir saatte 14 destek",
    liste: ["Karanlık mod", "Takvim görünümü", "Toplu dışa aktarma"],
    giris: (
      <>
        Site katmanının kalın kenarlı yüzeyi: kenar ve sert gölge aynı renkte (Yasa 1), ürünün{" "}
        <Xref to="card">Card</Xref>&apos;ından ağır. Bir listeyi, bir sıralamayı ya da bir maskotun sözünü taşır.
      </>
    ),
    kenar: (
      <>
        <code>edge</code> iki kenar: <code>ink</code> içerik yüzeyi, <code>mark</code> bir <strong>bilgi</strong>{" "}
        yüzeyi (işaret renginde; bir sıralama, canlı bir not). <code>tail</code> onu konuşma balonu yapar:{" "}
        <code>left</code> soldaki konuşana kuyruk uzatır, <code>none</code> düz yüzey. Kuyruk dar ekranda gizlenir,
        orada konuşan yüzeyin üstüne geçer. <code>as</code> öğeyi seçer: <code>div</code>, <code>section</code>,{" "}
        <code>article</code> ya da <code>aside</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Sayfada bir iki tane: her şey kalın kenarlı olunca hiçbiri öne çıkmaz.</>,
    k2: <>Panel ekranında ürünün <Xref to="card">Card</Xref>&apos;ı kalır; bu yüzey sitenin.</>,
  },
  en: {
    soz: "This week the most supported idea was dark mode. Share an idea of your own.",
    bilgi: "Live: 14 supports in the last hour",
    liste: ["Dark mode", "Calendar view", "Bulk export"],
    giris: (
      <>
        The site layer's heavy surface: the edge and the hard shadow share a colour (Law 1), heavier than the
        product&apos;s <Xref to="card">Card</Xref>. It holds a list, a ranking, or a mascot&apos;s words.
      </>
    ),
    kenar: (
      <>
        <code>edge</code> has two: <code>ink</code> a content surface, <code>mark</code> an{" "}
        <strong>information</strong> surface (in the mark colour; a ranking, a live note). <code>tail</code> turns it
        into a speech bubble: <code>left</code> points a tail at the speaker on the left, <code>none</code> is a plain
        surface. The tail hides on narrow screens, where the speaker moves above. <code>as</code> picks the element:{" "}
        <code>div</code>, <code>section</code>, <code>article</code> or <code>aside</code>.
      </>
    ),
    kurallar: "Rules",
    k1: <>One or two per page: when everything has a heavy edge, nothing stands out.</>,
    k2: <>A panel screen keeps the product&apos;s <Xref to="card">Card</Xref>; this surface is the site&apos;s.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/panel")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<Panel tail="left" className="p-5">Bu hafta en çok desteklenen öneri…</Panel>

<Panel as="aside" edge="mark" className="p-5">Canlı: son bir saatte 14 destek</Panel>`}>
        <BrandSahne labels={dict.brand}>
          <div className="flex w-full max-w-xl items-center gap-5">
            <Sticker tilt={-4} edge="sm" className="w-16 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tamga-mark-light.svg" alt="" width={64} height={64} />
            </Sticker>
            <Panel tail="left" className="text-body flex-1 p-5">{t.soz}</Panel>
          </div>
          <div className="grid w-full max-w-xl gap-5 sm:grid-cols-2">
            <Panel as="section" className="p-5">
              <ol className="text-body grid list-decimal gap-1 pl-5">
                {t.liste.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </Panel>
            <Panel as="aside" edge="mark" className="text-body p-5 font-semibold">
              {t.bilgi}
            </Panel>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.kenar}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Panel" lang={lang} />
    </>
  );
}
