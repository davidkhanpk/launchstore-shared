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

import { DEFAULT_THEME_TOKENS } from './default-tokens';
import type { ThemeTokenTree } from './default-tokens';

// The theme entry (`@launchstore/shared-puck/theme`) is the one a server module may
// import, so the default tokens travel with it.
export { BASE_TOKEN_GROUPS, DEFAULT_THEME_TOKENS, effectiveThemeTokens, themeTokensOf, themeTokensToCSSVars } from './default-tokens';
export type { ThemeTokenTree } from './default-tokens';

/** The color a token path has on the default theme. A leaf that names another token is followed. */
export function defaultColorOf(tokenPath: string): string | undefined {
  let node: string | ThemeTokenTree | undefined = DEFAULT_THEME_TOKENS;
  for (const key of tokenPath.split('.')) {
    if (typeof node !== 'object' || node === null) return undefined;
    node = node[key];
  }
  let hops = 0;
  while (typeof node === 'string' && isTokenPath(node)) {
    if (++hops > 8) return undefined;
    node = defaultColorOf(node);
  }
  return typeof node === 'string' ? node : undefined;
}

export function resolveColor(colorValue: string | undefined): string | undefined {
  if (!colorValue) return undefined;
  if (colorValue.startsWith('#')) return colorValue;
  if (colorValue.startsWith('rgb')) return colorValue;
  if (colorValue.includes('.')) {
    const cssVarName = colorValue.replace(/\./g, '-');
    const fallback = defaultColorOf(colorValue);
    return fallback ? `var(--theme-${cssVarName}, ${fallback})` : `var(--theme-${cssVarName})`;
  }
  return colorValue;
}

export function resolveColors<T extends Record<string, any>>(obj: T): T {
  const resolved = { ...obj } as any;
  for (const [key, value] of Object.entries(resolved)) {
    if (typeof value === 'string') {
      resolved[key] = resolveColor(value);
    }
  }
  return resolved;
}

export function isTokenPath(value: string | undefined): boolean {
  if (!value) return false;
  return value.includes('.') && !value.startsWith('#') && !value.startsWith('rgb');
}
