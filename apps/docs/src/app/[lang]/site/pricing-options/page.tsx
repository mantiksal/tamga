import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Icon } from "tamga-ui";
import { Highlight, PricingOptions, SectionIntro, Tile } from "tamga-ui/site";
import { Desktop, UsersThree } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/pricing-options", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    once: "Kaç ",
    vurgu: "bilgisayarda",
    sonra: " kullanacaksın?",
    lead: "Her kutu bir bilgisayarda yaşar; kaç bilgisayarda kullanacaksan o kadar kutu. Araçlar ikisinde de aynı, bir kez ödenir.",
    donem: "tek seferlik",
    ozellik: ["Tüm araçlar dahil", "Bu sürümün güncellemeleri ücretsiz"],
    al: "Satın al",
    rozet: "En sevilen paket",
    planlar: [
      ["Solo", "Tek bilgisayar", "2.490 ₺"],
      ["Ekip", "3 bilgisayara kadar", "5.890 ₺"],
    ] as [string, string, string][],
    giris: (
      <>
        Yan yana plan kartları: ad, altında bir satır (kime, kaç koltuk), çerçeveli kutuda bir görsel, fiyat ve
        dönemi, dahil olanlar dolu bir tikle, en altta planın eylemi. Kartlar bir tabana oturur;{" "}
        <code>featured</code> olan vurgu zemininde, bir parmak yukarıda ve daha derin gölgeli, köşesinde{" "}
        <code>badge</code> çıkartması. Sırada bir plan öne çıkar; ikisi çıkarsa hiçbiri çıkmaz.
      </>
    ),
    eylem: (
      <>
        Eylem çağıranın: ürünün <code>Button</code>&apos;ı ya da bir bağlantı, kart onu tam genişliğe yayar. Öne çıkan
        planın düğmesi birincil, ötekilerinki ikincil: sayfada tek bir birincil düğme kalır. Görsel de
        çağıranın; kutu ince kenarlı ve sayfanın zemininde, görsel içine payla oturur. Üç karttan fazlası
        sığdıkça yan yana, sığmadıkça alt alta dizilir (kart 280 pikselden dar olmaz).
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Bir sıradaki kartlar aynı satırları aynı sırada taşır: ad, not, görsel, fiyat, liste, eylem. Bir kartta eksik olan satır öteki kartlarda da olmaz; göz kartları satır satır karşılaştırır.</>,
    k2: <>Fiyat bir sayı ve bir dönem; vergi, indirim, dipnot kartın işi değil. Onların yeri kartların altındaki bir cümle ya da <Xref to="site/faq">FAQ</Xref>.</>,
  },
  en: {
    once: "On how many ",
    vurgu: "computers",
    sonra: " will you use it?",
    lead: "Each box lives on one computer; as many boxes as computers. The tools are the same in both, paid once.",
    donem: "one time",
    ozellik: ["All tools included", "This version's updates free"],
    al: "Buy",
    rozet: "Most loved",
    planlar: [
      ["Solo", "One computer", "2,490 ₺"],
      ["Team", "Up to 3 computers", "5,890 ₺"],
    ] as [string, string, string][],
    giris: (
      <>
        Plan cards side by side: a name, a line under it (who it is for, how many seats), a picture in a framed
        box, the price with its period, the included rows with a filled check, and the plan&apos;s action at the
        foot. Cards sit on one baseline; the <code>featured</code> one is on the accent ground, lifted a finger
        and with a deeper shadow, a <code>badge</code> sticker on its corner. One plan per row stands out; if two
        do, neither does.
      </>
    ),
    eylem: (
      <>
        The action is the caller&apos;s: the product&apos;s <code>Button</code> or a link, and the card stretches it
        to full width. The featured plan&apos;s button is primary, the others secondary, so the page keeps a single
        primary button. The picture is the caller&apos;s too; the box has a thin edge on the page&apos;s ground
        and the picture sits in it with a margin. More than three cards go side by side while they fit and stack
        when they do not (a card never gets narrower than 280 pixels).
      </>
    ),
    kurallar: "Rules",
    k1: <>Cards in a row carry the same rows in the same order: name, note, picture, price, list, action. A row missing from one card is missing from all; the eye compares cards row by row.</>,
    k2: <>A price is a number and a period; tax, discount and footnotes are not the card&apos;s business. They belong in a sentence under the cards or in the <Xref to="site/faq">FAQ</Xref>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/pricing-options")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false} pad="sm"
        code={`<PricingOptions
  plans={[
    { name: "Solo", note: "Tek bilgisayar", art: <img src="/plan-solo.png" alt="" />, price: "2.490 ₺", period: "tek seferlik",
      features: ["Tüm araçlar dahil", "Bu sürümün güncellemeleri ücretsiz"],
      action: <a href="/satin-al?paket=solo" className="tamga-btn tamga-btn-lg">Satın al</a> },
    { name: "Ekip", note: "3 bilgisayara kadar", featured: true, badge: "En sevilen paket", …,
      action: <a href="/satin-al?paket=ekip" className="tamga-btn tamga-btn-lg tamga-btn-primary">Satın al</a> },
    { name: "Ajans", … },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          {/* İki kart, gerçek kart genişliğinde kurulup sütuna küçültülüyor. Görsel kitin karosu: örnek
              hiçbir ürünün maskotunu taşımıyor; gerçek sitede buraya ürünün kendi görseli gelir. */}
          <KucukMasa genislik={720}>
            <div className="grid gap-12">
              <SectionIntro
                title={
                  <>
                    {t.once}
                    <Highlight tilt={1}>{t.vurgu}</Highlight>
                    {t.sonra}
                  </>
                }
                lead={t.lead}
              />
              <PricingOptions
                plans={t.planlar.map(([ad, not, fiyat], i) => ({
                  name: ad,
                  note: not,
                  art: (
                    <Tile color={i ? "#ffd166" : "#9ad0ff"} tilt={i ? 3 : -3} size="46%" weight="lg">
                      <Icon icon={i ? UsersThree : Desktop} weight="duotone" />
                    </Tile>
                  ),
                  price: fiyat,
                  period: t.donem,
                  features: t.ozellik,
                  featured: i === 1,
                  badge: i === 1 ? t.rozet : undefined,
                  action: (
                    <button type="button" className={i === 1 ? "tamga-btn tamga-btn-lg tamga-btn-primary" : "tamga-btn tamga-btn-lg"}>
                      {t.al}
                    </button>
                  ),
                }))}
              />
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.eylem}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="PricingOptions" lang={lang} />
    </>
  );
}
