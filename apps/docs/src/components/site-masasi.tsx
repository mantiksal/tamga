"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "tamga-ui";
import {
  AppleLogo,
  ArrowRight,
  Article,
  CalendarBlank,
  Clock,
  Compass,
  CursorClick,
  DeviceMobile,
  Globe,
  Heart,
  Layout,
  Lightning,
  Receipt,
  Sparkle,
  SquaresFour,
  Umbrella,
} from "tamga-ui/icons";
import {
  BeforeAfter,
  ChoiceList,
  CountToggle,
  CTABanner,
  Eyebrow,
  HeadingStop,
  Hero,
  Highlight,
  HoverMenu,
  LabelSticker,
  makeBrandPalette,
  MarkChip,
  MarkTabs,
  MarkThumb,
  Panel,
  PromptBar,
  SectionIntro,
  SiteFooter,
  SiteHeader,
  StageMeter,
  Sticker,
  Tile,
} from "tamga-ui/site";
import { isaretRengi } from "@/components/isaret-rengi";
import { useMarkaRengi } from "@/components/marka-rengi";

/**
 * Site masası: site katmanının yirmi iki parçasının HEPSİ, ziyaretçinin seçtiği renkte, çalışır
 * hâlde. Ürün masasıyla aynı mekanik (kategoriye gelince aile öne çıkıyor, karo ölçüleri veriden)
 * ve aynı sınıflar. Her karo bileşenin adını büyük yazıyor, altında dokümandaki tek satırlık
 * açıklaması: ad çevrilmez (Hero Hero'dur), açıklama dilde. Her karo bileşeni bir gerçek sitede
 * durduğu gibi gösteriyor: açılış tam genişlikte ve karolarıyla, kapanış maskotu ve düğmeleriyle.
 */
export type SiteMasaMetin = {
  ozet: string;
  ozetVurgu: string;
  kategoriler: readonly [string, string, string, string, string];
  alt: string;
  altVurgu: string;
  hepsiniGor: string;
  karo: {
    heroOnce: string;
    heroVurgu: string;
    heroSonra: string;
    heroLead: string;
    indir: readonly [string, string, string];
    not: string;
    bolumBaslik: string;
    bolumLead: string;
    eyebrow: string;
    sayfalar: readonly [string, string, string];
    dene: string;
    menu: string;
    menuler: readonly [string, string, string];
    ctaOnce: string;
    ctaVurgu: string;
    ctaSonra: string;
    ctaMetin: string;
    sirala: string;
    secenekler: readonly [string, string, string];
    cip: string;
    karolar: readonly [string, string, string, string, string];
    promptEtiket: string;
    promptYer: string;
    promptEylem: string;
    vurguOnce: string;
    vurgu: string;
    durak: string;
    etiketler: readonly [string, string];
    asama: string;
    asamaSatirlari: readonly (readonly [string, number])[];
    secimAd: string;
    secimler: readonly [string, string, string];
    destek: { on: string; off: string; name: string };
    panelBaslik: string;
    panelSoz: string;
    panelDugme: string;
    kaydirici: string;
    once: string;
    sonra: string;
    kucukResim: string;
    altSutunlar: readonly (readonly [string, readonly string[]])[];
    telif: string;
  };
};

/** Karoların yerleşimi: [anahtar, kategori indeksi, genişlik, yükseklik]. Altı sütun, sık yerleşim. */
const KAROLAR = [
  ["hero", 1, 6, 1],
  ["site-header", 2, 4, 1],
  ["hover-menu", 2, 2, 1],
  ["section-intro", 1, 3, 1],
  ["mark-tabs", 2, 2, 1],
  ["eyebrow", 1, 1, 1],
  ["sticker", 4, 2, 2],
  ["prompt-bar", 3, 4, 1],
  ["tile", 4, 2, 1],
  ["highlight", 4, 2, 1],
  ["choice-list", 3, 2, 2],
  ["label-sticker", 4, 2, 1],
  ["heading-stop", 4, 2, 1],
  ["mark-chip", 3, 2, 1],
  ["count-toggle", 3, 2, 1],
  ["mark-thumb", 3, 2, 1],
  ["stage-meter", 4, 2, 1],
  ["panel", 4, 2, 1],
  ["before-after", 4, 2, 1],
  ["cta-banner", 1, 6, 1],
  ["site-footer", 1, 6, 1],
] as const;
type Anahtar = (typeof KAROLAR)[number][0];

