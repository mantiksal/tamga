import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Prose } from "./prose.js";

/* GÖVDE BİR SARGI: içeriğe dokunmaz, boyu ve satır uzunluğunu verir. */
describe("Prose", () => {
  it("içerik olduğu gibi; boy ve ölçü veride", () => {
    const { container } = render(
      <Prose>
        <h2>Başlık</h2>
        <p>Paragraf</p>
      </Prose>,
    );
    const kok = container.querySelector(".tamga-site-prose") as HTMLElement;
    expect(kok.getAttribute("data-size")).toBe("md");
    expect(kok.style.maxWidth).toBe("68ch");
    expect(kok.querySelector("h2")!.textContent).toBe("Başlık");
  });
  it("html dizgesi doğrudan çocuk olur, children çizilmez", () => {
    const { container } = render(
      <Prose html="<h2>Başlık</h2><ul><li>Madde</li></ul>">
        <p>çizilmez</p>
      </Prose>,
    );
    const kok = container.querySelector(".tamga-site-prose")!;
    expect(kok.children).toHaveLength(2);
    expect(kok.children[0]!.tagName).toBe("H2");
    expect(kok.querySelector("ul > li")!.textContent).toBe("Madde");
    expect(kok.textContent).not.toContain("çizilmez");
  });
  it("ölçü 0 sınırsız; lg boy", () => {
    const { container } = render(
      <Prose size="lg" measure={0} data-yazi="x">
        <p>y</p>
      </Prose>,
    );
    const kok = container.querySelector(".tamga-site-prose") as HTMLElement;
    expect(kok.style.maxWidth).toBe("");
    expect(kok.getAttribute("data-size")).toBe("lg");
    expect(kok.getAttribute("data-yazi")).toBe("x");
  });
});
