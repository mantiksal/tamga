"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * MarkTabs · akranlar arasından bir seçim, site dilinde: seçili olan İŞARET RENGİYLE dolar ve
 * oturur (ADR-0005, Yasa 2'nin site hâli). İki kip: `controls` verilmezse bir seçim grubu
 * (radiogroup; sıralama, dil, tema), verilirse bir panelin sekmeleri (ARIA sekme kalıbı).
 */
export function MarkTabs<T extends string>({
  options,
  value,
  onChange,
  label,
  size = "base",
  look = "pill",
  controls,
  idPrefix,
  className,
  ...rest
}: {
  /** The choices; an icon may lead the label. TR: Seçenekler; etiketin başında ikon olabilir. */
  options: readonly ({ value: T; label: ReactNode } & Record<string, unknown>)[];
  value: T;
  onChange: (next: T) => void;
  /** The group's accessible name. TR: Grubun erişilebilir adı. */
  label: string;
  /**
   * `sm` is the strip of a site header (language, theme), `base` a sort or view switch above a
   * list. TR: `sm` bir site başlığının şeridi (dil, tema), `base` bir listenin üstündeki sıralama
   * ya da görünüm seçimi.
   */
  size?: "base" | "sm";
  /**
   * `pill` cells float inside a raised strip · `bar` cells are joined by ink rules and stretch to
   * the full width on a phone: a section's tabs over the panel they switch. TR: `pill` hücreler
   * kalkık bir şeridin içinde durur · `bar` hücreler mürekkep çizgiyle bitişik, telefonda tam
   * genişliğe yayılır: bir bölümün, değiştirdiği panelin üstündeki sekmeleri.
   */
  look?: "pill" | "bar";
  /**
   * The id of the panel these tabs switch. Given, the group becomes a `tablist` and each choice a
   * `tab` pointing at it; the panel itself is the caller's (`role="tabpanel"`). TR: Bu sekmelerin
   * değiştirdiği panelin kimliği. Verilirse grup `tablist`, her seçenek ona bağlı bir `tab` olur;
   * panelin kendisi çağıranın (`role="tabpanel"`).
   */
  controls?: string;
  /**
   * With `controls`: each tab's id is `${idPrefix}-${value}`, so the panel can name its tab in
   * `aria-labelledby`. TR: `controls` ile: her sekmenin kimliği `${idPrefix}-${value}`; panel
   * `aria-labelledby` ile sekmesini adlandırabilsin.
   */
  idPrefix?: string;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const sekme = controls !== undefined;
  /* Tab grubu bir kez geçer, oklar ve Home/End seçimi gezdirir (Segmented ile aynı sözleşme). */
  function oklar(e: KeyboardEvent<HTMLDivElement>) {
    const i = options.findIndex((o) => o.value === value);
    const n = options.length;
    const hedefi =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    const hedef = options[hedefi];
    if (!hedef) return;
    e.preventDefault();
    onChange(hedef.value);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-v="${hedef.value}"]`)?.focus();
  }
  return (
    <div
      {...dataProps(rest)}
      role={sekme ? "tablist" : "radiogroup"}
      aria-label={label}
      className={cn(
        "tamga-site-tabs",
        size === "sm" && "tamga-site-tabs-sm",
        look === "bar" && "tamga-site-tabs-bar",
        className,
      )}
      onKeyDown={oklar}
    >
      {options.map(({ value: v, label: etiket, ...kanca }) => {
        const secili = v === value;
        return (
          <button
            {...kanca}
            key={v}
            type="button"
            data-v={v}
            {...(sekme
              ? { role: "tab", "aria-selected": secili, "aria-controls": controls, id: idPrefix ? `${idPrefix}-${v}` : undefined }
              : { role: "radio", "aria-checked": secili })}
            tabIndex={secili ? 0 : -1}
            onClick={() => onChange(v)}
          >
            {etiket}
          </button>
        );
      })}
    </div>
  );
}
