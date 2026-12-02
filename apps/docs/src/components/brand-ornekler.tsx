"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "tamga-ui";
import {
  BeforeAfter,
  ChoiceList,
  CountToggle,
  HoverMenu,
  MarkChip,
  MarkTabs,
  MarkThumb,
  PromptBar,
  SiteHeader,
  Tile,
  type SiteNavItem,
} from "tamga-ui/site";
import { ArrowRight, ArrowsLeftRight, Bug, Heart, Lightning, Scissors, Sparkle } from "tamga-ui/icons";

/*
 * Brand sayfalarının etkileşimli örnekleri. Sayfalar sunucu bileşeni ve metni onlar veriyor;
 * durum tutan küçük parçalar burada. Metin taşımıyorlar: kit gibi doküman örneği de çeviri
 * çekmez, hazır metni alır.
 */

export function MarkTabsOrnek({
  label,
  options,
  look = "pill",
  size = "base",
}: {
  label: string;
  options: { value: string; label: string }[];
  look?: "pill" | "bar";
  size?: "base" | "sm";
}) {
  const [v, setV] = useState(options[0]!.value);
  return <MarkTabs label={label} options={options} value={v} onChange={setV} look={look} size={size} />;
}

/** Sekme kipi: `controls` panelin kimliğini veriyor, panel `aria-labelledby` ile sekmesini adlandırıyor. */
export function MarkTabsPanelOrnek({
  label,
  options,
  panels,
  idPrefix,
}: {
  label: string;
  options: { value: string; label: string }[];
  panels: Record<string, ReactNode>;
  idPrefix: string;
}) {
  const [v, setV] = useState(options[0]!.value);
  return (
    <div className="flex w-full flex-col">
      <MarkTabs
        label={label}
        options={options}
        value={v}
        onChange={setV}
        look="bar"
        controls={`${idPrefix}-panel`}
        idPrefix={idPrefix}
        className="sm:self-start"
      />
      <div
        id={`${idPrefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-${v}`}
        className="text-body text-ink-soft mt-4 rounded-(--radius-card) border-2 border-(--color-edge-strong) bg-(--color-shell) p-5"
      >
        {panels[v]}
      </div>
    </div>
  );
}

export function MarkChipOrnek({ chips }: { chips: { key: string; label: string; count?: number; swatch?: string }[] }) {
  const [on, setOn] = useState<string[]>([chips[0]!.key]);
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((c) => (
        <MarkChip
          key={c.key}
          label={c.label}
          count={c.count}
          swatch={c.swatch}
          pressed={on.includes(c.key)}
          onToggle={() => setOn((x) => (x.includes(c.key) ? x.filter((k) => k !== c.key) : [...x, c.key]))}
        />
      ))}
    </div>
  );
}

export function CountToggleOrnek({
  labels,
  start,
  size = "base",
}: {
  labels: { on: string; off: string; name: string };
  start: number;
  size?: "base" | "sm";
}) {
  const [on, setOn] = useState(false);
  return (
    <CountToggle
      size={size}
      pressed={on}
      count={start + (on ? 1 : 0)}
      labels={labels}
      icon={(p) => <Icon icon={Heart} size="sm" weight={p ? "fill" : "regular"} />}
      onToggle={() => setOn((x) => !x)}
    />
  );
}

const GLIF = { scissors: Scissors, swap: ArrowsLeftRight, sparkle: Sparkle, bug: Bug, bolt: Lightning };

export function ChoiceListOrnek({
  label,
  items,
}: {
  label: string;
  items: { value: string; label: string; count: number; color: string; glyph: keyof typeof GLIF }[];
}) {
  const [v, setV] = useState<string | null>(null);
  return (
    <div className="w-full max-w-72">
      <ChoiceList
        label={label}
        value={v}
        onChange={setV}
        items={items.map((i) => ({
          value: i.value,
          label: i.label,
          count: i.count,
          media: (
            <Tile color={i.color} size={26} weight="sm">
              <Icon icon={GLIF[i.glyph]} size="xs" />
            </Tile>
          ),
        }))}
      />
    </div>
  );
}

export function PromptBarOrnek({
  label,
  placeholder,
  action,
  hint,
}: {
  label: string;
  placeholder: string;
  action: string;
  hint: string;
}) {
  const [q, setQ] = useState("");
  return (
    <form className="w-full max-w-xl" role="search" onSubmit={(e) => e.preventDefault()}>
      <PromptBar
        label={label}
        icon={<Icon icon={Sparkle} size="sm" />}
        input={{ value: q, onChange: (e) => setQ(e.target.value), placeholder }}
        action={
          <button type="submit" className="tamga-btn tamga-btn-primary" disabled={!q.trim()}>
            {action}
            <Icon icon={ArrowRight} size="sm" />
          </button>
        }
      >
        {q.trim() ? <p className="text-small text-ink-soft px-4 py-3">{hint}</p> : null}
      </PromptBar>
    </form>
  );
}

