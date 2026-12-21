/**
 * Theme bridge — connects the store's theme (typography + layout sections)
 * to the Tailwind utility classes the shared Puck components emit.
 *
 * The shared components use standard utility classes (`rounded-md`,
 * `text-4xl`, `font-bold`, …) so they compile under ANY consumer's Tailwind
 * config. This generator produces a CSS block that:
 *
 *   1. defines the theme vars (--font-*, --font-size-*, --font-weight-*,
 *      --border-radius-*, --spacing-*, --container-width) — SSR-safe, no
 *      flash-of-unstyled-theme, with sane fallbacks for missing values
 *   2. re-points the utility classes at those vars (with !important, which
 *      the storefront's `important: true` Tailwind build requires)
 *   3. applies heading/body font families to real document elements
 *
 * Result: changing the theme editor's Typography/Layout tabs restyles every
 * template — existing component code and saved template data untouched.
 * Both consumers (storefront SSR + editor canvas injector) build this block
 * from the same theme shape, so the editor preview matches the live store.
 */
export interface ThemeBridgeTypography {
    fontFamily?: {
        heading?: string;
        body?: string;
    };
    fontSize?: Record<string, string>;
    fontWeight?: Record<string, string | number>;
}
export interface ThemeBridgeLayout {
    containerWidth?: string;
    borderRadius?: Record<string, string>;
    spacing?: Record<string, string>;
}
export declare function buildThemeBridgeCSS(typography?: ThemeBridgeTypography | null, layout?: ThemeBridgeLayout | null): string;
/**
 * Google Fonts stylesheet URL covering the theme's heading/body families
 * (400–700 weights), or null when neither needs web loading (system fonts
 * like Georgia, or values the picker didn't produce). Family values are CSS
 * stacks ("Inter, sans-serif") — the first name is the family.
 */
export declare function buildWebfontHref(typography?: ThemeBridgeTypography | null): string | null;
//# sourceMappingURL=theme-bridge.d.ts.map