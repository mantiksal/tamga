"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";
import { Combobox } from "./combobox.js";
import { FieldNote } from "./field-note.js";
import { Input } from "./input.js";
import { DILIMLER, KODLAR, UZUNLUKLAR } from "./phone-data.js";

type Ulke = { iso: string; kod: string; sira: number };
/** What the number box holds against the chosen country. TR: Kutudaki numaranın seçili ülkeye göre hâli. */
export type PhoneCheck = "ok" | "short" | "long";

const ULKELER: Ulke[] = KODLAR.split(" ").map((parca) => {
  const [, iso = "", kod = "", sira = "0"] = /^([A-Z]{2})(\d+)(?:\/(\d+))?$/.exec(parca) ?? [];
  return { iso, kod, sira: Number(sira) };
});
const ISO = new Map(ULKELER.map((u) => [u.iso, u]));

/* "TR7,10,12-13" → ülke başına olası ulusal uzunluklar (phone-data.ts'teki üretilmiş veri). */
export const UZUNLUK = new Map<string, number[]>(
  UZUNLUKLAR.split(" ").map((parca) => {
    const [, iso = "", liste = ""] = /^([A-Z]{2})(.*)$/.exec(parca) ?? [];
    const sayilar = liste.split(",").flatMap((p) => {
      const [bas, son] = p.split("-").map(Number);
      return son === undefined ? [bas!] : Array.from({ length: son - bas! + 1 }, (_, i) => bas! + i);
    });
    return [iso, sayilar];
  }),
);

/**
 * The country a time zone sits in ("Europe/Istanbul" → "TR"), for a phone field's first guess.
 * `undefined` for a zone that is not a country's (UTC, Antarctica). TR: Bir saat diliminin ülkesi;
 * telefon alanının ilk tahmini için. Bir ülkenin olmayan dilimde (UTC, Antarktika) `undefined`.
 */
export function countryForTimeZone(timeZone: string | null | undefined): string | undefined {
  return timeZone ? DILIMLER[timeZone] : undefined;
}

/*
 * NUMARAYI ÜLKEYE AYIRMAK. En uzun ülke kodu kazanıyor (+1268 Antigua, +1 değil); bir kod birden çok
 * ülkenin ise (+1, +7) `oncelik` sırası (o an seçili ülke, sonra alanın varsayılanı), sonra kodun
 * sahibi. Başında "+" olmayan bir değer de uluslararası okunuyor: eski kayıtlar numarayı yalnız
 * rakamla tutuyordu ("905550000000").
 */
function coz(deger: string, oncelik: string[]): { iso: string; ulusal: string } {
  const varsayilan = oncelik[0] ?? "TR";
  const rakam = deger.replace(/\D/g, "");
  if (!rakam) return { iso: varsayilan, ulusal: "" };
  const adaylar = ULKELER.filter((u) => rakam.startsWith(u.kod));
  const uzun = Math.max(0, ...adaylar.map((u) => u.kod.length));
  const enUzun = adaylar.filter((u) => u.kod.length === uzun);
  const secilen =
    oncelik.map((iso) => enUzun.find((u) => u.iso === iso)).find(Boolean) ??
    [...enUzun].sort((a, b) => a.sira - b.sira)[0];
  return secilen
    ? { iso: secilen.iso, ulusal: rakam.slice(secilen.kod.length) }
    : { iso: varsayilan, ulusal: rakam };
}

/* Yazılan ulusal numaradan saklanacak değer: baştaki 0 düşüyor (0555 → +90555), boş numara boş. */
function birlestir(iso: string, ulusal: string): string {
  const rakam = ulusal.replace(/\D/g, "").replace(/^0+/, "");
  const ulke = ISO.get(iso);
  return rakam && ulke ? `+${ulke.kod}${rakam}` : "";
}

/* Numara seçili ülkenin uzunluklarına uyuyor mu: boş ya da bilinmeyen ülke "ok", yarım "+49" da. */
function denetle(iso: string, ulusal: string): PhoneCheck {
  if (uluslararasi(ulusal)) return "ok";
  const uzunluk = ulusal.replace(/\D/g, "").replace(/^0+/, "").length;
  const olasi = UZUNLUK.get(iso);
  if (!uzunluk || !olasi?.length) return "ok";
  if (olasi.includes(uzunluk)) return "ok";
  return uzunluk > Math.max(...olasi) ? "long" : "short";
}

