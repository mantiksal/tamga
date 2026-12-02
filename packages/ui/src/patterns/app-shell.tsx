"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "../components/icon.js";
import { CaretDown, Menu } from "../components/icons.js";
import { IconButton } from "../components/button.js";
import { Sheet } from "../components/primitives.js";
import { RailLink } from "../components/rail-link.js";
import { cn } from "../lib/cn.js";
import { useScrollMemory } from "../lib/use-scroll-memory.js";
import { PlainLink, type LinkComponent } from "./shared.js";

/**
 * Oturum açmış her ekranın içinde durduğu çerçeve: ray, üst şerit, yüzey.
 *
 * Menü ve açık giriş DIŞARIDAN gelir; kabuk hiçbir ürünün sözlüğünü ve hiçbir
 * yönlendiriciyi tanımaz. Gerekçe: docs/adr/0004-sablon-katmani.md
 */

export type NavEntry = {
  /**
   * The entry's identity. With `onSelect` it is also what `activePath` is compared against.
   * TR: Girişin kimliği. `onSelect` ile birlikte `activePath`in karşılaştırıldığı değer de bu.
   */
  key: string;
  /**
   * Where the entry goes. A desktop app has no addresses: it gives `onSelect` instead, and one of
   * the two is required.
   * TR: Girişin gittiği yer. Masaüstü uygulamasının adresi yok; onun yerine `onSelect` veriyor ve
   * ikisinden biri zorunlu.
   */
  href?: string;
  /**
   * Runs instead of navigating. For a shell whose screens are state, not addresses.
   * TR: Gezinmenin yerine koşuyor · ekranları adres değil durum olan bir kabuk için.
   */
  onSelect?: () => void;
  /** The translated label. In the tooltip on a narrow rail, on the row itself on a wide one. TR: Çevrilmiş etiket. Dar rayda ipucunda, geniş rayda satırın kendisinde. */
  label: string;
  icon: ComponentProps<typeof Icon>["icon"];
  /**
   * A picture drawn in the icon's place: a project's logo, a person's avatar, a workspace's
   * mark. Anything 20px square, drawn as given (an `<img>`, an `Avatar`). `icon` stays required:
   * it is the glyph a product draws for the entry wherever the picture is not at hand. The
   * "you are here" sign of a picture is the row's frame alone, since a picture has no filled
   * weight to switch to. TR: İkonun yerine çizilen görsel: bir projenin logosu, bir kişinin
   * avatarı, bir çalışma alanının işareti. 20px kare herhangi bir şey, verildiği gibi çizilir
   * (bir `<img>`, bir `Avatar`). `icon` zorunlu kalıyor: görselin elde olmadığı her yerde ürünün
   * giriş için çizdiği glif o. Görselin "buradasın" işareti yalnız satırın çerçevesi, çünkü
   * görselin geçilecek dolu ağırlığı yok.
   */
  image?: ReactNode;
  /**
   * The group this entry belongs to, already translated. TR: Bu girişin ait olduğu grup, çevrilmiş
   * hâliyle.
   *
   * Ray, ardışık girişleri bu ada göre kümeliyor ve grup değiştiğinde bir başlık çiziyor. Verilmezse
   * giriş başlıksız kalıyor; hiçbiri vermezse ray tek bir liste olarak çiziliyor, yani eski davranış.
   *
   * ALAN DÜZ, VERİ İÇ İÇE DEĞİL. `nav` bir gruplar dizisi olsaydı bu kırıcı bir değişiklik olurdu,
   * ve boş bir grup kurmak mümkün hâle gelirdi. Düz listede o iki sorun da yok: grup başlığı
   * verinin bir alanı, ve başlık ancak bir girişi varsa görünüyor.
   *
   * BAŞLIK YALNIZ GENİŞ RAYDA ÇİZİLİYOR. Dar rayda 40 piksellik bir kutuda bir başlık okunmuyor;
   * orada grup değişimi bir ÇİZGİYLE anlatılıyor, rayın tepesindeki marka ayracının aynısı.
   */
  section?: string;
};

