import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { Combobox } from "./combobox.js";
import { PhoneField, UZUNLUK, countryForTimeZone } from "./phone-field.js";
import { KODLAR } from "./phone-data.js";

/* Seçili ülke kutunun yer tutucusunda yazılı (Combobox böyle gösteriyor), değerinde değil. */
/* TELEFON ALANI: ülke listeden, numara kutudan; değer E.164 ya da boş. Kayıtlı bir numara kendi
   ülkesini kendisi söylüyor; +1 gibi paylaşılan kodda alanın kendi ülkesi önce geliyor. */
const ETIKET = { country: "Ülke", number: "Numara", empty: "Ülke yok", clear: "Temizle", open: "Listeyi aç" };

describe("PhoneField", () => {
  it("saat diliminden ülke: İstanbul TR, UTC yok", () => {
    expect(countryForTimeZone("Europe/Istanbul")).toBe("TR");
    expect(countryForTimeZone("America/Toronto")).toBe("CA");
    expect(countryForTimeZone("UTC")).toBeUndefined();
    expect(countryForTimeZone(undefined)).toBeUndefined();
  });
  it("yazılan ulusal numara E.164 olur, baştaki 0 düşer; boşalınca değer boş", () => {
    const onChange = vi.fn();
    /* Kontrollü: değer geri besleniyor, gerçek formdaki gibi. */
    function Sahip() {
      const [v, setV] = useState("");
      return <PhoneField value={v} onChange={(n) => { setV(n); onChange(n); }} defaultCountry="DE" locale="en-US" labels={ETIKET} />;
    }
    render(<Sahip />);
    expect(screen.getByRole("combobox", { name: "Ülke" }).getAttribute("placeholder")).toBe("Germany +49");
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "0151 2345678" } });
    expect(onChange).toHaveBeenLastCalledWith("+491512345678");
    fireEvent.change(numara, { target: { value: "" } });
    expect(onChange).toHaveBeenLastCalledWith("");
  });
  it("kayıtlı değer kendi ülkesini çözüyor; + olmadan da; +1'de alanın ülkesi önce, en uzun kod kazanır", () => {
    const { rerender } = render(<PhoneField value="905550000000" onChange={vi.fn()} defaultCountry="DE" locale="en-US" labels={ETIKET} />);
    expect(screen.getByRole("combobox", { name: "Ülke" }).getAttribute("placeholder")).toBe("Türkiye +90");
    expect(screen.getByRole("textbox", { name: "Numara" })).toHaveValue("5550000000");
    rerender(<PhoneField value="+12125551234" onChange={vi.fn()} defaultCountry="CA" locale="en-US" labels={ETIKET} />);
    expect(screen.getByRole("combobox", { name: "Ülke" }).getAttribute("placeholder")).toBe("Canada +1");
    rerender(<PhoneField value="+12685551234" onChange={vi.fn()} defaultCountry="CA" locale="en-US" labels={ETIKET} />);
    expect(screen.getByRole("combobox", { name: "Ülke" }).getAttribute("placeholder")).toBe("Antigua & Barbuda +1268");
  });
  /* "+" YA DA "00" İLE YAZILAN NUMARA ULUSLARARASI: ülke kodu bir daha eklenmiyor, ülke numaradan
     seçiliyor; "+" olmadan bugünkü davranış, tahmin yok. */
  function Sahip({ ilk, onChange }: { ilk: string; onChange: (v: string) => void }) {
    const [v, setV] = useState("");
    return <PhoneField value={v} onChange={(n) => { setV(n); onChange(n); }} defaultCountry={ilk} locale="en-US" labels={ETIKET} />;
  }
  const ulke = () => screen.getByRole("combobox", { name: "Ülke" }).getAttribute("placeholder");
  it("\"+90…\" yazınca kod iki kez eklenmiyor; kutuda ulusal kısım kalıyor", () => {
    const onChange = vi.fn();
    render(<Sahip ilk="TR" onChange={onChange} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "+905551234567" } });
    expect(onChange).toHaveBeenLastCalledWith("+905551234567");
    expect(numara).toHaveValue("5551234567");
    expect(ulke()).toBe("Türkiye +90");
  });
  it("\"0090…\" de uluslararası", () => {
    const onChange = vi.fn();
    render(<Sahip ilk="TR" onChange={onChange} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Numara" }), { target: { value: "0090 555 123 45 67" } });
    expect(onChange).toHaveBeenLastCalledWith("+905551234567");
    expect(screen.getByRole("textbox", { name: "Numara" })).toHaveValue("5551234567");
  });
  it("başka ülkenin numarası yapıştırılınca ülke değişiyor; boşluk, tire, parantez temizleniyor", () => {
    const onChange = vi.fn();
    render(<Sahip ilk="TR" onChange={onChange} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "+49 (30) 1234-567" } });
    expect(ulke()).toBe("Germany +49");
    expect(numara).toHaveValue("301234567");
    expect(onChange).toHaveBeenLastCalledWith("+49301234567");
    fireEvent.change(numara, { target: { value: "+90 (555) 123-45-67" } });
    expect(ulke()).toBe("Türkiye +90");
    expect(onChange).toHaveBeenLastCalledWith("+905551234567");
  });
  it("\"+\" olmadan tahmin yok: 905… ulusal numara sayılıyor", () => {
    const onChange = vi.fn();
    render(<Sahip ilk="TR" onChange={onChange} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Numara" }), { target: { value: "905551234567" } });
    expect(onChange).toHaveBeenLastCalledWith("+90905551234567");
    expect(ulke()).toBe("Türkiye +90");
  });
  it("yarım \"+49\" kutuda duruyor; ilk ulusal rakamla ülke listeye geçiyor, kutuda o rakam kalıyor", () => {
    const onChange = vi.fn();
    render(<Sahip ilk="TR" onChange={onChange} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "+" } });
    expect(numara).toHaveValue("+");
    expect(onChange).toHaveBeenLastCalledWith("");
    fireEvent.change(numara, { target: { value: "+49" } });
    expect(numara).toHaveValue("+49");
    expect(ulke()).toBe("Türkiye +90");
    fireEvent.change(numara, { target: { value: "+493" } });
    expect(ulke()).toBe("Germany +49");
    expect(numara).toHaveValue("3");
    expect(onChange).toHaveBeenLastCalledWith("+493");
    fireEvent.change(numara, { target: { value: "301234567" } });
    expect(onChange).toHaveBeenLastCalledWith("+49301234567");
  });
  it("paylaşılan kodda (+1) daha uzun kod mümkünken bekliyor; çözülünce önce seçili ülke, sonra varsayılan", () => {
    const onChange = vi.fn();
    render(<Sahip ilk="US" onChange={onChange} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "+1" } });
    expect(numara).toHaveValue("+1");
    fireEvent.change(numara, { target: { value: "+12125551234" } });
    expect(ulke()).toBe("United States +1");
    /* Kanada seçiliyken "+1…" yapıştıran Kanada'da kalıyor. */
    fireEvent.change(screen.getByRole("combobox", { name: "Ülke" }), { target: { value: "Canada" } });
    fireEvent.click(screen.getByRole("option", { name: "Canada +1" }));
    fireEvent.change(numara, { target: { value: "+1 416 555 1234" } });
    expect(ulke()).toBe("Canada +1");
    expect(onChange).toHaveBeenLastCalledWith("+14165551234");
    fireEvent.change(numara, { target: { value: "+1268 555 1234" } });
    expect(ulke()).toBe("Antigua & Barbuda +1268");
    expect(onChange).toHaveBeenLastCalledWith("+12685551234");
  });
  /* UYMAYAN NUMARA SÖYLENİYOR: ülke başına uzunluk libphonenumber'dan; kontrol kutudan çıkınca ya da
     yapıştırınca, yazarken değil; uymayan ama başka ülkeye uyan rakamlara öneri, düğmeyle seçim. */
  const UYUM = {
    ...ETIKET,
    tooShort: (c: string) => `${c} için kısa`,
    tooLong: (c: string) => `${c} için uzun`,
    errorPrefix: "Hata:",
    suggest: (c: string) => `${c} numarası mı?`,
    switchTo: (c: string) => `${c}'yi seç`,
  };
  function Uyumlu({ ilk, onChange, onCheck }: { ilk: string; onChange?: (v: string) => void; onCheck: (s: string) => void }) {
    const [v, setV] = useState("");
    return <PhoneField value={v} onChange={(n) => { setV(n); onChange?.(n); }} onCheck={onCheck} defaultCountry={ilk} locale="en-US" labels={UYUM} />;
  }
  it("listedeki her ülkenin bir uzunluk değeri var", () => {
    for (const parca of KODLAR.split(" ")) {
      const iso = parca.slice(0, 2);
      expect(UZUNLUK.get(iso)?.length, iso).toBeGreaterThan(0);
    }
    expect(UZUNLUK.get("TR")).toContain(10);
    expect(UZUNLUK.get("US")).toEqual([10]);
  });
  it("ABD + 12 hane: kutudan çıkınca uzun; kutu invalid, hata satırı okunuyor; onCheck 'long'", () => {
    const onCheck = vi.fn();
    render(<Uyumlu ilk="US" onCheck={onCheck} />);
    expect(onCheck).toHaveBeenLastCalledWith("ok");
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "212555123456" } });
    expect(onCheck).toHaveBeenLastCalledWith("long");
    expect(numara.getAttribute("aria-invalid")).toBeNull();
    fireEvent.blur(numara);
    expect(numara.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("United States için uzun")).toBeTruthy();
    expect(numara.getAttribute("aria-describedby")).toContain("-error");
  });
  it("TR + 9 hane: yazarken hata yok, kutudan çıkınca kısa; uyan numarada hata ve öneri yok; boş geçerli", () => {
    const onCheck = vi.fn();
    render(<Uyumlu ilk="TR" onCheck={onCheck} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "555123456" } });
    expect(screen.queryByText("Türkiye için kısa")).toBeNull();
    fireEvent.blur(numara);
    expect(screen.getByText("Türkiye için kısa")).toBeTruthy();
    expect(onCheck).toHaveBeenLastCalledWith("short");
    fireEvent.change(numara, { target: { value: "5551234567" } });
    fireEvent.blur(numara);
    expect(screen.queryByText("Türkiye için kısa")).toBeNull();
    expect(screen.queryByRole("button", { name: /seç$/ })).toBeNull();
    expect(onCheck).toHaveBeenLastCalledWith("ok");
    fireEvent.change(numara, { target: { value: "" } });
    fireEvent.blur(numara);
    expect(onCheck).toHaveBeenLastCalledWith("ok");
    expect(numara.getAttribute("aria-invalid")).toBeNull();
  });
  it("ABD + 905510792673: Türkiye önerisi; düğme ülkeyi değiştiriyor, kutuda 5510792673, değer +905510792673", () => {
    const onChange = vi.fn();
    const onCheck = vi.fn();
    render(<Uyumlu ilk="US" onChange={onChange} onCheck={onCheck} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.change(numara, { target: { value: "905510792673" } });
    expect(onChange).toHaveBeenLastCalledWith("+1905510792673");
    fireEvent.blur(numara);
    expect(screen.getByText("Türkiye numarası mı?")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Türkiye'yi seç" }));
    expect(ulke()).toBe("Türkiye +90");
    expect(numara).toHaveValue("5510792673");
    expect(onChange).toHaveBeenLastCalledWith("+905510792673");
    expect(onCheck).toHaveBeenLastCalledWith("ok");
    expect(screen.queryByText("Türkiye numarası mı?")).toBeNull();
  });
  it("yapıştırınca kontrol hemen; etiket verilmeyince alan susuyor ama onCheck konuşuyor", () => {
    const onCheck = vi.fn();
    render(<Uyumlu ilk="US" onCheck={onCheck} />);
    const numara = screen.getByRole("textbox", { name: "Numara" });
    fireEvent.paste(numara);
    fireEvent.change(numara, { target: { value: "212 555 12" } });
    expect(screen.getByText("United States için kısa")).toBeTruthy();
    const sessiz = vi.fn();
    render(<PhoneField value="+1905510792673" onChange={vi.fn()} onCheck={sessiz} defaultCountry="US" locale="en-US" labels={ETIKET} />);
    expect(sessiz).toHaveBeenLastCalledWith("long");
    expect(screen.queryByText(/için uzun/)).toBeNull();
  });
  it("ülke listesi boşaltılamıyor (× yok); id ve aria-describedby numara kutusuna", () => {
    render(<PhoneField id="tel" value="+905550000000" onChange={vi.fn()} aria-describedby="not" locale="en-US" labels={ETIKET} />);
    expect(screen.queryByRole("button", { name: "Temizle" })).toBeNull();
    const numara = screen.getByRole("textbox", { name: "Numara" });
    expect(numara.id).toBe("tel");
    expect(numara.getAttribute("aria-describedby")).toBe("not");
  });
});

