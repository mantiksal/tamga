import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { StageTrack } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/stage-track", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    adlar: ["Yeni", "İnceleniyor", "Planlandı", "Geliştiriliyor", "Yayınlandı"],
    tarihler: ["28 Eki", "30 Eki"],
    burada: "Şu an burada",
    etiket: "Bu önerinin yolculuğu",
    giris: (
      <>
        Bir şeyin aşamalarının geniş hâli: her aşama adıyla bir hücre, ulaşılanlar kendi renginde dolu, kalanlar
        taralı. Altında ulaşıldığı tarih, bulunduğu aşamada bir etiket. Sayfanın konusu yolculuğun kendisiyse
        (bir öneri, bir sipariş) bu; bir listenin satırında <Xref to="site/stage-meter">Stage meter</Xref>.
      </>
    ),
    veri: (
      <>
        <code>steps</code> aşamalar sırayla: ad, renk (<code>fill</code>, <code>ink</code>) ve ulaşıldığı an (
        <code>date</code>). <code>current</code> bulunduğu aşamanın sırası; öncekiler ulaşılmış sayılır.{" "}
        <code>currentLabel</code> onun altındaki etiket. Kit aşama adı ve rengi bilmez, ikisi de çağırandan.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Ulaşılmamış hücre taralı: renk olmadan da &quot;henüz değil&quot; okunur. Bulunduğu aşama <code>aria-current=&quot;step&quot;</code> taşır.</>,
  },
  en: {
    adlar: ["New", "In review", "Planned", "In progress", "Shipped"],
    tarihler: ["28 Oct", "30 Oct"],
    burada: "You are here",
    etiket: "This idea's journey",
    giris: (
      <>
        The stages of something in full: a cell per stage with its name, the reached ones filled in their colour,
        the rest hatched. Under them the date each was reached and a tag at the current one. Use it when the
        journey is the page&apos;s subject (an idea, an order); in a list row use{" "}
        <Xref to="site/stage-meter">Stage meter</Xref>.
      </>
    ),
    veri: (
      <>
        <code>steps</code> are the stages in order: a name, colours (<code>fill</code>, <code>ink</code>) and when it
        was reached (<code>date</code>). <code>current</code> is the index of the stage it is at; the earlier ones
        count as reached. <code>currentLabel</code> is the tag under it. The kit knows no stage names or colours; both
        come from the caller.
      </>
    ),
    kurallar: "Rules",
    k1: <>An unreached cell is hatched, so &quot;not yet&quot; reads without colour. The current stage carries <code>aria-current=&quot;step&quot;</code>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/stage-track")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<StageTrack
  label="Bu önerinin yolculuğu"
  current={2}
  currentLabel="Şu an burada"
  steps={[
    { key: "new", label: "Yeni", fill: "var(--stage-new-fill)", date: "28 Eki" },
    { key: "reviewing", label: "İnceleniyor", fill: "var(--stage-reviewing-fill)", date: "30 Eki" },
    { key: "planned", label: "Planlandı", fill: "var(--stage-planned-fill)" },
    { key: "building", label: "Geliştiriliyor", fill: "var(--stage-building-fill)" },
    { key: "shipped", label: "Yayınlandı", fill: "var(--stage-shipped-fill)" },
  ]}
/>`}>
        <BrandSahne labels={dict.brand}>
          <div className="w-full max-w-2xl">
            <StageTrack
              label={t.etiket}
              current={2}
              currentLabel={t.burada}
              steps={t.adlar.map((ad, i) => ({
                key: String(i),
                label: ad,
                fill: ["#c9c2b6", "#ffb020", "#4f8ef7", "#c08ce8", "#2fb36b"][i]!,
                date: t.tarihler[i],
              }))}
            />
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.veri}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="StageTrack" lang={lang} />
    </>
  );
}
