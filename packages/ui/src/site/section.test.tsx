import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Section } from "./section.js";

/* BÖLÜM: zemin ve pay veride, iç sütun sitenin genişliğinde; etiket seçilebiliyor. */
describe("Section", () => {
  it("varsayılan: section, sayfa zemini, orta pay, 1240 sütun", () => {
    const { container } = render(<Section>içerik</Section>);
    const kok = container.querySelector("section.tamga-site-section")!;
    expect(kok.getAttribute("data-ground")).toBe("page");
    expect(kok.getAttribute("data-pad")).toBe("md");
    const ic = kok.querySelector(".tamga-site-section-inner") as HTMLElement;
    expect(ic.style.maxWidth).toBe("var(--site-wrap, 1240px)");
    expect(ic.textContent).toBe("içerik");
  });
  it("zemin, pay, genişlik, ayırıcı ve etiket seçilebiliyor; kanca iniyor", () => {
    const { container } = render(
      <Section as="footer" ground="ink" pad="lg" wrap={960} divider data-bolum="alt">
        x
      </Section>,
    );
    const kok = container.querySelector("footer.tamga-site-section")!;
    expect(kok.getAttribute("data-ground")).toBe("ink");
    expect(kok.getAttribute("data-pad")).toBe("lg");
    expect(kok.classList.contains("tamga-site-section-divider")).toBe(true);
    expect(kok.getAttribute("data-bolum")).toBe("alt");
    expect((kok.querySelector(".tamga-site-section-inner") as HTMLElement).style.maxWidth).toBe("var(--site-wrap, 960px)");
  });
});
