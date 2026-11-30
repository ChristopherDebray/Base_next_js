/** Décrit comment un filtre est stocké dans un paramètre de query d'URL. */
export interface FilterCodec<T> {
  defaultValue: T;
  /** Écrit aussi la valeur par défaut dans l'URL. Vrai pour un défaut significatif
   * (statuts présélectionnés par exemple), afin que l'URL reflète ce qui est appliqué. */
  keepDefaultInUrl: boolean;
  parse(raw: string | null): T;
  serialize(value: T): string;
}

const EMPTY_LIST_MARKER = "ALL";
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function textFilter(defaultValue = ""): FilterCodec<string> {
  return {
    defaultValue,
    keepDefaultInUrl: defaultValue !== "",
    parse: (raw) => raw ?? defaultValue,
    serialize: (value) => value,
  };
}

/** Liste stockée sous la forme `a,b,c`. Une liste explicitement vide est stockée `ALL`
 * pour la distinguer d'un paramètre absent (qui signifie « utiliser le défaut »). */
export function arrayFilter(
  defaultValue: string[] = [],
): FilterCodec<string[]> {
  return {
    defaultValue,
    keepDefaultInUrl: defaultValue.length > 0,
    parse: (raw) => {
      if (raw === null) return defaultValue;
      if (raw === EMPTY_LIST_MARKER) return [];
      return raw.split(",").filter(Boolean);
    },
    serialize: (value) =>
      value.length > 0 ? value.join(",") : EMPTY_LIST_MARKER,
  };
}

/** Numéro de page à partir de 1. Toute valeur autre qu'un entier positif donne la page 1. */
export function pageFilter(): FilterCodec<number> {
  return {
    defaultValue: 1,
    keepDefaultInUrl: false,
    parse: (raw) => {
      const page = Number(raw);
      return raw && Number.isInteger(page) && page > 0 ? page : 1;
    },
    serialize: (value) => String(value),
  };
}

/** Jour calendaire choisi par l'utilisateur, stocké `YYYY-MM-DD` en heure locale. */
export function dateFilter(): FilterCodec<Date | undefined> {
  return {
    defaultValue: undefined,
    keepDefaultInUrl: false,
    parse: (raw) => {
      const match = raw ? DATE_PATTERN.exec(raw) : null;
      if (!match) return undefined;
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const date = new Date(year, month - 1, day);
      const isRealDay =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;
      return isRealDay ? date : undefined;
    },
    serialize: (value) => {
      if (!value) return "";
      const month = String(value.getMonth() + 1).padStart(2, "0");
      const day = String(value.getDate()).padStart(2, "0");
      return `${value.getFullYear()}-${month}-${day}`;
    },
  };
}
