import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Icon } from "tamga-ui";
import { Hero, Highlight, Tile } from "tamga-ui/site";
import { CalendarBlank, Receipt, Umbrella } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/hero", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    once: "Bir şey mi soracaksın?",
    vurgu: "Buradayız.",
    lead: "Bir sorun yaşadıysan ya da aklına bir fikir geldiyse bize yaz.",
    dugme: "Bize yaz",
    ustSatirOrnek: "Kafe · Mağaza · Restoran",
    bolOnce: "Haftayı kurmak için ",
    bolVurgu: "beş tabloya",
    bolSonra: " ihtiyacın yok.",
    bolLead: "Vardiyayı sürükle, izni onayla, puantajı kapat. Tek uygulama, herkesin telefonunda.",
    dene: "Ücretsiz dene",
    izle: "Nasıl çalışır",
    karolar: ["Vardiya", "İzin", "Puantaj"] as const,
    giris: (
      <>
        Bir sayfanın açılışı, marka zemininde: sayfanın tek başlığı (<code>h1</code>), bir iki cümle ve sayfanın
        ana etkileşimi. Ana sayfa dışındaki her sayfa bununla açılır; kapanışı{" "}
        <Xref to="site/cta-banner">CTA banner</Xref>, aynı zemin.
      </>
    ),
    duzen: (
      <>
        <code>layout</code> iki düzen: <code>center</code> başlık ortada, <code>children</code> altında (bir sekme,
        bir indirme kartı); <code>split</code> metin solda, <code>art</code> sağda, telefonda alt alta.{" "}
        <code>measure</code> başlığın satır uzunluğu (<code>ch</code>): başlık iki dengeli satıra bölünsün diye her
        sayfa kendi değerini verir. <code>continues</code> bant altta marka renginde başka bir parçayla sürüyorsa
        alt kenarı kaldırır.
      </>
    ),
    olcu: (
      <>
        Başlık boyu <code>--text-hero</code>, açıklama marka zemininin ikincil yazısı (
        <code>--color-accent-ink-soft</code>, <Xref to="site/palette">Palet</Xref> ölçerek üretir).
      </>
    ),
    ustSatir: (
      <>
        <code>eyebrow</code> başlığın üstünde kısa, eşaralıklı bir satır, işaret renginde: &quot;Mac · Windows ·
        Linux&quot;. Başlık nedenini söylemeden önce sayfanın ne olduğunu söyler. Verilmezse çizilmez.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Sayfada bir tane ve en üstte. Başlıkta bir <Xref to="site/highlight">Highlight</Xref>, fazlası değil.</>,
  },
  en: {
    once: "Got a question?",
    vurgu: "We are here.",
    lead: "If something went wrong or you had an idea, write to us.",
    dugme: "Write to us",
    ustSatirOrnek: "Cafés · Shops · Restaurants",
    bolOnce: "You don't need ",
    bolVurgu: "five spreadsheets",
    bolSonra: " to build the week.",
    bolLead: "Drag the shift, approve the leave, close the timesheet. One app, on everyone's phone.",
    dene: "Try it free",
    izle: "How it works",
    karolar: ["Shifts", "Leave", "Timesheet"] as const,
    giris: (
      <>
        A page&apos;s opening on the brand ground: the page&apos;s one heading (<code>h1</code>), a sentence or two
        and the page&apos;s main interaction. Every page but the home page opens with it; its closing is the{" "}
        <Xref to="site/cta-banner">CTA banner</Xref>, on the same ground.
      </>
    ),
    duzen: (
      <>
        <code>layout</code> has two: <code>center</code> the heading centred with <code>children</code> below (a tab
        strip, a download card); <code>split</code> the text on the left and <code>art</code> on the right, stacked
        on a phone. <code>measure</code> is the heading&apos;s line length in <code>ch</code>: each page gives its
        own so the heading breaks into two balanced lines. <code>continues</code> drops the bottom edge when the band
        runs on into another brand-coloured part.
      </>
    ),
    olcu: (
      <>
        The heading size is <code>--text-hero</code>; the lead is the brand ground&apos;s secondary text (
        <code>--color-accent-ink-soft</code>, measured by the <Xref to="site/palette">Palette</Xref>).
      </>
    ),
    ustSatir: (
      <>
        <code>eyebrow</code> is a short monospaced line above the heading, in the mark colour: &quot;Mac · Windows ·
        Linux&quot;. It says what the page is before the heading says why. Left out, nothing is drawn.
      </>
    ),
    kurallar: "Rules",
    k1: <>One per page, at the top. One <Xref to="site/highlight">Highlight</Xref> in the heading, no more.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/hero")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} pad="sm" code={`<Hero
  layout="split"
  measure={24}
  eyebrow="Kafe · Mağaza · Restoran"
  title={<>Haftayı kurmak için <Highlight>beş tabloya</Highlight> ihtiyacın yok.</>}
  lead="Vardiyayı sürükle, izni onayla, puantajı kapat."
  art={<Karolar />}
>
  <a href="/kayit" className="tamga-btn tamga-btn-lg tamga-btn-primary">Ücretsiz dene</a>
  <a href="/nasil" className="tamga-btn tamga-btn-lg">Nasıl çalışır</a>
</Hero>

<Hero measure={20} title={<>Bir şey mi soracaksın? <Highlight>Buradayız.</Highlight></>} lead="…">
  <button className="tamga-btn tamga-btn-lg">Bize yaz</button>
</Hero>`}>
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          {/* İki düzen, gerçek site genişliğinde kurulup sütuna küçültülüyor: açılış ancak böyle okunuyor. */}
          <KucukMasa genislik={960}>
            <div className="grid gap-6">
              <div className="overflow-hidden rounded-(--radius-card)">
                <Hero
                  layout="split"
                  measure={16}
                  eyebrow={t.ustSatirOrnek}
                  title={
                    <>
                      {t.bolOnce}
                      <Highlight tilt={-1.5}>{t.bolVurgu}</Highlight>
                      {t.bolSonra}
                    </>
                  }
                  lead={t.bolLead}
                  art={
                    <div className="masa-site-hero-karolar" style={{ columnGap: 22 }} aria-hidden>
                      {t.karolar.map((ad, i) => (
                        <span key={ad} className="masa-site-karo">
                          <Tile color={["#7fdcb6", "#d7c4fb", "#edcb6f"][i]!} size={68} tilt={i % 2 ? 3 : -3} weight="lg">
                            <Icon icon={[CalendarBlank, Umbrella, Receipt][i]!} size="lg" weight="bold" />
                          </Tile>
                          {ad}
                          {i < 2 ? <b className="masa-site-isaret">{i === 1 ? "=" : "+"}</b> : null}
                        </span>
                      ))}
                    </div>
                  }
                >
                  <div className="flex flex-wrap gap-3">
                    <button type="button" className="tamga-btn tamga-btn-lg tamga-btn-primary">{t.dene}</button>
                    <button type="button" className="tamga-btn tamga-btn-lg">{t.izle}</button>
                  </div>
                </Hero>
              </div>
              <div className="overflow-hidden rounded-(--radius-card)">
                <Hero
                  measure={20}
                  title={
                    <>
                      {t.once} <Highlight tilt={-1.5}>{t.vurgu}</Highlight>
                    </>
                  }
                  lead={t.lead}
                >
                  <button type="button" className="tamga-btn tamga-btn-lg">{t.dugme}</button>
                </Hero>
              </div>
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.duzen}</P>
      <P>{t.ustSatir}</P>
      <P>{t.olcu}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="Hero" lang={lang} />
    </>
  );
}
