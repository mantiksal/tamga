import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TimeField } from "./time-field.js";

const LABELS = { hour: "Saat", minute: "Dakika", period: "Öğle" };
const ac = (ad: string) => fireEvent.click(screen.getByRole("button", { name: new RegExp(ad) }));
const secenekler = () => screen.getAllByRole("option").map((o) => o.textContent);

/* SAAT İKİ KUTU, DEĞER "HH:MM": tarayıcının saat alanı Safari ve Firefox'ta seçici açmıyordu. */
describe("TimeField", () => {
  it("dakika adımı 15, değer HH:MM", () => {
    const onChange = vi.fn();
    render(<TimeField locale="tr-TR" value="09:00" onChange={onChange} labels={LABELS} />);
    ac("Dakika");
    expect(secenekler()).toEqual(["00", "15", "30", "45"]);
    fireEvent.click(screen.getByRole("option", { name: "30" }));
    expect(onChange).toHaveBeenCalledWith("09:30");
  });

  it("ızgara dışı kayıtlı dakika yuvarlanmıyor, seçeneklere ekleniyor", () => {
    render(<TimeField locale="tr-TR" value="09:07" labels={LABELS} />);
    ac("Dakika");
    expect(secenekler()).toEqual(["00", "07", "15", "30", "45"]);
  });

  it("min ve max dışı saat sunulmuyor, saat değişimi aralığa kısılıyor", () => {
    const onChange = vi.fn();
    render(<TimeField locale="tr-TR" value="09:00" min="08:30" max="18:00" onChange={onChange} labels={LABELS} />);
    ac("Saat");
    expect(secenekler()[0]).toBe("08");
    expect(secenekler().at(-1)).toBe("18");
    fireEvent.click(screen.getByRole("option", { name: "08" }));
    expect(onChange).toHaveBeenCalledWith("08:30");
  });

  it("boş alanda dakika kapalı; saat seçmek ilk geçerli dakikayı alır", () => {
    const onChange = vi.fn();
    render(<TimeField locale="tr-TR" onChange={onChange} labels={LABELS} />);
    expect(screen.getByRole("button", { name: /Dakika/ })).toBeDisabled();
    ac("Saat");
    fireEvent.click(screen.getByRole("option", { name: "14" }));
    expect(onChange).toHaveBeenCalledWith("14:00");
  });

  it("12 saatlik yerelde öğle kutusu var", () => {
    render(<TimeField locale="en-US" value="14:15" labels={LABELS} />);
    expect(screen.getByRole("button", { name: /Öğle/ })).toBeInTheDocument();
    ac("Saat");
    /* Yalnız seçili yarım: 12 saat, 12'den başlıyor (öğlen). */
    expect(secenekler()).toHaveLength(12);
    expect(secenekler()[0]).toBe("12");
  });
});
