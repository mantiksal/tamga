import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CTAForm } from "./cta-form.js";

/* GERÇEK BİR FORM: etiket girdiye bağlı, not girdiyi açıklıyor, sonuç canlı bölgede. */
describe("CTAForm", () => {
  it("etiket ve not girdiye bağlı; gönderim engellenip çağırana gidiyor", () => {
    const onSubmit = vi.fn();
    render(
      <CTAForm label="E-posta" input={{ placeholder: "sen@ornek.com" }} note="Ayda bir, reklamsız." action={<button type="submit">Yazıl</button>} onSubmit={onSubmit} />,
    );
    const girdi = screen.getByRole("textbox", { name: "E-posta" });
    expect(girdi).toHaveAttribute("type", "email");
    expect(girdi).toHaveAccessibleDescription("Ayda bir, reklamsız.");
    fireEvent.submit(girdi.closest("form")!);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0]![0].defaultPrevented).toBe(true);
  });
  it("sonuç canlı bölgede, olumsuzda girdi geçersiz; hiza veride", () => {
    const { container, rerender } = render(<CTAForm label="E-posta" input={{}} action={<button type="submit">Yazıl</button>} />);
    expect(screen.getByRole("status").textContent).toBe("");
    expect(container.querySelector("form")!.getAttribute("data-align")).toBe("start");
    rerender(<CTAForm label="E-posta" input={{}} action={<button type="submit">Yazıl</button>} align="center" status={{ tone: "negative", text: "Adres eksik." }} />);
    expect(screen.getByRole("status").textContent).toBe("Adres eksik.");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector("form")!.getAttribute("data-align")).toBe("center");
  });
});
