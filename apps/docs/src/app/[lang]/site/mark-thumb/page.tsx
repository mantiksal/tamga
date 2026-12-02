import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { MarkThumbOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/mark-thumb", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    ogeler: [
      { key: "a", src: "/avatar-1.png", label: "Birinci örnek" },
      { key: "b", src: "/avatar-2.png", label: "İkinci örnek" },
      { key: "c", src: "/avatar-3.png", label: "Üçüncü örnek" },
    ],
    giris: (
      <>
        Küçük resimlerden birini seçmek: örnek bir ürün, bir sahne. Seçili olanın çevresine işaret renginde bir
        halka gelir ve oturur; bir görselin üstü dolamaz, seçim çerçevede (brand yasası). Görseli çağıran verir.
      </>
    ),
    ad: (
      <>
        <code>label</code> görselin ekran okuyucudaki adı, görselin kendisi süs (<code>alt=&quot;&quot;</code>).{" "}
        <code>pressed</code> ve <code>onSelect</code> seçimi taşır; düğme <code>aria-pressed</code> bildirir.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Seçim bir şey göndermez, yalnız yandaki görünümü değiştirir (örnekte bir <Xref to="site/before-after">Before after</Xref>).</>,
  },
  en: {
    ogeler: [
      { key: "a", src: "/avatar-1.png", label: "First example" },
      { key: "b", src: "/avatar-2.png", label: "Second example" },
      { key: "c", src: "/avatar-3.png", label: "Third example" },
    ],
    giris: (
      <>
        Picking one of several thumbnails: a sample product, a scene. The chosen one gets a ring in the mark colour
        and sits; an image cannot be filled, so the selection lives in the frame (the brand law). The caller gives
        the image.
      </>
    ),
    ad: (
      <>
        <code>label</code> is the image&apos;s name for a screen reader; the image itself is decorative (
        <code>alt=&quot;&quot;</code>). <code>pressed</code> and <code>onSelect</code> carry the choice; the button
        reports <code>aria-pressed</code>.
      </>
    ),
    kurallar: "Rules",
    k1: <>Picking sends nothing; it only changes the view beside it (a <Xref to="site/before-after">Before after</Xref> in practice).</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/mark-thumb")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<MarkThumb pressed={secili === "ayakkabi"} onSelect={() => sec("ayakkabi")} label="Ayakkabı">
  <Image src="/urun/ayakkabi.jpg" alt="" width={120} height={120} />
</MarkThumb>`}>
        <BrandSahne labels={dict.brand}>
          <MarkThumbOrnek items={t.ogeler} />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.ad}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>

      <H2>Props</H2>
      <Props of="MarkThumb" lang={lang} />
    </>
  );
}
