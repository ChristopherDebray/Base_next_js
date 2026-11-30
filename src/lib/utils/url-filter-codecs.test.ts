import { describe, expect, it } from "vitest";

import {
  arrayFilter,
  dateFilter,
  pageFilter,
  textFilter,
} from "./url-filter-codecs";

describe("textFilter", () => {
  it("retourne le défaut quand le paramètre est absent", () => {
    expect(textFilter("asc").parse(null)).toBe("asc");
  });

  it("retourne la valeur brute quand le paramètre est présent", () => {
    expect(textFilter().parse("abc")).toBe("abc");
  });

  it("garde le défaut dans l'URL seulement s'il est non vide", () => {
    expect(textFilter().keepDefaultInUrl).toBe(false);
    expect(textFilter("asc").keepDefaultInUrl).toBe(true);
  });
});

describe("arrayFilter", () => {
  it("retourne le défaut quand le paramètre est absent", () => {
    expect(arrayFilter(["a"]).parse(null)).toEqual(["a"]);
  });

  it("découpe une liste séparée par des virgules en ignorant les vides", () => {
    expect(arrayFilter().parse("a,,b")).toEqual(["a", "b"]);
  });

  it("distingue une liste explicitement vide d'un paramètre absent", () => {
    const codec = arrayFilter(["a"]);
    expect(codec.serialize([])).toBe("ALL");
    expect(codec.parse("ALL")).toEqual([]);
  });

  it("sérialise une liste avec des virgules", () => {
    expect(arrayFilter().serialize(["a", "b"])).toBe("a,b");
  });
});

describe("pageFilter", () => {
  it.each([null, "", "0", "-2", "1.5", "abc"])(
    "retombe sur la page 1 pour %s",
    (raw) => {
      expect(pageFilter().parse(raw)).toBe(1);
    },
  );

  it("accepte un entier positif", () => {
    expect(pageFilter().parse("3")).toBe(3);
  });
});

describe("dateFilter", () => {
  it("fait un aller-retour sérialisation / lecture sans décalage", () => {
    const codec = dateFilter();
    const date = new Date(2026, 0, 5);
    expect(codec.serialize(date)).toBe("2026-01-05");
    expect(codec.parse("2026-01-05")?.getTime()).toBe(date.getTime());
  });

  it("rejette un format invalide ou un jour inexistant", () => {
    expect(dateFilter().parse("05/01/2026")).toBeUndefined();
    expect(dateFilter().parse("2026-02-31")).toBeUndefined();
    expect(dateFilter().parse(null)).toBeUndefined();
  });

  it("sérialise l'absence de date en chaîne vide", () => {
    expect(dateFilter().serialize(undefined)).toBe("");
  });
});
