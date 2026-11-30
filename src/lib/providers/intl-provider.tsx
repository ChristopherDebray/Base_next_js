"use client";

import { type AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

import { defaultTimezone, type Locale } from "@/i18n/config";

interface IntlProviderProps {
  children: ReactNode;
  messages: AbstractIntlMessages;
  locale: Locale;
}

export function IntlProvider({
  children,
  messages,
  locale,
}: IntlProviderProps) {
  return (
    <NextIntlClientProvider
      messages={messages}
      locale={locale}
      timeZone={defaultTimezone}
    >
      {children}
    </NextIntlClientProvider>
  );
}
