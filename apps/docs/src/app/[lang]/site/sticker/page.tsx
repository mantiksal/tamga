import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Sticker } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/sticker", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    ada: "Kalp tutan Ada",
    giris: (
      <>
        Bir maskotun ya da bir çizimin çıkartma hâli: yüzey renginde bir kesim payı, sert bir gölge ve hafif bir
        eğim. Görseli çağıran verir (<code>next/image</code> ya da düz <code>&lt;img&gt;</code>); çıkartma yalnız
        çerçevedir.
      </>
    ),
    kenar: (
      <>
        <code>tilt</code> derece olarak eğim (varsayılan 2.5, düz için 0). <code>edge</code> kesim payının
        kalınlığı: <code>md</code> büyük bir görselde, <code>sm</code> küçük bir rozet ya da bir kartın köşesinde.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        Kesim görselin kendi şeklini izler (saydam bir PNG ya da SVG). Dikdörtgen bir fotoğrafta çıkartma bir
        kart gibi görünür; orada <Xref to="site/panel">Panel</Xref> daha doğru.
      </>
    ),
    k2: <>Görselin <code>alt</code> metni görselin kendisinde. Süs bir maskotsa <code>alt=&quot;&quot;</code>.</>,
  },
  en: {
    ada: "Ada holding a heart",
    giris: (
      <>
        A mascot or a drawing as a sticker: a cut margin in the surface colour, a hard shadow and a slight tilt. The
        caller gives the image (<code>next/image</code> or a plain <code>&lt;img&gt;</code>); the sticker is only the
        frame.
      </>
    ),
    kenar: (
      <>
        <code>tilt</code> is the tilt in degrees (2.5 by default, 0 for level). <code>edge</code> is the cut
        margin: <code>md</code> on a large image, <code>sm</code> on a small badge or in a card&apos;s corner.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        The cut follows the image&apos;s own shape (a transparent PNG or SVG). On a rectangular photo a sticker
        looks like a card; there, <Xref to="site/panel">Panel</Xref> is the better fit.
      </>
    ),
    k2: <>The image&apos;s <code>alt</code> text lives on the image. A decorative mascot gets <code>alt=&quot;&quot;</code>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/sticker")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<Sticker tilt={-4} edge="sm">
  <Image src="/maskot/kalp.png" alt="" width={160} height={160} />
</Sticker>`}>
        <BrandSahne labels={dict.brand}>
          <div className="flex flex-wrap items-center gap-10">
            {/* Maskot da logo da: çıkartma ikisinin kenarını aynı keser. Ada bir ürünün maskotu. */}
            <Sticker tilt={-4} edge="sm" className="w-36">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/maskot/kalp.png" alt={t.ada} width={144} height={144} />
            </Sticker>
            <Sticker className="w-36">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tamga-mark-light.svg" alt="" width={140} height={140} />
            </Sticker>
            <Sticker tilt={-6} edge="sm" className="w-16">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tamga-mark-light.svg" alt="" width={64} height={64} />
            </Sticker>
            <Sticker tilt={0} className="w-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tamga-mark-light.svg" alt="" width={96} height={96} />
            </Sticker>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.kenar}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Sticker" lang={lang} />
    </>
  );
}
