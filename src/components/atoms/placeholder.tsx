import type { ReactNode } from "react";

import { PLACEHOLDER } from "@/lib/utils/placeholder";

/** Tiret grisé : à utiliser quand on sait déjà que la valeur est vide. */
export function Placeholder() {
  return <span className="text-muted-foreground">{PLACEHOLDER}</span>;
}

/**
 * Affiche `children` (ou `value` à défaut) si `value` est renseignée,
 * sinon `<Placeholder />`.
 */
export function ValueOrPlaceholder({
  value,
  children,
}: {
  value: string | number | null | undefined;
  children?: ReactNode;
}) {
  if (value === null || value === undefined || value === "") {
    return <Placeholder />;
  }
  return <>{children ?? value}</>;
}
