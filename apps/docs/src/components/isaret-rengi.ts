/**
 * İŞARET RENGİ EYLEM RENGİNDEN TÜRÜYOR: site paleti iki renk ister (eylem ve "buradasın"),
 * sayfanın masası ise tek renk alıyor. Tonu 95 derece geri çevirip doygun bir renk kuruyoruz;
 * mor eylem turkuaz işaret veriyor (ölçüldü: bir gerçek sitenin çifti), mavi yeşil, pembe mavi.
 * Ziyaretçi ikinci rengi seçmeden de site okunur olsun diye. Canlı önizleme ve site masası aynı
 * kuralı okuyor.
 */
export function isaretRengi(hex: string): string {
  const n = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  if (max !== min) {
    const d = max - min;
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  const ton = (h + 265) % 360;
  const sat = 0.78;
  const isik = 0.48;
  const c = (1 - Math.abs(2 * isik - 1)) * sat;
  const x = c * (1 - Math.abs(((ton / 60) % 2) - 1));
  const m = isik - c / 2;
  const [r1, g1, b1] =
    ton < 60 ? [c, x, 0] : ton < 120 ? [x, c, 0] : ton < 180 ? [0, c, x] : ton < 240 ? [0, x, c] : ton < 300 ? [x, 0, c] : [c, 0, x];
  const hx = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${hx(r1)}${hx(g1)}${hx(b1)}`;
}
