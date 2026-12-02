import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Pillar } from "./pillar.js";

/* İKON SÜS, ADI BAŞLIK SÖYLER: ikon kutusu ekran okuyucuda gizli, verilmezse hiç çizilmiyor. */
describe("Pillar", () => {
  it("ikon gizli ve başlığın önünde; başlık h3", () => {
    const { container } = render(<Pillar icon={<svg data-testid="g" />} title="Arka planı kaldır" text="Metin" />);
    const ikon = container.querySelector(".tamga-site-pillar-icon")!;
    expect(ikon.getAttribute("aria-hidden")).toBe("true");
    expect(ikon.querySelector('[data-testid="g"]')).not.toBeNull();
    expect(ikon.nextElementSibling).toBe(screen.getByRole("heading", { level: 3 }));
  });
  it("ikonsuz: başlık ilk çocuk; çerçeve ve hiza veride", () => {
    const { container } = render(<Pillar title="A" align="center" frame as="h2" action={<a href="#">Git</a>} />);
    const kok = container.querySelector(".tamga-site-pillar")!;
    expect(kok.firstElementChild).toBe(screen.getByRole("heading", { level: 2 }));
    expect(kok.getAttribute("data-align")).toBe("center");
    expect(kok.classList.contains("tamga-site-pillar-frame")).toBe(true);
    expect(kok.querySelector(".tamga-site-pillar-action a")).not.toBeNull();
    expect(kok.querySelector(".tamga-site-pillar-text")).toBeNull();
  });
});
