"use client";

import { useMemo } from "react";
import { Select } from "./primitives.js";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * Yalnız saat: bir duvar saati, "HH:MM". Gün yok, dilim yok · bir mesai başlangıcı, bir odak
 * bloğunun bitişi. An gerekiyorsa `DateTimePicker`.
 *
 * TEK UZUN LİSTE DEĞİL, SAAT VE DAKİKA İKİ KUTU: 15 dakikalık bir gün 96 satır, ve kitin listesi
 * açılınca ilk seçeneğe odaklanıyor · 18:00 arayan kişi 00:00'dan kaydırıyordu. `DateTimePicker`'ın
 * saat satırının aynısı, ayrı bir kontrol fiziği yok. Tarayıcının `type="time"`ı yerine: Chrome
 * seçiciyi yalnız ikonla açıyor, Safari ve Firefox'ta seçici hiç yok.
 */

/** A wall-clock time, "HH:MM" in 24 hours, e.g. `09:30`. TR: Duvar saati, 24 saatlik "HH:MM", ör. `09:30`. */
export type TimeISO = string;

const p2 = (n: number) => String(n).padStart(2, "0");
const oku = (v: string | undefined): number | null => {
  const m = v ? /^([01]\d|2[0-3]):([0-5]\d)$/.exec(v) : null;
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
const yaz = (dk: number): TimeISO => `${p2(Math.floor(dk / 60))}:${p2(dk % 60)}`;

export function TimeField({
  id,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  locale,
  value,
  onChange,
  step = 15,
  min,
  max,
  labels,
  invalid = false,
  disabled = false,
  className,
  ...rest
}: {
  /** Reaches the hour box, so `Field htmlFor` can bind. TR: Saat kutusuna iner, `Field htmlFor` bağlanabilir. */
  id?: string;
  /** The group's accessible name when no visible label is bound to it. TR: Bağlı görünür bir etiket yoksa grubun erişilebilir adı. */
  "aria-label"?: string;
  /** What `Field` wires for its note; lands on every box. TR: `Field`in not için bağladığı; her kutuya iner. */
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  /** 12 or 24 hours is the locale's call, read from `Intl`. TR: 12 ya da 24 saat yerelin kararı, `Intl`den okunur. */
  locale: string;
  /**
   * `HH:MM`. Anything else reads as empty. A minute off the grid (`09:07`) is shown as it is,
   * added to the options rather than rounded: the field never lies about a stored value. TR:
   * `HH:MM`. Başka biçim boş sayılır. Izgara dışı dakika (`09:07`) olduğu gibi gösterilir,
   * yuvarlanmak yerine seçeneklere eklenir: alan kayıtlı değeri hiç yalanlamaz.
   */
  value?: TimeISO;
  /**
   * Fires with `HH:MM`, always inside `[min, max]`. Picking an hour on an empty field takes that
   * hour's first valid minute. TR: `HH:MM` verir, hep `[min, max]` içinde. Boş alanda saat seçmek
   * o saatin ilk geçerli dakikasını alır.
   */
  onChange?: (next: TimeISO) => void;
  /**
   * Minute options come every N minutes; 15 by default. Below 1, or not a number, reads as 1.
   * TR: Dakika seçenekleri N dakikada bir; varsayılan 15. 1'in altı ya da sayı olmayan 1 sayılır.
   */
  step?: number;
  /**
   * The earliest time offered, `HH:MM`, inclusive. Earlier hours and minutes are not offered, and
   * an hour change that would fall before it is clamped to it. TR: Sunulan en erken saat, `HH:MM`,
   * dahil. Öncesi sunulmaz; öncesine düşecek bir saat değişimi ona kısılır.
   */
  min?: TimeISO;
  /** The latest time offered, inclusive; the mirror of `min`. TR: Sunulan en geç saat, dahil; `min`in aynası. */
  max?: TimeISO;
  labels: {
    /** Accessible name and placeholder of the hour box. TR: Saat kutusunun erişilebilir adı ve yer tutucusu. */
    hour: string;
    /** Accessible name and placeholder of the minute box. TR: Dakika kutusunun erişilebilir adı ve yer tutucusu. */
    minute: string;
    /** Accessible name of the AM/PM box; shown only in 12-hour locales. TR: Öğle öncesi/sonrası kutusunun adı; yalnız 12 saatlik yerellerde. */
    period: string;
    /** The AM/PM words when `Intl` has none for the locale. TR: Yerel için `Intl` vermezse öğle sözcükleri. */
    am?: string;
    pm?: string;
  };
  /** Marks every box invalid (`aria-invalid`), like `Input`. TR: Her kutuyu geçersiz işaretler (`aria-invalid`), `Input` gibi. */
  invalid?: boolean;
  disabled?: boolean;
  /** Width and place are the caller's; the boxes share it. TR: Genişlik ve yer çağıranın; kutular paylaşır. */
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const adim = Math.max(1, Math.floor(step) || 1);
  const deger = oku(value);
  const alt = oku(min) ?? 0;
  const ust = oku(max) ?? 23 * 60 + 59;
  const saat = deger === null ? null : Math.floor(deger / 60);
  const dakika = deger === null ? null : deger % 60;

  /* Izgara: adımın katları + kayıtlı değerin ızgara dışı dakikası. */
  const izgara = useMemo(() => {
    const d = new Set<number>();
    for (let m = 0; m < 60; m += adim) d.add(m);
    if (dakika !== null) d.add(dakika);
    return [...d].sort((a, b) => a - b);
  }, [adim, dakika]);
  const gecerli = (h: number, m: number) => h * 60 + m >= alt && h * 60 + m <= ust;
  /* Kayıtlı değer aralık dışında kalsa da kutuda görünür: alan hep bir seçeneği gösteriyor. */
  const saatler = Array.from({ length: 24 }, (_, h) => h).filter((h) => h === saat || izgara.some((m) => gecerli(h, m)));
  const dakikalar = izgara.filter((m) => (saat === null ? false : m === dakika || gecerli(saat, m)));

  /* Saat değişince dakika korunur; o saatte geçerli değilse en yakın geçerli dakikaya kısılır. */
  const saatSec = (h: number) => {
    const aday = izgara.filter((m) => gecerli(h, m));
    if (aday.length === 0) return;
    const hedef = dakika ?? aday[0]!;
    const m = aday.reduce((a, b) => (Math.abs(b - hedef) < Math.abs(a - hedef) ? b : a));
    onChange?.(yaz(h * 60 + m));
  };

  const onIki = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12 === true;
  const donem = useMemo(() => {
    if (!onIki) return null;
    const ad = (h: number) =>
      new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" })
        .formatToParts(new Date(Date.UTC(2024, 0, 1, h)))
        .find((p) => p.type === "dayPeriod")?.value;
    const am = ad(9) ?? labels.am;
    const pm = ad(21) ?? labels.pm;
    return am && pm ? { am, pm } : null;
  }, [locale, onIki, labels.am, labels.pm]);
  const saatEtiketi = (h: number) => (donem ? String(h % 12 === 0 ? 12 : h % 12) : p2(h));
  /* 12 saatte saat kutusu yalnız seçili yarımı gösterir; yarım değişimi ayrı kutuda. */
  const gorunenSaatler = donem && saat !== null ? saatler.filter((h) => (saat < 12 ? h < 12 : h >= 12)) : saatler;
  const gecersiz = invalid || ariaInvalid;

  return (
    <div
      {...dataProps(rest)}
      role="group"
      aria-label={ariaLabel}
      className={cn("flex w-56 items-center gap-2", className)}
    >
      {/* `w-0 flex-1`: Select'in kendi `w-56`sı satıra genişlik katmasın, kutular payı bölüşsün. */}
      <Select
        id={id}
        aria-label={labels.hour}
        aria-describedby={ariaDescribedby}
        aria-invalid={gecersiz || undefined}
        placeholder={labels.hour}
        className="w-0 min-w-0 flex-1"
        disabled={disabled}
        value={saat === null ? "" : String(saat)}
        set={saat !== null}
        onChange={(v) => saatSec(Number(v))}
        options={gorunenSaatler.map((h) => ({ value: String(h), label: saatEtiketi(h) }))}
      />
      <span aria-hidden className="font-bold text-ink-faint">:</span>
      {/* Saat seçilmeden dakika kapalı: dakika seçmek bir saat uydurmasın. */}
      <Select
        aria-label={labels.minute}
        aria-describedby={ariaDescribedby}
        aria-invalid={gecersiz || undefined}
        placeholder={labels.minute}
        className="w-0 min-w-0 flex-1"
        disabled={disabled || saat === null}
        value={dakika === null ? "" : String(dakika)}
        set={dakika !== null}
        onChange={(v) => saat !== null && onChange?.(yaz(saat * 60 + Number(v)))}
        options={dakikalar.map((m) => ({ value: String(m), label: p2(m) }))}
      />
      {donem ? (
        <Select
          aria-label={labels.period}
          aria-describedby={ariaDescribedby}
          aria-invalid={gecersiz || undefined}
          placeholder={labels.period}
          className="w-0 min-w-0 flex-1"
          disabled={disabled || saat === null}
          value={saat === null ? "" : saat < 12 ? "am" : "pm"}
          set={saat !== null}
          onChange={(v) => saat !== null && saatSec(v === "am" ? saat % 12 : (saat % 12) + 12)}
          options={[{ value: "am", label: donem.am }, { value: "pm", label: donem.pm }]}
        />
      ) : null}
    </div>
  );
}
