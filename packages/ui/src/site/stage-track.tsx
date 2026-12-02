import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * StageTrack · bir şeyin aşamalarının geniş hâli: her aşama adıyla bir hücre, ulaşılanlar kendi
 * renginde dolu, kalanlar taralı; altında ulaşıldığı tarih ve bulunduğu aşamada bir etiket.
 * Sayfanın konusu yolculuğun kendisiyse (bir önerinin, bir siparişin); satırda `StageMeter`.
 */
export function StageTrack({
  steps,
  current,
  currentLabel,
  label,
  className,
  ...rest
}: {
  /**
   * The stages in order; `fill` and `ink` are the stage's colours, `date` when it was reached.
   * TR: Aşamalar sırayla; `fill` ve `ink` aşamanın renkleri, `date` ulaşıldığı an.
   */
  steps: readonly ({ key: string; label: string; fill: string; ink?: string; date?: ReactNode } & Record<string, unknown>)[];
  /** Index of the stage it is at; the earlier ones are reached. TR: Bulunduğu aşamanın sırası; öncekiler ulaşılmış. */
  current: number;
  /** The tag under the current stage ("You are here"). TR: Bulunduğu aşamanın altındaki etiket ("Şu an burada"). */
  currentLabel: string;
  /** The track's accessible name. TR: Şeridin erişilebilir adı. */
  label: string;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <ol {...dataProps(rest)} aria-label={label} className={cn("tamga-site-track", className)}>
      {steps.map(({ key, label: ad, fill, ink, date, ...kanca }, i) => (
        <li
          {...kanca}
          key={key}
          aria-current={i === current ? "step" : undefined}
          data-reached={i <= current || undefined}
          style={{ "--track-fill": fill, "--track-ink": ink ?? "var(--color-ink)" } as CSSProperties}
        >
          <span className="tamga-site-track-cell" title={ad}>
            {ad}
          </span>
          <span className="tamga-site-track-foot">
            {i === current ? <span className="tamga-site-track-here">{currentLabel}</span> : i < current ? date : null}
          </span>
        </li>
      ))}
    </ol>
  );
}
