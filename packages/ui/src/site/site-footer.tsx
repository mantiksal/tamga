import type { ComponentType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/** Bir sütun. `navLabel` verilirse sütun bir `nav` olur (yasal belgeler gibi ayrı bir gezinme). */
export type SiteFooterColumn = {
  key: string;
  title: ReactNode;
  links: readonly ({ key: string; label: ReactNode; href: string; external?: boolean } & Record<string, unknown>)[];
  navLabel?: string;
  /** Spans two columns on a phone (a longer list). TR: Telefonda iki sütun kaplar (uzun bir liste). */
  wide?: boolean;
};

/**
 * SiteFooter · sitenin altlığı, marka zemininde: başlıklı bağlantı sütunları, ince bir çizgi ve
 * alt satır (telif, ödeme, sosyal). Sütunlar burada, alt satırın içeriği sitenin. Bağlantılar
 * başlıktaki gibi üstüne gelince işaretleyici bandı alır.
 */
export function SiteFooter({
  columns,
  bottom,
  linkComponent: A = "a" as unknown as ComponentType<Record<string, unknown>>,
  className,
  ...rest
}: {
  columns: readonly SiteFooterColumn[];
  /** The bottom row: copyright, payment marks, social links. TR: Alt satır: telif, ödeme işaretleri, sosyal bağlantılar. */
  bottom?: ReactNode;
  /** The router's link; plain `<a>` when absent. TR: Yönlendiricinin bağlantısı; verilmezse düz `<a>`. */
  linkComponent?: ComponentType<Record<string, unknown>>;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <footer {...dataProps(rest)} className={cn("tamga-site-footer", className)}>
      <div className="tamga-site-footer-cols">
        {columns.map(({ key, title, links, navLabel, wide }) => {
          const Kap = navLabel ? "nav" : "div";
          return (
            <Kap key={key} aria-label={navLabel} className={cn("tamga-site-footer-col", wide && "tamga-site-footer-wide")}>
              <span className="tamga-site-footer-head">{title}</span>
              {links.map(({ key: k, label, href, external, ...kanca }) =>
                external ? (
                  <a {...kanca} key={k} href={href} className="tamga-site-footer-link">
                    {label}
                  </a>
                ) : (
                  <A {...kanca} key={k} href={href} className="tamga-site-footer-link">
                    {label}
                  </A>
                ),
              )}
            </Kap>
          );
        })}
      </div>
      {bottom ? <div className="tamga-site-footer-bottom">{bottom}</div> : null}
    </footer>
  );
}
