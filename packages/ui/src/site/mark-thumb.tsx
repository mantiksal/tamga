"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * MarkThumb · küçük resimlerden birini seçmek: örnek bir ürün, bir sahne. Seçili olan işaret
 * renginde çerçeve alır ve oturur (ADR-0005, Yasa 2'nin site hâli). Görseli çağıran verir.
 */
export function MarkThumb({
  pressed,
  onSelect,
  label,
  className,
  children,
  ...rest
}: {
  /** Whether this one is chosen. TR: Seçili olan bu mu. */
  pressed: boolean;
  onSelect: () => void;
  /** The image's name for a screen reader (the image itself is decorative). TR: Görselin ekran okuyucudaki adı (görselin kendisi süs). */
  label: string;
  className?: string;
  /** The image, filling the square. TR: Kareyi dolduran görsel. */
  children: ReactNode;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <button
      {...dataProps(rest)}
      type="button"
      aria-pressed={pressed}
      aria-label={label}
      className={cn("tamga-site-thumb", className)}
      onClick={onSelect}
    >
      {children}
    </button>
  );
}
