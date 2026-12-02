import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PricingOptions } from "./pricing-options.js";

const PLANLAR = [
  { name: "Solo", price: "2.490 ₺", period: "tek seferlik", features: ["Tüm araçlar", "Güncellemeler"], action: <a href="/al">Satın al</a> },
  { name: "Ekip", price: "5.890 ₺", featured: true, badge: "En sevilen", "data-plan": "ekip" },
];

/* ÖNE ÇIKAN PLAN VERİDE İŞARETLİ, rozet köşesinde; öteki kartta ne rozet ne işaret. */
describe("PricingOptions", () => {
  it("planlar sırayla; özellikler ve eylem yerinde", () => {
    const { container } = render(<PricingOptions plans={PLANLAR} />);
    const kartlar = container.querySelectorAll(".tamga-site-plan");
    expect(kartlar).toHaveLength(2);
    expect(kartlar[0]!.querySelectorAll(".tamga-site-plan-liste li")).toHaveLength(2);
    expect(kartlar[0]!.querySelector(".tamga-site-plan-eylem a")).toBe(screen.getByRole("link", { name: "Satın al" }));
    expect(kartlar[0]!.querySelector(".tamga-site-plan-donem")!.textContent).toBe("tek seferlik");
  });
  it("öne çıkan plan işaretli ve rozetli; kanca kartına iniyor", () => {
    const { container } = render(<PricingOptions plans={PLANLAR} />);
    const dis = container.querySelectorAll(".tamga-site-plan-dis");
    expect(dis[0]!.hasAttribute("data-featured")).toBe(false);
    expect(dis[1]!.getAttribute("data-featured")).toBe("true");
    expect(dis[1]!.querySelector(".tamga-site-plan-rozet")!.textContent).toBe("En sevilen");
    expect(dis[0]!.querySelector(".tamga-site-plan-rozet")).toBeNull();
    expect(container.querySelector('.tamga-site-plan[data-plan="ekip"]')).not.toBeNull();
  });
});
