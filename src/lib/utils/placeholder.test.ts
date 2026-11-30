import { describe, expect, it } from "vitest";

import { orPlaceholder, PLACEHOLDER } from "./placeholder";

describe("orPlaceholder", () => {
  it("retourne la valeur quand elle est définie", () => {
    expect(orPlaceholder("abc")).toBe("abc");
    expect(orPlaceholder(0)).toBe(0);
  });

  it("retourne le placeholder quand la valeur est null ou undefined", () => {
    expect(orPlaceholder(null)).toBe(PLACEHOLDER);
    expect(orPlaceholder(undefined)).toBe(PLACEHOLDER);
  });
});
