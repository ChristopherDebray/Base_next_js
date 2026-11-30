import { describe, expect, it } from "vitest";

import { matchesSearch, normalizeForSearch } from "./search";

describe("normalizeForSearch", () => {
  it("retire accents, casse et espaces autour", () => {
    expect(normalizeForSearch("  Éléphant ")).toBe("elephant");
  });
});

describe("matchesSearch", () => {
  it("trouve un candidat malgré les accents et la casse", () => {
    expect(matchesSearch("ele", ["Éléphant"])).toBe(true);
  });

  it("ignore les candidats null ou undefined", () => {
    expect(matchesSearch("a", [null, undefined])).toBe(false);
  });

  it("retourne false quand aucun candidat ne correspond", () => {
    expect(matchesSearch("zzz", ["abc", "def"])).toBe(false);
  });

  it("retourne true pour une recherche vide si un candidat existe", () => {
    expect(matchesSearch("", ["abc"])).toBe(true);
  });
});
