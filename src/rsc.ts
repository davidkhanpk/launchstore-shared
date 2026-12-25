/**
 * Entry for React Server Components.
 *
 * Next.js resolves this entry when a server module imports the package root,
 * because it requests the `react-server` export condition (see `exports` in
 * package.json).
 *
 * The full barrel in `./index` evaluates every component, and 12 of them load
 * `swiper/react`, which calls `React.createContext` at module scope. That
 * function does not exist in React's server build, so the storefront build
 * failed as soon as `src/app/layout.tsx` imported `buildThemeBridgeCSS` from
 * the root.
 *
 * Only modules that import neither React nor the components belong here.
 * A server module that imports a component from the root gets `undefined`
 * and an "Attempted import error" from webpack at build time.
 */

export { resolveColor, resolveColors, isTokenPath } from './theme/resolveColor';
export { buildThemeBridgeCSS, buildWebfontHref } from './theme/theme-bridge';
export type { ThemeBridgeTypography, ThemeBridgeLayout } from './theme/theme-bridge';
// These two import neither React nor the components either.
export { PAGE_TYPE_CATEGORIES, PRODUCT_CARD_BLOCKS, RULE_PAGE_TYPES, THEME_PAGE_TYPES, categoriesForPageType, isBlockOnPageType, isCategoryOnPageType, pageTypesOfBlock, pageTypesOfCategory } from './puck/page-type-scoping';
export type { ThemePageType } from './puck/page-type-scoping';
export { BASE_TOKEN_GROUPS, DEFAULT_THEME_TOKENS, effectiveThemeTokens, themeTokensOf, themeTokensToCSSVars } from './theme/default-tokens';
export type { ThemeTokenTree } from './theme/default-tokens';
