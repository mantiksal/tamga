import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ComparisonTable } from "./comparison-table.js";

const L = { feature: "Özellik", yes: "Dahil", no: "Dahil değil" };
const SUTUNLAR = [
  { name: "Solo" },
  { name: "Ekip", note: "3 koltuk", featured: true, action: <a href="/al">Satın al</a>, "data-plan": "ekip" },
];
const SATIRLAR = [
  { label: "Arka plan kaldırma", values: [true, true] },
  { label: "Toplu işlem", values: [false, true], "data-satir": "toplu" },
  { label: "Koltuk", values: ["1", "3"] },
];

/* GERÇEK BİR TABLO: başlıklar th, tik ve çizgi okunur adla; öne çıkan sütun her hücrede işaretli. */
describe("ComparisonTable", () => {
  it("tik ve çizgi erişilebilir adla, metin olduğu gibi", () => {
    render(<ComparisonTable columns={SUTUNLAR} rows={SATIRLAR} labels={L} caption="Planlar" />);
    expect(screen.getByRole("table", { name: "Planlar" })).toBeTruthy();
    expect(screen.getAllByRole("img", { name: "Dahil" })).toHaveLength(3);
    expect(screen.getAllByRole("img", { name: "Dahil değil" })).toHaveLength(1);
    expect(screen.getByRole("columnheader", { name: /Ekip/ })).toBeTruthy();
    expect(screen.getByRole("rowheader", { name: "Koltuk" })).toBeTruthy();
    expect(screen.getByRole("cell", { name: "3" })).toBeTruthy();
  });
  it("öne çıkan sütun başlıkta, hücrede ve eylemde işaretli; kancalar iniyor", () => {
    const { container } = render(<ComparisonTable columns={SUTUNLAR} rows={SATIRLAR} labels={L} />);
    expect(container.querySelectorAll("[data-featured]")).toHaveLength(1 + SATIRLAR.length + 1);
    expect(container.querySelector('th[data-plan="ekip"]')).not.toBeNull();
    expect(container.querySelector('tr[data-satir="toplu"]')).not.toBeNull();
    expect(container.querySelector("tfoot .tamga-site-compare-action a")).toBe(screen.getByRole("link", { name: "Satın al" }));
  });
  it("eylem yoksa tfoot yok", () => {
    const { container } = render(<ComparisonTable columns={[{ name: "A" }]} rows={[{ label: "x", values: [true] }]} labels={L} />);
    expect(container.querySelector("tfoot")).toBeNull();
  });
});
