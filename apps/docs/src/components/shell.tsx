"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useState, type ReactNode } from "react";
import { cn, Icon, Sheet } from "tamga-ui";
import { ArrowLeft, ArrowRight, CaretRight, GithubLogo, Menu, Moon, Sun } from "tamga-ui/icons";
import sayilar from "@/content/counts.json";
import { findPage, grupAdi, gruplarOf, komsular } from "@/content/nav";
import { icSlug, KATMAN_GIRIS, katmanOf, yol, type Katman } from "@/content/yollar";
import { DocsSearch } from "@/components/docs-search";
import { Toc } from "@/components/toc";
import { useTema } from "@/components/tema";
import { endonym, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Sitenin kabuğu — ve kitin en dürüst testi.
 *
 * Burada ayrı bir "doküman tasarımı" yok: rail, kural çizgileri, kartlar ve
 * kontroller kitin kendi token'larıyla çizildi. Site kitin dilini konuşmuyorsa
 * kit bir dil değildir.
 *
 * ÜÇ SÜTUN, ve orta sütun neden ortada değil. İlk hâli iki sütundu — rail +
 * içerik — ve içerik okunabilirlik için ~72ch'de kesildiği için sağda geniş bir
 * ölü alan kalıyordu; sayfa sola yaslanmış ve dengesiz görünüyordu. Üçüncü
 * sütun (içindekiler) o boşluğu iş yaparak dolduruyor: uzun bir sayfada nerede
 * olduğunu gösteriyor. Dar ekranda ikisi de kaybolur, içerik tam genişliğe yayılır.
 */

function LogoMark() {
  return (
    <span className="flex items-center">
      {/* DOSYA ADI TEMAYI SÖYLÜYOR, MÜREKKEBİ DEĞİL: `tamga-light.svg` AÇIK
          temada kullanılan dosya ve kelime işareti lacivert; `tamga-dark.svg`
          koyu temada kullanılır ve kelime işareti beyaz. Ters okunup
          değiştirilmesi en kolay şey bu.

          SEÇİM CSS İLE, JS İLE DEĞİL. İkisi de DOM'da duruyor, `dark:`
          varyantı birini gizliyor. Temayı JS okuyup tek bir `src` seçseydi
          ilk boyamada yanlış logo bir kare görünürdü; CSS'te o kare yok.
          İki dosya toplam 6 kB, indirme maliyeti tartışmaya değmez.

          İKİ YÜKSEKLİK FARKLI, VE BİLEREK: dosyalar aynı çizimi taşıyor ama
          aynı tuvalde değil, o yüzden aynı `height` ikisini aynı boyda
          göstermiyor. Hesap ve gerekçe `--docs-logo*` token'larının yanında.

          `alt=""` çünkü erişilebilir ad bağlantının kendisinde (`LogoBaglantisi`). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/tamga-light.svg" alt="" className="h-(--docs-logo) w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/tamga-dark.svg" alt="" className="hidden h-(--docs-logo-dark) w-auto dark:block" />
    </span>
  );
}

/**
 * Ana sayfaya giden logo. ERİŞİLEBİLİR AD BAĞLANTIDA: önceden içteki `span`de bir `aria-label`
 * olarak duruyordu, ve rolü olmayan bir elemanın `aria-label`ı ARIA'da yasak, kimi ekran okuyucu
 * onu okumuyor. Odak halkası da ayrı: kitin 1 piksellik halkası bir görselin kenarına yapışık
 * kalıp seçilmiyordu (`.docs-logo-link`).
 */
function LogoBaglantisi({ lang, dict, onClick, className }: { lang: Locale; dict: Dictionary; onClick?: () => void; className?: string }) {
  return (
    <Link
      href={`/${lang}`}
      onClick={onClick}
      aria-label={`Tamga Design System, ${dict.nav.home}`}
      className={cn("docs-logo-link no-underline", className)}
    >
      <LogoMark />
    </Link>
  );
}

/**
 * Dil değiştirici: TR · EN.
 *
 * Aynı sayfanın öteki dildeki hâline gider, ana sayfaya değil: bir okuyucuyu
 * dil değiştirdiği için başa göndermek, okuduğu yeri kaybettirmektir.
 *
 * BAĞLANTI, RADYO DEĞİL. Radyo bir değer seçer ve oklarla gezilir; bu iki
 * hücre ise başka bir sayfaya gidiyor. Bağlantı olunca `hrefLang` ve `lang`
 * taşıyor, yeni sekmede açılabiliyor ve tarayıcı onu bir adres olarak tanıyor.
 *
 * Görünen etiket kod ("TR" · "EN"), endonim değil: iki etiket YAN YANA duruyor
 * ve "Türkçe"/"English" yan yana yazıldığında segment iki kat yer kaplıyor.
 * Erişilebilir ad endonim: ekran okuyucu "T R" değil "Türkçe" diyor.
 */
const BOLUM_ANAHTARI = "docs-dil-bolum";

/** Sayfanın bölüm başlıkları; iki dilde aynı sırada yazılıyor, kimlikleri dile göre farklı. */
const bolumBasliklari = () => [...document.querySelectorAll<HTMLElement>("main h2[id], main h3[id]")];

/** Görünür alanın tepesini geçmiş son başlık: okuyucunun içinde bulunduğu bölüm. */
function bulunulanBolum(): { sira: number; toplam: number } | null {
  const basliklar = bolumBasliklari();
  let sira = -1;
  /* Eşik başlığın kendi `scroll-margin-top`u: bölüme atlanınca başlık tam orada duruyor. Sabit bir
     eşik (şeridin yüksekliği) bir önceki bölümü sayıyordu, dil iki kez değişince okuyucu geri kayıyordu. */
  for (const [i, b] of basliklar.entries()) {
    if (b.getBoundingClientRect().top <= parseFloat(getComputedStyle(b).scrollMarginTop) + 1) sira = i;
    else break;
  }
  return sira < 0 ? null : { sira, toplam: basliklar.length };
}

function LocaleSwitcher({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();

  /* Yol öteki dilde YENİDEN KURULUYOR, öneki değiştirilerek değil.
     Kavram sayfalarının adresi çevriliyor (`/tr/docs/ikonlar` · `/en/docs/icons`),
     ve öneki değiştirmek `/en/docs/ikonlar` üretiyordu: dil değiştiren okuyucu
     404 alıyordu. İç slug bulunup öteki dilin adresi `yol()` ile kuruluyor. */
  const parcalar = pathname.split("/");
  const bulunanSlug =
    parcalar[2] === "docs" && parcalar[3] ? (icSlug(lang, parcalar[3]) ?? parcalar[3]) : null;
  const rest = pathname.replace(new RegExp(`^/${lang}`), "") || "";
  const hedef = (l: Locale) => (bulunanSlug ? yol(l, bulunanSlug) : `/${l}${rest}`);

  /* BÖLÜM KORUNUYOR. Başlık kimlikleri dile göre çevriliyor (`yasa-1-...` · `law-1-...`), yani
     çapa öteki dile taşınamıyor; taşınan şey başlığın SIRASI. Öteki dilde başlık sayısı aynıysa o
     başlığa gidiliyor, değilse sayfanın başına: yanlış bölüme götürmektense başa götürmek dürüst. */
  useEffect(() => {
    let kayit: { hedef: string; sira: number; toplam: number } | null = null;
    try {
      kayit = JSON.parse(sessionStorage.getItem(BOLUM_ANAHTARI) ?? "null");
    } catch {
      return;
    }
    if (!kayit || kayit.hedef !== pathname) return;
    const { sira, toplam } = kayit;
    /* Kayıt kaydırma yapılınca siliniyor, okununca değil: etki iki kez çalışırsa (React'in
       sıkı kipi) ilki iptal edilen kareyle birlikte kaydı da götürüyordu. */
    const kare = requestAnimationFrame(() => {
      sessionStorage.removeItem(BOLUM_ANAHTARI);
      const basliklar = bolumBasliklari();
      const b = basliklar.length === toplam ? basliklar[sira] : undefined;
      if (b) {
        b.scrollIntoView({ block: "start" });
        history.replaceState(history.state, "", `#${b.id}`);
      } else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(kare);
  }, [pathname]);

  return (
    /* Her genişlikte şeritte: iki hücre telefonda da sığıyor. */
    <div className="docs-seg" role="group" aria-label={dict.chrome.language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={hedef(l)}
          hrefLang={l}
          lang={l}
          aria-label={endonym[l]}
          aria-current={l === lang ? "page" : undefined}
          className="docs-seg-btn no-underline"
          onClick={(e) => {
            if (l === lang || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            const bolum = bulunulanBolum();
            if (!bolum) return;
            try {
              sessionStorage.setItem(BOLUM_ANAHTARI, JSON.stringify({ hedef: hedef(l), ...bolum }));
            } catch {
              /* Depo kapalıysa (gizli pencere) bağlantı olağan işini yapar: dil değişir, bölüm korunmaz. */
              return;
            }
            /* Bölüm varsa kaydırmayı Next'e bırakmıyoruz: önce başa atar, sonra bölüme zıplar. */
            e.preventDefault();
            router.push(hedef(l) + window.location.search, { scroll: false });
          }}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

/**
 * Menü satırı.
 *
 * SEÇİLİ SATIR DOLGU ALMIYOR, ve bu kitin kendi kuralı. `kit.css`'te
 * `.tamga-rail-link`'in başında şu yazıyor: *outlined and lifted when active —
 * never a solid fill*. Yasa 2 de aynı şeyi söylüyor: dolgu EYLEM demek, çerçeve
 * SEÇİM demek. "Buradasın" bir eylem değildir.
 *
 * İlk sürüm kitin `.tamga-option`'ını kullanıyordu — o bir açılır listedeki
 * satır ve dolgu alıyor, çünkü orada seçim bir DEĞER atamak demek. Bir menüde
 * aynı satır, dar bir rayı boydan boya dolduran ağır bir blok olarak çıkıyor.
 * Sınıf doğruydu, bağlamı yanlıştı.
 *
 * Şimdiki hâli rail'in dilinin metin ölçeğindeki karşılığı: kabuk zemini,
 * aksan kenarı, 2px sert offset. Yükselmiyor — oturuyor.
 */
function NavLink({
  lang,
  slug,
  pathname,
  children,
  tur,
  onGit,
}: {
  lang: Locale;
  slug: string;
  pathname: string;
  children: ReactNode;
  /** Bileşen satırı bir tık küçük: aynı rayda 78 tanesi var. */
  tur?: "bilesen";
  /* ÇEKMECEDE TIKLAMA ÇEKMECEYİ KAPATIYOR. Next yönlendirmesi sayfayı
     yeniden yüklemiyor, yani çekmece açık kalıyordu: kullanıcı bağlantıya
     basıyor, hiçbir şey olmuyor sanıyor ve ikinci kez basıyor. Rayda bu geri
     çağırma verilmiyor, çünkü orada kapanacak bir şey yok. */
  onGit?: () => void;
}) {
  /* Boş slug ana sayfa: `/tr`. Ayrı bir bileşen yazmak yerine tek satır,
     çünkü satırın geri kalanı — seçili hâli, `aria-current`, fiziği —
     birebir aynı. */
  const href = yol(lang, slug);
  const here = pathname === href;
  return (
    <Link
      href={href}
      className="docs-nav-link no-underline"
      data-active={here}
      data-tur={tur}
      aria-current={here ? "page" : undefined}
      onClick={onGit}
    >
      {children}
    </Link>
  );
}

/**
 * Paylaşılan üst şerit.
 *
 * İKİ DÜZEN VAR ve şerit ikisinde de aynı: tanıtım sayfasında ve dokümanda.
 * Ayrı yazılsalardı biri güncellenip öteki unutulurdu, ve bir sitenin
 * başlığının iki sayfada farklı olması ziyaretçiye iki ayrı siteye girmiş hissi
 * verir.
 *
 * `bolumler` yalnız tanıtım tarafında doluyor: doküman sayfasının bölümleri rayda. Ayrı bir
 * "Doküman" bağlantısı yok; iki alanın bağlantısı kendi dokümanına gidiyor.
 *
 * Gerekçe: docs/07-dokuman-sitesi.md
 */
export function SiteHeader({
  lang,
  dict,
  bolumler,
  onMenu,
  menuAcik = false,
  menuId,
  duzen = "dokuman",
}: {
  lang: Locale;
  dict: Dictionary;
  /** Tanıtım sayfasının bölüm bağlantıları. Dokümanda rayın işi. */
  bolumler?: ReactNode;
  /** Verilirse dar ekranda bir menü düğmesi çıkıyor. Tanıtım sayfası vermiyor. */
  onMenu?: () => void;
  /** Menü düğmesinin `aria-expanded`ı ve `aria-controls`u: çekmecenin hâli ve kimliği. */
  menuAcik?: boolean;
  menuId?: string;
  /**
   * Altındaki sayfanın kabı. Şerit onunla aynı genişliği kullanıyor, yoksa
   * logo ile ilk başlık aynı hizada başlamıyor.
   */
  duzen?: "tanitim" | "dokuman";
}) {
  return (
    <header
      className="sticky top-0 z-20 border-b border-[var(--color-edge)]"
      style={{ background: "var(--color-band)" }}
    >
      {/* TEK SATIR, VE SARMIYOR. Şeritteki her şey `flex:none`; esneyen tek şey
          arama kutusu (`flex:0 1 300px`), yani yer daraldığında kısalan o
          oluyor. Sarması, sticky yüksekliğinin değişmesi demek: rayın ve
          içindekilerin `top`u kaçar. */}
      <div
        className={cn(
          /* Telefonda boşluk ve kenar payı dar: yardımcı araçlar 390 pikselde sığsın. */
          "mx-auto flex items-center gap-2 px-4 sm:gap-3 sm:px-6",
          duzen === "tanitim" ? "max-w-(--home-wrap)" : "max-w-(--docs-wrap)",
        )}
        style={{ minHeight: "var(--docs-top)" }}
      >
        {/* MENÜ DÜĞMESİ SOLDA, LOGONUN ÖNÜNDE. Telefonda gezinme aracı ilk
            ulaşılan şey olmalı; sağ üst köşe başparmağın en uzak noktası. */}
        {onMenu ? (
          <button
            type="button"
            onClick={onMenu}
            aria-label={dict.nav.menuAc}
            aria-expanded={menuAcik}
            aria-controls={menuId}
            /* Dokümanda menü rayın işi; tanıtımda çekmece yalnız iki alanı taşıyor, onlar da `dil`den
               itibaren şeritte. */
            className={cn("tamga-icon-btn shrink-0", duzen === "tanitim" ? "dil:hidden" : "ray:hidden")}
          >
            <Icon icon={Menu} size="sm" />
          </button>
        ) : null}

        <LogoBaglantisi lang={lang} dict={dict} className="flex-none" />
        <KatmanEtiketi lang={lang} dict={dict} />

        {/* SÜRÜM ETİKETİ MONO VE KUTULU: bir sürüm numarası okunan bir sözcük
            değil, karşılaştırılan bir sayı. Sayı `counts.json`dan geliyor. */}
        <span className="docs-surum hidden bolum:inline-flex">v{sayilar.surum}</span>

        {/* Dar ekranda iki alan çekmecenin tepesinde. */}
        <KatmanBaglantilari lang={lang} dict={dict} className="ml-2 hidden dil:flex" />

        {bolumler ? <nav className="hidden bolum:flex items-center gap-1">{bolumler}</nav> : null}

        <span className="flex-1" />

        {/* YARDIMCI ARAÇLAR SAĞDA, gezinmeden ayrı: arama (yalnız dokümanda), dil, tema, GitHub.
            Tema tek ikon: iki hücreli segment telefonda şeride sığmıyor, sayfayı yana kaydırıyordu. */}
        {duzen === "dokuman" ? <DocsSearch lang={lang} dict={dict} /> : null}
        <LocaleSwitcher lang={lang} dict={dict} />
        <TemaDugmesi dict={dict} />
        {/* Dokümanda telefonda GitHub çekmecenin sonunda: arama da şeritte olunca beşi sığmıyor.
            Gizleme sarmalayıcıda, çünkü `docs-ikon-btn` kendi `display`ını veriyor. */}
        <span className={cn("flex-none", duzen === "dokuman" ? "hidden sm:flex" : "flex")}>
          <GithubBaglantisi />
        </span>
      </div>
    </header>
  );
}

/**
 * Tema: tek ikon düğmesi, basınca öteki temaya geçer. İkon gidilecek temayı değil bulunulanı
 * göstermiyor: ay "koyuya geç", güneş "açığa geç". İki ikon da çiziliyor, hangisinin görüneceğini
 * `html.dark` seçiyor; sunucu temayı bilmediği için ikon ilk karede yanlış olmasın diye.
 */
function TemaDugmesi({ dict }: { dict: Dictionary }) {
  const [tema, setTema] = useTema();
  const ad = tema === "dark" ? dict.chrome.theme.toLight : dict.chrome.theme.toDark;
  return (
    <button
      type="button"
      className="docs-ikon-btn docs-tema-btn"
      onClick={() => setTema(tema === "dark" ? "light" : "dark")}
      title={ad}
      aria-label={ad}
    >
      <Icon icon={Moon} size="sm" data-tema-ikon="ay" />
      <Icon icon={Sun} size="sm" weight="fill" data-tema-ikon="gunes" />
    </button>
  );
}

function GithubBaglantisi({ className }: { className?: string }) {
  return (
    <a
      href="https://github.com/mantiksal/tamga"
      className={cn("docs-ikon-btn no-underline", className)}
      title="GitHub"
      aria-label="GitHub"
    >
      <Icon icon={GithubLogo} size="sm" />
    </a>
  );
}

/* Başlıkta iki alan; Temeller'in bağlantısı yok, iki alanın da menüsünde (nav.ts → gruplarOf). */
const ALANLAR: Katman[] = ["urun", "site"];
const katmanAdi = (dict: Dictionary, k: Katman) =>
  k === "site" ? dict.nav.site : k === "temeller" ? dict.nav.foundations : dict.nav.product;

/** Bulunulan sayfanın katmanı; ana sayfada yok. */
function useKatman(lang: Locale): Katman | undefined {
  const slug = slugOf(lang, usePathname());
  return slug ? katmanOf(slug) : undefined;
}

/**
 * Alanlar başlıkta iki eşit metin bağlantısı: Ürün Arayüzleri · Web Siteleri (Primer'ın "Product
 * UI · Brand UI"ı). Segment değil: segment aynı içeriğin iki görünümü içindir, bunlar iki ayrı YER
 * ve menüleri bambaşka. Seçili olan çerçevelenir, dolmaz (Yasa 2: dolgu eylem demek).
 */
function KatmanBaglantilari({
  lang,
  dict,
  className,
  onGit,
}: {
  lang: Locale;
  dict: Dictionary;
  className?: string;
  onGit?: () => void;
}) {
  const aktif = useKatman(lang);
  return (
    <nav className={cn("items-center gap-1", className)} aria-label={dict.nav.layer}>
      {ALANLAR.map((k) => (
        <Link
          key={k}
          href={yol(lang, KATMAN_GIRIS[k])}
          className="home-bolum-link"
          aria-current={aktif === k ? "page" : undefined}
          onClick={onGit}
        >
          {katmanAdi(dict, k)}
        </Link>
      ))}
    </nav>
  );
}

/** Logonun yanında bulunulan katmanın adı ("tamga / Web Siteleri"): hangi yerde olduğun hep görünür. */
function KatmanEtiketi({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const aktif = useKatman(lang);
  if (!aktif) return null;
  return (
    <span className="docs-katman-etiket hidden sm:inline-flex">
      <span aria-hidden>/</span>
      {katmanAdi(dict, aktif)}
    </span>
  );
}

/* Menünün gövdesi tek yerde: hem ray hem çekmece bunu çiziyor. İki kopya,
   yeni bir sayfanın telefonda sessizce eksik kalması demek. */
function MenuGovdesi({
  lang,
  dict,
  pathname,
  onGit,
  katman,
}: {
  lang: Locale;
  dict: Dictionary;
  pathname: string;
  /** Çekmecede bir bağlantıya basılınca çekmeceyi kapatan geri çağırma. */
  onGit?: () => void;
  katman: Katman;
}) {
  return (
    <div className="flex flex-col gap-(--docs-grup-gap)">
      {/* ANA SAYFA, menünün ilk satırı ve grupsuz.

          Logo zaten oraya gidiyor, ama bir logo bir MARKA işaretidir, gezinme
          öğesi değil; ve menüde karşılığı olmayan bir sayfa, menüye bakan biri
          için var olmayan bir sayfadır. */}
      <div className="flex flex-col gap-0.5">
        <NavLink lang={lang} slug="" pathname={pathname} onGit={onGit}>
          {dict.nav.home}
        </NavLink>
      </div>

      {/* GRUPLAR: gerekçe content/nav.ts'te. Kısaca: sayfa sayısı 96'ya çıktı
          ve 78'i bileşen; Kurulum, Token'lar ve Bloklar o listenin içinde
          kayboluyordu. Gruplama bileşenleri BÖLMÜYOR, tek bir satıra katlıyor. */}
      {gruplarOf(lang, katman).map((g) => (
        <div key={g.key} className="flex flex-col gap-0.5">
          {g.katlanir ? (
            /* AÇIK GELİYOR, VE KATLANIR OLMASI BUNU DEĞİŞTİRMİYOR. Bir doküman
               menüsünün ilk işi neyin VAR olduğunu söylemek; katlama, yer açmak
               isteyen okuyucu için duruyor, karşılama hâli olarak değil. */
            <details open className="docs-nav-grup">
              <summary className="docs-nav-baslik">
                <span className="flex-1">{g.baslik[lang]}</span>
                <span className="font-mono tabular-nums">{g.sayfalar.length}</span>
              </summary>
              <div className="mt-1 flex flex-col gap-0.5">
                {g.sayfalar.map((page) => (
                  <NavLink
                    key={page.slug}
                    lang={lang}
                    slug={page.slug}
                    pathname={pathname}
                    onGit={onGit}
                    tur="bilesen"
                  >
                    {page.title[lang]}
                  </NavLink>
                ))}
              </div>
            </details>
          ) : (
            <>
              <p className="docs-nav-baslik pb-1.5">{g.baslik[lang]}</p>
              {g.sayfalar.map((page) => (
                <NavLink key={page.slug} lang={lang} slug={page.slug} pathname={pathname} onGit={onGit}>
                  {page.title[lang]}
                </NavLink>
              ))}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Rotadan sayfanın iç slug'u.
 *
 * Adres çevriliyor (`/tr/docs/ikonlar` · `/en/docs/icons`), o yüzden segment
 * doğrudan slug değil: `icSlug` onu iç ada çeviriyor. Doküman dışındaki bir
 * yolda `undefined` dönüyor ve iki bileşen de hiç çizilmiyor.
 */
function slugOf(lang: Locale, pathname: string): string | undefined {
  const p = pathname.split("/");
  if (p[2] === "site") return p[3] ? `site/${p[3]}` : "site";
  if (p[2] !== "docs" || !p[3]) return undefined;
  return icSlug(lang, p[3]) ?? p[3];
}

/** `Doküman › Grup › Sayfa`. Grup adı nav.ts'ten; elle yazılmıyor. */
function Breadcrumb({ lang, pathname, dict }: { lang: Locale; pathname: string; dict: Dictionary }) {
  const slug = slugOf(lang, pathname);
  const sayfa = slug ? findPage(slug) : undefined;
  if (!sayfa || !slug) return null;
  const grup = grupAdi(lang, slug);
  return (
    <nav className="docs-crumb mb-5" aria-label={dict.nav.crumbRoot}>
      {/* Kök katmanın kendisi: "Site › Bileşenler › Panel" ya da "Temeller › Dil › Fizik". */}
      <Link href={yol(lang, KATMAN_GIRIS[katmanOf(slug)])}>{katmanAdi(dict, katmanOf(slug))}</Link>
      {grup ? (
        <>
          <Icon icon={CaretRight} size="xs" weight="bold" />
          <span>{grup}</span>
        </>
      ) : null}
      <Icon icon={CaretRight} size="xs" weight="bold" />
      <strong>{sayfa.title[lang]}</strong>
    </nav>
  );
}

/** Okuma sırası nav.ts'ten; iki kart da onun komşularından. */
function PrevNext({ lang, pathname, dict }: { lang: Locale; pathname: string; dict: Dictionary }) {
  const slug = slugOf(lang, pathname);
  if (!slug) return null;
  const { onceki, sonraki } = komsular(lang, slug);
  if (!onceki && !sonraki) return null;
  return (
    <nav className="docs-pn">
      {onceki ? (
        <Link href={yol(lang, onceki.sayfa.slug)} className="docs-pn-card" data-yon="onceki">
          <span className="docs-pn-yon">
            <Icon icon={ArrowLeft} size="xs" weight="bold" />
            {dict.nav.prev}
          </span>
          <strong>{onceki.sayfa.title[lang]}</strong>
        </Link>
      ) : (
        <span />
      )}
      {sonraki ? (
        <Link href={yol(lang, sonraki.sayfa.slug)} className="docs-pn-card" data-yon="sonraki">
          <span className="docs-pn-yon">
            {dict.nav.next}
            <Icon icon={ArrowRight} size="xs" weight="bold" />
          </span>
          <strong>{sonraki.sayfa.title[lang]}</strong>
          <span className="docs-crumb">{sonraki.sayfa.blurb[lang]}</span>
        </Link>
      ) : null}
    </nav>
  );
}

const MENU_ALANI = "docs-menu-alani";

/**
 * Temeller sayfasının menüsü: okuyucu hangi alandan geldiyse onunki. Temeller iki alanın da
 * menüsünde; Web Siteleri'nden Fizik'e geçen birinin menüsü Ürün Arayüzleri'ne dönmesin. Alan
 * oturumda hatırlanıyor; sunucu bilmediği için ilk karede Ürün Arayüzleri.
 */
function useMenuAlani(aktif: Katman): Katman {
  const [son, setSon] = useState<Katman>("urun");
  useEffect(() => {
    try {
      if (aktif === "temeller") {
        const kayitli = sessionStorage.getItem(MENU_ALANI);
        if (kayitli === "site" || kayitli === "urun") setSon(kayitli);
      } else {
        sessionStorage.setItem(MENU_ALANI, aktif);
      }
    } catch {
      /* Depolama kapalıysa menü Ürün Arayüzleri'nde kalır. */
    }
  }, [aktif]);
  return aktif === "temeller" ? son : aktif;
}

/**
 * Tanıtım sayfasının başlığı: dar ekranda iki alan şeride sığmıyor, menü düğmesi onları bir
 * çekmecede açıyor. Doküman çekmecesinin küçük kardeşi; menü yok, yalnız iki alan.
 */
export function TanitimBasligi({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [acik, setAcik] = useState(false);
  const menuId = useId();
  return (
    <>
      <SiteHeader lang={lang} dict={dict} duzen="tanitim" onMenu={() => setAcik(true)} menuAcik={acik} menuId={menuId} />
      <Sheet id={menuId} open={acik} onClose={() => setAcik(false)} side="start" title={dict.nav.menu} closeLabel={dict.nav.menuKapat}>
        <LogoBaglantisi lang={lang} dict={dict} onClick={() => setAcik(false)} className="mb-4 inline-flex" />
        <KatmanBaglantilari lang={lang} dict={dict} className="flex flex-col items-start" onGit={() => setAcik(false)} />
      </Sheet>
    </>
  );
}

/**
 * Doküman düzeni — üç sütun, ve ikisi ölçüye göre kayboluyor.
 *
 * Tanıtım sayfası bunu KULLANMIYOR: bir landing'in rayı olmaz, ve 96 satırlık
 * bir menü "bu nedir" diye gelen birine hiçbir şey anlatmaz. İkisi ayrı
 * `layout.tsx` altında yaşıyor.
 */
export function DocsShell({
  children,
  lang,
  dict,
  katman = "urun",
}: {
  children: ReactNode;
  lang: Locale;
  dict: Dictionary;
  /** Yalnız katmanı adresten çıkmayan bir sayfa için; menü normalde sayfanın katmanını izler. */
  katman?: Katman;
}) {
  const pathname = usePathname();
  /* Temeller'in adresleri `/docs/` altında: menüyü layout değil sayfanın kendisi seçiyor. */
  const slug = slugOf(lang, pathname);
  const aktifKatman = slug ? katmanOf(slug) : katman;
  const menuKatmani = useMenuAlani(aktifKatman);
  /* MENÜ DAR EKRANDA BİR ÇEKMECE. Ray gizliydi ve yerine hiçbir şey
     konmamıştı: 96 sayfalık bir doküman sitesi telefonda GEZİLEMİYORDU. */
  const [menuAcik, setMenuAcik] = useState(false);
  const menuId = useId();

  return (
    <div className="min-h-dvh" style={{ background: "var(--color-band)" }}>
      <SiteHeader lang={lang} dict={dict} onMenu={() => setMenuAcik(true)} menuAcik={menuAcik} menuId={menuId} />

      {/* Kitin kendi `Sheet`i: doküman sitesi kitin bileşenini kullanmazsa
          kitin o bileşeni gerçekten çalışıyor mu bilinmez. */}
      <Sheet
        id={menuId}
        open={menuAcik}
        onClose={() => setMenuAcik(false)}
        side="start"
        title={dict.nav.docs}
        closeLabel={dict.nav.menuKapat}
      >
        {/* MARKA ÇEKMECENİN TEPESİNDE, şeritte değil: çekmece açıkken şerit
            görünmüyor, ve ana sayfaya giden yol menünün içinde kalıyor. */}
        <LogoBaglantisi lang={lang} dict={dict} onClick={() => setMenuAcik(false)} className="mb-4 inline-flex" />
        {/* Dar ekranda başlıkta yer yok: katmanlar çekmecenin tepesinde, menünün üstünde. */}
        <KatmanBaglantilari lang={lang} dict={dict} className="mb-6 flex flex-wrap" onGit={() => setMenuAcik(false)} />
        <MenuGovdesi lang={lang} dict={dict} pathname={pathname} onGit={() => setMenuAcik(false)} katman={menuKatmani} />
        <div className="mt-8 border-t border-[var(--color-edge)] pt-6 sm:hidden">
          <GithubBaglantisi />
        </div>
      </Sheet>

      <div className="mx-auto flex max-w-(--docs-wrap) items-start">
        {/* ① Ray — kilitli menü, content/nav.ts'ten map'leniyor. Kendi içinde
            kayıyor: sayfa kayarken menünün de kayması, uzun bir listede
            okuyucunun yerini kaybettiriyor. */}
        <nav
          className="sticky hidden shrink-0 overflow-y-auto border-r border-[var(--color-edge)] px-4 pt-6 pb-10 ray:block"
          style={{
            width: "var(--docs-rail)",
            top: "var(--docs-top)",
            height: "calc(100dvh - var(--docs-top))",
          }}
          aria-label={dict.nav.docs}
        >
          <MenuGovdesi lang={lang} dict={dict} pathname={pathname} katman={menuKatmani} />
        </nav>

        {/* ② İçerik. Kırıntı yolu ve önceki/sonraki BURADA, sayfalarda değil:
            ikisi de rotadan türüyor, yani 96 sayfaya elle yazıldığında 96 kez
            unutulabilecek şeyler. Sayfa yalnız kendi gövdesini yazıyor. */}
        <main className="min-w-0 flex-1 px-5 pt-11 pb-24 sm:px-(--docs-govde-pad)">
          <article className="mx-auto flex flex-col" style={{ maxWidth: "var(--docs-measure)" }}>
            <Breadcrumb lang={lang} pathname={pathname} dict={dict} />
            {children}
            <PrevNext lang={lang} pathname={pathname} dict={dict} />
          </article>
        </main>

        {/* ③ İçindekiler — geniş ekranda, sayfanın kendi başlıklarından.
            Sütunun kendisi Toc içinde: başlık yoksa sütun da yok. */}
        <Toc key={pathname} label={dict.nav.toc} ornek={dict.nav.example} />
      </div>
    </div>
  );
}
