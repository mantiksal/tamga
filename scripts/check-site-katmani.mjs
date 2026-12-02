#!/usr/bin/env node
/**
 * KAPI: site katmanı (Web Siteleri, `tamga-ui/site`) ADR-0005'in yazılı kurallarına uyuyor mu.
 *
 * NEDEN AYRI BİR KAPI. Kitin CSS kapıları (`check-physics`, `check-durum-hover`…) yalnız `kit.css`i
 * okuyordu; `site.css`e sonsuz bir animasyon, işaret renginde bir yazı ya da bulanık bir gölge
 * eklendiğinde bütün kapılar geçiyordu (2026-11-24'te kasıtlı ihlalle görüldü). Onları `site.css`e
 * olduğu gibi çevirmek de yanlış: panel yasalarının bir kısmı site katmanında bilerek farklı
 * (ADR-0005 Karar 3: Yasa 2'nin site hâli; ölçü `--control` değil). Bu kapı yalnız ADR'nin site
 * için AYNI KALIR ya da ŞÖYLE OLUR dediklerini ölçüyor, yeni bir kural koymuyor.
 *
 *   1  Yasa 1 (Karar 2: "kenar ve sert gölge aynı renk"): gölge bulanık değil, ve kuralda bir
 *      kenar rengi yazılıysa gölge aynı renkte. Ofsetsiz halka (`0 0 0 3px`) bir yükselti değil
 *      bir çizgi; Karar 3 işaret rengine "dolgu ya da çizgi" diyor, o yüzden sayılmıyor.
 *   2  İşaret rengi yazı rengi olmaz (Karar 3). `site.css`te `color:` ve bileşenlerin satır içi
 *      stilinde `color`, `--color-mark` okuyamaz; üstündeki yazı `--color-mark-ink`.
 *   3  Ürün katmanı işaret rengini okumaz (Sonuçlar: "Ürün katmanında hiçbir bileşen onları
 *      okumuyor"). `kit.css` ve `components/` içinde `var(--color-mark…)` yok.
 *   4  Hareket (Karar 4): kutlama kullanıcının kendi eylemine cevaptır, kendiliğinden dönmez
 *      (`infinite` yok), ve `prefers-reduced-motion` açıkken hiç oynamaz: animasyon taşıyan her
 *      sınıf o blokta `animation: none` alır. TEK İSTİSNA `LogoSuite`nin akışı (SONSUZ_IZIN):
 *      Karar 4'e 2026-12-02'de yazılan istisna; şerit imlecin altında durur ve azaltılmış
 *      harekette hiç akmaz, bu ikisi burada yine ölçülüyor.
 *
 * ÖLÇEMEDİĞİ: "işaret rengi asla düğme olmaz". Seçili bir sekme de bir `<button>` ve işaret
 * rengiyle doluyor; eylem ile seçimi CSS'ten ayırmak bir çıkarım ister ve çıkarım yapan kapı
 * yanlış suçlar. Bu kural incelemede kalıyor.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const KOK = new URL("..", import.meta.url).pathname;
const SRC = join(KOK, "packages/ui/src");
const oku = (dosya) => readFileSync(join(SRC, dosya), "utf8");
/* Yorumlar boşluğa çevriliyor, silinmiyor: satır numaraları kaymasın. */
const yorumsuz = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (y) => y.replace(/[^\n]/g, " "));
const satirNo = (s, i) => s.slice(0, i).split("\n").length;

const site = yorumsuz(oku("site.css"));
const hatalar = [];
const hata = (yer, metin) => hatalar.push(`  ${yer}\n      ${metin}`);

/* Üst düzeydeki ayırıcıya göre böl: `var(...)` ve `calc(...)` içindeki boşluk ve virgül sayılmaz. */
function ustDuzeyBol(s, ayirici) {
  const parcalar = [];
  let derinlik = 0;
  let bas = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "(") derinlik++;
    else if (c === ")") derinlik--;
    else if (derinlik === 0 && (ayirici === " " ? /\s/.test(c) : c === ayirici)) {
      parcalar.push(s.slice(bas, i));
      bas = i + 1;
    }
  }
  parcalar.push(s.slice(bas));
  return parcalar.map((p) => p.trim()).filter(Boolean);
}
const sifir = (t) => /^-?0(?:\.0+)?(?:px)?$/.test(t);
const renkMi = (t) => /^(var\(--color-|#|rgb|oklch|hsl|color-mix)/.test(t);

const kurallar = [...site.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
  secici: m[1].trim().replace(/\s+/g, " "),
  govde: m[2],
  satir: satirNo(site, m.index + m[0].search(/\S/)),
}));

