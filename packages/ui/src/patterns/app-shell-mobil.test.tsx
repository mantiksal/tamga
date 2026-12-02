import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AppShell } from "./app-shell.js";
import { Search } from "../components/icons.js";

/* TELEFONDA RAY YOK, MENÜ ÇEKMECEDE. 390px'lik ekranda geniş ray yarım ekranı alıyor, içerik
   sıkışıp kesiliyordu. Görünürlük CSS'in (`max-md:hidden`, `md:hidden`); burada sözleşme sınanıyor:
   düğmenin adı ve durumu, çekmecenin içeriği, girişe dokununca kapanması. */

const LABELS = { home: "Ana sayfa", primaryNav: "Ana menü", openMenu: "Menüyü aç", closeMenu: "Menüyü kapat" };

const ciz = (props: Partial<React.ComponentProps<typeof AppShell>> = {}) =>
  render(
    <AppShell
      nav={[
        { key: "home", href: "/", label: "Genel bakış", icon: Search },
        { key: "users", href: "/users", label: "Kullanıcılar", icon: Search, section: "Yönetim" },
      ]}
      activePath="/"
      rail="narrow"
      labels={LABELS}
      {...props}
    >
      <p>gövde</p>
    </AppShell>,
  );

describe("AppShell · telefon menüsü", () => {
  it("ray telefonda gizli, menü düğmesi masaüstünde gizli", () => {
    const { container } = ciz();
    expect(container.querySelector("aside")!.className).toContain("max-md:hidden");
    expect(screen.getByRole("button", { name: "Menüyü aç" }).className).toContain("md:hidden");
  });

  it("düğme çekmeceyi açar; aria-expanded ve aria-controls çekmeceye bağlı", () => {
    ciz();
    const dugme = screen.getByRole("button", { name: "Menüyü aç" });
    expect(dugme).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(dugme);
    const cekmece = screen.getByRole("dialog", { name: "Ana menü" });
    expect(dugme).toHaveAttribute("aria-expanded", "true");
    expect(cekmece.id).toBe(dugme.getAttribute("aria-controls"));
    expect(screen.getByRole("button", { name: "Menüyü kapat" })).toBeInTheDocument();
  });

  it("çekmece dar rayda da geniş çizilir: etiketler ve bölüm başlığı görünür", () => {
    ciz();
    fireEvent.click(screen.getByRole("button", { name: "Menüyü aç" }));
    const cekmece = screen.getByRole("dialog");
    expect(cekmece.textContent).toContain("Kullanıcılar");
    expect(cekmece.querySelector("button[aria-expanded]")?.textContent).toContain("Yönetim");
  });

  it("bir girişe dokunmak çekmeceyi kapatır; bölüm başlığı kapatmaz", () => {
    const sec = vi.fn();
    ciz({ nav: [{ key: "a", onSelect: sec, label: "Ekran", icon: Search, section: "Bölüm" }] });
    fireEvent.click(screen.getByRole("button", { name: "Menüyü aç" }));
    fireEvent.click(screen.getByRole("dialog").querySelector("button[aria-expanded]")!);
    expect(screen.queryByRole("dialog")).not.toBeNull();
    fireEvent.click(screen.getByRole("dialog").querySelector('[data-nav="a"]')!);
    expect(sec).toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("adres değişince çekmece kapanır", () => {
    const { rerender } = ciz();
    fireEvent.click(screen.getByRole("button", { name: "Menüyü aç" }));
    rerender(
      <AppShell nav={[{ key: "home", href: "/", label: "Genel bakış", icon: Search }]} activePath="/users" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("openMenu ve closeMenu verilmezse ikisi de primaryNav", () => {
    ciz({ labels: { home: "Ana sayfa", primaryNav: "Ana menü" } });
    fireEvent.click(screen.getByRole("button", { name: "Ana menü" }));
    expect(screen.getByRole("dialog", { name: "Ana menü" })).toBeInTheDocument();
  });
});
