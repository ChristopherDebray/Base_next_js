export const THEME_STORAGE_KEY = "theme";

export type Theme = "light" | "dark";

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

/**
 * Exécuté avant le premier rendu pour éviter un flash du mauvais thème.
 * Le `try` couvre un stockage bloqué par le navigateur : on garde alors le thème clair.
 */
export const themeInitScript = `try {
  var stored = localStorage.getItem("${THEME_STORAGE_KEY}");
  var dark = stored ? stored === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);
} catch (error) {
  console.warn("Thème non restauré", error);
}`;
