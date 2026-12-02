"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Küçük masa: bir site bölümünü GERÇEK site genişliğinde kurup doküman sütununa sığacak kadar
 * küçültür. Site katmanı ölçülerini kaptan okuyor (`cqi`); 600 piksellik bir sütunda iki sütunlu
 * bir bölüm telefon düzenine düşüyor ve dokümanda hiç görünmüyordu. `zoom` kapsayıcı sorgusunu
 * etkilemez: iç genişlik CSS pikselinde `genislik` kalır, bölüm geniş ekran düzenini kurar.
 */
export function KucukMasa({ genislik = 1040, children }: { genislik?: number; children: ReactNode }) {
  const kap = useRef<HTMLDivElement>(null);
  const [olcek, setOlcek] = useState(1);
  useEffect(() => {
    const e = kap.current;
    if (!e) return;
    const olc = () => setOlcek(Math.min(1, e.clientWidth / genislik));
    olc();
    const g = new ResizeObserver(olc);
    g.observe(e);
    return () => g.disconnect();
  }, [genislik]);
  return (
    <div ref={kap} className="w-full">
      <div style={{ width: genislik, zoom: olcek } as CSSProperties}>{children}</div>
    </div>
  );
}