/*
 * ÖNERİ, TAHMİN DEĞİL: "+" olmadan yazılmış numara seçili ülkeye uymuyor ama başı başka bir
 * ülkenin koduyla başlıyor ve kalanı o ülkenin uzunluğuna uyuyorsa (90 + 10 hane = Türkiye) o
 * ülke öneriliyor; kişi düğmeyle seçiyor, alan kendiliğinden değiştirmiyor. Birden çok ülke
 * uyuyorsa en uzun kod, sonra alanın varsayılanı, sonra kodun sahibi.
 */
function oner(iso: string, ulusal: string, ilk: string): { iso: string; ulusal: string } | null {
  const rakam = ulusal.replace(/\D/g, "");
  const uyan = ULKELER.filter(
    (u) => u.iso !== iso && rakam.startsWith(u.kod) && UZUNLUK.get(u.iso)?.includes(rakam.length - u.kod.length),
  );
  const uzun = Math.max(0, ...uyan.map((u) => u.kod.length));
  const enUzun = uyan.filter((u) => u.kod.length === uzun);
  const secilen = enUzun.find((u) => u.iso === ilk) ?? [...enUzun].sort((a, b) => a.sira - b.sira)[0];
  return secilen ? { iso: secilen.iso, ulusal: rakam.slice(secilen.kod.length) } : null;
}

/*
 * KUTUYA "+" YA DA "00" İLE BAŞLAYAN YAZI ULUSLARARASI: insanlar numarayı çoğu zaman bir yerden
 * "+90 555 123 45 67" diye yapıştırıyor; ülke kodunu ulusal numara sayıp önüne bir daha kod koymak
 * (+90905…) sessiz bir yanlış kayıttı. Yazı, koddan sonraki ilk ulusal rakama kadar olduğu gibi
 * bekliyor ("+49" kutuda duruyor, "+1" henüz +1268 de olabilir); o rakam gelince ülke listeye
 * geçiyor, kutuda ulusal kısım kalıyor: kod silinmiş değil taşınmış okunuyor. "+" ya da "00" yoksa
 * tahmin yok: "905…" yazan gerçekten öyle bir ulusal numara yazıyor olabilir.
 */
function uluslararasi(ham: string): { kesin: boolean; rakam: string } | null {
  const es = /^\s*(?:\+|00)(.*)$/s.exec(ham);
  if (!es) return null;
  const rakam = (es[1] ?? "").replace(/\D/g, "");
  const kodlar = ULKELER.filter((u) => rakam.startsWith(u.kod)).map((u) => u.kod.length);
  const uzayabilir = ULKELER.some((u) => u.kod.length > rakam.length && u.kod.startsWith(rakam));
  const ulusalVar = kodlar.length > 0 && rakam.length > Math.max(...kodlar);
  return { kesin: ulusalVar && !uzayabilir, rakam };
}

/**
 * A phone number as a country and the number within it. The value is E.164 ("+905551234567") or
 * empty. The person picks the country and types the national number; a number typed or pasted
 * with a "+" or "00" is read as international and sets the country itself. TR: Bir telefon
 * numarası, ülke ve o ülkedeki numara olarak. Değer E.164 ya da boş. Kişi ülkeyi seçip ulusal
 * numarayı yazar; "+" ya da "00" ile yazılan ya da yapıştırılan numara uluslararası okunur, ülkeyi
 * kendisi seçer.
 *
 * WHY A COUNTRY LIST, NOT ONE BOX WITH A HINT: a hint can only show one country's example, and a
 * reader from elsewhere is left to know their own code and the "+". The list names the country in
 * the page's language (`Intl.DisplayNames`) and is searchable by name or by code. TR: NEDEN TEK
 * KUTU VE BİR ÖRNEK DEĞİL: örnek tek bir ülkeninkini gösterebiliyor, başka ülkeden okuyan kendi
 * kodunu ve "+"yı bilmek zorunda kalıyordu.
 *
 * THE FIRST GUESS IS THE CALLER'S (`defaultCountry`), usually from the person's time zone through
 * `countryForTimeZone`. A stored number decides its own country. TR: İLK TAHMİN ÇAĞIRANIN; çoğu
 * zaman kişinin saat diliminden. Kayıtlı bir numara kendi ülkesini kendisi söylüyor.
 *
 * THE FIELD SAYS WHEN THE NUMBER DOES NOT FIT THE COUNTRY: too short or too long for it, checked
 * on leaving the box or on paste, never while typing. The words come through `labels`; `onCheck`
 * tells the form so it can hold the save. TR: NUMARA ÜLKEYE UYMUYORSA ALAN SÖYLER: kutudan çıkınca
 * ya da yapıştırınca, yazarken değil. Sözcükler `labels`tan; `onCheck` forma haber verir.
 */
