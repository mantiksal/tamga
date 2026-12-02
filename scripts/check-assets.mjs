#!/usr/bin/env node
/**
 * KAPI: doküman sitesinin her genel dosyasının kaynağı yazılı.
 *
 * NEDEN VAR. Depo public ve `apps/docs/public/` altındaki her dosya siteyle birlikte dünyaya
 * çıkıyor: bir maskot, bir ürün fotoğrafı, bir logo. Kimin olduğu ve hangi izinle durduğu
 * yazılı değilse, bir gün biri "bu nereden geldi" diye sorduğunda cevap yoktur.
 *
 * NASIL ÖLÇÜYOR. `apps/docs/public/KAYNAK.md` bir tablo: dosya · kaynak · izin. Klasördeki her
 * dosya tabloda bir satır bulmak zorunda; tabloda olup klasörde olmayan satır da hata (çürümüş
 * kayıt). Klasör yolları `maskot/` gibi tek satırla anılabilir.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const KOK = new URL("..", import.meta.url).pathname;
const PUBLIC = join(KOK, "apps", "docs", "public");
const MANIFEST = join(PUBLIC, "KAYNAK.md");

function* yuru(d) {
  for (const ad of readdirSync(d)) {
    const tam = join(d, ad);
    if (statSync(tam).isDirectory()) yield* yuru(tam);
    else if (ad !== "KAYNAK.md" && ad !== ".DS_Store") yield relative(PUBLIC, tam);
  }
}

const dosyalar = [...yuru(PUBLIC)].sort();
const manifest = readFileSync(MANIFEST, "utf8");
/* Tablo satırı: `| \`yol\` | kaynak | izin |`; yol bir dosya ya da `klasör/`. */
const kayitlar = [...manifest.matchAll(/^\|\s*`([^`]+)`\s*\|/gm)].map((m) => m[1]);

const kapsiyor = (yol) => kayitlar.some((k) => (k.endsWith("/") ? yol.startsWith(k) : k === yol));
const hatalar = [];
for (const d of dosyalar) if (!kapsiyor(d)) hatalar.push(`  ${d}: KAYNAK.md'de satırı yok`);
for (const k of kayitlar) {
  const var_ = k.endsWith("/") ? dosyalar.some((d) => d.startsWith(k)) : dosyalar.includes(k);
  if (!var_) hatalar.push(`  ${k}: KAYNAK.md'de kayıtlı ama klasörde yok`);
}

if (hatalar.length) {
  console.error(`check-assets: ${hatalar.length} sorun.\n${hatalar.join("\n")}\n`);
  console.error("  apps/docs/public/KAYNAK.md tablosuna dosya · kaynak · izin satırı ekle; çürümüş satırı sil.");
  process.exit(1);
}
console.log(`✓ Genel dosyaların kaynağı yazılı: ${dosyalar.length} dosya, ${kayitlar.length} kayıt.`);
