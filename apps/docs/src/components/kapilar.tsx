"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "tamga-ui";
import { ArrowRight, Check, Close, RunNow } from "tamga-ui/icons";

/**
 * Sürüm öncesi kontroller · canlandırma, gerçek çıktıyla.
 *
 * NEDEN BU BİLEŞEN VAR. Ana sayfa kontrolleri bir sayı ve bir şeritle anlatıyordu; ziyaretçi için
 * bu bir liste, bir kanıt değil. Anlatılacak şey kuralların kendisi de değil: ZİNCİRİN TAKILDIĞI.
 * Hatayı ziyaretçi seçiyor, adımlar sırayla koşuyor, o karede duruyor, arkadakiler hiç koşmuyor.
 *
 * SAYILAR UYDURULMUYOR. Sıra ve adlar `counts.zincir`den (yani `verify` betiğinin kendisinden),
 * her adımın ailesi `kapi-demo.json`dan ve kapı ikisini de denetliyor; hata satırları dört
 * ihlalin gerçekten koşturulmuş çıktısı. Yakalama yöntemi: docs/07-dokuman-sitesi.md.
 */

export type KapiSenaryo = { id: string; kapi: string | null; olcum: string | null };

export type KapiMetin = {
  baslik: string;
  canlandirma: string;
  komut: string;
  soru: string;
  oynat: string;
  /** `{n}` toplam adım. */
  seritAdi: string;
  /** `{n}` sıra, `{ad}` adımın adı · koşarken okunan satır. */
  kosuyor: string;
  /** `{n}` takıldığı sıra. */
  durdu: string;
  /** `{n}` hiç çalışmayan adım sayısı. */
  kalan: string;
  gecti: string;
  basarisiz: string;
  nedenOnemli: string;
  varsayim: string;
  /** `{n}` adım, `{k}` kural kontrolü, `{d}` derleme ve test adımı. */
  ozet: string;
  incele: string;
  inceleHref: string;
  /** Ailenin anahtarından okunur adına: `urun` → "Ürün Arayüzleri". */
  kategoriler: Record<string, string>;
  senaryolar: Record<string, { ad: string; baslik: string; sonuc: string }>;
  /** Adımın teknik adından okunur adına. */
  adlar: Record<string, string>;
};

/* Kare başına 70 ms: yirmi dört adım 1.7 saniyede akıyor. Daha yavaşı beklemeye, daha hızlısı
   hiç akmamışa dönüyor. */
const KARE_MS = 70;
const AILE_SIRASI = ["urun", "site", "ortak", "dokuman", "derleme"] as const;

