import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Section, SectionIntro, Statistic } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/section", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    b1: "Sayfanın zemini",
    b1l: "Varsayılan bölüm: zemin sayfanın kendisi, pay orta.",
    b2: "Markanın yıkaması",
    b2l: "Bir bölümü komşusundan ayırmak için.",
    b3: "Ters yüzey",
    b3l: "Sayfada en çok bir tane; pay büyük.",
    giris: (
      <>
        Sayfanın bir bölümü: tam genişlik bir zemin, içi sitenin sütununda. Sütunun genişliği{" "}
        <code>wrap</code> (varsayılan 1240 piksel) ya da sitenin kendi <code>--site-wrap</code>&apos;ı; kenar
        boşluğu kitin oluğu. <Xref to="site/hero">Hero</Xref>, <Xref to="site/river">River</Xref> ve{" "}
        <Xref to="site/cta-banner">CTA banner</Xref> kendi zeminini ve sütununu taşır; geri kalan her şey (bir{" "}
        <Xref to="site/section-intro">Section intro</Xref> ve altındaki <Xref to="site/pillar">Pillar</Xref>{" "}
        sırası, bir <Xref to="site/bento">Bento</Xref>) bir Section&apos;ın içine konur.
      </>
    ),
    zemin: (
      <>
        <code>ground</code> zemin: <code>page</code> sayfanın kendisi, <code>wash</code> markanın yıkaması,{" "}
        <code>accent</code> markanın vurgusu (beyaz yazı), <code>ink</code> ters yüzey. <code>pad</code> dikey
        pay: <code>none</code>, <code>sm</code> bir şerit, <code>md</code> bir bölüm, <code>lg</code> sayfayı açan
        ya da kapatan bölüm; pay akışkan ve üç token&apos;dan gelir (<code>--site-sec-sm</code>,{" "}
        <code>--site-sec-md</code>, <code>--site-sec-lg</code>), site kendi ritmini verebilir. <code>padTop</code>{" "}
        ve <code>padBottom</code> bir yanı ayrı seçer: boşluğu zaten taşıyan bir açılışın altında üst pay{" "}
        <code>none</code>. <code>divider</code> iki bölümün birleştiği yerde mürekkep çizgi: <code>true</code> ya da{" "}
        <code>top</code> üstte, <code>bottom</code> altta, <code>both</code> ikisi (bir bant). <code>id</code> sayfa
        içi bağlantının hedefi; <code>aria-label</code> ya da <code>aria-labelledby</code> bölgenin adı;{" "}
        <code>style</code> yalnız zemin için. <code>as</code> etiket: <code>section</code>, <code>div</code>,{" "}
        <code>header</code>, <code>footer</code>, <code>article</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Zeminler sırayla değişir: sayfa, yıkama, sayfa. Art arda iki yıkama bir yıkamadır; sayfada en çok bir ters yüzey.</>,
    k2: <>Section bir sütun verir, düzen vermez: içindeki ızgara (üç sütun, iki sütun) içeriğin kendisinden gelir.</>,
  },
  en: {
    b1: "The page's ground",
    b1l: "The default section: the page's own ground, medium padding.",
    b2: "The brand's wash",
    b2l: "To set a section apart from its neighbour.",
    b3: "The inverse surface",
    b3l: "At most one per page; large padding.",
    giris: (
      <>
        A page section: a full-width ground with the content in the site&apos;s column. The column&apos;s width
        is <code>wrap</code> (1240 pixels by default) or the site&apos;s own <code>--site-wrap</code>; the side
        margin is the kit&apos;s gutter. <Xref to="site/hero">Hero</Xref>, <Xref to="site/river">River</Xref> and{" "}
        <Xref to="site/cta-banner">CTA banner</Xref> carry their own ground and column; everything else (a{" "}
        <Xref to="site/section-intro">Section intro</Xref> and the row of <Xref to="site/pillar">Pillar</Xref>s
        under it, a <Xref to="site/bento">Bento</Xref>) goes inside a Section.
      </>
    ),
    zemin: (
      <>
        <code>ground</code> is the ground: <code>page</code> the page itself, <code>wash</code> the brand&apos;s
        wash, <code>accent</code> the brand&apos;s accent (white text), <code>ink</code> the inverse surface.{" "}
        <code>pad</code> is the vertical padding: <code>none</code>, <code>sm</code> a strip, <code>md</code> a
        section, <code>lg</code> a section that opens or closes the page; it is fluid and comes from three tokens
        (<code>--site-sec-sm</code>, <code>--site-sec-md</code>, <code>--site-sec-lg</code>), so a site can set
        its own rhythm. <code>padTop</code> and <code>padBottom</code> pick one side alone: <code>none</code> on
        top under a hero that already carries the space. <code>divider</code> is an ink line where two sections
        meet: <code>true</code> or <code>top</code> above, <code>bottom</code> below, <code>both</code> (a band).{" "}
        <code>id</code> is the target of an in-page link; <code>aria-label</code> or <code>aria-labelledby</code>{" "}
        the region&apos;s name; <code>style</code> for the ground only. <code>as</code> is the tag:{" "}
        <code>section</code>, <code>div</code>, <code>header</code>, <code>footer</code>, <code>article</code>.
      </>
    ),
    kurallar: "Rules",
    k1: <>Grounds alternate: page, wash, page. Two washes in a row are one wash; at most one inverse surface per page.</>,
    k2: <>A Section gives a column, not a layout: the grid inside (three columns, two) comes from the content itself.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/section")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<Section>
  <SectionIntro title="…" lead="…" />
  <div className="grid gap-8 sm:grid-cols-3">…</div>
</Section>
<Section ground="wash" divider="both" id="ozellikler">…</Section>
<Section ground="ink" pad="lg" padTop="none">…</Section>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={840}>
            <div className="overflow-hidden rounded-(--radius-card) border-2 border-(--color-edge-strong)">
              <Section wrap={720}>
                <SectionIntro align="start" as="h3" title={t.b1} lead={t.b1l} leadSize="md" />
              </Section>
              <Section ground="wash" wrap={720} divider="both" id="orn-yikama">
                <SectionIntro align="start" as="h3" title={t.b2} lead={t.b2l} leadSize="md" />
              </Section>
              <Section ground="ink" pad="lg" wrap={720}>
                <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                  <SectionIntro align="start" as="h3" title={t.b3} lead={t.b3l} leadSize="md" />
                  <Statistic value="1" label={t.b3} />
                </div>
              </Section>
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.zemin}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Section" lang={lang} />
    </>
  );
}