describe("Combobox · clearable ve sabit liste", () => {
  const SEC = [{ value: "a", label: "Alfa" }, { value: "b", label: "Beta" }];
  const L = { empty: "Yok", clear: "Temizle", open: "Aç" };
  it("clearable varsayılan açık: × var; false: yok", () => {
    const { rerender } = render(<Combobox options={SEC} value="a" onChange={vi.fn()} placeholder="Seç" aria-label="Harf" labels={L} />);
    expect(screen.getByRole("button", { name: "Temizle" })).toBeTruthy();
    rerender(<Combobox options={SEC} value="a" onChange={vi.fn()} placeholder="Seç" aria-label="Harf" labels={L} clearable={false} />);
    expect(screen.queryByRole("button", { name: "Temizle" })).toBeNull();
  });
  it("liste açılınca fixed ve kutunun genişliğinde; altında yer yoksa üstüne açılıyor", () => {
    const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect");
    rect.mockImplementation(function (this: HTMLElement) {
      const liste = this.getAttribute("role") === "listbox";
      const h = liste ? 300 : 40;
      const top = liste ? 0 : 500;
      return { top, bottom: top + h, left: 100, right: 420, width: 320, height: h, x: 100, y: top, toJSON() {} } as DOMRect;
    });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 600 });
    render(<Combobox options={SEC} onChange={vi.fn()} placeholder="Seç" aria-label="Harf" labels={L} />);
    fireEvent.click(screen.getByRole("button", { name: "Aç" }));
    const liste = screen.getByRole("listbox");
    expect(liste.style.position).toBe("fixed");
    expect(liste.style.width).toBe("320px");
    expect(liste.style.left).toBe("100px");
    expect(liste.style.top).toBe("192px");
    rect.mockRestore();
  });
});
