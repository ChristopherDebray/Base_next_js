"use client";

// Remplace le layout racine quand celui-ci plante : styles et traductions
// doivent être chargés ici.
import "./globals.css";

import { ErrorState } from "@/components/molecules";
import { defaultLocale } from "@/i18n/config";
import { IntlProvider } from "@/lib/providers/intl-provider";

import messages from "../../locales/fr";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang={defaultLocale}>
      <body>
        <IntlProvider locale={defaultLocale} messages={messages}>
          <main className="grid min-h-svh place-items-center">
            <ErrorState onRetry={reset} />
          </main>
        </IntlProvider>
      </body>
    </html>
  );
}
