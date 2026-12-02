import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BreakoutBanner } from "./breakout-banner.js";

/* BANT: başlık, metin, eylem ve görsel; ortalı hizada görsel çizilmez. Zemin ve hiza veride. */
describe("BreakoutBanner", () => {
  it("parçalar yerinde, varsayılanlar veride", () => {
    const { container } = render(
      <BreakoutBanner eyebrow="Yeni" title="Deneme sürümü açık." text="Kart yok." actions={<a href="/dene">Dene</a>} art={<img alt="" data-testid="g" />} />,
    );
    const kok = container.querySelector(".tamga-site-breakout")!;
    expect(kok.getAttribute("data-ground")).toBe("wash");
    expect(kok.getAttribute("data-align")).toBe("start");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Deneme sürümü açık.");
    expect(kok.querySelector(".tamga-site-breakout-eyebrow")!.textContent).toBe("Yeni");
    expect(kok.querySelector(".tamga-site-breakout-actions a")).toBe(screen.getByRole("link", { name: "Dene" }));
    expect(kok.querySelector(".tamga-site-breakout-art [data-testid='g']")).not.toBeNull();
  });
  it("ortalı hizada görsel yok; zemin ve başlık düzeyi seçilebiliyor", () => {
    const { container } = render(<BreakoutBanner title="A" align="center" ground="page" as="h3" art={<img alt="" data-testid="g" />} />);
    const kok = container.querySelector(".tamga-site-breakout")!;
    expect(kok.getAttribute("data-align")).toBe("center");
    expect(kok.getAttribute("data-ground")).toBe("page");
    expect(kok.querySelector(".tamga-site-breakout-art")).toBeNull();
    expect(screen.getByRole("heading", { level: 3 })).toBeTruthy();
  });
});
