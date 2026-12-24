/**
 * Theme Token Resolution Utilities
 *
 * Resolves semantic color token paths (e.g., "brand.primary") to CSS
 * variables (e.g., "var(--theme-brand-primary, #000000)"). Hex colors pass
 * through unchanged.
 *
 * The variable carries the color of its token on the default theme as its
 * fallback. A theme sets its variables where it is shown, on the storefront
 * and on the canvas of the theme editor. Elsewhere, as in the form designer,
 * none is set, and a block that starts from a token would have no color.
 *
 * Source-of-truth lives here in launchstore-shared so renderers
 * across frontend + storefront + website use the same token contract.
 */
export { BASE_TOKEN_GROUPS, DEFAULT_THEME_TOKENS, effectiveThemeTokens, themeTokensOf, themeTokensToCSSVars } from './default-tokens';
export type { ThemeTokenTree } from './default-tokens';
/** The color a token path has on the default theme. A leaf that names another token is followed. */
export declare function defaultColorOf(tokenPath: string): string | undefined;
export declare function resolveColor(colorValue: string | undefined): string | undefined;
export declare function resolveColors<T extends Record<string, any>>(obj: T): T;
export declare function isTokenPath(value: string | undefined): boolean;
//# sourceMappingURL=resolveColor.d.ts.map