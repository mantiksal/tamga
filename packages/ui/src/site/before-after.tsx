"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * BeforeAfter · önce ve sonra, bir kaydırıcıyla: sonuç altta, önce üstte ve tutamağın sağından
 * kırpılmış. Görünmez bir `range` girdisi sürüklemeyi ve klavyeyi taşır. Görselleri çağıran verir.
 */
export function BeforeAfter({
  before,
  after,
  label,
  beforeTag,
  afterTag,
  split: verilen,
  onSplit,
  defaultSplit = 50,
  fit = "cover",
  className,
  style,
  ...rest
}: {
  /** The image before (decorative: `alt=""`). TR: Önceki görsel (süs: `alt=""`). */
  before: ReactNode;
  /** The result; its `alt` describes the pair. TR: Sonuç; `alt`ı ikisini birlikte anlatır. */
  after: ReactNode;
  /** The slider's accessible name. TR: Kaydırıcının erişilebilir adı. */
  label: string;
  /** A short tag on each side; it hides when its side is pushed off. TR: Her taraftaki kısa etiket; tarafı kenara itilince gizlenir. */
  beforeTag?: ReactNode;
  afterTag?: ReactNode;
  /** Controlled position (0 to 100). TR: Denetimli konum (0 ile 100 arası). */
  split?: number;
  onSplit?: (next: number) => void;
  /** Uncontrolled starting position. TR: Denetimsiz başlangıç konumu. */
  defaultSplit?: number;
  /** `cover` fills the frame and crops · `contain` fits both images whole, when their shapes differ. TR: `cover` çerçeveyi doldurur ve kırpar · `contain` iki görseli de bütün sığdırır, oranları farklıysa. */
  fit?: "cover" | "contain";
  className?: string;
  /** The frame's size, usually its aspect ratio. TR: Çerçevenin ölçüsü, çoğunlukla oranı. */
  style?: CSSProperties;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  const [ic, setIc] = useState(defaultSplit);
  const split = verilen ?? ic;
  const degis = (n: number) => {
    setIc(n);
    onSplit?.(n);
  };
  return (
    <div
      {...dataProps(rest)}
      data-fit={fit}
      className={cn("tamga-site-ba", className)}
      style={{ ...style, "--ba-split": `${split}%` } as CSSProperties}
    >
      <div className="tamga-site-ba-layer">{after}</div>
      <div className="tamga-site-ba-layer tamga-site-ba-before">{before}</div>
      <div className="tamga-site-ba-rule" aria-hidden>
        <span className="tamga-site-ba-knob">↔</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => degis(Number(e.target.value))}
        aria-label={label}
        className="tamga-site-ba-input"
      />
      {/* Etiket yalnız kendi tarafı görünürken durur: kenara itilmiş bir tarafın etiketi yanıltırdı. */}
      {beforeTag ? <span className="tamga-site-ba-tag" data-side="before" data-hidden={split < 12 || undefined}>{beforeTag}</span> : null}
      {afterTag ? <span className="tamga-site-ba-tag" data-side="after" data-hidden={split > 88 || undefined}>{afterTag}</span> : null}
    </div>
  );
}
