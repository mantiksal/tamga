"use client";

import { useState } from "react";
import { Globe, Layout } from "tamga-ui/icons";
import { Masa, type MasaMetin } from "@/components/masa";
import { SiteMasasi, type SiteMasaMetin } from "@/components/site-masasi";
import { YuzSekmeleri, type Yuz } from "@/components/yuz-sekmeleri";

/**
 * İki masa, tek anahtar: ürün katmanının masası ve site katmanının masası, canlı önizlemedeki
 * klasör sekmeleriyle. Sayfa aynı hareketi iki kez öğretiyor; ziyaretçi ikinci sekmeyi görünce ne
 * yapacağını biliyor.
 */
export function Masalar({
  labels,
  urun,
  site,
}: {
  labels: { sekme: string; urun: string; site: string };
  urun: { labels: MasaMetin; bilesen: number; docsHref: string };
  site: { labels: SiteMasaMetin; aciklamalar: Readonly<Record<string, string>>; bilesen: number; docsHref: string };
}) {
  const [yuz, setYuz] = useState<Yuz>("urun");
  return (
    <>
      <YuzSekmeleri
        label={labels.sekme}
        value={yuz}
        onChange={setYuz}
        items={[
          { value: "urun", icon: Layout, label: labels.urun, count: urun.bilesen },
          { value: "site", icon: Globe, label: labels.site, count: site.bilesen },
        ]}
      />
      {yuz === "urun" ? <Masa labels={urun.labels} bilesen={urun.bilesen} docsHref={urun.docsHref} /> : <SiteMasasi labels={site.labels} aciklamalar={site.aciklamalar} bilesen={site.bilesen} docsHref={site.docsHref} />}
    </>
  );
}
