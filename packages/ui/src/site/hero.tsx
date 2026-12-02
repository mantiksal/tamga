import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Hero · bir sayfanın açılışı, marka zemininde: büyük başlık, açıklama ve sayfanın ana etkileşimi.
 * Başlık ölçüsü `--text-hero` (verilmezse akışkan bir varsayılan), açıklama marka zemininin
 * ikincil yazısında (`--color-accent-ink-soft`, palet üreticisi ölçer).
 */
export function Hero({
  eyebrow,
  title,
  lead,
  layout = "center",
  art,
  measure = 18,
  continues = false,
  className,
  children,
  ...rest
}: {
  /**
   * A short monospaced line above the heading, in the mark colour: "Mac · Windows · Linux". What
   * the page is before the heading says why. TR: Başlığın üstünde kısa, eşaralıklı bir satır, işaret
   * renginde: "Mac · Windows · Linux". Başlık nedenini söylemeden önce sayfanın ne olduğu.
   */
  eyebrow?: ReactNode;
  /** The page's one heading (h1). TR: Sayfanın tek başlığı (h1). */
  title: ReactNode;
  /** One or two sentences under it. TR: Altındaki bir iki cümle. */
  lead?: ReactNode;
  /**
   * `center` the heading centred, the page's main interaction below it · `split` the text on the left,
   * `art` on the right (stacked on a phone). TR: `center` başlık ortada, sayfanın ana etkileşimi
   * altında · `split` metin solda, `art` sağda (telefonda alt alta).
   */
  layout?: "center" | "split";
  /** With `split`: a mascot or a drawing. TR: `split` ile: bir maskot ya da çizim. */
  art?: ReactNode;
  /** The heading's line length in `ch`, so it breaks into balanced lines. TR: Başlığın satır uzunluğu (`ch`); dengeli satırlara bölünsün diye. */
  measure?: number;
  /** The band runs on into another brand-coloured part below (a sticky toolbar): no bottom edge, less space. TR: Bant altta marka renginde başka bir parçayla sürüyor (yapışkan bir araç çubuğu): alt kenar yok, boşluk az. */
  continues?: boolean;
  className?: string;
  /** With `center`: the main interaction under the text; with `split`: under the lead. TR: `center` ile metnin altındaki ana etkileşim; `split` ile açıklamanın altında. */
  children?: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const metin = (
    <div className="tamga-site-hero-copy">
      {eyebrow ? <span className="tamga-site-hero-eyebrow">{eyebrow}</span> : null}
      <h1 className="tamga-site-hero-title" style={{ "--hero-measure": `${measure}ch` } as CSSProperties}>
        {title}
      </h1>
      {lead ? <p className="tamga-site-hero-lead">{lead}</p> : null}
      {layout === "split" ? children : null}
    </div>
  );
  return (
    <section
      {...dataProps(rest)}
      data-layout={layout}
      className={cn("tamga-site-hero", continues && "tamga-site-hero-continues", className)}
    >
      <div className="tamga-site-hero-inner">
        {metin}
        {layout === "split" ? <div className="tamga-site-hero-art">{art}</div> : children}
      </div>
    </section>
  );
}
