import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { AnchorNav, SectionIntro } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/anchor-nav", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    ad: "Bu sayfada",
    sayfa: "Özellikler",
    dene: "Ücretsiz dene",
    bolumler: [
      ["arka-plan", "Arka plan", "Zemin gider, ürün kalır; saçın teli yerinde."],
      ["olcu", "Ölçü", "Her pazaryerinin istediği piksel ve oran, tek listeden."],
      ["toplu", "Toplu işlem", "Yüz fotoğraf tek sürükleme; sayaç döner."],
      ["fiyat", "Fiyat", "Bir kez ödenir, senindir."],
    ] as [string, string, string][],
    giris: (
      <>
        Uzun bir sayfanın bölümlerine atlayan yapışkan şerit: başta sayfanın adı (<code>title</code>), ortada
        bölüm bağlantıları (<code>items</code>, her biri bölümün <code>#id</code>&apos;sine), sonda bir eylem
        (<code>action</code>, sayfanın ana düğmesi). Görünen bölümün bağlantısı işaret rengiyle dolar ve oturur:
        seçim dolar, hareket etmez. Hangi bölümün göründüğünü tarayıcının gözlemcisi söyler; betik yoksa
        bağlantılar yine çalışır, yalnız dolgu gelmez.
      </>
    ),
    yapisik: (
      <>
        <code>sticky</code> açıkken şerit sayfa kayarken üstte kalır; <code>offset</code> yapıştığı yerin üstten
        pikseli, <Xref to="site/site-header">Site header</Xref> da yapışıksa onun boyu. Dar ekranda bağlantı
        listesi kendi içinde yatay kayar, kaydırma çubuğu görünmez. Örnek sayfanın içinde kayıyor: aşağı
        indikçe dolu bağlantı değişir.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>En çok altı bağlantı; daha uzun bir sayfa iki sayfadır. Bağlantı metni bölüm başlığının kısası, bir iki sözcük.</>,
    k2: <>Şerit sayfanın ana menüsü değil: başka sayfaya giden bağlantı buraya girmez, o <Xref to="site/site-header">Site header</Xref>&apos;dadır.</>,
  },
  en: {
    ad: "On this page",
    sayfa: "Features",
    dene: "Try it free",
    bolumler: [
      ["arka-plan", "Background", "The ground goes, the product stays; a strand of hair kept."],
      ["olcu", "Sizes", "The pixels and ratio each marketplace asks for, from one list."],
      ["toplu", "Bulk", "A hundred photos in one drag; the counter turns."],
      ["fiyat", "Price", "Paid once, yours."],
    ] as [string, string, string][],
    giris: (
      <>
        A sticky strip that jumps to a long page&apos;s sections: the page&apos;s name at the start (<code>title</code>),
        the section links in the middle (<code>items</code>, each to a section&apos;s <code>#id</code>), one action at
        the end (<code>action</code>, the page&apos;s main button). The link of the section in view fills in the mark
        colour and sits: a selection fills, it does not move. The browser&apos;s observer says which section is in
        view; without script the links still work, only the fill is missing.
      </>
    ),
    yapisik: (
      <>
        With <code>sticky</code> the strip stays at the top while the page scrolls; <code>offset</code> is where it
        sticks from the top, the <Xref to="site/site-header">Site header</Xref>&apos;s height when that is sticky
        too. On a narrow screen the link list scrolls sideways inside itself, with no visible scrollbar. The
        example scrolls inside the page: as you go down, the filled link changes.
      </>
    ),
    kurallar: "Rules",
    k1: <>At most six links; a longer page is two pages. A link&apos;s text is the section heading&apos;s short form, a word or two.</>,
    k2: <>The strip is not the site&apos;s menu: a link to another page does not go here, that is the <Xref to="site/site-header">Site header</Xref>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/anchor-nav")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<AnchorNav
  label="Bu sayfada"
  title="Özellikler"
  offset={64}
  items={[
    { href: "#arka-plan", label: "Arka plan" },
    { href: "#olcu", label: "Ölçü" },
    { href: "#toplu", label: "Toplu işlem" },
    { href: "#fiyat", label: "Fiyat" },
  ]}
  action={<Button variant="primary" size="sm">Ücretsiz dene</Button>}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={840}>
            {/* Kendi içinde kayan bir sayfa: şerit kutunun üstünde yapışık, bağlantılar kutuyu kaydırır. */}
            <div className="relative grid h-105 content-start gap-0 overflow-y-auto rounded-(--radius-card) border-2 border-(--color-edge-strong)">
              <AnchorNav
                label={t.ad}
                title={t.sayfa}
                items={t.bolumler.map(([id, ad]) => ({ href: `#orn-${id}`, label: ad }))}
                action={
                  <button type="button" className="tamga-btn tamga-btn-sm tamga-btn-primary">
                    {t.dene}
                  </button>
                }
              />
              {t.bolumler.map(([id, ad, metin]) => (
                <section key={id} id={`orn-${id}`} className="min-h-72 scroll-mt-14 border-t border-dashed border-(--color-edge) px-8 py-10 first-of-type:border-t-0">
                  <SectionIntro align="start" as="h3" title={ad} lead={metin} leadSize="md" />
                </section>
              ))}
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.yapisik}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="AnchorNav" lang={lang} />
    </>
  );
}
