/*
 * ULUSAL NUMARA UZUNLUKLARI · PhoneField'ın "bu numara bu ülkeye uyuyor mu" verisi.
 *
 * Kaynak Google libphonenumber'ın PhoneNumberMetadata.xml dosyası: her ülkenin her numara türü
 * (sabit, mobil, ücretsiz…) kendi possibleLengths'ini taşıyor; buradaki değer türlerin birleşimi.
 * Çalışma zamanına paket girmiyor: betik bir kez koşar, sonucu phone-data.ts'e yazar, sürümü de
 * yanına. Kullanım: node scripts/uret-telefon-uzunluk.mjs v9.0.45
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const surum = process.argv[2];
if (!/^v\d+\.\d+\.\d+$/.test(surum ?? "")) {
  console.error("Kullanım: node scripts/uret-telefon-uzunluk.mjs v9.0.45  (libphonenumber etiketi)");
  process.exit(1);
}
const url = `https://raw.githubusercontent.com/google/libphonenumber/${surum}/resources/PhoneNumberMetadata.xml`;
const xml = await (await fetch(url)).text();
if (!xml.includes("<phoneNumberMetadata")) {
  console.error(`XML alınamadı: ${url}`);
  process.exit(1);
}

const dosya = resolve("packages/ui/src/components/phone-data.ts");
const kaynak = readFileSync(dosya, "utf8");
const kodlar = /export const KODLAR =\s*((?:"[^"]*"\s*\+?\s*)+);/.exec(kaynak)?.[1] ?? "";
const isolar = [...kodlar.matchAll(/\b([A-Z]{2})\d+/g)].map((m) => m[1]);

/* "7,10" ya da "[8-13]" ya da "6,[8-9]" → sayı kümesi. */
const ac = (s) => {
  const out = new Set();
  for (const p of s.split(",")) {
    const m = /^\[(\d+)-(\d+)\]$/.exec(p);
    if (m) for (let i = Number(m[1]); i <= Number(m[2]); i++) out.add(i);
    else out.add(Number(p));
  }
  return out;
};
/* Sıralı sayılar → "7,10" ya da "4-15" ya da "7,9-11": ardışık olanlar aralık. */
const sik = (sayilar) => {
  const parcalar = [];
  let bas = sayilar[0], son = sayilar[0];
  for (const n of sayilar.slice(1)) {
    if (n === son + 1) son = n;
    else { parcalar.push(bas === son ? `${bas}` : `${bas}-${son}`); bas = son = n; }
  }
  parcalar.push(bas === son ? `${bas}` : `${bas}-${son}`);
  return parcalar.join(",");
};

const uzunluk = new Map();
for (const m of xml.matchAll(/<territory id="([A-Z]{2})"([\s\S]*?)<\/territory>/g)) {
  const [, iso, govde] = m;
  const kume = new Set();
  for (const pl of govde.matchAll(/<possibleLengths national="([^"]+)"/g)) for (const n of ac(pl[1])) kume.add(n);
  if (kume.size) uzunluk.set(iso, [...kume].sort((a, b) => a - b));
}
const eksik = isolar.filter((iso) => !uzunluk.has(iso));
if (eksik.length) {
  console.error(`Uzunluğu bulunamayan ülke: ${eksik.join(" ")}`);
  process.exit(1);
}

const satirlar = [];
let satir = "";
for (const iso of isolar) {
  const parca = `${iso}${sik(uzunluk.get(iso))}`;
  if ((satir + " " + parca).length > 96) { satirlar.push(satir.trim()); satir = ""; }
  satir += ` ${parca}`;
}
if (satir.trim()) satirlar.push(satir.trim());
const blok =
  `/* Ulusal numaranın olası uzunlukları, ülke başına; google/libphonenumber ${surum}\n` +
  `   resources/PhoneNumberMetadata.xml, her numara türünün possibleLengths birleşimi.\n` +
  `   Üretim: node scripts/uret-telefon-uzunluk.mjs ${surum}. Elle düzenlenmez. */\n` +
  `export const UZUNLUKLAR =\n` +
  satirlar.map((s, i) => `  "${s}${i < satirlar.length - 1 ? " " : ""}"`).join(" +\n") + ";\n";

const desen = /\/\* Ulusal numaranın olası uzunlukları[\s\S]*?export const UZUNLUKLAR =[\s\S]*?;\n/;
const yeni = desen.test(kaynak) ? kaynak.replace(desen, blok) : kaynak.replace(/(\/\*\* Saat dilimi → ülke\. \*\/)/, `${blok}\n$1`);
writeFileSync(dosya, yeni);
console.log(`✓ ${isolar.length} ülkenin numara uzunluğu yazıldı (libphonenumber ${surum}).`);
