import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Statistic · büyük bir sayı ve altında ne olduğu: "12.400 fotoğraf · bu ay işlendi". Üçlü dörtlü
 * dizilir; sayı başlık yüzünde ve tablo rakamlarıyla (sıradakiler aynı genişlikte okunur).
 * `frame` ile kenarlı ve sert gölgeli bir kart, kapalıyken bölümün içine yazı gibi oturur.
 */
export function Statistic({
  value,
  label,
  note,
  size = "md",
  tone = "ink",
  frame = false,
  align = "start",
  className,
  ...rest
}: {
  /** The figure, as shown: "12.400", "%98", "3×". Formatting is the caller's. TR: Sayı, gösterildiği gibi: "12.400", "%98", "3×". Biçim çağıranın. */
  value: ReactNode;
  /** What the figure counts, one line. TR: Sayının neyi saydığı, tek satır. */
  label: ReactNode;
  /** Where it comes from or since when, small under the label. TR: Nereden geldiği ya da ne zamandan beri, etiketin altında küçük. */
  note?: ReactNode;
  /** `md` one of a row · `lg` a figure that carries a section alone. TR: `md` bir sıranın biri · `lg` bir bölümü tek başına taşıyan sayı. */
  size?: "md" | "lg";
  /** `ink` the figure in ink · `accent` in the brand's accent, for the one figure a row leads with. TR: `ink` sayı mürekkep · `accent` markanın vurgusu, sıranın başı çektiği tek sayı için. */
  tone?: "ink" | "accent";
  /** An edge, a hard shadow and the card's corners. TR: Kenar, sert gölge ve kart köşesi. */
  frame?: boolean;
  /** `start` in a row · `center` under a centred intro. TR: `start` bir sırada · `center` ortalı bir girişin altında. */
  align?: "start" | "center";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div
      {...dataProps(rest)}
      data-size={size}
      data-tone={tone}
      data-align={align}
      className={cn("tamga-site-stat", frame && "tamga-site-stat-frame", className)}
    >
      <span className="tamga-site-stat-value">{value}</span>
      <span className="tamga-site-stat-label">{label}</span>
      {note ? <span className="tamga-site-stat-note">{note}</span> : null}
    </div>
  );
}
