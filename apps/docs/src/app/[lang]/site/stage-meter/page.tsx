import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { StageMeter } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/stage-meter", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    asamalar: ["İnceleniyor", "Planlandı", "Yapılıyor", "Yayında"],
    giris: (
      <>
        Bir şeyin dört ya da beş aşamalı bir yolda nerede durduğu: bir öneri, bir başvuru, bir sipariş. Ulaşılan
        hücreler dolu, kalanlar boş; yazı aşamanın adını söyler. Renk tek başına bilgi taşımaz.
      </>
    ),
    renk: (
      <>
        <code>fill</code> ve <code>ink</code> aşamanın rengini verir; her aşamanın kendi rengi olabilir. Kit aşama
        adı bilmiyor: adı da (<code>label</code>), rengi de sitenin sözlüğünden gelir.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        Aşama bir durum, bir seçim değil: hücreler basılmaz. Bir aşamayı değiştirmek panelin işi, ve panel ürün
        katmanının <Xref to="steps">Steps</Xref>&apos;ini ya da <Xref to="status-chip">Status chip</Xref>&apos;ini kullanır.
      </>
    ),
  },
  en: {
    asamalar: ["In review", "Planned", "In progress", "Shipped"],
    giris: (
      <>
        Where a thing stands on a road of four or five stages: an idea, an application, an order. Reached cells are
        filled, the rest empty; the text names the stage. Colour never carries the information alone.
      </>
    ),
    renk: (
      <>
        <code>fill</code> and <code>ink</code> give the stage its colour; each stage may have its own. The kit knows
        no stage names: the name (<code>label</code>) and the colour both come from the site&apos;s vocabulary.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        A stage is a state, not a choice: the cells are never pressed. Changing a stage is a panel&apos;s job, and a
        panel uses the app layer&apos;s <Xref to="steps">Steps</Xref> or <Xref to="status-chip">Status chip</Xref>.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/stage-meter")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<StageMeter
  steps={4}
  reached={2}
  label="Planlandı"
  fill="var(--stage-planned-fill)"
  ink="var(--stage-planned-ink)"
/>`}>
        <BrandSahne labels={dict.brand}>
          {t.asamalar.map((a, i) => (
            <StageMeter
              key={a}
              steps={4}
              reached={i + 1}
              label={a}
              fill={i === 3 ? "var(--color-accent)" : "var(--color-mark)"}
              /* Etiket sayfa zemininde durur: -ink (dolgunun üstündeki yazı) değil, zeminde okunan renk. */
              ink={i === 3 ? "var(--color-accent-line)" : "var(--color-ink)"}
            />
          ))}
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.renk}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="StageMeter" lang={lang} />
    </>
  );
}
