import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Section · sayfanın bir bölümü: tam genişlik zemin, içi sitenin sütununda (`--site-wrap`, kenar
 * boşluğu kitin oluğu). Her site aynı üç satırı yeniden yazıyordu (`page-wrap`); artık burada.
 * Zemin sayfanın kendisi, markanın yıkaması, vurgu ya da ters yüzey; dikey pay üç boy.
 */
export function Section({
  ground = "page",
  pad = "md",
  wrap = 1240,
  divider = false,
  as: Tag = "section",
  className,
  children,
  ...rest
}: {
  /** `page` the page's own ground · `wash` the brand's wash · `accent` the brand's accent, white text · `ink` the inverse surface. TR: `page` sayfanın zemini · `wash` markanın yıkaması · `accent` markanın vurgusu, beyaz yazı · `ink` ters yüzey. */
  ground?: "page" | "wash" | "accent" | "ink";
  /** The vertical padding: `sm` a strip · `md` a section · `lg` a section that opens or closes the page. TR: Dikey pay: `sm` bir şerit · `md` bir bölüm · `lg` sayfayı açan ya da kapatan bölüm. */
  pad?: "sm" | "md" | "lg";
  /** The column's width in pixels; the site's `--site-wrap` when it sets one. TR: Sütunun piksel genişliği; site `--site-wrap` veriyorsa o. */
  wrap?: number;
  /** An ink line above, when two sections of the same ground meet. TR: Üstte mürekkep çizgi, aynı zeminden iki bölüm birleşince. */
  divider?: boolean;
  as?: "section" | "div" | "header" | "footer" | "article";
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <Tag
      {...dataProps(rest)}
      data-ground={ground}
      data-pad={pad}
      className={cn("tamga-site-section", divider && "tamga-site-section-divider", className)}
    >
      <div className="tamga-site-section-inner" style={{ maxWidth: `var(--site-wrap, ${wrap}px)` }}>
        {children}
      </div>
    </Tag>
  );
}
