import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Bento } from "./bento.js";

const KUTULAR = [
  { title: "Vardiya", text: "Sürükle, bırak.", visual: <img alt="" data-testid="g" />, span: 4, ground: "wash", layout: "side", "data-kutu": "vardiya" },
  { title: "İzin", rows: 2, ground: "ink" },
  { title: "Puantaj", action: <a href="/p">Gör</a> },
] as const;

/* HER KUTU VERİSİNİ TAŞIR: span, rows, zemin ve düzen veride; görsel ve eylem verilince var. */
describe("Bento", () => {
  it("kutular sırayla, ölçüleri ve zemini veride, kanca kutuda", () => {
    const { container } = render(<Bento items={KUTULAR} />);
    const kutular = container.querySelectorAll(".tamga-site-bento-box");
    expect(kutular).toHaveLength(3);
    expect(kutular[0]!.getAttribute("data-span")).toBe("4");
    expect(kutular[0]!.getAttribute("data-ground")).toBe("wash");
    expect(kutular[0]!.getAttribute("data-layout")).toBe("side");
    expect(kutular[0]!.getAttribute("data-kutu")).toBe("vardiya");
    expect(kutular[0]!.querySelector(".tamga-site-bento-visual [data-testid='g']")).not.toBeNull();
    expect(kutular[1]!.getAttribute("data-rows")).toBe("2");
    expect(kutular[1]!.getAttribute("data-ground")).toBe("ink");
    expect(kutular[1]!.querySelector(".tamga-site-bento-visual")).toBeNull();
  });
  it("varsayılan: üç sütun, bir satır, sayfa zemini, görsel altta; başlık h3", () => {
    const { container } = render(<Bento items={KUTULAR} />);
    const son = container.querySelectorAll(".tamga-site-bento-box")[2]!;
    expect(son.getAttribute("data-span")).toBe("3");
    expect(son.getAttribute("data-rows")).toBe("1");
    expect(son.getAttribute("data-ground")).toBe("page");
    expect(son.getAttribute("data-layout")).toBe("stack");
    expect(son.querySelector(".tamga-site-bento-action a")).toBe(screen.getByRole("link", { name: "Gör" }));
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });
});
