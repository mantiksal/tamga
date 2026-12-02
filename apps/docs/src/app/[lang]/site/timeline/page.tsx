import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Icon } from "tamga-ui";
import { SectionIntro, Tile, Timeline } from "tamga-ui/site";
import { Stack } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/timeline", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. Tarihler örnek. */
const T = {
  tr: {
    baslik: "Yol haritası",
    lead: "Ne çıktı, ne üzerinde çalışıyoruz, sırada ne var.",
    duraklar: [
      ["Ekim 2026", "Toplu işlem", "Yüz fotoğraf tek sürükleme; sıra ilerledikçe sayaç döner.", "done"],
      ["Kasım 2026", "Pazaryeri ölçüleri", "Her pazaryerinin istediği piksel ve oran, tek listeden seçilir.", "done"],
      ["Aralık 2026", "Windows sürümü", "Aynı program, aynı lisans; Mac'teki her şey Windows'ta.", "current"],
      ["2027 başı", "Arka planı değiştirme", "Kaldırmak yetmiyorsa: stüdyo, beyaz, doğal ışık.", "todo"],
    ] as [string, string, string, "done" | "current" | "todo"][],
    giris: (
      <>
        Dikey zaman çizgisi: bir yol haritası, bir &quot;neler oldu&quot; sayfası, bir hikâye. Her durakta{" "}
        <code>date</code> (eşaralıklı, tarih ya da aşamanın adı), bir başlık, bir iki cümle, istersen{" "}
        <code>media</code> ile bir görsel. İşaretler kare ve çizgi ince mürekkep: kitte daire yalnız üç yerde.
        Sıralı bir liste; ekran okuyucu durakları sayarak okur.
      </>
    ),
    durum: (
      <>
        <code>state</code> durağın durumu: <code>done</code> arkada kalan (dolu kare), <code>current</code> şu an
        durduğu yer (işaret rengiyle dolu, gölgeli, <code>aria-current</code>), <code>todo</code> henüz olmayan
        (soluk). Çizgi şu anki duraktan sonra soluk: &quot;buraya kadar geldik&quot; çizginin kendisinden okunur.
        Ürün katmanının <Xref to="timeline-strip">Timeline strip</Xref>&apos;i yatay ve bir satırlıktır, bir kartın
        içinde durur; bu okunacak bir bölüm. Başlık düzeyi <code>as</code>: bölümün altında <code>h3</code>, bir alt
        bölümde <code>h4</code>, sayfa bununla açılıyorsa <code>h2</code>.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Tek bir <code>current</code>: iki yerde birden durulmaz. Hiçbiri current değilse çizgi tamamen geçmiştir ya da tamamen plandır, ikisi de olur.</>,
    k2: <>Tarih bir vaat değil bir kayıt: olmuş durağa gerçek ay, gelecek durağa çeyrek ya da &quot;sırada&quot;. Gün yazmak gerekmiyor.</>,
  },
  en: {
    baslik: "Roadmap",
    lead: "What shipped, what we are working on, what is next.",
    duraklar: [
      ["October 2026", "Bulk processing", "A hundred photos in one drag; the counter turns as the queue moves.", "done"],
      ["November 2026", "Marketplace sizes", "The pixels and ratio each marketplace asks for, picked from one list.", "done"],
      ["December 2026", "Windows version", "Same program, same licence; everything on the Mac, on Windows.", "current"],
      ["Early 2027", "Background replacement", "When removing is not enough: studio, white, daylight.", "todo"],
    ] as [string, string, string, "done" | "current" | "todo"][],
    giris: (
      <>
        A vertical timeline: a roadmap, a &quot;what happened&quot; page, a story. Each stop has a <code>date</code>{" "}
        (monospaced, a date or a stage name), a heading, a sentence or two and, if you like, a picture in{" "}
        <code>media</code>. The marks are square and the line thin ink: the kit draws a circle in three places
        only. An ordered list; a screen reader reads the stops counting.
      </>
    ),
    durum: (
      <>
        <code>state</code> is the stop&apos;s state: <code>done</code> behind us (a filled square),{" "}
        <code>current</code> where it stands (filled in the mark colour, with a shadow, <code>aria-current</code>),{" "}
        <code>todo</code> not yet (faint). The line goes faint after the current stop: &quot;this far&quot; reads off
        the line itself. The product layer&apos;s <Xref to="timeline-strip">Timeline strip</Xref> is horizontal and
        one row tall, inside a card; this is a section to read. The heading level is <code>as</code>:{" "}
        <code>h3</code> under a section, <code>h4</code> in a subsection, <code>h2</code> when the page opens with it.
      </>
    ),
    kurallar: "Rules",
    k1: <>One <code>current</code>: it does not stand in two places. With none, the line is all past or all plan, and both are fine.</>,
    k2: <>A date is a record, not a promise: a real month for a stop that happened, a quarter or &quot;next&quot; for one ahead. No day needed.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/timeline")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<Timeline
  items={[
    { date: "Ekim 2026", title: "Toplu işlem", text: "Yüz fotoğraf tek sürükleme.", state: "done" },
    { date: "Aralık 2026", title: "Windows sürümü", text: "…", state: "current", media: <img src="/win.png" alt="" /> },
    { date: "2027 başı", title: "Arka planı değiştirme", text: "…", state: "todo" },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={720}>
            <div className="grid gap-8">
              <SectionIntro align="start" title={t.baslik} lead={t.lead} leadSize="md" />
              <Timeline
                items={t.duraklar.map(([tarih, baslik, metin, durum], i) => ({
                  date: tarih,
                  title: baslik,
                  text: metin,
                  state: durum,
                  media:
                    i === 1 ? (
                      <div className="flex gap-3">
                        {["#7fdcb6", "#d7c4fb", "#edcb6f"].map((renk, k) => (
                          <Tile key={renk} color={renk} size={44} tilt={k % 2 ? 3 : -3}>
                            <Icon icon={Stack} size="sm" weight="bold" />
                          </Tile>
                        ))}
                      </div>
                    ) : undefined,
                }))}
              />
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.durum}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Timeline" lang={lang} />
    </>
  );
}
