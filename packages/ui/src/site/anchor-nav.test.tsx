import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AnchorNav } from "./anchor-nav.js";

const BOLUMLER = [
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#fiyat", label: "Fiyat", "data-bolum": "fiyat" },
];

/* BİR NAV: bağlantılar `#id`ye gider, yapışıklık ve üst boşluk veride; gözlemci yokken dolgu yok. */
describe("AnchorNav", () => {
  it("bağlantılar sırayla, ad ve eylem yerinde, varsayılan yapışık", () => {
    const { container } = render(<AnchorNav label="Bu sayfada" title="Ada" items={BOLUMLER} action={<a href="/dene">Dene</a>} offset={64} />);
    const nav = screen.getByRole("navigation", { name: "Bu sayfada" });
    expect(nav.getAttribute("data-sticky")).toBe("true");
    expect((nav as HTMLElement).style.top).toBe("64px");
    const baglar = screen.getAllByRole("link");
    expect(baglar[0]!.getAttribute("href")).toBe("#ozellikler");
    expect(baglar[1]!.getAttribute("data-bolum")).toBe("fiyat");
    expect(container.querySelector(".tamga-site-anchors-title")!.textContent).toBe("Ada");
    expect(container.querySelector(".tamga-site-anchors-action a")).toBe(screen.getByRole("link", { name: "Dene" }));
    expect(container.querySelector("[aria-current]")).toBeNull();
  });
  it("yapışık değilken üst boşluk yazılmıyor", () => {
    render(<AnchorNav label="Bu sayfada" items={BOLUMLER} sticky={false} offset={64} />);
    const nav = screen.getByRole("navigation");
    expect(nav.hasAttribute("data-sticky")).toBe(false);
    expect((nav as HTMLElement).style.top).toBe("");
  });
});
