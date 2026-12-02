import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * LogoSuite · "bu ekipler kullanıyor": küçük bir başlık ve bir sıra logo. Logolar çağıranın
 * (`<img>` ya da satır içi SVG); sıra aynı yükseklikte hizalar ve griye alır, üstüne gelince renk
 * gelir. `flow` ile sıra sağdan sola akar: ADR-0005 Karar 4'ün tek istisnası; üstüne gelince durur,
 * hareketi azaltanda hiç akmaz, duran sıra olur. Akış için sıra iki kez çizilir (ikincisi ekran
 * okuyucuda gizli), şerit bir sıra kadar kayıp başa döner: ek yok. İki kopya: tek kopyada kısa bir
 * sıra, döngünün sonunda şeridin sağını boş bırakıyordu.
 */
export function LogoSuite({
  title,
  items,
  flow = false,
  size = "md",
  align = "center",
  divider = false,
  className,
  ...rest
}: {
  /** A short line over the row: "Trusted by", "Used at". TR: Sıranın üstünde kısa bir satır: "Bu ekipler kullanıyor". */
  title?: ReactNode;
  /** The logos, left to right; `name` is read when the logo itself carries no alt. Anything else lands on the logo's cell. TR: Logolar, soldan sağa; `name` logonun kendi alt metni yoksa okunur. Geri kalanı logonun hücresine iner. */
  items: readonly ({ logo: ReactNode; name?: string } & Record<string, unknown>)[];
  /** The row drifts right to left, pausing under the pointer; still under reduced motion. Off, it wraps. TR: Sıra sağdan sola akar, imlecin altında durur; hareketi azaltanda durağan. Kapalıyken sarar. */
  flow?: boolean;
  /** `md` a row under a hero · `lg` a row that is a section of its own. TR: `md` bir açılışın altındaki sıra · `lg` kendi başına bölüm olan sıra. */
  size?: "md" | "lg";
  /** `center` under a centred hero · `start` beside a left-aligned intro. TR: `center` ortalı bir açılışın altında · `start` sola yaslı bir girişin yanında. */
  align?: "center" | "start";
  /** An ink line above and below, when the row separates two sections. TR: Üstte ve altta mürekkep çizgi, sıra iki bölümü ayırıyorsa. */
  divider?: boolean;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <section
      {...dataProps(rest)}
      data-flow={flow || undefined}
      data-size={size}
      data-align={align}
      className={cn("tamga-site-logos", divider && "tamga-site-logos-divider", className)}
    >
      {title ? <p className="tamga-site-logos-title">{title}</p> : null}
      <div className="tamga-site-logos-track">
        <ul className="tamga-site-logos-row">
          {items.map(({ logo, name, ...kanca }, i) => (
            <li key={i} {...dataProps(kanca)} className="tamga-site-logos-cell" aria-label={name}>
              {logo}
            </li>
          ))}
        </ul>
        {flow
          ? [0, 1].map((k) => (
              <ul key={k} className="tamga-site-logos-row" aria-hidden>
                {items.map(({ logo }, i) => (
                  <li key={i} className="tamga-site-logos-cell">
                    {logo}
                  </li>
                ))}
              </ul>
            ))
          : null}
      </div>
    </section>
  );
}
