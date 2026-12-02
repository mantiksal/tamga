import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Highlight, River, Sticker } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/river", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    ust: "Arka plan",
    once: "Arka planı ",
    vurgu: "tek tıkla",
    sonra: " kaldır.",
    metin: "Fotoğrafı bırak, zemin gitsin. Saydam PNG ya da pazaryerinin istediği beyaz; ölçü de aynı dosyadan.",
    eylem: "Nasıl çalışır →",
    ust2: "Maskot",
    baslik2: "Sorun olunca yanında biri var.",
    metin2: "Kulaklıklı Ada destek hattında: gerçek bir insan, bir saat içinde.",
    giris: (
      <>
        Bir tanıtım sayfasının omurgası: görsel bir tarafta, başlık ve bir iki cümle öteki tarafta. Sayfada
        art arda dizilir ve <code>align</code> dönüşümlü verilir (<code>start</code> sol, <code>end</code> sağ);
        göz her bölümde yön değiştirir, sayfa bir liste gibi okunmaz. Telefonda görsel üstte, metin altta.
      </>
    ),
    oran: (
      <>
        <code>ratio</code> iki tarafın payı: <code>half</code> eşit, <code>wide</code> görsel büyük payı alır
        (bir ekran görüntüsü için). <code>ground</code> bölümün zemini: <code>page</code> sayfanın kendisi,{" "}
        <code>wash</code> markanın yıkaması, üstte ve altta mürekkep çizgiyle; komşu iki river aynı zemini
        paylaşmaz.
      </>
    ),
    cerceve: (
      <>
        Görsel çağıranın: bir fotoğraf, bir ekran, bir <Xref to="site/sticker">Sticker</Xref>. <code>frame</code>{" "}
        görseli kenar, sert gölge ve kart köşesiyle çerçeveler; çıkartma kendi kenarını taşıdığı için orada
        kapatılır. Başlık <code>h2</code>, bir bölümün altındaysa <code>as=&quot;h3&quot;</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Bir river bir şey anlatır: tek görsel, tek başlık, en çok bir eylem. İki fikir iki river'dır.</>,
  },
  en: {
    ust: "Background",
    once: "Remove the background ",
    vurgu: "in one click",
    sonra: ".",
    metin: "Drop the photo, the ground goes. A transparent PNG or the white a marketplace wants; the size from the same file.",
    eylem: "How it works →",
    ust2: "Mascot",
    baslik2: "When something goes wrong, someone is there.",
    metin2: "Ada with a headset is on the support line: a real person, within the hour.",
    giris: (
      <>
        A marketing page&apos;s backbone: a picture on one side, a heading and a sentence or two on the other.
        Rivers follow each other down a page and <code>align</code> alternates (<code>start</code> left,{" "}
        <code>end</code> right); the eye changes direction at every section, the page does not read like a
        list. On a phone the picture is above, the text below.
      </>
    ),
    oran: (
      <>
        <code>ratio</code> is the two sides&apos; share: <code>half</code> equal, <code>wide</code> gives the
        picture the larger part (for a screenshot). <code>ground</code> is the section&apos;s ground:{" "}
        <code>page</code> the page itself, <code>wash</code> the brand&apos;s wash with an ink line above and
        below; two neighbouring rivers do not share a ground.
      </>
    ),
    cerceve: (
      <>
        The picture is the caller&apos;s: a photo, a screen, a <Xref to="site/sticker">Sticker</Xref>.{" "}
        <code>frame</code> puts it in an edge, a hard shadow and the card&apos;s corners; a sticker carries its
        own edge, so it is turned off there. The heading is an <code>h2</code>, or <code>as=&quot;h3&quot;</code>{" "}
        under a section.
      </>
    ),
    kurallar: "Rules",
    k1: <>One river says one thing: one picture, one heading, at most one action. Two ideas are two rivers.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/river")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        code={`<River
  align="start"
  eyebrow="Arka plan"
  title={<>Arka planı <Highlight>tek tıkla</Highlight> kaldır.</>}
  text="Fotoğrafı bırak, zemin gitsin."
  action={<a href="/nasil" className="tamga-link">Nasıl çalışır →</a>}
  media={<img src="/urun.jpg" alt="" />}
/>
<River align="end" ground="wash" frame={false} media={<Sticker>…</Sticker>} title={…} />`}
      >
        <BrandSahne labels={dict.brand} align="stretch">
          <div className="w-full overflow-hidden rounded-(--radius-card)">
            <River
              align="start"
              eyebrow={t.ust}
              title={
                <>
                  {t.once}
                  <Highlight>{t.vurgu}</Highlight>
                  {t.sonra}
                </>
              }
              text={t.metin}
              action={
                <button type="button" className="tamga-link">
                  {t.eylem}
                </button>
              }
              /* eslint-disable-next-line @next/next/no-img-element */
              media={<img src="/ornek/gozluk-amazon.jpg" alt="" />}
            />
            <River
              align="end"
              ground="wash"
              frame={false}
              as="h3"
              eyebrow={t.ust2}
              title={t.baslik2}
              text={t.metin2}
              media={
                <Sticker tilt={-3} className="mx-auto max-w-72">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/maskot/headset.png" alt="" />
                </Sticker>
              }
            />
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.oran}</P>
      <P>{t.cerceve}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="River" lang={lang} />
    </>
  );
}
