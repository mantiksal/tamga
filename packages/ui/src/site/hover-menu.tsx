"use client";

import { useState, type ComponentType, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * HoverMenu · üstüne gelince ya da odak içine girince açılan panel: bir site başlığının mega
 * menüsü, bir dil menüsü. Açılış CSS'te (fareyle de klavyeyle de çalışır, dokunmatikte tetikleyiciye
 * basmak odaklar). İçindeki bir bağlantıya tıklanınca kapanır: sayfa değişse de fare üstünde kalır
 * ve menü açık görünürdü. Esc odağı bırakır, menü kapanır.
 */
export function HoverMenu({
  label,
  href,
  ariaLabel,
  align = "end",
  linkComponent: A = "a" as unknown as ComponentType<Record<string, unknown>>,
  triggerClassName,
  panelClassName,
  className,
  children,
  ...rest
}: {
  /** The trigger's text; a caret follows it. TR: Tetikleyicinin metni; ardından bir ok gelir. */
  label: ReactNode;
  /** Given, the trigger is a link (the section's own page); absent, a button. TR: Verilirse tetikleyici bir bağlantı (bölümün kendi sayfası); verilmezse bir düğme. */
  href?: string;
  /** The panel's accessible name, and the trigger's when its text is a code ("TR"). TR: Panelin erişilebilir adı; tetikleyicinin metni bir kodsa ("TR") onun da adı. */
  ariaLabel: string;
  /**
   * `end` / `start` line the panel up with the trigger's edge · `bar` with the end of the strip
   * it sits in: a wide mega menu that would run off a trigger in the middle. TR: `end` / `start`
   * paneli tetikleyicinin kenarına hizalar · `bar` içinde durduğu şeridin sonuna: ortadaki bir
   * tetikleyiciden taşacak geniş bir mega menü.
   */
  align?: "start" | "end" | "bar";
  /** The panel's own class: a mega menu's width and padding. TR: Panelin kendi sınıfı: bir mega menünün genişliği ve boşluğu. */
  panelClassName?: string;
  /** The router's link; plain `<a>` when absent. TR: Yönlendiricinin bağlantısı; verilmezse düz `<a>`. */
  linkComponent?: ComponentType<Record<string, unknown>>;
  /** The trigger's own class, so it matches the links beside it. TR: Tetikleyicinin kendi sınıfı; yanındaki bağlantılarla aynı görünsün. */
  triggerClassName?: string;
  className?: string;
  /** The panel's content. TR: Panelin içeriği. */
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const [kapali, setKapali] = useState(false);
  const ok = (
    <span aria-hidden className="tamga-site-hovermenu-caret">
      ▾
    </span>
  );
  return (
    <div
      {...dataProps(rest)}
      className={cn(
        "tamga-site-hovermenu",
        align === "bar" && "tamga-site-hovermenu-bar",
        kapali && "tamga-site-hovermenu-shut",
        className,
      )}
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest(".tamga-site-hovermenu-panel a")) {
          (document.activeElement as HTMLElement | null)?.blur();
          setKapali(true);
        }
      }}
      onMouseLeave={() => setKapali(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") (document.activeElement as HTMLElement | null)?.blur();
      }}
      onKeyUp={(e) => e.key === "Tab" && setKapali(false)}
    >
      {href ? (
        <A href={href} aria-haspopup="true" className={triggerClassName}>
          {label}
          {ok}
        </A>
      ) : (
        <button type="button" aria-haspopup="true" aria-label={ariaLabel} className={triggerClassName}>
          {label}
          {ok}
        </button>
      )}
      <div
        role="menu"
        aria-label={ariaLabel}
        className={cn("tamga-site-hovermenu-panel", align === "start" && "tamga-site-hovermenu-start", panelClassName)}
      >
        {children}
      </div>
    </div>
  );
}
