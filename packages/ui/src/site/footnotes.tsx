import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Footnotes · sayfanın dibindeki dipnotlar: fiyat yıldızları, "bu sürümde", kaynak. Metindeki
 * işaret çağıranın yazdığı bir bağlantı (`<a href="#n1" className="tamga-site-footnote-ref">1</a>`);
 * burada her notun yanında metne geri dönen bir bağlantı var. Küçük, ince çizginin altında.
 */
export function Footnotes({
  items,
  title,
  labels,
  className,
  ...rest
}: {
  /**
   * The notes in order; `id` is what the reference in the text links to, `ref` the id of that
   * reference, for the way back. Anything else lands on the note. TR: Notlar sırayla; `id`
   * metindeki işaretin bağlandığı kimlik, `ref` o işaretin kimliği, geri dönüş için. Geri kalanı
   * nota iner.
   */
  items: readonly ({ id: string; text: ReactNode; ref?: string } & Record<string, unknown>)[];
  /** A small heading over the notes, "Notes"; the section's accessible name either way. TR: Notların üstünde küçük bir başlık, "Notlar"; her durumda bölümün erişilebilir adı. */
  title: string;
  labels: {
    /** The back link's accessible name, "Back to text". TR: Geri bağlantısının erişilebilir adı, "Metne dön". */
    back: string;
  };
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <section {...dataProps(rest)} aria-label={title} className={cn("tamga-site-footnotes", className)}>
      <span className="tamga-site-footnotes-title">{title}</span>
      <ol className="tamga-site-footnotes-list">
        {items.map(({ id, text, ref, ...kanca }) => (
          <li key={id} id={id} {...dataProps(kanca)}>
            <span>{text}</span>
            {ref ? (
              <a href={`#${ref}`} className="tamga-site-footnotes-back" aria-label={labels.back}>
                {"\u21A9\uFE0E"}
              </a>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
