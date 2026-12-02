"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { dataProps } from "../lib/data-props.js";
import { cn } from "../lib/cn.js";
import { Icon } from "./icon.js";
import { Drag } from "./icons.js";

type Yerlesim = Record<string, string[]>;

/**
 * Sütunlu pano · kart hem sütun içinde sıralanır hem sütunlar arasında taşınır.
 *
 * SortableList'in kardeşi: aynı tutamak, aynı yükselen satır, aynı duyurular; üstüne sütun.
 * Klavyede yukarı/aşağı sıra, sağ/sol sütun. Hangi sütuna geçişin onay isteyeceği ürünün:
 * pano kontrollü, `onMove` uygulanmazsa kart bıraktığı an eski yerine döner.
 */
export function SortableBoard<T extends { key: string }>({
  columns,
  onMove,
  renderItem,
  renderColumn,
  itemLabel,
  labels,
  empty,
  disabled = false,
  className,
  ...rest
}: {
  /** The columns, in order, each with its cards. A card's `data-*` keys land on its row. TR: Sütunlar sırayla, her biri kartlarıyla. Kartın `data-*` anahtarları kendi satırına iner. */
  columns: readonly { key: string; label: string; items: readonly (T & Record<string, unknown>)[] }[];
  /**
   * Fires once, on drop, when the card's place changed: its column before and after, and the
   * target column's keys in their new order. TR: Bırakınca bir kez, kartın yeri değiştiyse:
   * önceki ve sonraki sütunu, hedef sütunun anahtarları yeni sırada.
   */
  onMove: (move: { key: string; from: string; to: string; order: string[] }) => void;
  /** Draws one card; `handle` is the grip, put it where the card starts. TR: Bir kartı çizer; `handle` tutamak, kartın başına koyun. */
  renderItem: (item: T, row: { handle: ReactNode; dragging: boolean }) => ReactNode;
  /**
   * Wraps one column: its head and its `list`. `count` follows the card while it moves.
   * TR: Bir sütunu sarar: başlığı ve `list`. `count` kart taşınırken onu izler.
   */
  renderColumn: (column: { key: string; label: string; count: number }, list: ReactNode) => ReactNode;
  /** The card's name, as the announcements and the grip say it. TR: Kartın adı; duyurular ve tutamak onu söylüyor. */
  itemLabel: (item: T) => string;
  /** Every sentence is the caller's; `position` counts from 1 inside the column. TR: Her cümle çağıranın; `position` sütunun içinde 1'den sayar. */
  labels: {
    /** The grip's accessible name: "Move Dark mode". TR: Tutamağın erişilebilir adı: "Koyu temayı taşı". */
    handle: (name: string) => string;
    /** How to use the grip, read once with it. TR: Tutamağın kullanımı, onunla bir kez okunur. */
    instructions: string;
    picked: (name: string, column: string, position: number, total: number) => string;
    moved: (name: string, column: string, position: number, total: number) => string;
    dropped: (name: string, column: string, position: number, total: number) => string;
    cancelled: (name: string) => string;
  };
  /** Shown inside an empty column; the column stays a place to drop. TR: Boş sütunun içinde görünür; sütun bırakılacak bir yer olarak kalır. */
  empty?: ReactNode;
  /** Cards are drawn, nothing moves; the grips are gone. TR: Kartlar çiziliyor, hiçbir şey taşınmıyor; tutamaklar yok. */
  disabled?: boolean;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  /* TAŞIMA SÜRERKEN YERLEŞİM YERELDE, bırakınca çağırana gidiyor (SortableList gibi). */
  const [taslak, setTaslak] = useState<Yerlesim | null>(null);
  const [tutulan, setTutulan] = useState<string | null>(null);
  const [duyuru, setDuyuru] = useState("");
  const ilk = useRef<Yerlesim>({});
  const satirlar = useRef(new Map<string, HTMLLIElement>());
  const sutunlar = useRef(new Map<string, HTMLDivElement>());
  const tutamaklar = useRef(new Map<string, HTMLButtonElement>());
  const surukleme = useRef(false);
  const talimatId = useId();

  const kaynak = (): Yerlesim => Object.fromEntries(columns.map((c) => [c.key, c.items.map((i) => i.key)]));
  const yerlesim = taslak ?? kaynak();
  const bul = (key: string) => columns.flatMap((c) => c.items).find((i) => i.key === key)!;
  const ad = (key: string) => itemLabel(bul(key));
  const sutunu = (y: Yerlesim, key: string) => Object.keys(y).find((c) => y[c]!.includes(key))!;
  const etiket = (col: string) => columns.find((c) => c.key === col)!.label;
  const yer = (y: Yerlesim, key: string) => {
    const col = sutunu(y, key);
    return [etiket(col), y[col]!.indexOf(key) + 1, y[col]!.length] as const;
  };

  const tut = (key: string) => {
    ilk.current = kaynak();
    setTaslak(ilk.current);
    setTutulan(key);
    setDuyuru(labels.picked(ad(key), ...yer(ilk.current, key)));
  };
  const tasi = (key: string, hedef: string, index: number) => {
    const simdi: Yerlesim = Object.fromEntries(Object.entries(yerlesim).map(([c, ks]) => [c, ks.filter((k) => k !== key)]));
    const liste = simdi[hedef]!;
    liste.splice(Math.max(0, Math.min(index, liste.length)), 0, key);
    if (JSON.stringify(simdi) === JSON.stringify(yerlesim)) return;
    setTaslak(simdi);
    setDuyuru(labels.moved(ad(key), ...yer(simdi, key)));
  };
  const birak = () => {
    if (!tutulan) return;
    const key = tutulan;
    const from = sutunu(ilk.current, key);
    const to = sutunu(yerlesim, key);
    setDuyuru(labels.dropped(ad(key), ...yer(yerlesim, key)));
    setTutulan(null);
    setTaslak(null);
    if (from !== to || yerlesim[to]!.join() !== ilk.current[to]!.join()) onMove({ key, from, to, order: yerlesim[to]! });
  };
  const vazgec = () => {
    if (!tutulan) return;
    setDuyuru(labels.cancelled(ad(tutulan)));
    setTutulan(null);
    setTaslak(null);
  };

  /* İşaretçinin altındaki sütun ve yer: sütun yatayda, yer o sütunda ortası işaretçinin üstünde
     kalan kart sayısı. İşaretçi iki sütunun arasındaysa en yakın sütun. */
  const nereye = (key: string, x: number, y: number) => {
    let hedef = Object.keys(yerlesim)[0]!;
    let uzak = Infinity;
    for (const [col, el] of sutunlar.current) {
      const r = el.getBoundingClientRect();
      const d = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
      if (d < uzak) {
        uzak = d;
        hedef = col;
      }
    }
    const index = yerlesim[hedef]!.filter((k) => {
      if (k === key) return false;
      const r = satirlar.current.get(k)?.getBoundingClientRect();
      return r ? r.top + r.height / 2 < y : false;
    }).length;
    return [hedef, index] as const;
  };

  /* İşaretçiyle sürüklerken hareket ve bırakma PENCEREDEN dinleniyor: kart sütun değiştirince
     React satırı başka bir listeye kuruyor, tutamağa bağlı bir yakalama orada kopardı. Ref,
     dinleyicinin her an son render'ı görmesi için. */
  const son = useRef({ tasi, birak, vazgec, nereye, tutulan });
  son.current = { tasi, birak, vazgec, nereye, tutulan };
  const surukle = (key: string) => {
    surukleme.current = true;
    tut(key);
    const hareket = (e: PointerEvent) => son.current.tasi(key, ...son.current.nereye(key, e.clientX, e.clientY));
    const bitir = (iptal: boolean) => () => {
      window.removeEventListener("pointermove", hareket);
      window.removeEventListener("pointerup", birakinca);
      window.removeEventListener("pointercancel", iptalde);
      surukleme.current = false;
      if (iptal) son.current.vazgec();
      else son.current.birak();
    };
    const birakinca = bitir(false);
    const iptalde = bitir(true);
    window.addEventListener("pointermove", hareket);
    window.addEventListener("pointerup", birakinca);
    window.addEventListener("pointercancel", iptalde);
  };

  /* Sütun değiştiren kartın tutamağı yeni listede yeniden kuruluyor; klavyeyle taşıyanın odağı
     onunla gitsin, yoksa bir sonraki ok tuşu sayfayı kaydırırdı. */
  useLayoutEffect(() => {
    if (!tutulan) return;
    const el = tutamaklar.current.get(tutulan);
    if (el && document.activeElement !== el && !surukleme.current) el.focus();
  }, [taslak, tutulan]);

  const tutamak = (key: string) =>
    disabled ? null : (
      <button
        type="button"
        ref={(el) => {
          if (el) tutamaklar.current.set(key, el);
          else tutamaklar.current.delete(key);
        }}
        className="tamga-sortable-handle"
        aria-label={labels.handle(ad(key))}
        aria-describedby={talimatId}
        aria-pressed={tutulan === key}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            if (tutulan === key) birak();
            else tut(key);
            return;
          }
          if (tutulan !== key) return;
          const col = sutunu(yerlesim, key);
          const sira = yerlesim[col]!.indexOf(key);
          const cols = Object.keys(yerlesim);
          const ci = cols.indexOf(col);
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            tasi(key, col, sira + (e.key === "ArrowUp" ? -1 : 1));
          } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            const yeni = cols[ci + (e.key === "ArrowLeft" ? -1 : 1)];
            if (yeni) tasi(key, yeni, sira);
          } else if (e.key === "Escape") {
            e.preventDefault();
            vazgec();
          }
        }}
        /* Odak kaçarsa taşıma bırakılmış sayılıyor; ama sütun değiştiren tutamak bir an
           yeniden kuruluyor, o yüzden karar bir tik sonra ve odak yeni tutamağa dönmediyse. */
        onBlur={() =>
          setTimeout(() => {
            if (son.current.tutulan === key && !surukleme.current && document.activeElement !== tutamaklar.current.get(key))
              son.current.birak();
          }, 0)
        }
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          // Metin seçimi başlamasın: sürüklerken sayfa yazısı boyanıyordu.
          e.preventDefault();
          surukle(key);
        }}
      >
        <Icon icon={Drag} size="sm" weight="bold" />
      </button>
    );

  return (
    <div
      {...dataProps(rest)}
      className={cn("tamga-board", className)}
      style={{ "--board-cols": columns.length } as React.CSSProperties}
    >
      <span id={talimatId} className="sr-only">
        {labels.instructions}
      </span>
      {columns.map((c) => {
        const keys = yerlesim[c.key]!;
        const list = (
          <ul className="tamga-sortable tamga-board-list">
            {keys.length === 0 && empty ? <li className="tamga-board-empty">{empty}</li> : null}
            {keys.map((key) => {
              const item = bul(key);
              const suruklenen = tutulan === key;
              return (
                <li
                  {...dataProps(item)}
                  key={key}
                  ref={(el) => {
                    if (el) satirlar.current.set(key, el);
                    else satirlar.current.delete(key);
                  }}
                  className="tamga-sortable-row"
                  data-key={key}
                  data-dragging={suruklenen || undefined}
                >
                  {renderItem(item, { handle: tutamak(key), dragging: suruklenen })}
                </li>
              );
            })}
          </ul>
        );
        return (
          <div
            key={c.key}
            data-column={c.key}
            ref={(el) => {
              if (el) sutunlar.current.set(c.key, el);
              else sutunlar.current.delete(c.key);
            }}
            className="min-w-0"
          >
            {renderColumn({ key: c.key, label: c.label, count: keys.length }, list)}
          </div>
        );
      })}
      {/* Duyuru KİBAR: taşıma sürerken okuyucu bir önceki cümleyi bitirebilmeli. */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {duyuru}
      </span>
    </div>
  );
}
