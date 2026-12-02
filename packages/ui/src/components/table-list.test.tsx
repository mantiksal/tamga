import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { Table } from "./surface.js";

/* DAR KUTUDA LİSTE. jsdom kap sorgusunu çözmüyor; sözleşme iki yerde sınanıyor: bileşen sınıfları
   koyuyor, CSS kuralları kap sorgusunun içinde duruyor. Görünüşü tarayıcı testi ölçer. */
describe("Table · narrow", () => {
  const ciz = (narrow?: "scroll" | "list") =>
    render(
      <Table narrow={narrow}>
        <tbody>
          <tr>
            <td data-cell="primary">Ad</td>
          </tr>
        </tbody>
      </Table>,
    ).container;

  it("varsayılan scroll: kap sorgusu yok, eski tablo", () => {
    const c = ciz();
    expect(c.querySelector(".tamga-table-box")).toBeNull();
    expect(c.querySelector("table")!.className).not.toContain("tamga-table-list");
  });

  it("list: kutu kap sorgusu taşıyor, tablo liste sınıfını", () => {
    const c = ciz("list");
    expect(c.querySelector(".tamga-table-box")).not.toBeNull();
    expect(c.querySelector("table")!.className).toContain("tamga-table-list");
  });

  it("CSS: liste kuralları 600px'lik kap sorgusunun içinde, başlık satırı gizli ama yerinde", () => {
    const css = readFileSync(["src/kit.css", "packages/ui/src/kit.css"].find(existsSync)!, "utf8");
    const blok = css.slice(css.indexOf("@container (width < 37.5rem)"));
    expect(blok).toMatch(/\.tamga-table-list thead \{[^}]*clip-path: inset\(50%\)/);
    expect(blok).toMatch(/td\[data-cell="primary"\] \{[^}]*order: 1/);
    expect(blok).toMatch(/td\[data-cell="hidden"\] \{[^}]*display: none/);
    expect(blok).toMatch(/td\[data-unit\]::after/);
  });
});
