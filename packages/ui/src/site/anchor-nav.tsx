"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * AnchorNav · uzun bir sayfanın bölümlerine atlayan yapışkan şerit: solda sayfanın adı, ortada
 * bölüm bağlantıları, sonda bir eylem. Görünen bölümün bağlantısı işaret rengiyle dolar ve oturur
 * (ADR-0005 Karar 3: seçim dolar, hareket etmez). Görünen bölüm şeridin altını geçen son bölüm;
 * tıklama yalnız hedefin kabını kaydırır. Betik yoksa bağlantılar tarayıcının çıpasıyla çalışır.
 */
export function AnchorNav({
  label,
  title,
  items,
  action,
  sticky = true,
  offset = 0,
  className,
  ...rest
}: {
  /** The nav's accessible name, "On this page". TR: Gezinmenin erişilebilir adı, "Bu sayfada". */
  label: string;
  /** The page's name at the start, a short word or a logo. TR: Başta sayfanın adı, kısa bir sözcük ya da logo. */
  title?: ReactNode;
  /** The sections, in page order; `href` is the section's `#id`. Anything else lands on the link. TR: Bölümler, sayfa sırasıyla; `href` bölümün `#id`si. Geri kalanı bağlantıya iner. */
  items: readonly ({ href: string; label: ReactNode } & Record<string, unknown>)[];
  /** One action at the end, the page's main button. TR: Sonda tek eylem, sayfanın ana düğmesi. */
  action?: ReactNode;
  /** Sticks to the top of the viewport while the page scrolls. TR: Sayfa kayarken üstte yapışık kalır. */
  sticky?: boolean;
  /** Pixels from the top it sticks at, the site header's height when that is sticky too. TR: Yapıştığı yerin üstten pikseli; site başlığı da yapışıksa onun boyu. */
  offset?: number;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const [gorunen, setGorunen] = useState<string | null>(null);
  const kok = useRef<HTMLElement>(null);

  /* Hedefin kaydığı kap: taşan ilk ata; yoksa sayfa (null). */
  const kapBul = (el: HTMLElement): HTMLElement | null => {
    let kap = el.parentElement;
    while (kap && kap !== document.body) {
      const st = getComputedStyle(kap);
      if (/(auto|scroll)/.test(st.overflowY) && kap.scrollHeight > kap.clientHeight) return kap;
      kap = kap.parentElement;
    }
    return null;
  };

  /* Görünen bölüm: şeridin alt kenarını geçen SON bölüm; hiçbiri geçmediyse ilki. Kaydırma
     olayı yakalama evresinde dinleniyor ki iç kaydırma kutuları da sayılsın. */
  useEffect(() => {
    const hedefler = () => items.map((s) => ({ href: s.href, el: document.getElementById(s.href.replace(/^#/, "")) })).filter((h) => h.el);
    const olc = () => {
      const nav = kok.current;
      if (!nav) return;
      const liste = hedefler();
      if (liste.length === 0) return;
      /* Tıklama hedefi şeridin 8px altına getirir; çizgi 12px'te ki yuvarlama hedefi geri düşürmesin. */
      const cizgi = nav.getBoundingClientRect().bottom + 12;
      let son: string | null = null;
      for (const h of liste) if (h.el!.getBoundingClientRect().top <= cizgi) son = h.href;
      /* Kap dibe dayandıysa son bölüm: kısa bir son bölüm şeridin altına hiç gelemiyordu. */
      const kap = kapBul(liste[0]!.el!);
      const dipte = kap
        ? kap.scrollTop + kap.clientHeight >= kap.scrollHeight - 2
        : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setGorunen(dipte ? liste[liste.length - 1]!.href : (son ?? liste[0]!.href));
    };
    olc();
    document.addEventListener("scroll", olc, { capture: true, passive: true });
    window.addEventListener("resize", olc);
    return () => {
      document.removeEventListener("scroll", olc, { capture: true });
      window.removeEventListener("resize", olc);
    };
  }, [items]);

  /* Tıklama yalnız hedefin kaydığı kabı kaydırır (sayfa ya da bir kutu), hedef şeridin altına
     gelir; tarayıcının çıpası bütün ataları kaydırıp hedefi şeridin arkasına saklıyordu. */
  const git = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const hedef = document.getElementById(href.replace(/^#/, ""));
    const nav = kok.current;
    if (!hedef || !nav) return;
    e.preventDefault();
    const kap = kapBul(hedef);
    const azalt = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const davranis: ScrollBehavior = azalt ? "auto" : "smooth";
    const pay = nav.getBoundingClientRect().height + 8;
    if (kap) {
      /* Ekran ölçüsü ile kaydırma ölçüsü ayrışabilir (`zoom`lu bir kap): oran kabın kendisinden. */
      const olcek = kap.getBoundingClientRect().height / kap.clientHeight || 1;
      kap.scrollTo({ top: (hedef.getBoundingClientRect().top - kap.getBoundingClientRect().top - pay) / olcek + kap.scrollTop, behavior: davranis });
    } else {
      window.scrollTo({ top: hedef.getBoundingClientRect().top + window.scrollY - offset - pay, behavior: davranis });
    }
    history.replaceState(null, "", href);
    setGorunen(href);
  };

  return (
    <nav
      {...dataProps(rest)}
      ref={kok}
      aria-label={label}
      data-sticky={sticky || undefined}
      className={cn("tamga-site-anchors", className)}
      style={sticky ? { top: offset } : undefined}
    >
      <div className="tamga-site-anchors-inner">
        {title ? <span className="tamga-site-anchors-title">{title}</span> : null}
        <ul className="tamga-site-anchors-list">
          {items.map(({ href, label: ad, ...kanca }) => (
            <li key={href}>
              <a {...dataProps(kanca)} href={href} className="tamga-site-anchors-link" aria-current={gorunen === href ? "true" : undefined} onClick={(e) => git(e, href)}>
                {ad}
              </a>
            </li>
          ))}
        </ul>
        {action ? <div className="tamga-site-anchors-action">{action}</div> : null}
      </div>
    </nav>
  );
}
