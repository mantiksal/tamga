"use client";

import { useState, type CSSProperties } from "react";
import { AvatarStack, Button, Card, CardHead, Icon, Kpi, ListRow, Sparkline, StatusChip, type Tone } from "tamga-ui";
import { Headset, Heart, Lightning, ShieldCheck, Users } from "tamga-ui/icons";
import { CountToggle, Highlight, LabelSticker, makeBrandPalette, MarkTabs, Panel, StageMeter, Sticker, Tile } from "tamga-ui/site";
import { MARKALAR } from "@/content/brand-markalar";

/**
 * AÇILIŞIN İKİ SAHNESİ, VE İKİSİ DE GERÇEK. Sahne bir ekran değil bir masa: parçalar yan yana,
 * her biri bütün ve okunur; yalnız çıkartmalar eğik, çünkü eğiklik onların doğası. Ekran görüntüsü
 * ya da çizim yok: bir kit tanıtımının kendi kitini kullanmaması, söylediği şeyi çürütür. Ürün
 * sahnesi sayfanın temasıyla dönüyor; site sahnesi örnek markada (Mor), hep açık temada.
 */
export type UrunSahneMetni = {
  ciro: string;
  ciroDeger: string;
  siparisler: string;
  kaydet: string;
  vazgec: string;
  satirlar: readonly (readonly [string, string, string])[];
  yeniHesap: string;
  yeniHesapDeger: string;
  ekip: readonly string[];
};

export function UrunSahnesi({ t }: { t: UrunSahneMetni }) {
  return (
    <div className="home-sahne-urun" inert>
      <Kpi look="detail" label={t.ciro} value={t.ciroDeger} delta={12} chart={<Sparkline values={[12, 18, 15, 22, 28, 26, 34]} />} />
      <Card className="home-sahne-urun-liste">
        <CardHead
          action={
            <Button size="sm" variant="primary">
              {t.kaydet}
            </Button>
          }
        >
          {t.siparisler}
        </CardHead>
        {/* ÜÇ SATIR, ÜÇ AYRI TON: bir liste ekranının asıl işi "hangisi hangi hâlde" sorusunu tek
            bakışta cevaplamak. */}
        {t.satirlar.map(([no, durum, ton]) => (
          <ListRow key={no} size="sm">
            <span className="flex-1 font-mono text-small font-medium text-ink">{no}</span>
            <StatusChip label={durum} state={ton as Tone} dot />
          </ListRow>
        ))}
      </Card>
      <Kpi label={t.yeniHesap} value={t.yeniHesapDeger} delta={8} icon={Users} iconTone="info" />
      <div className="home-sahne-urun-alt">
        <Button variant="primary">{t.kaydet}</Button>
        <Button>{t.vazgec}</Button>
        <span className="ml-auto">
          <AvatarStack names={t.ekip} extra={3} size={32} />
        </span>
      </div>
    </div>
  );
}

export type SiteSahneMetni = {
  etiket: string;
  baslikOnce: string;
  vurgu: string;
  baslikSonra: string;
  sirala: string;
  secenekler: readonly { value: string; label: string }[];
  soz: string;
  gonder: string;
  asama: string;
  destek: { on: string; off: string; name: string };
};

/* Mor örnek marka: site sahnesi kendi görünümünde. Üç karo markanın kendi pastelleri; değer
   markanın tanımından geliyor, üreticinin `--color-swatch-*` adı statik denetimde görünmüyor. */
const MOR = makeBrandPalette(MARKALAR.mor).light as CSSProperties;
const PASTEL = MARKALAR.mor.swatches;
const KARO = [
  [PASTEL.mint, Lightning, -4],
  [PASTEL.lila, ShieldCheck, 3],
  [PASTEL.sari, Headset, -2],
] as const;

export function SiteSahnesi({ t }: { t: SiteSahneMetni }) {
  const [sira, setSira] = useState(t.secenekler[1]?.value ?? "");
  const [destek, setDestek] = useState(true);
  return (
    <div className="brand-sahne home-sahne-site" style={MOR} inert>
      <div className="home-sahne-site-sol">
        <LabelSticker tone="warn" tilt={-3}>
          {t.etiket}
        </LabelSticker>
        <strong className="home-sahne-site-baslik">
          {t.baslikOnce}
          <Highlight>{t.vurgu}</Highlight>
          {t.baslikSonra}
        </strong>
        <MarkTabs label={t.sirala} options={t.secenekler} value={sira} onChange={setSira} size="sm" />
        <Panel tail="left" className="p-4 text-small text-ink">
          {t.soz}
        </Panel>
        <StageMeter steps={4} reached={2} label={t.asama} fill="var(--color-mark)" ink="var(--color-ink)" />
        <span className="home-sahne-site-eylem">
          <span className="tamga-btn tamga-btn-primary">{t.gonder}</span>
          <CountToggle
            size="sm"
            pressed={destek}
            count={destek ? 212 : 211}
            onToggle={() => setDestek((d) => !d)}
            icon={(basili) => <Icon icon={Heart} size="xs" weight={basili ? "fill" : "bold"} />}
            labels={t.destek}
          />
        </span>
      </div>
      <div className="home-sahne-site-sag">
        <Sticker tilt={3}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/maskot/kalp.png" alt="" />
        </Sticker>
        <span className="home-sahne-site-karolar">
          {KARO.map(([renk, glif, egim]) => (
            <Tile key={renk} color={renk} size={44} tilt={egim}>
              <Icon icon={glif} size="sm" weight="bold" />
            </Tile>
          ))}
        </span>
      </div>
    </div>
  );
}
