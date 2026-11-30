---
name: tdd-cycle
description: Guide le cycle TDD Red→Green→Refactor sur ce projet front (Vitest + Testing Library) — écrit d'abord le test, puis le code minimal pour le faire passer, puis propose un refactor. Utilise ce skill quand l'utilisateur veut "faire du TDD", "écrire le test d'abord", "red green refactor", "test first", ou commence un nouveau composant, hook ou utilitaire.
---

# Cycle TDD (Red → Green → Refactor)

L'ordre est impératif : **test d'abord**, implémentation ensuite, refactor en dernier. Un test qui passe sans avoir échoué au préalable n'est pas un test TDD. Le test documente le comportement attendu, pas l'implémentation.

## Workflow

### 0. Identifier le contexte

- **Quel niveau ?** atom / molecule / organism / template / feature / hook / utilitaire (voir « Architecture front — Atomic Design » dans `CLAUDE.md`).
- **Quel comportement ?** Ce que le code doit faire, pas comment.
- **Quelles dépendances ?** Un atom n'a aucune dépendance à mocker ; une feature peut mocker un hook de données.

### 1. RED — écrire le test qui échoue

Fichier `foo.test.tsx` colocalisé avec `foo.tsx`. Convention : `describe("<Nom>")` puis `it("<quoi> <dans quel contexte> <résultat attendu>")`.

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("déclenche onClick au clic", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Valider</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Valider" }));

    expect(onClick).toHaveBeenCalledOnce();
  });
});
```

- Composant qui utilise `next-intl` → `renderWithIntl` de `@/test/render-with-intl`.
- Hook → `renderHook` de Testing Library ; timers → `vi.useFakeTimers()`.
- Requêter par rôle/label (`getByRole`) avant `getByText`, jamais par classe CSS.

Vérifier qu'il **échoue** (pour la bonne raison) :

```bash
pnpm test:run <chemin/du/test>
```

### 2. GREEN — le minimum pour passer

Le code minimal qui fait passer le test. Pas de généralisation, pas d'optimisation. Relancer le test : il doit être vert.

### 3. REFACTOR — nettoyer avec le test vert

- Noms explicites, pas de variable à 1-2 lettres.
- Duplication, complexité inutile.
- Le composant est-il au bon niveau atomique ? Les imports vont-ils bien vers le bas ?

Relancer `pnpm test:run` après chaque modification.

## Anti-patterns

| À éviter                                              | À préférer                                                    |
| ----------------------------------------------------- | ------------------------------------------------------------- |
| Code avant le test                                    | Toujours test d'abord                                         |
| Tester l'implémentation (état interne, appels privés) | Tester le comportement observable (DOM, callbacks)            |
| Un mock qui teste un mock                             | Vraies interactions aux frontières                            |
| `it("works")`                                         | `it("affiche le placeholder quand la description est nulle")` |
| Requêter par classe CSS                               | `getByRole`, `getByLabelText`                                 |
