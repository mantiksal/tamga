import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Section · sayfanın bir bölümü: tam genişlik zemin, içi sitenin sütununda (`--site-wrap`, kenar
 * boşluğu kitin oluğu). Her site aynı üç satırı yeniden yazıyordu (`page-wrap`); artık burada.
 * Zemin sayfanın kendisi, markanın yıkaması, vurgu ya da ters yüzey. Dikey pay akışkan ve
 * token'dan (`--site-sec-sm/md/lg`), site kendi ritmini verebilir; üst ve alt ayrı seçilebilir.
 */
export function Section({
  ground = "page",
  pad = "md",
  padTop,
  padBottom,
  wrap = 1240,
  divider = false,
  as: Tag = "section",
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  style,
  className,
  children,
  ...rest
}: {
  /** `page` the page's own ground · `wash` the brand's wash · `accent` the brand's accent, white text · `ink` the inverse surface. TR: `page` sayfanın zemini · `wash` markanın yıkaması · `accent` markanın vurgusu, beyaz yazı · `ink` ters yüzey. */
  ground?: "page" | "wash" | "accent" | "ink";
  /** The vertical padding, fluid: `none` · `sm` a strip · `md` a section · `lg` a section that opens or closes the page. The site tunes the scale with `--site-sec-sm`, `--site-sec-md`, `--site-sec-lg`. TR: Dikey pay, akışkan: `none` · `sm` bir şerit · `md` bir bölüm · `lg` sayfayı açan ya da kapatan bölüm. Site ölçeği `--site-sec-sm/md/lg` ile ayarlar. */
  pad?: "none" | "sm" | "md" | "lg";
  /** The top padding alone, when it differs from `pad`: `none` under a hero that already carries the space. TR: Yalnız üst pay, `pad`dan farklıysa: boşluğu zaten taşıyan bir açılışın altında `none`. */
  padTop?: "none" | "sm" | "md" | "lg";
  /** The bottom padding alone, when it differs from `pad`. TR: Yalnız alt pay, `pad`dan farklıysa. */
  padBottom?: "none" | "sm" | "md" | "lg";
  /** The column's width in pixels; the site's `--site-wrap` when it sets one. TR: Sütunun piksel genişliği; site `--site-wrap` veriyorsa o. */
  wrap?: number;
  /** An ink line where two sections meet: `true` or `top` above · `bottom` below · `both` above and below, a band. TR: İki bölümün birleştiği yerde mürekkep çizgi: `true` ya da `top` üstte · `bottom` altta · `both` üstte ve altta, bir bant. */
  divider?: boolean | "top" | "bottom" | "both";
  as?: "section" | "div" | "header" | "footer" | "article";
  /** The target of an in-page link. TR: Sayfa içi bir bağlantının hedefi. */
  id?: string;
  /** The region's name, when no heading names it. TR: Bölgenin adı, bir başlık adlandırmıyorsa. */
  "aria-label"?: string;
  /** The id of the heading that names the region. TR: Bölgeyi adlandıran başlığın id'si. */
  "aria-labelledby"?: string;
  /** Inline style for the ground only (a custom colour, a background image). TR: Yalnız zemin için satır içi stil (özel bir renk, bir arka plan görseli). */
  style?: CSSProperties;
  className?: string;
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const cizgi = divider === true ? "top" : divider || undefined;
  return (
    <Tag
      {...dataProps(rest)}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      style={style}
      data-ground={ground}
      data-pad-top={padTop ?? pad}
      data-pad-bottom={padBottom ?? pad}
      data-divider={cizgi}
      className={cn("tamga-site-section", className)}
    >
      <div className="tamga-site-section-inner" style={{ maxWidth: `var(--site-wrap, ${wrap}px)` }}>
        {children}
      </div>
    </Tag>
  );
}
