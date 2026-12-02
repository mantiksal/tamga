import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { Icon } from "tamga-ui";
import { Pillar, SectionIntro, Tile } from "tamga-ui/site";
import { ArrowsLeftRight, Scissors, ShieldCheck, Sparkle, Stack } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/pillar", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    bolum: "Üç adımda hazır",
    bolumLead: "Fotoğrafı bırak, gerisini program yapsın.",
    sutunlar: [
      ["Arka planı kaldır", "Zemin gider, ürün kalır. Saçın teli, gözlüğün camı yerinde."],
      ["Ölçüyü pazaryerine göre", "Her pazaryerinin istediği piksel ve oran; sen seçersin, o keser."],
      ["Toplu işle", "Yüz fotoğraf, tek sürükleme. Sıra ilerledikçe sayaç döner."],
    ] as [string, string][],
    eylem: "Nasıl çalışır →",
    cerceveli: [
      ["Verin sende kalır", "Fotoğraf bilgisayarından çıkmaz; bulut yok, hesap yok."],
      ["Her sürüm denetimli", "Yayından önce her kontrol koşar; biri takılırsa sürüm çıkmaz."],
    ] as [string, string][],
    giris: (
      <>
        Bir özelliğin kısa kartı: ikon, başlık, bir iki cümle ve isteğe bağlı bir bağlantı. Tek başına
        değil, bir <Xref to="site/section-intro">Section intro</Xref>&apos;nun altında üçlü dörtlü dizilir;
        ızgara çağıranın. Başlık <code>h3</code>, çünkü bölümün başlığı zaten <code>h2</code>; bir alt bölümün
        içindeyse <code>as=&quot;h4&quot;</code>, sayfanın kendisi sütunlarla açılıyorsa <code>as=&quot;h2&quot;</code>.
      </>
    ),
    ikon: (
      <>
        <code>icon</code> bir <Xref to="site/tile">Tile</Xref> ya da çıplak bir <code>Icon</code>; karo kendi
        rengini ve boyunu taşır, çıplak glif vurgu renginde 32 piksel çizilir. İkon süs: ekran okuyucuda gizli,
        adını başlık söyler.
      </>
    ),
    cerceve: (
      <>
        <code>frame</code> kenar, sert gölge ve kart köşesi: açık bir sayfada kendi başına duran sütunlar için.
        Çerçevesiz hâli bölümün içine yazı gibi oturur ve varsayılan o. <code>align</code> üstteki girişin
        hizasını izler: ortalı girişin altında <code>center</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Bir sırada sütunlar aynı kalıpta: hepsinde ikon var ya da hiçbirinde, hepsinde eylem var ya da hiçbirinde. Karışık bir sıra eksik okunur.</>,
    k2: <>Üçten az bir sıra sütun değil river&apos;dır: iki fikir yan yana değil art arda anlatılır.</>,
  },
  en: {
    bolum: "Ready in three steps",
    bolumLead: "Drop the photo and let the program do the rest.",
    sutunlar: [
      ["Remove the background", "The ground goes, the product stays. A strand of hair, the lens of a pair of glasses, kept."],
      ["Size it for the marketplace", "The pixels and the ratio each marketplace asks for; you pick, it crops."],
      ["Process in bulk", "A hundred photos, one drag. The counter turns as the queue moves."],
    ] as [string, string][],
    eylem: "How it works →",
    cerceveli: [
      ["Your data stays with you", "The photo never leaves your computer; no cloud, no account."],
      ["Every release checked", "Every check runs before a release; if one stops, the release does not ship."],
    ] as [string, string][],
    giris: (
      <>
        A feature&apos;s short card: an icon, a heading, a sentence or two and an optional link. Not alone:
        set in rows of three or four under a <Xref to="site/section-intro">Section intro</Xref>; the grid is
        the caller&apos;s. The heading is an <code>h3</code>, since the section&apos;s heading is already the{" "}
        <code>h2</code>; <code>as=&quot;h4&quot;</code> inside a subsection, <code>as=&quot;h2&quot;</code> when the
        page itself opens with pillars.
      </>
    ),
    ikon: (
      <>
        <code>icon</code> is a <Xref to="site/tile">Tile</Xref> or a bare <code>Icon</code>; a tile carries its
        own colour and size, a bare glyph is drawn in the accent at 32 pixels. The icon is decoration: hidden
        from a screen reader, the heading names it.
      </>
    ),
    cerceve: (
      <>
        <code>frame</code> is an edge, a hard shadow and the card&apos;s corners: for pillars that stand alone
        on an open page. Without it a pillar sits in a section like text, and that is the default.{" "}
        <code>align</code> follows the intro above: <code>center</code> under a centred one.
      </>
    ),
    kurallar: "Rules",
    k1: <>Pillars in a row share one pattern: all have an icon or none, all have an action or none. A mixed row reads as incomplete.</>,
    k2: <>Fewer than three is not a row of pillars but a river: two ideas are told one after the other, not side by side.</>,
  },
};

const KARO = [
  { glif: Scissors, renk: "#ffd166", tilt: -4 },
  { glif: ArrowsLeftRight, renk: "#9ad0ff", tilt: 3 },
  { glif: Stack, renk: "#ffb3c7", tilt: -2 },
] as const;

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/pillar")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        code={`<SectionIntro title="Üç adımda hazır" lead="…" />
<div className="grid gap-8 sm:grid-cols-3">
  <Pillar
    icon={<Tile color="#ffd166" tilt={-4}><Icon icon={Scissors} /></Tile>}
    title="Arka planı kaldır"
    text="Zemin gider, ürün kalır."
    action={<a href="/nasil" className="tamga-link">Nasıl çalışır →</a>}
  />
  …
</div>
<Pillar frame align="center" icon={<Icon icon={ShieldCheck} />} title="Verin sende kalır" text="…" />`}
      >
        <BrandSahne labels={dict.brand} align="stretch">
          <div className="grid gap-10">
            <SectionIntro align="start" title={t.bolum} lead={t.bolumLead} leadSize="md" />
            <div className="grid gap-8 sm:grid-cols-3">
              {t.sutunlar.map(([baslik, metin], i) => (
                <Pillar
                  key={baslik}
                  icon={
                    <Tile color={KARO[i]!.renk} tilt={KARO[i]!.tilt} size={56}>
                      <Icon icon={KARO[i]!.glif} weight="bold" />
                    </Tile>
                  }
                  title={baslik}
                  text={metin}
                  action={
                    <button type="button" className="tamga-link">
                      {t.eylem}
                    </button>
                  }
                />
              ))}
            </div>
            <div className="grid gap-6 border-t border-dashed border-(--color-edge) pt-8 sm:grid-cols-2">
              {t.cerceveli.map(([baslik, metin], i) => (
                <Pillar key={baslik} frame align="center" icon={<Icon icon={i ? Sparkle : ShieldCheck} weight="duotone" />} title={baslik} text={metin} />
              ))}
            </div>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.ikon}</P>
      <P>{t.cerceve}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Pillar" lang={lang} />
    </>
  );
}
