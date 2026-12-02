import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Highlight, SectionIntro } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/section-intro", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    once: "Tek bir fotoğraftan ",
    vurgu: "yeni görseller",
    sonra: "",
    lead: "Fotoğrafını ekle, ne istediğini yaz; gerisini program yapar.",
    giris: (
      <>
        Bir bölümün başı: başlık ve bir iki cümle. Sayfanın her bölümü aynı biçimde açılsın diye tek bir parça;
        başlık boyu <code>--text-section</code>, açıklama ikincil mürekkepte.
      </>
    ),
    hiza: (
      <>
        <code>align</code> iki hizalama: <code>center</code> sayfanın yeni bir fikrini açan bölüm (başlık 24, açıklama
        54 harfte kırılır), <code>start</code> içeriğinin yanında duran bölüm. <code>as</code> başlık düzeyi:{" "}
        <code>h2</code> bölüm, <code>h3</code> başka birinin altında, <code>h1</code> sayfa{" "}
        <Xref to="site/hero">Hero</Xref> yerine bununla açılıyorsa. <code>leadSize</code> açıklamanın boyu:{" "}
        <code>lg</code> olağan, <code>md</code> gövde boyu (içeriği, örneğin bir hesaplayıcı, açıklamadan önce
        okunması gereken bölüm).
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Başlık bir durum söylemez, bir fikir açar. Açıklama bir iki cümle; uzunsa bölümün gövdesine taşınır.</>,
  },
  en: {
    once: "",
    vurgu: "New images",
    sonra: " from a single photo",
    lead: "Add your photo, say what you want; the program does the rest.",
    giris: (
      <>
        The head of a section: a heading and a sentence or two. One part, so every section of the page opens the
        same way; the heading size is <code>--text-section</code>, the lead in the secondary ink.
      </>
    ),
    hiza: (
      <>
        <code>align</code> has two: <code>center</code> a section that opens the page&apos;s next idea (the heading
        breaks at 24 letters, the lead at 54), <code>start</code> a section beside its content. <code>as</code> is the
        heading level: <code>h2</code> a section, <code>h3</code> under another, <code>h1</code> when the page opens
        with this and not a <Xref to="site/hero">Hero</Xref>. <code>leadSize</code> is the lead&apos;s size:{" "}
        <code>lg</code> the usual one, <code>md</code> body size (for a section whose content, a calculator say,
        should be read before its lead).
      </>
    ),
    kurallar: "Rules",
    k1: <>A heading opens an idea; it does not report a state. The lead is a sentence or two; longer text belongs in the section&apos;s body.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/section-intro")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<SectionIntro
  title={<>Tek bir fotoğraftan <Highlight>yeni görseller</Highlight></>}
  lead="Fotoğrafını ekle, ne istediğini yaz; gerisini program yapar."
/>`}>
        {/* İki hizalama alt alta, her biri adıyla: etiketsizken aynı başlık iki kez yazılmış gibi okunuyordu. */}
        <BrandSahne labels={dict.brand} align="stretch">
          {(["center", "start"] as const).map((hiza, i) => (
            <div key={hiza} className={`grid gap-3 ${i ? "border-t border-dashed border-(--color-edge) pt-5" : ""}`}>
              <code className="justify-self-start font-mono text-caption text-ink-faint">align=&quot;{hiza}&quot;</code>
              <SectionIntro
                align={hiza}
                as={i ? "h3" : "h2"}
                title={
                  <>
                    {t.once}
                    <Highlight tilt={-1.5}>{t.vurgu}</Highlight>
                    {t.sonra}
                  </>
                }
                lead={t.lead}
              />
            </div>
          ))}
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.hiza}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="SectionIntro" lang={lang} />
    </>
  );
}
