#!/usr/bin/env node
/**
 * Commit mesajı denetimi: `check:names`in commit mesajına uzanan kolu.
 *
 * Dosya kapısı depoya giren METNİ tarıyor; commit mesajı o taramanın dışındaydı ve
 * public geçmişe bir ürünün, bir müşterinin adı mesajdan sızdı. Geçmiş yeniden yazılmadan
 * geri alınamaz; bu kanca ikinci kez olmasın diye var. Sözlük dosya kapısıyla aynı
 * (`scripts/urun-adlari.json`, yoksa örneği): tek liste, iki kapı.
 *
 * Kullanım: `node scripts/check-commit-msg.mjs <mesaj dosyası>` · git'in `commit-msg`
 * kancası `.githooks/commit-msg` üzerinden çağırır.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function adlariOku() {
  for (const ad of ["urun-adlari.json", "urun-adlari.example.json"]) {
    try {
      const veri = JSON.parse(readFileSync(join(root, "scripts", ad), "utf8"));
      return { names: veri.names ?? [], domain: veri.domain ?? [], kaynak: ad };
    } catch {
      /* sıradaki */
    }
  }
  return null;
}

const dosya = process.argv[2];
if (!dosya) {
  console.error("check-commit-msg: mesaj dosyası verilmedi.");
  process.exit(2);
}
const liste = adlariOku();
if (!liste) {
  console.error("check-commit-msg: ne `scripts/urun-adlari.json` ne de örneği okunabildi.");
  process.exit(1);
}

const rx = (w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
/* Yorum satırları (`#`) git'in kendi şablonu, mesaja girmiyor. */
const satirlar = readFileSync(dosya, "utf8")
  .split("\n")
  .filter((s) => !s.startsWith("#"));

const bulgular = [];
satirlar.forEach((satir, i) => {
  for (const w of liste.names) if (rx(w).test(satir)) bulgular.push([i + 1, w, "ürün/müşteri adı"]);
  for (const w of liste.domain) if (rx(w).test(satir)) bulgular.push([i + 1, w, "alan sözlüğü"]);
});

if (bulgular.length) {
  console.error(`✗ Commit mesajı bir ürünü tanıyor (${bulgular.length} yerde):\n`);
  for (const [satir, w, ne] of bulgular) console.error(`  satır ${satir}  “${w}”  (${ne})`);
  console.error(
    "\n  Depo public: mesaj kimin için yapıldığını değil, kitin ne kazandığını söyler.\n" +
      "  Ürünün adı yerine mekanizmayı yaz: “bağlantılı kartın adı”, “ayar panelinin bandı”.\n",
  );
  process.exit(1);
}
