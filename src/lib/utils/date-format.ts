import { PLACEHOLDER } from "./placeholder";

/**
 * Force l'interprétation UTC d'une date ISO.
 * Un backend peut sérialiser des datetimes UTC « naïfs » (sans `Z`) : le navigateur
 * les lirait en heure locale → décalage silencieux. Toujours passer par ici.
 */
export function ensureUtc(date: string): string {
  const hasTimezone =
    date.endsWith("Z") || date.includes("+") || date.includes("-", 10);
  return hasTimezone ? date : `${date}Z`;
}

export function formatDate(
  date: string | null | undefined,
  locale = "fr-FR",
): string {
  if (!date) return PLACEHOLDER;
  return new Date(ensureUtc(date)).toLocaleString(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateOnly(
  date: string | null | undefined,
  locale = "fr-FR",
): string {
  if (!date) return PLACEHOLDER;
  return new Date(ensureUtc(date)).toLocaleDateString(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
