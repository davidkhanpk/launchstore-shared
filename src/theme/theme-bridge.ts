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
  fontFamily?: { heading?: string; body?: string };
  fontSize?: Record<string, string>;
  fontWeight?: Record<string, string | number>;
}

export interface ThemeBridgeLayout {
  containerWidth?: string;
  borderRadius?: Record<string, string>;
  spacing?: Record<string, string>;
}

const FALLBACK_FONT_SIZE: Record<string, string> = {
  xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem',
  xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem',
};
const FALLBACK_FONT_WEIGHT: Record<string, string> = {
  normal: '400', medium: '500', semibold: '600', bold: '700',
};
const FALLBACK_RADIUS: Record<string, string> = {
  sm: '0.25rem', md: '0.5rem', lg: '0.75rem', full: '9999px',
};
const FALLBACK_SPACING: Record<string, string> = {
  xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem', xl: '2rem',
};

const px = (v: string | number | undefined, fallback: string): string =>
  v == null || v === '' ? fallback : String(v);

/** Size ladder used for font-size overrides (5xl maps onto the 4xl var —
 *  the theme scale intentionally stops at 4xl). */
const TEXT_SIZE_STEPS = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'] as const;

export function buildThemeBridgeCSS(
  typography?: ThemeBridgeTypography | null,
  layout?: ThemeBridgeLayout | null,
): string {
  const t = typography || {};
  const l = layout || {};

  const fontSize = (step: string) =>
    px(t.fontSize?.[step], FALLBACK_FONT_SIZE[step] || FALLBACK_FONT_SIZE.base);
  const fontWeight = (name: string) =>
    px(t.fontWeight?.[name], FALLBACK_FONT_WEIGHT[name] || FALLBACK_FONT_WEIGHT.normal);
  const radius = (name: string) =>
    px(l.borderRadius?.[name], FALLBACK_RADIUS[name] || FALLBACK_RADIUS.md);
  const spacing = (name: string) =>
    px(l.spacing?.[name], FALLBACK_SPACING[name] || FALLBACK_SPACING.md);

  const vars: string[] = [
    `--font-heading: ${t.fontFamily?.heading || 'inherit'}`,
    `--font-body: ${t.fontFamily?.body || 'inherit'}`,
    `--container-width: ${l.containerWidth || '1440px'}`,
  ];
  for (const s of TEXT_SIZE_STEPS) if (s !== '5xl') vars.push(`--font-size-${s}: ${fontSize(s)}`);
  for (const w of Object.keys(FALLBACK_FONT_WEIGHT)) vars.push(`--font-weight-${w}: ${fontWeight(w)}`);
  for (const r of Object.keys(FALLBACK_RADIUS)) vars.push(`--border-radius-${r}: ${radius(r)}`);
  for (const s of Object.keys(FALLBACK_SPACING)) vars.push(`--spacing-${s}: ${spacing(s)}`);

  const overrides: string[] = [
    // Utility classes follow the theme. !important is required: the
    // storefront compiles Tailwind with important:true, and this block must
    // win regardless of document order.
    ...(['sm', 'md', 'lg', 'full'] as const).map(
      (r) => `.rounded-${r} { border-radius: var(--border-radius-${r}) !important; }`,
    ),
    `.rounded-xl { border-radius: var(--border-radius-lg) !important; }`,
    ...TEXT_SIZE_STEPS.map((s) => {
      const v = s === '5xl' ? 'var(--font-size-4xl)' : `var(--font-size-${s})`;
      return `.text-${s} { font-size: ${v} !important; }`;
    }),
    `.font-normal { font-weight: var(--font-weight-normal) !important; }`,
    `.font-medium { font-weight: var(--font-weight-medium) !important; }`,
    `.font-semibold { font-weight: var(--font-weight-semibold) !important; }`,
    `.font-bold { font-weight: var(--font-weight-bold) !important; }`,
    // Heading/body families apply to real elements, not utilities.
    `body { font-family: var(--font-body); }`,
    `h1, h2, h3, h4, h5, h6 { font-family: var(--font-heading); }`,
  ];

  return `:root {\n${vars.map((v) => `  ${v};`).join('\n')}\n}\n${overrides.join('\n')}`;
}

/** Google-loadable families offered by the theme editor's font picker. */
const GOOGLE_FONTS = new Set([
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat',
  'Poppins', 'Playfair Display', 'Merriweather',
]);

/**
 * Google Fonts stylesheet URL covering the theme's heading/body families
 * (400–700 weights), or null when neither needs web loading (system fonts
 * like Georgia, or values the picker didn't produce). Family values are CSS
 * stacks ("Inter, sans-serif") — the first name is the family.
 */
export function buildWebfontHref(
  typography?: ThemeBridgeTypography | null,
): string | null {
  const t = typography || {};
  const first = (stack?: string) => (stack || '').split(',')[0].trim();
  const families = [first(t.fontFamily?.heading), first(t.fontFamily?.body)]
    .filter((f): f is string => !!f && GOOGLE_FONTS.has(f))
    .filter((f, i, arr) => arr.indexOf(f) === i); // dedupe

  if (families.length === 0) return null;

  const query = families
    .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;500;600;700`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${query}&display=swap`;
}
