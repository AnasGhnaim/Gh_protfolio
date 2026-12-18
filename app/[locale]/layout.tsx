import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cairo } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import Navbar from "@/components/navbar";
import { getDirection, routing } from "@/i18n/routing";

// Arabic font (also covers Latin, so mixed text looks consistent)
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
});

// Only /en and /ar exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Lets the pages be generated as static HTML
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={getDirection(locale)}>
      <body className={locale === "ar" ? cairo.className : undefined}>
        <NextIntlClientProvider>
          <Navbar />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