export function PhoneField({
  value,
  onChange,
  onCheck,
  defaultCountry = "TR",
  locale,
  labels,
  disabled = false,
  invalid = false,
  id,
  "aria-describedby": tarif,
  className,
  ...rest
}: {
  /** E.164 ("+905551234567") or "". TR: E.164 ya da boş. */
  value: string;
  onChange: (value: string) => void;
  /** Called when the number's fit changes: `ok` fits or empty · `short` fewer digits than the country allows · `long` more. A form holds the save on `short` or `long`. TR: Numaranın uyumu değişince: `ok` uyuyor ya da boş · `short` ülkenin izin verdiğinden az hane · `long` fazla. Form `short` ve `long`da kaydetmeyi durdurur. */
  onCheck?: (state: PhoneCheck) => void;
  /** ISO 3166 code of the first guess. TR: İlk tahminin ISO 3166 kodu. */
  defaultCountry?: string;
  /** Language the country names are written in; the browser's when omitted. TR: Ülke adlarının dili. */
  locale?: string;
  labels: {
    /** Accessible name of the country list. TR: Ülke listesinin erişilebilir adı. */
    country: string;
    /** Accessible name of the number box. TR: Numara kutusunun erişilebilir adı. */
    number: string;
    empty: string;
    clear: string;
    open: string;
    /** The error under the box when the number is too short for the country; the country's name comes in. Without it the field stays quiet. TR: Numara ülke için kısaysa kutunun altındaki hata; ülkenin adı gelir. Verilmezse alan susar. */
    tooShort?: (country: string) => string;
    /** The error when the number is too long for the country. TR: Numara ülke için uzunsa hata. */
    tooLong?: (country: string) => string;
    /** The invisible word a screen reader says before the error: "Error:". TR: Ekran okuyucunun hatadan önce dediği görünmez sözcük: "Hata:". */
    errorPrefix?: string;
    /** The question under the error when the digits read as another country's number: "A Türkiye number?". TR: Rakamlar başka ülkenin numarası gibi okunuyorsa hatanın altındaki soru: "Türkiye numarası mı?". */
    suggest?: (country: string) => string;
    /** The button that switches to that country: "Switch to Türkiye". Shown with `suggest`. TR: O ülkeye geçiren düğme: "Türkiye'yi seç". `suggest` ile birlikte görünür. */
    switchTo?: (country: string) => string;
  };
  disabled?: boolean;
  invalid?: boolean;
  /** Goes to the number box, so a `Field` label points at what is typed. TR: Numara kutusuna gidiyor. */
  id?: string;
  "aria-describedby"?: string;
  className?: string;
  [k: `data-${string}`]: unknown;
}) {
  const ilk = ISO.has(defaultCountry) ? defaultCountry : "TR";
  const [hal, setHal] = useState(() => coz(value, [ilk]));
  /* DIŞARIDAN GELEN DEĞER: kendi yazdığımızın aynısı değilse (kayıt yüklendi, form sıfırlandı)
     yeniden çözülüyor. Aynısıysa dokunulmuyor, yoksa yazılan boşluklar her tuşta siliniyordu. */
  const son = useRef(value);
  if (value !== son.current) {
    son.current = value;
    if (value !== birlestir(hal.iso, hal.ulusal)) setHal(coz(value, [ilk]));
  }

  const { secenekler, adi } = useMemo(() => {
    let adlar: Intl.DisplayNames | null = null;
    try {
      adlar = new Intl.DisplayNames(locale ? [locale] : undefined, { type: "region" });
    } catch {
      adlar = null;
    }
    const adi = (iso: string) => adlar?.of(iso) ?? iso;
    const secenekler = ULKELER.map((u) => ({ value: u.iso, label: `${adi(u.iso)} +${u.kod}` })).sort((a, b) =>
      a.label.localeCompare(b.label, locale),
    );
    return { secenekler, adi };
  }, [locale]);

  /* Uyum her an hesaplanıyor ve forma söyleniyor; ekranda ise yalnız kutudan çıkınca ya da
     yapıştırınca gösteriliyor, yazarken yarım numara "kısa" diye kızarmasın. */
  const durum = denetle(hal.iso, hal.ulusal);
  const [goster, setGoster] = useState(false);
  const yapistirildi = useRef(false);
  const sonDurum = useRef<PhoneCheck | null>(null);
  useEffect(() => {
    if (sonDurum.current !== durum) {
      sonDurum.current = durum;
      onCheck?.(durum);
    }
  });
  const hataMetni = goster && durum === "short" ? labels.tooShort?.(adi(hal.iso)) : goster && durum === "long" ? labels.tooLong?.(adi(hal.iso)) : undefined;
  const oneri = hataMetni && labels.suggest && labels.switchTo && !uluslararasi(hal.ulusal) ? oner(hal.iso, hal.ulusal, ilk) : null;
  const kimlik = useId();
  const hataId = hataMetni ? `${kimlik}-error` : undefined;

  function yaz(iso: string, ulusal: string) {
    setHal({ iso, ulusal });
    const yeni = birlestir(iso, ulusal);
    son.current = yeni;
    onChange(yeni);
  }

  function numaraYaz(ham: string) {
    setGoster(yapistirildi.current);
    yapistirildi.current = false;
    const ulus = uluslararasi(ham);
    if (!ulus) return yaz(hal.iso, ham);
    if (!ulus.kesin) {
      /* Yarım kalmış "+49": yazı kutuda duruyor, değer henüz yok. */
      setHal({ iso: hal.iso, ulusal: ham });
      son.current = "";
      onChange("");
      return;
    }
    const cozum = coz(ulus.rakam, [hal.iso, ilk]);
    yaz(cozum.iso, cozum.ulusal);
  }

  return (
    <span
      {...dataProps(rest)}
      className={cn("flex flex-col gap-2 sm:flex-row", className)}
    >
      <Combobox
        options={secenekler}
        value={hal.iso}
        /* Temizlemek bir ülke değil: liste boşalınca son seçim kalıyor. */
        onChange={(iso) => (iso ? yaz(iso, hal.ulusal) : undefined)}
        placeholder={labels.country}
        aria-label={labels.country}
        labels={{ empty: labels.empty, clear: labels.clear, open: labels.open }}
        disabled={disabled}
        invalid={invalid}
        clearable={false}
        className="shrink-0 sm:w-56"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <Input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          aria-label={labels.number}
          aria-describedby={[tarif, hataId].filter(Boolean).join(" ") || undefined}
          aria-invalid={invalid || !!hataMetni || undefined}
          invalid={invalid || !!hataMetni}
          disabled={disabled}
          value={hal.ulusal}
          onChange={(e) => numaraYaz(e.target.value)}
          onPaste={() => (yapistirildi.current = true)}
          onBlur={() => setGoster(true)}
          className="min-w-0"
        />
        <FieldNote id={hataId} error={hataMetni} errorPrefix={labels.errorPrefix} />
        {oneri ? (
          <span className="flex flex-wrap items-center gap-2 text-small text-ink-soft" data-suggest={oneri.iso}>
            {labels.suggest!(adi(oneri.iso))}
            <button type="button" className="tamga-btn tamga-btn-sm" onClick={() => yaz(oneri.iso, oneri.ulusal)}>
              {labels.switchTo!(adi(oneri.iso))}
            </button>
          </span>
        ) : null}
      </span>
    </span>
  );
}
