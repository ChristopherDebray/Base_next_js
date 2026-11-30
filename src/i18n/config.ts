import { z } from "zod";

export const locales = ["fr", "en"] as const;
export const defaultLocale = "fr" as const;
export const defaultTimezone = "Europe/Paris" as const;
export const LOCALE_COOKIE = "NEXT_LOCALE";

export type Locale = (typeof locales)[number];

/** Langue lue d'une source externe : toute valeur inconnue donne la langue par défaut. */
export const localeSchema = z.enum(locales).catch(defaultLocale);
