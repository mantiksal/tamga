import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * BreakoutBanner · iki bölüm arasında tam genişlik bir bant: bir cümle ve bir eylem, istersen
 * yanında bir görsel. CTABanner'ın hafif hâli: sayfanın kapanışı değil, ortasında bir mola;
 * zemin markanın yıkaması ya da sayfanın kendisi, üstte ve altta mürekkep çizgi.
 */
export function BreakoutBanner({
  eyebrow,
  title,
  text,
  actions,
  art,
  ground = "wash",
  align = "start",
  as: Baslik = "h2",
  className,
  ...rest
}: {
  /** A short monospaced line over the heading. TR: Başlığın üstünde kısa, eşaralıklı bir satır. */
  eyebrow?: ReactNode;
  title: ReactNode;
  /** A sentence under the heading. TR: Başlığın altında bir cümle. */
  text?: ReactNode;
  /** One or two buttons or links after the text. TR: Metnin ardından bir iki düğme ya da bağlantı. */
  actions?: ReactNode;
  /** A picture or a sticker on the end side; stacked under the text on a phone. TR: Son tarafta bir görsel ya da çıkartma; telefonda metnin altında. */
  art?: ReactNode;
  /** `wash` the brand's wash · `page` the page's own ground. TR: `wash` markanın yıkaması · `page` sayfanın kendi zemini. */
  ground?: "wash" | "page";
  /** `start` text on the left, art on the right · `center` everything centred, no art. TR: `start` metin solda, görsel sağda · `center` hepsi ortada, görsel yok. */
  align?: "start" | "center";
  /** The heading level. TR: Başlık düzeyi. */
  as?: "h2" | "h3";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <section {...dataProps(rest)} data-ground={ground} data-align={align} className={cn("tamga-site-breakout", className)}>
      <div className="tamga-site-breakout-inner">
        <div className="tamga-site-breakout-copy">
          {eyebrow ? <span className="tamga-site-breakout-eyebrow">{eyebrow}</span> : null}
          <Baslik className="tamga-site-breakout-title">{title}</Baslik>
          {text ? <p className="tamga-site-breakout-text">{text}</p> : null}
          {actions ? <div className="tamga-site-breakout-actions">{actions}</div> : null}
        </div>
        {art && align === "start" ? <div className="tamga-site-breakout-art">{art}</div> : null}
      </div>
    </section>
  );
}
