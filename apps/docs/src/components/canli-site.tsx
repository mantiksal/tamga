"use client";

import { Fragment, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { Icon } from "tamga-ui";
import {
  AppleLogo,
  ArrowsLeftRight,
  CalendarBlank,
  Clock,
  DeviceMobile,
  Globe,
  Receipt,
  Umbrella,
} from "tamga-ui/icons";
import {
  CTABanner,
  Highlight,
  LabelSticker,
  MarkChip,
  Panel,
  SectionIntro,
  SiteFooter,
  SiteHeader,
  Sticker,
  Tile,
} from "tamga-ui/site";

/**
 * Canlı önizlemenin WEB SİTESİ sekmesi: aynı markanın kamuya açık yüzü, site katmanıyla. Düzen
 * bir gerçek sitenin düzeni (marka zeminli açılış ve toplanan karolar, lila bölümler, sarı
 * çıkartmalar, maskot, mor kapanış); ürün ve cümleler uydurma: küçük işletmeler için vardiya
 * planlama. Renkler şeritten gelen eylem renginden üretiliyor; karoların pastelleri sabit.
 */
export type SiteMetin = {
  sayfalar: readonly string[];
  dene: string;
  eyebrow: string;
  heroOnce: string;
  heroVurgu: string;
  heroSonra: string;
  heroLead: string;
  indir: readonly string[];
  not: string;
  karolar: readonly string[];
  sahneOnce: string;
  sahneVurgu: string;
  sahneSonra: string;
  /** "{ad}" ürün adıyla dolar. */
  sahneLead: string;
  adim1: string;
  adim2: string;
  ekip: readonly string[];
  kural: string;
  ornek: string;
  haftaBaslik: string;
  gunler: readonly string[];
  vardiyalar: readonly string[];
  bandOnce: string;
  bandVurgu: string;
  bandSonra: string;
  bandMetin: string;
  bandEtiket: string;
  subeler: readonly (readonly [string, string])[];
  rozet: readonly [string, string];
  yapmazOnce: string;
  yapmazVurgu: string;
  yapmazSonra: string;
  yapmazLead: string;
  yapmaz: readonly (readonly [string, string])[];
  fiyatOnce: string;
  fiyatVurgu: string;
  fiyatSonra: string;
  fiyatLead: string;
  paketler: readonly (readonly [string, string, string, readonly string[]])[];
  enSevilen: string;
  satinAl: string;
  ctaOnce: string;
  ctaVurgu: string;
  ctaSonra: string;
  ctaMetin: string;
  ctaRozet: string;
  altSutunlar: readonly (readonly [string, readonly string[]])[];
  telif: string;
};

/* Karoların pastelleri markadan bağımsız: bir sitenin eylem rengi değişse de karo paleti aynı
   kalır (bir tasarım dilinin yazılı dört pasteli). Glifler `karolar` ile AYNI sırada. */
const PASTEL = { mint: "#7fdcb6", lila: "#d7c4fb", sari: "#edcb6f", gok: "#bfe3f6" } as const;
const KARO = [
  { renk: PASTEL.mint, glif: CalendarBlank, egim: -4 },
  { renk: PASTEL.lila, glif: Umbrella, egim: 3 },
  { renk: PASTEL.sari, glif: ArrowsLeftRight, egim: -2 },
  { renk: PASTEL.gok, glif: Clock, egim: 4 },
  { renk: PASTEL.mint, glif: Receipt, egim: -3 },
] as const;
const INDIR_GLIF = [Globe, AppleLogo, DeviceMobile] as const;
const YAPMAZ_EGIM = [-2, 1.5, -1.5, 2] as const;
/* Üç maskot, üç bölüm: kahve sunan Ada şube bandında, koltuktaki Ada "ne yapmaz"da, bilgisayardaki
   Ada kapanışta. Aynı çıkartmayı her bölüme koymak onu bir süs yapıyordu. */
const MASKOT = { band: "/maskot/mutfak.png", yapmaz: "/maskot/relax.png", cta: "/maskot/home.png" } as const;
/* Haftanın ızgarası: üç kişi, yedi gün, vardiya türü (0 sabah · 1 akşam · 2 kapanış · boş izin). */
const HAFTA: readonly (readonly (number | null)[])[] = [
  [null, 0, 0, 1, 0, 2, null],
  [1, 1, null, 0, 1, 0, 0],
  [0, null, 1, 2, null, 1, 1],
];
const VARDIYA_RENK = [PASTEL.mint, PASTEL.lila, PASTEL.sari] as const;

export function CanliSite({
  t,
  ad,
  amblem,
  logo,
  palet,
  sayfa,
  onSayfa,
  linkComponent,
}: {
  t: SiteMetin;
  ad: string;
  amblem: string | null;
  /** Başlığın kimliği; zemine göre (marka zemini açık mürekkep ister). */
  logo: (acikZemin: boolean) => ReactNode;
  palet: CSSProperties;
  sayfa: number;
  onSayfa: (i: number) => void;
  linkComponent: ComponentType<Record<string, unknown>>;
}) {
  const [secili, setSecili] = useState<readonly boolean[]>([true, true, false, true]);
  const doldur = (m: string) => m.replaceAll("{ad}", ad);
  const dugmeler = (kucuk?: boolean) =>
    t.indir.map((d, i) => (
      <span key={d} className={kucuk ? "tamga-btn tamga-btn-sm" : "tamga-btn"}>
        <Icon icon={INDIR_GLIF[i] ?? Globe} size="xs" weight="bold" />
        {d}
      </span>
    ));
  void onSayfa;

  return (
    <div className="canli-site" style={palet}>
      <SiteHeader
        tone="accent"
        label={t.sayfalar.join(" · ")}
        linkComponent={linkComponent}
        brand={(durum) => logo(durum.solid)}
        nav={t.sayfalar.map((s, i) => ({ key: String(i), label: s, href: `#${s}` }))}
        active={String(sayfa)}
        aside={<span className="tamga-btn tamga-btn-sm">{t.dene}</span>}
      />

      {/* ---- Açılış: marka zemini, solda söz, sağda toplanan karolar ---- */}
      <section className="canli-site-hero">
        <div className="canli-site-hero-metin">
          <span className="canli-site-eyebrow">{t.eyebrow}</span>
          <h1 className="canli-site-h1">
            {t.heroOnce}
            <Highlight tilt={-1.5}>{t.heroVurgu}</Highlight>
            {t.heroSonra}
          </h1>
          <p className="canli-site-lead">{t.heroLead}</p>
          <div className="canli-site-dugmeler">{dugmeler()}</div>
          <span className="canli-site-not">{t.not}</span>
        </div>
        <div className="canli-site-karolar" aria-hidden>
          {t.karolar.map((isim, i) => {
            const k = KARO[i] ?? KARO[0];
            const isaret = i === 2 ? null : i === t.karolar.length - 1 ? "=" : "+";
            return (
              <span key={isim} className="canli-site-karo">
                <Tile color={k.renk} tilt={k.egim} size="var(--karo)" weight="fluid">
                  <Icon icon={k.glif} weight="bold" />
                </Tile>
                <span>{isim}</span>
                {isaret ? <b className="canli-site-isaret">{isaret}</b> : null}
              </span>
            );
          })}
          <span className="canli-site-karo">
            <Tile color="var(--color-edge-strong)" tilt={2} size="var(--karo)" weight="fluid" className="canli-site-karo-marka">
              {amblem ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={amblem} alt="" />
              ) : (
                <span className="canli-site-karo-harf">{ad.slice(0, 1).toLocaleUpperCase("tr")}</span>
              )}
            </Tile>
            <span>{ad}</span>
          </span>
        </div>
      </section>

      {/* ---- Sahne: lila zemin, iki adımlı kart ---- */}
      <section className="canli-site-bolum canli-site-lila">
        <SectionIntro
          title={
            <>
              {t.sahneOnce}
              <Highlight>{t.sahneVurgu}</Highlight>
              {t.sahneSonra}
            </>
          }
          lead={doldur(t.sahneLead)}
        />
        <div className="canli-site-sahne">
          <div className="canli-site-sahne-sol">
            <span className="canli-site-adim">
              <span className="canli-site-no">1</span>
              {t.adim1}
            </span>
            <div className="canli-site-ekip">
              {t.ekip.slice(0, 4).map((kisi, i) => (
                <MarkChip
                  key={kisi}
                  label={kisi}
                  pressed={secili[i] ?? false}
                  onToggle={() => setSecili((s) => s.map((v, j) => (j === i ? !v : v)))}
                />
              ))}
            </div>
            <span className="canli-site-adim">
              <span className="canli-site-no">2</span>
              {t.adim2}
            </span>
            <Panel className="canli-site-kural">{t.kural}</Panel>
            <span className="tamga-btn tamga-btn-primary tamga-btn-sm">{t.ornek} →</span>
          </div>
          <div className="canli-site-sahne-sag">
            <strong className="canli-site-sahne-baslik">{t.haftaBaslik}</strong>
            {/* Haftanın kendisi: üç kişi, yedi gün, renkli vardiya blokları. Kart "hafta hazır"
                diyor; ızgara onu gösteriyor. Seçili kişiler soldaki çiplerden geliyor. */}
            <div className="canli-site-haftagrid" role="img" aria-label={t.haftaBaslik}>
              <span />
              {t.gunler.map((g) => (
                <span key={g} className="canli-site-gun">
                  {g}
                </span>
              ))}
              {t.ekip
                .map((kisi, i) => [kisi, i] as const)
                .filter(([, i]) => secili[i])
                .slice(0, 3)
                .map(([kisi, i], satir) => (
                  <Fragment key={kisi}>
                    <span className="canli-site-kisi">{kisi.split(" ")[0]}</span>
                    {(HAFTA[satir] ?? HAFTA[0]!).map((v, g) => (
                      <span
                        key={`${i}-${g}`}
                        className="canli-site-hucre"
                        data-bos={v === null || undefined}
                        style={v === null ? undefined : { background: VARDIYA_RENK[v] }}
                      >
                        {v === null ? "" : t.vardiyalar[v]}
                      </span>
                    ))}
                  </Fragment>
                ))}
            </div>
            <div className="canli-site-lejant">
              {t.vardiyalar.map((v, i) => (
                <span key={v}>
                  <i style={{ background: VARDIYA_RENK[i] }} />
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Bant: maskot, işaretleyicili söz, şube hapları, sarı rozet ---- */}
      <section className="canli-site-bolum">
        <div className="canli-site-band">
          <Sticker tilt={-4} edge="sm" className="canli-site-band-maskot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MASKOT.band} alt="" />
          </Sticker>
          <div className="canli-site-band-metin">
            <p className="canli-site-band-baslik">
              {t.bandOnce}
              <Highlight tilt={-1}>{t.bandVurgu}</Highlight>
              {t.bandSonra}
            </p>
            <p className="canli-site-band-govde">{t.bandMetin}</p>
            <div className="canli-site-band-alt">
              <span className="canli-site-eyebrow">{t.bandEtiket}</span>
              <div className="canli-site-haplar">
                {t.subeler.map(([isim, boy]) => (
                  <span key={isim} className="canli-site-hap">
                    <b>{isim}</b>
                    {boy}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <span className="canli-site-rozet" aria-hidden>
            <span>{t.rozet[0]}</span>
            <span>{t.rozet[1]}</span>
          </span>
        </div>
      </section>

      {/* ---- Ne yapmaz: lila zemin, maskot ve dört sarı çıkartma ---- */}
      <section className="canli-site-bolum canli-site-lila">
        <SectionIntro
          title={
            <>
              {t.yapmazOnce}
              <Highlight>{t.yapmazVurgu}</Highlight>
              {t.yapmazSonra}
            </>
          }
          lead={doldur(t.yapmazLead)}
        />
        <div className="canli-site-yapmaz">
          <Sticker tilt={-3} edge="sm" className="canli-site-yapmaz-maskot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MASKOT.yapmaz} alt="" />
          </Sticker>
          <ul className="canli-site-yapmaz-liste">
            {t.yapmaz.map(([baslik, metin], i) => (
              <li key={baslik}>
                <LabelSticker tone="warn" tilt={YAPMAZ_EGIM[i] ?? 0} className="canli-site-yapmaz-etiket">
                  {baslik}
                </LabelSticker>
                <p>{metin}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Fiyat: üç kart, ortadaki en sevilen ---- */}
      <section className="canli-site-bolum">
        <SectionIntro
          title={
            <>
              {t.fiyatOnce}
              <Highlight>{t.fiyatVurgu}</Highlight>
              {t.fiyatSonra}
            </>
          }
          lead={t.fiyatLead}
        />
        <div className="canli-site-paketler">
          {t.paketler.map(([isim, fiyat, donem, ozellikler], i) => (
            <Panel key={isim} className="canli-site-paket" edge={i === 1 ? "mark" : "ink"}>
              {i === 1 ? (
                <LabelSticker tone="warn" tilt={-3} className="canli-site-paket-etiket">
                  {t.enSevilen}
                </LabelSticker>
              ) : null}
              <strong className="canli-site-paket-ad">{isim}</strong>
              <span className="canli-site-paket-fiyat">
                {fiyat}
                <small>{donem}</small>
              </span>
              <ul>
                {ozellikler.map((o) => (
                  <li key={o}>
                    <span aria-hidden className="canli-site-onay">✓</span>
                    {o}
                  </li>
                ))}
              </ul>
              <span className={i === 1 ? "tamga-btn tamga-btn-primary" : "tamga-btn"}>{t.satinAl}</span>
            </Panel>
          ))}
        </div>
      </section>

      {/* ---- Kapanış: mor bant, maskot, indirme düğmeleri ---- */}
      <CTABanner
        title={
          <>
            {t.ctaOnce}
            <Highlight tilt={-1.5}>{t.ctaVurgu}</Highlight>
            {t.ctaSonra}
          </>
        }
        text={t.ctaMetin}
        actions={dugmeler(true)}
        art={
          <Sticker tilt={2.5} className="canli-site-cta-maskot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MASKOT.cta} alt="" />
          </Sticker>
        }
        badge={<LabelSticker tone="mark">{t.ctaRozet}</LabelSticker>}
      />
      <SiteFooter
        linkComponent={linkComponent}
        columns={t.altSutunlar.map(([baslik, baglar], i) => ({
          key: String(i),
          title: baslik,
          links: baglar.map((b) => ({ key: b, label: b, href: `#${b}` })),
        }))}
        bottom={doldur(t.telif)}
      />
    </div>
  );
}
