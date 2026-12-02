import type { CSSProperties } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * StageMeter · bir sürecin kaç adımının geçildiğini kutularla, hangi adımda olduğunu yazıyla
 * söyler. `Progress look="blocks"` bir kapasite ölçer ("10'da 7"); bu bir YOL: kutular eşit, asıl
 * bilgi etiket. Renk çağırandan, çünkü adımların renkleri ürünün sözlüğü.
 */
export function StageMeter({
  steps,
  reached,
  label,
  fill,
  ink,
  className,
  ...rest
}: {
  /** How many steps the path has. TR: Yolun kaç adımı var. */
  steps: number;
  /** Filled cells, 0 to `steps`. TR: Dolu kutu sayısı, 0'dan `steps`e. */
  reached: number;
  /** The step's name, which is what is read. TR: Adımın adı; okunan şey bu. */
  label: string;
  /** The cells' colour, any CSS colour. TR: Kutuların rengi, herhangi bir CSS rengi. */
  fill: string;
  /**
   * The label's colour; it has to clear 4.5:1 on the surface it sits on. TR: Etiketin rengi;
   * durduğu yüzeyde 4.5:1'i geçmeli.
   */
  ink: string;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <span
      {...dataProps(rest)}
      className={cn("tamga-site-stage", className)}
      style={{ "--stage-fill": fill, "--stage-ink": ink } as CSSProperties}
    >
      <span aria-hidden className="tamga-site-stage-cells">
        {Array.from({ length: steps }, (_, i) => (
          <i key={i} data-on={i < reached || undefined} />
        ))}
      </span>
      {label}
    </span>
  );
}
