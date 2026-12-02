import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Avatar } from "tamga-ui";
import { Testimonial } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/testimonial", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. Kişiler ve şirketler uydurma. */
const T = {
  tr: {
    sozler: [
      ["Üç yüz ürün fotoğrafını bir öğleden sonra bitirdik. Eskiden bu bir haftaydı.", "Elif Kaya", "Ürün yöneticisi, Dükkân"],
      ["Tasarımcımız yok. Çıktılar yine de bir tasarımcının elinden çıkmış gibi.", "Mert Aydın", "Kurucu, Kuzey Mobilya"],
    ] as [string, string, string][],
    tek: ["Yazılımı denedik, bir hafta sonra bütün kataloğu onunla yeniden çektik. Fotoğrafçıya giden parayı bir sonraki koleksiyona ayırdık.", "Deniz Yılmaz", "Genel müdür, Atölye Keten"] as [string, string, string],
    giris: (
      <>
        Bir kişinin sözü: büyük bir açılış tırnağı, alıntı, altında kim olduğu. <code>name</code> ad,{" "}
        <code>role</code> unvanı ya da şirketi; <code>avatar</code> adın yanında eğik bir karoda fotoğrafı (ürünün{" "}
        <code>Avatar</code>&apos;ı baş harflerle de olur), <code>logo</code> kartın dibinde şirketin işareti. Tırnak
        süs, ekran okuyucuda yok; söz bir <code>blockquote</code>, kimlik bir <code>figcaption</code>.
      </>
    ),
    boy: (
      <>
        <code>size</code> boyu: <code>md</code> üçlü bir sıranın biri, <code>lg</code> tek başına bir bölüm; alıntı
        başlık boyuna çıkar, tırnak büyür. <code>frame</code> kenar, sert gölge ve kart köşesi; kapalıyken alıntı
        bölümün içine yazı gibi oturur. <code>align</code> üstteki girişin hizasını izler: bir sırada <code>start</code>, ortalı bir{" "}
        <Xref to="site/section-intro">Section intro</Xref>&apos;nun altında <code>center</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Söz söylendiği gibi yazılır, düzeltilmez; bir üç cümle. Daha uzunu bir vaka anlatımıdır, buradan bağlantı verilir.</>,
    k2: <>Ad ve unvan gerçek bir kişiyi gösterir; izinsiz ya da uydurma bir ad yazılmaz. Kişi adını vermek istemiyorsa yalnız unvan ve şirket kalır.</>,
  },
  en: {
    sozler: [
      ["We finished three hundred product photos in one afternoon. That used to be a week.", "Elif Kaya", "Product manager, Dükkân"],
      ["We have no designer. The output still looks like a designer's work.", "Mert Aydın", "Founder, Kuzey Furniture"],
    ] as [string, string, string][],
    tek: ["We tried it, and a week later we reshot the whole catalogue with it. The money that went to the photographer went to the next collection.", "Deniz Yılmaz", "General manager, Atölye Keten"] as [string, string, string],
    giris: (
      <>
        Someone&apos;s words: a large opening quote mark, the quote, under it who said it. <code>name</code> is the
        name, <code>role</code> their title or company; <code>avatar</code> their picture in a tilted tile beside
        the name (the product&apos;s <code>Avatar</code> with initials works too), <code>logo</code> the company&apos;s
        mark at the card&apos;s foot. The quote mark is decoration, absent for a screen reader; the words are a{" "}
        <code>blockquote</code>, the identity a <code>figcaption</code>.
      </>
    ),
    boy: (
      <>
        <code>size</code> is the size: <code>md</code> one of a row of three, <code>lg</code> alone as a section,
        the quote at display size and the mark larger. <code>frame</code> is an edge, a hard shadow and the
        card&apos;s corners; off, the quote sits in a section like text. <code>align</code> follows the intro above: <code>start</code> in a row,{" "}
        <code>center</code> under a centred <Xref to="site/section-intro">Section intro</Xref>.
      </>
    ),
    kurallar: "Rules",
    k1: <>The words are written as said, not polished; one to three sentences. Anything longer is a case story, linked from here.</>,
    k2: <>The name and title point at a real person; no name is written without consent, none is made up. If the person would rather not be named, only the title and company stay.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/testimonial")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false} pad="sm"
        code={`<Testimonial
  quote="Üç yüz ürün fotoğrafını bir öğleden sonra bitirdik. Eskiden bu bir haftaydı."
  name="Elif Kaya"
  role="Ürün yöneticisi, Dükkân"
  avatar={<Avatar name="Elif Kaya" bare />}
/>
<Testimonial size="lg" align="center" frame={false} quote="…" name="Deniz Yılmaz" role="Genel müdür, Atölye Keten"
  logo={<img src="/logo.svg" alt="Atölye Keten" />} />`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={720}>
            <div className="grid gap-12">
              <div className="grid gap-6 sm:grid-cols-2">
                {t.sozler.map(([soz, ad, unvan]) => (
                  <Testimonial key={ad} quote={soz} name={ad} role={unvan} avatar={<Avatar name={ad} size={48} bare />} />
                ))}
              </div>
              <div className="border-t border-dashed border-(--color-edge) pt-10">
                <Testimonial
                  size="lg"
                  align="center"
                  frame={false}
                  quote={t.tek[0]}
                  name={t.tek[1]}
                  role={t.tek[2]}
                  /* eslint-disable-next-line @next/next/no-img-element */
                  logo={<img src="/tamga-mark-light.svg" alt="" />}
                />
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
      <Props of="Testimonial" lang={lang} />
    </>
  );
}
