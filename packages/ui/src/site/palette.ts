import { contrast, deltaL, hexToOklch, isHex, oklchToHex, type Oklch } from "../lib/color.js";
import { makePalette, measurePalette, paletteVars, type Measurement, type Palette } from "../lib/palette.js";

/**
 * Brand paleti · bir sitenin birkaç renginden (eylem, işaret, zemin, ek renkler) iki temalık
 * token seti, ölçülerek. Girilen renk olduğu gibi kalır; üretici bir rengi yalnız üstündeki yazı
 * okunmuyorsa kaydırır ve `notes`ta söyler. Oranlar iki gerçek temadan ölçüldü.
 *
 * Gerekçe: docs/adr/0005-brand-katmani.md (Palet)
 */

export type BrandColors = {
  /** Eylemin rengi: düğmeler. Zorunlu. */
  action: string;
  /** İşaretin rengi: seçim, "buradasın". Zorunlu. */
  mark: string;
  /** Sayfanın zemini; verilmezse eylem renginden bir nötr türetilir. */
  ground?: string;
  /** Adlı ek renkler: karolar, kategoriler, etiketler (`--color-swatch-<ad>`). */
  swatches?: Record<string, string>;
  /** Kaçış kapısı: üretilen bir token'ı elle ver (`"accent-shadow": "#1f2a5c"`). Bu da ölçülür. */
  overrides?: Partial<Record<"light" | "dark", Record<string, string>>>;
};

/**
 * Üreticinin bir rengi neden değiştirdiği. Sebep bir kod, cümle değil: kit metin taşımaz, onu
 * çağıran kendi dilinde yazar. `unreadable` üstündeki yazı 4.5'e ulaşmıyordu · `too-dark` açık
 * temanın zemini mürekkebi taşıyamayacak kadar koyuydu.
 */
export type BrandNote = {
  theme: "light" | "dark";
  token: string;
  from: string;
  to: string;
  reason: "unreadable" | "too-dark";
};

export type BrandPalette = {
  /** CSS değişkeni → değer, açık tema. */
  light: Record<string, string>;
  /** CSS değişkeni → değer, koyu tema. */
  dark: Record<string, string>;
  /** Kaydırılan renkler. Boşsa girilen her renk olduğu gibi kullanıldı. */
  notes: BrandNote[];
  /** Her temanın ölçümleri: ürün paletinin eşikleri artı site katmanının çiftleri. */
  measurements: { light: Measurement[]; dark: Measurement[] };
};

const kisit = (v: number, alt: number, ust: number) => Math.max(alt, Math.min(ust, v));
const renk = (o: Oklch) => oklchToHex({ l: kisit(o.l, 0.02, 0.995), c: Math.max(0, o.c), h: o.h });

/** İki adaydan, yüzün üstünde daha iyi okunan. */
const okunan = (yuz: string, a: string, b: string) => (contrast(a, yuz) >= contrast(b, yuz) ? a : b);

/**
 * Bir yüzün ve üstündeki yazının çifti. Yüz olduğu gibi kalır; iki mürekkepten hiçbiri 4.5'e
 * ulaşmıyorsa yüz, seçilen mürekkepten uzağa adım adım itilir (ürün paletiyle aynı yöntem).
 */
function yuzVeYazi(
  yuz: string,
  acik: string,
  koyu: string,
  notlar: BrandNote[],
  tema: "light" | "dark",
  token: string,
): { yuz: string; yazi: string } {
  let y = yuz;
  let yazi = okunan(y, acik, koyu);
  const o = hexToOklch(yuz);
  for (let i = 1; i <= 60 && contrast(y, yazi) < 4.5; i++) {
    const yon = yazi === acik ? -1 : 1;
    y = renk({ ...o, l: o.l + yon * 0.01 * i });
    yazi = okunan(y, acik, koyu);
  }
  if (y !== yuz) {
    notlar.push({ theme: tema, token, from: yuz, to: y, reason: "unreadable" });
  }
  return { yuz: y, yazi };
}

/** Bir rengin, verilen zeminde metin olarak okunan hâli (bağlantı, yumuşak yüzün yazısı). */
function okunurHal(r: string, zemin: string, esik = 4.5): string {
  const o = hexToOklch(r);
  const yon = hexToOklch(zemin).l > 0.5 ? -1 : 1;
  let s = r;
  for (let i = 1; i <= 80 && contrast(s, zemin) < esik; i++) s = renk({ ...o, l: o.l + yon * 0.01 * i });
  return s;
}

