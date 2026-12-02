"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Icon } from "tamga-ui";
import {
  CountToggle,
  Highlight,
  LabelSticker,
  MarkChip,
  MarkTabs,
  Panel,
  Tile,
  brandPaletteCss,
  makeBrandPalette,
  type BrandColors,
} from "tamga-ui/site";
import { isHex } from "tamga-ui/palette";
import { Check, Copy, Heart, Plus, Sparkle, X } from "tamga-ui/icons";
import { MARKALAR } from "@/content/brand-markalar";

export type PaletLabels = {
  hazir: string;
  kum: string;
  mor: string;
  action: string;
  actionNot: string;
  mark: string;
  markNot: string;
  ground: string;
  groundNot: string;
  groundYok: string;
  ekler: string;
  ekNot: string;
  ekEkle: string;
  ekAd: string;
  ekSil: string;
  onizleme: string;
  acik: string;
  koyu: string;
  notlar: string;
  notYok: string;
  sebep: { unreadable: string; "too-dark": string };
  /** `{gecen}` ve `{toplam}` yer tutucularıyla: sunucudan istemciye işlev geçmiyor. */
  olcum: string;
  gecmeyen: string;
  css: string;
  kopyala: string;
  kopyalandi: string;
  ornek: {
    sirala: string;
    siralar: { value: string; label: string }[];
    cipler: string[];
    destek: { on: string; off: string; name: string };
    baslikOnce: string;
    baslikVurgu: string;
    etiket: string;
    soz: string;
    dugme: string;
  };
};

type Girdi = { action: string; mark: string; ground: string; zeminVar: boolean; ekler: { ad: string; hex: string }[] };

const girdiOf = (c: BrandColors): Girdi => ({
  action: c.action,
  mark: c.mark,
  ground: c.ground ?? "#f4f1ea",
  zeminVar: Boolean(c.ground),
  ekler: Object.entries(c.swatches ?? {}).map(([ad, hex]) => ({ ad, hex })),
});

/**
 * Brand paletinin üreticisi, canlı. Kişi yalnız markasının renklerini girer; yazı renkleri,
 * tonların aileleri ve koyu tema `makeBrandPalette`tan gelir ve aynı anda ölçülür.
 *
 * Yarım yazılmış bir hex üreticiye gitmiyor: kit geçersiz kodda fırlatıyor (`isHex`), sayfa son
 * geçerli paleti çizmeye devam ediyor. Hazır ayarların `overrides`ı burada kullanılmıyor: sayfa
 * üreticinin kendi sonucunu gösteriyor.
 */
