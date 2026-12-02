import { describe, expect, it } from "vitest";
import { act, fireEvent, render, within } from "@testing-library/react";
import { useState } from "react";
import { Dialog, DropdownMenu, Popover, Tooltip } from "./overlay.js";
import { Sheet } from "./primitives.js";

/* ESC YALNIZ EN ÜSTTEKİ KATMANI KAPATIR. Her katman kendi Esc dinleyicisini kuruyordu ve hangisinin
   önce çalışacağını kayıt sırası belirliyordu: doküman sitesinin ana sayfasında açık başlayan bir menü
   (`defaultOpen`), klavyeyle açılan çekmecenin Esc'ini yutuyordu ve çekmece kapanmıyordu. */

const esc = () => fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });

const menu = (props: { defaultOpen?: boolean; openOnHover?: boolean } = {}) => (
  <DropdownMenu
    {...props}
    trigger={<button type="button">Eylemler</button>}
    items={[{ label: "Düzenle" }, { label: "Kopyala" }]}
  />
);

function SheetIle({ children, ic }: { children?: React.ReactNode; ic?: React.ReactNode }) {
  const [acik, setAcik] = useState(false);
  return (
    <>
      {children}
      <button type="button" onClick={() => setAcik(true)}>
        Menüyü aç
      </button>
      <Sheet open={acik} onClose={() => setAcik(false)} title="Menü" closeLabel="Menüyü kapat" side="start">
        <a href="/a">Bağlantı</a>
        {ic}
      </Sheet>
    </>
  );
}

function DialogIle({ children, ic, baslangic = false }: { children?: React.ReactNode; ic?: React.ReactNode; baslangic?: boolean }) {
  const [acik, setAcik] = useState(baslangic);
  return (
    <>
      {children}
      <button type="button" onClick={() => setAcik(true)}>
        Diyaloğu aç
      </button>
      <Dialog open={acik} onClose={() => setAcik(false)} title="Diyalog" closeLabel="Kapat">
        <input aria-label="Ad" />
        {ic}
      </Dialog>
    </>
  );
}

