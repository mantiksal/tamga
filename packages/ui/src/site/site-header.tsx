"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { useEscLayer } from "../components/a11y.js";
import { dataProps } from "../lib/data-props.js";
import { HoverMenu } from "./hover-menu.js";

/**
 * Bir sayfa. `key`, `label`, `href`, `external`, `menu`, `menuLabel`, `menuClassName` dışındaki her
 * şey bağlantının kendisine iner.
 */
export type SiteNavItem = {
  key: string;
  label: ReactNode;
  href: string;
  /** Leaves the site: opens in a new tab. TR: Siteden çıkar: yeni sekmede açılır. */
  external?: boolean;
  /** A panel under the link (a mega menu); it opens on hover and focus. TR: Bağlantının altında bir panel (mega menü); üstüne gelince ve odakla açılır. */
  menu?: ReactNode;
  /** The panel's accessible name. TR: Panelin erişilebilir adı. */
  menuLabel?: string;
  /** The panel's own class: its width and padding. TR: Panelin kendi sınıfı: genişliği ve boşluğu. */
  menuClassName?: string;
} & Record<string, unknown>;

/** Başlığın o anki hâli: `solid` yüzey zemininde mi (kaydırıldı ya da açık zeminli sayfa). */
export type SiteHeaderState = { solid: boolean };

type Slot = ReactNode | ((state: SiteHeaderState) => ReactNode);
const coz = (s: Slot, state: SiteHeaderState) => (typeof s === "function" ? s(state) : s);

/**
 * SiteHeader · bir kamusal sitenin başlığı: kimlik, sayfalar, şerit (dil, tema, hesap, indirme).
 * Ürünün kabuğu `AppShell`; bu onun sitedeki karşılığı (ADR-0005). Marka zemininde açılıp
 * kaydırınca yüzeye dönebilir, sayfaların altında mega menü açabilir, telefonda tam ekran menüye
 * dönüşebilir. Menünün içeriği sitenin; çerçevesi ve davranışı burada.
 */
