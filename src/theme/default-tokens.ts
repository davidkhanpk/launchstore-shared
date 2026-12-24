/**
 * The default color tokens of a theme (D57).
 *
 * A theme sets the four base groups. The component groups and the schemes
 * refer to them, and these are the ones a theme is completed with. This was
 * the fourth copy of them: the storefront renders with one, the editor's
 * canvas with another, the backend holds a third. This is the one copy.
 */

/** A tree of color tokens. A leaf is a color, or the path of another token. */
export interface ThemeTokenTree {
  [key: string]: string | ThemeTokenTree;
}

/** The groups a theme sets itself. A theme without all four is rendered with the defaults alone. */
export const BASE_TOKEN_GROUPS: readonly string[] = ['brand', 'text', 'ui', 'status'];

export const DEFAULT_THEME_TOKENS: ThemeTokenTree = {
  brand: { primary: '#000000', secondary: '#666666', accent: '#ff6b6b' },
  text: { primary: '#1a1a1a', secondary: '#4a4a4a', muted: '#8a8a8a', inverse: '#ffffff' },
  ui: { background: '#ffffff', surface: '#f5f5f5', border: '#e0e0e0', overlay: '#000000' },
  status: { success: '#10b981', warning: '#f59e0b', error: '#ef4444', info: '#3b82f6' },
  // Token references chain through the variables, so a change to a base color reaches these too.
  button: {
    primary: { background: 'brand.primary', text: 'text.inverse' },
    secondary: { background: 'ui.surface', text: 'text.primary' },
    danger: { background: 'status.error', text: 'text.inverse' },
  },
  card: { background: 'ui.surface', border: 'ui.border', price: 'text.primary', title: 'text.primary' },
  badge: {
    sale: { background: 'status.error', text: 'text.inverse' },
    new: { background: 'status.info', text: 'text.inverse' },
    lowStock: { background: 'status.warning', text: 'text.inverse' },
  },
  scheme: {
    light: { background: 'ui.background', text: 'text.primary', accent: 'brand.primary' },
    dark: { background: '#111827', text: '#ffffff', accent: 'brand.accent' },
    accent: { background: 'brand.primary', text: 'text.inverse', accent: 'brand.accent' },
    subtle: { background: 'ui.surface', text: 'text.primary', accent: 'brand.primary' },
  },
};

const isTree = (value: unknown): value is ThemeTokenTree => value !== null && typeof value === 'object' && !Array.isArray(value);

/** The token tree of a theme's `colors` group, when it holds one. */
export function themeTokensOf(colors: unknown): ThemeTokenTree | null {
  const tokens = isTree(colors) ? colors.tokens : undefined;
  return isTree(tokens) ? tokens : null;
}

/** The defaults under the theme's own tokens. The theme's values win. */
function mergeTokens(defaults: ThemeTokenTree, overrides: ThemeTokenTree): ThemeTokenTree {
  const out: ThemeTokenTree = { ...defaults };
  for (const [key, value] of Object.entries(overrides)) {
    out[key] = isTree(value) ? mergeTokens(isTree(defaults[key]) ? defaults[key] : {}, value) : value;
  }
  return out;
}

/**
 * The tokens a theme is rendered with: the theme's own over the defaults. A
 * theme that lacks one of the four base groups is rendered with the defaults
 * alone.
 */
export function effectiveThemeTokens(colors: unknown): ThemeTokenTree {
  const tokens = themeTokensOf(colors);
  const complete = tokens !== null && BASE_TOKEN_GROUPS.every((group) => isTree(tokens[group]));
  return complete ? mergeTokens(DEFAULT_THEME_TOKENS, tokens) : { ...DEFAULT_THEME_TOKENS };
}

/** A token tree as `--theme-*` variables. A value that names another token becomes a reference to its variable. */
export function themeTokensToCSSVars(tokens: ThemeTokenTree, prefix = ''): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(tokens)) {
    const name = prefix ? `${prefix}-${key}` : key;
    if (isTree(value)) {
      Object.assign(vars, themeTokensToCSSVars(value, name));
    } else if (typeof value === 'string') {
      const reference = value.includes('.') && !value.startsWith('#') && !value.startsWith('rgb');
      vars[`--theme-${name}`] = reference ? `var(--theme-${value.replace(/\./g, '-')})` : value;
    }
  }
  return vars;
}
