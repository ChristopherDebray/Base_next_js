import { beforeEach, describe, expect, it, vi } from "vitest";

import { applyTheme, THEME_STORAGE_KEY, themeInitScript } from "./theme";

const runInitScript = () => new Function(themeInitScript)();
const isDark = () => document.documentElement.classList.contains("dark");

function preferDark(matches: boolean) {
  vi.stubGlobal("matchMedia", () => ({ matches }));
}

describe("thème", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    preferDark(false);
  });

  it("applique et mémorise le thème choisi", () => {
    applyTheme("dark");

    expect(isDark()).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it.each([
    [null, false, false],
    [null, true, true],
    ["light", true, false],
    ["dark", false, true],
  ])(
    "au chargement, avec le choix %s et la préférence système sombre %s, rend sombre : %s",
    (stored, systemDark, expected) => {
      if (stored) localStorage.setItem(THEME_STORAGE_KEY, stored);
      preferDark(systemDark);

      runInitScript();

      expect(isDark()).toBe(expected);
    },
  );
});
