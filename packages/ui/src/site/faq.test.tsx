import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { FAQ } from "./faq.js";

const SORULAR = [
  { question: "Ücretsiz mi?", answer: "Evet." },
  { question: "Hesap gerekir mi?", answer: "Hayır.", "data-soru": "hesap" },
];
const L = { list: "Sorular", window: "Ada ile sohbet" };

/* SOL LİSTE BİR SEKME LİSTESİ, pencere onun paneli; seçilen soru pencereye balon olarak düşer.
   Yazma kapalıyken cevap bir kerede. */
describe("FAQ", () => {
  it("ilk soru açık; seçince pencerede soru ve cevap değişiyor", () => {
    const { container } = render(<FAQ items={SORULAR} labels={L} typing={false} />);
    const liste = screen.getByRole("tablist", { name: "Sorular" });
    const sekmeler = within(liste).getAllByRole("tab");
    expect(sekmeler[0]!.getAttribute("aria-selected")).toBe("true");
    const pencere = container.querySelector(".tamga-site-faq-pencere")!;
    expect(pencere.querySelector(".tamga-site-faq-balon-soru")!.textContent).toBe("Ücretsiz mi?");
    fireEvent.click(sekmeler[1]!);
    expect(sekmeler[1]!.getAttribute("aria-selected")).toBe("true");
    expect(pencere.querySelector(".tamga-site-faq-balon-cevap")!.textContent).toBe("Hayır.");
    expect(pencere.querySelector(".tamga-site-faq-imlec")).toBeNull();
  });
  it("oklar seçimi taşıyor; `open` ilk seçimi veriyor; kanca kartın düğmesine iniyor", () => {
    render(<FAQ items={SORULAR} labels={L} open={1} typing={false} />);
    const liste = screen.getByRole("tablist");
    const sekmeler = within(liste).getAllByRole("tab");
    expect(sekmeler[1]!.getAttribute("aria-selected")).toBe("true");
    expect(sekmeler[1]!.getAttribute("data-soru")).toBe("hesap");
    fireEvent.keyDown(liste, { key: "ArrowDown" });
    expect(sekmeler[0]!.getAttribute("aria-selected")).toBe("true");
  });
  it("dar yığında seçili kartın cevabı açık, ötekiler gizli; şerit ve avatar verilince var", () => {
    const { container } = render(<FAQ items={SORULAR} labels={{ ...L, status: "çevrimdışı" }} avatar={<img alt="" data-testid="a" />} typing={false} />);
    const yigin = container.querySelector(".tamga-site-faq-yigin")!;
    const acik = yigin.querySelectorAll("[aria-expanded='true']");
    expect(acik).toHaveLength(1);
    expect(yigin.querySelectorAll("[hidden]")).toHaveLength(1);
    expect(container.querySelector(".tamga-site-faq-durum")!.textContent).toBe("çevrimdışı");
    expect(container.querySelector(".tamga-site-faq-pencere .tamga-site-faq-avatar [data-testid='a']")).not.toBeNull();
  });
});
