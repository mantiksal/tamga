import type { BrandColors } from "tamga-ui/site";

/**
 * Brand bölümünün iki örnek markası, üreticinin GİRDİSİ olarak. Bir zamanlar elle yazılmış iki
 * CSS bloğuydu; şimdi her örnek, bir kurulumun da yazacağı birkaç renkten üretiliyor, yani
 * sayfadaki her örnek aynı zamanda üreticinin bir sınaması.
 *
 * Değerler iki gerçek sitenin teması; adları nötr, çünkü kit ürün bilmez. `overrides` yalnız
 * tasarımın bilerek seçtiği yerde: kumun düğme gölgesi lacivert, morun mürekkebi morla boyalı.
 */
export const MARKALAR = {
  kum: {
    action: "#b8401b",
    mark: "#1f2a5c",
    ground: "#efe2cf",
    overrides: { light: { "accent-shadow": "#1f2a5c" } },
  },
  mor: {
    action: "#5e00d1",
    mark: "#19d9b4",
    ground: "#f2f0f7",
    swatches: { lila: "#d7c4fb", sari: "#edcb6f", mint: "#7fdcb6", gok: "#bfe3f6" },
    overrides: {
      light: { ink: "#140b33", "ink-soft": "#322a52", "ink-faint": "#4d4766", "edge-strong": "#170b38" },
    },
  },
} satisfies Record<"kum" | "mor", BrandColors>;
