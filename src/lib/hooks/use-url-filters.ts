"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import type { FilterCodec } from "@/lib/utils/url-filter-codecs";

export type FilterSchema = Record<string, FilterCodec<unknown>>;

export type FilterValues<Schema extends FilterSchema> = {
  [Key in keyof Schema]: Schema[Key] extends FilterCodec<infer Value>
    ? Value
    : never;
};

interface UseUrlFiltersOptions<Schema extends FilterSchema> {
  /** Filtre portant la page courante : il revient à son défaut dès qu'un autre filtre change. */
  pageKey?: keyof Schema & string;
}

/**
 * Filtres conservés dans la query de l'URL : ils survivent à un rafraîchissement.
 *
 * `schema` associe chaque paramètre à son codec et n'est lu qu'au montage.
 * Une valeur égale à son défaut n'est pas écrite dans l'URL (sauf si le codec
 * garde son défaut). L'URL est mise à jour via `replaceState` : ni navigation,
 * ni entrée d'historique.
 *
 * Le composant appelant doit être sous un `<Suspense>` (exigence de `useSearchParams`).
 */
export function useUrlFilters<Schema extends FilterSchema>(
  schema: Schema,
  options: UseUrlFiltersOptions<Schema> = {},
) {
  const [stableSchema] = useState(schema);
  const [stablePageKey] = useState(options.pageKey);
  const searchParams = useSearchParams();
  const [values, setAllValues] = useState<FilterValues<Schema>>(
    () => readValues(stableSchema, searchParams) as FilterValues<Schema>,
  );

  useEffect(() => {
    writeValuesToUrl(stableSchema, values);
  }, [stableSchema, values]);

  const setValues = useCallback(
    (patch: Partial<FilterValues<Schema>>) => {
      setAllValues((current) => {
        const changedKeys = Object.keys(patch).filter(
          (key) =>
            serialize(stableSchema, key, patch[key]) !==
            serialize(stableSchema, key, current[key]),
        );
        if (changedKeys.length === 0) return current;

        const next: Record<string, unknown> = { ...current, ...patch };
        const changesOtherThanPage = changedKeys.some(
          (key) => key !== stablePageKey,
        );
        if (
          stablePageKey &&
          changesOtherThanPage &&
          !(stablePageKey in patch)
        ) {
          next[stablePageKey] = stableSchema[stablePageKey]?.defaultValue;
        }
        return next as FilterValues<Schema>;
      });
    },
    [stableSchema, stablePageKey],
  );

  const setValue = useCallback(
    <Key extends keyof Schema & string>(
      key: Key,
      value: FilterValues<Schema>[Key],
    ) => setValues({ [key]: value } as Partial<FilterValues<Schema>>),
    [setValues],
  );

  return { values, setValue, setValues };
}

function serialize(schema: FilterSchema, key: string, value: unknown) {
  return schema[key]?.serialize(value);
}

function readValues(schema: FilterSchema, searchParams: URLSearchParams) {
  return Object.fromEntries(
    Object.entries(schema).map(([key, codec]) => [
      key,
      codec.parse(searchParams.get(key)),
    ]),
  );
}

function writeValuesToUrl(
  schema: FilterSchema,
  values: Record<string, unknown>,
) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, codec] of Object.entries(schema)) {
    const serialized = codec.serialize(values[key]);
    const isDefault = serialized === codec.serialize(codec.defaultValue);
    if (isDefault && !codec.keepDefaultInUrl) {
      params.delete(key);
    } else {
      params.set(key, serialized);
    }
  }
  const query = params.toString();
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${query ? `?${query}` : ""}`,
  );
}
