import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footnotes } from "./footnotes.js";

/* DİPNOTLAR SIRALI LİSTE: her not kimlikli, geri bağlantısı yalnız `ref` verilince. */
describe("Footnotes", () => {
  it("notlar kimlikli ve sırayla; geri bağlantısı ref verilince", () => {
    const { container } = render(
      <Footnotes
        title="Notlar"
        labels={{ back: "Metne dön" }}
        items={[
          { id: "n1", text: "KDV dahil.", ref: "r1", "data-not": "kdv" },
          { id: "n2", text: "Bu sürümde." },
        ]}
      />,
    );
    expect(screen.getByRole("region", { name: "Notlar" })).toBeTruthy();
    const notlar = screen.getAllByRole("listitem");
    expect(notlar[0]!.id).toBe("n1");
    expect(notlar[0]!.getAttribute("data-not")).toBe("kdv");
    expect(screen.getByRole("link", { name: "Metne dön" }).getAttribute("href")).toBe("#r1");
    expect(notlar[1]!.querySelector("a")).toBeNull();
    expect(container.querySelector(".tamga-site-footnotes-title")!.textContent).toBe("Notlar");
  });
});
