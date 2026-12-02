import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppShell } from "./app-shell.js";
import { Search } from "../components/icons.js";

/**
 * Açık giriş, ALT AĞACIN SAHİBİ.
 *
 * Kabuk hangi menünün doğru olduğunu bilmiyor ve bilmemeli — o kararı veren
 * ürünün kendi testinin işi. Buradaki tek soru şu: verilen bir giriş listesinde
 * "şu an buradasın" doğru satıra düşüyor mu. Yanlış cevabı sinsi: kısa bir yol
 * (`/`) altındaki her rotayı yutar, ya da derin bir yol hiçbir satırı
 * işaretlemez ve kullanıcı menüde kendini kaybeder.
 */

const nav = [
  { key: "home", href: "/", label: "Ana sayfa", icon: Search },
  { key: "records", href: "/records", label: "Kayıtlar", icon: Search },
  { key: "events", href: "/events", label: "Olaylar", icon: Search },
];

const LABELS = { home: "Ana sayfa", primaryNav: "Birincil gezinme" };

const shell = (activePath: string) => (
  <AppShell nav={nav} activePath={activePath} labels={LABELS}>
    <p>gövde</p>
  </AppShell>
);

describe("AppShell · açık giriş", () => {
  it("bir giriş kendi alt ağacına sahip", () => {
    render(shell("/records/42/events"));

    expect(document.querySelector('[data-nav="records"]')).toHaveAttribute("aria-current", "page");
    /* …ve yalnız o. Derin bir kayıt rotası aynı zamanda "Olaylar" değildir,
       yol aynı sözcükle bitse bile. */
    expect(document.querySelector('[data-nav="events"]')).not.toHaveAttribute("aria-current");
  });

  it("kök yol TAM eşleşiyor, yoksa kısa href'i altındaki her rotayı yutardı", () => {
    render(shell("/events"));

    expect(document.querySelector('[data-nav="home"]')).not.toHaveAttribute("aria-current");
    expect(document.querySelector('[data-nav="events"]')).toHaveAttribute("aria-current", "page");
  });

  it("sayfanın gövdesi `main` içine iniyor", () => {
    render(shell("/"));
    expect(screen.getByRole("main")).toHaveTextContent("gövde");
  });
});

/**
 * BÖLÜM BAŞLIKLARI.
 *
 * Kit bunu vermiyorken bir panel kabuğu kendi rayını elle çiziyordu: menüsü yedi
 * bölüme ayrılmıştı ("Siparişler", "Ürünler", "Raporlar") ve başlıklar bilgi
 * taşıyordu, şablonun düz listesi ise taşıyamıyordu. Elle çizilen ray `AppShell`in
 * getirdiği her şeyi de dışarıda bırakıyor.
 */
