"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * ChoiceList · alt alta, ikonlu ve sayılı seçenekler: bir yan sütundaki kategori süzgeci gibi.
 * Seçili satır işaret rengiyle dolar ve oturur (ADR-0005); seçili satıra yeniden basmak seçimi
 * kaldırır (`null`). Yatay bir dizi gerekiyorsa `MarkChip`.
 */
export function ChoiceList<T extends string>({
  items,
  value,
  onChange,
  label,
  className,
  ...rest
}: {
  /** `media` leads the row (a `Tile`), `count` trails it. Anything else lands on the row's button. TR: `media` satırın başında (bir `Tile`), `count` sonunda. Geri kalanı satırın düğmesine iner. */
  items: readonly ({ value: T; label: string; media?: ReactNode; count?: number } & Record<string, unknown>)[];
  value: T | null;
  onChange: (next: T | null) => void;
  /** The list's accessible name. TR: Listenin erişilebilir adı. */
  label: string;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div {...dataProps(rest)} role="group" aria-label={label} className={cn("tamga-site-choices", className)}>
      {items.map(({ value: v, label: etiket, media, count, ...kanca }) => (
        <button
          {...kanca}
          key={v}
          type="button"
          aria-pressed={v === value}
          onClick={() => onChange(v === value ? null : v)}
        >
          {media}
          <span className="tamga-site-choices-label">{etiket}</span>
          {count !== undefined ? <span className="tamga-site-choices-n">{count}</span> : null}
        </button>
      ))}
    </div>
  );
}
