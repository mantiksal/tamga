#!/usr/bin/env node
/**
 * KAPI: dışa verilen her yeni ad CHANGELOG'da anılır.
 *
 * NEDEN VAR. Site katmanının ilk 23 bileşeni aylarca bir dalda yaşadı ve hiçbir sürüm notuna
 * girmedi; kiti npm'den kuran biri `tamga-ui/site`nin var olduğunu bile öğrenemezdi. Bir export,
 * sürüm notunda satırı yoksa kullanıcı için yoktur.
 *
 * NASIL ÖLÇÜYOR. `scripts/api-yuzeyi.json` son yayının dışa verdiği adların dondurulmuş listesi.
 * Kodda olup listede olmayan her ad CHANGELOG'un EN ÜST bloğunda (`## Unreleased` ya da en yeni
 * sürüm) `` `Ad` `` olarak geçmek zorunda. Yayın sırasında liste yeniden dondurulur
 * (`node scripts/check-changelog.mjs --dondur`). Listeden silinen bir ad kırıcı değişikliktir ve
 * aynı blokta "Breaking" altında anılır.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const KOK = new URL("..", import.meta.url).pathname;
const oku = (y) => readFileSync(join(KOK, y), "utf8");
const GIRISLER = ["packages/ui/src/index.ts", "packages/ui/src/site/index.ts", "packages/ui/src/patterns/index.ts"];
const YUZEY = join(KOK, "scripts", "api-yuzeyi.json");

function exportlar(dosya) {
  let s;
  try {
    s = oku(dosya).replace(/\/\*[\s\S]*?\*\//g, "");
  } catch {
    return [];
  }
  return [...s.matchAll(/export\s*\{([^}]*)\}/g)]
    .flatMap((m) => m[1].split(","))
    .map((x) => x.trim())
    .filter((x) => x && !x.startsWith("type "))
    .map((x) => x.split(" as ").pop().trim())
    .filter((x) => /^[A-Za-z]/.test(x));
}

const simdi = [...new Set(GIRISLER.flatMap(exportlar))].sort();

if (process.argv.includes("--dondur")) {
  writeFileSync(YUZEY, JSON.stringify({ _: "Son yayının dışa verdiği adlar; yayında yeniden dondurulur (check-changelog --dondur).", adlar: simdi }, null, 2) + "\n");
  console.log(`✓ API yüzeyi donduruldu: ${simdi.length} ad.`);
  process.exit(0);
}

const onceki = new Set(JSON.parse(oku("scripts/api-yuzeyi.json")).adlar);
const yeni = simdi.filter((a) => !onceki.has(a));
const silinen = [...onceki].filter((a) => !simdi.includes(a));

/* En üst blok: ilk `## ` başlığından ikincisine kadar. */
const cl = oku("packages/ui/CHANGELOG.md");
const bloklar = cl.split(/^## /m);
const ust = bloklar[1] ?? "";
const anildi = (ad) => new RegExp("`" + ad + "(`|\\s|\\.|,|\\()").test(ust);

const hatalar = [];
for (const ad of yeni) if (!anildi(ad)) hatalar.push(`  ${ad}: yeni export, CHANGELOG'un üst bloğunda anılmıyor`);
for (const ad of silinen) if (!anildi(ad) || !/Breaking/.test(ust)) hatalar.push(`  ${ad}: yüzeyden silinmiş; üst blokta "Breaking" altında anılmalı`);

if (hatalar.length) {
  console.error(`check-changelog: ${hatalar.length} ad sürüm notunda eksik.\n${hatalar.join("\n")}\n`);
  console.error("  Her yeni export CHANGELOG'un en üst bloğunda `Ad` olarak geçer; yayında `--dondur` ile yüzey yenilenir.");
  process.exit(1);
}
console.log(`✓ Sürüm notu tam: ${yeni.length} yeni ad anılıyor, ${silinen.length} silinen${silinen.length ? " Breaking altında" : ""}.`);