/** Zeminden türeyen nötrler (açık tema). Δl ve kroma oranları iki gerçek temanın ortalaması. */
function zemindenNotrler(zemin: string): Partial<Palette> {
  const z = hexToOklch(zemin);
  const t = (dl: number, ck: number) => renk({ l: z.l + dl, c: z.c * ck, h: z.h });
  const ink = renk({ l: 0.2, c: Math.min(0.03, 0.012 + z.c * 0.25), h: z.h });
  return {
    page: zemin,
    shell: renk({ l: Math.min(0.993, z.l + 0.045), c: z.c * 0.42, h: z.h }),
    hover: t(0.02, 0.75),
    band: t(-0.035, 1.35),
    rail: t(-0.035, 1.35),
    sunk: t(-0.057, 1.5),
    chartFill: t(-0.057, 1.5),
    line: t(-0.077, 1.4),
    div: t(-0.045, 1.3),
    tick: t(-0.1, 1.4),
    edge: t(-0.13, 1.5),
    edgeHover: t(-0.3, 1.6),
    edgeStrong: ink,
    ink,
    inkSoft: renk({ l: 0.37, c: Math.min(0.03, 0.012 + z.c * 0.3), h: z.h }),
    inkFaint: renk({ l: 0.45, c: Math.min(0.03, 0.012 + z.c * 0.35), h: z.h }),
    navIdle: ink,
    navHover: ink,
  };
}

