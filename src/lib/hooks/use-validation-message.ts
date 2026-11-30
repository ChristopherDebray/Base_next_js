"use client";

import { useTranslations } from "next-intl";

/** Traduit une clé d'erreur de schéma (`common.validation.*`). */
export function useValidationMessage() {
  const t = useTranslations("common.validation");

  return (key: string | undefined) => {
    if (!key) return undefined;
    const knownKey = key as Parameters<typeof t>[0];
    return t.has(knownKey) ? t(knownKey) : t("invalid");
  };
}