export function SiteHeader({
  brand,
  nav,
  active,
  aside,
  label,
  linkComponent: A = "a" as unknown as ComponentType<Record<string, unknown>>,
  tone = "surface",
  solid: zorla = false,
  solidOnScroll = false,
  indicator = "underline",
  navAlign = "start",
  navEnd,
  mobileMenu,
  labels,
  className,
  ...rest
}: {
  /** The site's mark, usually a logo linking home; may depend on the state (a logo for each ground). TR: Sitenin kimliği, genellikle ana sayfaya giden logo; hâle bağlı olabilir (her zemin için bir logo). */
  brand: Slot;
  nav: readonly SiteNavItem[];
  /** The key of the page the reader is on; `null` when none of them. TR: Okurun bulunduğu sayfanın anahtarı; hiçbiri değilse `null`. */
  active: string | null;
  /** The strip on the right: language, theme, account, a download. May depend on the state. TR: Sağdaki şerit: dil, tema, hesap, indirme. Hâle bağlı olabilir. */
  aside?: Slot;
  /** The navigation's accessible name. TR: Gezinmenin erişilebilir adı. */
  label: string;
  /** The router's link; plain `<a>` when absent. TR: Yönlendiricinin bağlantısı; verilmezse düz `<a>`. */
  linkComponent?: ComponentType<Record<string, unknown>>;
  /**
   * `surface` the page's own ground · `accent` the brand's ground with light ink, for a page that
   * opens on a brand-coloured section. TR: `surface` sayfanın kendi zemini · `accent` açık mürekkepli
   * marka zemini; marka renginde bir bölümle açılan sayfa için.
   */
  tone?: "surface" | "accent";
  /** Draw on the surface whatever the tone: a page with no brand-coloured opening. TR: Ton ne olursa olsun yüzeyde çiz: marka renginde açılışı olmayan sayfa. */
  solid?: boolean;
  /**
   * With `accent`: turn to the surface once the page scrolls (48px), back near the top (8px); the
   * gap keeps it from flickering at the threshold. TR: `accent` ile: sayfa kayınca (48px) yüzeye
   * dön, tepeye yakın (8px) geri gel; aradaki pay eşikte titremesini önler.
   */
  solidOnScroll?: boolean;
  /**
   * `underline` marks the page the reader is on, in the mark colour · `highlight` draws a mark
   * band behind a link on hover, for a site whose pages are few and loud. TR: `underline` okurun
   * bulunduğu sayfayı işaret renginde çizer · `highlight` üstüne gelinen bağlantının arkasına
   * işaretleyici bandı çizer; sayfası az ve sesli bir site için.
   */
  indicator?: "underline" | "highlight";
  /** `start` pages next to the mark · `end` pages pushed to the strip. TR: `start` sayfalar kimliğin yanında · `end` şeride yaslı. */
  navAlign?: "start" | "end";
  /** After the pages, inside the navigation: a language menu. TR: Sayfalardan sonra, gezinmenin içinde: bir dil menüsü. */
  navEnd?: ReactNode;
  /**
   * The phone menu's content. Given, below 1024px the pages give way to a menu button and a full
   * screen panel on the header's ground; the content receives `close`. TR: Telefon menüsünün
   * içeriği. Verilirse 1024 pikselin altında sayfalar yerini bir menü düğmesine ve başlığın
   * zemininde tam ekran bir panele bırakır; içerik `close` alır.
   */
  mobileMenu?: (close: () => void) => ReactNode;
  /** With `mobileMenu`: the button's names and the panel's. TR: `mobileMenu` ile: düğmenin ve panelin adları. */
  labels?: { openMenu: string; closeMenu: string; menu: string };
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const [kaydi, setKaydi] = useState(false);
  const [acik, setAcik] = useState(false);

  useEffect(() => {
    if (!solidOnScroll) return;
    let k = false;
    const bak = () => {
      const y = window.scrollY;
      if (!k && y > 48) setKaydi((k = true));
      else if (k && y < 8) setKaydi((k = false));
    };
    bak();
    window.addEventListener("scroll", bak, { passive: true });
    return () => window.removeEventListener("scroll", bak);
  }, [solidOnScroll]);

  /* Esc kitin katman yığınında: panelin içinde açık bir menü varsa önce o kapanır. */
  useEscLayer(acik, () => setAcik(false));
  useEffect(() => {
    if (!acik) return;
    /* Panel açıkken arkadaki sayfa kaymasın. */
    const once = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = once;
    };
  }, [acik]);

  /* Telefon menüsü açıkken başlık hep marka zemininde: panel onun devamı. */
  const state: SiteHeaderState = { solid: tone === "surface" || ((zorla || kaydi) && !acik) };
  const bag = "tamga-site-nav-link";

  const sayfalar = (
    <nav
      aria-label={label}
      className={cn("tamga-site-nav", indicator === "highlight" && "tamga-site-nav-highlight")}
    >
      {nav.map(({ key, label: etiket, href, external, menu, menuLabel, menuClassName, ...kanca }) =>
        menu ? (
          <HoverMenu
            key={key}
            label={etiket}
            href={href}
            ariaLabel={menuLabel ?? key}
            align="bar"
            linkComponent={A}
            triggerClassName={bag}
            panelClassName={menuClassName}
          >
            {menu}
          </HoverMenu>
        ) : (
          <A
            {...kanca}
            key={key}
            href={href}
            className={bag}
            aria-current={key === active ? "page" : undefined}
            {...(external ? { target: "_blank", rel: "noopener" } : {})}
          >
            {etiket}
          </A>
        ),
      )}
      {navEnd}
    </nav>
  );

  return (
    <header
      {...dataProps(rest)}
      data-tone={state.solid ? "surface" : "accent"}
      data-mobile-menu={mobileMenu ? "" : undefined}
      className={cn("tamga-site-header", className)}
    >
      <div className="tamga-site-header-row">
        <div className="tamga-site-header-id">{coz(brand, state)}</div>
        <div className={cn("tamga-site-header-nav", navAlign === "end" && "tamga-site-header-nav-end")}>{sayfalar}</div>
        <div className="tamga-site-header-aside">
          {coz(aside, state)}
          {mobileMenu && labels ? (
            <button
              type="button"
              className="tamga-site-menu-button"
              aria-expanded={acik}
              aria-controls="tamga-site-menu"
              aria-label={acik ? labels.closeMenu : labels.openMenu}
              onClick={() => setAcik((v) => !v)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden>
                {acik ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          ) : null}
        </div>
      </div>
      {mobileMenu ? (
        <div id="tamga-site-menu" role="dialog" aria-label={labels?.menu} hidden={!acik} className="tamga-site-menu-panel">
          {/* Yalnız açıkken kurulur: kapanınca içindeki alt düzey seçimi sıfırlansın. */}
          {acik ? mobileMenu(() => setAcik(false)) : null}
        </div>
      ) : (
        <div className="tamga-site-header-nav-narrow">{sayfalar}</div>
      )}
    </header>
  );
}
