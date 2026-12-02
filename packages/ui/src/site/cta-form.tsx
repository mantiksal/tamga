"use client";

import { useId, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * CTAForm · tek satırlık form: bir girdi ve bir düğme, altında bir not. Bülten, bekleme listesi,
 * "e-postanı bırak" bölümü. Girdi ve düğme aynı sırada, telefonda alt alta; gönderimin sonucu
 * (`status`) formun altında, ekran okuyucuya canlı bölgeyle. Gönderme çağıranın (`onSubmit`).
 */
export function CTAForm({
  label,
  input,
  action,
  note,
  status,
  align = "start",
  onSubmit,
  className,
  ...rest
}: {
  /** The input's name, shown over it. TR: Girdinin adı, üstünde görünür. */
  label: ReactNode;
  /** The input's own props: type, placeholder, value, onChange, required. TR: Girdinin kendi prop'ları: type, placeholder, value, onChange, required. */
  input: InputHTMLAttributes<HTMLInputElement>;
  /** The one button, a primary `Button` with `type="submit"`. TR: Tek düğme, `type="submit"` birincil bir `Button`. */
  action: ReactNode;
  /** A line under the row: what happens to the address, how often. TR: Sıranın altında bir satır: adrese ne olacağı, ne sıklıkta. */
  note?: ReactNode;
  /** What came of the submit, under the form and read aloud: `positive` done, `negative` something to fix. TR: Gönderimin sonucu, formun altında ve sesli okunur: `positive` oldu, `negative` düzeltilecek bir şey. */
  status?: { tone: "positive" | "negative"; text: ReactNode };
  /** `start` beside a left-aligned intro · `center` under a centred one. TR: `start` sola yaslı bir girişin yanında · `center` ortalı bir girişin altında. */
  align?: "start" | "center";
  /** The submit, already prevented. TR: Gönderim, varsayılanı engellenmiş hâliyle. */
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const id = useId();
  return (
    <form
      {...dataProps(rest)}
      data-align={align}
      className={cn("tamga-site-ctaform", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
    >
      <label htmlFor={id} className="tamga-site-ctaform-label">
        {label}
      </label>
      <div className="tamga-site-ctaform-row">
        <input id={id} type="email" className="tamga-site-ctaform-input" aria-describedby={note ? `${id}-not` : undefined} aria-invalid={status?.tone === "negative" || undefined} {...input} />
        {action}
      </div>
      {note ? (
        <p id={`${id}-not`} className="tamga-site-ctaform-note">
          {note}
        </p>
      ) : null}
      <p className="tamga-site-ctaform-status" data-tone={status?.tone} role="status" aria-live="polite">
        {status?.text}
      </p>
    </form>
  );
}
