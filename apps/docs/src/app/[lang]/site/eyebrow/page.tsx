import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { BrandSahne } from "@/components/brand-sahne";
import { Eyebrow } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/eyebrow", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    kaydir: "KAYDIR, KAÇ BİLGİSAYAR?",
    dosya: "DOSYA",
    adim: "01 / 04",
    mor: "MAC · WINDOWS · LINUX",
    giris: (
      <>
        Bir başlığın üstündeki ya da bir değerin yanındaki küçük eşaralıklı etiket. Bir şeyi adlandırır; başlık
        değildir, ekran okuyucu onu düz metin okur.
      </>
    ),
    ton: (
      <>
        <code>tone</code> dört renk: <code>faint</code> sayfada, <code>accent</code> eylem renginin okunur hâli (bir
        adım numarası), <code>on-accent</code> marka zemininde (okunuyorsa işaret rengi), <code>inherit</code> üst
        öğenin rengi. <code>size</code> iki ölçü: <code>md</code> bir başlığın üstünde, <code>sm</code> bir değerin
        yanında.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Büyük harf metinde yazılır, CSS ile çevrilmez: Türkçede &quot;i&quot;nin büyüğü &quot;İ&quot;, ve bunu metni yazan bilir.</>,
  },
  en: {
    kaydir: "SLIDE, HOW MANY COMPUTERS?",
    dosya: "FILE",
    adim: "01 / 04",
    mor: "MAC · WINDOWS · LINUX",
    giris: (
      <>
        A small monospaced label above a heading or beside a value. It names a thing; it is not a heading, and a
        screen reader reads it as plain text.
      </>
    ),
    ton: (
      <>
        <code>tone</code> has four colours: <code>faint</code> on the page, <code>accent</code> the action
        colour&apos;s readable form (a step number), <code>on-accent</code> on the brand ground (the mark colour when
        it reads), <code>inherit</code> the parent&apos;s colour. <code>size</code> has two: <code>md</code> above a
        heading, <code>sm</code> beside a value.
      </>
    ),
    kurallar: "Rules",
    k1: <>Capitals are written in the text, not converted by CSS: in Turkish the capital of &quot;i&quot; is &quot;İ&quot;, and the writer knows it.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/eyebrow")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<Eyebrow size="sm">KAYDIR, KAÇ BİLGİSAYAR?</Eyebrow>
<Eyebrow tone="accent">01 / 04</Eyebrow>
<Eyebrow tone="on-accent">MAC · WINDOWS · LINUX</Eyebrow>`}>
        <BrandSahne labels={dict.brand}>
          <div className="flex flex-wrap items-center gap-6">
            <Eyebrow size="sm">{t.kaydir}</Eyebrow>
            <Eyebrow>{t.dosya}</Eyebrow>
            <Eyebrow tone="accent">{t.adim}</Eyebrow>
            <span className="rounded-(--radius-ctl) bg-(--color-accent) px-3 py-2">
              <Eyebrow tone="on-accent">{t.mor}</Eyebrow>
            </span>
            <Eyebrow tone="inherit">{t.dosya}</Eyebrow>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.ton}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="Eyebrow" lang={lang} />
    </>
  );
}
