import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * CTABanner · sayfanın kapanışı, marka zemininde: son bir başlık, bir cümle, eylemler ve yanında
 * bir maskot. Sayfada bir tane, en altta; açılışla (`Hero`) aynı zemin, sayfa onunla kapanır.
 */
export function CTABanner({
  title,
  text,
  actions,
  art,
  badge,
  layout = "wide",
  id,
  className,
  ...rest
}: {
  title: ReactNode;
  text?: ReactNode;
  /** The buttons: the page's closing action. TR: Düğmeler: sayfanın kapanış eylemi. */
  actions?: ReactNode;
  /** A mascot or a drawing (usually a `Sticker`). TR: Bir maskot ya da çizim (çoğunlukla bir `Sticker`). */
  art?: ReactNode;
  /** A short tilted tag stuck to the art's corner. TR: Çizimin köşesine yapışan kısa, eğik etiket. */
  badge?: ReactNode;
  /** `wide` a large heading and a large mascot · `square` a longer heading beside a square drawing. TR: `wide` büyük başlık ve büyük maskot · `square` kare bir çizimin yanında daha uzun bir başlık. */
  layout?: "wide" | "square";
  /** An anchor to jump to (`#download`). TR: Atlanacak bir çapa (`#indir`). */
  id?: string;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <section {...dataProps(rest)} id={id} data-layout={layout} className={cn("tamga-site-cta", className)}>
      <div className="tamga-site-cta-inner">
        <div className="tamga-site-cta-copy">
          <h2 className="tamga-site-cta-title">{title}</h2>
          {text ? <p className="tamga-site-cta-text">{text}</p> : null}
          {actions ? <div className="tamga-site-cta-actions">{actions}</div> : null}
        </div>
        {art ? (
          <div className="tamga-site-cta-art">
            {art}
            {badge ? <span className="tamga-site-cta-badge">{badge}</span> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