describe("Esc · katman yığını", () => {
  it("vitrin: açık başlayan menünün üstünde açılan çekmece ilk Esc'te kapanır, menü ikincisinde", () => {
    /* Doküman sitesinin ana sayfasındaki düzen: `defaultOpen` + `openOnHover` menü ve yanında ipucu. */
    const { getByRole, queryByRole, getAllByRole } = render(
      <SheetIle>
        {menu({ defaultOpen: true, openOnHover: true })}
        <Tooltip label="Kopyalandı">
          <button type="button" aria-label="Kopyala" />
        </Tooltip>
      </SheetIle>,
    );
    expect(queryByRole("menu")).not.toBeNull();
    getByRole("button", { name: "Menüyü aç" }).focus();
    fireEvent.click(getByRole("button", { name: "Menüyü aç" }));
    expect(getAllByRole("dialog")).toHaveLength(1);

    esc();
    expect(queryByRole("dialog")).toBeNull();
    expect(queryByRole("menu")).not.toBeNull();

    esc();
    expect(queryByRole("menu")).toBeNull();
  });

  it("çekmece kapanınca odak açan düğmeye döner", () => {
    const { getByRole } = render(<SheetIle>{menu({ defaultOpen: true })}</SheetIle>);
    const ac = getByRole("button", { name: "Menüyü aç" });
    ac.focus();
    fireEvent.click(ac);
    esc();
    expect(document.activeElement).toBe(ac);
  });

  it("açık bir popover'ın üstünde açılan diyalog önce kapanır", () => {
    const { getByRole, queryByRole, queryByText } = render(
      <DialogIle>
        <Popover trigger={<button type="button">Süzgeç</button>} title="Süzgeç">
          <p>Süzgeç içeriği</p>
        </Popover>
      </DialogIle>,
    );
    fireEvent.click(getByRole("button", { name: "Süzgeç" }));
    expect(queryByText("Süzgeç içeriği")).not.toBeNull();
    fireEvent.click(getByRole("button", { name: "Diyaloğu aç" }));

    esc();
    expect(queryByRole("dialog", { name: "Diyalog" })).toBeNull();
    expect(queryByText("Süzgeç içeriği")).not.toBeNull();
    esc();
    expect(queryByText("Süzgeç içeriği")).toBeNull();
  });

  it("diyaloğun içinde açılan popover önce kapanır, diyalog yerinde kalır", () => {
    const { getByRole, queryByRole, queryByText } = render(
      <DialogIle
        baslangic
        ic={
          <Popover trigger={<button type="button">Ayrıntı</button>} title="Ayrıntı">
            <p>Ayrıntı içeriği</p>
          </Popover>
        }
      />,
    );
    fireEvent.click(getByRole("button", { name: "Ayrıntı" }));
    expect(queryByText("Ayrıntı içeriği")).not.toBeNull();
    esc();
    expect(queryByText("Ayrıntı içeriği")).toBeNull();
    expect(queryByRole("dialog", { name: "Diyalog" })).not.toBeNull();
    esc();
    expect(queryByRole("dialog", { name: "Diyalog" })).toBeNull();
  });

  it("aynı anda açılan iç içe katmanlarda içteki önce kapanır (açık başlayan menü diyaloğun içinde)", () => {
    /* React içtekinin etkisini önce çalıştırıyor: kayıt sırasına güvenilseydi diyalog önce kapanırdı. */
    const { queryByRole } = render(<DialogIle baslangic ic={menu({ defaultOpen: true })} />);
    expect(queryByRole("menu")).not.toBeNull();
    esc();
    expect(queryByRole("menu")).toBeNull();
    expect(queryByRole("dialog", { name: "Diyalog" })).not.toBeNull();
  });

  it("çekmecenin içinden açılan diyalog önce kapanır, çekmece kalır", () => {
    const { getByRole, queryByRole } = render(<SheetIle ic={<DialogIle />} />);
    fireEvent.click(getByRole("button", { name: "Menüyü aç" }));
    const cekmece = getByRole("dialog", { name: "Menü" });
    fireEvent.click(within(cekmece).getByRole("button", { name: "Diyaloğu aç" }));
    expect(queryByRole("dialog", { name: "Diyalog" })).not.toBeNull();

    esc();
    expect(queryByRole("dialog", { name: "Diyalog" })).toBeNull();
    expect(queryByRole("dialog", { name: "Menü" })).not.toBeNull();
    esc();
    expect(queryByRole("dialog", { name: "Menü" })).toBeNull();
  });

  it("diyaloğun içindeki menü Esc'i kendi tüketir: bir basış bir katman", () => {
    const { getByRole, queryByRole } = render(<DialogIle baslangic ic={menu()} />);
    fireEvent.click(getByRole("button", { name: "Eylemler" }));
    expect(queryByRole("menu")).not.toBeNull();
    esc();
    expect(queryByRole("menu")).toBeNull();
    expect(queryByRole("dialog", { name: "Diyalog" })).not.toBeNull();
  });

  it("odak katmanın dışındayken de Esc en üsttekini kapatır", () => {
    const { getByRole, queryByRole } = render(
      <>
        {menu({ defaultOpen: true })}
        <button type="button">Dışarıda</button>
      </>,
    );
    getByRole("button", { name: "Dışarıda" }).focus();
    esc();
    expect(queryByRole("menu")).toBeNull();
  });

  it("kapanan katman yığından çıkar: sonraki Esc alttakine gider, boş yığında hiçbir şey olmaz", () => {
    const { getByRole, queryByRole, unmount } = render(<SheetIle>{menu({ defaultOpen: true })}</SheetIle>);
    fireEvent.click(getByRole("button", { name: "Menüyü aç" }));
    /* Kapatma düğmesiyle kapanan çekmece de yığından çıkmalı. */
    fireEvent.click(getByRole("button", { name: "Menüyü kapat" }));
    esc();
    expect(queryByRole("menu")).toBeNull();
    unmount();
    const olay = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    act(() => {
      document.body.dispatchEvent(olay);
    });
    expect(olay.defaultPrevented).toBe(false);
  });
});
