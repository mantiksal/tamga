import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "./surface.js";

/* BAĞLANTILI KARTIN ADI: içindeki her şey tek uzun ada karışıyordu; kısa ad verilebiliyor. */
describe("Card · erişilebilir ad", () => {
  it("bağlantılı kart verilen adı taşıyor", () => {
    render(
      <Card href="/r/1" aria-label="Haftalık rapor">
        <h3>Haftalık rapor</h3>
        <p>12 Kasım · 4 bulgu · Hazır</p>
      </Card>,
    );
    expect(screen.getByRole("link", { name: "Haftalık rapor" })).toHaveAttribute("href", "/r/1");
  });
  it("aria-labelledby ve aria-describedby düğme kartta da geçiyor", () => {
    render(
      <Card onClick={() => {}} aria-labelledby="t" aria-describedby="d">
        <h3 id="t">Rapor</h3>
        <p id="d">Hazır</p>
      </Card>,
    );
    const b = screen.getByRole("button", { name: "Rapor" });
    expect(b).toHaveAttribute("aria-describedby", "d");
  });
  it("ad verilmeyince öznitelik yazılmıyor", () => {
    const { container } = render(<Card>gövde</Card>);
    expect(container.firstElementChild!.hasAttribute("aria-label")).toBe(false);
  });
});
