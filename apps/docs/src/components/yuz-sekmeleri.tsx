"use client";

import { useMemo, type CSSProperties, type ReactNode } from "react";
import { Icon, Tabs } from "tamga-ui";
import type { ComponentProps } from "react";
import { makePalette } from "tamga-ui/palette";
import { useMarkaRengi } from "@/components/marka-rengi";

export type Yuz = "urun" | "site";

/**
 * İki yüzün klasör sekmesi: ürün arayüzü ve web sitesi. Ana sayfa aynı anahtarı üç yerde
 * kullanıyor (önizleme, masa, kurulum); markup tek yerde dursun ki biri değişince üçü de değişsin.
 * Renk şeritten: aktif sekmenin üst kenarı ve ikon karosu marka renginde.
 */
export function YuzSekmeleri({
  label,
  value,
  onChange,
  items,
}: {
  label: string;
  value: Yuz;
  onChange: (v: Yuz) => void;
  items: readonly { value: Yuz; icon: ComponentProps<typeof Icon>["icon"]; label: ReactNode; count?: number }[];
}) {
  const [renk] = useMarkaRengi();
  /* İkonun mürekkebi paletten: düğmenin üstündeki yazıyla aynı ölçülmüş renk. */
  const p = useMemo(() => makePalette(renk).light, [renk]);
  return (
    <div className="yuz-sekmeleri yuz-sekmeleri-masa" style={{ "--sekme-renk": renk } as CSSProperties}>
      <Tabs
        look="folder"
        label={label}
        value={value}
        onChange={(v) => onChange(v as Yuz)}
        items={items.map((s) => ({
          value: s.value,
          icon: (
            <span className="canli-sekme-karo" style={value === s.value ? { background: p.accent, color: p.accentInk } : { background: p.accentBg }}>
              <Icon icon={s.icon} size="sm" weight="bold" />
            </span>
          ),
          label: (
            <span className="canli-sekme-etiket">
              <strong>{s.label}</strong>
              {s.count !== undefined ? <code>{s.count}</code> : null}
            </span>
          ),
        }))}
      />
    </div>
  );
}
