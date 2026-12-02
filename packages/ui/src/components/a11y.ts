"use client";

import { useEffect, useRef } from "react";

/**
 * The keyboard behaviour Radix would have given us for free.
 *
 * We hand-rolled the overlays, so we owe the keyboard the same contract a
 * library would have honoured. Two hooks, used by every overlay, so the
 * behaviour cannot drift between them.
 */

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Visibility is judged by `hidden` and `aria-hidden`, deliberately not by
 * `offsetParent`. offsetParent is null for anything inside a fixed-position
 * ancestor in some engines — and always null under jsdom — so a trap built on
 * it collapses to an empty list. `tabindex="-1"` is filtered here: a link taken
 * out of the tab order still counted as the last item and Tab left the dialog.
 */
function focusable(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) =>
      !el.hasAttribute("hidden") && el.getAttribute("aria-hidden") !== "true" && el.getAttribute("tabindex") !== "-1",
  );
}

/**
 * Traps Tab inside a modal surface and gives it back on close.
 *
 * Without this a dialog looks modal and is not: Tab walks straight out into
 * the page behind the scrim, where a keyboard user is stuck operating a page
 * they cannot see. The scrim only stops the mouse.
 */
/* AÇIK TUZAKLAR: odak başka bir açık katmandaysa Tab onundur, bu tuzak karışmaz.
   Katmanlar gövdeye portallandığından beri çekmeceden açılan pencere çekmecenin
   DOM'unda değil; çekmecenin tuzağı odağı "dışarıda" sayıp Kapat'a çekiyordu (0.24.0).
   Sıra değil üyelik: React çocuğun etkisini önce koştuğu için yığın sırası yanıltır. */
const tuzaklar = new Set<HTMLElement>();

export function useFocusTrap<T extends HTMLElement>(open: boolean) {
  const ref = useRef<T>(null);
  const restoreTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const root = ref.current;
    if (!root) return;
    tuzaklar.add(root);

    restoreTo.current = document.activeElement as HTMLElement | null;

    /* İLK KONTROL, ya da AÇIKÇA İSTENEN kontrol: panelin içinde `data-autofocus`
       taşıyan bir eleman varsa odak onun. `autoFocus` NİTELİĞİ BURADA ÇALIŞMIYOR,
       tuzak odağı ilk elemana çekince etkisi siliniyor.
       Gerekçe: docs/gerekce/09-kitaplik.md */
    const adaylar = focusable(root);
    const istenen = adaylar.find((el) => el.hasAttribute("data-autofocus"));
    const first = istenen ?? adaylar[0];
    if (first) first.focus();
    else {
      root.setAttribute("tabindex", "-1");
      root.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const odak = document.activeElement;
      if (!root.contains(odak) && [...tuzaklar].some((k) => k !== root && k.contains(odak))) return;
      const items = focusable(root);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      /* v5 compiles with noUncheckedIndexedAccess, which the prototype did not. The guards below
         are not ceremony: `focusable()` genuinely returns [] when a dialog opens with everything
         inside it still disabled, and the old code would have thrown on the first Tab. */
      if (!first || !last) return;

      /* ODAK LİSTEDE OLMAYAN BİR YERDE OLABİLİR: tarayıcı kaydırılabilir bir kabı kendiliğinden
         odaklanabilir yapıyor. O zaman sınır DOM sırasından okunuyor; okunmazsa Tab kaptan
         sonraki ilk elemana, diyaloğun dışına gidiyordu. */
      const ici = root.contains(active) && active instanceof HTMLElement && !items.includes(active);
      const sonrakiYok = ici && !items.some((el) => active.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      const oncekiYok = ici && !items.some((el) => active.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING);

      /* wrap at both ends, and pull focus back if it escaped some other way */
      if (e.shiftKey && (active === first || oncekiYok || !root.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || sonrakiYok || !root.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      tuzaklar.delete(root);
      /* give focus back to whatever opened this, not to the top of the page */
      restoreTo.current?.focus?.();
    };
  }, [open]);

  return ref;
}

/**
 * Roving focus for a list of options — menus and selects.
 *
 * Arrow keys move, Home/End jump, Enter and Space choose, Escape closes.
 * `data-tamga-option` marks the items so separators and labels are skipped
 * without the hook needing to know what a separator is.
 */
export function useListKeys({
  open,
  containerRef,
  onClose,
}: {
  open: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onClose: () => void;
}) {
  /* Ölçüt "açık mı" değil, "AÇILDI MI": `defaultOpen` ile açık doğan bir menüde
     ilk seçenek odağı alırsa tarayıcı sayfayı ona kaydırıyor.
     Gerekçe: docs/gerekce/07-katman-ve-diyalog.md */
  const acikDogdu = useRef(open);

  useEffect(() => {
    if (!open) {
      acikDogdu.current = false;
      return;
    }
    const root = containerRef.current;
    if (!root) return;

    const items = () =>
      Array.from(root.querySelectorAll<HTMLElement>("[data-tamga-option]:not([disabled])"));

    /* focus the first option on open, so the arrows have somewhere to start */
    if (!acikDogdu.current) items()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      const list = items();
      if (list.length === 0) return;
      const i = list.indexOf(document.activeElement as HTMLElement);
      /* Bir yazı kutusunun içindeyken (panelin araması) Space, Home ve End
         metnin; yalnız oklar listeye iner. */
      const yazida = (e.target as HTMLElement | null)?.tagName === "INPUT";
      if (yazida && (e.key === " " || e.key === "Home" || e.key === "End")) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          list[i < 0 || i === list.length - 1 ? 0 : i + 1]?.focus();
          break;
        case "ArrowUp":
          e.preventDefault();
          list[i <= 0 ? list.length - 1 : i - 1]?.focus();
          break;
        case "Home":
          e.preventDefault();
          list[0]?.focus();
          break;
        case "End":
          e.preventDefault();
          list[list.length - 1]?.focus();
          break;
        case "Escape":
          /* Esc BU LİSTENİN: diyaloğun içindeki bir Select'te Esc diyaloğu da
             kapatıyordu, yazılan form gidiyordu. Bkz. `useDismiss`. */
          e.preventDefault();
          e.stopPropagation();
          onClose();
          break;
        case " ":
          /* Enter fires a button natively; Space on a button does too, but only
             on keyup — pre-empting it here keeps the two keys identical. */
          e.preventDefault();
          (document.activeElement as HTMLElement)?.click?.();
          break;
      }
    };

    root.addEventListener("keydown", onKey);
    return () => root.removeEventListener("keydown", onKey);
  }, [open, containerRef, onClose]);
}

