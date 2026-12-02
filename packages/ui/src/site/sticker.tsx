import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Sticker · maskotun kesme kenarlı çıkartması: dört yönde açık kenar, sonunda mürekkep gölge,
 * hafif eğim. Görseli çağıran verir (kendi `<img>`'i ya da çerçevenin görsel bileşeni); kenar
 * sarmalayıcıda çizildiği için görselin saydamlığını izler. Yerleşimi (genişlik) çağıran verir.
 */
export function Sticker({
  tilt = 2.5,
  edge = "md",
  className,
  children,
  ...rest
}: {
  /** Degrees. TR: Derece. */
  tilt?: number;
  /** `md` a page sticker (5px cut, 8px shadow) · `sm` a card corner (4px, 6px). TR: `md` sayfa çıkartması (5px kesik, 8px gölge) · `sm` kart köşesi (4px, 6px). */
  edge?: "sm" | "md";
  className?: string;
  /** The image, transparent around the figure. TR: Görsel, figürün çevresi saydam. */
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <span
      {...dataProps(rest)}
      className={cn("tamga-site-sticker", edge === "sm" && "tamga-site-sticker-sm", className)}
      style={{ "--sticker-tilt": `${tilt}deg` } as CSSProperties}
    >
      {children}
    </span>
  );
}