/* ---- 1 · Yasa 1 ---- */
for (const k of kurallar) {
  const golge = k.govde.match(/box-shadow:\s*([^;]+);/)?.[1]?.trim();
  if (!golge || /^none/.test(golge)) continue;
  const kenar = k.govde.match(/border(?:-color)?:\s*(?:[\d.]+px\s+(?:solid|dashed)\s+)?(var\([^)]+\)|#[0-9a-fA-F]+)/)?.[1];
  for (const tek of ustDuzeyBol(golge, ",")) {
    const t = ustDuzeyBol(tek, " ");
    if (t[0] === "inset") continue;
    const renk = t.find(renkMi);
    const olcu = t.filter((x) => !renkMi(x));
    const yer = `packages/ui/src/site.css:${k.satir}  ${k.secici}`;
    if (olcu[2] !== undefined && !sifir(olcu[2])) hata(yer, `1 · gölge bulanık (${olcu[2]}); Yasa 1 sert gölge ister`);
    const halka = sifir(olcu[0] ?? "") && sifir(olcu[1] ?? "") && olcu[3] !== undefined && !sifir(olcu[3]);
    if (halka) continue;
    if (kenar && renk && renk !== kenar) hata(yer, `1 · kenar ${kenar}, gölge ${renk}; Yasa 1 ikisinin aynı renk olmasını ister`);
  }
}

/* ---- 2 · işaret rengi yazı olmaz ---- */
const ISARET = /var\(--color-mark\)|var\(--color-mark-bg\)/;
for (const k of kurallar) {
  for (const m of k.govde.matchAll(/(?:^|[;\s])(color|-webkit-text-fill-color):\s*([^;]+);/g)) {
    if (ISARET.test(m[2])) hata(`packages/ui/src/site.css:${k.satir}  ${k.secici}`, `2 · ${m[1]}: ${m[2].trim()}; işaret rengi yazı olmaz, yazı --color-mark-ink`);
  }
}
for (const dosya of readdirSync(join(SRC, "site")).filter((f) => f.endsWith(".tsx"))) {
  const src = oku(join("site", dosya));
  for (const m of src.matchAll(/\bcolor:\s*["'`]([^"'`]+)["'`]/g)) {
    if (ISARET.test(m[1])) hata(`packages/ui/src/site/${dosya}:${satirNo(src, m.index)}`, `2 · satır içi color: ${m[1]}; işaret rengi yazı olmaz`);
  }
}

/* ---- 3 · ürün katmanı işaret rengini okumaz ---- */
const OKUMA = /var\(--color-mark(?:-ink|-bg)?\)/g;
const urunDosyalari = [
  "kit.css",
  ...readdirSync(join(SRC, "components"))
    .filter((f) => /\.tsx?$/.test(f) && !f.includes(".test."))
    .map((f) => join("components", f)),
];
for (const dosya of urunDosyalari) {
  const src = dosya.endsWith(".css") ? yorumsuz(oku(dosya)) : oku(dosya);
  for (const m of src.matchAll(OKUMA)) {
    hata(`packages/ui/src/${dosya}:${satirNo(src, m.index)}`, `3 · ${m[0]}; işaret rengi yalnız site katmanının, ürün katmanı okumaz`);
  }
}

/* ---- 4 · hareket ---- */
const azaltilmis = [...site.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?)\n\}/g)].map((m) => m[1]).join("\n");
const durduranlar = [...azaltilmis.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .filter((m) => /animation:\s*none/.test(m[2]))
  .flatMap((m) =>
    m[1].split(",").map((s) => ({ secici: s.trim().replace(/\s+/g, " "), onemli: /animation:\s*none\s*!important/.test(m[2]) })),
  );
/* Durduran kural aynı seçiciyle ya da, `!important` taşıyorsa, animasyonlu seçicinin SONUYLA
   eşleşebilir (`.tamga-site-burst i`, `.tamga-site-count[data-celebrate] .tamga-site-burst i`yi
   durdurur): özgüllüğü düşük ama `!important` onu yine kazandırıyor. */
const durduruluyor = (secici) =>
  durduranlar.some((d) => d.secici === secici || (d.onemli && secici.endsWith(` ${d.secici}`)));
/* Karar 4'ün yazılı istisnası: akan logo şeridi. Yeni bir istisna buraya girmeden önce ADR'ye girer. */
const SONSUZ_IZIN = new Set(['.tamga-site-logos[data-flow] .tamga-site-logos-row']);
for (const k of kurallar) {
  const anim = k.govde.match(/animation(?:-name)?:\s*([^;]+);/)?.[1]?.trim();
  if (!anim || /^none/.test(anim)) continue;
  const yer = `packages/ui/src/site.css:${k.satir}  ${k.secici}`;
  if ((/\binfinite\b/.test(anim) || /animation-iteration-count:\s*infinite/.test(k.govde)) && !SONSUZ_IZIN.has(k.secici)) {
    hata(yer, "4 · sonsuz animasyon; kutlama kullanıcının eylemine bir kez cevap verir");
  }
  if (SONSUZ_IZIN.has(k.secici) && !site.includes(`${k.secici.replace(" .tamga-site-logos-row", " .tamga-site-logos-track:hover .tamga-site-logos-row")}`)) {
    hata(yer, "4 · akan şerit imlecin altında durmuyor (`:hover` kuralı yok)");
  }
  for (const tek of k.secici.split(",").map((s) => s.trim())) {
    if (!durduruluyor(tek)) hata(yer, `4 · ${tek} prefers-reduced-motion bloğunda \`animation: none\` almıyor`);
  }
}
for (const m of site.matchAll(/animation-iteration-count:\s*infinite/g)) {
  hata(`packages/ui/src/site.css:${satirNo(site, m.index)}`, "4 · sonsuz animasyon (iteration-count ile)");
}

if (hatalar.length) {
  console.error(`check-site-katmani: ${hatalar.length} ihlal (ADR-0005).\n`);
  console.error([...new Set(hatalar)].join("\n"));
  console.error("\n  Kurallar: docs/adr/0005-brand-katmani.md · Karar 2, 3, 4 ve Sonuçlar.");
  process.exit(1);
}
console.log("✓ Site katmanı ADR-0005'e uyuyor: Yasa 1, işaret rengi sınırları, ürün katmanı ayrımı, hareket.");
