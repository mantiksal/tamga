"use client";

import { useState } from "react";
import { CTAForm } from "tamga-ui/site";

/**
 * CTA form örneği: gönderim sahte; boş adres olumsuz, dolu adres olumlu sonuç yazar. Bileşenin
 * sonuç satırını ve geçersiz hâlini göstermek için.
 */
export function CTAFormOrnek({ labels, align = "start" }: { labels: { label: string; placeholder: string; button: string; note: string; ok: string; eksik: string }; align?: "start" | "center" }) {
  const [adres, setAdres] = useState("");
  const [sonuc, setSonuc] = useState<{ tone: "positive" | "negative"; text: string } | undefined>();
  return (
    <CTAForm
      align={align}
      label={labels.label}
      input={{ placeholder: labels.placeholder, value: adres, onChange: (e) => setAdres(e.target.value) }}
      note={labels.note}
      status={sonuc}
      action={
        <button type="submit" className="tamga-btn tamga-btn-primary">
          {labels.button}
        </button>
      }
      onSubmit={() => setSonuc(adres.includes("@") ? { tone: "positive", text: labels.ok } : { tone: "negative", text: labels.eksik })}
    />
  );
}
