import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Section } from "./section.js";

/* BÖLÜM: zemin, üst ve alt pay ve çizgi veride; iç sütun sitenin genişliğinde; kimlik ve ad geçiyor. */
describe("Section", () => {
  it("varsayılan: section, sayfa zemini, orta pay iki yanda, çizgi yok, 1240 sütun", () => {
    const { container } = render(<Section>içerik</Section>);
    const kok = container.querySelector("section.tamga-site-section")!;
    expect(kok.getAttribute("data-ground")).toBe("page");
    expect(kok.getAttribute("data-pad-top")).toBe("md");
    expect(kok.getAttribute("data-pad-bottom")).toBe("md");
    expect(kok.hasAttribute("data-divider")).toBe(false);
    const ic = kok.querySelector(".tamga-site-section-inner") as HTMLElement;
    expect(ic.style.maxWidth).toBe("var(--site-wrap, 1240px)");
    expect(ic.textContent).toBe("içerik");
  });
  it("üst ve alt pay ayrı; çizgi iki yanda; id, ad ve stil köke iniyor", () => {
    const { container } = render(
      <Section as="footer" ground="ink" pad="lg" padTop="none" divider="both" wrap={960} id="kucult" aria-label="Küçült" style={{ backgroundImage: "none" }} data-bolum="alt">
        x
      </Section>,
    );
    const kok = screen.getByRole("contentinfo", { name: "Küçült" });
    expect(kok.id).toBe("kucult");
    expect(kok.getAttribute("data-pad-top")).toBe("none");
    expect(kok.getAttribute("data-pad-bottom")).toBe("lg");
    expect(kok.getAttribute("data-divider")).toBe("both");
    expect(kok.getAttribute("data-bolum")).toBe("alt");
    expect((kok as HTMLElement).style.backgroundImage).toBe("none");
    expect((kok.querySelector(".tamga-site-section-inner") as HTMLElement).style.maxWidth).toBe("var(--site-wrap, 960px)");
  });
  it("divider true üst çizgi, bottom alt çizgi", () => {
    const { container, rerender } = render(<Section divider>x</Section>);
    expect(container.querySelector(".tamga-site-section")!.getAttribute("data-divider")).toBe("top");
    rerender(<Section divider="bottom">x</Section>);
    expect(container.querySelector(".tamga-site-section")!.getAttribute("data-divider")).toBe("bottom");
  });

  it("pay token'ları kökte, sıfır özgüllükte; bileşen yalnız okur (sitenin :root'u kazanır)", () => {
    const css = readFileSync(resolve(process.cwd(), "src/site.css"), "utf8");
    const kok = css.match(/:where\(:root\)\s*\{([^}]*)\}/)?.[1] ?? "";
    for (const t of ["--site-sec-sm", "--site-sec-md", "--site-sec-lg"]) {
      expect(kok).toContain(`${t}:`);
      expect(css.match(new RegExp(`\\.tamga-site-section[^{]*\\{[^}]*${t}:`))).toBeNull();
    }
  });
});
