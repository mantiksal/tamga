import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { BrandSahne } from "@/components/brand-sahne";
import { BeforeAfterOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/before-after", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    etiket: "Farkı görmek için çizgiyi kaydır",
    once: "ÖNCE",
    sonra: "SONRA",
    giris: (
      <>
        Önce ve sonra, bir kaydırıcıyla: sonuç altta, önce üstte ve tutamağın sağından kırpılmış. Görünmez bir{" "}
        <code>range</code> girdisi sürüklemeyi ve klavyeyi taşır; klavye odağı tutamakta görünür.
      </>
    ),
    secenek: (
      <>
        <code>fit</code> iki biçim: <code>cover</code> çerçeveyi doldurur ve kırpar, <code>contain</code> iki görseli
        de bütün sığdırır (oranları farklıysa). Konum denetimli (<code>split</code>, <code>onSplit</code>) ya da
        denetimsiz (<code>defaultSplit</code>). Her taraftaki etiket, tarafı kenara itilince gizlenir.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Sonucun <code>alt</code> metni ikisini birlikte anlatır; öncekinin <code>alt</code>ı boş. Çerçevenin oranını <code>style</code> verir.</>,
  },
  en: {
    etiket: "Slide the line to see the difference",
    once: "BEFORE",
    sonra: "AFTER",
    giris: (
      <>
        Before and after, with a slider: the result below, the before on top and cropped right of the handle. An
        invisible <code>range</code> input carries dragging and the keyboard; keyboard focus shows on the handle.
      </>
    ),
    secenek: (
      <>
        <code>fit</code> has two: <code>cover</code> fills the frame and crops, <code>contain</code> fits both images
        whole (when their shapes differ). The position is controlled (<code>split</code>, <code>onSplit</code>) or
        not (<code>defaultSplit</code>). Each side&apos;s tag hides when its side is pushed off.
      </>
    ),
    kurallar: "Rules",
    k1: <>The result&apos;s <code>alt</code> text describes the pair; the before&apos;s <code>alt</code> is empty. <code>style</code> gives the frame its ratio.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/before-after")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<BeforeAfter
  label="Farkı görmek için çizgiyi kaydır"
  before={<Image src={once} alt="" fill />}
  after={<Image src={sonra} alt="Arnavut kaldırımında ayakkabılar" fill />}
  beforeTag="ÖNCE"
  afterTag="SONRA"
  style={{ aspectRatio: "4 / 3" }}
/>`}>
        <BrandSahne labels={dict.brand}>
          <BeforeAfterOrnek label={t.etiket} before={t.once} after={t.sonra} />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.secenek}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="BeforeAfter" lang={lang} />
    </>
  );
}
