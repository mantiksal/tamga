import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SortableBoard } from "./sortable-board.js";

/* PANO: kart sütun içinde sıralanır ve sütunlar arasında taşınır; klavyede yukarı/aşağı sıra,
   sağ/sol sütun; `onMove` bırakınca bir kez, önceki ve sonraki sütunla. */
type Kart = { key: string; ad: string };
const KOLON = (key: string, label: string, items: Kart[]) => ({ key, label, items });
const LABELS = {
  handle: (n: string) => `${n} taşı`,
  instructions: "Boşluk tutar, oklar taşır",
  picked: (n: string, c: string, p: number, t: number) => `${n} tutuldu: ${c}, ${t} kartın ${p}.`,
  moved: (n: string, c: string, p: number, t: number) => `${c}, ${t} kartın ${p}.`,
  dropped: (n: string, c: string, p: number, t: number) => `${n} bırakıldı: ${c}, ${p}.`,
  cancelled: (n: string) => `${n} taşınmadı`,
};
const kur = (onMove = vi.fn()) => {
  render(
    <SortableBoard<Kart>
      columns={[
        KOLON("plan", "Planlandı", [
          { key: "a", ad: "Alan adı" },
          { key: "b", ad: "Bakım" },
        ]),
        KOLON("yap", "Geliştiriliyor", [{ key: "c", ad: "CSV" }]),
        KOLON("bitti", "Yayımlandı", []),
      ]}
      itemLabel={(i) => i.ad}
      onMove={onMove}
      labels={LABELS}
      empty="Boş"
      renderColumn={(c, list) => (
        <section data-col={c.key}>
          <h3>
            {c.label} {c.count}
          </h3>
          {list}
        </section>
      )}
      renderItem={(i, { handle }) => (
        <span>
          {handle}
          {i.ad}
        </span>
      )}
    />,
  );
  return onMove;
};
const kolon = (k: string) =>
  [...document.querySelectorAll(`[data-column=${k}] [data-key]`)].map((li) => li.getAttribute("data-key"));
const duyuru = () => document.querySelectorAll("[aria-live]")[0]!.textContent;

describe("SortableBoard · klavye", () => {
  it("sağ ok kartı sonraki sütuna taşır, bırakınca onMove bir kez önceki ve sonraki sütunla", () => {
    const onMove = kur();
    fireEvent.keyDown(screen.getByRole("button", { name: "Alan adı taşı" }), { key: " " });
    expect(duyuru()).toBe("Alan adı tutuldu: Planlandı, 2 kartın 1.");
    fireEvent.keyDown(screen.getByRole("button", { name: "Alan adı taşı" }), { key: "ArrowRight" });
    expect(kolon("plan")).toEqual(["b"]);
    expect(kolon("yap")).toEqual(["a", "c"]);
    expect(duyuru()).toBe("Geliştiriliyor, 2 kartın 1.");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Alan adı taşı" }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Alan adı taşı" }), { key: "ArrowRight" });
    expect(kolon("bitti")).toEqual(["a"]);
    expect(onMove).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("button", { name: "Alan adı taşı" }), { key: " " });
    expect(onMove).toHaveBeenCalledTimes(1);
    expect(onMove).toHaveBeenCalledWith({ key: "a", from: "plan", to: "bitti", order: ["a"] });
  });
  it("Esc vazgeçer, kart yerine döner; boş sütun yazısını gösterir", () => {
    const onMove = kur();
    expect(document.querySelector("[data-column=bitti]")!.textContent).toContain("Boş");
    fireEvent.keyDown(screen.getByRole("button", { name: "CSV taşı" }), { key: " " });
    fireEvent.keyDown(screen.getByRole("button", { name: "CSV taşı" }), { key: "ArrowLeft" });
    expect(kolon("plan")).toEqual(["c", "a", "b"]);
    expect(kolon("yap")).toEqual([]);
    fireEvent.keyDown(screen.getByRole("button", { name: "CSV taşı" }), { key: "Escape" });
    expect(kolon("yap")).toEqual(["c"]);
    expect(onMove).not.toHaveBeenCalled();
  });
});

// jsdom'da PointerEvent yok; MouseEvent `button`, `clientX` ve `clientY`'yi taşıyor, yeterli.
if (!("PointerEvent" in window)) {
  (window as unknown as { PointerEvent: typeof MouseEvent }).PointerEvent = class extends MouseEvent {};
}

describe("SortableBoard · işaretçi", () => {
  /* Sütunlar 200px genişlikte yan yana, kartlar 40px yüksekliğinde: sahte yerleşim. */
  const yerlestir = () => {
    ["plan", "yap", "bitti"].forEach((k, i) => {
      const el = document.querySelector<HTMLElement>(`[data-column=${k}]`)!;
      el.getBoundingClientRect = () => ({ left: i * 200, right: i * 200 + 180, top: 0, bottom: 400, width: 180, height: 400, x: i * 200, y: 0, toJSON: () => ({}) });
      el.querySelectorAll<HTMLElement>("[data-key]").forEach((li, j) => {
        li.getBoundingClientRect = () => ({ left: i * 200, right: i * 200 + 180, top: j * 40, bottom: j * 40 + 40, width: 180, height: 40, x: i * 200, y: j * 40, toJSON: () => ({}) });
      });
    });
  };
  it("kart başka sütuna sürüklenip bırakılınca onMove bir kez", () => {
    const onMove = kur();
    yerlestir();
    fireEvent.pointerDown(screen.getByRole("button", { name: "Bakım taşı" }), { button: 0, clientX: 20, clientY: 60 });
    fireEvent.pointerMove(window, { clientX: 220, clientY: 50 });
    yerlestir();
    expect(kolon("yap")).toEqual(["c", "b"]);
    fireEvent.pointerMove(window, { clientX: 230, clientY: 5 });
    expect(kolon("yap")).toEqual(["b", "c"]);
    fireEvent.pointerUp(window, { clientX: 230, clientY: 5 });
    expect(onMove).toHaveBeenCalledTimes(1);
    expect(onMove).toHaveBeenCalledWith({ key: "b", from: "plan", to: "yap", order: ["b", "c"] });
    expect(document.querySelector("[data-dragging]")).toBeNull();
  });
});
