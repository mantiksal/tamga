import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * ComparisonTable · planların yan yana özellik tablosu: satırlar özellik, sütunlar plan. Hücre
 * `true` ise dolu bir tik, `false` ise soluk bir çizgi, başka bir şeyse olduğu gibi ("3 koltuk").
 * Öne çıkan sütun vurgu zemininde. Dar ekranda tablo kendi içinde yatay kayar, sayfa kaymaz.
 */
export function ComparisonTable({
  columns,
  rows,
  labels,
  caption,
  className,
  ...rest
}: {
  /** The plans, left to right; `featured` tints one column. Anything else lands on the column's header cell. TR: Planlar, soldan sağa; `featured` bir sütunu renklendirir. Geri kalanı sütunun başlık hücresine iner. */
  columns: readonly ({ name: ReactNode; note?: ReactNode; featured?: boolean; action?: ReactNode } & Record<string, unknown>)[];
  /**
   * The features, top to bottom; `values` one per column, in column order: `true` a check,
   * `false` a dash, anything else as given. Anything else lands on the row. TR: Özellikler,
   * yukarıdan aşağı; `values` sütun başına bir tane, sütun sırasıyla: `true` tik, `false` çizgi,
   * başkası olduğu gibi. Geri kalanı satıra iner.
   */
  rows: readonly ({ label: ReactNode; note?: ReactNode; values: readonly (boolean | ReactNode)[] } & Record<string, unknown>)[];
  labels: {
    /** The first column's header, "Feature". TR: İlk sütunun başlığı, "Özellik". */
    feature: string;
    /** Read for a check, "Included". TR: Tik için okunan, "Dahil". */
    yes: string;
    /** Read for a dash, "Not included". TR: Çizgi için okunan, "Dahil değil". */
    no: string;
  };
  /** The table's accessible name, read before it. TR: Tablonun erişilebilir adı, önce okunur. */
  caption?: ReactNode;
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div {...dataProps(rest)} className={cn("tamga-site-compare", className)}>
      <table className="tamga-site-compare-table">
        {caption ? <caption className="tamga-site-compare-caption">{caption}</caption> : null}
        <thead>
          <tr>
            <th scope="col" className="tamga-site-compare-feature">
              {labels.feature}
            </th>
            {columns.map(({ name, note, featured, action: _a, ...kanca }, i) => (
              <th key={i} scope="col" {...dataProps(kanca)} data-featured={featured || undefined}>
                <span className="tamga-site-compare-plan">{name}</span>
                {note ? <span className="tamga-site-compare-note">{note}</span> : null}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ label, note, values, ...kanca }, r) => (
            <tr key={r} {...dataProps(kanca)}>
              <th scope="row" className="tamga-site-compare-feature">
                {label}
                {note ? <span className="tamga-site-compare-note">{note}</span> : null}
              </th>
              {columns.map((c, i) => {
                const v = values[i];
                return (
                  <td key={i} data-featured={c.featured || undefined}>
                    {v === true ? (
                      <span className="tamga-site-compare-yes" role="img" aria-label={labels.yes}>
                        ✓
                      </span>
                    ) : v === false || v === undefined || v === null ? (
                      <span className="tamga-site-compare-no" role="img" aria-label={labels.no}>
                        –
                      </span>
                    ) : (
                      v
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
        {columns.some((c) => c.action) ? (
          <tfoot>
            <tr>
              <td className="tamga-site-compare-feature" />
              {columns.map((c, i) => (
                <td key={i} data-featured={c.featured || undefined}>
                  {c.action ? <div className="tamga-site-compare-action">{c.action}</div> : null}
                </td>
              ))}
            </tr>
          </tfoot>
        ) : null}
      </table>
    </div>
  );
}
