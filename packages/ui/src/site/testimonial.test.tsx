import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Testimonial } from "./testimonial.js";

/* ALINTI BİR FIGURE: blockquote söz, figcaption kim. Tırnak süs, ekran okuyucuda yok. */
describe("Testimonial", () => {
  it("söz blockquote'ta, ad ve unvan figcaption'da; tırnak gizli", () => {
    const { container } = render(<Testimonial quote="Üç günde kurduk." name="Elif Kaya" role="Ürün, Dükkân" />);
    const kok = container.querySelector("figure.tamga-site-quote")!;
    expect(kok.querySelector("blockquote")!.textContent).toBe("Üç günde kurduk.");
    expect(kok.querySelector("figcaption")!.textContent).toContain("Elif Kaya");
    expect(kok.querySelector(".tamga-site-quote-role")!.textContent).toBe("Ürün, Dükkân");
    expect(kok.querySelector(".tamga-site-quote-mark")!.getAttribute("aria-hidden")).toBe("true");
    expect(kok.classList.contains("tamga-site-quote-frame")).toBe(true);
    expect(kok.getAttribute("data-size")).toBe("md");
  });
  it("avatar ve logo verilince yerinde; çerçeve kapanabiliyor", () => {
    const { container } = render(
      <Testimonial quote="S" name="A" frame={false} size="lg" align="center" avatar={<img alt="" data-testid="a" />} logo={<img alt="Dükkân" data-testid="l" />} />,
    );
    const kok = container.querySelector(".tamga-site-quote")!;
    expect(kok.classList.contains("tamga-site-quote-frame")).toBe(false);
    expect(kok.getAttribute("data-size")).toBe("lg");
    expect(kok.getAttribute("data-align")).toBe("center");
    expect(kok.querySelector(".tamga-site-quote-avatar [data-testid='a']")).not.toBeNull();
    expect(kok.querySelector(".tamga-site-quote-logo [data-testid='l']")).toBe(screen.getByRole("img", { name: "Dükkân" }));
  });
});
