import { z } from "zod";

import { pageFilter, textFilter } from "@/lib/utils/url-filter-codecs";

import { itemStatusSchema } from "./item-schema";

/** Filtres de la page, conservés dans l'URL (`?q=…&status=…&sort=…&dir=…&page=…`). */
export const itemsFilterSchema = {
  q: textFilter(),
  status: textFilter(),
  sort: textFilter("name"),
  dir: textFilter("asc"),
  page: pageFilter(),
};

export const sortColumnSchema = z.enum(["name", "status"]).catch("name");
export const sortDirectionSchema = z.enum(["asc", "desc"]).catch("asc");
/** `""` = aucun filtre de statut. Toute valeur inconnue de l'URL retombe sur `""`. */
export const statusFilterSchema = z
  .union([itemStatusSchema, z.literal("")])
  .catch("");

export type SortColumn = z.infer<typeof sortColumnSchema>;