type MenuMetni = {
  label: string;
  pages: { key: string; label: string }[];
  solutions: { label: string; menuLabel: string; items: string[] };
  menu: { openMenu: string; closeMenu: string; menu: string };
  cta: string;
};

/** Sitenin kimliği: örnek bir kelime işareti, kitin logosu değil. */
const Kimlik = ({ solid }: { solid: boolean }) => (
  <span className="font-display text-subhead font-black tracking-tight" style={{ color: solid ? "var(--color-ink)" : "inherit" }}>
    örnek<span style={{ color: solid ? "var(--color-accent)" : "var(--color-mark)" }}>.</span>
  </span>
);

export function SiteHeaderOrnek({ metin, kip }: { metin: MenuMetni; kip: "surface" | "accent" }) {
  const nav: SiteNavItem[] = metin.pages.map((p) => ({ key: p.key, label: p.label, href: "#" }));
  if (kip === "accent") {
    nav.splice(1, 0, {
      key: "solutions",
      label: metin.solutions.label,
      href: "#",
      menuLabel: metin.solutions.menuLabel,
      menu: (
        <ul className="grid min-w-56 gap-0.5">
          {metin.solutions.items.map((i) => (
            <li key={i}>
              <a href="#" role="menuitem" className="text-control text-ink hover:bg-(--color-hover) block rounded-(--radius-ctl) px-3 py-2 no-underline">
                {i}
              </a>
            </li>
          ))}
        </ul>
      ),
    });
  }
  return (
    /* Kırpılmıyor: mega menü ve telefon paneli başlığın altına taşıyor, örnek onları göstermeli. */
    <div className="relative w-full">
      <SiteHeader
        label={metin.label}
        nav={nav}
        active={kip === "surface" ? metin.pages[0]!.key : null}
        tone={kip}
        indicator={kip === "accent" ? "highlight" : "underline"}
        navAlign={kip === "accent" ? "end" : "start"}
        brand={({ solid }) => <Kimlik solid={solid} />}
        aside={<button type="button" className="tamga-btn">{metin.cta}</button>}
        labels={kip === "accent" ? metin.menu : undefined}
        mobileMenu={
          kip === "accent"
            ? (close) => (
                <nav className="grid gap-1 p-5" aria-label={metin.label}>
                  {metin.pages.map((p) => (
                    <a key={p.key} href="#" onClick={close} className="font-display text-display-sm py-3 text-inherit no-underline">
                      {p.label}
                    </a>
                  ))}
                </nav>
              )
            : undefined
        }
      />
    </div>
  );
}

export function HoverMenuOrnek({
  dil,
  diller,
  urunler,
}: {
  dil: { label: string; aria: string };
  diller: string[];
  urunler: { label: string; aria: string; items: string[] };
}) {
  return (
    <div className="flex items-center gap-2">
      <HoverMenu label={urunler.label} href="#" ariaLabel={urunler.aria} align="start" triggerClassName="tamga-site-nav-link">
        <ul className="grid min-w-52 gap-0.5">
          {urunler.items.map((i) => (
            <li key={i}>
              <a href="#" role="menuitem" className="text-control text-ink hover:bg-(--color-hover) block rounded-(--radius-ctl) px-3 py-2 no-underline">
                {i}
              </a>
            </li>
          ))}
        </ul>
      </HoverMenu>
      <HoverMenu label={dil.label} ariaLabel={dil.aria} triggerClassName="tamga-site-nav-link">
        <ul className="grid min-w-40 gap-0.5">
          {diller.map((d) => (
            <li key={d}>
              <a href="#" role="menuitem" className="text-control text-ink hover:bg-(--color-hover) block rounded-(--radius-ctl) px-3 py-2 no-underline">
                {d}
              </a>
            </li>
          ))}
        </ul>
      </HoverMenu>
    </div>
  );
}

export function MarkThumbOrnek({ items }: { items: { key: string; src: string; label: string }[] }) {
  const [v, setV] = useState(items[0]!.key);
  return (
    <div className="grid w-full max-w-sm grid-cols-3 gap-3">
      {items.map((i) => (
        <MarkThumb key={i.key} pressed={v === i.key} onSelect={() => setV(i.key)} label={i.label}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={i.src} alt="" />
        </MarkThumb>
      ))}
    </div>
  );
}

export function BeforeAfterOrnek({ label, before, after }: { label: string; before: string; after: string }) {
  return (
    <BeforeAfter
      label={label}
      beforeTag={before}
      afterTag={after}
      className="w-full max-w-md rounded-(--radius-card) border-2 border-(--color-edge-strong)"
      style={{ aspectRatio: "4 / 3" }}
      /* eslint-disable-next-line @next/next/no-img-element */
      before={<img src="/avatar-2.png" alt="" style={{ filter: "grayscale(1)" }} />}
      /* eslint-disable-next-line @next/next/no-img-element */
      after={<img src="/avatar-2.png" alt={label} />}
    />
  );
}
