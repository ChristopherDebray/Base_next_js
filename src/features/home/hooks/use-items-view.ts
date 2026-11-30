"use client";

import { useMemo } from "react";

import { useDebouncedValue } from "@/lib/hooks/use-debounced-value";
import { useUrlFilters } from "@/lib/hooks/use-url-filters";
import { matchesSearch } from "@/lib/utils/search";

import type { Item } from "../schemas/item-schema";
import {
  itemsFilterSchema,
  type SortColumn,
  sortColumnSchema,
  sortDirectionSchema,
  statusFilterSchema,
} from "../schemas/items-filters";

const SEARCH_DEBOUNCE_MS = 200;
const PAGE_SIZE = 5;

/** Recherche, filtre de statut, tri et pagination de la liste, conservés dans l'URL. */
export function useItemsView(items: Item[]) {
  const { values, setValue, setValues } = useUrlFilters(itemsFilterSchema, {
    pageKey: "page",
  });

  const sortColumn = sortColumnSchema.parse(values.sort);
  const direction = sortDirectionSchema.parse(values.dir);
  const statusFilter = statusFilterSchema.parse(values.status);
  const debouncedSearch = useDebouncedValue(values.q, SEARCH_DEBOUNCE_MS);

  const matchingItems = useMemo(() => {
    const filtered = items.filter(
      (item) =>
        (statusFilter === "" || item.status === statusFilter) &&
        matchesSearch(debouncedSearch, [item.name, item.description]),
    );
    const sorted = filtered.sort((first, second) =>
      first[sortColumn].localeCompare(second[sortColumn]),
    );
    return direction === "asc" ? sorted : sorted.reverse();
  }, [items, debouncedSearch, statusFilter, sortColumn, direction]);

  const pageCount = Math.max(1, Math.ceil(matchingItems.length / PAGE_SIZE));
  // Borné au rendu : une suppression ou une URL périmée peut viser une page vide.
  const page = Math.min(values.page, pageCount);
  const visibleItems = matchingItems.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const toggleSort = (column: SortColumn) => {
    if (column === sortColumn) {
      setValue("dir", direction === "asc" ? "desc" : "asc");
    } else {
      setValues({ sort: column, dir: "asc" });
    }
  };

  return {
    search: values.q,
    setSearch: (search: string) => setValue("q", search),
    statusFilter,
    setStatusFilter: (status: typeof statusFilter) =>
      setValue("status", status),
    sortColumn,
    direction,
    toggleSort,
    visibleItems,
    page,
    pageCount,
    setPage: (nextPage: number) => setValue("page", nextPage),
  };
}
