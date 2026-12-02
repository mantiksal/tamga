import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { LogoSuite } from "./logo-suite.js";

const LOGOLAR = [
  { logo: <img alt="Kuzey" src="k.svg" /> },
  { logo: <svg data-testid="s" />, name: "Nar", "data-logo": "nar" },
];

/* BİR SIRA LOGO: her logo bir hücre, adı hücrede; başlık verilmezse yok. */
describe("LogoSuite", () => {
  it("hücreler sırayla, ad ve kanca hücrede; varsayılanlar veride", () => {
    const { container } = render(<LogoSuite items={LOGOLAR} />);
    const kok = container.querySelector(".tamga-site-logos")!;
    const hucreler = kok.querySelectorAll(".tamga-site-logos-cell");
    expect(hucreler).toHaveLength(2);
    expect(hucreler[1]!.getAttribute("aria-label")).toBe("Nar");
    expect(hucreler[1]!.getAttribute("data-logo")).toBe("nar");
    expect(hucreler[1]!.querySelector('[data-testid="s"]')).not.toBeNull();
    expect(kok.querySelector(".tamga-site-logos-title")).toBeNull();
    expect(kok.hasAttribute("data-flow")).toBe(false);
    expect(kok.querySelectorAll(".tamga-site-logos-row")).toHaveLength(1);
    expect(kok.getAttribute("data-align")).toBe("center");
  });
  it("akışta sıra üç kez, kopyalar ekran okuyucuda gizli; başlık, boy, hiza ve ayırıcı seçilebiliyor", () => {
    const { container } = render(<LogoSuite title="Bu ekipler" items={LOGOLAR} flow size="lg" align="start" divider />);
    const kok = container.querySelector(".tamga-site-logos")!;
    expect(kok.querySelector(".tamga-site-logos-title")!.textContent).toBe("Bu ekipler");
    expect(kok.getAttribute("data-flow")).toBe("true");
    const siralar = kok.querySelectorAll(".tamga-site-logos-row");
    expect(siralar).toHaveLength(3);
    expect(siralar[1]!.getAttribute("aria-hidden")).toBe("true");
    expect(siralar[2]!.getAttribute("aria-hidden")).toBe("true");
    expect(kok.getAttribute("data-size")).toBe("lg");
    expect(kok.getAttribute("data-align")).toBe("start");
    expect(kok.classList.contains("tamga-site-logos-divider")).toBe(true);
  });
});