describe("AppShell · bölüm başlıkları", () => {
  const bolumlu = [
    { key: "orders", href: "/orders", label: "Siparişler", icon: Search, section: "Satış" },
    { key: "returns", href: "/returns", label: "İadeler", icon: Search, section: "Satış" },
    { key: "products", href: "/products", label: "Ürünler", icon: Search, section: "Katalog" },
  ];

  it("geniş rayda grup başına BİR başlık çiziyor, giriş başına değil", () => {
    render(
      <AppShell nav={bolumlu} activePath="/orders" rail="wide" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    expect(screen.getAllByText("Satış")).toHaveLength(1);
    expect(screen.getAllByText("Katalog")).toHaveLength(1);
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });

  it("dar rayda başlık çizilmiyor: 40 piksellik kutuda okunmuyor", () => {
    render(
      <AppShell nav={bolumlu} activePath="/orders" rail="narrow" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    expect(screen.queryByText("Satış")).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });

  it("`section` verilmeyen menü eskisi gibi tek liste", () => {
    const duz = bolumlu.map(({ section: _s, ...g }) => g);
    render(
      <AppShell nav={duz} activePath="/orders" rail="wide" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    expect(screen.queryByText("Satış")).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });
});

/**
 * KAÇAN MUTLAK ELEMAN.
 *
 * Kaydırılan yüzey konumlu değilse içindeki `sr-only` gibi mutlak bir eleman
 * kapsayıcısını `html`de bulur, belgeyi uzatır ve `h-dvh overflow-hidden`
 * olmasına rağmen sayfanın kendisi kayar. Duruş hâlinde hiçbir şey yanlış
 * görünmüyor, o yüzden bu ancak kazara fark ediliyor.
 */
describe("AppShell · yüzey konumlu", () => {
  it("içerik yüzeyi `relative`, yani içeride kaçan mutlak bir eleman belgeyi uzatamıyor", () => {
    const { container } = render(
      <AppShell nav={nav} activePath="/" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    const yuzey = container.querySelector("main");
    expect(yuzey).not.toBeNull();
    expect(yuzey!.className).toContain("relative");
  });
});

/**
 * EN ÖZEL GİRİŞ AÇIK, EN KISASI DEĞİL.
 *
 * Kökün `/` olmadığı bir panelde (`/panel`) kök giriş altındaki her rotayı
 * yutuyordu: sipariş detayında hem "Pano" hem "Siparişler" açık görünüyordu.
 * Yanlış cevabı sinsi, çünkü doğru satır DA açık — yani ekranda bir şey eksik
 * görünmüyor, fazla görünüyor.
 */
describe("AppShell · en özel giriş", () => {
  const ic = [
    { key: "pano", href: "/panel", label: "Pano", icon: Search },
    { key: "siparisler", href: "/panel/siparisler", label: "Siparişler", icon: Search },
  ];

  it("derin bir yolda yalnız EN ÖZEL giriş açık", () => {
    render(
      <AppShell nav={ic} activePath="/panel/siparisler/2426460" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    /* ETİKETE DEĞİL KANCAYA BAKILIYOR: dar rayda etiket metin olarak yok,
       ipucunda. `data-nav` iki genişlikte de aynı. */
    const acik = screen.getAllByRole("link").filter((a) => a.dataset.active === "true");
    expect(acik.map((a) => a.dataset.nav)).toEqual(["siparisler"]);
  });

  it("kökün kendisindeyken kök açık", () => {
    render(
      <AppShell nav={ic} activePath="/panel" labels={LABELS}>
        <p>gövde</p>
      </AppShell>,
    );
    const acik = screen.getAllByRole("link").filter((a) => a.dataset.active === "true");
    expect(acik.map((a) => a.dataset.nav)).toEqual(["pano"]);
  });
});

/**
 * GRUPLAR, VE DAR RAYDA DA GÖRÜNÜR OLMALARI.
 *
 * Başlık yalnız geniş rayda çiziliyor (40 pikselde başlık okunmuyor) ama bir
 * süre dar rayda yerine HİÇBİR ŞEY konmuyordu: ray daralınca "başlangıç" ile
 * üç araç tek ayrımsız sütuna dönüyordu.
 */
const grupluNav = [
  { key: "home", label: "Başlangıç", icon: Search, onSelect: () => {} },
  { key: "browse", label: "Düzenle", icon: Search, section: "Araçlar", onSelect: () => {} },
  { key: "convert", label: "Dönüştür", icon: Search, section: "Araçlar", onSelect: () => {} },
];

const grupluKabuk = (rail: "narrow" | "wide") => (
  <AppShell nav={grupluNav} activePath="home" rail={rail} labels={LABELS}>
    <p>gövde</p>
  </AppShell>
);

describe("AppShell · grup ayrımı", () => {
  it("geniş rayda grup bir BAŞLIK", () => {
    render(grupluKabuk("wide"));
    expect(screen.getByText("Araçlar")).toBeTruthy();
    expect(document.querySelectorAll("nav span[aria-hidden]")).toHaveLength(0);
  });

  it("dar rayda grup bir ÇİZGİ · başlık okunmaz, ayrım yine de görünür", () => {
    render(grupluKabuk("narrow"));
    expect(screen.queryByText("Araçlar")).toBeNull();
    /* Tek çizgi: ilk grubun önüne girmiyor, çünkü marka ayracı orada zaten var. */
    expect(document.querySelectorAll("nav span[aria-hidden]")).toHaveLength(1);
  });

  it("adres yerine eylem taşıyan giriş anahtarıyla işaretleniyor", () => {
    render(grupluKabuk("wide"));
    expect(document.querySelector('[data-nav="home"]')).toHaveAttribute("aria-current", "page");
    expect(document.querySelector('[data-nav="browse"]')).not.toHaveAttribute("aria-current");
  });
});

/* ŞERİT KABUĞUN ÜSTÜNDE: ray ve içerik onun altında; verilmezse hiçbir sarmalayıcı yok. */
describe("AppShell · banner", () => {
  it("verilen şerit rayın ve içeriğin önünde, tek kez", () => {
    const { container } = render(
      <AppShell nav={nav} activePath="/" labels={LABELS} banner={<p>adres doğrulanmadı</p>}>
        <p>gövde</p>
      </AppShell>,
    );
    const serit = container.querySelector(".tamga-app-banner")!;
    expect(serit.textContent).toBe("adres doğrulanmadı");
    const ray = container.querySelector("aside")!;
    expect(serit.compareDocumentPosition(ray) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(container.querySelectorAll(".tamga-app-banner")).toHaveLength(1);
  });
  it("verilmezse şerit yok", () => {
    const { container } = render(shell("/"));
    expect(container.querySelector(".tamga-app-banner")).toBeNull();
  });
});

/* GİRİŞİN GÖRSELİ: verilince ikonun yerinde, verilmeyince ikon aynen. */
describe("AppShell · image", () => {
  it("görsel ikonun yerine çiziliyor", () => {
    render(
      <AppShell
        nav={[
          { key: "a", href: "/a", label: "Proje A", icon: Search, image: <img alt="" src="/a.png" data-logo /> },
          { key: "b", href: "/b", label: "Proje B", icon: Search },
        ]}
        activePath="/a"
        labels={LABELS}
      >
        <p>gövde</p>
      </AppShell>,
    );
    const a = document.querySelector('[data-nav="a"]')!;
    expect(a.querySelector("[data-nav-image] [data-logo]")).not.toBeNull();
    expect(a.querySelector("svg")).toBeNull();
    expect(document.querySelector('[data-nav="b"] [data-nav-image]')).toBeNull();
  });
});