export type AppShellProps = {
  /** The brand mark at the top of the rail; the caller supplies its own link. TR: Rayın tepesindeki marka işareti; kendi bağlantısını çağıran veriyor. */
  brand?: ReactNode;
  nav: readonly NavEntry[];
  /** The open path. The route passes `usePathname()`. TR: Açık yol. Rota `usePathname()` geçiyor. */
  activePath: string;
  /**
   * How wide the rail is. TR: Rayın genişliği.
   *
   * `narrow` yalnız simge, etiket ipucunda; `wide` simge ve etiket yan yana.
   * Dar ray ekranı içeriğe bırakıyor ve simgeleri tanıyan birine yetiyor;
   * geniş ray yeni gelen birine menüyü okutuyor. Hangisinin doğru olduğu
   * ürüne bağlı, o yüzden şablon karar vermiyor, soruyor.
   *
   * "Kullanıcı seçsin" diye bir üçüncü değer YOK ve olmamalı: o bir TERCİH,
   * ve tercihin nerede saklandığını (oturum, hesap, tarayıcı) kit bilemez.
   * Ürün tercihi okur, buraya `narrow` ya da `wide` geçer.
   */
  rail?: "narrow" | "wide";
  /**
   * The top bar is GLOBAL CONTEXT, not work. The content belongs to the caller; the template
   * only guarantees its place. TR: Üst şerit KÜRESEL BAĞLAM, iş değil. İçerik çağıranın; şablon
   * yalnız yerini garanti ediyor.
   */
  topbar?: ReactNode;
  /**
   * A strip above the whole shell, the rail and the top bar included: an account-wide condition
   * the product will not let the reader overlook (an unverified address, a lapsed payment). The
   * content and its tone are the caller's; the shell gives it the full width and keeps the screen
   * one viewport tall. One strip, never a stack. TR: Kabuğun tamamının, ray ve üst şerit dahil,
   * üstünde bir şerit: ürünün gözden kaçmasına izin vermediği hesap çapında bir durum (doğrulanmamış
   * adres, aksamış ödeme). İçerik ve tonu çağıranın; kabuk ona tam genişliği veriyor ve ekranı tek
   * görüntü boyunda tutuyor. Tek şerit, asla yığın.
   */
  banner?: ReactNode;
  /** A control at the foot of the rail: an expand/collapse button, say. TR: Rayın dibine giren kontrol: genişlet/daralt düğmesi gibi. */
  railFooter?: ReactNode;
  /**
   * A state class on the content surface, for something the shell cannot know: a window-wide drop
   * target marking its edge, say. Layout stays the kit's.
   * TR: İçerik yüzeyine binen durum sınıfı · kabuğun bilemeyeceği bir şey için: pencere genelinde
   * bir bırakma hedefinin kenarını işaretlemesi gibi. Düzen kitte kalıyor.
   */
  mainClassName?: string;
  linkComponent?: LinkComponent;
  /**
   * Section headers fold. On, each header in the wide rail is a button that hides its entries; the
   * open page's section never folds, and a route landing inside a folded section finds it open.
   * Off, headers are plain labels, the pre-0.6 rail. TR: Bölüm başlıkları katlanır. Açıkken geniş
   * raydaki her başlık girişlerini gizleyen bir düğme; açık sayfanın bölümü hiç katlanmaz, kapalı
   * bir bölüme düşen rota onu açık bulur. Kapalıyken başlıklar düz etiket, 0.6 öncesi ray.
   */
  collapsibleSections?: boolean;
  /**
   * The folded sections, by name. Given, the shell is controlled: a click only reports through
   * `onSectionToggle`, and the product decides. Absent, the shell keeps the state itself and forgets
   * it on reload · where a preference lives (browser, account, device) is the product's call.
   * TR: Kapalı bölümler, adıyla. Verilirse kabuk kontrollü: tık yalnız `onSectionToggle` ile haber
   * verir, kararı ürün verir. Verilmezse kabuk durumu kendi tutar ve yenilemede unutur · tercihin
   * nerede yaşadığı (tarayıcı, hesap, cihaz) ürünün kararı.
   */
  collapsedSections?: readonly string[];
  /** Fires with the section name and whether it is now open. TR: Bölüm adı ve artık açık olup olmadığıyla ateşlenir. */
  onSectionToggle?: (section: string, open: boolean) => void;
  /**
   * Back and forward bring the content back where it was left. The content scrolls inside the
   * shell, not the window, so the browser's own restoration never reaches it: a long list sent the
   * reader back to its top. The place is kept per address for the session; a new link still opens
   * at the top. Off for a product that restores the place itself.
   * TR: Geri ve ileri içeriği bırakıldığı yere getirir. İçerik pencerede değil kabukta kayıyor,
   * tarayıcının kendi geri getirmesi ona hiç ulaşmıyor: uzun bir liste okuru başına atıyordu. Yer
   * oturum boyunca adres başına tutulur; yeni bir bağlantı yine baştan açar. Yeri kendisi geri
   * getiren bir ürün için kapatılır.
   */
  restoreScroll?: boolean;
  /**
   * `openMenu` and `closeMenu` name the phone menu's button and its close control. Below 768px the
   * rail leaves the screen and the menu opens in a sheet from the start edge. Absent, both fall back
   * to `primaryNav`. TR: `openMenu` ve `closeMenu` telefon menüsünün düğmesini ve kapatma
   * kontrolünü adlandırır. 768px'in altında ray ekrandan çıkar, menü baş kenardan bir çekmecede
   * açılır. Verilmezse ikisi de `primaryNav`a düşer.
   */
  labels: { home: string; primaryNav: string; openMenu?: string; closeMenu?: string };
  children: ReactNode;
};

