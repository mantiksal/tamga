import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { ColorLabel, Prose } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/prose", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    tur: "Yeni",
    baslik: "Toplu işlem yayında",
    p1: "Yüz fotoğrafı tek sürüklemeyle sıraya al; program sırayla işler, sen başka işe bakarsın.",
    maddeler: ["Sıra ilerledikçe sayaç döner, istediğin an durdurabilirsin.", "Çıktılar kaynağın yanına ayrı klasöre yazılır.", "Hata veren fotoğraf sırayı durdurmaz, sona alınır."],
    p2: "Nasıl çalıştığını ",
    bag: "kılavuzda",
    p2s: " anlattık; sorun olursa yaz.",
    alinti: "Bir öğleden sonra üç yüz fotoğraf. Eskiden bir haftaydı.",
    giris: (
      <>
        Yazılmış metnin gövdesi: bir yenilik notu, bir blog yazısı, bir yasal sayfa. İçindeki başlık, paragraf,
        liste, alıntı, bağlantı, kod ve görseli kitin ölçüsüyle giydirir; madde imi küçük bir kare (daire yok),
        bağlantı vurgu renginde altı çizili, kod bloğu ters yüzeyde. Metin editörden ya da Markdown&apos;dan HTML
        olarak gelir, bileşen ona dokunmaz: yalnız doğrudan çocuklarını giydirir, içine konan bir bileşenin
        başlığına karışmaz.
      </>
    ),
    boy: (
      <>
        <code>size</code> boyu: <code>md</code> bir not ya da yenilik kaydı (16 piksel), <code>lg</code> tek başına
        okunan bir yazı (akışkan, 17&ndash;19). <code>measure</code> satır uzunluğu, varsayılan 68 karakter; zaten
        sütunu olan bir yerde 0. Biçim yalnız doğrudan çocuklara iner; editörden gelen bir HTML dizgesi{" "}
        <code>html</code> ile verilir ki elemanları doğrudan çocuk olsun (dizgeyi çağıran temizler, bileşen
        olduğu gibi basar). Bir yenilik sayfasında her kayıt bir Prose, üstünde tür etiketi (
        <Xref to="site/color-label">Color label</Xref>) ve tarih.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Prose bir sayfanın tamamı değil, bir kaydın gövdesidir: başlık düzeyi ikiden başlar (h2), çünkü sayfanın h1&apos;i Hero&apos;da ya da Section intro&apos;da.</>,
    k2: <>Gövdeye bileşen konmaz: bir Statistic, bir Pillar gövdenin dışında durur. İçeride yalnız yazı, liste, alıntı, kod, görsel.</>,
  },
  en: {
    tur: "New",
    baslik: "Bulk processing is out",
    p1: "Queue a hundred photos with one drag; the program works through them while you do something else.",
    maddeler: ["The counter turns as the queue moves, and you can stop at any time.", "Outputs are written to a separate folder beside the source.", "A photo that fails does not stop the queue; it goes to the end."],
    p2: "We explained how it works ",
    bag: "in the guide",
    p2s: "; write to us if something goes wrong.",
    alinti: "Three hundred photos in one afternoon. That used to be a week.",
    giris: (
      <>
        The body of written text: a changelog entry, a blog post, a legal page. It dresses the headings,
        paragraphs, lists, quotes, links, code and images inside it in the kit&apos;s measure; the bullet is a
        small square (no circle), a link is underlined in the accent, a code block sits on the inverse surface.
        The text comes as HTML from an editor or Markdown, and the component does not touch it: it dresses only
        its direct children and leaves the heading of a component placed inside alone.
      </>
    ),
    boy: (
      <>
        <code>size</code> is the size: <code>md</code> a note or a changelog entry (16 pixels), <code>lg</code>{" "}
        an article read on its own (fluid, 17 to 19). <code>measure</code> is the line length, 68 characters by
        default; 0 inside a column that already has one. The style reaches direct children only; an HTML string
        from an editor is given as <code>html</code> so its elements become direct children (the caller
        sanitises the string, the component writes it as it is). On a changelog page every entry is a Prose,
        with a kind label (<Xref to="site/color-label">Color label</Xref>) and a date over it.
      </>
    ),
    kurallar: "Rules",
    k1: <>Prose is the body of one entry, not a whole page: headings start at level two (h2), since the page&apos;s h1 is in the Hero or the Section intro.</>,
    k2: <>No component goes into the body: a Statistic, a Pillar stands outside it. Inside, only text, lists, quotes, code and images.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/prose")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<Prose>
  <h2>Toplu işlem yayında</h2>
  <p>Yüz fotoğrafı tek sürüklemeyle sıraya al…</p>
  <ul>
    <li>Sıra ilerledikçe sayaç döner.</li>
    <li>Çıktılar ayrı klasöre yazılır.</li>
  </ul>
  <p>Nasıl çalıştığını <a href="/kilavuz">kılavuzda</a> anlattık.</p>
  <blockquote>Bir öğleden sonra üç yüz fotoğraf.</blockquote>
</Prose>

<Prose html={kayit.govdeHtml} />`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <div className="grid w-full gap-4 px-2 py-2">
            <div className="flex items-center gap-3">
              <ColorLabel color="#2fb36b">{t.tur}</ColorLabel>
              <span className="font-mono text-caption font-bold uppercase tracking-(--tracking-label) text-ink-soft">2026-12-02</span>
            </div>
            <Prose>
              <h2>{t.baslik}</h2>
              <p>{t.p1}</p>
              <ul>
                {t.maddeler.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <p>
                {t.p2}
                <a href="#prose">{t.bag}</a>
                {t.p2s}
              </p>
              <blockquote>{t.alinti}</blockquote>
              <p>
                <code>toplu-islem ./fotograflar --cikti ./hazir</code>
              </p>
            </Prose>
          </div>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.boy}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="Prose" lang={lang} />
    </>
  );
}
