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
export declare const BASE_TOKEN_GROUPS: readonly string[];
export declare const DEFAULT_THEME_TOKENS: ThemeTokenTree;
/** The token tree of a theme's `colors` group, when it holds one. */
export declare function themeTokensOf(colors: unknown): ThemeTokenTree | null;
/**
 * The tokens a theme is rendered with: the theme's own over the defaults. A
 * theme that lacks one of the four base groups is rendered with the defaults
 * alone.
 */
export declare function effectiveThemeTokens(colors: unknown): ThemeTokenTree;
/** A token tree as `--theme-*` variables. A value that names another token becomes a reference to its variable. */
export declare function themeTokensToCSSVars(tokens: ThemeTokenTree, prefix?: string): Record<string, string>;
//# sourceMappingURL=default-tokens.d.ts.map