import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { SettingsPanel, SettingsTemplate } from "./settings-template.js";

/**
 * İÇERİK SÜTUNU DARALABİLMELİ. `flex-1` tek başına "kalan yeri kapla" der,
 * "gerekirse içeriğinden küçül" demez: içine geniş bir tablo konunca sütun
 * tabloyu sıkıştırmak yerine sayfayı yana taşırıyordu ve tablonun kendi yatay
 * kaydırması hiç devreye giremiyordu. Panel bunu `[data-settings-state] > div
 * { min-width: 0 }` ile dışarıdan yamalamıştı. jsdom yerleşim ölçmez; test
 * sütunun o izni BİLDİRDİĞİNİ sınıyor.
 */
describe("SettingsTemplate · içerik sütunu", () => {
  it("min-w-0 bildiriyor", () => {
    render(
      <SettingsTemplate
        title="Ayarlar"
        activeSection="a"
        sections={[{ key: "a", label: "Genel", href: "#", scope: "personal" }]}
        labels={{
          loading: "Yükleniyor",
          sections: "Bölümler",
          scope: { personal: "Kişisel", workspace: "Çalışma alanı", mixed: "Karma" },
          title: "Hata",
          body: "Olmadı",
          retry: "Yeniden",
        }}
      >
        <table />
      </SettingsTemplate>,
    );
    const sutun = document.querySelector("[data-settings-state] > nav + div");
    expect(sutun).not.toBeNull();
    expect(sutun?.classList.contains("min-w-0")).toBe(true);
  });
});

/* BANT VE ŞERİT EKLEME: varsayılan panel birebir eski çıktı, bantlı panel başlığı şeritte. */
describe("SettingsPanel · look ve footer", () => {
  it("varsayılan panelin sınıfı ve yapısı değişmedi", () => {
    const { container } = render(<SettingsPanel title="Profil">gövde</SettingsPanel>);
    const panel = container.querySelector("section")!;
    expect(panel.className).toBe("tamga-card tamga-card-open tamga-gutter py-4");
    expect(panel.querySelector(".tamga-panel-band")).toBeNull();
    expect(panel.querySelector("[data-panel-footer]")).toBeNull();
  });
  it("bantta başlık şeritte, kaydet şeridi dipte", () => {
    const { container } = render(
      <SettingsPanel title="Profil" look="band" footer={<button>Kaydet</button>}>
        gövde
      </SettingsPanel>,
    );
    const panel = container.querySelector("section")!;
    expect(panel.querySelector(".tamga-panel-band h3")!.textContent).toBe("Profil");
    expect(panel.lastElementChild!.className).toContain("tamga-panel-foot");
    expect(panel.lastElementChild!.textContent).toBe("Kaydet");
  });
});
