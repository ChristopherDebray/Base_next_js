# base_next_setup

Base réutilisable Next.js 16 / React 19 : Atomic Design, next-intl, Tailwind 4, zod, Vitest, composants faits main.

> Les règles complètes (et la liste des briques partagées) sont dans [`CLAUDE.md`](./CLAUDE.md). Ce README en reprend l'essentiel : lire l'un ou l'autre suffit pour coder sur le projet.

## Démarrer

Node 22.13+ (`.nvmrc`), pnpm 10.

```bash
cp .env.example .env.local
pnpm install
pnpm dev            # http://localhost:3000
pnpm build
```

Avant tout push :

```bash
pnpm lint && pnpm format:check && pnpm type-check && pnpm test:run && pnpm knip
```

Corriger : `pnpm lint:fix` et `pnpm format`. Le lint doit être à zéro erreur à la fin de chaque tâche.

### Docker

```bash
docker build --build-arg NEXT_PUBLIC_APP_URL=http://localhost:3000 --build-arg NEXT_PUBLIC_API_URL=http://localhost:8000 -t app .
docker run --rm -p 3000:3000 app     # sonde : GET /health
```

## Stack

Next.js 16 (App Router), React 19, TypeScript strict · Tailwind CSS 4 (tokens dans `globals.css`) · next-intl (`fr` par défaut, `en`) · zod 4 · Vitest + Testing Library · ESLint 9, Prettier, knip · pnpm.

Les composants sont faits à la main avec le HTML natif (`<dialog>`, `<select>`…). Une lib (Base UI ou React Aria) n'est envisageable que pour les composants vraiment complexes : combobox, menu déroulant, date picker, éditeur riche. Toute dépendance est à justifier avant ajout.

## Architecture

```
src/
├── app/                  # Routing Next uniquement (layout, page) — aucune logique
├── components/
│   ├── atoms/            # Briques indivisibles : Text, Button, Badge, Input, Table…
│   ├── molecules/        # Atomes composés : SearchInput, ConfirmDialog, SortableTableHead
│   ├── organisms/        # Blocs autonomes : PageHeader
│   └── templates/        # Squelettes de page, sans donnée : PageTemplate
├── domain/<entité>/      # Métier partagé entre features : enums, schémas zod de base, types, composants métier
├── features/<feature>/   # Code métier d'une page
├── lib/                  # utils/, hooks/, providers/, env/, api/, config/ — agnostiques de l'UI
├── i18n/                 # Config next-intl
└── test/                 # Helpers de test (renderWithIntl)
locales/{fr,en}/          # JSON par namespace
```

`domain/` n'existe pas tant qu'aucune donnée métier n'est partagée : il est créé au premier vrai partage.

### Règle de dépendance — uniquement vers le bas

`app → features → domain → templates → organisms → molecules → atoms → lib`

- **atom** : `lib` seulement. **molecule** : atoms. **organism** : atoms + molecules. **template** : organisms + molecules + atoms, reçoit tout en props/slots.
- **domain** : `components/*` et `lib/`.
- **feature** : `domain/`, `components/*`, `lib/`. **Jamais une autre feature.**
- **`components/*`** ne connaissent jamais `domain/`, `features/`, `app/` : ils restent génériques, le métier arrive par props.
- **`lib/`, `i18n/`** ne connaissent ni `components/`, ni `domain/`, ni `features/`, ni `app/`.

Ces règles sont appliquées par ESLint (`no-restricted-imports`). Une erreur signale un problème d'architecture : corriger le code, ne jamais désactiver la règle.

### Où placer un composant ?

1. Ne se décompose pas en plus petits ? → `atoms/`.
2. Combine des atoms pour une fonction unique et réutilisable ? → `molecules/`.
3. Section autonome de l'UI (en-tête, liste, formulaire complet) ? → `organisms/`.
4. Disposition d'une page sans contenu ? → `templates/`.
5. Connaît le métier (schémas, données, état de page) ? → `features/<feature>/`, même s'il n'utilise que des atoms.
6. Ce code métier est utilisé par une 2e feature ? → `domain/<entité>/`. Un schéma de formulaire reste dans sa feature et compose les enums de `domain/`.

Les atoms/molecules/organisms/templates sont uniquement du réutilisable **sans règle métier**. Fetch et hooks de données : jamais dans `components/`.

### Structure d'une feature

```
features/home/
├── home-page.tsx         # point d'entrée de la page
├── components/           # composants métier de la feature
├── hooks/
├── schemas/              # schémas zod
└── data/
```

Ne créer que les dossiers utiles. Imports internes en relatif.

### Fichiers

- `kebab-case.tsx`, un composant principal par fichier, test colocalisé `kebab-case.test.tsx`.
- Un `index.ts` (barrel) par niveau atomique ; on importe via le barrel (`@/components/atoms`).
- Server components par défaut, `"use client"` seulement si nécessaire.

## Conventions

