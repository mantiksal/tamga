import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Timeline } from "./timeline.js";

const DURAKLAR = [
  { date: "Ekim", title: "Toplu işlem", text: "Yüz fotoğraf tek sürükleme.", state: "done" },
  { date: "Kasım", title: "Pazaryeri ölçüleri", state: "current", media: <img alt="" data-testid="g" />, "data-durak": "olcu" },
  { date: "Aralık", title: "Windows", state: "todo" },
] as const;

/* SIRALI LİSTE: duraklar li, şu anki durak aria-current; durum veride, varsayılan done. */
describe("Timeline", () => {
  it("duraklar sırayla, şu anki işaretli, kanca durağa iniyor", () => {
    const { container } = render(<Timeline items={DURAKLAR} />);
    const duraklar = screen.getAllByRole("listitem");
    expect(duraklar).toHaveLength(3);
    expect(duraklar[1]!.getAttribute("aria-current")).toBe("step");
    expect(duraklar[0]!.hasAttribute("aria-current")).toBe(false);
    expect(duraklar[2]!.getAttribute("data-state")).toBe("todo");
    expect(container.querySelector('li[data-durak="olcu"] .tamga-site-timeline-media [data-testid="g"]')).not.toBeNull();
    expect(duraklar[0]!.querySelector(".tamga-site-timeline-date")!.textContent).toBe("Ekim");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });
  it("varsayılan durum done; başlık düzeyi seçilebiliyor", () => {
    render(<Timeline items={[{ title: "A" }]} as="h2" />);
    expect(screen.getByRole("listitem").getAttribute("data-state")).toBe("done");
    expect(screen.getByRole("heading", { level: 2 })).toBeTruthy();
  });
});
