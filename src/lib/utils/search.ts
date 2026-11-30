export function normalizeForSearch(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Recherche locale insensible à la casse et aux accents. */
export function matchesSearch(
  search: string,
  candidates: (string | null | undefined)[],
): boolean {
  const normalizedSearch = normalizeForSearch(search);
  return candidates.some(
    (candidate) =>
      candidate != null &&
      normalizeForSearch(candidate).includes(normalizedSearch),
  );
}
