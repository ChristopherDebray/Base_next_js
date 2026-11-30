import { beforeEach, describe, expect, it, vi } from "vitest";

import { setLocale } from "../actions/set-locale";

const set = vi.fn();
vi.mock("next/headers", () => ({ cookies: async () => ({ set }) }));

describe("setLocale", () => {
  beforeEach(() => set.mockClear());

  it("mémorise la langue dans un cookie", async () => {
    await setLocale("en");

    expect(set).toHaveBeenCalledWith(
      "NEXT_LOCALE",
      "en",
      expect.objectContaining({ sameSite: "lax", path: "/" }),
    );
  });

  it("rejette une langue inconnue", async () => {
    await expect(setLocale("de")).rejects.toThrow();
    expect(set).not.toHaveBeenCalled();
  });
});