/* ---- Esc yalnız en üstteki katmanı kapatır ---- */

type Katman = { kapat: { current: () => void }; kutu: { current: HTMLElement | null } };
const katmanlar: Katman[] = [];

/* TEK DİNLEYİCİ, `document`ın kabarma evresinde. Her katmanın kendi dinleyicisi vardı ve hangisinin
   önce çalışacağını kayıt sırası belirliyordu: kendiliğinden açık bir menü (`defaultOpen`) sonradan
   açılan çekmecenin Esc'ini yutuyordu. Kabarma evresi, Esc'i kendisi tüketen bir yazı kutusuna
   (combobox, bağlantı kutusu) önce söz veriyor. */
function escDinle(e: KeyboardEvent) {
  if (e.key !== "Escape" || e.defaultPrevented) return;
  const ust = katmanlar[katmanlar.length - 1];
  if (!ust) return;
  e.preventDefault();
  e.stopPropagation();
  ust.kapat.current();
}

function ekle(k: Katman) {
  /* İç içe katmanlar aynı anda açılınca (açık başlayan bir takvim, diyaloğun içinde) React içtekinin
     etkisini önce çalıştırıyor, yani kayıt sırası ters. Üstte olan DOM'da içte olan. */
  let i = katmanlar.length;
  while (i > 0 && k.kutu.current && katmanlar[i - 1]!.kutu.current && k.kutu.current.contains(katmanlar[i - 1]!.kutu.current)) i--;
  katmanlar.splice(i, 0, k);
  if (katmanlar.length === 1) document.addEventListener("keydown", escDinle);
}

function cikar(k: Katman) {
  const i = katmanlar.indexOf(k);
  if (i >= 0) katmanlar.splice(i, 1);
  if (katmanlar.length === 0) document.removeEventListener("keydown", escDinle);
}

/**
 * Bir katmanı Esc yığınına kaydeder: açıkken en son açılan (ya da DOM'da en içte olan) katman Esc'i
 * alır, altındakiler bir sonraki basışı bekler. `kutu` iç içeliği okumak için; verilmezse kayıt
 * sırası geçerli. TR/EN: one stack, Escape closes only the top layer.
 */
export function useEscLayer(open: boolean, close: () => void, kutu?: { current: HTMLElement | null }) {
  const kapat = useRef(close);
  kapat.current = close;
  const bos = useRef<HTMLElement | null>(null);
  const kutuRef = kutu ?? bos;
  useEffect(() => {
    if (!open) return;
    const k: Katman = { kapat, kutu: kutuRef };
    ekle(k);
    return () => cikar(k);
  }, [open, kutuRef]);
}

/**
 * Closes a popup when the pointer goes down outside it, or on Escape.
 *
 * Shared, because an overlay nobody can dismiss is a trap rather than a style:
 * `DatePicker` kept its own open state and had none of this. The returned ref
 * marks what counts as "inside", and that includes the trigger.
 *
 * Esc katman yığınında (`useEscLayer`): kutu en üstteyse yalnız o kapanır,
 * altındaki diyalog yerinde kalır. Gerekçe: docs/gerekce/09-kitaplik.md
 */
export function useDismiss<T extends HTMLElement = HTMLDivElement>(open: boolean, close: () => void) {
  const box = useRef<T>(null);
  useEscLayer(open, close, box);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open, close]);
  return box;
}
