import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "./hero.js";

/* ÜST SATIR BAŞLIĞIN ÜSTÜNDE, aynı metin kutusunda; verilmezse hiç çizilmiyor (boş bir satır
   başlığı aşağı itiyordu). */
describe("Hero · eyebrow", () => {
  it("verilince başlığın hemen önünde", () => {
    const { container } = render(<Hero eyebrow="Mac · Windows" title="Başlık" />);
    const ust = container.querySelector(".tamga-site-hero-eyebrow")!;
    expect(ust.textContent).toBe("Mac · Windows");
    expect(ust.nextElementSibling).toBe(screen.getByRole("heading", { level: 1 }));
  });
  it("verilmezse yok", () => {
    const { container } = render(<Hero title="Başlık" />);
    expect(container.querySelector(".tamga-site-hero-eyebrow")).toBeNull();
    expect(container.querySelector(".tamga-site-hero-copy")!.firstElementChild).toBe(screen.getByRole("heading", { level: 1 }));
  });
});
