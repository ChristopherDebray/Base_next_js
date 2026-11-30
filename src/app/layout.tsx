import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getLocale, getMessages } from "next-intl/server";

import { ToastProvider } from "@/components/organisms";
import { IntlProvider } from "@/lib/providers/intl-provider";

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

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <IntlProvider messages={messages} locale={locale as "fr" | "en"}>
          <ToastProvider>{children}</ToastProvider>
        </IntlProvider>
      </body>
    </html>
  );
}
