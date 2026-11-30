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

/** Recherche, filtre de statut et tri de la liste, tous conservés dans l'URL. */
export function useItemsView(items: Item[]) {
  const { values, setValue, setValues } = useUrlFilters(itemsFilterSchema);

  const sortColumn = sortColumnSchema.parse(values.sort);
  const direction = sortDirectionSchema.parse(values.dir);
  const statusFilter = statusFilterSchema.parse(values.status);
  const debouncedSearch = useDebouncedValue(values.q, SEARCH_DEBOUNCE_MS);

  const visibleItems = useMemo(() => {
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
  };
}
