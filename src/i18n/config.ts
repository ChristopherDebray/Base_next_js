export const locales = ["fr", "en"] as const;
export const defaultLocale = "fr" as const;
export const defaultTimezone = "Europe/Paris" as const;

export type Locale = (typeof locales)[number];