function temaUret(c: BrandColors, koyu: boolean, notlar: BrandNote[]): { vars: Record<string, string>; olcum: Measurement[] } {
  const tema = koyu ? "dark" : "light";
  const eylem = hexToOklch(c.action);
  const isaret = hexToOklch(c.mark);

  /* NÖTRLER. Zemin verildiyse açık temada zeminin kendisinden; koyu temada zeminin TONUNDA ürün
     paletinin koyu basamaklarından (sıcak bir kum, sıcak bir gece verir). Zemin yoksa ürün
     paletinin eylem renginden ürettiği nötrler. Ürün paletinin bütün alanları dolu kalıyor:
     bir site ürün katmanının bileşenlerini de kullanıyor. */
  const zeminTonu = c.ground ? hexToOklch(c.ground) : null;
  const tabanHex = zeminTonu
    ? oklchToHex({ l: 0.5, c: Math.max(zeminTonu.c * 3, 0.06), h: zeminTonu.h })
    : c.action;
  const taban = makePalette(tabanHex)[tema];
  /* AÇIK TEMANIN ZEMİNİ AÇIK OLMALI. Girilen zemin olduğu gibi kullanılıyor, ama açık temanın
     mürekkebi koyu ve en soluk yazısı (`ink-faint`) bile zeminde okunmak zorunda. Bu eşiği
     geçmeyen bir zemin (koyu bir kahve) aynı tonda ve doyumda okunur açıklığa çekiliyor, ve bütün
     nötrler kaydırılmış zeminden yeniden türüyor; yalnız zemini kaydırıp ötekileri eski zeminden
     bırakmak yüzeyi ve kenarları okunmaz bırakıyordu. */
  let zemin = c.ground;
  if (zemin && !koyu && hexToOklch(zemin).l < 0.86) {
    const once = zemin;
    zemin = renk({ ...hexToOklch(zemin), l: 0.9 });
    notlar.push({ theme: tema, token: "page", from: once, to: zemin, reason: "too-dark" });
  }
  const p: Palette = { ...taban, ...(zemin && !koyu ? zemindenNotrler(zemin) : {}) };
  if (!c.ground) Object.assign(p, makePalette(c.action)[tema]);

  /* KALIN KENAR KOYU TEMADA AÇIK. Brand'in kimliği kalın kenar ve sert gölge (Yasa 1); ürün
     paletinin koyu teması kenarı koyu tutuyor (panelde tuşun tabanı) ve koyu zeminde kenar da
     gölge de kayboluyordu. Burada zeminin tonunda açık bir kum ya da gri. */
  if (koyu) {
    const ton = zeminTonu ?? eylem;
    p.edgeStrong = renk({ l: 0.84, c: Math.min(0.03, ton.c * 0.6), h: ton.h });
  }
  /* Açık temada açık yazı yüzeyin kendisi, koyu yazı mürekkep; koyu temada tersi. */
  const acikYazi = koyu ? p.ink : p.shell;
  const koyuYazi = koyu ? p.page : p.ink;
  p.inkSoft = okunurHal(p.inkSoft, p.page);
  p.inkFaint = okunurHal(okunurHal(p.inkFaint, p.page), p.sunk);

  /* EYLEM. Açık temada girilen renk; koyu temada aynı renk koyu zeminde öne çıkacak kadar açılır. */
  const eylemYuz = koyu ? renk({ ...eylem, l: Math.max(eylem.l, 0.66) }) : c.action;
  const a = yuzVeYazi(eylemYuz, acikYazi, koyuYazi, notlar, tema, "accent");
  const ao = hexToOklch(a.yuz);
  p.accent = a.yuz;
  p.accentInk = a.yazi;
  p.accentHover = renk({ ...ao, l: ao.l + (koyu ? 0.05 : -0.06) });
  p.accentActive = renk({ ...ao, l: ao.l + (koyu ? -0.04 : -0.11) });
  p.accentLine = okunurHal(a.yuz, p.page);
  /* Seçili satırın zemini: sayfaya yakın ama ayrı okunmalı (ΔL* ≥ 1.2, ürün paletinin eşiği).
     Sabit bir fark kum zeminde 0.9'da kalıyordu; ölçülerek aranıyor. */
  const sayfaL = hexToOklch(p.page).l;
  p.accentBg = renk({ l: koyu ? 0.32 : Math.min(0.94, sayfaL - 0.005), c: Math.min(0.04, eylem.c * 0.18), h: eylem.h });
  for (let i = 1; i <= 20 && deltaL(p.accentBg, p.page) < 1.5; i++) {
    p.accentBg = renk({ l: (koyu ? 0.32 + 0.005 * i : Math.min(0.94, sayfaL - 0.005) - 0.005 * i), c: Math.min(0.04, eylem.c * 0.18), h: eylem.h });
  }
  p.accentSoft = renk({ l: koyu ? 0.36 : 0.86, c: Math.min(0.08, eylem.c * 0.32), h: eylem.h });
  p.accentShadow = renk({ l: koyu ? 0.42 : 0.28, c: Math.min(eylem.c, 0.13), h: eylem.h });
  const accentSoftInk = okunurHal(a.yuz, p.accentSoft);

  /* İŞARET. Bir dolgu ya da çizgi, asla yazı rengi (ADR-0005): üstündeki yazı ölçülerek seçilir. */
  const isaretYuz = koyu ? renk({ ...isaret, l: Math.max(isaret.l, 0.74) }) : c.mark;
  const m = yuzVeYazi(isaretYuz, acikYazi, koyuYazi, notlar, tema, "mark");
  const markBg = renk({ l: koyu ? 0.3 : Math.max(hexToOklch(p.page).l, 0.93), c: Math.min(koyu ? 0.06 : 0.035, isaret.c * 0.3), h: isaret.h });
  /* Odak halkası metin değil, bir çizgi: zeminde 3:1 yeter (WCAG 1.4.11). */
  const ring = okunurHal(m.yuz, p.page, 3);

  const vars: Record<string, string> = {
    ...paletteVars(p),
    "--color-accent-soft-ink": accentSoftInk,
    "--color-mark": m.yuz,
    "--color-mark-ink": m.yazi,
    "--color-mark-bg": markBg,
    "--color-ring": ring,
  };

  /* EK RENKLER: renk olduğu gibi, yazısı ölçülerek. Bir karo ya da etiketin üstündeki yazı. */
  const ekOlcum: Measurement[] = [];
  for (const [ad, hex] of Object.entries(c.swatches ?? {})) {
    if (!isHex(hex)) throw new Error(`Geçersiz ek renk "${ad}": ${JSON.stringify(hex)}`);
    const s = yuzVeYazi(hex, acikYazi, koyuYazi, notlar, tema, `swatch-${ad}`);
    vars[`--color-swatch-${ad}`] = s.yuz;
    vars[`--color-swatch-${ad}-ink`] = s.yazi;
    ekOlcum.push(olc(`swatch-${ad}-ink · swatch-${ad}`, s.yazi, s.yuz));
  }

  for (const [ad, deger] of Object.entries(c.overrides?.[tema] ?? {})) vars[`--color-${ad}`] = deger;

  /* MARKA ZEMİNİNDEKİ YAZILAR, elle verilenlerden SONRA: hero açıklaması ve footer başlığı marka
     renginin üstünde duruyor ve sitenin kendi seçtiği `accent-bg`/`mark`a göre ölçülmeli.
     İkincil yazı açık bir yıkamadan başlar, okunmuyorsa marka renginden uzaklaşır. İşaret rengi
     marka zemininde okunuyorsa yazı olur, okunmuyorsa yerini eylemin yazı rengi alır. */
  const vv = (ad: string) => vars[`--color-${ad}`]!;
  /* Orta açıklıkta bir eylem renginde beyaz bile 4.5'i zor tutuyor; yıkama oraya hiç ulaşamazsa
     ikincil yazı birincilin kendisi olur. */
  const yumusak = okunurHal(vv("accent-bg"), vv("accent"));
  vars["--color-accent-ink-soft"] ??= contrast(yumusak, vv("accent")) >= 4.5 ? yumusak : vv("accent-ink");
  vars["--color-mark-on-accent"] ??= contrast(vv("mark"), vv("accent")) >= 4.5 ? vv("mark") : vv("accent-ink");

  const v = (ad: string) => vars[`--color-${ad}`]!;
  const olcum = [
    ...measurePalette(p),
    olc("accent-ink · accent", v("accent-ink"), v("accent")),
    olc("mark-ink · mark", v("mark-ink"), v("mark")),
    olc("accent-soft-ink · accent-soft", v("accent-soft-ink"), v("accent-soft")),
    olc("ink · mark-bg", v("ink"), v("mark-bg")),
    olc("ring · page", v("ring"), v("page"), 3),
    olc("accent-ink-soft · accent", v("accent-ink-soft"), v("accent")),
    olc("mark-on-accent · accent", v("mark-on-accent"), v("accent")),
    /* Kalın kenar ve sert gölge zeminden belirgin ayrılmalı: site yüzeyinin ta kendisi. */
    yuzeyOlc("edge-strong · page", v("edge-strong"), v("page"), 40),
    ...ekOlcum,
  ];
  return { vars, olcum };
}

