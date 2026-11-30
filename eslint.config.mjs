import nextPlugin from "@next/eslint-plugin-next";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

/**
 * Atomic Design — la dépendance va toujours vers le bas :
 * app → features → domain → templates → organisms → molecules → atoms → lib
 * (domain = enums, schémas et composants métier partagés entre features)
 */
const forbid = (...layers) => ({
  patterns: layers.map((layer) => ({
    group: [`@/${layer}`, `@/${layer}/**`],
    message: `Dépendance interdite vers "${layer}" : l'architecture Atomic Design n'autorise que les imports vers le bas (voir CLAUDE.md).`,
  })),
});

const layerRule = (...layers) => ["error", forbid(...layers)];

export default tseslint.config(
  {
    ignores: [
      ".next/**",
      "out/**",
      "dist/**",
      "coverage/**",
      "node_modules/**",
      "next-env.d.ts",
    ],
  },
  ...tseslint.configs.recommended,
  {
    plugins: {
      "@next/next": nextPlugin,
      "simple-import-sort": simpleImportSort,
      prettier: prettierPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      "@typescript-eslint/no-explicit-any": "error",
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      "prettier/prettier": "error",
    },
  },
  {
    files: ["src/components/atoms/**"],
    rules: {
      "no-restricted-imports": layerRule(
        "components/molecules",
        "components/organisms",
        "components/templates",
        "domain",
        "features",
        "app",
      ),
    },
  },
  {
    files: ["src/components/molecules/**"],
    rules: {
      "no-restricted-imports": layerRule(
        "components/organisms",
        "components/templates",
        "domain",
        "features",
        "app",
      ),
    },
  },
  {
    files: ["src/components/organisms/**"],
    rules: {
      "no-restricted-imports": layerRule(
        "components/templates",
        "domain",
        "features",
        "app",
      ),
    },
  },
  {
    files: ["src/components/templates/**"],
    rules: {
      "no-restricted-imports": layerRule("domain", "features", "app"),
    },
  },
  {
    // Une feature n'importe jamais une autre feature (imports internes en relatif).
    files: ["src/features/**"],
    rules: {
      "no-restricted-imports": layerRule("features", "app"),
    },
  },
  {
    // Le domaine partagé peut utiliser components/ et lib/, jamais l'inverse.
    files: ["src/domain/**"],
    rules: {
      "no-restricted-imports": layerRule("features", "app"),
    },
  },
  {
    // Le domaine partagé peut utiliser components/ et lib/, jamais l'inverse.
    files: ["src/domain/**"],
    rules: {
      "no-restricted-imports": layerRule("features", "app"),
    },
  },
  {
    files: ["src/lib/**", "src/i18n/**"],
    rules: {
      "no-restricted-imports": layerRule(
        "components",
        "domain",
        "features",
        "app",
      ),
    },
  },
  prettierConfig,
);
