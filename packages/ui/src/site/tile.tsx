import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/* Sınıf adı şablonla kurulmuyor: denetim (check:kit-class) her sınıfı adıyla bulabilsin. */
const KALINLIK = {
  sm: "tamga-site-tile-sm",
  md: "tamga-site-tile-md",
  lg: "tamga-site-tile-lg",
  fluid: "tamga-site-tile-fluid",
} as const;

/**
 * Tile · site katmanının ikon karosu: kare, kenarlı, sert gölgeli, hafif eğik; üstüne gelince dikleşir.
 * İçine bir ikon ya da görsel girer. Süs: `aria-hidden`; adı yanındaki metin söyler.
 */
export function Tile({
  color,
  tilt = 0,
  size = 48,
  weight = "md",
  active = false,
  className,
  children,
  ...rest
}: {
  /** The ground, any CSS colour; the ink on it has to read. TR: Zemin, herhangi bir CSS rengi; üstündeki mürekkep okunmalı. */
  color: string;
  /** Degrees; straightens on hover, and inside a hovered button. TR: Derece; üstüne gelince, ve üstüne gelinen bir düğmenin içinde dikleşir. */
  tilt?: number;
  /** A number is pixels; a string any CSS length, a `clamp()` too. TR: Sayı piksel; dizge herhangi bir CSS uzunluğu, `clamp()` da olur. */
  size?: number | string;
  /**
   * The edge and the shadow, by size: `sm` a menu row (about 30px) · `md` 48 to 64px · `lg` 100px
   * and up · `fluid` small on a phone and large on a wide screen, for an opening that scales.
   * TR: Kenar ve gölge, boya göre: `sm` menü satırı (30 piksel kadar) · `md` 48–64 piksel · `lg`
   * 100 piksel ve üstü · `fluid` telefonda küçük, geniş ekranda büyük; ölçeklenen bir açılış için.
   */
  weight?: "sm" | "md" | "lg" | "fluid";
  /** Chosen: upright, its shadow two pixels deeper. TR: Seçili: dik, gölgesi iki piksel derin. */
  active?: boolean;
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <span
      {...dataProps(rest)}
      aria-hidden
      data-active={active || undefined}
      className={cn("tamga-site-tile", KALINLIK[weight], className)}
      style={
        {
          "--tile-bg": color,
          "--tile-tilt": `${tilt}deg`,
          "--tile-size": typeof size === "number" ? `${size}px` : size,
        } as CSSProperties
      }
    >
      {children}
    </span>
  );
}
