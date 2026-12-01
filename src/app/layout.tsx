import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

import { Text } from "@/components/atoms";
import { LocaleSwitcher, ThemeToggle } from "@/components/molecules";
import { AppHeader, ToastProvider } from "@/components/organisms";
import { AppShell } from "@/components/templates";
import { IntlProvider } from "@/lib/providers/intl-provider";
import { themeInitScript } from "@/lib/utils/theme";

import { setLocale } from "./actions/set-locale";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Base Next.js",
  description: "Starter Next.js — Atomic Design, i18n, tests.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const t = await getTranslations("common.app");
  const tNav = await getTranslations("common.nav");

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Chaîne constante du dépôt, sans aucune donnée externe. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <IntlProvider messages={messages} locale={locale}>
          <ToastProvider>
            <AppShell
              skipLinkLabel={t("skipToContent")}
              header={
                <AppHeader
                  title={t("name")}
                  actions={
                    <>
                      <nav aria-label={tNav("label")} className="flex gap-3">
                        <Link href="/">
                          <Text as="span" variant="label">
                            {tNav("demo")}
                          </Text>
                        </Link>
                        <Link href="/showcase">
                          <Text as="span" variant="label">
                            {tNav("components")}
                          </Text>
                        </Link>
                      </nav>
                      <LocaleSwitcher onChange={setLocale} />
                      <ThemeToggle />
                    </>
                  }
                />
              }
            >
              {children}
            </AppShell>
          </ToastProvider>
        </IntlProvider>
      </body>
    </html>
  );
}
