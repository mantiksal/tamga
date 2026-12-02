import { describe, expect, it } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { Dialog } from "./overlay.js";

/* SEKME SIRASINDAN ÇIKARILMIŞ ÖĞE "SON ÖĞE" SAYILMAZ. Doküman aramasının sonuç bağlantıları oklarla
   geziliyor ve `tabIndex={-1}` taşıyor; tuzak onları da sayınca son öğe bir sonuç bağlantısıydı,
   kutudan basılan Tab sarılmıyordu ve odak diyaloğun dışındaki dil bağlantısına kaçıyordu. */
describe("useFocusTrap · sekme sırası", () => {
  const ciz = () =>
    render(
      <Dialog open onClose={() => {}} title="Ara" closeLabel="Aramayı kapat">
        <input aria-label="Sorgu" />
        <div tabIndex={0} aria-label="Kaydırılan liste" />
        <a href="/a" tabIndex={-1}>
          Sonuç
        </a>
      </Dialog>,
    );
  const tab = (shift = false) => {
    const olay = new KeyboardEvent("keydown", { key: "Tab", shiftKey: shift, bubbles: true, cancelable: true });
    (document.activeElement ?? document.body).dispatchEvent(olay);
    return olay;
  };

  it("tabindex=-1 bağlantı sayılmıyor: gerçek son öğeden Tab başa sarar", () => {
    const { getByLabelText, getByRole } = ciz();
    getByLabelText("Kaydırılan liste").focus();
    expect(tab().defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(getByRole("button", { name: "Aramayı kapat" }));
  });

  it("listede olmayan bir kaptan Tab, arkasında öğe yoksa başa sarar", () => {
    const { container, getByRole } = ciz();
    const kap = document.createElement("ul");
    kap.tabIndex = -1;
    container.ownerDocument.querySelector('[role="dialog"] .flex-1, [role="dialog"]')!.appendChild(kap);
    kap.focus();
    expect(tab().defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(getByRole("button", { name: "Aramayı kapat" }));
  });

  it("Shift+Tab ilk öğeden sona sarar ve sona sekme sırasındaki öğe gelir", () => {
    const { getByRole, getByLabelText } = ciz();
    getByRole("button", { name: "Aramayı kapat" }).focus();
    expect(tab(true).defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(getByLabelText("Kaydırılan liste"));
  });
});
