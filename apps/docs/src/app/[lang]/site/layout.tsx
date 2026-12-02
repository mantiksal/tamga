import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DocsShell } from "@/components/shell";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/** Brand bölümünün kabuğu: doküman kabuğunun aynısı, kendi menüsüyle (content/nav.ts). */
export default async function BrandLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <DocsShell lang={lang} dict={dict} katman="site">
      {children}
    </DocsShell>
  );
}
