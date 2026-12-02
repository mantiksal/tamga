import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { SectionIntro, Statistic } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/statistic", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. Sayılar örnek. */
const T = {
  tr: {
    baslik: "Rakamlarla",
    lead: "Geçen ay, bütün kullanıcılarda.",
    sayilar: [
      ["1,2 mn", "fotoğraf işlendi", "Kasım 2026"],
      ["%98", "ilk denemede doğru kırpım", "Kullanıcı geri bildirimi"],
      ["4 sn", "fotoğraf başına, dizüstünde", "M2, 24 MP görsel"],
      ["0", "sunucuya giden fotoğraf", "Hepsi bilgisayarda"],
    ] as [string, string, string][],
    tek: ["3×", "daha hızlı katalog çekimi", "Fotoğrafçı günüyle karşılaştırıldı"] as [string, string, string],
    giris: (
      <>
        Büyük bir sayı ve altında neyi saydığı. <code>value</code> sayı, gösterildiği gibi (biçim çağıranın: binlik,
        yüzde, birim); <code>label</code> tek satırda ne olduğu; <code>note</code> nereden geldiği ya da ne
        zamandan beri, küçük. Sayı başlık yüzünde ve tablo rakamlarıyla: bir sıradaki sayılar aynı genişlikte
        okunur, bir rakam ötekinden geniş durmaz.
      </>
    ),
    boy: (
      <>
        <code>size</code> boyu: <code>md</code> üçlü dörtlü bir sıranın biri, <code>lg</code> bir bölümü tek başına
        taşıyan sayı. <code>tone</code> sayının rengi: <code>ink</code> mürekkep, <code>accent</code> markanın
        vurgusu; sırada en çok bir sayı vurgulu olur, hepsi olursa hiçbiri. <code>frame</code> kenar, sert gölge ve
        kart köşesi; varsayılan kapalı, sayılar bölümün içine yazı gibi oturur. <code>align</code> üstteki girişi
        izler: bir sırada <code>start</code>, ortalı bir <Xref to="site/section-intro">Section intro</Xref>&apos;nun
        altında <code>center</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Sayı ölçülmüş bir sayıdır ve notu kaynağını söyler. Yuvarlanır ama uydurulmaz; "binlerce" bir sayı değildir.</>,
    k2: <>Bir sırada en çok dört sayı. Beşincisi bir tablodur; onun yeri ürün katmanı.</>,
  },
  en: {
    baslik: "In numbers",
    lead: "Last month, across all users.",
    sayilar: [
      ["1.2 M", "photos processed", "November 2026"],
      ["98%", "cropped right on the first try", "User feedback"],
      ["4 s", "per photo, on a laptop", "M2, 24 MP image"],
      ["0", "photos sent to a server", "All on the computer"],
    ] as [string, string, string][],
    tek: ["3×", "faster catalogue shoots", "Compared with a photographer's day"] as [string, string, string],
    giris: (
      <>
        A big figure and, under it, what it counts. <code>value</code> is the figure as shown (formatting is the
        caller&apos;s: thousands, percent, unit); <code>label</code> what it is, in one line; <code>note</code> where
        it comes from or since when, small. The figure is set in the display face with tabular figures: the
        figures in a row read at one width, no digit stands wider than another.
      </>
    ),
    boy: (
      <>
        <code>size</code> is the size: <code>md</code> one of a row of three or four, <code>lg</code> a figure that
        carries a section alone. <code>tone</code> is the figure&apos;s colour: <code>ink</code> ink,{" "}
        <code>accent</code> the brand&apos;s accent; at most one figure in a row is accented, and if all are, none
        is. <code>frame</code> is an edge, a hard shadow and the card&apos;s corners; off by default, the figures
        sit in a section like text. <code>align</code> follows the intro above: <code>start</code> in a row,{" "}
        <code>center</code> under a centred <Xref to="site/section-intro">Section intro</Xref>.
      </>
    ),
    kurallar: "Rules",
    k1: <>A figure is a measured figure, and its note names the source. It is rounded, never invented; &quot;thousands&quot; is not a figure.</>,
    k2: <>At most four figures in a row. A fifth is a table, and that belongs to the product layer.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/statistic")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false} pad="sm"
        code={`<div className="grid gap-6 sm:grid-cols-2">
  <Statistic frame tone="accent" value="1,2 mn" label="fotoğraf işlendi" note="Kasım 2026" />
  <Statistic frame value="%98" label="ilk denemede doğru kırpım" note="Kullanıcı geri bildirimi" />
  …
</div>
<Statistic size="lg" align="center" value="3×" label="daha hızlı katalog çekimi" note="Fotoğrafçı günüyle karşılaştırıldı" />`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={720}>
            <div className="grid gap-12">
              <div className="grid gap-6 sm:grid-cols-2">
                {t.sayilar.map(([deger, etiket, not], i) => (
                  <Statistic key={etiket} frame tone={i === 0 ? "accent" : "ink"} value={deger} label={etiket} note={not} />
                ))}
              </div>
              <div className="grid gap-8 border-t border-dashed border-(--color-edge) pt-10">
                <SectionIntro title={t.baslik} lead={t.lead} leadSize="md" />
                <Statistic size="lg" align="center" value={t.tek[0]} label={t.tek[1]} note={t.tek[2]} />
              </div>
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.boy}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Statistic" lang={lang} />
    </>
  );
}