export function KapiZinciri({
  zincir,
  kategori,
  senaryolar,
  labels: t,
}: {
  zincir: readonly string[];
  /** Adım → aile anahtarı. */
  kategori: Readonly<Record<string, string>>;
  senaryolar: readonly KapiSenaryo[];
  labels: KapiMetin;
}) {
  const [secili, setSecili] = useState(senaryolar[0]?.id ?? "yok");
  /* AÇILIŞTA BİTMİŞ: ziyaretçi önce bütün adımların geçtiğini görüyor, durmayı sonra. Ters sırada
     sistem "sürekli kırılan bir şey" okunuyor. */
  const [ilerleme, setIlerleme] = useState(zincir.length);
  const zamanlayici = useRef<ReturnType<typeof setInterval> | null>(null);
  const oncekiSecili = useRef(secili);

  const senaryo = senaryolar.find((s) => s.id === secili) ?? senaryolar[0]!;
  /* TAKILDIĞI SIRA DEMODA DEĞİL ZİNCİRDE: adımın adı sabit, sırası değil. Zincire bir adım
     eklenince bu sayı kendiliğinden kayıyor. */
  const durakIndeks = senaryo.kapi ? zincir.indexOf(senaryo.kapi) : -1;
  const hedef = durakIndeks === -1 ? zincir.length : durakIndeks + 1;
  const bitti = ilerleme >= hedef;
  const dustu = bitti && durakIndeks !== -1;
  const kalan = zincir.length - hedef;
  const kuralSayisi = zincir.filter((a) => a.startsWith("check:")).length;

  const koy = (kaynak: string, degerler: Record<string, string | number>) =>
    kaynak.replace(/\{(\w+)\}/g, (_, k) => String(degerler[k] ?? ""));
  const adi = (adim: string) => t.adlar[adim] ?? adim;
  const aile = (adim: string) => kategori[adim] ?? "ortak";
  const durum = (i: number): "takildi" | "kosuyor" | "gecti" | "kosmadi" =>
    i + 1 === hedef && dustu ? "takildi" : i === ilerleme && !bitti ? "kosuyor" : i < ilerleme ? "gecti" : "kosmadi";

  function calistir(hedefSira: number) {
    if (zamanlayici.current) clearInterval(zamanlayici.current);
    /* HAREKETİ AZALTANDA HİÇ AKMIYOR, son kareye gidiyor: akış bir süs değil bir bilgi, ve bilgi
       hareketin içinde saklı kalmamalı. */
    const azalt = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (azalt) {
      setIlerleme(hedefSira);
      return;
    }
    setIlerleme(0);
    zamanlayici.current = setInterval(() => {
      setIlerleme((n) => {
        if (n + 1 >= hedefSira) {
          if (zamanlayici.current) clearInterval(zamanlayici.current);
          return hedefSira;
        }
        return n + 1;
      });
    }, KARE_MS);
  }

  /* Senaryo seçmek = seçip HEMEN çalıştırmak. Karşılaştırma önceki seçimle, "ilk koşu mu"
     bayrağıyla DEĞİL: geliştirme kipinde React etkileri iki kez çağırıyor ve bayrak ikinci
     çağrıda düşüp açılışta canlandırmayı başlatıyordu. */
  useEffect(() => {
    if (oncekiSecili.current === secili) return;
    oncekiSecili.current = secili;
    calistir(hedef);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secili]);

  useEffect(
    () => () => {
      if (zamanlayici.current) clearInterval(zamanlayici.current);
    },
    [],
  );

  const aileSayilari = AILE_SIRASI.map((a) => [a, zincir.filter((adim) => aile(adim) === a).length] as const).filter(([, n]) => n > 0);

  return (
    <div className="home-zincir">
      <div className="home-zincir-bas">
        <div className="home-zincir-ad">
          <span>
            <strong>{t.baslik}</strong>
            <span className="home-zincir-rozet">{t.canlandirma}</span>
          </span>
          <span className="home-zincir-soru">{t.soru}</span>
        </div>
        <span className="home-zincir-bas-sag">
          <code className="home-zincir-komut">{t.komut}</code>
          {/* Düğme yeniden KOŞTURMUYOR, yeniden OYNATIYOR · adı da onu söylüyor. */}
          <button type="button" className="home-zincir-oynat" onClick={() => calistir(hedef)}>
            <Icon icon={RunNow} size="xs" weight="bold" />
            {t.oynat}
          </button>
        </span>
      </div>

      <div className="home-zincir-govde">
        {/* RADYO GRUBU GERÇEKTEN RADYO GRUBU: tek sekme durağı, seçimi oklar taşıyor. */}
        <div
          className="home-zincir-secim"
          role="radiogroup"
          aria-label={t.soru}
          onKeyDown={(e) => {
            const yon = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
            if (!yon) return;
            e.preventDefault();
            const i = senaryolar.findIndex((s) => s.id === secili);
            const sonraki = senaryolar[(i + yon + senaryolar.length) % senaryolar.length]!;
            setSecili(sonraki.id);
            e.currentTarget.querySelector<HTMLButtonElement>(`[data-id="${sonraki.id}"]`)?.focus();
          }}
        >
          {senaryolar.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              data-id={s.id}
              aria-checked={s.id === secili}
              tabIndex={s.id === secili ? 0 : -1}
              className="home-zincir-sec"
              onClick={() => (s.id === secili ? calistir(hedef) : setSecili(s.id))}
            >
              <strong>{t.senaryolar[s.id]?.ad ?? s.id}</strong>
              {s.kapi ? <code>{s.kapi}</code> : null}
            </button>
          ))}
        </div>

        <div className="home-zincir-akis">
          {/* YİRMİ DÖRT SATIR, ÜÇ SÜTUN: sıra numarası, adımın adı, ailesi, durumu. Sütun sayısı
              genişlikten, satır sayısı zincirden; kutu 13 inçlik bir ekrana sığsın diye üçe bölünüyor.
              Geçen satır sessiz, koşan mavi, takılan kırmızı; şerit ancak hepsi geçince yeşil. */}
          <ol
            className="home-zincir-liste"
            aria-label={koy(t.seritAdi, { n: zincir.length })}
            data-tamam={bitti && !dustu ? "" : undefined}
            style={{ "--satir-2": Math.ceil(zincir.length / 2), "--satir-3": Math.ceil(zincir.length / 3) } as CSSProperties}
          >
            {zincir.map((adim, i) => {
              const d = durum(i);
              return (
                <li key={adim} data-durum={d} title={adim}>
                  <span className="home-zincir-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="home-zincir-adim">{adi(adim)}</span>
                  <span className="home-zincir-aile">{t.kategoriler[aile(adim)] ?? aile(adim)}</span>
                  <span className="home-zincir-isaret" aria-hidden>
                    {d === "takildi" ? <Icon icon={Close} size="xs" weight="bold" /> : d === "gecti" ? <Icon icon={Check} size="xs" weight="bold" /> : null}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* SONUÇ BİR CANLI BÖLGE: liste ekran okuyucuya bir şey söylemiyor, cümle söylüyor. */}
          <div className="home-zincir-sonuc" data-dustu={dustu || undefined} aria-live="polite">
            {!bitti ? (
              <strong className="home-zincir-kosuyor">{koy(t.kosuyor, { n: ilerleme + 1, ad: adi(zincir[ilerleme] ?? "") })}</strong>
            ) : dustu ? (
              <>
                <strong>
                  <Icon icon={Close} size="sm" weight="bold" />
                  {t.basarisiz}
                </strong>
                <div className="home-zincir-sonuc-ikili">
                  <div>
                    <span className="home-zincir-etiket">{koy(t.durdu, { n: hedef })}</span>
                    <code className="home-zincir-cikti">
                      <span>
                        ✗ {senaryo.kapi} · {adi(senaryo.kapi ?? "")}
                      </span>
                      {senaryo.olcum ? <span>{senaryo.olcum}</span> : null}
                    </code>
                    <span className="home-zincir-kalan">{koy(t.kalan, { n: kalan })}</span>
                  </div>
                  <div>
                    <span className="home-zincir-etiket">{t.nedenOnemli}</span>
                    <p>{t.senaryolar[senaryo.id]?.baslik}</p>
                  </div>
                </div>
              </>
            ) : (
              <strong>
                <Icon icon={Check} size="sm" weight="bold" />
                {t.gecti}
              </strong>
            )}
          </div>
        </div>
      </div>

      <div className="home-zincir-alt">
        <div className="home-zincir-alt-satir">
          <ul className="home-zincir-lejant" aria-label={t.ozet}>
            {aileSayilari.map(([a, n]) => (
              <li key={a} data-aile={a}>
                <i aria-hidden />
                {t.kategoriler[a] ?? a}
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <a href={t.inceleHref} className="home-zincir-incele" target="_blank" rel="noopener noreferrer">
            {t.incele}
            <Icon icon={ArrowRight} size="xs" weight="bold" />
          </a>
        </div>
        {/* "BU HATA KODDA YOK": rozet kutunun canlı koşmadığını söylüyor ama hatanın kurgu olduğunu
            söylemiyordu; iki cümle arasındaki fark büyük. */}
        <p className="home-zincir-varsayim">
          {t.varsayim} <code className="home-zincir-ozet">{koy(t.ozet, { n: zincir.length, k: kuralSayisi, d: zincir.length - kuralSayisi })}</code>
        </p>
      </div>
    </div>
  );
}
