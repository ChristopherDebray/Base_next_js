"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { Select } from "@/components/atoms";
import { locales } from "@/i18n/config";

interface LocaleSwitcherProps {
  /** Enregistre la langue choisie (server action fournie par `app/`). */
  onChange: (locale: string) => Promise<void>;
}

export function LocaleSwitcher({ onChange }: LocaleSwitcherProps) {
  const t = useTranslations("common.locales");
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  return (
    <Select
      aria-label={t("label")}
      className="w-auto"
      value={locale}
      disabled={isPending}
      onChange={(event) => {
        const nextLocale = event.target.value;
        startTransition(() => onChange(nextLocale));
      }}
    >
      {locales.map((option) => (
        <option key={option} value={option}>
          {t(option)}
        </option>
      ))}
    </Select>
  );
}
