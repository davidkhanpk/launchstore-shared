# @launchstore/shared-puck

One implementation of every block a storefront page is built from, and the registry
that says what each block is. Three apps take it:

| App | What it takes | How |
|---|---|---|
| `launchstore-frontend` (the dashboard) | the blocks, for the editors | `github:davidkhanpk/launchstore-shared#v<version>` |
| `launchstore-storefront` | the blocks, to render a page | the same |
| `launchstore` (the backend) | `dist/registry.json`, for the AI assistant and the theme page validator | the same |

It is a repository of its own, so the blocks get a release of their own.

## What a block is

A block is one presentational implementation: a Puck `ComponentConfig` with its
fields, its defaults and a `render` that draws what it is given. A block fetches
nothing and knows no store.

- **The storefront wraps `render`** to inject live data: a product grid lists the
  products of the collection, a navigation reads the store's menu. Those wrappers
  live in `launchstore-storefront/src/lib/puck/components/`.
- **The dashboard re-exports the blocks** for its editors in
  `components/page-builder/components/`. The theme editor rebuilds two of them in
  `lib/theme-editor/editor-config.tsx`.
- **The registry is the contract.** The backend does not run the blocks: it reads
  `dist/registry.json` to know which block exists, which props it takes, and which
  page types hold it.

## Layout

```
src/
├── index.ts                 the package root: every block, the design system, the theme helpers
├── rsc.ts                   the entry for React Server Components: the pure modules only
├── theme/
│   ├── resolveColor.ts      a token path ("brand.primary") as a CSS variable
│   ├── theme-bridge.ts      the typography and the layout of a theme as CSS
│   └── default-tokens.ts    the default color tokens of a theme
└── puck/
    ├── page-type-scoping.ts which blocks belong on which page type of a theme
    ├── payment-info.tsx     names and icons of payment providers
    ├── design-system/       shared fields, options, outline icons, the shell of a section
    └── components/
        └── <category>/
            ├── <Component>/
            │   ├── <Component>.tsx       the block
            │   ├── <component>.meta.ts   what the registry says of the block
            │   ├── <component>.types.ts  its types and constants, for some blocks
            │   └── index.ts
            └── <Component>.tsx           a block that sits directly in the category
```

The category is the folder under `components/`: `homepage`, `product`, `collection`,
`form`, `navigation`, and so on. It decides where a block is offered.

## The registry

`scripts/build-registry.ts` runs before every build and writes `dist/registry.json`
and `dist/registry.d.ts`. For each block it holds one entry:

- what the meta says: the name and its aliases, the label, a description, the
  category, intents, search tags, which props carry copy and which take a theme
  color;
- `propSchema`: every prop the block reads, with its type and options;
- `defaultProps`: the defaults of the block;
- the drop zones it renders, and `pageTypes`, the page types of a theme that hold it.

The entries are grouped three ways: `byCategory`, `byIntent` and `byPageType`.

**A meta does not list what a block says of itself.** The build reads the block's
source, following a shared group of fields into the module it comes from, and
completes the meta with the block's fields and defaults. So the registry cannot lag
behind a block. A meta adds what a block cannot say: a description, data props the
block reads from its page, and the intents it is found by. The build prints how many
props it completed.

## Colors

A prop that takes a color holds a hex value or the path of a token of the theme,
as `brand.primary`. `resolveColor` turns a token path into its CSS variable and gives
it the color of the token on the default theme as its fallback:
`var(--theme-brand-primary, #000000)`. A theme sets its variables where it is shown,
on the storefront and on the canvas of the theme editor. Elsewhere the fallback is
what shows.

## Server code

- The root of the package evaluates every block. In a server module it is its entry
  for React Server Components (`dist/rsc.js`, the `react-server` condition), which
  holds the pure theme modules and the page-type rule only.
- **Never import a block, or any value the entry does not list, from the package
  root in a server module.** The build only warns, and the name is `undefined` when
  the page runs.
- `@launchstore/shared-puck/theme` is `resolveColor` and its two helpers, for any
  module.

## Build

```bash
npm install
npm run build
```

It builds the registry first, then compiles to `dist/`. `dist/` is committed: an
install from GitHub does not build.

## Add or change a block

1. Write the block in its category, with its fields and its defaults.
2. Write its meta next to it: the name, the label, a description, the category and
   the intents. Do not list the props there unless the meta must say something of
   one the block does not.
3. `npm run build`. The block is in the registry, on the page types its category
   allows (`src/puck/page-type-scoping.ts`).
4. In a consumer, a test checks that every block of the registry is registered.

## Release

`publish.bat` bumps the version, builds, commits `src/`, `dist/`, `package.json`
and `package-lock.json`, tags, pushes, and installs the new version in the three
consumers. It stops before it changes anything while another file is modified:
commit those first. Agents never run it; the owner of the repository does.

## CI

GitHub Actions at `.github/workflows/ci.yml` builds the package on every push to
`main` and every pull request, and fails when `dist/registry.json` is not the shape
above.
