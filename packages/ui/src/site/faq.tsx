"use client";

import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * FAQ · sık sorulan sorular, bir sohbet gibi: solda numaralı soru kartları, sağda bir pencere;
 * seçilen soru pencerede bir balon olur, cevabı karşısına gelir, yanında konuşan (maskot ya da
 * kişi). Dar ekranda pencere yok: kartlar akordeon, cevap kartın altında aynı balonla.
 *
 * Cevap bir dizgeyse YAZILIR (harf harf, bir sohbet gibi); seçim kullanıcının eylemi olduğu için
 * bu hareket ADR-0005 Karar 4'e uyar ve hareketi azaltan ayarda hiç oynamaz, cevap bir kerede gelir.
 */
const YAZMA_MS = 16;

export function FAQ({
  title,
  lead,
  items,
  labels,
  avatar,
  open = 0,
  typing = true,
  as: Baslik = "h2",
  className,
  ...rest
}: {
  /** The section's heading, centred above the chat; omit when a `SectionIntro` stands above. TR: Bölümün başlığı, sohbetin üstünde ortalı; üstte bir `SectionIntro` duruyorsa verilmez. */
  title?: ReactNode;
  /** A sentence under the heading. TR: Başlığın altında bir cümle. */
  lead?: ReactNode;
  /** The questions in the order they are read; a string answer is typed out, any other node is shown at once. Anything else lands on the question's button. TR: Sorular, okunacakları sırayla; dizge bir cevap yazılır, başka bir düğüm bir kerede gelir. Geri kalanı sorunun düğmesine iner. */
  items: readonly ({ question: ReactNode; answer: ReactNode } & Record<string, unknown>)[];
  labels: {
    /** The list's accessible name. TR: Listenin erişilebilir adı. */
    list: string;
    /** The window's title, in the bar above the chat, like "Chat with Ada". TR: Pencerenin başlığı, sohbetin üstündeki şeritte, "Ada ile sohbet" gibi. */
    window?: ReactNode;
    /** A short status beside the title, with a dot before it, like "offline, but here". TR: Başlığın yanında kısa bir durum, önünde bir nokta, "çevrimdışı, ama burada" gibi. */
    status?: ReactNode;
  };
  /** Who answers: a mascot or a person, drawn in a tilted tile beside the answer. TR: Cevaplayan: bir maskot ya da kişi, cevabın yanında eğik bir karoda. */
  avatar?: ReactNode;
  /** The index of the question open at first paint. TR: İlk çizimde açık duran sorunun sırası. */
  open?: number;
  /** A string answer is typed out letter by letter; off, it comes at once. TR: Dizge cevap harf harf yazılır; kapalıyken bir kerede gelir. */
  typing?: boolean;
  /** The heading level. TR: Başlık düzeyi. */
  as?: "h2" | "h3";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const kok = useId();
  const [secili, setSecili] = useState(Math.min(Math.max(open, 0), Math.max(items.length - 1, 0)));
  const aktif = items[secili];
  const cevap = aktif?.answer;
  const yazilir = typing && typeof cevap === "string";
  const [yazilan, setYazilan] = useState(yazilir ? 0 : Infinity);

  /* YAZMA SEÇİMLE BAŞLAR, azaltılmış harekette hiç: `matchMedia` yalnız tarayıcıda. */
  useEffect(() => {
    if (!yazilir) {
      setYazilan(Infinity);
      return;
    }
    const azalt = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (azalt) {
      setYazilan(Infinity);
      return;
    }
    setYazilan(0);
    const toplam = (cevap as string).length;
    const z = setInterval(() => {
      setYazilan((n) => {
        if (n + 1 >= toplam) clearInterval(z);
        return n + 1;
      });
    }, YAZMA_MS);
    return () => clearInterval(z);
  }, [secili, cevap, yazilir]);

  const yaziyor = yazilir && yazilan < (cevap as string).length;
  const gorunenCevap = yazilir ? (cevap as string).slice(0, yazilan) : cevap;

  /* Sekme listesi gerçekten sekme listesi: tek sekme durağı, oklar seçimi taşır. */
  const oklar = (e: KeyboardEvent<HTMLDivElement>) => {
    const yon = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!yon) return;
    e.preventDefault();
    const sonraki = (secili + yon + items.length) % items.length;
    setSecili(sonraki);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-sira="${sonraki}"]`)?.focus();
  };

  const kart = (i: number, soru: ReactNode, kanca: Record<string, unknown>, rol: "tab" | "accordion") => (
    <button
      {...dataProps(kanca)}
      key={i}
      type="button"
      data-sira={i}
      className="tamga-site-faq-kart"
      aria-current={i === secili ? "true" : undefined}
      {...(rol === "tab"
        ? { role: "tab", "aria-selected": i === secili, "aria-controls": `${kok}-pencere`, tabIndex: i === secili ? 0 : -1 }
        : { "aria-expanded": i === secili, "aria-controls": `${kok}-c${i}` })}
      onClick={() => setSecili(i)}
    >
      <span className="tamga-site-faq-no">{i + 1}</span>
      <span>{soru}</span>
    </button>
  );

  const konusan = (metin: ReactNode, yaziyorMu: boolean) => (
    <div className="tamga-site-faq-cevap">
      {avatar ? (
        <span className="tamga-site-faq-avatar" aria-hidden>
          {avatar}
        </span>
      ) : null}
      <div className="tamga-site-faq-balon tamga-site-faq-balon-cevap">
        {metin}
        {yaziyorMu ? <span className="tamga-site-faq-imlec" aria-hidden /> : null}
      </div>
    </div>
  );

  return (
    <section {...dataProps(rest)} className={cn("tamga-site-faq", className)}>
      {title ? (
        <div className="tamga-site-faq-head">
          <Baslik className="tamga-site-faq-title">{title}</Baslik>
          {lead ? <p className="tamga-site-faq-lead">{lead}</p> : null}
        </div>
      ) : null}

      {/* GENİŞ: sol liste, sağ pencere. Pencere tek; seçilen soru oraya gelir. */}
      <div className="tamga-site-faq-masa">
        <div className="tamga-site-faq-liste" role="tablist" aria-label={labels.list} onKeyDown={oklar}>
          {items.map(({ question, answer: _a, ...kanca }, i) => kart(i, question, kanca, "tab"))}
        </div>
        <div className="tamga-site-faq-pencere" id={`${kok}-pencere`} role="tabpanel" aria-live="polite">
          {labels.window || labels.status ? (
            <div className="tamga-site-faq-serit">
              <span>{labels.window}</span>
              {labels.status ? (
                <span className="tamga-site-faq-durum">
                  <i aria-hidden />
                  {labels.status}
                </span>
              ) : null}
            </div>
          ) : null}
          <div className="tamga-site-faq-sohbet">
            <div className="tamga-site-faq-balon tamga-site-faq-balon-soru">{aktif?.question}</div>
            {konusan(gorunenCevap, yaziyor)}
          </div>
        </div>
      </div>

      {/* DAR: akordeon; cevap seçili kartın altında, aynı balonla. */}
      <div className="tamga-site-faq-yigin" aria-label={labels.list}>
        {items.map(({ question, answer, ...kanca }, i) => (
          <div key={i} className="tamga-site-faq-satir">
            {kart(i, question, kanca, "accordion")}
            <div id={`${kok}-c${i}`} hidden={i !== secili}>
              {i === secili ? konusan(gorunenCevap, yaziyor) : answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
