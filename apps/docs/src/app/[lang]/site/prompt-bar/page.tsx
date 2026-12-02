import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { PromptBarOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/prompt-bar", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    etiket: "Önerini yaz",
    yer: "Örneğin: dışa aktarırken dosya adını seçebileyim",
    eylem: "Paylaş",
    ipucu: "Benzer öneriler burada, kutunun altında listelenir.",
    giris: (
      <>
        Tek satırlık bir giriş ve onun eylemi, tek kutunun içinde: bir öneri, bir arama, bir soru. Kutunun altındaki
        alan (<code>children</code>) yazarken açılan içerik için: benzer öneriler, ilk sonuçlar.
      </>
    ),
    parca: (
      <>
        <code>input</code> giriş alanının nitelikleri (değer, yer tutucu, olaylar), <code>action</code> sağdaki
        eylem (genellikle tek dolu düğme), <code>icon</code> baştaki simge. <code>label</code> ekran okuyucunun
        duyduğu ad; yer tutucu bir ad değildir. Odak kutunun içine girince kenar işaret rengini alır.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        Bir formun tek alanı. İki alan ve fazlası gerekiyorsa bu değil: panel katmanının{" "}
        <Xref to="field">Field</Xref>&apos;ı ve <Xref to="input">Input</Xref>&apos;u.
      </>
    ),
  },
  en: {
    etiket: "Write your idea",
    yer: "For example: let me choose the file name on export",
    eylem: "Share",
    ipucu: "Similar ideas are listed here, under the box.",
    giris: (
      <>
        A one-line input and its action inside a single box: an idea, a search, a question. The area under the box
        (<code>children</code>) is for content that opens while typing: similar ideas, first results.
      </>
    ),
    parca: (
      <>
        <code>input</code> carries the field&apos;s attributes (value, placeholder, events), <code>action</code>{" "}
        the action on the right (usually the one filled button), <code>icon</code> the leading glyph.{" "}
        <code>label</code> is the name a screen reader hears; a placeholder is not a name. When focus moves inside,
        the edge takes the mark colour.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        A form&apos;s single field. If two or more are needed, this is not it: the app layer&apos;s{" "}
        <Xref to="field">Field</Xref> and <Xref to="input">Input</Xref>.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/prompt-bar")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<form role="search" onSubmit={gonder}>
  <PromptBar
    label="Önerini yaz"
    icon={<Icon icon={Sparkle} />}
    input={{ value: metin, onChange: (e) => setMetin(e.target.value), placeholder: "…" }}
    action={<Button variant="primary" type="submit">Paylaş</Button>}
  >
    {benzerler.length ? <BenzerOneriler liste={benzerler} /> : null}
  </PromptBar>
</form>`}>
        <BrandSahne labels={dict.brand}>
          <PromptBarOrnek label={t.etiket} placeholder={t.yer} action={t.eylem} hint={t.ipucu} />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.parca}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="PromptBar" lang={lang} />
    </>
  );
}
