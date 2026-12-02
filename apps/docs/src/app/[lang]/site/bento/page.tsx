import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { Icon, StatusChip } from "tamga-ui";
import { Bento, Statistic, Tile } from "tamga-ui/site";
import { CalendarBlank, DeviceMobile, Umbrella } from "tamga-ui/icons";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/bento", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    k: [
      ["Vardiyayı sürükle, hafta kurulsun.", "Kuralı bir kez söyle: kim ne zaman çalışabilir. Gerisini program dizer, sen onaylarsın."],
      ["İzin bir dokunuşla.", "Çalışan telefonundan ister, sen bir dokunuşla onaylarsın; takvim kendini günceller."],
      ["Puantaj kendiliğinden.", "Ay sonunda hesap yok; saatler zaten sayılmış."],
      ["Her şey telefonda.", "Ekibin uygulamayı açar, kendi haftasını görür; sana yalnız istisnalar gelir."],
    ] as [string, string][],
    gor: "Nasıl çalışır →",
    yayinda: "Yayında",
    saat: "saat, bu ay sayıldı",
    gunler: ["Pzt", "Sal", "Çar"] as const,
    giris: (
      <>
        Farklı boyda kutuların ızgarası: her kutuda bir başlık, bir iki cümle ve bir görsel. Altı sütunluk bir
        ızgara; kutu <code>span</code> ile 2, 3, 4 ya da 6 sütun, <code>rows</code> ile bir ya da iki satır alır.
        Bir sırada sütunlar altıya tamamlanır (3+3, 2+4, 2+2+2, 6). Telefonda kutular tek sütun, okuma sırasıyla.
      </>
    ),
    zemin: (
      <>
        <code>ground</code> kutunun zemini: <code>page</code> sayfanın yüzeyi, <code>wash</code> markanın yıkaması,{" "}
        <code>accent</code> markanın vurgusu (beyaz yazı), <code>ink</code> ters yüzey. Bir ızgarada en çok iki
        koyu kutu; hepsi koyuysa hiçbiri öne çıkmaz. <code>visual</code> kutunun dibinde ortada durur; bir ekran
        görüntüsü kenarlı ve gölgeli gelir, bir karo olduğu gibi. <code>layout=&quot;side&quot;</code> dört ya da altı
        sütunluk bir kutuda görseli metnin yanına alır, <code>stack</code> altında tutar.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Bir kutu bir fikir: tek başlık, bir iki cümle, bir görsel. Dört özelliği bir kutuya sığdırmak dört kutudur.</>,
    k2: <>Izgara sıraları altıya tamamlanır; yarım kalan bir sıra kırık okunur. Sütunların sığmadığı yerde kutu sarar, küçülmez.</>,
  },
  en: {
    k: [
      ["Drag the shift, the week builds itself.", "Say the rule once: who can work when. The program lays out the rest, you approve."],
      ["Leave in one tap.", "The employee asks from their phone, you approve with a tap; the calendar updates itself."],
      ["Timesheets on their own.", "No sums at the end of the month; the hours are already counted."],
      ["All of it on the phone.", "Your team opens the app and sees their own week; only the exceptions reach you."],
    ] as [string, string][],
    gor: "How it works →",
    yayinda: "Live",
    saat: "hours counted this month",
    gunler: ["Mon", "Tue", "Wed"] as const,
    giris: (
      <>
        A grid of boxes of different sizes: each box a heading, a sentence or two and a visual. The grid is six
        columns wide; a box takes 2, 3, 4 or 6 of them with <code>span</code> and one or two rows with{" "}
        <code>rows</code>. The columns in a row add up to six (3+3, 2+4, 2+2+2, 6). On a phone the boxes stack
        in one column, in reading order.
      </>
    ),
    zemin: (
      <>
        <code>ground</code> is the box&apos;s surface: <code>page</code> the page&apos;s, <code>wash</code> the
        brand&apos;s wash, <code>accent</code> the brand&apos;s accent (white text), <code>ink</code> the inverse
        surface. At most two dark boxes in a grid; if all are dark, none stands out. <code>visual</code> stands at
        the box&apos;s foot, centred; a screenshot comes with an edge and a shadow, a tile as it is.{" "}
        <code>layout=&quot;side&quot;</code> puts it beside the text on a box four or six wide, <code>stack</code>{" "}
        keeps it under.
      </>
    ),
    kurallar: "Rules",
    k1: <>One box, one idea: one heading, a sentence or two, one visual. Four features in one box are four boxes.</>,
    k2: <>Rows add up to six; a row left short reads as broken. Where the columns do not fit, a box wraps rather than shrinks.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/bento")!;
  const t = T[lang];
  const karo = (glif: typeof CalendarBlank, renk: string, tilt: number, boy = 88) => (
    <Tile color={renk} size={boy} tilt={tilt} weight="lg">
      <Icon icon={glif} size="lg" weight="bold" />
    </Tile>
  );
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false} pad="sm"
        code={`<Bento
  items={[
    { span: 3, ground: "wash", title: "Vardiyayı sürükle, hafta kurulsun.", text: "…", visual: <img src="/hafta.png" alt="" /> },
    { span: 3, title: "Puantaj kendiliğinden.", text: "…", visual: <Statistic value="1.284" label="saat, bu ay sayıldı" /> },
    { span: 2, ground: "accent", title: "İzin bir dokunuşla.", text: "…", visual: <Tile …/> },
    { span: 4, layout: "side", ground: "ink", title: "Her şey telefonda.", text: "…", visual: <Tile …/> },
  ]}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={760}>
            <Bento
              items={[
                {
                  span: 3,
                  ground: "wash",
                  title: t.k[0]![0],
                  text: t.k[0]![1],
                  visual: (
                    <div className="flex items-end gap-3">
                      {t.gunler.map((g, i) => (
                        <span key={g} className="grid justify-items-center gap-1.5 text-caption font-bold">
                          {karo(CalendarBlank, ["#7fdcb6", "#d7c4fb", "#edcb6f"][i]!, i % 2 ? 3 : -3, 56)}
                          {g}
                        </span>
                      ))}
                    </div>
                  ),
                },
                {
                  span: 3,
                  title: t.k[2]![0],
                  text: t.k[2]![1],
                  action: (
                    <button type="button" className="tamga-link">
                      {t.gor}
                    </button>
                  ),
                  visual: <Statistic value="1.284" label={t.saat} tone="accent" />,
                },
                { span: 2, ground: "accent", title: t.k[1]![0], text: t.k[1]![1], visual: karo(Umbrella, "#d7c4fb", 3, 64) },
                {
                  span: 4,
                  layout: "side",
                  ground: "ink",
                  title: t.k[3]![0],
                  text: t.k[3]![1],
                  visual: (
                    <div className="flex items-center gap-5">
                      {karo(DeviceMobile, "#bfe3f6", 3, 72)}
                      <StatusChip label={t.yayinda} state="positive" dot />
                    </div>
                  ),
                },
              ]}
            />
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.zemin}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Bento" lang={lang} />
      <P>
        <Xref to="site/pillar">Pillar</Xref> · <Xref to="site/river">River</Xref>
      </P>
    </>
  );
}
