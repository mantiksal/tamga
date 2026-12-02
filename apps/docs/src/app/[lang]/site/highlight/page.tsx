import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { BrandSahne } from "@/components/brand-sahne";
import { Highlight } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/highlight", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    once: "Ürün fotoğraflarını hazırlamak için",
    vurgu: "bir sürü programa",
    sonra: "ihtiyacın yok.",
    uzunOnce: "Satın almadan önce",
    uzun: "bütün araçları yedi gün boyunca ücretsiz",
    uzunSonra: "dene.",
    giris: (
      <>
        Başlıkta tek bir kelimenin ya da öbeğin arkasındaki işaretleyici bandı, işaret renginde. Bant hafif eğik (
        <code>tilt</code>, derece) ve yazı bandın üstünde kendi mürekkebiyle (<code>--color-mark-ink</code>) okunur;
        başlık koyu bir zeminde olsa da.
      </>
    ),
    bolunme: (
      <>
        <strong>Satıra bölünebilir.</strong> Uzun bir vurgu iki satıra düşerse bant her satıra ayrı çizilir. 24
        harfe kadar bir vurgu bölünmez: başlığın dengesi korunur.
      </>
    ),
    renk: (
      <>
        <code>color</code> bandın rengini değiştirir. Bir durum sayfası (başarısız bir ödeme gibi) rengi bir üst
        öğede <code>--mark-band</code> ve <code>--mark-band-ink</code> ile de verebilir; içindeki bütün bantlar onu
        alır.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Başlık başına bir tane. İki bant okuyucuya &quot;hangisi&quot; diye sordurur.</>,
  },
  en: {
    once: "You do not need",
    vurgu: "a pile of programs",
    sonra: "to prepare product photos.",
    uzunOnce: "Before you buy,",
    uzun: "try every tool free for seven days",
    uzunSonra: "first.",
    giris: (
      <>
        A highlighter band behind one word or phrase of a heading, in the mark colour. The band is slightly tilted (
        <code>tilt</code>, in degrees), and the text on it reads in its own ink (<code>--color-mark-ink</code>), even
        when the heading sits on a dark ground.
      </>
    ),
    bolunme: (
      <>
        <strong>It may wrap.</strong> When a long phrase falls onto two lines, the band is drawn on each line
        separately. A phrase of up to 24 letters does not break: the heading keeps its balance.
      </>
    ),
    renk: (
      <>
        <code>color</code> changes the band&apos;s colour. A state page (a failed payment, say) may also set it on a
        parent with <code>--mark-band</code> and <code>--mark-band-ink</code>; every band inside takes it.
      </>
    ),
    kurallar: "Rules",
    k1: <>One per heading. Two bands make the reader ask &quot;which one&quot;.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/highlight")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<h1>
  Ürün fotoğraflarını hazırlamak için <Highlight tilt={-1.5}>bir sürü programa</Highlight> ihtiyacın yok.
</h1>`}>
        <BrandSahne labels={dict.brand}>
          <h2 className="font-display text-display-lg max-w-xl font-black text-ink">
            {t.once} <Highlight tilt={-1.5}>{t.vurgu}</Highlight> {t.sonra}
          </h2>
          <h3 className="font-display text-display-sm max-w-md font-black text-ink">
            {t.uzunOnce} <Highlight>{t.uzun}</Highlight> {t.uzunSonra}
          </h3>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.bolunme}</P>
      <P>{t.renk}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="Highlight" lang={lang} />
    </>
  );
}
