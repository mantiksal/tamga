import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Panel · site katmanının kalın kenarlı yüzeyi: 2px kenar ve 6px sert gölge, ikisi aynı renkte
 * (Yasa 1). `edge="mark"` bir BİLGİ yüzeyi (işaret rengi), `ink` içerik yüzeyi. `tail` onu bir
 * konuşma balonu yapar: yanında konuşan bir maskot ya da kişi varsa. Ürünün `Card`ı panelde kalır.
 */
export function Panel({
  as: Tag = "div",
  edge = "ink",
  tail = "none",
  className,
  children,
  ...rest
}: {
  as?: "div" | "section" | "article" | "aside";
  /** `ink` the content surface · `mark` an information surface (a ranking, a live note). TR: `ink` içerik yüzeyi · `mark` bilgi yüzeyi (bir sıralama, canlı bir not). */
  edge?: "ink" | "mark";
  /**
   * `left` points a speech tail at whoever stands to the left (a mascot); hidden on narrow
   * screens, where the speaker sits above. `none` a plain panel. TR: `left` soldaki konuşana (bir
   * maskot) doğru konuşma kuyruğu; dar ekranda gizli, orada konuşan üstte durur. `none` düz yüzey.
   */
  tail?: "none" | "left";
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <Tag
      {...dataProps(rest)}
      className={cn("tamga-site-panel", edge === "mark" && "tamga-site-panel-mark", tail === "left" && "tamga-site-panel-tail", className)}
    >
      {children}
    </Tag>
  );
}
