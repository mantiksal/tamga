import { cn } from "../lib/cn.js";
import { dataProps } from "../lib/data-props.js";

/**
 * HeadingStop · bir başlığın sonundaki kare nokta, accent renginde: sayfanın imzası. Süs, ekran
 * okuyucu duymaz. Sayfada bir iki başlıkta; her başlıkta olursa imza olmaktan çıkar.
 */
export function HeadingStop({ className, ...rest }: { className?: string; [k: `data-${string}`]: unknown }) {
  return <span {...dataProps(rest)} aria-hidden className={cn("tamga-site-heading-stop", className)} />;
}
