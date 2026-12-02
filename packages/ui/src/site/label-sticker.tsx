import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

const TON = {
  accent: "tamga-site-label-accent",
  warn: "tamga-site-label-warn",
  mark: "tamga-site-label-mark",
} as const;

/**
 * LabelSticker · eğik, kenarlı küçük etiket: "Haftanın fikri", "En sevilen paket". Bir şeyi öne
 * çıkarır; bir durum değildir (durum StatusChip ya da StageMeter). Sayfada bir iki tane.
 */
export function LabelSticker({
  tone = "accent",
  tilt = -2,
  className,
  children,
  ...rest
}: {
  /** `accent` the brand's own · `warn` a yellow sticker · `mark` the information colour. TR: `accent` markanın kendi rengi · `warn` sarı çıkartma · `mark` bilgi rengi. */
  tone?: "accent" | "warn" | "mark";
  /** Degrees. TR: Derece. */
  tilt?: number;
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <span
      {...dataProps(rest)}
      className={cn("tamga-site-label", TON[tone], className)}
      style={{ "--label-tilt": `${tilt}deg` } as CSSProperties}
    >
      {children}
    </span>
  );
}
