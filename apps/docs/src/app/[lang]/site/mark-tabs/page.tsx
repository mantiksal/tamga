import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { MarkTabsOrnek, MarkTabsPanelOrnek } from "@/components/brand-ornekler";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/mark-tabs", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de: gerekçe ürün sayfalarındakiyle aynı (avatar-stack). */
const T = {
  tr: {
    sirala: "Sırala",
    siralar: [
      { value: "trend", label: "Yükselen" },
      { value: "top", label: "En çok destek" },
      { value: "new", label: "En yeni" },
    ],
    dil: "Dil",
    diller: [
      { value: "tr", label: "TR" },
      { value: "en", label: "EN" },
    ],
    sistem: "İşletim sistemi",
    sistemler: [
      { value: "mac", label: "macOS" },
      { value: "win", label: "Windows" },
      { value: "linux", label: "Linux" },
    ],
    paneller: {
      mac: "macOS 14 ve üzeri · DMG disk görüntüsü",
      win: "Windows 10 ve üzeri · kurulum dosyası",
      linux: "Ubuntu 22.04 ve üzeri · AppImage",
    },
    giris: (
      <>
        Akranlar arasından tek bir seçim: sıralama, dil, tema, ya da bir bölümün sekmeleri. Seçili hücre{" "}
        <strong>işaret rengiyle dolar ve oturur</strong>; panel katmanının <code>Segmented</code>&apos;ı ise onu
        çerçeveler. Fark yasadan geliyor, zevkten değil (brand girişine bakın).
      </>
    ),
    gorunus: (
      <>
        <code>look</code> iki biçim: <code>pill</code> hücreleri kalkık bir şeridin içinde tutar (sıralama, dil);{" "}
        <code>bar</code> hücreleri mürekkep çizgiyle bitiştirir ve telefonda tam genişliğe yayar, bir bölümün
        değiştirdiği panelin üstündeki sekmeler gibi. <code>size</code> iki ölçü: <code>base</code> bir listenin
        üstünde, <code>sm</code> bir site başlığının şeridinde.
      </>
    ),
    kip: (
      <>
        <strong>İki kip.</strong> <code>controls</code> verilmezse grup bir seçim grubudur (<code>radiogroup</code>):
        seçim bir değeri değiştirir. Verilirse bir panelin sekmeleridir (<code>tablist</code>): her hücre{" "}
        <code>{"${idPrefix}-${value}"}</code> kimliğini alır ve panel <code>aria-labelledby</code> ile sekmesini
        adlandırır. Panelin kendisi çağıranın.
      </>
    ),
    kurallar: "Kurallar",
    k1: (
      <>
        <strong>Seçim eylem değildir.</strong> Bir hücreye basınca bir şey gönderilmiyor, yalnız görünüm değişiyor.
        Gönderen bir şey isteniyorsa o bir düğmedir.
      </>
    ),
    k2: (
      <>
        Klavye: grup Tab ile bir kez geçilir, oklar ve Home/End seçimi gezdirir. Panel katmanının{" "}
        <Xref to="segmented">Segmented</Xref>&apos;ıyla aynı sözleşme.
      </>
    ),
  },
  en: {
    sirala: "Sort",
    siralar: [
      { value: "trend", label: "Rising" },
      { value: "top", label: "Most supported" },
      { value: "new", label: "Newest" },
    ],
    dil: "Language",
    diller: [
      { value: "tr", label: "TR" },
      { value: "en", label: "EN" },
    ],
    sistem: "Operating system",
    sistemler: [
      { value: "mac", label: "macOS" },
      { value: "win", label: "Windows" },
      { value: "linux", label: "Linux" },
    ],
    paneller: {
      mac: "macOS 14 or later · DMG disk image",
      win: "Windows 10 or later · installer",
      linux: "Ubuntu 22.04 or later · AppImage",
    },
    giris: (
      <>
        One choice among peers: a sort, a language, a theme, or a section&apos;s tabs. The selected cell{" "}
        <strong>fills with the mark colour and sits</strong>; the app layer&apos;s <code>Segmented</code>{" "}
        frames it instead. The difference comes from the law, not from taste (see the brand overview).
      </>
    ),
    gorunus: (
      <>
        <code>look</code> has two forms: <code>pill</code> keeps the cells inside a raised strip (a sort, a
        language); <code>bar</code> joins them with ink rules and stretches them full width on a phone, like the
        tabs above the panel a section switches. <code>size</code> has two: <code>base</code> above a list,{" "}
        <code>sm</code> in a site header&apos;s strip.
      </>
    ),
    kip: (
      <>
        <strong>Two modes.</strong> Without <code>controls</code> the group is a choice (<code>radiogroup</code>):
        picking changes a value. With it, it is a panel&apos;s tabs (<code>tablist</code>): each cell gets the id{" "}
        <code>{"${idPrefix}-${value}"}</code> and the panel names its tab with <code>aria-labelledby</code>. The panel
        itself is the caller&apos;s.
      </>
    ),
    kurallar: "Rules",
    k1: (
      <>
        <strong>A selection is not an action.</strong> Pressing a cell sends nothing; only the view changes. If
        something should be sent, it is a button.
      </>
    ),
    k2: (
      <>
        Keyboard: Tab passes the group once, the arrows and Home/End move the selection. The same contract as the
        app layer&apos;s <Xref to="segmented">Segmented</Xref>.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/mark-tabs")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo labels={dict.demo} grid={false} code={`<MarkTabs
  label="Sırala"
  options={[
    { value: "trend", label: "Yükselen" },
    { value: "top", label: "En çok destek" },
  ]}
  value={sort}
  onChange={setSort}
/>

<MarkTabs look="bar" label="İşletim sistemi" options={sistemler}
  value={os} onChange={setOs} controls="os-panel" idPrefix="os" />
<div id="os-panel" role="tabpanel" aria-labelledby={"os-" + os}>…</div>`}>
        <BrandSahne labels={dict.brand}>
          <MarkTabsOrnek label={t.sirala} options={t.siralar} />
          <MarkTabsOrnek label={t.dil} options={t.diller} size="sm" />
          <MarkTabsPanelOrnek label={t.sistem} options={t.sistemler} panels={t.paneller} idPrefix="os" />
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.gorunus}</P>
      <P>{t.kip}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="MarkTabs" lang={lang} />
    </>
  );
}
