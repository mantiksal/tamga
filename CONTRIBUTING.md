# Katkı · Contributing

**TR.** Teşekkürler. Küçük düzeltmeler için doğrudan PR aç; yeni bir bileşen ya da API değişikliği
için önce bir issue aç, kararı orada konuşalım. Kit bir tasarım dilidir, her ekleme onun
yasalarına uyar: fizik ve ölçü [tamga.org.tr/tr/docs/fizik](https://tamga.org.tr/tr/docs/fizik),
kararlar `docs/adr/`.

Bir PR'ın kabul şartı:

1. `pnpm verify` yeşil. Kapılar kuralın kendisidir; bir kapıyı gevşetmek ayrı bir karardır,
   gerekçesiyle gelir.
2. Yeni bir dışa aktarım `packages/ui/CHANGELOG.md`'de anılır (`check:changelog` sorar).
3. Her bileşenin testi ve iki dilde doküman sayfası vardır; prop açıklamaları İngilizce yazılır,
   Türkçesi `TR:` ile aynı satırda.
4. Commit mesajı Türkçe, bir ürün ya da müşteri adı geçmez. Kod ve prop adları İngilizce.

Kurulum ve komutlar: `GELISTIRME.md`. Bileşen ekleme: `docs/02-bilesen-ekleme.md`.

**EN.** Thank you. For small fixes open a PR directly; for a new component or an API change open an
issue first so the decision is made there. The kit is a design language and every addition
follows its laws: [tamga.org.tr/en/docs/physics](https://tamga.org.tr/en/docs/physics), decisions
in `docs/adr/`.

A PR is accepted when:

1. `pnpm verify` is green. The gates are the rules; loosening one is a separate decision with its
   reasoning.
2. A new export is mentioned in `packages/ui/CHANGELOG.md` (`check:changelog` asks).
3. Each component has a test and a docs page in both languages; prop descriptions are written in
   English with the Turkish after `TR:` on the same line.
4. Commit messages are in Turkish and name no product or customer. Code and prop names are English.

Setup and commands: `GELISTIRME.md`. Adding a component: `docs/02-bilesen-ekleme.md`.
