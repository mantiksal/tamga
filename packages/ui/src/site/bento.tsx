import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Bento · farklı boyda kutuların ızgarası: her kutuda bir başlık, bir iki cümle ve bir görsel.
 * Altı sütunluk bir ızgara; kutu `span` ile 2, 3, 4 ya da 6 sütun, `rows` ile bir ya da iki
 * satır alır. Zemin kutu başına: sayfanın yüzeyi, markanın yıkaması, vurgu ya da ters yüzey.
 * Dar ekranda her kutu tam genişlik, sırayla. Kap ile ızgara ayrı eleman: bir eleman kendi
 * `@container` sorgusuna cevap vermez.
 */
export function Bento({
  items,
  className,
  ...rest
}: {
  /**
   * The boxes in reading order. `span` columns of six (2, 3, 4 or 6), `rows` one or two; `visual`
   * sits under the text, or beside it with `layout="side"` on a wide box. Anything else lands on
   * the box. TR: Kutular okuma sırasıyla. `span` altı sütundan kaçı (2, 3, 4 ya da 6), `rows` bir
   * ya da iki; `visual` metnin altında, geniş bir kutuda `layout="side"` ile yanında. Geri kalanı
   * kutuya iner.
   */
  items: readonly ({
    title: ReactNode;
    text?: ReactNode;
    /** A picture, a screen, a tile; clipped to the box's corners. TR: Bir görsel, bir ekran, bir karo; kutunun köşesine kırpılır. */
    visual?: ReactNode;
    /** A link after the text. TR: Metnin ardından bir bağlantı. */
    action?: ReactNode;
    span?: 2 | 3 | 4 | 6;
    rows?: 1 | 2;
    /** `page` the page's surface · `wash` the brand's wash · `accent` the brand's accent · `ink` the inverse surface. TR: `page` sayfanın yüzeyi · `wash` markanın yıkaması · `accent` markanın vurgusu · `ink` ters yüzey. */
    ground?: "page" | "wash" | "accent" | "ink";
    /** `stack` the visual under the text · `side` beside it, for a box four or six wide. TR: `stack` görsel metnin altında · `side` yanında, dört ya da altı sütunluk kutu için. */
    layout?: "stack" | "side";
  } & Record<string, unknown>)[];
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div {...dataProps(rest)} className={cn("tamga-site-bento", className)}>
      <div className="tamga-site-bento-grid">
      {items.map(({ title, text, visual, action, span = 3, rows = 1, ground = "page", layout = "stack", ...kanca }, i) => (
        <div
          key={i}
          {...dataProps(kanca)}
          className="tamga-site-bento-box"
          data-span={span}
          data-rows={rows}
          data-ground={ground}
          data-layout={layout}
        >
          <div className="tamga-site-bento-copy">
            <h3 className="tamga-site-bento-title">{title}</h3>
            {text ? <p className="tamga-site-bento-text">{text}</p> : null}
            {action ? <div className="tamga-site-bento-action">{action}</div> : null}
          </div>
          {visual ? <div className="tamga-site-bento-visual">{visual}</div> : null}
        </div>
      ))}
      </div>
    </div>
  );
}
