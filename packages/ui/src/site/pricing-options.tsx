import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";
import { LabelSticker } from "./label-sticker.js";

/**
 * PricingOptions · yan yana plan kartları: ad, bir satır açıklama, bir görsel, fiyat, dahil
 * olanlar ve bir eylem. Öne çıkan plan (`featured`) vurgu zemininde, bir parmak yukarıda ve daha
 * derin gölgeli; köşesinde bir çıkartma (`badge`). Eylem çağıranın: bir düğme ya da bağlantı.
 */
export function PricingOptions({
  plans,
  className,
  ...rest
}: {
  /**
   * The plans, left to right. `art` is a picture in a framed box, `features` the included rows,
   * `action` the plan's button or link (full width). Anything else lands on the plan's card. TR:
   * Planlar, soldan sağa. `art` çerçeveli kutuda bir görsel, `features` dahil olan satırlar,
   * `action` planın düğmesi ya da bağlantısı (tam genişlik). Geri kalanı planın kartına iner.
   */
  plans: readonly ({
    name: ReactNode;
    /** One line under the name: who it is for, how many seats. TR: Adın altında bir satır: kime, kaç koltuk. */
    note?: ReactNode;
    art?: ReactNode;
    price: ReactNode;
    /** Beside the price: "one time", "a month". TR: Fiyatın yanında: "tek seferlik", "ayda". */
    period?: ReactNode;
    features?: readonly ReactNode[];
    action?: ReactNode;
    /** The plan to pick: on the accent ground, lifted, deeper shadow. One per row. TR: Seçilecek plan: vurgu zemininde, kalkık, derin gölgeli. Sırada bir tane. */
    featured?: boolean;
    /** A sticker on the card's corner, "Most loved" style; usually with `featured`. TR: Kartın köşesinde bir çıkartma, "En sevilen" tarzı; genelde `featured` ile. */
    badge?: ReactNode;
  } & Record<string, unknown>)[];
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div {...dataProps(rest)} className={cn("tamga-site-pricing", className)}>
      {plans.map(({ name, note, art, price, period, features, action, featured, badge, ...kanca }, i) => (
        <div key={i} className="tamga-site-plan-dis" data-featured={featured || undefined}>
          <div {...dataProps(kanca)} className="tamga-site-plan">
            <div className="tamga-site-plan-bas">
              <span className="tamga-site-plan-ad">{name}</span>
              {note ? <span className="tamga-site-plan-not">{note}</span> : null}
            </div>
            {art ? <div className="tamga-site-plan-art">{art}</div> : null}
            <div className="tamga-site-plan-fiyat">
              <span className="tamga-site-plan-tutar">{price}</span>
              {period ? <span className="tamga-site-plan-donem">{period}</span> : null}
            </div>
            {features && features.length ? (
              <ul className="tamga-site-plan-liste">
                {features.map((f, k) => (
                  <li key={k}>
                    <span className="tamga-site-plan-tik" aria-hidden>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            ) : null}
            {action ? <div className="tamga-site-plan-eylem">{action}</div> : null}
          </div>
          {badge ? (
            <LabelSticker tone="warn" tilt={4} className="tamga-site-plan-rozet">
              {badge}
            </LabelSticker>
          ) : null}
        </div>
      ))}
    </div>
  );
}
