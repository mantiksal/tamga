import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Prose · yazılmış metnin gövdesi: bir yenilik notu, bir blog yazısı, bir yasal sayfa. İçindeki
 * başlık, paragraf, liste, alıntı, bağlantı ve kodu kitin ölçüsüyle giydirir; madde imi küçük
 * kare (daire yok). Metin editörden ya da Markdown'dan gelir, bileşen ona dokunmaz. Biçim yalnız
 * doğrudan çocuklara iner (içeri konan bir bileşene karışmasın diye); bir HTML dizgesi `html` ile
 * verilir ki elemanları doğrudan çocuk olsun, tek bir `div`e basılıp biçimsiz kalmasın.
 */
export function Prose({
  size = "md",
  measure = 68,
  html,
  className,
  children,
  ...rest
}: {
  /** `md` a note or a changelog entry · `lg` an article read on its own. TR: `md` bir not ya da yenilik kaydı · `lg` tek başına okunan bir yazı. */
  size?: "md" | "lg";
  /** The line length in `ch`; 0 for no limit, inside a column that already has one. TR: Satır uzunluğu (`ch`); zaten sütunu olan bir yerde 0, sınırsız. */
  measure?: number;
  /**
   * The content as an HTML string from an editor or Markdown, already sanitised by the caller: its
   * elements become the body's direct children, so they take the style. With `html`, `children` is
   * not drawn. TR: İçerik, editörden ya da Markdown'dan gelen ve çağıranın temizlediği bir HTML
   * dizgesi: elemanları gövdenin doğrudan çocuğu olur, biçimi alır. `html` varken `children` çizilmez.
   */
  html?: string;
  className?: string;
  /** The content, as HTML elements: headings, paragraphs, lists, quotes, links, code. TR: İçerik, HTML elemanları olarak: başlık, paragraf, liste, alıntı, bağlantı, kod. */
  children?: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div
      {...dataProps(rest)}
      data-size={size}
      className={cn("tamga-site-prose", className)}
      style={measure > 0 ? { maxWidth: `${measure}ch` } : undefined}
      {...(html !== undefined ? { dangerouslySetInnerHTML: { __html: html } } : { children })}
    />
  );
}
