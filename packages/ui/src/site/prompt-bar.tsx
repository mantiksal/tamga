"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * PromptBar · tek kutu: başta bir ikon, ortada yazı, sonda eylem; hepsi aynı çerçevede. Bir
 * sayfanın açılışında okurdan tek bir cümle isteyen yer (bir fikir, bir soru). Odaklanınca
 * gölgesi işaret rengine döner. Kutunun adı `label` ile; altına benzer sonuçlar `children` olur.
 */
export function PromptBar({
  label,
  icon,
  action,
  input,
  children,
  className,
  ...rest
}: {
  /** The input's accessible name. TR: Kutunun erişilebilir adı. */
  label: string;
  /** Leads the box, usually a search or pencil glyph. TR: Kutunun başında, genellikle arama ya da kalem glifi. */
  icon?: ReactNode;
  /** Trails the box: the one action, a primary `Button`. TR: Kutunun sonunda: tek eylem, birincil bir `Button`. */
  action?: ReactNode;
  /** The input's own props (value, onChange, placeholder). TR: Kutunun kendi prop'ları (value, onChange, placeholder). */
  input: InputHTMLAttributes<HTMLInputElement>;
  /** Under the box, inside the frame: matches, suggestions. TR: Kutunun altında, çerçevenin içinde: eşleşenler, öneriler. */
  children?: ReactNode;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div {...dataProps(rest)} className={cn("tamga-site-prompt", className)}>
      <div className="tamga-site-prompt-row">
        <label className="tamga-site-prompt-field">
          {icon}
          <span className="sr-only">{label}</span>
          <input type="text" autoComplete="off" {...input} />
        </label>
        {action}
      </div>
      {children ? <div className="tamga-site-prompt-more">{children}</div> : null}
    </div>
  );
}
