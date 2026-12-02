import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Statistic } from "./statistic.js";

/* SAYI ÖNCE, ETİKET SONRA; not verilmezse hiç yok. Boy, ton ve hiza veride. */
describe("Statistic", () => {
  it("sayı, etiket ve not sırayla; varsayılanlar veride", () => {
    const { container } = render(<Statistic value="12.400" label="fotoğraf" note="bu ay" />);
    const kok = container.querySelector(".tamga-site-stat")!;
    expect(kok.children[0]!.textContent).toBe("12.400");
    expect(kok.children[1]!.textContent).toBe("fotoğraf");
    expect(kok.children[2]!.textContent).toBe("bu ay");
    expect(kok.getAttribute("data-size")).toBe("md");
    expect(kok.getAttribute("data-tone")).toBe("ink");
    expect(kok.classList.contains("tamga-site-stat-frame")).toBe(false);
  });
  it("notsuz iki çocuk; çerçeve, boy, ton ve hiza seçilebiliyor", () => {
    const { container } = render(<Statistic value="%98" label="memnun" size="lg" tone="accent" frame align="center" data-stat="memnun" />);
    const kok = container.querySelector(".tamga-site-stat")!;
    expect(kok.children).toHaveLength(2);
    expect(kok.classList.contains("tamga-site-stat-frame")).toBe(true);
    expect(kok.getAttribute("data-size")).toBe("lg");
    expect(kok.getAttribute("data-tone")).toBe("accent");
    expect(kok.getAttribute("data-align")).toBe("center");
    expect(kok.getAttribute("data-stat")).toBe("memnun");
  });
});
