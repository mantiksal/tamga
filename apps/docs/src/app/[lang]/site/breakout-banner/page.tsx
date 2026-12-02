import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Icon } from "tamga-ui";
import { BreakoutBanner, Highlight, Tile } from "tamga-ui/site";
import { Lightning } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/breakout-banner", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    ust: "Deneme sürümü",
    once: "On fotoğraf ",
    vurgu: "ücretsiz",
    sonra: ", kart yok.",
    metin: "İndir, dene, beğenmezsen sil. Hesap açman bile gerekmiyor.",
    dene: "Hemen dene",
    nasil: "Nasıl çalışır",
    ortaBaslik: "Yeni sürüm yayında.",
    ortaMetin: "Toplu işlem üç kat hızlandı; güncellemeyi programın içinden al.",
    gor: "Neler değişti",
    giris: (
      <>
        İki bölüm arasında tam genişlik bir bant: bir cümle ve bir eylem, istersen yanında bir görsel. Sayfanın
        ortasında bir mola; kapanışı değil, o <Xref to="site/cta-banner">CTA banner</Xref>. Zemin{" "}
        <code>wash</code> ile markanın yıkaması, <code>page</code> ile sayfanın kendisi; ikisinde de üstte ve altta
        mürekkep çizgi. Başlıkta bir <Xref to="site/highlight">Highlight</Xref> olabilir, <code>eyebrow</code>{" "}
        kısa bir üst satır.
      </>
    ),
    hiza: (
      <>
        <code>align</code> <code>start</code>: metin solda, <code>art</code> sağda (bir çıkartma, bir karo, bir
        görsel), telefonda alt alta. <code>center</code>: her şey ortada ve görsel çizilmez; bir duyuru için.{" "}
        <code>actions</code> bir iki düğme ya da bağlantı; biri birincil, öteki ikincil. Başlık <code>h2</code>,
        bir bölümün içindeyse <code>as=&quot;h3&quot;</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Sayfada en çok bir bant, ve CTA banner&apos;dan önce: ikisi art arda gelirse sayfa iki kez kapanmış okunur.</>,
    k2: <>Bant tek bir şey söyler: bir cümle, bir eylem. İki fikir iki bölümdür.</>,
  },
  en: {
    ust: "Trial",
    once: "Ten photos ",
    vurgu: "free",
    sonra: ", no card.",
    metin: "Download it, try it, delete it if you do not like it. You do not even need an account.",
    dene: "Try it now",
    nasil: "How it works",
    ortaBaslik: "The new version is out.",
    ortaMetin: "Bulk processing is three times faster; update from inside the program.",
    gor: "What changed",
    giris: (
      <>
        A full-width band between two sections: a sentence and an action, a picture beside it if you like. A
        pause in the middle of the page, not its closing; that is the <Xref to="site/cta-banner">CTA banner</Xref>.
        The ground is the brand&apos;s wash with <code>wash</code> or the page itself with <code>page</code>; both
        with an ink line above and below. The heading may carry a <Xref to="site/highlight">Highlight</Xref>,{" "}
        <code>eyebrow</code> is a short line over it.
      </>
    ),
    hiza: (
      <>
        <code>align</code> <code>start</code>: text on the left, <code>art</code> on the right (a sticker, a tile,
        a picture), stacked on a phone. <code>center</code>: everything centred and no art; for an announcement.{" "}
        <code>actions</code> is one or two buttons or links; one primary, the other secondary. The heading is an{" "}
        <code>h2</code>, or <code>as=&quot;h3&quot;</code> inside a section.
      </>
    ),
    kurallar: "Rules",
    k1: <>At most one band per page, and before the CTA banner: two in a row read as a page closing twice.</>,
    k2: <>A band says one thing: one sentence, one action. Two ideas are two sections.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/breakout-banner")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<BreakoutBanner
  eyebrow="Deneme sürümü"
  title={<>On fotoğraf <Highlight>ücretsiz</Highlight>, kart yok.</>}
  text="İndir, dene, beğenmezsen sil."
  actions={<><Button variant="primary">Hemen dene</Button><Button>Nasıl çalışır</Button></>}
  art={<Sticker>…</Sticker>}
/>
<BreakoutBanner align="center" ground="page" title="Yeni sürüm yayında." text="…" actions={<a className="tamga-link">Neler değişti →</a>} />`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={840}>
            <div className="grid gap-6">
              <BreakoutBanner
                eyebrow={t.ust}
                title={
                  <>
                    {t.once}
                    <Highlight tilt={-1}>{t.vurgu}</Highlight>
                    {t.sonra}
                  </>
                }
                text={t.metin}
                actions={
                  <>
                    <button type="button" className="tamga-btn tamga-btn-lg tamga-btn-primary">{t.dene}</button>
                    <button type="button" className="tamga-btn tamga-btn-lg">{t.nasil}</button>
                  </>
                }
                art={
                  <Tile color="#edcb6f" size={120} tilt={4} weight="lg">
                    <Icon icon={Lightning} size="lg" weight="fill" />
                  </Tile>
                }
              />
              <BreakoutBanner
                align="center"
                ground="page"
                as="h3"
                title={t.ortaBaslik}
                text={t.ortaMetin}
                actions={
                  <button type="button" className="tamga-link">
                    {t.gor} →
                  </button>
                }
              />
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.hiza}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="BreakoutBanner" lang={lang} />
    </>
  );
}
