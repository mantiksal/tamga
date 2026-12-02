import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { BrandSahne } from "@/components/brand-sahne";
import { HeadingStop } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/heading-stop", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    baslik: "Ne istediğini bize söyle",
    giris: (
      <>
        Bir başlığın sonundaki kare nokta, accent renginde: sayfanın imzası. Süstür, ekran okuyucu duymaz; başlığın
        kendi noktası yoksa onun yerini alır.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Sayfada bir iki başlıkta. Her başlıkta olursa imza olmaktan çıkar.</>,
  },
  en: {
    baslik: "Tell us what you want",
    giris: (
      <>
        The square stop at the end of a heading, in the accent: the page&apos;s signature. It is decoration, a
        screen reader does not hear it; it takes the place of the heading&apos;s own full stop.
      </>
    ),
    kurallar: "Rules",
    k1: <>On one or two headings per page. On every heading it stops being a signature.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/heading-stop")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<h2>
  Ne istediğini bize söyle
  <HeadingStop />
</h2>`}>
        <BrandSahne labels={dict.brand}>
          <h2 className="font-display text-display-lg font-black text-ink">
            {t.baslik}
            <HeadingStop />
          </h2>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="HeadingStop" lang={lang} />
    </>
  );
}
