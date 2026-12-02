import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Icon } from "tamga-ui";
import { LabelSticker } from "tamga-ui/site";
import { Fire } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/label-sticker", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    hafta: "Haftanın fikri",
    sevilen: "En sevilen paket",
    yeni: "Yeni",
    giris: (
      <>
        Bir kartın ya da satırın köşesine yapışmış eğik bir etiket: &quot;haftanın fikri&quot;, &quot;en sevilen
        paket&quot;. Bir şeyi <strong>öne çıkarır</strong>, durumunu söylemez.
      </>
    ),
    ton: (
      <>
        <code>tone</code> üç renk: <code>accent</code> eylemin rengi (öne çıkan bir teklif), <code>warn</code> sıcak
        bir uyarı rengi (sınırlı süre), <code>mark</code> işaret rengi (bir seçki). <code>tilt</code> derece olarak,
        varsayılan -2.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        Bir listede bir ya da iki satırda. Durum bildiren etiket panel katmanında:{" "}
        <Xref to="status-chip">Status chip</Xref>.
      </>
    ),
  },
  en: {
    hafta: "Idea of the week",
    sevilen: "Most loved plan",
    yeni: "New",
    giris: (
      <>
        A tilted label stuck to a card&apos;s or a row&apos;s corner: &quot;idea of the week&quot;, &quot;most loved
        plan&quot;. It <strong>singles a thing out</strong>; it does not say its state.
      </>
    ),
    ton: (
      <>
        <code>tone</code> has three colours: <code>accent</code> the action colour (a featured offer),{" "}
        <code>warn</code> a warm warning colour (a limited time), <code>mark</code> the mark colour (a pick).{" "}
        <code>tilt</code> is in degrees, -2 by default.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        On one or two rows of a list. A label that reports a state lives in the app layer:{" "}
        <Xref to="status-chip">Status chip</Xref>.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/label-sticker")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<LabelSticker>
  <Icon icon={Fire} weight="fill" />
  Haftanın fikri
</LabelSticker>
<LabelSticker tone="warn" tilt={3}>En sevilen paket</LabelSticker>`}>
        <BrandSahne labels={dict.brand}>
          <div className="flex flex-wrap items-center gap-4">
            <LabelSticker>
              <Icon icon={Fire} size="xs" weight="fill" />
              {t.hafta}
            </LabelSticker>
            <LabelSticker tone="warn" tilt={3}>
              {t.sevilen}
            </LabelSticker>
            <LabelSticker tone="mark">{t.yeni}</LabelSticker>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.ton}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="LabelSticker" lang={lang} />
    </>
  );
}
