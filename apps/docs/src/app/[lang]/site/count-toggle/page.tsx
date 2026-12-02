import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { BrandSahne } from "@/components/brand-sahne";
import { CountToggleOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/count-toggle", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    etiket: { on: "Destekliyorsun", off: "Destekle", name: "Karanlık mod önerisini destekle" },
    giris: (
      <>
        Sayısı olan bir aç-kapa düğmesi: destek, beğeni, takip. Basınca sayı bir artar, simge dolar ve küçük bir{" "}
        <strong>kutlama</strong> oynar; düğme işaret yıkamasıyla dolup oturur. Yeniden basınca geri alınır.
      </>
    ),
    olcu: (
      <>
        <code>size</code> iki ölçü: <code>base</code> bir sayfanın tek önemli eylemi, <code>sm</code> bir listenin
        satırı. <code>labels</code> üç metin taşır: açıkken ve kapalıyken görünen yazı, ve ekran okuyucunun
        duyduğu tam ad (&quot;Destekle&quot; tek başına neyi desteklediğini söylemez).
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        <strong>Kutlama yalnız okuyucunun kendi eylemine cevaptır.</strong> Sayfa açılırken ya da başkası
        desteklediğinde oynamaz. Hareket azaltma açıkken hiç oynamaz; sayı yine değişir.
      </>
    ),
    k2: (
      <>
        Sayı çağırandan gelir ve sunucuyla tutarlı olmak çağıranın işidir. İki kez basmak iki destek
        göndermemeli: istek &quot;aç&quot; ya da &quot;kapat&quot; demeli, &quot;tersine çevir&quot; değil.
      </>
    ),
  },
  en: {
    etiket: { on: "Supporting", off: "Support", name: "Support the dark mode idea" },
    giris: (
      <>
        An on-off button with a count: support, like, follow. Pressing it adds one, fills the icon and plays a small{" "}
        <strong>celebration</strong>; the button fills with the mark wash and sits. Pressing again takes it back.
      </>
    ),
    olcu: (
      <>
        <code>size</code> has two: <code>base</code> for a page&apos;s one important action, <code>sm</code> for a
        list row. <code>labels</code> carries three texts: the words shown on and off, and the full name a screen
        reader hears (&quot;Support&quot; alone does not say what is supported).
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        <strong>A celebration only answers the reader&apos;s own action.</strong> It does not play when the page
        opens or when someone else supports. With reduced motion on it never plays; the count still changes.
      </>
    ),
    k2: (
      <>
        The count comes from the caller, and keeping it in step with the server is the caller&apos;s job. Pressing
        twice must not send two supports: the request should say &quot;on&quot; or &quot;off&quot;, not
        &quot;toggle&quot;.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/count-toggle")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<CountToggle
  pressed={destekliyor}
  count={sayi}
  labels={{ on: "Destekliyorsun", off: "Destekle", name: "Karanlık mod önerisini destekle" }}
  icon={(basili) => <Icon icon={Heart} weight={basili ? "fill" : "regular"} />}
  onToggle={() => destekle(!destekliyor)}
/>`}>
        <BrandSahne labels={dict.brand}>
          <CountToggleOrnek labels={t.etiket} start={41} />
          <CountToggleOrnek labels={t.etiket} start={7} size="sm" />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.olcu}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="CountToggle" lang={lang} />
    </>
  );
}
