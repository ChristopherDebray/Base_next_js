# CLAUDE.md — base_next_setup

Guide de développement pour Claude Code sur ce projet. Ces règles s'appliquent à toutes les contributions, sans exception.

Base réutilisable pour projets Next.js / React : architecture **Atomic Design**, i18n, tests, Tailwind, composants faits main.

---

## Philosophie

Ce projet suit les principes du **Software Craftsmanship** : code propre, testé, bien architecturé, livré en continu avec discipline. Chaque contribution laisse le code dans un meilleur état qu'elle ne l'a trouvé (règle du boy scout).

- **TDD** : écrire le test avant le code de production. Les tests documentent l'intention, pas l'implémentation.
- **Baby Steps** : avancer par petits incréments vérifiables. Chaque étape compile, passe les tests, et laisse le code cohérent.
- **Clean Code** : noms explicites, fonctions courtes à responsabilité unique, pas de commentaires inutiles, pas de code mort.
- **Atomic Design** : chaque composant vit au bon niveau, les dépendances vont uniquement vers le bas (voir plus bas).
- **YAGNI / KISS** : ne pas anticiper. Implémenter ce qui est demandé, rien de plus.

---

## Stack

| Couche       | Technologie                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router), React 19, TypeScript strict                                                 |
| Style        | Tailwind CSS 4 (CSS-first, tokens dans `globals.css`)                                                |
| Composants   | Composants maison (HTML natif : `<dialog>`, `<select>`…), `class-variance-authority`, `lucide-react` |
| i18n         | next-intl (fr par défaut, en ; langue en cookie, sans préfixe d'URL)                                 |
| Validation   | zod 4 (+ `server-only` pour isoler le code serveur)                                                  |
| Tests        | Vitest + Testing Library (jsdom)                                                                     |
| Qualité      | ESLint 9, Prettier (+ plugin Tailwind), knip                                                         |
| Gestionnaire | pnpm                                                                                                 |

En cas de doute sur une API Next.js, consulter `node_modules/next/dist/docs/` (correspond à la version installée).

Dépendance non listée ici = à justifier avant ajout. **Faire à la main avec le HTML/CSS natif quand c'est raisonnable** (modal, select, checkbox, tooltip simple, onglets) ; n'ajouter une lib que pour les composants vraiment complexes (combobox, menu déroulant à navigation clavier, date picker, éditeur riche) : alors Base UI ou React Aria. Avant d'installer une lib, vérifier qu'une brique existante ne couvre pas déjà le besoin.

---

## Architecture front — Atomic Design

```
src/
├── app/                  # Routing Next uniquement (layout, page) — aucune logique
├── components/
│   ├── atoms/            # Briques indivisibles : Text, Button, Badge, Input, Placeholder, Table
│   ├── molecules/        # Atomes composés : SearchInput, ConfirmDialog, SortableTableHead
│   ├── organisms/        # Blocs autonomes : PageHeader
│   └── templates/        # Squelettes de page, sans donnée : PageTemplate
├── domain/<entité>/      # Métier partagé entre features : enums, schémas zod de base, types, composants métier (créé au premier partage)
├── features/<feature>/   # Code métier d'une page : <feature>-page.tsx + components/, hooks/, schemas/, data/
├── lib/                  # utils/, hooks/, providers/, env/, api/, config/ — agnostiques de l'UI
├── i18n/                 # Config next-intl (config.ts, request.ts, global.ts typé)
└── test/                 # Helpers de test (renderWithIntl)
locales/{fr,en}/          # JSON par namespace + index.ts
```

### Règle de dépendance — uniquement vers le bas

`app → features → domain → templates → organisms → molecules → atoms → lib`

- **atom** : n'importe que `lib`.
- **molecule** : atoms (+ lib).
- **organism** : atoms + molecules.
- **template** : organisms + molecules + atoms. Reçoit tout en props/slots (`header`, `children`), aucune donnée ni texte.
- **domain** : `components/*` et `lib/`. Jamais `features/` ni `app/`.
- **feature** : `domain/`, `components/*` et `lib/`. **Jamais une autre feature** : si deux features partagent du code, l'extraire dans `components/` (générique, sans métier) ou `domain/` (lié au métier). Imports internes à une feature en relatif.
- **`components/*`** : ne connaissent jamais `domain/`, `features/` ni `app/` (ils restent génériques : le métier arrive par props).
- **`lib/`, `i18n/`** : ne connaissent jamais `components/`, `domain/`, `features/` ni `app/`.
- Les composants UI reçoivent leurs données par props. Seul le texte statique passe par `useTranslations`.

Ces règles sont **appliquées par ESLint** (`no-restricted-imports` dans `eslint.config.mjs`). Une erreur signale un problème d'architecture : corriger le code, ne jamais désactiver la règle.

### Où placer un composant ?

1. Ne se décompose pas en composants plus petits ? → `atoms/`.
2. Combine des atoms pour une fonction unique et réutilisable ? → `molecules/`.
3. Section autonome de l'UI (en-tête, liste, formulaire complet) ? → `organisms/`.
4. Définit la disposition d'une page sans contenu ? → `templates/`.
5. Connaît le métier (schémas, données, état de page) ? → `features/<feature>/` (jamais dans `components/`, même s'il n'utilise que des atoms).
6. Ce code métier est utilisé par une 2e feature ? → `domain/<entité>/` (enums, schémas de base, types, petits composants comme `ItemStatusBadge`). Un schéma de formulaire reste dans sa feature et compose les enums de `domain/`.

Structure interne d'une feature : `<feature>-page.tsx` à la racine, puis `components/`, `hooks/`, `schemas/`, `data/` (ne créer que les dossiers utiles). On ne crée pas `domain/` à l'avance : il apparaît au premier vrai partage.

### Conventions de fichiers

- `kebab-case.tsx`, un composant principal par fichier, test colocalisé `kebab-case.test.tsx`.
- Un `index.ts` (barrel) par niveau atomique ; features et domain importent via le barrel (`@/components/atoms`).
- Server components par défaut, `"use client"` seulement si nécessaire (état, effets, handlers).

---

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

### Branches

Modèle **trunk-based** : une seule branche longue.

- `main` — production, protégée, base des PRs
- `feature/<description>`, `fix/<description>`, `chore/<description>`, `refactor/<description>` — branches courtes tirées de `main`

Ne jamais pousser directement sur `main` : branche + PR.

### Commits

Format **Conventional Commits** obligatoire :

```
<type>(<scope optionnel>): <description courte en anglais>
```

Types : `feat`, `fix`, `chore`, `refactor`, `test`, `docs`, `perf`, `ci`. Description en anglais, minuscule, sans point final. Un commit = une intention. Pas de `WIP`, `fix fix`, `misc`.

### Pull Requests

Titre et description en français, template :

```markdown
### Problème

### Solution

### Implémentation

### Recette
```

---

## Qualité — règle absolue

**Le lint doit passer à zéro erreur à la fin de chaque tâche**, sans exception. Ne jamais ignorer ces erreurs ni contourner les checks.

Avant tout push :

```bash
pnpm lint           # ESLint (+ règles d'architecture)
pnpm format:check   # Prettier
pnpm type-check     # TypeScript strict
pnpm test:run       # Vitest one-shot
pnpm knip           # code mort / dépendances inutilisées
```

Corrections automatiques : `pnpm lint:fix` et `pnpm format`. Pas de hook git local : les checks sont rejoués par la CI GitHub.

---

## Tests

- **TDD** : red → green → refactor (skill `tdd-cycle`).
- Un test = un comportement, pas une implémentation. Pas de test qui teste un mock qui teste un mock.
- Requêter par rôle / label (`getByRole`, `getByLabelText`), jamais par classe CSS.
- Nommage : `describe("<Nom>", () => { it("<quoi> <dans quel contexte> <résultat attendu>") })`.
- Tests colocalisés avec le source (`*.test.ts` / `*.test.tsx`).

**Règle absolue : tout nouveau composant, hook ou utilitaire est livré avec ses tests dans le même commit.** Ne pas attendre qu'on le demande. À tester systématiquement :

- **Composants** : rendu nominal, états conditionnels (loading, erreur, vide), interactions utilisateur.
- **Hooks** : comportement selon les états, effets de bord, timers (`vi.useFakeTimers`).
- **Utilitaires** : tous les cas limites.
- **Schémas zod** : cas valides et chaque règle de rejet.
- **i18n** : le test de parité (`src/i18n/messages-parity.test.ts`) garantit les mêmes clés en `fr` et `en`.

Composants utilisant next-intl : `renderWithIntl` (`@/test/render-with-intl`).

```bash
pnpm test        # watch
pnpm test:run    # one-shot (CI)
pnpm test:coverage
```

---

## Conventions de code (TypeScript)

- Pas de `any` — typer explicitement ou inférer depuis zod (`z.infer`).
- Toute donnée externe (API, formulaire, stockage) est validée par un **schéma zod** ; le type est dérivé du schéma, jamais dupliqué à la main.
- **Noms de variables explicites** — interdit d'utiliser des variables à 1-2 lettres (`s`, `e`, `c`…). Utiliser `statusKey`, `event`, `config`… Les `i` / `k` de boucle dans un contexte mathématique évident sont tolérés.
- **i18n obligatoire** — aucune chaîne en dur dans les composants ou hooks. Tout texte affiché passe par `useTranslations` / `getTranslations`. Une nouvelle clé s'ajoute **dans `fr` et `en`** (le test de parité échoue sinon). Namespaces = fichiers de `locales/<lang>/` déclarés dans `index.ts`. Les clés sont typées via `src/i18n/global.ts`.
- **Placeholder obligatoire** — ne jamais écrire le caractère en dur :
  - `PLACEHOLDER`, `orPlaceholder(value)` — `@/lib/utils/placeholder` (contextes non-JSX : attributs, chaînes)
  - `<Placeholder />`, `<ValueOrPlaceholder value={...}>` — `@/components/atoms` (JSX)
- **Dates : toujours `ensureUtc(date)`** (`@/lib/utils/date-format`). Un backend peut sérialiser des datetimes UTC sans suffixe `Z` ; `new Date(someApiDate)` les lit alors en heure locale → décalage silencieux. Interdit : `new Date(someApiDate)` direct, ou réimplémenter le hack `+ "Z"`. Utiliser `formatDate` / `formatDateOnly`, ou `new Date(ensureUtc(someApiDate))`.
- **Typographie : toujours `<Text>`** (`@/components/atoms`) — jamais de classes Tailwind de texte (`text-sm font-medium text-…`) directement sur du contenu.
  - `variant` : `display`, `heading`, `subheading`, `body` _(défaut)_, `label`, `caption`, `eyebrow`
  - `tone` : `default` _(défaut)_, `muted`, `success`, `danger`, `warning`
  - `as` : élément rendu (`"p"` par défaut, `"h1"`–`"h6"`, `"span"`, `"label"`, `"li"`…)
  - Exemple : `<Text variant="label" tone="muted" as="span">…</Text>`
- **Tailwind** : couleurs via les tokens sémantiques (`bg-background`, `text-muted-foreground`, `border-border`…) définis dans `globals.css`, jamais de hex/couleur de palette en dur. Classes composées avec `cn()` (`@/lib/utils/cn`). Variantes de composant via `cva`.

### Briques partagées — réutiliser avant de recoder

| Besoin                                                    | À utiliser                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Texte / titres                                            | `Text` — `@/components/atoms`                                                                                                                                                                                                                                                                                                           |
| Bouton (icône à gauche/droite via `iconLeft`/`iconRight`) | `Button` — `@/components/atoms`                                                                                                                                                                                                                                                                                                         |
| Tableau                                                   | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` — `@/components/atoms` ; en-tête triable (`aria-sort`) : `SortableTableHead` — `@/components/molecules`                                                                                                                                                       |
| Filtres gardés dans l'URL (survivent au refresh)          | `useUrlFilters(schema)` — `@/lib/hooks/use-url-filters`, avec les codecs `textFilter`, `arrayFilter`, `pageFilter`, `dateFilter` — `@/lib/utils/url-filter-codecs`. Valider ensuite la valeur lue avec zod (`.catch(défaut)`). Le composant doit être sous `<Suspense>`. Ne jamais réécrire un `window.history.replaceState` à la main. |
| Badge d'état                                              | `Badge` — `@/components/atoms`                                                                                                                                                                                                                                                                                                          |
| Champ de saisie                                           | `Input` — `@/components/atoms` ; avec icône de recherche : `SearchInput` — `@/components/molecules`                                                                                                                                                                                                                                     |
| Valeur absente                                            | `PLACEHOLDER`, `orPlaceholder` — `@/lib/utils/placeholder` ; JSX : `Placeholder`, `ValueOrPlaceholder` — `@/components/atoms`                                                                                                                                                                                                           |
| Confirmation destructive (modal)                          | `ConfirmDialog` — `@/components/molecules` (`<dialog>` natif en `alertdialog`, contrôlé via `open`/`onOpenChange`)                                                                                                                                                                                                                      |
| Modal générique                                           | `Dialog` — `@/components/atoms` (`<dialog>` natif : focus, Escape, fond inerte ; nom via `aria-labelledby`)                                                                                                                                                                                                                             |
| En-tête de page                                           | `PageHeader` — `@/components/organisms`                                                                                                                                                                                                                                                                                                 |
| Squelette de page                                         | `PageTemplate` — `@/components/templates`                                                                                                                                                                                                                                                                                               |
| Fusion de classes                                         | `cn` — `@/lib/utils/cn`                                                                                                                                                                                                                                                                                                                 |
| Dates                                                     | `ensureUtc`, `formatDate`, `formatDateOnly` — `@/lib/utils/date-format`                                                                                                                                                                                                                                                                 |
| Recherche texte locale (accents/casse)                    | `matchesSearch` — `@/lib/utils/search`                                                                                                                                                                                                                                                                                                  |
| Saisie debouncée                                          | `useDebouncedValue` — `@/lib/hooks/use-debounced-value`                                                                                                                                                                                                                                                                                 |
| Appel HTTP                                                | `request(path, { schema })` — `@/lib/api/http-client` (réponse validée par zod, `ApiError` : `network`, `http`, `format`). À supprimer si le projet génère son client.                                                                                                                                                                  |
| Variables d'environnement                                 | `clientEnv` — `@/lib/env/client-env` ; `serverEnv` — `@/lib/env/server-env`. Jamais de `process.env` ailleurs ; toute variable s'ajoute au schéma et à `.env.example`.                                                                                                                                                                  |
| Chargement                                                | `Spinner` (attente courte), `Skeleton` (silhouette de contenu) — `@/components/atoms`                                                                                                                                                                                                                                                   |
| Liste vide / erreur                                       | `EmptyState`, `ErrorState` (`onRetry`) — `@/components/molecules`. Pages `error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` déjà en place.                                                                                                                                                                                 |
| Contrôles de formulaire                                   | `Input`, `Select`, `Textarea`, `Checkbox`, `Radio`, `Switch`, `Label` — `@/components/atoms` ; `FormField` (label, aide, erreur, ARIA), `RadioGroup` — `@/components/molecules`                                                                                                                                                         |
| Formulaire validé                                         | `useZodForm(schema, onValid)` — `@/lib/hooks/use-zod-form` (formulaire non contrôlé, `noValidate`) ; messages du schéma = clés de `common.validation`, traduites par `useValidationMessage` ; case à cocher : `checkboxField` — `@/lib/utils/form-data`. Exemple : `src/test/form-integration.test.tsx`.                                |
| Bloc encadré                                              | `Card` — `@/components/atoms`                                                                                                                                                                                                                                                                                                           |
| Onglets                                                   | `Tabs` — `@/components/molecules` (flèches, Début, Fin)                                                                                                                                                                                                                                                                                 |
| Pagination                                                | `Pagination` — `@/components/molecules`, avec le codec `pageFilter` et `useUrlFilters(schema, { pageKey })`                                                                                                                                                                                                                             |
| Info-bulle                                                | `Tooltip` — `@/components/molecules` (survol, focus, Escape ; jamais l'attribut `title`)                                                                                                                                                                                                                                                |
| Notification                                              | `useToast().toast({ message, tone })` — `@/components/organisms` (`ToastProvider` déjà dans le layout ; les erreurs ne se ferment pas seules)                                                                                                                                                                                           |
| Cadre d'application                                       | `AppShell` (`header`, `sidebar`, lien d'évitement) — `@/components/templates` ; `AppHeader` — `@/components/organisms`                                                                                                                                                                                                                  |
| Thème sombre / langue                                     | `ThemeToggle`, `LocaleSwitcher` — `@/components/molecules` ; `applyTheme` — `@/lib/utils/theme` ; cookie de langue lu dans `src/i18n/request.ts`                                                                                                                                                                                        |
| En-têtes de sécurité / sonde                              | `securityHeaders` — `@/lib/config/security-headers` ; `GET /health`                                                                                                                                                                                                                                                                     |
| Provider i18n                                             | `IntlProvider` — `@/lib/providers/intl-provider`                                                                                                                                                                                                                                                                                        |

Une nouvelle brique réutilisable ajoutée au projet → l'ajouter à ce tableau, aux tableaux du README et à la page `/showcase`, dans la même PR.

---

## Ce qu'il ne faut jamais faire

- Commiter des fichiers `.env`, secrets, clés API.
- Pousser directement sur `main`.
- Désactiver un test qui échoue sans le corriger.
- Désactiver ou contourner une règle ESLint d'architecture.
- Importer vers le haut (atom → molecule…), entre deux features, ou `domain/` depuis `components/` / `lib/`.
- Laisser du code commenté ou des `TODO` sans ticket associé.
- Introduire des dépendances non justifiées.