/* Kategori glifleri: layout bir sayfa düzeni, navigation bir pusula, forms bir tıklama, content bir yazı. */
const KATEGORI_GLIF = [SquaresFour, Layout, Compass, CursorClick, Article];

/* Bileşen adları: kodda yazılacak ad, çevrilmez. */
const AD: Record<Anahtar, string> = {
  hero: "Hero",
  "site-header": "SiteHeader",
  "hover-menu": "HoverMenu",
  "mark-tabs": "MarkTabs",
  "section-intro": "SectionIntro",
  eyebrow: "Eyebrow",
  "cta-banner": "CTABanner",
  sticker: "Sticker",
  tile: "Tile",
  "prompt-bar": "PromptBar",
  highlight: "Highlight",
  "label-sticker": "LabelSticker",
  "heading-stop": "HeadingStop",
  "choice-list": "ChoiceList",
  "mark-chip": "MarkChip",
  "count-toggle": "CountToggle",
  "mark-thumb": "MarkThumb",
  panel: "Panel",
  "stage-meter": "StageMeter",
  "before-after": "BeforeAfter",
  "site-footer": "SiteFooter",
};

const PASTEL = { mint: "#7fdcb6", lila: "#d7c4fb", sari: "#edcb6f", gok: "#bfe3f6" } as const;
const MASKOT = ["/maskot/mutfak.png", "/maskot/kalp.png", "/maskot/headset.png"] as const;
const KARO_GLIF = [CalendarBlank, Umbrella, Receipt, Clock, Lightning] as const;
const KARO_RENK = [PASTEL.mint, PASTEL.lila, PASTEL.sari, PASTEL.gok, PASTEL.mint] as const;
const SECIM_GLIF = [CalendarBlank, Clock, Receipt] as const;
const INDIR_GLIF = [Globe, AppleLogo, DeviceMobile] as const;
/* Masadaki bağlantılar bir yere GİTMİYOR: başlık, menü ve altlık bağlantıları örnek; tıklanınca sayfa
   zıplamasın, adres değişmesin. Düğme fiziği duruyor. */
const Sabit = ({ href, children, ...rest }: Record<string, unknown>) => (
  <a {...(rest as Record<string, unknown>)} href={String(href)} onClick={(e) => e.preventDefault()}>
    {children as ReactNode}
  </a>
);
const ONCE = "/ornek/gozluk-once.webp";
const SONRA = "/ornek/gozluk-amazon.jpg";

