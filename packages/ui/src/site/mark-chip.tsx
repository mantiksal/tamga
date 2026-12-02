"use client";

import type { CSSProperties } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * MarkChip · süzgeç çipi, site dilinde: basılıyken işaret rengiyle dolar ve oturur (ADR-0005).
 * Bir grup çip "bunlardan biri" diyorsa sarmalayan `role="group"` ve adı çağıranın.
 */
export function MarkChip({
  pressed,
  onToggle,
  label,
  count,
  swatch,
  className,
  ...rest
}: {
  pressed: boolean;
  onToggle: () => void;
  label: string;
  /** How many the filter would show; drawn in mono, quieter. TR: Süzgecin göstereceği sayı; mono, sessiz. */
  count?: number;
  /**
   * A colour square before the label: a status or a category the product colours. Any CSS colour,
   * a token too. The word still says it; colour alone carries nothing. TR: Etiketin önünde renk
   * karesi: ürünün renklendirdiği bir durum ya da kategori. Herhangi bir CSS rengi, token da olur.
   * Yine de sözcük söyler; renk tek başına bir şey taşımaz.
   */
  swatch?: string;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <button
      {...dataProps(rest)}
      type="button"
      aria-pressed={pressed}
      onClick={onToggle}
      className={cn("tamga-site-chip", className)}
    >
      {swatch ? (
        <span aria-hidden className="tamga-site-chip-swatch" style={{ "--swatch": swatch } as CSSProperties} />
      ) : null}
      {label}
      {count !== undefined ? <span className="tamga-site-chip-n">{count}</span> : null}
    </button>
  );
}
