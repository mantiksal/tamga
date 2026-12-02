import { describe, expect, it } from "vitest";
import { oklchToHex } from "../lib/color.js";
import { brandPaletteCss, makeBrandPalette } from "./palette.js";

/*
 * Brand paleti bir formül değil bir ÖLÇÜM sözü veriyor: hangi renkler girilirse girilsin her yazı
 * zemininde okunur. Birkaç örnekle değil, ton × açıklık × zemin ızgarasıyla sınanıyor; tek bir
 * örneğin geçmesi sarı bir markanın ya da koyu bir zeminin geçeceğini söylemiyor.
 */
const TONLAR = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const ACIKLIK = [0.3, 0.5, 0.7, 0.9];
const ZEMINLER = [undefined, "#efe2cf", "#f2f0f7", "#ffffff", "#e9f5ee", "#3a3027", "#101820"];

describe("makeBrandPalette", () => {
  it("girilen eylem, işaret ve açık zemin olduğu gibi kalır (okunuyorsa)", () => {
    const p = makeBrandPalette({ action: "#b8401b", mark: "#1f2a5c", ground: "#efe2cf" });
    expect(p.light["--color-accent"]).toBe("#b8401b");
    expect(p.light["--color-mark"]).toBe("#1f2a5c");
    expect(p.light["--color-page"]).toBe("#efe2cf");
    expect(p.notes).toEqual([]);
  });

  it("işaret rengi yazı olarak kullanılmaz: üstündeki yazı ölçülerek seçilir", () => {
    const p = makeBrandPalette({ action: "#5e00d1", mark: "#19d9b4", ground: "#f2f0f7" });
    /* Turkuazın üstüne koyu yazı. */
    expect(p.light["--color-mark-ink"]).toBe(p.light["--color-ink"]);
  });

  it("çok koyu bir açık tema zemini kaydırılır ve not düşülür", () => {
    const p = makeBrandPalette({ action: "#e5683f", mark: "#9aa6e0", ground: "#3a3027" });
    expect(p.notes.some((n) => n.token === "page" && n.theme === "light")).toBe(true);
  });

  it("ek renklerin her biri kendi yazısını alır", () => {
    const p = makeBrandPalette({ action: "#5e00d1", mark: "#19d9b4", swatches: { sari: "#edcb6f", lacivert: "#1f2a5c" } });
    expect(p.light["--color-swatch-sari-ink"]).toBe(p.light["--color-ink"]);
    expect(p.light["--color-swatch-lacivert-ink"]).toBe(p.light["--color-shell"]);
  });

  it("geçersiz bir kodda fırlatır", () => {
    expect(() => makeBrandPalette({ action: "#12", mark: "#1f2a5c" })).toThrow();
    expect(() => makeBrandPalette({ action: "#b8401b", mark: "#1f2a5c", swatches: { x: "mavi" } })).toThrow();
  });

  it("her ton, açıklık ve zemin birleşiminde bütün ölçümler geçer", () => {
    const kalan: string[] = [];
    for (const h of TONLAR)
      for (const l of ACIKLIK)
        for (const ground of ZEMINLER) {
          const action = oklchToHex({ l, c: 0.16, h });
          const mark = oklchToHex({ l: 1.2 - l, c: 0.12, h: (h + 150) % 360 });
          const p = makeBrandPalette({ action, mark, ground, swatches: { ek: oklchToHex({ l: 0.85, c: 0.1, h: (h + 60) % 360 }) } });
          for (const m of [...p.measurements.light, ...p.measurements.dark])
            if (!m.passed) kalan.push(`${action}/${mark}/${ground ?? "-"} ${m.name} ${m.value}<${m.threshold}`);
        }
    expect(kalan).toEqual([]);
  });

  it("CSS iki seçiciyle çıkar", () => {
    const css = brandPaletteCss(makeBrandPalette({ action: "#b8401b", mark: "#1f2a5c" }), { selector: "[data-marka=kum]", darkSelector: "[data-marka=kum].dark" });
    expect(css).toContain("[data-marka=kum] {");
    expect(css).toContain("[data-marka=kum].dark {");
    expect(css).toContain("--color-mark: #1f2a5c;");
  });
});
