import { SortableBoardDemo } from "@/components/interactive";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Xref } from "@/components/xref";
import { Props } from "@/components/props";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("sortable-board", lang);
}

/** Sayfa metni, iki dilli. Gerekçe `docs/07-dokuman-sitesi.md`de. */
const T = {
  tr: {
    lead: (
      <>
        Bir kartın hem sırası hem durumu bir karar olduğunda: yol haritasının sütunları, bir işin
        aşamaları. Kartı tutamağından tutup sütun içinde ya da başka bir sütuna sürükleyin;
        bırakınca <code>onMove</code> kartın önceki ve sonraki sütununu ve hedef sütunun yeni
        sırasını bir kez veriyor.
      </>
    ),
    klavyeH: "Klavyede sütun da değişiyor",
    klavyeP: (
      <>
        Tutamak bir düğme: <strong>Boşluk tutar, yukarı ve aşağı oklar sırayı, sağ ve sol oklar
        sütunu değiştirir, Boşluk bırakır, Esc vazgeçer</strong>. Her adım sütunun adıyla sesli
        söyleniyor (&ldquo;Geliştiriliyor, 3 karttan 1.&rdquo;). Kart sütun değiştirince tutamağı
        yeni listede yeniden kuruluyor; odak onunla gidiyor.
      </>
    ),
    kararH: "Bir geçiş onay isteyebilir",
    kararP: (
      <>
        Pano kontrollü: kartların yeri <code>columns</code>&apos;tan geliyor. Ürün{" "}
        <code>onMove</code>&apos;u uygulamazsa kart bıraktığı an eski yerine dönüyor. Böylece
        &ldquo;Yayımlandı&rdquo;ya geçiş gibi kullanıcıya söz veren bir adım önce onay isteyebilir;
        onay gelince ürün taşımayı uygular. Örnekte bir kartı son sütuna bırakın.
      </>
    ),
    rules: "Kurallar",
    kural: (
      <>
        <strong>Sütun değiştirmenin tek yolu sürüklemek olsun.</strong> Aynı işi bir de menüye
        koymak iki yol demek; klavye kullanan biri için yol zaten tutamakta. Sütunun çerçevesi
        çağıranın: <code>renderColumn</code> başlığı ve <code>list</code>&apos;i sarar, kartı{" "}
        <code>renderItem</code> çizer. Tek sütunlu bir sıra için{" "}
        <Xref to="sortable-list">SortableList</Xref>.
      </>
    ),
    related: "İlgili",
    rel: (
      <>
        Tek listede sıra için <Xref to="sortable-list">SortableList</Xref>; sütunun çerçevesi için{" "}
        <Xref to="card">Card</Xref>; onay için <Xref to="dialog">Dialog</Xref>.
      </>
    ),
  },
  en: {
    lead: (
      <>
        When both a card&apos;s order and its state are a decision: the columns of a roadmap, the
        stages of a job. Take a card by its grip and drag it within its column or to another one;
        on drop <code>onMove</code> hands over the card&apos;s column before and after, and the
        target column&apos;s new order, once.
      </>
    ),
    klavyeH: "On a keyboard the column changes too",
    klavyeP: (
      <>
        The grip is a button: <strong>Space picks up, the up and down arrows change the order,
        left and right change the column, Space drops, Esc cancels</strong>. Every step is spoken
        with the column&apos;s name (&ldquo;In progress, 1 of 3&rdquo;). When a card changes
        column its grip is rebuilt in the new list, and focus goes with it.
      </>
    ),
    kararH: "A move may ask first",
    kararP: (
      <>
        The board is controlled: where the cards are comes from <code>columns</code>. If the
        product does not apply <code>onMove</code>, the card goes back the moment it is dropped. So
        a step that makes a promise to users, such as moving to &ldquo;Shipped&rdquo;, can ask for
        confirmation first, and the product applies the move once it is given. Drop a card in the
        last column of the example.
      </>
    ),
    rules: "Rules",
    kural: (
      <>
        <strong>Let dragging be the one way to change a column.</strong> Putting the same move in
        a menu as well means two ways; for someone on a keyboard the way is already on the grip.
        The column&apos;s frame is the caller&apos;s: <code>renderColumn</code> wraps the head and
        the <code>list</code>, <code>renderItem</code> draws the card. For an order in a single
        column, <Xref to="sortable-list">SortableList</Xref>.
      </>
    ),
    related: "Related",
    rel: (
      <>
        For an order in one list, <Xref to="sortable-list">SortableList</Xref>; for the column
        frame, <Xref to="card">Card</Xref>; for confirmation, <Xref to="dialog">Dialog</Xref>.
      </>
    ),
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("sortable-board")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <P>{t.lead}</P>
      <Demo labels={dict.demo} align="start" code={`<SortableBoard
  columns={[
    { key: "planned", label: "Planned", items: planned },
    { key: "building", label: "In progress", items: building },
  ]}
  itemLabel={(card) => card.title}
  onMove={({ key, from, to, order }) => save(key, to, order)}
  renderColumn={(column, list) => (
    <Card><CardHead>{column.label}</CardHead>{list}</Card>
  )}
  renderItem={(card, { handle }) => <>{handle} {card.title}</>}
  labels={{ handle, instructions, picked, moved, dropped, cancelled }}
/>`}>
        <SortableBoardDemo lang={lang} />
      </Demo>

      <H2>{t.klavyeH}</H2>
      <P>{t.klavyeP}</P>

      <H2>{t.kararH}</H2>
      <P>{t.kararP}</P>

      <H2>{t.rules}</H2>
      <Note>{t.kural}</Note>

      <H2>Props</H2>
      <Props of="SortableBoard" lang={lang} />

      <H2>{t.related}</H2>
      <P>{t.rel}</P>
    </>
  );
}