- **TDD**, baby steps, tout nouveau composant/hook/utilitaire est livré avec ses tests (`describe("<Nom>")` / `it("<quoi> <contexte> <résultat>")`).
- **TypeScript** : pas de `any`, pas de variables d'1-2 lettres.
- **i18n obligatoire** : aucune chaîne en dur, tout passe par `useTranslations` ; `locales/fr` et `locales/en` ont les mêmes clés (test de parité).
- **Valeur absente** : jamais `"—"` en dur → `PLACEHOLDER`, `orPlaceholder`, `<Placeholder />`, `<ValueOrPlaceholder>` (`@/lib/utils/placeholder`, `@/components/atoms`).
- **Dates** : toujours `ensureUtc(date)` / `formatDate` / `formatDateOnly` (`@/lib/utils/date-format`), jamais `new Date(someApiDate)`.
- **Typographie** : toujours `<Text variant tone as>` (`@/components/atoms`), jamais de classes Tailwind de texte en direct.
- **Tailwind** : tokens sémantiques (`bg-background`, `text-muted-foreground`…), jamais de couleur en dur ; classes composées avec `cn()`, variantes avec `cva`.
- **Env** : `clientEnv` / `serverEnv` (`@/lib/env`), jamais `process.env` ailleurs. **HTTP** : `request(path, { schema })` (`@/lib/api/http-client`).
- **Formulaires** : `useZodForm` + `FormField`, sans lib ; exemple dans `src/test/form-integration.test.tsx`.
- **Langue** en cookie (`NEXT_LOCALE`), donc pages rendues à la demande. **Thème** : classe `.dark` sur `<html>`.
- **Filtres dans l'URL** : `useUrlFilters(schema)` (`@/lib/hooks/use-url-filters`) sous `<Suspense>`, jamais de `history.replaceState` à la main.
- Réutiliser avant de recoder : voir le tableau « Briques partagées » de `CLAUDE.md`.

## Qualité de code

- **Responsabilité unique** : un composant rend, un hook porte la logique d'état, un utilitaire calcule. Un fichier qui fait deux de ces choses se découpe.
- **Ouvert / fermé** : étendre par composition (`children`, slots, variantes `cva`) plutôt qu'en ajoutant des props booléennes (`isCompact`, `withIcon`…).
- **Interfaces étroites** : un composant reçoit ce qu'il affiche, pas l'objet métier entier s'il n'en lit que deux champs.
- **Inversion de dépendance** : un composant générique reçoit ses actions et données par props, il ne va pas les chercher.
- **Early return** : traiter les cas limites d'abord, éviter les `if` imbriqués et les ternaires en cascade.
- **Fonctions courtes**, noms qui disent l'intention ; au-delà de trois paramètres, passer un objet.
- **Règle de trois** : dupliquer deux fois est acceptable, on abstrait à la troisième occurrence.
- **Erreurs jamais avalées** : pas de `catch` vide. On gère, on affiche (`ErrorState`, toast) ou on laisse remonter jusqu'à `error.tsx`.
- **Commentaires** : ils expliquent le pourquoi (contrainte, contournement), jamais ce que le code dit déjà.

## Règles React

- **Dériver plutôt que synchroniser** : une valeur calculable au rendu ne va ni dans un état ni dans un `useEffect`.
- `useEffect` sert à se synchroniser avec l'extérieur (DOM, timers, abonnements), pas à réagir à un clic : cette logique va dans le handler.
- **État au plus près** de son usage ; le remonter seulement quand deux composants en ont besoin. Un filtre à conserver va dans l'URL.
- **Server components par défaut** ; `"use client"` le plus bas possible dans l'arbre.
- Pas de `useMemo` / `useCallback` / `memo` sans problème de performance constaté.
- **Clés de liste stables** (identifiant), jamais l'index d'une liste qui peut changer d'ordre.
- Ne pas définir un composant à l'intérieur d'un autre.

## Accessibilité et sécurité

- **HTML sémantique d'abord** : `button` pour une action, `a` pour une navigation, `table` pour des données ; ARIA seulement quand le HTML ne suffit pas.
- Tout est utilisable au clavier, focus visible, un label pour chaque champ, un nom accessible pour chaque bouton icône.
- L'information ne passe jamais par la couleur seule.
- **Aucun secret côté client** : tout ce qui est préfixé `NEXT_PUBLIC_` est public.
- Pas de `dangerouslySetInnerHTML` sur du contenu non maîtrisé.
- Toute entrée externe (formulaire, URL, cookie, API, env) est validée par zod. Une server action revalide ses arguments.
- Ne jamais désactiver une règle `jsx-a11y` sans commentaire qui donne l'équivalent accessible.

## Definition of Done

- [ ] Le comportement est couvert par des tests écrits avant le code.
- [ ] Textes en `fr` et `en`.
- [ ] `pnpm lint`, `format:check`, `type-check`, `test:run`, `knip` et `build` passent.
- [ ] Parcours vérifié au clavier et dans le navigateur.
- [ ] Nouvelle brique partagée ajoutée au tableau de `CLAUDE.md`.
- [ ] Ni code mort, ni `console.log`, ni `TODO` sans ticket.

---

## Git

Branches `main` (prod) ← `develop` ← `feature/…`, `fix/…`, `chore/…`, `refactor/…` ; PR obligatoire. Commits en **Conventional Commits** (`feat(scope): description en anglais`). PR en français : Problème / Solution / Implémentation / Recette.

## Réutiliser la base

Copier le dossier, renommer dans `package.json`, remplacer `src/features/home` par ses propres features. La page de démo (`src/features/home`) montre recherche debouncée, tri, modal de confirmation, données validées par zod, textes `fr`/`en`.
