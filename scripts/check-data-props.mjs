#!/usr/bin/env node
/**
 * KAPI: sunan eleman çizen her bileşen `data-*` kabul eder.
 *
 * NEDEN VAR — ve bu kapının doğum hikâyesi tam olarak onun gerekçesi.
 *
 * 2026-09-13/14'te kite ÜST ÜSTE BEŞ düzeltme gitti ve beşi de aynı kusurdu:
 * `RailLink` `data-nav`i düşürüyordu · `Segmented` seçenek başına kanca kabul
 * etmiyordu · `Card` `data-verdict`i düşürüyordu · `Link` yönlendirici bağlantısı
 * almıyordu · `Card` anlamsal etiket almıyordu. Her biri bir çağrı yerinde tek tek
 * keşfedildi, her biri ayrı bir yayın turu oldu.
 *
 * Oysa hepsi TEK bir ölçümle çıkarılabilirdi: kitin hangi bileşeni tüketicinin
 * vermek istediğini kabul etmiyor. Ölçüm yapıldığında sayı şuydu: 79 bileşen.
 *
 * NEDEN `data-*` VE BAŞKASI DEĞİL. `data-*` EYLEMSİZDİR: HTML'de hiçbir davranışa
 * bağlanmaz, yalnız bir kanca taşır — bir testin tutunacağı, bir stilin seçeceği,
 * bir analitiğin okuyacağı. Bileşeni bozamaz. Reddetmenin bedeli ise yüksek ve
 * SESSİZ: kanca gerektiği an tüketici bileşeni bırakıp sınıfını elle yazıyor, ve
 * sınıfla gelmesi gereken korumaları (kırpma, kaydırma, klavye, erişilebilirlik)
 * kaybediyor. Hiçbir yerde hata çıkmıyor.
 *
 * `aria-*` bu kapının kapsamında DEĞİL, bilerek: o eylemsiz değil. Bir `aria-label`,
 * bileşenin kendi hesapladığı erişilebilir adı sessizce ezer. Erişilebilirlik açık
 * bir prop olarak istenir.
 *
 * NE BAKIYOR: `src/components` ve `src/site` altında sunan bir eleman (`div`, `button`, `section`…)
 * çizen her dışa aktarılmış bileşen, `...rest` alıp `dataProps` ile yayıyor mu.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const KOK = new URL("..", import.meta.url).pathname;
/* Site katmanı da burada: ADR-0005 onun bileşenlerine de aynı kancayı şart koşuyor, ve kapı bir
   süre yalnız `components/`a bakıyordu. */
const DIZINLER = ["components", "site"].map((d) => join(KOK, "packages/ui/src", d));
const HOST = /<(div|span|button|a|section|table|ul|li|td|th|p|h[1-6]|aside|nav|header|footer|form|ol)[\s>]/;

/* Sunan eleman çizip de `data-*` ALMAYAN tek bileşen, ve sebebi yazılı:
   çağıranın kancası ÖĞEYE ait, sarmalayıcıya değil. Öğe başına geçiş
   `options` üzerinden zaten var.

   `Steps` BU LİSTEDEN ÇIKTI. Gerekçesi "adım listesi düz metin alıyor"du,
   yani muafiyetin dayanağı kısıtın kendisiydi: kanca taşıyamıyordu, çünkü
   adımların kimliği yoktu. Kısıt kalkınca muafiyet de kalktı — bir guard'ın
   muafiyeti, düzeltilmesi gereken şeyin gerekçesi olamaz. */
const MUAF = new Map([["Segmented", "kanca seçeneğin kendisine iniyor (`options[].data-*`)"]]);

const hatalar = [];
for (const yol of DIZINLER.flatMap((d) =>
  readdirSync(d).filter((f) => f.endsWith(".tsx") && !f.includes(".test.")).map((f) => join(d, f)),
)) {
  const src = readFileSync(yol, "utf8");
  let satir = 1;
  for (const parca of src.split(/(?=\nexport function )/)) {
    const ad = parca.match(/^\nexport function (\w+)/)?.[1];
    const basSatir = satir;
    satir += parca.split("\n").length - 1;
    if (!ad || MUAF.has(ad)) continue;
    if (!HOST.test(parca)) continue;
    if (!/\.\.\.rest|\.\.\.props|dataProps|\[k: `data-/.test(parca)) {
      hatalar.push(`  ${relative(KOK, yol)}:${basSatir}  ${ad}  · data-* kabul etmiyor`);
      continue;
    }
    /* İKİNCİ KURAL: KABUL ETMEK YETMEZ, HER DALDA İLETMELİ. `ListRow` kancayı
       kabul ediyordu ama üç `return` dalından yalnız birinde yayıyordu; kapı
       "kabul ediyor" deyip geçti, panel iki dalda sarmalayıcı `div` koymak
       zorunda kaldı. Bir bileşen `dataProps(rest)` kullanıyorsa, JSX döndüren
       her `return`ın İLK etiketi onu taşımalı · `return null` dışarıda. */
    /* Yalnız bileşenin KENDİ gövdesi (ilk sütun-0 `}`e kadar) ve yalnız iki
       boşluk girintili `return`ler: içerideki `map` geri çağrılarının ve
       parçanın devamındaki yardımcı fonksiyonların return'leri sayılmaz ·
       ilk denemede 41 yanlış alarm verdi. */
    const govde = parca.slice(0, parca.indexOf("\n}\n") + 2);
    if (/dataProps\(rest\)/.test(govde)) {
      /* İki boşluk bileşenin kendi `return`ü, dört boşluk bir `if` dalının: ikisi de
         bileşenin kökü. Altı ve üstü JSX içindeki geri çağrılar · sayılmaz. */
      for (const m of govde.matchAll(/\n( {2,4})return\s*\(?\s*<([A-Za-z][\w.]*)([^>]*)>/g)) {
        /* Dört boşluklu bir `return` yalnız bir `if`/`else` dalıysa kök sayılır;
           bileşen içinde tanımlanmış bir çizim fonksiyonunun (`TreeSelect`in
           düğüm çizicisi) return'ü kök değil · ona kanca vermek her düğüme
           kanca vermek olurdu. Ölçüt: geriye doğru ilk iki boşluklu blok açan
           satır `if (` ya da `} else` ile başlıyor mu. */
        if (m[1].length === 4) {
          const once = govde.slice(0, m.index).split("\n").reverse().find((l) => /^  \S.*\{\s*$/.test(l));
          if (!once || !/^  (if \(|\} else)/.test(once)) continue;
        }
        if (/dataProps\(rest\)|\.\.\.rest/.test(m[3])) continue;
        const satirNo = basSatir + govde.slice(0, m.index).split("\n").length;
        hatalar.push(`  ${relative(KOK, yol)}:${satirNo}  ${ad}  · \`return <${m[2]}>\` dalı kancayı iletmiyor`);
      }
    }
  }
}

if (hatalar.length) {
  console.error(`check-data-props: ${hatalar.length} bileşen \`data-*\` kabul etmiyor.\n`);
  for (const h of hatalar) console.error(h);
  console.error(
    "\n  Kabul etmeyen bir bileşen, kanca gerektiği an BIRAKILIR ve sınıfı elle\n" +
      "  yazılır — sınıfla gelen korumalar da orada kalır. Çözüm iki satır:\n" +
      "    1) imzaya `...rest` ve `[k: `data-${string}`]: unknown`\n" +
      "    2) sunan elemana `{...dataProps(rest)}`\n",
  );
  process.exit(1);
}
console.log("✓ Sunan eleman çizen her bileşen `data-*` kabul ediyor ve her dalda köke iletiyor.");
