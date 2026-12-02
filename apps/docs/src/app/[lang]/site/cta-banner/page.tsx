import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { CTABanner, Highlight, Sticker } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/cta-banner", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    baslik: "Bir dene,",
    vurgu: "farkı gör.",
    metin: "Yedi gün ücretsiz; hesap açmana gerek yok.",
    dugme: "Ücretsiz indir",
    rozet: "Kart gerekmez",
    giris: (
      <>
        Sayfanın kapanışı, marka zemininde: son bir başlık, bir cümle, eylemler ve yanında bir maskot. Sayfada bir
        tane, en altta; açılışla (<Xref to="site/hero">Hero</Xref>) aynı zemin, sayfa onunla kapanır.
      </>
    ),
    duzen: (
      <>
        <code>layout</code> iki düzen: <code>wide</code> büyük başlık ve büyük maskot, <code>square</code> kare bir
        çizimin yanında daha uzun bir başlık. <code>badge</code> çizimin köşesine yapışan kısa, eğik etiket (işaret
        renginde). <code>id</code> bir çapa verir: üstteki bir &quot;indir&quot; bağlantısı buraya atlar.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Eylemlerden biri dolu (sayfanın tek birincil düğmesi). Maskot süs değilse <code>alt</code> metni çizimin kendisinde.</>,
  },
  en: {
    baslik: "Try it,",
    vurgu: "see the difference.",
    metin: "Seven days free; no account needed.",
    dugme: "Download free",
    rozet: "No card needed",
    giris: (
      <>
        The page&apos;s closing on the brand ground: a last heading, a sentence, the actions and a mascot beside
        them. One per page, at the bottom; the same ground as the opening (<Xref to="site/hero">Hero</Xref>), so the
        page closes with it.
      </>
    ),
    duzen: (
      <>
        <code>layout</code> has two: <code>wide</code> a large heading and a large mascot, <code>square</code> a
        longer heading beside a square drawing. <code>badge</code> is a short tilted tag stuck to the art&apos;s
        corner (in the mark colour). <code>id</code> gives an anchor: a &quot;download&quot; link at the top jumps
        here.
      </>
    ),
    kurallar: "Rules",
    k1: <>One of the actions is filled (the page&apos;s one primary button). If the mascot is not decoration, its <code>alt</code> text lives on the image.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/cta-banner")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<CTABanner
  id="indir"
  title={<>Bir dene, <Highlight>farkı gör.</Highlight></>}
  text="Yedi gün ücretsiz; hesap açmana gerek yok."
  actions={<IndirmeDugmeleri />}
  art={<Sticker tilt={0}><Image src="/maskot/foto.png" alt="" … /></Sticker>}
  badge="Kart gerekmez"
/>`}>
        <BrandSahne labels={dict.brand}>
          <div className="w-full overflow-hidden rounded-(--radius-card)">
            <CTABanner
              title={
                <>
                  {t.baslik} <Highlight tilt={-1.5}>{t.vurgu}</Highlight>
                </>
              }
              text={t.metin}
              actions={<button type="button" className="tamga-btn">{t.dugme}</button>}
              art={
                <Sticker tilt={0}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/tamga-mark-light.svg" alt="" width={240} height={240} />
                </Sticker>
              }
              badge={t.rozet}
            />
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.duzen}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="CTABanner" lang={lang} />
    </>
  );
}
