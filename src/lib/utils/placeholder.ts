/** Caractère affiché quand une valeur est absente. Modifier ici change partout. */
export const PLACEHOLDER = "-";

/**
 * Retourne la valeur ou le placeholder.
 * Pour les contextes non-JSX : attributs HTML, aria-label, chaînes interpolées.
 */
export function orPlaceholder(
  value: string | number | null | undefined,
): string | number {
  return value ?? PLACEHOLDER;
}