export function SiteMasasi({
  labels: t,
  aciklamalar,
  bilesen,
  docsHref,
}: {
  labels: SiteMasaMetin;
  /** Dokümandaki tek satırlık açıklama, sayfa slug'ına göre (`site/hero` → "Sayfanın açılışı"). */
  aciklamalar: Readonly<Record<string, string>>;
  bilesen: number;
  docsHref: string;
}) {
  const [renk] = useMarkaRengi();
  const [odak, setOdak] = useState<number | null>(null);
  /* Masa hep açık temada: bir markanın koyu hâli sitenin koyu temasından türetilseydi markayı yanlış anlatırdı. */
  const palet = useMemo(() => makeBrandPalette({ action: renk, mark: isaretRengi(renk) }).light, [renk]);

  const [sekme, setSekme] = useState(t.karo.secenekler[1]);
  const [cip, setCip] = useState(true);
  const [istem, setIstem] = useState("");
  const [secim, setSecim] = useState<string | null>(t.karo.secimler[0]);
  const [destek, setDestek] = useState(false);
  const [resim, setResim] = useState(1);
  const etkin = odak;

  const indirDugmeleri = (kucuk?: boolean) =>
    t.karo.indir.map((d, i) => (
      <span key={d} className={kucuk ? "tamga-btn tamga-btn-sm" : "tamga-btn"}>
        <Icon icon={INDIR_GLIF[i] ?? Globe} size="xs" weight="bold" />
        {d}
      </span>
    ));

  const karoIcerik: Record<Anahtar, React.ReactNode> = {
    hero: (
      <div className="masa-site-hero">
        <Hero
          layout="split"
          measure={24}
          eyebrow={t.karo.eyebrow}
          title={
            <>
              {t.karo.heroOnce}
              <Highlight tilt={-1.5}>{t.karo.heroVurgu}</Highlight>
              {t.karo.heroSonra}
            </>
          }
          lead={t.karo.heroLead}
          art={
            <div className="masa-site-hero-karolar" aria-hidden>
              {t.karo.karolar.map((ad, i) => (
                <span key={ad} className="masa-site-karo">
                  <Tile color={KARO_RENK[i] ?? PASTEL.mint} size={56} tilt={i % 2 ? 3 : -3}>
                    <Icon icon={KARO_GLIF[i] ?? CalendarBlank} size="md" weight="bold" />
                  </Tile>
                  {ad}
                  {i < t.karo.karolar.length - 1 ? <b className="masa-site-isaret">{i === 2 ? "" : i === 3 ? "=" : "+"}</b> : null}
                </span>
              ))}
              <span className="masa-site-karo">
                <Tile color="var(--color-edge-strong)" size={56} tilt={2} className="masa-site-karo-marka">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/tamga-mark-dark.svg" alt="" />
                </Tile>
                Tamga
              </span>
            </div>
          }
        >
          <div className="masa-site-hero-alt">
            <div className="masa-site-dugmeler">{indirDugmeleri()}</div>
            <span className="masa-site-not">{t.karo.not}</span>
          </div>
        </Hero>
      </div>
    ),
    "site-header": (
      <div className="masa-site-baslik">
        <SiteHeader
          label={t.karo.sayfalar.join(" · ")}
          linkComponent={Sabit}
          brand={
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/tamga-light.svg" alt="Tamga" className="masa-site-logo" />
          }
          nav={t.karo.sayfalar.map((s, i) => ({ key: String(i), label: s, href: "#" }))}
          active="0"
          aside={
            <span className="tamga-btn tamga-btn-primary tamga-btn-sm">
              <Icon icon={Lightning} size="xs" weight="bold" />
              {t.karo.dene}
            </span>
          }
        />
      </div>
    ),
    "hover-menu": (
      <HoverMenu label={t.karo.menu} ariaLabel={t.karo.menu} align="start" linkComponent={Sabit} triggerClassName="tamga-site-nav-link">
        <ul className="masa-site-menu">
          {t.karo.menuler.map((m, i) => (
            <li key={m}>
              <a href="#" role="menuitem" onClick={(e) => e.preventDefault()}>
                <Tile color={KARO_RENK[i] ?? PASTEL.mint} size={26} weight="sm">
                  <Icon icon={SECIM_GLIF[i] ?? CalendarBlank} size="xs" />
                </Tile>
                {m}
              </a>
            </li>
          ))}
        </ul>
      </HoverMenu>
    ),
    "mark-tabs": <MarkTabs label={t.karo.sirala} options={t.karo.secenekler.map((s) => ({ value: s, label: s }))} value={sekme} onChange={setSekme} size="sm" />,
    "section-intro": (
      /* Bir bölümün başı gerçek bir bölümde: lila zemin, üstte ve altta çizgi; karonun başlığıyla karışmasın. */
      <div className="masa-site-bolum">
        <SectionIntro
          as="h3"
          title={
            <>
              {t.karo.bolumBaslik} <Highlight>{t.karo.vurgu}</Highlight>
            </>
          }
          lead={t.karo.bolumLead}
        />
      </div>
    ),
    eyebrow: <Eyebrow tone="accent">{t.karo.eyebrow}</Eyebrow>,
    "cta-banner": (
      <div className="masa-site-kapanis">
        <CTABanner
          title={
            <>
              {t.karo.ctaOnce}
              <Highlight tilt={-1.5}>{t.karo.ctaVurgu}</Highlight>
              {t.karo.ctaSonra}
            </>
          }
          text={t.karo.ctaMetin}
          actions={indirDugmeleri(true)}
          art={
            <Sticker tilt={2.5} edge="sm" className="masa-site-kapanis-maskot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/maskot/home.png" alt="" />
            </Sticker>
          }
        />
      </div>
    ),
    sticker: (
      <Sticker tilt={-3} className="masa-site-cikartma">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MASKOT[0]} alt="" />
      </Sticker>
    ),
    tile: (
      <div className="masa-site-karolar">
        {t.karo.karolar.slice(0, 3).map((ad, i) => (
          <span key={ad} className="masa-site-karo">
            <Tile color={KARO_RENK[i] ?? PASTEL.mint} size={44} tilt={i === 1 ? 3 : -3}>
              <Icon icon={KARO_GLIF[i] ?? CalendarBlank} size="sm" weight="bold" />
            </Tile>
            {ad}
          </span>
        ))}
      </div>
    ),
    "prompt-bar": (
      <PromptBar
        label={t.karo.promptEtiket}
        icon={<Icon icon={Sparkle} size="sm" />}
        input={{ value: istem, onChange: (e) => setIstem(e.target.value), placeholder: t.karo.promptYer }}
        action={
          <button type="button" className="tamga-btn tamga-btn-primary tamga-btn-sm" disabled={!istem.trim()}>
            {t.karo.promptEylem}
            <Icon icon={ArrowRight} size="xs" weight="bold" />
          </button>
        }
      />
    ),
    highlight: (
      <strong className="masa-site-h">
        {t.karo.vurguOnce}
        <Highlight>{t.karo.vurgu}</Highlight>
      </strong>
    ),
    "label-sticker": (
      <div className="masa-site-etiketler">
        <LabelSticker tone="warn" tilt={-3}>
          {t.karo.etiketler[0]}
        </LabelSticker>
        <LabelSticker tone="mark" tilt={2}>
          {t.karo.etiketler[1]}
        </LabelSticker>
      </div>
    ),
    "heading-stop": (
      <strong className="masa-site-h">
        {t.karo.durak}
        <HeadingStop />
      </strong>
    ),
    "choice-list": (
      <ChoiceList
        label={t.karo.secimAd}
        value={secim}
        onChange={setSecim}
        items={t.karo.secimler.map((s, i) => ({
          value: s,
          label: s,
          count: [8, 3, 5][i],
          media: (
            <Tile color={[PASTEL.mint, PASTEL.gok, PASTEL.sari][i] ?? PASTEL.mint} size={26} weight="sm">
              <Icon icon={SECIM_GLIF[i] ?? CalendarBlank} size="xs" />
            </Tile>
          ),
        }))}
      />
    ),
    "mark-chip": (
      <div className="masa-site-etiketler">
        <MarkChip label={t.karo.cip} count={cip ? 12 : 11} pressed={cip} onToggle={() => setCip((v) => !v)} swatch={PASTEL.sari} />
        <MarkChip label={t.karo.secimler[1]} count={3} pressed={!cip} onToggle={() => setCip((v) => !v)} swatch={PASTEL.gok} />
      </div>
    ),
    "count-toggle": (
      <CountToggle
        pressed={destek}
        count={211 + (destek ? 1 : 0)}
        labels={t.karo.destek}
        icon={(basili) => <Icon icon={Heart} size="sm" weight={basili ? "fill" : "regular"} />}
        onToggle={() => setDestek((v) => !v)}
      />
    ),
    "mark-thumb": (
      <div className="masa-site-resimler">
        {MASKOT.map((src, i) => (
          <MarkThumb key={src} pressed={resim === i} onSelect={() => setResim(i)} label={`${t.karo.kucukResim} ${i + 1}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" />
          </MarkThumb>
        ))}
      </div>
    ),
    /* Panel bir KALIN YÜZEY: kart gibi, ama sitenin dilinde (koyu kenar, sert gölge). Konuşma
       kuyruğu isteğe bağlı bir hâli, burada yok. */
    panel: (
      <Panel className="masa-site-panel">
        <strong>{t.karo.panelBaslik}</strong>
        <p>{t.karo.panelSoz}</p>
        <span className="tamga-btn tamga-btn-sm">{t.karo.panelDugme}</span>
      </Panel>
    ),
    "stage-meter": (
      <div className="masa-site-asamalar">
        {t.karo.asamaSatirlari.map(([ad, n]) => (
          <StageMeter key={ad} steps={4} reached={n} label={ad} fill="var(--color-mark)" ink="var(--color-ink)" />
        ))}
      </div>
    ),
    "before-after": (
      <BeforeAfter
        label={t.karo.kaydirici}
        beforeTag={t.karo.once}
        afterTag={t.karo.sonra}
        className="masa-site-kaydirici"
        style={{ aspectRatio: "4 / 3" }}
        /* eslint-disable-next-line @next/next/no-img-element */
        before={<img src={ONCE} alt="" />}
        /* eslint-disable-next-line @next/next/no-img-element */
        after={<img src={SONRA} alt="" />}
      />
    ),
    "site-footer": (
      <div className="masa-site-altlik">
        <SiteFooter
          linkComponent={Sabit}
          columns={t.karo.altSutunlar.map(([baslik, baglar], i) => ({
            key: String(i),
            title: baslik,
            links: baglar.map((b) => ({ key: b, label: b, href: "#" })),
          }))}
          bottom={
            <span className="masa-site-altlik-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tamga-dark.svg" alt="Tamga" className="masa-site-logo" />
              <span>{t.karo.telif}</span>
            </span>
          }
        />
      </div>
    ),
  };

  const sayilar = KATEGORI_GLIF.map((_, i) => (i === 0 ? KAROLAR.length : KAROLAR.filter(([, k]) => k === i).length));

  return (
    <>
      <div className="masa-bas">
        <p className="masa-ozet">
          <span className="masa-ozet-sayi">{bilesen}</span>
          <strong>{t.ozet}</strong>
          <span>
            {t.ozetVurgu.split("{k}").map((parca, i, hepsi) => (
              <span key={i}>
                {parca}
                {i < hepsi.length - 1 ? <b>{KAROLAR.length}</b> : null}
              </span>
            ))}
          </span>
        </p>
      </div>

      <div className="masa-kategoriler" role="toolbar" aria-label={t.kategoriler[0]} onMouseLeave={() => setOdak(null)}>
        {t.kategoriler.map((ad, i) => (
          <button
            key={ad}
            type="button"
            aria-pressed={odak === null ? i === 0 : odak === i}
            className="masa-kategori"
            onMouseEnter={() => setOdak(i === 0 ? null : i)}
            onFocus={() => setOdak(i === 0 ? null : i)}
            onBlur={() => setOdak(null)}
          >
            <Icon icon={KATEGORI_GLIF[i]!} size="sm" weight="duotone" />
            {ad}
            <span className="masa-kategori-sayi">{sayilar[i]}</span>
          </button>
        ))}
      </div>

      <div className="masa-kap">
        <div className="masa masa-site brand-sahne" style={{ ...(palet as CSSProperties), boxShadow: `8px 8px 0 ${renk}` }}>
          {KAROLAR.map(([anahtar, kategori, w, h]) => (
            <div
              key={anahtar}
              className="masa-karo"
              data-karo={anahtar}
              data-w={w}
              data-h={h}
              data-sonuk={etkin !== null && etkin !== kategori ? "true" : undefined}
              data-one={etkin === kategori ? "true" : undefined}
              style={etkin === kategori ? { boxShadow: `5px 5px 0 ${renk}` } : undefined}
            >
              {/* AD BÜYÜK, AİLE KÜÇÜK: ziyaretçi önce neye baktığını okuyor. Altında dokümanın kendi
                  tek satırı; karo bir yer tutucu değil, sayfasının özeti. */}
              <span className="masa-karo-bas masa-site-karo-bas">
                <strong>{AD[anahtar]}</strong>
                <span className="masa-karo-cizgi" />
                <span>{t.kategoriler[kategori]}</span>
              </span>
              <span className="masa-site-aciklama">{aciklamalar[`site/${anahtar}`] ?? ""}</span>
              <div className="masa-karo-govde">{karoIcerik[anahtar]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="masa-alt">
        <span>
          <strong>{t.alt.replace("{n}", String(bilesen)).replace("{k}", String(KAROLAR.length))}</strong> {t.altVurgu}
        </span>
        <a href={docsHref} className="masa-hepsi">
          {t.hepsiniGor}
          <Icon icon={ArrowRight} size="xs" weight="bold" />
        </a>
      </div>
    </>
  );
}
