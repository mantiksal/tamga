import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ColorLabel } from "./color-label.js";

/* RENK VERİDEN: değişken olarak etikete iner, türetme CSS'te. İkon süs. */
describe("ColorLabel", () => {
  it("renk değişkende, ikon gizli, boy veride", () => {
    const { container } = render(
      <ColorLabel color="#f2b705" icon={<svg data-testid="g" />} data-kategori="tasarim">
        Tasarım
      </ColorLabel>,
    );
    const kok = container.querySelector(".tamga-site-colorlabel") as HTMLElement;
    expect(kok.style.getPropertyValue("--label-color")).toBe("#f2b705");
    expect(kok.getAttribute("data-size")).toBe("md");
    expect(kok.getAttribute("data-kategori")).toBe("tasarim");
    expect(kok.querySelector(".tamga-site-colorlabel-icon")!.getAttribute("aria-hidden")).toBe("true");
    expect(kok.textContent).toBe("Tasarım");
  });
  it("ikonsuz ve küçük", () => {
    const { container } = render(
      <ColorLabel color="rebeccapurple" size="sm">
        Konu
      </ColorLabel>,
    );
    const kok = container.querySelector(".tamga-site-colorlabel")!;
    expect(kok.querySelector(".tamga-site-colorlabel-icon")).toBeNull();
    expect(kok.getAttribute("data-size")).toBe("sm");
  });
});
