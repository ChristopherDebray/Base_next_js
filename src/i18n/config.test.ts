import { describe, expect, it } from "vitest";

import { localeSchema } from "./config";

describe("localeSchema", () => {
  it.each([
    ["en", "en"],
    ["de", "fr"],
    [undefined, "fr"],
  ])("lit %s comme %s", (raw, expected) => {
    expect(localeSchema.parse(raw)).toBe(expected);
  });
});
