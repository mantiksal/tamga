"use client";

import { useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * CountToggle · sayılı aç/kapa: destek, beğeni, katılım. Kişinin kendi eylemi olduğu için
 * basılıyken accent yıkamasıyla oturur (Kpi'nin `pressed`'i gibi). Açılırken bir kez kutlar;
 * kapanırken kutlamaz, ilk boyamada zaten açık olan kutlamaz (ADR-0005, madde 4).
 */
export function CountToggle({
  pressed,
  count,
  onToggle,
  icon,
  labels,
  size = "base",
  className,
  ...rest
}: {
  pressed: boolean;
  count: number;
  onToggle: () => void;
  /**
   * Drawn for the current state: the product's own glyph (a heart, a star). TR: O anki duruma
   * göre çizilir: ürünün kendi glifi (kalp, yıldız).
   */
  icon: (pressed: boolean) => ReactNode;
  /**
   * `on` and `off` are the visible words; `name` the accessible name, the action and the count
   * together ("Support. 97 supporters"). TR: `on` ve `off` görünen sözcükler; `name` erişilebilir
   * ad, eylem ve sayı birlikte ("Destekle. 97 destek").
   */
  labels: { on: string; off: string; name: string };
  /** `sm` for a dense row, a suggestion under an input. TR: `sm` sık bir satır, bir kutunun altındaki öneri için. */
  size?: "base" | "sm";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const [kutla, setKutla] = useState(0);
  return (
    <button
      {...dataProps(rest)}
      type="button"
      aria-pressed={pressed}
      aria-label={labels.name}
      data-celebrate={kutla > 0 && pressed ? "" : undefined}
      onClick={(e) => {
        /* Bir kartın içinde durabilir: basmak kartın bağlantısına gitmesin. */
        e.preventDefault();
        e.stopPropagation();
        if (!pressed) setKutla((n) => n + 1);
        onToggle();
      }}
      className={cn("tamga-site-count", size === "sm" && "tamga-site-count-sm", className)}
    >
      <span key={kutla} aria-hidden className="tamga-site-burst">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span key={`i${kutla}`} aria-hidden className="tamga-site-count-icon">
        {icon(pressed)}
      </span>
      <span>{pressed ? labels.on : labels.off}</span>
      <span key={`n${kutla}`} className="tamga-site-count-n">
        {count}
      </span>
      <span key={`p${kutla}`} aria-hidden className="tamga-site-plus">
        +1
      </span>
    </button>
  );
}
