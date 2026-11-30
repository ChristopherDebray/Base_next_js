---
name: pre-push
description: Exécute tous les checks qualité avant un push ou une PR — lint, format, type-check, tests Vitest, knip, build. Propose les corrections automatiques si des problèmes sont détectés. Utilise ce skill avant tout `git push`, avant d'ouvrir une PR, ou quand l'utilisateur demande "prêt à pousser ?", "checks avant push", "tout est bon ?", "pre-push", "qualité du code".
---

# Pre-Push Quality Checks

Séquence complète de vérification avant un push. Tous les checks doivent passer.

## Workflow

### 1. Détecter ce qui a changé

```bash
git status --short
git diff --name-only HEAD
```

Si rien n'est modifié, le signaler et demander confirmation avant de tout lancer quand même.

### 2. Checks (dans cet ordre)

```bash
pnpm lint            # ESLint (inclut les règles d'architecture Atomic Design)
pnpm format:check    # Prettier
pnpm type-check      # TypeScript strict
pnpm test:run        # Vitest, one-shot
pnpm knip            # code mort / dépendances inutilisées
pnpm build           # build Next.js
```

- **lint échoue** : proposer `pnpm lint:fix` puis relancer. Une erreur `no-restricted-imports` signale un import qui remonte les couches : corriger l'architecture, ne jamais désactiver la règle.
- **format échoue** : proposer `pnpm format` puis relancer.
- **type-check / tests / knip / build échouent** : lister les erreurs, ne pas corriger automatiquement.

### 3. Rapport

```
## Résultat des checks

- ✅ ESLint
- ✅ Prettier
- ✅ TypeScript
- ✅ Vitest : 64 tests passés
- ✅ knip
- ✅ build

### Verdict
✅ Tout est propre — tu peux pousser.
```

En cas d'échec, verdict ❌ et liste des bloquants (fichier + erreur).

## Règles

- Ne jamais pousser si un check échoue.
- Les corrections automatiques (`lint:fix`, `format`) ne s'appliquent qu'avec accord de l'utilisateur.
- Ne jamais pousser directement sur `main` ou `develop`.
- Ne jamais utiliser `--no-verify`.
