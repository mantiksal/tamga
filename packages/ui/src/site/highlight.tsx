import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Highlight · bir başlıkta tek kelimenin ya da öbeğin arkasındaki işaretleyici bandı, işaret renginde.
 * Satıra bölünebilir: bant her satıra ayrı çizilir. Kısa bir vurgu (24 harfe kadar) bölünmez,
 * başlık dengesi korunur. Başlık başına bir tane.
 */
export function Highlight({
  tilt = -1,
  color,
  className,
  children,
  ...rest
}: {
  /** Degrees; each section gives its own. TR: Derece; her bölüm kendi eğimini verir. */
  tilt?: number;
  /**
   * The band's colour; absent, the mark colour. A state page can also set `--mark-band` and
   * `--mark-band-ink` on a parent. TR: Bandın rengi; verilmezse işaret rengi. Bir durum sayfası
   * `--mark-band` ve `--mark-band-ink`'i bir üst öğede de verebilir.
   */
  color?: string;
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const kisa = typeof children === "string" && children.length <= 24;
  return (
    <span
      {...dataProps(rest)}
      className={cn("tamga-site-highlight", kisa && "tamga-site-highlight-nowrap", className)}
      style={{ "--mark-tilt": `${tilt}deg`, ...(color ? { "--mark-band": color } : {}) } as CSSProperties}
    >
      {children}
    </span>
  );
}
