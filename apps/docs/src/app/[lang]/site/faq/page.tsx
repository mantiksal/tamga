import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { FAQ, Highlight } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/faq", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    once: "Kimsenin sormaya ",
    vurgu: "cesaret edemediği",
    sonra: " sorular",
    lead: "Ada'ya sorduk. Cevapları biraz fazla dürüst.",
    pencere: "Ada ile sohbet",
    durum: "Çevrimdışı, ama burada",
    liste: "Sorular",
    sorular: [
      ["Fotoğrafları gerçekten kendin mi kırpıyorsun?", "Teknik olarak program kırpıyor. Ama ben her seferinde yanında duruyorum ve bunu kimse bana teşekkür etmeden yapıyorum."],
      ["Bilgisayarımı değiştirirsem sen de taşınır mısın?", "Taşınırım. Lisansını 30 günde bir yeni bilgisayara geçirebilirsin. Eşyam yok zaten, bir klasörle gelirim."],
      ["Fotoğraflarım nereye gidiyor?", "Hiçbir yere. Senin bilgisayarında işleniyor, senin bilgisayarında kalıyor. Ben de görmüyorum; gözüm yok."],
      ["Ekran kartım yok. Küser misin?", "Küsmem, yavaşlarım. İşlemciyle de çalışırım, yalnız bir fotoğraf birkaç saniye daha sürer. Sabırlıyımdır."],
      ["Her ay para istemeyeceğine emin misin?", "Eminim. Bir kez alırsın, senindir. Abonelik benim değil kiracının işi."],
    ] as [string, string][],
    giris: (
      <>
        Sık sorulan sorular bir sohbet gibi: solda numaralı soru kartları, sağda bir pencere. Seçilen soru
        pencereye bir balon olarak düşer, cevabı karşısına gelir; yanında cevaplayan, <code>avatar</code> ile
        verilen bir maskot, bir kişinin fotoğrafı ya da bir logo; verilmezse karo çizilmez, cevap balonu
        tam genişliğe yayılır. Liste bir sekme listesi: tek sekme durağı, oklar seçimi taşır. Dar ekranda
        pencere yok; kartlar akordeon, cevap seçili kartın altında aynı balonla.
      </>
    ),
    yazma: (
      <>
        Dizge bir cevap harf harf <strong>yazılır</strong>, bir sohbet gibi; <code>typing</code> kapalıyken ya da
        kullanıcı hareketi azaltmışsa bir kerede gelir. Yazarken duran bir imleç var, yanıp sönmez: kendiliğinden
        hareket yok, hareket seçime cevaptır. Cevap bir düğümse (bir bağlantı, iki paragraf) olduğu gibi gösterilir.
      </>
    ),
    pencereP: (
      <>
        <code>labels.window</code> pencerenin şeridindeki ad (&quot;Ada ile sohbet&quot;), <code>labels.status</code>{" "}
        yanındaki kısa durum, önünde işaret renginde bir nokta. İkisi de verilmezse şerit çizilmez. <code>open</code>{" "}
        ilk çizimde açık sorunun sırası, varsayılan ilki: pencere boş açılmaz. Başlık ve <code>lead</code> isteğe
        bağlı; üstte bir <Xref to="site/section-intro">Section intro</Xref> duruyorsa verilmez. Başlık{" "}
        <code>h2</code>, bir bölümün altındaysa <code>as=&quot;h3&quot;</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Cevap bir sesle yazılır: cevaplayan kimse onun ağzından, iki üç cümle. Daha uzunu bir doküman sayfasıdır, buradan bağlantı verilir.</>,
    k2: <>Kartlar yalnız sorudur: bir ayar, bir seçim buraya girmez; onun yeri <Xref to="site/choice-list">Choice list</Xref>.</>,
  },
  en: {
    once: "The questions nobody ",
    vurgu: "dared to ask",
    sonra: "",
    lead: "We asked Ada. The answers are a little too honest.",
    pencere: "Chat with Ada",
    durum: "Offline, but here",
    liste: "Questions",
    sorular: [
      ["Do you really crop the photos yourself?", "Technically the program crops. But I stand beside it every time, and nobody thanks me for it."],
      ["If I change computers, do you move with me?", "I do. You can move your licence to a new computer once every 30 days. I have no furniture anyway; I arrive as one folder."],
      ["Where do my photos go?", "Nowhere. They are processed on your computer and they stay on your computer. I do not see them either; I have no eyes."],
      ["I have no graphics card. Will you sulk?", "I will not sulk, I will slow down. I work on the processor too; a photo just takes a few seconds longer. I am patient."],
      ["Are you sure you will not ask for money every month?", "I am sure. You buy once, it is yours. Subscriptions are a tenant's business, not mine."],
    ] as [string, string][],
    giris: (
      <>
        Frequently asked questions as a chat: numbered question cards on the left, a window on the right. The
        chosen question drops into the window as a bubble and its answer comes back opposite; beside it the one
        who answers, given as <code>avatar</code>: a mascot, a person&apos;s photo or a logo; without it no tile is
        drawn and the answer bubble takes the full width. The list is a tab list: one tab stop, the
        arrows move the choice. On a narrow screen there is no window; the cards fold open one at a time, the
        answer under the open card in the same bubble.
      </>
    ),
    yazma: (
      <>
        A string answer is <strong>typed out</strong> letter by letter, like a chat; with <code>typing</code> off,
        or when the user has reduced motion, it comes at once. A still caret stands while typing and does not
        blink: nothing moves by itself, motion answers the choice. A node answer (a link, two paragraphs) is shown
        as it is.
      </>
    ),
    pencereP: (
      <>
        <code>labels.window</code> is the name in the window&apos;s bar (&quot;Chat with Ada&quot;),{" "}
        <code>labels.status</code> the short status beside it with a dot in the mark colour before it. With
        neither, no bar is drawn. <code>open</code> is the index of the question open at first paint, the first by
        default: the window never opens empty. The heading and <code>lead</code> are optional; leave them out when
        a <Xref to="site/section-intro">Section intro</Xref> stands above. The heading is an <code>h2</code>, or{" "}
        <code>as=&quot;h3&quot;</code> under a section.
      </>
    ),
    kurallar: "Rules",
    k1: <>An answer is written in a voice: whoever answers, in their own words, two or three sentences. Anything longer is a documentation page, linked from here.</>,
    k2: <>Cards are questions only: a setting or a choice does not go here; that is a <Xref to="site/choice-list">Choice list</Xref>.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/faq")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false} pad="sm"
        code={`<FAQ
  title={<>Kimsenin sormaya <Highlight>cesaret edemediği</Highlight> sorular</>}
  lead="Ada'ya sorduk. Cevapları biraz fazla dürüst."
  labels={{ list: "Sorular", window: "Ada ile sohbet", status: "Çevrimdışı, ama burada" }}
  avatar={<img src="/maskot/headset.png" alt="" />}
  items={[
    { question: "Fotoğrafları gerçekten kendin mi kırpıyorsun?", answer: "Teknik olarak program kırpıyor. Ama ben her seferinde yanında duruyorum." },
    { question: "Fotoğraflarım nereye gidiyor?", answer: "Hiçbir yere. Senin bilgisayarında kalıyor." },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          {/* Gerçek site genişliğinde kurulup sütuna küçültülüyor: iki sütunlu düzen ancak böyle görünüyor. */}
          <KucukMasa>
          <FAQ
            title={
              <>
                {t.once}
                <Highlight tilt={-1}>{t.vurgu}</Highlight>
                {t.sonra}
              </>
            }
            lead={t.lead}
            labels={{ list: t.liste, window: t.pencere, status: t.durum }}
            /* eslint-disable-next-line @next/next/no-img-element */
            avatar={<img src="/maskot/headset.png" alt="" />}
            items={t.sorular.map(([question, answer]) => ({ question, answer }))}
          />
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.yazma}</P>
      <P>{t.pencereP}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="FAQ" lang={lang} />
    </>
  );
}
