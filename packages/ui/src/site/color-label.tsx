import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * ColorLabel · rengi veriden gelen etiket: bir kategori, bir konu, bir ekip. Renk kullanıcının
 * seçtiği herhangi bir renk olabilir ve açık olabilir; zemin rengin açık tonu, yazı ve kenar
 * rengin mürekkeple koyulaştırılmış hâli ki açık bir sarı da okunsun. Başta bir ikon olabilir.
 * Durum için değil (o `StatusChip`), seçim için değil (o `MarkChip`): kimlik için.
 */
export function ColorLabel({
  color,
  icon,
  size = "md",
  className,
  children,
  ...rest
}: {
  /** The data's colour, any CSS colour; the label derives its ink and edge from it. TR: Verinin rengi, herhangi bir CSS rengi; etiket yazı ve kenarını ondan türetir. */
  color: string;
  /** A glyph before the text, the category's own. TR: Metnin önünde bir glif, kategorinin kendi ikonu. */
  icon?: ReactNode;
  /** `md` in a row or a card · `sm` inside a list row. TR: `md` bir sırada ya da kartta · `sm` bir liste satırının içinde. */
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <span {...dataProps(rest)} data-size={size} className={cn("tamga-site-colorlabel", className)} style={{ "--label-color": color } as CSSProperties}>
      {icon ? (
        <span className="tamga-site-colorlabel-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}
