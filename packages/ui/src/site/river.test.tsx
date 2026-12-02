import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { River } from "./river.js";

/* GÖRSEL ÖNCE, METİN SONRA · DOM'da hep bu sıra: tarafı CSS seçiyor (`data-align`), ekran okuyucu
   her river'ı aynı düzende duyuyor. Çerçeve bir sınıf; çıkartma için kapanıyor. */
describe("River", () => {
  it("görsel DOM'da metinden önce, taraf veride", () => {
    const { container } = render(<River media={<img alt="" data-testid="g" />} title="Başlık" text="Metin" align="end" />);
    const kok = container.querySelector(".tamga-site-river")!;
    expect(kok.getAttribute("data-align")).toBe("end");
    expect(kok.getAttribute("data-ratio")).toBe("half");
    expect(kok.getAttribute("data-ground")).toBe("page");
    const ic = kok.querySelector(".tamga-site-river-inner")!;
    expect(ic.firstElementChild!.querySelector('[data-testid="g"]')).not.toBeNull();
    expect(ic.lastElementChild!.textContent).toContain("Başlık");
  });
  it("çerçeve varsayılan, çıkartma için kapanıyor; başlık düzeyi seçilebiliyor", () => {
    const { container, rerender } = render(<River media="g" title="A" />);
    expect(container.querySelector(".tamga-site-river-frame")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("A");
    rerender(<River media="g" title="A" frame={false} as="h3" eyebrow="Üst" action={<a href="#">Git</a>} />);
    expect(container.querySelector(".tamga-site-river-frame")).toBeNull();
    expect(screen.getByRole("heading", { level: 3 })).toBeTruthy();
    expect(container.querySelector(".tamga-site-river-eyebrow")!.textContent).toBe("Üst");
    expect(container.querySelector(".tamga-site-river-action a")).not.toBeNull();
  });
});
