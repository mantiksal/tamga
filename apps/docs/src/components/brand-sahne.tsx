"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { makeBrandPalette } from "tamga-ui/site";
import { MARKALAR } from "@/content/brand-markalar";

export type SahneLabels = { sahne: string; kum: string; mor: string };

/**
 * Brand örneğinin sahnesi: aynı bileşen iki örnek markada. Renkler elle yazılmıyor, üreticiden
 * (`makeBrandPalette`) geliyor: her örnek aynı zamanda üreticinin bir sınaması.
 *
 * Seçim doküman sitesinin kendi segmentiyle, brand'in `MarkTabs`ıyla değil: bu kontrol sitenin
 * kabuğuna ait, örneğe değil. Örneğin içinde brand bileşeni, çevresinde panel katmanının dili.
 */
export function BrandSahne({
  labels,
  children,
  align = "center",
  pad = "md",
}: {
  labels: SahneLabels;
  /** Her markada yeniden çizilir: içerik markanın adına göre değişebilir. */
  children: ReactNode | ((marka: "kum" | "mor") => ReactNode);
  align?: "center" | "start" | "stretch";
  /** `sm`: küçültülmüş bir masa (`KucukMasa`) için dar pay; her piksel masaya kalsın. */
  pad?: "md" | "sm";
}) {
  const [marka, setMarka] = useState<"kum" | "mor">("mor");
  /* Yalnız açık tema: örnek bir markanın koyu hâli sitenin koyu temasıyla karışmasın. */
  const renkler = useMemo(() => makeBrandPalette(MARKALAR[marka]).light, [marka]);
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="docs-seg self-start" role="radiogroup" aria-label={labels.sahne}>
        {(["kum", "mor"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={marka === m}
            className="docs-seg-btn"
            onClick={() => setMarka(m)}
          >
            {labels[m]}
          </button>
        ))}
      </div>
      <div
        data-marka={marka}
        className={`brand-sahne flex w-full flex-col gap-5 rounded-(--radius-card) border border-(--color-edge) ${pad === "sm" ? "p-3" : "p-6"}`}
        style={{
          ...(renkler as CSSProperties),
          alignItems: align === "center" ? "center" : align === "start" ? "flex-start" : "stretch",
        }}
      >
        {typeof children === "function" ? children(marka) : children}
      </div>
    </div>
  );
}
