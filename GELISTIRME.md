# Tamga'da çalışmak

Ekip içi el kitabı. Kiti kullanmak için değil, geliştirmek için. Kullanıcı dokümanı [tamga.org.tr](https://tamga.org.tr)'de.

## İlk gün

Sırayla oku:

1. Bu dosya
2. [CLAUDE.md](CLAUDE.md): çalışma disiplini (yapay zekâ için de, insanlar için de aynı kurallar)
3. Doküman sitesinde [Fizik](https://tamga.org.tr/tr/docs/fizik): dört yasa. Bir bileşene dokunmadan önce.
4. [docs/02-bilesen-ekleme.md](docs/02-bilesen-ekleme.md): bir bileşen eklemenin adımları

## Komutlar

```bash
pnpm install                      # bir kez
pnpm --filter tamga-docs dev      # doküman sitesi → localhost:6070
pnpm verify                       # bütün kontroller · commit'ten önce
pnpm --filter tamga-ui build      # yalnız kit
pnpm props                        # props tablolarını yeniden üret
```

Bu depoda yalnız pnpm. Kiti kullanan projeler npm de kullanabilir.

## Depo

```
packages/ui/            kitin kendisi (npm: tamga-ui)
  src/components/       bileşenler, her biri kendi dosyasında
  src/kit.css           sınıflar ve fizik
  src/theme.css         token'lar
  src/index.ts          kamusal yüzey: burada olmayan şey iç detaydır
apps/docs/              doküman sitesi (Next.js)
  src/app/[lang]/       sayfalar, iki dilde, statik
  src/content/          nav.ts · *.json (üretilir, elle düzenleme)
scripts/                kontroller
docs/                   kararlar ve kılavuzlar
  adr/                  mimari karar kayıtları
  gerekce/              bileşen gerekçeleri
```

`dist/` depoda durmuyor; `prepare` betiği yayın anında üretiyor.

## Kontroller

`pnpm verify` sırayla koşturur; CI'da da koşar (`.github/workflows/verify.yml`). **Kontrolü değil kodu düzelt.** Bir kontrolü gevşetmek bir karardır: önce dokümandaki karşılığını değiştir, sonra kontrolü.

| Kontrol | Neyi garanti ediyor |
|---|---|
| `props` | Props tabloları kaynaktan üretiliyor |
| `check:names` | Kite ürün ya da müşteri adı sızmamış (aranan kelimeler `scripts/urun-adlari.json`, .gitignore'da; CI'da `URUN_ADLARI` secret'ından yazılır) |
| `check:changelog` | Dışa verilen her yeni ad CHANGELOG'un üst bloğunda anılıyor; silinen ad "Breaking" altında (`scripts/api-yuzeyi.json` son yayının yüzeyi) |
| `check:assets` | Doküman sitesinin her genel dosyasının kaynağı ve izni `apps/docs/public/KAYNAK.md`'de |
| `check:scale` | Uydurma boyut ya da sabit renk yok |
| `check:docs-i18n` | Her sayfa iki dilde, sözlükler eşit |
| `check:prop-coverage` | Her prop seçeneği dokümanda geçiyor |
| `check:no-emdash` | Okunan metinde uzun tire yok |
| `check:yorum` | Kodda bir yorum bloğu altı düzyazı satırını geçmiyor |
| `check:css` | CSS yapısal olarak sağlam |
| `check:physics` | Yükselen her yüzeyde kenar ve gölge aynı renk |
| `check:durum-hover` | Hover seçili hâlin fiziğini ezmiyor |
| `check:yuvarlak` | Tam yuvarlak yalnız radyo, skor halkası ve spinner'da |
| `check:olcu-hizasi` | Sekiz taban kontrolün hepsi `--control` yüksekliğini okuyor |
| `check:data-props` | Her bileşen (site katmanı dahil) `data-*` kabul ediyor ve her `return` dalında köke iletiyor |
| `check:item-hooks` | Liste bileşenlerinin öğeleri de kanca taşıyor |
| `check:kit-class` | Kullanılan her `tamga-*` sınıfı tanımlı |
| `check:token-parity` | Her token iki temada da tanımlı |
| `check:token-contrast` | Varsayılan palet okunurluk eşiklerini geçiyor |
| `check:tema-cifti` | Sabit bir zeminle temayla dönen bir mürekkep eşleşmiyor |
| `check:site-katmani` | Site katmanı ADR-0005'e uyuyor: kenar ve gölge aynı renk, işaret rengi yazı olmuyor ve ürün katmanı onu okumuyor, kutlama bir kez oynuyor ve azaltılmış harekette duruyor |
| `typecheck` | Tipler tutuyor |
| `test` | Saf mantık sınanıyor |
| `build` | Kit bir kez, doküman sitesi onun üstüne derleniyor |
| `check:palette` | Palet üreticisi 40 tonda, iki temada ölçülüyor |

Her kontrolün başında neden var olduğu yazılı; çoğu gerçek bir hatadan doğdu. Seni yakaladıysa önce o yorumu oku.

Commit mesajı da bir kapıdan geçer: `.githooks/commit-msg` ürün ve müşteri adı arar (`pnpm install` kancayı bağlar). Mesaj kimin için yapıldığını değil, kitin ne kazandığını söyler.

## Yayın

Depo ve paket public. Bir sürüm şu sırayla çıkar; biri atlanırsa sürüm çıkmaz.

1. **Dal temiz:** `pnpm verify` yeşil; `git diff main` içinde ürün adı, maskot dışı ürün kimliği, debug artığı, TODO yok (`check:names` gerçek listeyle).
2. **CHANGELOG:** üst blok `## Unreleased`tan sürüm numarasına döner; ilk satır bir özet cümlesi; her yeni export anılıyor (`check:changelog`), kırıcı değişiklik "Breaking" altında geçiş yoluyla.
3. **Sürüm numarası** semver: hata düzeltmesi patch, yeni API minor; `0.x`te kırıcı değişiklik minor'a girer ve yazılır. `packages/ui/package.json` tek kaynak; doküman sitesi oradan okur.
4. **API yüzeyi dondurulur:** `node scripts/check-changelog.mjs --dondur`; `scripts/api-yuzeyi.json` commit'e girer.
5. **Genel dosyalar:** `apps/docs/public/` altına giren her dosya `KAYNAK.md`de (`check:assets`).
6. **main'e:** düzeltme ve küçük ekleme doğrudan main'de, `verify` yeşilken; yeni bir katman ya da kırıcı değişiklik gibi büyük iş dalda, PR ile. Dal merge'den sonra silinir; adı tarihte yalnız merge commit'inde kalır. İki yolda da CI main'de koşar ve gözle iki dilde doküman sitesi (`BUILD_DIR=.next-verify` build'i) ve ana sayfa.
7. **Etiket ve yayın:** sürüm commit'ine `git tag -a v0.29.2 -m "tamga-ui 0.29.2"` biçiminde etiket; push etiketi de götürür. Sonra `packages/ui` içinde `pnpm publish` (prepublishOnly `verify`yi koşar; 2FA tarayıcıdan). GitHub Release sayfası açılmaz; sürüm notu CHANGELOG'dur, etiket onu commit'e bağlar.
8. **Tüketiciler:** kiti kullanan projeler `package.json`da yeni sürüme geçer ve kurar.

## Kararlar

- Neden böyle: [docs/adr/](docs/adr/)
- Nasıl çalışıyor: [docs/01-mimari.md](docs/01-mimari.md)
- Bileşen gerekçeleri: [docs/08-bilesen-gerekceleri.md](docs/08-bilesen-gerekceleri.md)

Koddan karar üretme. Cevap bu dosyalarda yoksa karar henüz verilmemiştir; sor.

**Yorumlar:** kod dosyasında yalnız tuzağın yanındaki iki satır ve yayınlanan gerekçeler (prop JSDoc, token yorumu) kalır. Kararlar `docs/adr/`, kılavuzlar `docs/`, kullanıcıya dönük her şey doküman sitesinde.

Yol haritası ve müşteriye özel kararlar bu depoda değil: kamusal bir depo hangi müşteri için ne yapılacağını anlatmaz.