function yuzeyOlc(name: string, a: string, b: string, threshold: number): Measurement {
  const value = Number(deltaL(a, b).toFixed(1));
  return { name, kind: "deltaL", value, threshold, passed: value >= threshold };
}

function olc(name: string, a: string, b: string, threshold = 4.5): Measurement {
  const value = Number(contrast(a, b).toFixed(2));
  return { name, kind: "contrast", value, threshold, passed: value >= threshold };
}

/**
 * Bir sitenin renklerinden iki tema. Geçersiz bir kodda fırlatır: yarım yazılmış bir hex'in ne
 * anlama geldiğine çağıran karar verir (`isHex`).
 */
export function makeBrandPalette(colors: BrandColors): BrandPalette {
  for (const [ad, hex] of [["action", colors.action], ["mark", colors.mark], ["ground", colors.ground]] as const) {
    if (hex !== undefined && !isHex(hex)) throw new Error(`Geçersiz ${ad} rengi: ${JSON.stringify(hex)}`);
  }
  const notes: BrandNote[] = [];
  const light = temaUret(colors, false, notes);
  const dark = temaUret(colors, true, notes);
  return { light: light.vars, dark: dark.vars, notes, measurements: { light: light.olcum, dark: dark.olcum } };
}

/**
 * Yapıştırılabilir CSS. Seçiciler çağıranın: bir site temayı `:root`a, bir doküman örneği tek
 * bir kutuya (`[data-marka="kum"]`) yazar.
 */
export function brandPaletteCss(
  p: BrandPalette,
  {
    selector = ":root",
    darkSelector = ".dark",
  }: {
    selector?: string;
    /** `null`: koyu tema yazılmaz (yalnız açık temalı bir site). */
    darkSelector?: string | null;
  } = {},
): string {
  const blok = (v: Record<string, string>) =>
    Object.entries(v)
      .map(([ad, deger]) => `  ${ad}: ${deger};`)
      .join("\n");
  const acik = `${selector} {\n${blok(p.light)}\n}\n`;
  return darkSelector === null ? acik : `${acik}\n${darkSelector} {\n${blok(p.dark)}\n}\n`;
}

