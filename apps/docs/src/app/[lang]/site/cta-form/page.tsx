import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { PageHead, H2, P, Note } from "@/components/prose";
import { Demo } from "@/components/demo";
import { Props } from "@/components/props";
import { Xref } from "@/components/xref";
import { BrandSahne } from "@/components/brand-sahne";
import { KucukMasa } from "@/components/kucuk-masa";
import { CTAFormOrnek } from "@/components/cta-form-ornek";
import { SectionIntro } from "tamga-ui/site";
import { sayfaMeta } from "@/content/meta";
import { findPage } from "@/content/nav";

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return sayfaMeta("site/cta-form", lang);
}

/* Sayfa metni iki dilli, örneklerin içi de. */
const T = {
  tr: {
    baslik: "Yeni sürüm çıkınca haber ver.",
    lead: "Ayda en çok bir e-posta; her birinde çıkış bağlantısı.",
    form: { label: "E-posta adresin", placeholder: "sen@ornek.com", button: "Haber ver", note: "Adresin yalnız bunun için kullanılır, kimseyle paylaşılmaz.", ok: "Tamam, ilk sürümde yazarız.", eksik: "Bir e-posta adresi gerekiyor." },
    giris: (
      <>
        Tek satırlık form: bir girdi ve bir düğme, altında bir not. Bülten, bekleme listesi, &quot;çıkınca haber
        ver&quot; bölümü. <code>label</code> girdinin görünür adı, <code>input</code> girdinin kendi prop&apos;ları
        (tür, yer tutucu, değer), <code>action</code> tek düğme (<code>type=&quot;submit&quot;</code> birincil bir{" "}
        <code>Button</code>). Girdi <Xref to="site/prompt-bar">Prompt bar</Xref>&apos;la aynı fiziği taşır:
        kalın kenar, sert gölge, odaklanınca gölge işaret renginde.
      </>
    ),
    sonuc: (
      <>
        Gönderme çağıranın: <code>onSubmit</code> varsayılanı engellenmiş hâliyle gelir. Sonucu <code>status</code>{" "}
        ile formun altına yazarsın; <code>positive</code> oldu, <code>negative</code> düzeltilecek bir şey var ve
        girdi geçersiz işaretlenir. Satır bir canlı bölge, ekran okuyucu sonucu duyar. <code>note</code> adrese ne
        olacağını söyler ve girdiye bağlıdır. <code>align</code> girişi izler: sola yaslı bir girişin yanında{" "}
        <code>start</code>, ortalı bir girişin altında <code>center</code>. Örnekte gönderim sahte: boş adres
        olumsuz, dolu adres olumlu sonuç yazar.
      </>
    ),
    kurallar: "Kurallar",
    k1: <>Tek girdi, tek düğme. İkinci bir alan (ad, şirket) gerekiyorsa bu bir formdur, ürün katmanının işi.</>,
    k2: <>Not zorunlu sayılır: adres ne için, ne sıklıkta, nasıl çıkılır. Notsuz bir e-posta kutusu güven vermez.</>,
  },
  en: {
    baslik: "Tell me when the new version is out.",
    lead: "At most one e-mail a month; an unsubscribe link in every one.",
    form: { label: "Your e-mail address", placeholder: "you@example.com", button: "Tell me", note: "Your address is used only for this and shared with no one.", ok: "Done, we will write on the first release.", eksik: "An e-mail address is needed." },
    giris: (
      <>
        A one-line form: an input and a button, a note under them. A newsletter, a waiting list, a &quot;tell me
        when it is out&quot; section. <code>label</code> is the input&apos;s visible name, <code>input</code> the
        input&apos;s own props (type, placeholder, value), <code>action</code> the one button (a primary{" "}
        <code>Button</code> with <code>type=&quot;submit&quot;</code>). The input carries the same physics as the{" "}
        <Xref to="site/prompt-bar">Prompt bar</Xref>: thick edge, hard shadow, the shadow in the mark colour on
        focus.
      </>
    ),
    sonuc: (
      <>
        The sending is the caller&apos;s: <code>onSubmit</code> arrives with its default already prevented. You
        write the result under the form with <code>status</code>; <code>positive</code> done, <code>negative</code>{" "}
        something to fix, and the input is marked invalid. The line is a live region, a screen reader hears the
        result. <code>note</code> says what happens to the address and is tied to the input. <code>align</code>{" "}
        follows the intro: <code>start</code> beside a left-aligned one, <code>center</code> under a centred one.
        The example&apos;s sending is fake: an empty address writes a negative result, a filled one a positive.
      </>
    ),
    kurallar: "Rules",
    k1: <>One input, one button. If a second field is needed (a name, a company) it is a form, and that is the product layer&apos;s job.</>,
    k2: <>The note counts as required: what the address is for, how often, how to leave. An e-mail box without one does not earn trust.</>,
  },
};

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const p = findPage("site/cta-form")!;
  const t = T[lang];
  return (
    <>
      <PageHead title={p.title[lang]} blurb={p.blurb[lang]} />
      <Demo
        labels={dict.demo}
        grid={false}
        pad="sm"
        code={`<CTAForm
  align="center"
  label="E-posta adresin"
  input={{ placeholder: "sen@ornek.com", value, onChange: (e) => setValue(e.target.value), required: true }}
  note="Adresin yalnız bunun için kullanılır, kimseyle paylaşılmaz."
  status={sonuc}
  action={<Button type="submit" variant="primary">Haber ver</Button>}
  onSubmit={() => gonder(value)}
/>`}
      >
        <BrandSahne labels={dict.brand} align="stretch" pad="sm">
          <KucukMasa genislik={720}>
            <div className="grid gap-8 py-4">
              <SectionIntro title={t.baslik} lead={t.lead} leadSize="md" />
              <CTAFormOrnek labels={t.form} align="center" />
            </div>
          </KucukMasa>
        </BrandSahne>
      </Demo>
      <P>{t.giris}</P>
      <P>{t.sonuc}</P>

      <H2>{t.kurallar}</H2>
      <Note>{t.k1}</Note>
      <Note>{t.k2}</Note>

      <H2>Props</H2>
      <Props of="CTAForm" lang={lang} />
    </>
  );
}
