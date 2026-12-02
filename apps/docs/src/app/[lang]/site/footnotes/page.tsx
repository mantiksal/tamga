import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Footnotes, Statistic } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/footnotes", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    baslik: "Notlar",
    geri: "Metne dön",
    fiyat: "2.490 ₺",
    fiyatEtiket: "tek seferlik",
    hiz: "4 sn",
    hizEtiket: "fotoğraf başına",
    notlar: [
      ["n1", "KDV dahil. Fiyat Türkiye için; başka ülkede yerel vergiyle değişir."],
      ["n2", "M2 işlemcili dizüstünde, 24 megapiksel görselle ölçüldü. Eski bir makinede daha uzun sürer."],
    ] as [string, string][],
    giris: (
      <>
        Sayfanın dibindeki dipnotlar: fiyat yıldızları, &quot;bu sürümde&quot;, bir ölçümün koşulu, bir kaynak.
        Metindeki işaret çağıranın yazdığı bir bağlantı: <code>&lt;a href=&quot;#n1&quot; id=&quot;r1&quot;
        className=&quot;tamga-site-footnote-ref&quot;&gt;1&lt;/a&gt;</code>; kit onu küçük, üstte ve vurgu
        renginde çizer. Burada her not <code>id</code> ile hedef, <code>ref</code> ile işarete geri dönen bir
        bağlantı taşır (<code>labels.back</code> adıyla). Hedeflenen not mürekkep rengine döner.
      </>
    ),
    yer: (
      <>
        <code>title</code> notların üstünde küçük bir başlık ve bölümün erişilebilir adı. Dipnotlar bölümün
        dibinde durur, <Xref to="site/site-footer">Site footer</Xref>&apos;ın üstünde; sayfada bir tane. Bir{" "}
        <Xref to="site/statistic">Statistic</Xref>&apos;in ya da bir fiyatın koşulu buraya gider, kartın içine
        değil.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Dipnot bir cümle: koşul, kaynak, tarih. Açıklama uzuyorsa bir doküman sayfasıdır, nottan bağlantı verilir.</>,
    k2: <>Her işaretin bir notu, her notun bir işareti var; işaretsiz not yazılmaz, notsuz işaret bırakılmaz.</>,
  },
  en: {
    baslik: "Notes",
    geri: "Back to text",
    fiyat: "2,490 ₺",
    fiyatEtiket: "one time",
    hiz: "4 s",
    hizEtiket: "per photo",
    notlar: [
      ["n1", "VAT included. The price is for Türkiye; elsewhere it changes with local tax."],
      ["n2", "Measured on a laptop with an M2 processor and a 24-megapixel image. An older machine takes longer."],
    ] as [string, string][],
    giris: (
      <>
        The notes at the page&apos;s foot: price asterisks, &quot;in this version&quot;, the condition of a
        measurement, a source. The reference in the text is a link the caller writes:{" "}
        <code>&lt;a href=&quot;#n1&quot; id=&quot;r1&quot; className=&quot;tamga-site-footnote-ref&quot;&gt;1&lt;/a&gt;</code>;
        the kit draws it small, raised and in the accent. Here each note is a target by <code>id</code> and carries
        a link back to its reference by <code>ref</code> (named by <code>labels.back</code>). The targeted note
        turns to ink.
      </>
    ),
    yer: (
      <>
        <code>title</code> is a small heading over the notes and the section&apos;s accessible name. Footnotes
        stand at the section&apos;s foot, above the <Xref to="site/site-footer">Site footer</Xref>; one per page.
        The condition of a <Xref to="site/statistic">Statistic</Xref> or of a price goes here, not inside the card.
      </>
    ),
    kurallar: "Rules",
    k1: <>A footnote is one sentence: a condition, a source, a date. If the explanation grows, it is a documentation page, linked from the note.</>,
    k2: <>Every reference has a note and every note a reference; no note without a mark, no mark without a note.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/footnotes")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<Statistic value={<>2.490 ₺<a href="#n1" id="r1" className="tamga-site-footnote-ref">1</a></>} label="tek seferlik" />
…
<Footnotes
  title="Notlar"
  labels={{ back: "Metne dön" }}
  items={[
    { id: "n1", ref: "r1", text: "KDV dahil. Fiyat Türkiye için." },
    { id: "n2", ref: "r2", text: "M2 işlemcili dizüstünde ölçüldü." },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <div className="grid w-full gap-10 px-2 py-2">
            <div className="grid gap-6 sm:grid-cols-2">
              <Statistic
                value={
                  <>
                    {t.fiyat}
                    <a href="#orn-n1" id="orn-r1" className="tamga-site-footnote-ref">
                      1
                    </a>
                  </>
                }
                label={t.fiyatEtiket}
              />
              <Statistic
                value={
                  <>
                    {t.hiz}
                    <a href="#orn-n2" id="orn-r2" className="tamga-site-footnote-ref">
                      2
                    </a>
                  </>
                }
                label={t.hizEtiket}
              />
            </div>
            <Footnotes title={t.baslik} labels={{ back: t.geri }} items={t.notlar.map(([id, metin], i) => ({ id: `orn-${id}`, ref: `orn-r${i + 1}`, text: metin }))} />
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.yer}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Footnotes" lang={lang} />
    </>
  );
}
