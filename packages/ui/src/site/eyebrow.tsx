import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Eyebrow · başlığın üstündeki ya da bir değerin yanındaki küçük eşaralıklı etiket: "KAYDIR, KAÇ
 * BİLGİSAYAR?", "DOSYA". Bir şeyi adlandırır; başlık değildir, ekran okuyucu onu düz metin okur.
 */
export function Eyebrow({
  tone = "faint",
  size = "md",
  className,
  children,
  ...rest
}: {
  /**
   * `faint` on the page · `accent` the action colour's readable form · `on-accent` on the brand
   * ground (the mark colour when it reads there) · `inherit` the parent's colour. TR: `faint`
   * sayfada · `accent` eylem renginin okunur hâli · `on-accent` marka zemininde (okunuyorsa işaret
   * rengi) · `inherit` üst öğenin rengi.
   */
  tone?: "faint" | "accent" | "on-accent" | "inherit";
  /** `md` above a heading, `sm` next to a value. TR: `md` bir başlığın üstünde, `sm` bir değerin yanında. */
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <span {...dataProps(rest)} data-tone={tone} className={cn("tamga-site-eyebrow", size === "sm" && "tamga-site-eyebrow-sm", className)}>
      {children}
    </span>
  );
}