export function AppShell({
  brand,
  nav,
  activePath,
  rail = "narrow",
  topbar,
  banner,
  railFooter,
  mainClassName,
  linkComponent: Link = PlainLink,
  collapsibleSections = true,
  collapsedSections,
  onSectionToggle,
  restoreScroll = true,
  labels,
  children,
}: AppShellProps) {
  const mainRef = useRef<HTMLElement>(null);
  useScrollMemory(mainRef, restoreScroll);
  /* Bir giriş kendi alt ağacına sahip, ve EN UZUN EŞLEŞEN KAZANIR: kökün `/`
     olmadığı bir panelde kök giriş altındaki her rotayı yutuyordu.
     Gerekçe: docs/gerekce/08-blok-ve-sablon.md */
  const kapsiyor = (href: string) => activePath === href || activePath.startsWith(`${href}/`);
  const enOzel = nav.reduce<string | null>(
    (kazanan, entry) =>
      entry.href && kapsiyor(entry.href) && (kazanan === null || entry.href.length > kazanan.length)
        ? entry.href
        : kazanan,
    null,
  );
  /* ADRESİ OLMAYAN GİRİŞ ANAHTARIYLA EŞLEŞİYOR: masaüstü kabuğunda ekran bir durum, yol değil. */
  const isCurrent = (entry: NavEntry) =>
    entry.href ? entry.href === enOzel : entry.key === activePath;

  const wide = rail === "wide";

  /* KATLAMA. Kapalı liste ya üründen gelir (kontrollü) ya da burada tutulur.
     AÇIK SAYFANIN BÖLÜMÜ HEP AÇIK: "neredeyim" raydan okunmalı · kapalı bir
     bölüme yönlendirmeyle düşen kullanıcı da onu açık bulur, listeyi
     değiştirmeden. Dar rayda başlık yok, dolayısıyla katlanacak şey de yok. */
  const [icKapali, setIcKapali] = useState<readonly string[]>([]);
  const kapali = collapsedSections ?? icKapali;
  const aktifBolum = nav.find(isCurrent)?.section;
  const acikMi = (bolum: string, genis = wide) =>
    !genis || !collapsibleSections || bolum === aktifBolum || !kapali.includes(bolum);
  const degistir = (bolum: string) => {
    if (bolum === aktifBolum) return;
    const sonraki = !acikMi(bolum);
    onSectionToggle?.(bolum, sonraki);
    if (collapsedSections === undefined) {
      setIcKapali((k) => (sonraki ? k.filter((x) => x !== bolum) : [...k, bolum]));
    }
  };
  /* Ardışık girişler bölüm adına göre kümeleniyor; adı olmayanlar kendi
     kümesinde, başlıksız. Veri düz kalıyor (bkz. `section`), küme çizim için. */
  const gruplar: { bolum?: string; girisler: NavEntry[] }[] = [];
  for (const entry of nav) {
    const son = gruplar[gruplar.length - 1];
    if (son && son.bolum === entry.section) son.girisler.push(entry);
    else gruplar.push({ bolum: entry.section, girisler: [entry] });
  }
  const kimlik = useId();

  /* TELEFONDA RAY YOK: 80px'lik dar ray bile 390px'lik ekranın beşte birini alıyor, geniş ray
     yarısını; içerik sıkışıp kesiliyordu. Menü üst şeritteki düğmeden, baş kenardan açılan
     çekmecede (`Sheet side="start"`, gezinmenin tarafı). */
  const [menuAcik, setMenuAcik] = useState(false);
  const menuId = useId();
  useEffect(() => {
    setMenuAcik(false);
  }, [activePath]);
  useEffect(() => {
    /* Çekmece açıkken ekran genişlerse ray geri geliyor; çekmece kalırsa menü iki kez görünür. */
    if (!menuAcik || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(min-width: 48rem)");
    const kapat = () => mq.matches && setMenuAcik(false);
    mq.addEventListener("change", kapat);
    return () => mq.removeEventListener("change", kapat);
  }, [menuAcik]);

  /* Menü iki yerde çiziliyor: rayda ve telefonda çekmecede. Çekmece hep geniş: orada yer var,
     ve simgeleri henüz tanımayan biri de telefonda geziniyor. */
  const navCiz = (genis: boolean, onek: string) => (
      <nav
        aria-label={labels.primaryNav}
        className={`tamga-rail-scroll flex w-full flex-1 flex-col gap-2 py-1 ${genis ? "" : "items-center"}`}
      >
        {gruplar.map((grup, gi) => {
          const id = `${onek}-${gi}`;
          const acik = grup.bolum ? acikMi(grup.bolum, genis) : true;
          const kilitli = grup.bolum !== undefined && grup.bolum === aktifBolum;
          return (
            <Fragment key={grup.bolum ?? `_${gi}`}>
              {/* BAŞLIK GRUP DEĞİŞTİĞİNDE. Katlanabilirken bir düğme: satırın tamamı
                  tıklanır, ok sağda döner. Değilken düz etiket · tıklanmaz ve tıklanır
                  GÖRÜNMEZ, çalışmayan bir hedef gösterilmesin diye. */}
              {grup.bolum ? (
                genis ? (
                  collapsibleSections ? (
                    <button
                      type="button"
                      className={cn("tamga-rail-section", gi > 0 && "mt-3")}
                      aria-expanded={acik}
                      aria-controls={id}
                      aria-disabled={kilitli || undefined}
                      data-locked={kilitli || undefined}
                      onClick={() => degistir(grup.bolum!)}
                    >
                      {grup.bolum}
                      <Icon icon={CaretDown} size="xs" weight="bold" className="tamga-rail-section-caret" />
                    </button>
                  ) : (
                    <p className={`px-2.5 text-caption font-bold uppercase tracking-label text-ink-faint ${gi > 0 ? "mt-5 pb-1.5" : "pb-1.5"}`}>
                      {grup.bolum}
                    </p>
                  )
                ) : gi > 0 ? (
                  /* DAR RAYDA GRUP BİR ÇİZGİ, ve bir süre HİÇBİR ŞEYDİ: başlık `genis`
                     koşuluna bağlıydı, dolayısıyla daralan ray altı simgeyi tek bir
                     ayrımsız sütuna çeviriyordu · "başlangıç" ile "araçlar" aynı şey
                     gibi okunuyordu. İlk grubun önüne çizgi girmiyor: marka ayracı
                     orada zaten var, ikisi üst üste biner. */
                  <span className="my-1.5 h-0 w-6 shrink-0 border-t border-line" aria-hidden />
                ) : null
              ) : null}
              {/* Kapalı gövde `inert`: görünmeyen bağlantı sekmeyle de alınmıyor, ama
                  DOM'da kalıyor · ürün `data-nav` ile hâlâ bulabilir. */}
              <div id={id} className="tamga-rail-group-body" data-open={acik} inert={!acik}>
                <div className={genis ? undefined : "items-center"}>
                  {grup.girisler.map((entry) => (
                    /* RAY BAĞLANTISI KİTİN `RailLink`İ, ELLE ÇİZİLMİYOR: elle yazılan kopya
                       geniş rayda `tamga-rail-link-genis`ı atlıyordu ve etiket kırpılıyordu.
                       Gerekçe: docs/gerekce/08-blok-ve-sablon.md */
                    <RailLink
                      key={entry.key}
                      href={entry.href}
                      onClick={entry.onSelect}
                      label={entry.label}
                      active={isCurrent(entry)}
                      showLabel={genis}
                      linkComponent={Link}
                      data-nav={entry.key}
                    >
                      {/* 20px: ikon rayda tek başına da taşınıyor (dar hâlde etiket
                          yok), yani satırı tanıtan şey o · 18px'te bir metin glifi
                          kadar kalıyordu. AĞIRLIK SEÇİLİYKEN DEĞİŞİYOR: seçili glif
                          dolu, ötekiler ince · tasarımın "buradasın" işareti bu. */}
                      {entry.image ? (
                        <span className="flex size-5 shrink-0 items-center justify-center overflow-hidden" data-nav-image>
                          {entry.image}
                        </span>
                      ) : (
                        <Icon icon={entry.icon} size="md" weight={isCurrent(entry) ? "fill" : "regular"} />
                      )}
                    </RailLink>
                  ))}
                </div>
              </div>
            </Fragment>
          );
        })}
      </nav>
  );

  return (
    /* ÇERÇEVE KENDİ ZEMİNİNDE, ve bu 2026-09-24'e kadar öyle DEĞİLDİ.
       Kabuk `bg-shell` ile boyanıyordu, yani kartların yüzey rengiyle. Sonuç:
       `--color-rail` ve `--color-band` token olarak tanımlı, belgelenmiş ve
       HİÇBİR YERDE kullanılmıyordu · rolü olup tüketicisi olmayan iki token.
       Zeminleri değiştiren biri hiçbir şeyin değişmediğini görüyor ve sebebini
       renkte arıyordu. */
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-rail text-ink-soft">
      {/* ŞERİT KABUĞUN ÜSTÜNDE, İÇİNDE DEĞİL: ray ve içerik onun altında kalan yüksekliği paylaşıyor,
          ekran yine tek görüntü boyunda. */}
      {banner ? <div className="tamga-app-banner">{banner}</div> : null}
      <div className="flex min-h-0 w-full flex-1">
        {/* Rayın genişliği yüzeyin sol boşluğunu da içeriyor: aşağıdaki kap
            soldan dolgu vermiyor, yoksa rayın zemini yüzeyin dolgusuyla birleşip
            simgeleri sola yaslı gösteriyor. */}
        <aside
          className={`flex shrink-0 flex-col gap-2 bg-rail py-4 max-md:hidden ${
            wide ? "w-60 px-3" : "w-20 items-center px-1"
          }`}
          data-rail={rail}
        >
          {brand ? (
            <>
              <span
                aria-label={labels.home}
                className={`mb-2 flex h-10 shrink-0 items-center text-ink ${wide ? "px-2" : "w-10 justify-center"}`}
              >
                {brand}
              </span>
              <span className={`h-0 w-6 border-t border-line ${wide ? "ml-2" : ""}`} />
            </>
          ) : null}

          {navCiz(wide, kimlik)}

          {railFooter ? <div className="shrink-0">{railFooter}</div> : null}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Üst şerit rayla aynı zemini paylaşıyor: ikisi içeriğin etrafındaki
              tek çerçeve, ve köşede ton değiştiren bir çerçeve iki ayrı şey gibi
              okunuyor. */}
          <header className="tamga-gutter flex items-center gap-4 bg-band py-4">
            <IconButton
              variant="secondary"
              className="md:hidden"
              aria-label={labels.openMenu ?? labels.primaryNav}
              aria-expanded={menuAcik}
              aria-controls={menuId}
              onClick={() => setMenuAcik(true)}
            >
              <Icon icon={Menu} size="md" />
            </IconButton>
            {topbar}
          </header>

          {/* Sağ ve alt boşluk kartın kendi ofsetine yer bırakıyor: kırpma tuzağı. */}
          <div className="min-h-0 flex-1 overflow-hidden pr-4 pb-4 max-md:pl-4">
            {/* `relative` BİR SÜS DEĞİL, BİR SİGORTA: kaydırılan yüzey konumlu değilse
                içindeki her `position: absolute` eleman (örneğin `sr-only`) kapsayıcı
                bloğunu `html`de bulup belgeyi uzatıyor, ve `h-dvh overflow-hidden` olmasına
                rağmen SAYFANIN KENDİSİ kayıyor.
                Gerekçe: docs/gerekce/08-blok-ve-sablon.md */}
            {/* İÇERİK ÇERÇEVENİN İÇİNDE YÜZEN BİR KUTU. Zemin ve kenar zaten
                `tamga-surface`tan geliyordu; eksik olan köşeydi. Kontrol
                yarıçapıyla (6px) çizilen bir ekran kutusu, içindeki girdilerle
                aynı köşeyi taşıyor ve bir kap gibi okunmuyor. */}
            <main
              ref={mainRef}
              className={cn("tamga-surface tamga-app-main relative h-full min-h-0 overflow-y-auto", mainClassName)}
            >
              {children}
            </main>
          </div>
        </div>
      </div>
      <Sheet
        open={menuAcik}
        onClose={() => setMenuAcik(false)}
        title={labels.primaryNav}
        closeLabel={labels.closeMenu ?? labels.primaryNav}
        side="start"
        id={menuId}
      >
        {/* Bir girişe dokunmak çekmeceyi kapatır; adresi olmayan girişte `activePath` değişmeyebilir.
            Bölüm başlığı (`data-nav` yok) kapatmaz, yalnız katlar. */}
        <div
          className="flex flex-col"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("[data-nav]")) setMenuAcik(false);
          }}
        >
          {navCiz(true, `${kimlik}-m`)}
        </div>
      </Sheet>
    </div>
  );
}
