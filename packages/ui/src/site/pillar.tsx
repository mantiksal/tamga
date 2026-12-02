import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Pillar · bir özelliğin kısa kartı: ikon, başlık, bir iki cümle, isteğe bağlı bir bağlantı. Tek
 * başına değil üçlü dörtlü dizilir; ızgara çağıranın. Çerçevesiz hâli bir bölümün içine yazı gibi
 * oturur, çerçeveli hâli (kenar, sert gölge) açık bir sayfada kendi başına durur.
 */
export function Pillar({
  icon,
  title,
  text,
  action,
  align = "start",
  frame = false,
  as: Baslik = "h3",
  className,
  ...rest
}: {
  /** A `Tile` or an `Icon`, above the heading; decoration, the heading names it. TR: Başlığın üstünde bir `Tile` ya da `Icon`; süs, adını başlık söyler. */
  icon?: ReactNode;
  title: ReactNode;
  /** A sentence or two under the heading. TR: Başlığın altında bir iki cümle. */
  text?: ReactNode;
  /** A link after the text, "Learn more" style. TR: Metnin ardından bir bağlantı, "Daha fazla" tarzı. */
  action?: ReactNode;
  /** `start` in a row of pillars under a left-aligned intro · `center` under a centred one. TR: `start` sola yaslı bir girişin altındaki sırada · `center` ortalı bir girişin altında. */
  align?: "start" | "center";
  /** An edge, a hard shadow and the card's corners; for pillars that stand alone on a page. TR: Kenar, sert gölge ve kart köşesi; sayfada kendi başına duran sütunlar için. */
  frame?: boolean;
  /** The heading level; `h3` under a section's `h2`. TR: Başlık düzeyi; bir bölümün `h2`sinin altında `h3`. */
  as?: "h2" | "h3" | "h4";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div
      {...dataProps(rest)}
      data-align={align}
      className={cn("tamga-site-pillar", frame && "tamga-site-pillar-frame", className)}
    >
      {icon ? (
        <span className="tamga-site-pillar-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <Baslik className="tamga-site-pillar-title">{title}</Baslik>
      {text ? <p className="tamga-site-pillar-text">{text}</p> : null}
      {action ? <div className="tamga-site-pillar-action">{action}</div> : null}
    </div>
  );
}
