import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Testimonial · bir kişinin sözü: büyük bir açılış tırnağı, alıntı, altında kim olduğu (ad, unvan,
 * bir avatar ya da logo). Kenarlı ve sert gölgeli bir kart; `frame` kapalıyken bölümün içine yazı
 * gibi oturur. Üçlü dizilir ya da `size="lg"` ile tek başına bir bölüm olur.
 */
export function Testimonial({
  quote,
  name,
  role,
  avatar,
  logo,
  size = "md",
  frame = true,
  align = "start",
  className,
  ...rest
}: {
  /** The words, as said; a sentence or three. TR: Sözler, söylendiği gibi; bir üç cümle. */
  quote: ReactNode;
  /** Who said it. TR: Kim söyledi. */
  name: ReactNode;
  /** Their title or company, under the name. TR: Unvanı ya da şirketi, adın altında. */
  role?: ReactNode;
  /** Their picture, drawn in a tilted tile beside the name; an `Avatar` or an `<img>`. TR: Fotoğrafı, adın yanında eğik bir karoda; bir `Avatar` ya da `<img>`. */
  avatar?: ReactNode;
  /** Their company's mark, drawn as given at the card's foot; instead of or beside the avatar. TR: Şirketinin işareti, kartın dibinde verildiği gibi; avatarın yerine ya da yanında. */
  logo?: ReactNode;
  /** `md` one of a row of three · `lg` alone as a section, the quote at display size. TR: `md` üçlü bir sıranın biri · `lg` tek başına bir bölüm, alıntı başlık boyunda. */
  size?: "md" | "lg";
  /** An edge, a hard shadow and the card's corners; off, it sits in a section like text. TR: Kenar, sert gölge ve kart köşesi; kapalıyken bölümün içine yazı gibi oturur. */
  frame?: boolean;
  /** `start` in a row · `center` alone under a centred intro. TR: `start` bir sırada · `center` ortalı bir girişin altında tek başına. */
  align?: "start" | "center";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <figure
      {...dataProps(rest)}
      data-size={size}
      data-align={align}
      className={cn("tamga-site-quote", frame && "tamga-site-quote-frame", className)}
    >
      <span className="tamga-site-quote-mark" aria-hidden>
        &ldquo;
      </span>
      <blockquote className="tamga-site-quote-text">{quote}</blockquote>
      <figcaption className="tamga-site-quote-who">
        {avatar ? (
          <span className="tamga-site-quote-avatar" aria-hidden>
            {avatar}
          </span>
        ) : null}
        <span className="tamga-site-quote-adlar">
          <span className="tamga-site-quote-name">{name}</span>
          {role ? <span className="tamga-site-quote-role">{role}</span> : null}
        </span>
        {logo ? <span className="tamga-site-quote-logo">{logo}</span> : null}
      </figcaption>
    </figure>
  );
}