export function BrandPalet({ labels: t }: { labels: PaletLabels }) {
  /* İki durum: yazılan (`g`) ve son GEÇERLİ girdi. Palet yalnız ikincisinden üretiliyor; yarım
     bir hex yazılırken önizleme son geçerli renklerde kalıyor. */
  const [g, setGHam] = useState<Girdi>(() => girdiOf(MARKALAR.kum));
  const [gecerli, setGecerli] = useState<Girdi>(g);
  const setG = (yeni: Girdi) => {
    setGHam(yeni);
    const tamam =
      isHex(yeni.action) &&
      isHex(yeni.mark) &&
      (!yeni.zeminVar || isHex(yeni.ground)) &&
      yeni.ekler.every((e) => e.ad && isHex(e.hex)) &&
      new Set(yeni.ekler.map((e) => e.ad)).size === yeni.ekler.length;
    if (tamam) setGecerli(yeni);
  };
  const [tema, setTema] = useState<"light" | "dark">("light");
  const [sekme, setSekme] = useState(t.ornek.siralar[0]!.value);
  const [cip, setCip] = useState(true);
  const [destek, setDestek] = useState(false);
  const [kopya, setKopya] = useState(false);

  const palet = useMemo(
    () =>
      makeBrandPalette({
        action: gecerli.action,
        mark: gecerli.mark,
        ground: gecerli.zeminVar ? gecerli.ground : undefined,
        swatches: Object.fromEntries(gecerli.ekler.map((e) => [e.ad, e.hex])),
      }),
    [gecerli],
  );
  const olcum = palet.measurements[tema];
  const gecmeyen = olcum.filter((m) => !m.passed);
  const css = brandPaletteCss(palet);

  const alan = (ad: "action" | "mark" | "ground", etiket: string, not: string) => (
    <label className="flex flex-col gap-1.5">
      <span className="text-control font-semibold text-ink">{etiket}</span>
      <span className="flex items-center gap-2">
        <input
          type="color"
          aria-label={etiket}
          value={isHex(g[ad]) ? g[ad] : "#000000"}
          onChange={(e) => setG({ ...g, [ad]: e.target.value })}
          className="h-10 w-12 cursor-pointer rounded-(--radius-ctl) border border-(--color-edge) bg-(--color-shell)"
          disabled={ad === "ground" && !g.zeminVar}
        />
        <input
          className="tamga-input w-32 font-mono"
          value={g[ad]}
          onChange={(e) => setG({ ...g, [ad]: e.target.value.trim() })}
          disabled={ad === "ground" && !g.zeminVar}
          spellCheck={false}
        />
      </span>
      <span className="text-small text-ink-faint">{not}</span>
    </label>
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Hazır ayarlar */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-control font-semibold text-ink">{t.hazir}</span>
        {(["kum", "mor"] as const).map((m) => (
          <button key={m} type="button" className="tamga-btn" onClick={() => setG(girdiOf(MARKALAR[m]))}>
            {t[m]}
          </button>
        ))}
      </div>

      {/* Girdiler */}
      <div className="grid gap-6 sm:grid-cols-3">
        {alan("action", t.action, t.actionNot)}
        {alan("mark", t.mark, t.markNot)}
        <div className="flex flex-col gap-1.5">
          {alan("ground", t.ground, t.groundNot)}
          <label className="text-small text-ink-soft flex items-center gap-2">
            <input type="checkbox" checked={!g.zeminVar} onChange={(e) => setG({ ...g, zeminVar: !e.target.checked })} />
            {t.groundYok}
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-control font-semibold text-ink">{t.ekler}</span>
        <span className="text-small text-ink-faint">{t.ekNot}</span>
        {g.ekler.map((e, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2">
            <input
              className="tamga-input w-32"
              aria-label={t.ekAd}
              value={e.ad}
              onChange={(ev) => setG({ ...g, ekler: g.ekler.map((x, j) => (j === i ? { ...x, ad: ev.target.value.replace(/[^a-z0-9-]/gi, "").toLowerCase() } : x)) })}
            />
            <input
              type="color"
              aria-label={e.ad}
              value={isHex(e.hex) ? e.hex : "#000000"}
              onChange={(ev) => setG({ ...g, ekler: g.ekler.map((x, j) => (j === i ? { ...x, hex: ev.target.value } : x)) })}
              className="h-10 w-12 cursor-pointer rounded-(--radius-ctl) border border-(--color-edge) bg-(--color-shell)"
            />
            <input
              className="tamga-input w-32 font-mono"
              value={e.hex}
              spellCheck={false}
              onChange={(ev) => setG({ ...g, ekler: g.ekler.map((x, j) => (j === i ? { ...x, hex: ev.target.value.trim() } : x)) })}
            />
            <button type="button" className="tamga-icon-btn" aria-label={`${t.ekSil}: ${e.ad}`} onClick={() => setG({ ...g, ekler: g.ekler.filter((_, j) => j !== i) })}>
              <Icon icon={X} size="sm" />
            </button>
          </div>
        ))}
        <button
          type="button"
          className="tamga-btn self-start"
          onClick={() => setG({ ...g, ekler: [...g.ekler, { ad: `renk${g.ekler.length + 1}`, hex: "#bfe3f6" }] })}
        >
          <Icon icon={Plus} size="sm" />
          {t.ekEkle}
        </button>
      </div>

      {/* Önizleme */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-control font-semibold text-ink">{t.onizleme}</span>
          <div className="docs-seg" role="radiogroup" aria-label={t.onizleme}>
            {(["light", "dark"] as const).map((x) => (
              <button key={x} type="button" role="radio" aria-checked={tema === x} className="docs-seg-btn" onClick={() => setTema(x)}>
                {x === "light" ? t.acik : t.koyu}
              </button>
            ))}
          </div>
        </div>
        <div
          className="flex flex-col gap-6 rounded-(--radius-card) border border-(--color-edge) p-6"
          style={{ ...(palet[tema] as CSSProperties), background: "var(--color-page)", color: "var(--color-ink)", colorScheme: tema }}
        >
          <h3 className="font-display text-display-sm font-black text-ink">
            {t.ornek.baslikOnce} <Highlight>{t.ornek.baslikVurgu}</Highlight>
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" className="tamga-btn tamga-btn-primary">{t.ornek.dugme}</button>
            <MarkTabs label={t.ornek.sirala} options={t.ornek.siralar} value={sekme} onChange={setSekme} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MarkChip label={t.ornek.cipler[0]!} count={12} pressed={cip} onToggle={() => setCip(!cip)} />
            <MarkChip label={t.ornek.cipler[1]!} count={5} pressed={!cip} onToggle={() => setCip(!cip)} />
            <CountToggle
              size="sm"
              pressed={destek}
              count={41 + (destek ? 1 : 0)}
              labels={t.ornek.destek}
              icon={(p) => <Icon icon={Heart} size="sm" weight={p ? "fill" : "regular"} />}
              onToggle={() => setDestek(!destek)}
            />
            <LabelSticker>{t.ornek.etiket}</LabelSticker>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Panel tail="none" className="text-body max-w-sm p-4">{t.ornek.soz}</Panel>
            {gecerli.ekler.map((e) => (
              <span key={e.ad} className="flex flex-col items-center gap-1.5">
                <Tile color={`var(--color-swatch-${e.ad})`} size={52} weight="md">
                  <span style={{ color: `var(--color-swatch-${e.ad}-ink)` }}>
                    <Icon icon={Sparkle} size="md" />
                  </span>
                </Tile>
                <code className="text-small text-ink-soft">{e.ad}</code>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Notlar ve ölçüm */}
      <div className="flex flex-col gap-2">
        <span className="text-control font-semibold text-ink">{t.notlar}</span>
        {palet.notes.length ? (
          <ul className="text-body text-ink-soft flex list-disc flex-col gap-1 pl-5">
            {palet.notes.map((n) => (
              <li key={`${n.theme}-${n.token}`}>
                <code>{n.token}</code> ({n.theme === "light" ? t.acik : t.koyu}): <code>{n.from}</code> → <code>{n.to}</code> · {t.sebep[n.reason]}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body text-ink-soft">{t.notYok}</p>
        )}
        <p className="text-body text-ink-soft flex items-center gap-2">
          <Icon icon={gecmeyen.length ? X : Check} size="sm" />
          {t.olcum.replace("{gecen}", String(olcum.length - gecmeyen.length)).replace("{toplam}", String(olcum.length))}
        </p>
        {gecmeyen.length ? (
          <ul className="text-body text-ink-soft list-disc pl-5">
            {gecmeyen.map((m) => (
              <li key={m.name}>
                {t.gecmeyen}: <code>{m.name}</code> {m.value} / {m.threshold}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* CSS */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-control font-semibold text-ink">{t.css}</span>
          <button
            type="button"
            className="tamga-btn"
            onClick={() => {
              void navigator.clipboard.writeText(css);
              setKopya(true);
              setTimeout(() => setKopya(false), 1600);
            }}
          >
            <Icon icon={kopya ? Check : Copy} size="sm" />
            {kopya ? t.kopyalandi : t.kopyala}
          </button>
        </div>
        <pre className="text-small max-h-80 overflow-auto rounded-(--radius-card) border border-(--color-edge) bg-(--color-sunk) p-4 font-mono">
          {css}
        </pre>
      </div>
    </div>
  );
}
