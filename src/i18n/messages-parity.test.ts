import { describe, expect, it } from "vitest";

import en from "../../locales/en";
import fr from "../../locales/fr";

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("locales", () => {
  it("expose exactement les mêmes clés en fr et en en", () => {
    expect(flattenKeys(en).sort()).toEqual(flattenKeys(fr).sort());
  });
});
