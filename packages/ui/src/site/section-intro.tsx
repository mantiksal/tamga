import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * SectionIntro · bir bölümün başı: başlık ve bir iki cümlelik açıklama. Başlık ölçüsü
 * `--text-section` (verilmezse akışkan bir varsayılan); açıklama ikincil mürekkepte.
 */
export function SectionIntro({
  title,
  lead,
  leadSize = "lg",
  align = "center",
  as: Baslik = "h2",
  className,
  ...rest
}: {
  title: ReactNode;
  lead?: ReactNode;
  /**
   * `lg` the usual lead · `md` body size, for a section whose content (a control, a calculator)
   * should be read before its lead. TR: `lg` olağan açıklama · `md` gövde boyu; içeriği (bir
   * kontrol, bir hesaplayıcı) açıklamadan önce okunması gereken bölüm için.
   */
  leadSize?: "lg" | "md";
  /** `center` a section that opens the page's next idea · `start` a section beside its content. TR: `center` sayfanın yeni bir fikrini açan bölüm · `start` içeriğinin yanında duran bölüm. */
  align?: "center" | "start";
  /**
   * The heading level: `h2` for a section, `h3` under another, `h1` when the page opens with this
   * and not with a `Hero`. TR: Başlık düzeyi: bölüm için `h2`, başka birinin altında `h3`, sayfa
   * `Hero` yerine bununla açılıyorsa `h1`.
   */
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** `data-*` hooks pass through. TR: `data-*` kancaları geçiyor. */
  [k: `data-${string}`]: unknown;
}) {
  return (
    <div {...dataProps(rest)} className={cn("tamga-site-intro", align === "center" && "tamga-site-intro-center", className)}>
      <Baslik className="tamga-site-intro-title">{title}</Baslik>
      {lead ? <p className={cn("tamga-site-intro-lead", leadSize === "md" && "tamga-site-intro-lead-md")}>{lead}</p> : null}
    </div>
  );
}
