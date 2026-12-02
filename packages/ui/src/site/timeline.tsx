import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Timeline · dikey zaman çizgisi: bir yol haritası, bir "neler oldu" sayfası, bir hikâye.
 * Her durakta bir tarih (eşaralıklı), bir başlık, bir iki cümle, istersen bir görsel. Çizgi
 * ince mürekkep, işaretler kare (kitte daire yalnız üç yerde); `current` durak işaret rengiyle
 * dolu, `todo` duraklar soluk. Ürün katmanının `TimelineStrip`i yataydır ve bir satırlıktır;
 * bu, okunacak bir bölüm.
 */
export function Timeline({
  items,
  as: Baslik = "h3",
  className,
  ...rest
}: {
  /**
   * The stops, top to bottom. `state`: `done` behind us, `current` where it stands, `todo` not
   * yet; `media` a picture under the text. Anything else lands on the stop. TR: Duraklar,
   * yukarıdan aşağı. `state`: `done` arkada kalan, `current` şu an durduğu yer, `todo` henüz
   * olmayan; `media` metnin altında bir görsel. Geri kalanı durağa iner.
   */
  items: readonly ({
    /** The date or the stage name, monospaced over the title. TR: Tarih ya da aşamanın adı, başlığın üstünde eşaralıklı. */
    date?: ReactNode;
    title: ReactNode;
    text?: ReactNode;
    media?: ReactNode;
    state?: "done" | "current" | "todo";
  } & Record<string, unknown>)[];
  /** The stops' heading level. TR: Durakların başlık düzeyi. */
  as?: "h2" | "h3" | "h4";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <ol {...dataProps(rest)} className={cn("tamga-site-timeline", className)}>
      {items.map(({ date, title, text, media, state = "done", ...kanca }, i) => (
        <li key={i} {...dataProps(kanca)} className="tamga-site-timeline-stop" data-state={state} aria-current={state === "current" ? "step" : undefined}>
          <span className="tamga-site-timeline-mark" aria-hidden />
          <div className="tamga-site-timeline-body">
            {date ? <span className="tamga-site-timeline-date">{date}</span> : null}
            <Baslik className="tamga-site-timeline-title">{title}</Baslik>
            {text ? <p className="tamga-site-timeline-text">{text}</p> : null}
            {media ? <div className="tamga-site-timeline-media">{media}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
