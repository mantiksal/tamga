import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * River · bir sayfanın akışında görsel ve metin yan yana: bir tanıtım sayfasının omurgası, sağ
 * sol dönüşümlü dizilir. Görseli çağıran verir (bir fotoğraf, bir çıkartma, bir ekran); metin
 * başlık, bir iki cümle ve isteğe bağlı bir eylem. Telefonda görsel üstte, metin altta.
 */
export function River({
  media,
  eyebrow,
  title,
  text,
  action,
  align = "start",
  ratio = "half",
  ground = "page",
  frame = true,
  as: Baslik = "h2",
  className,
  ...rest
}: {
  /** The picture, a sticker, a screen: the caller's. TR: Fotoğraf, çıkartma, ekran: çağıranın. */
  media: ReactNode;
  /** A short monospaced line above the heading. TR: Başlığın üstünde kısa, eşaralıklı bir satır. */
  eyebrow?: ReactNode;
  title: ReactNode;
  /** A sentence or two under the heading. TR: Başlığın altında bir iki cümle. */
  text?: ReactNode;
  /** A link or a button after the text. TR: Metnin ardından bir bağlantı ya da düğme. */
  action?: ReactNode;
  /**
   * Which side the picture sits on, on a wide screen: `start` left · `end` right. Rivers on a
   * page alternate. TR: Geniş ekranda görselin durduğu taraf: `start` sol · `end` sağ. Bir
   * sayfadaki river'lar dönüşümlü dizilir.
   */
  align?: "start" | "end";
  /** `half` the two share the width · `wide` the picture takes the larger part. TR: `half` iki taraf eşit · `wide` görsel büyük payı alır. */
  ratio?: "half" | "wide";
  /** `page` the page's ground · `wash` the brand's wash, with an ink line above and below. TR: `page` sayfanın zemini · `wash` markanın yıkaması, üstte ve altta mürekkep çizgi. */
  ground?: "page" | "wash";
  /** The picture in a frame: edge, hard shadow, rounded corners. Off for a sticker. TR: Görsel çerçevede: kenar, sert gölge, yuvarlak köşe. Çıkartma için kapalı. */
  frame?: boolean;
  /** The heading level. TR: Başlık düzeyi. */
  as?: "h2" | "h3";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <section
      {...dataProps(rest)}
      data-align={align}
      data-ratio={ratio}
      data-ground={ground}
      className={cn("tamga-site-river", className)}
    >
      <div className="tamga-site-river-inner">
        <div className={cn("tamga-site-river-media", frame && "tamga-site-river-frame")}>{media}</div>
        <div className="tamga-site-river-copy">
          {eyebrow ? <span className="tamga-site-river-eyebrow">{eyebrow}</span> : null}
          <Baslik className="tamga-site-river-title">{title}</Baslik>
          {text ? <p className="tamga-site-river-text">{text}</p> : null}
          {action ? <div className="tamga-site-river-action">{action}</div> : null}
        </div>
      </div>
    </section>
  );
}
