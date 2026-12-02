import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { OrnekLogo } from "@/components/ornek-logo";
import { LogoSuite } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/logo-suite", lang);
}

/* Logolar uydurma şirketlerin kelime işaretleri; gerçek bir marka yok. */
const LOGOLAR = [
  { ad: "Kuzey", renk: "#1e4fd8", sekil: "kare" },
  { ad: "Nar", renk: "#e0442f", sekil: "daire-degil" },
  { ad: "Keten", renk: "#2f9e6d", sekil: "ucgen" },
  { ad: "Dükkân", renk: "#f2b705", sekil: "kare" },
  { ad: "Atölye", renk: "#7c3aed", sekil: "daire-degil" },
  { ad: "Liman", renk: "#0e7c86", sekil: "ucgen" },
] as const;

const T = {
  tr: {
    baslik: "Bu ekipler kullanıyor",
    giris: (
      <>
        Küçük bir başlık ve bir sıra logo: &quot;bu ekipler kullanıyor&quot;. Logolar çağıranın, bir <code>img</code> ya
        da satır içi SVG; sıra hepsini aynı yüksekliğe getirir, genişlik logonun kendi oranından gelir. Logolar gri
        ve yarı saydam durur, üstüne gelince renk gelir: satmayan, destekleyen bir sıra. Logonun kendi alt metni
        yoksa <code>name</code> hücrede okunur.
      </>
    ),
    gorunum: (
      <>
        <code>flow</code> ile sıra sağdan sola akar; imlecin altında durur, hareketi azaltanda hiç akmaz ve saran
        bir sıra olur. Bu, ADR-0005&apos;in &quot;kendiliğinden hareket yok&quot; kararının tek yazılı istisnası.
        Kapalıyken sıra sarar. <code>size</code> <code>md</code> bir açılışın altındaki sıra, <code>lg</code> kendi başına bölüm olan sıra.{" "}
        <code>align</code> <code>center</code> ortalı bir <Xref to="site/hero">Hero</Xref>&apos;nun altında,{" "}
        <code>start</code> sola yaslı bir girişin yanında. <code>divider</code> sıranın üstüne ve altına mürekkep
        çizgi, iki bölümü ayırırken.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Akan sıra bir destek satırıdır, okunacak bir liste değil: okunması gereken logolar akmaz, sarar. Akan sıra imlecin altında durmak zorundadır.</>,
    k2: <>Logo izinle konur ve verildiği gibi çizilir: yeniden renklendirilmez, kırpılmaz, eğilmez. Gri hâl bir süzgeçtir, logonun değişmiş bir sürümü değil.</>,
  },
  en: {
    baslik: "These teams use it",
    giris: (
      <>
        A short title and a row of logos: &quot;these teams use it&quot;. The logos are the caller&apos;s, an{" "}
        <code>img</code> or an inline SVG; the row brings them to one height, the width follows each logo&apos;s own
        ratio. The logos stand grey and translucent and take their colour on hover: a row that supports rather
        than sells. When a logo carries no alt text of its own, <code>name</code> is read on the cell.
      </>
    ),
    gorunum: (
      <>
        With <code>flow</code> the row drifts right to left; it pauses under the pointer, and under reduced
        motion it does not move at all and wraps instead. This is the one written exception to ADR-0005&apos;s
        &quot;nothing moves by itself&quot;. Off, the row wraps. <code>size</code> <code>md</code> is a row under a hero, <code>lg</code> a row
        that is a section of its own. <code>align</code> <code>center</code> under a centred{" "}
        <Xref to="site/hero">Hero</Xref>, <code>start</code> beside a left-aligned intro. <code>divider</code> puts
        an ink line above and below, when the row separates two sections.
      </>
    ),
    kurallar: "Rules",
    k1: <>A flowing row is a line of support, not a list to read: logos that must be read do not flow, they wrap. A flowing row has to pause under the pointer.</>,
    k2: <>A logo is placed with permission and drawn as given: not recoloured, not cropped, not tilted. The grey look is a filter, not a changed version of the logo.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/logo-suite")!;
  const t = T[lang];
  const items = LOGOLAR.map((l) => ({ logo: <OrnekLogo ad={l.ad} renk={l.renk} sekil={l.sekil} /> }));
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false} pad="sm"
        code={`<LogoSuite
  title="Bu ekipler kullanıyor"
  flow
  items={[
    { logo: <img src="/logo/kuzey.svg" alt="Kuzey" /> },
    { logo: <KetenLogo />, name: "Keten" },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={720}>
            <LogoSuite title={t.baslik} flow size="lg" divider items={items} />
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.gorunum}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="LogoSuite" lang={lang} />
    </>
  );
}
