/**
 * Self-contained responsive grid helper.
 *
 * Encapsulates the inline-`<style>` media-query pattern pioneered by
 * CategoriesGrid: the grid element gets its mobile column count via inline
 * style (the base), and tablet/desktop counts via generated-class media
 * queries. This works regardless of the consumer's Tailwind breakpoint
 * config (the storefront's Tailwind runs `important: true` with custom
 * screens and its safelist does not cover responsive variants).
 *
 * Usage:
 *   const grid = responsiveGrid({ id: 'testimonials', mobile: 1, tablet: 2, desktop: 3, gap: 24 });
 *   return (<>
 *     {grid.styleElement}
 *     <div className={grid.className} style={grid.style}>{children}</div>
 *   </>);
 */
import React from 'react';
export interface ResponsiveGridOptions {
    /** Stable prefix for the generated class name, e.g. 'testimonials'. */
    id: string;
    /** Columns on phones — the base value, applied inline. */
    mobile: number;
    /** Columns at >= tabletBreakpoint. Defaults to the desktop count. */
    tablet?: number;
    /** Columns at >= desktopBreakpoint. Defaults to the tablet count. */
    desktop?: number;
    /** Tablet min-width breakpoint in px. Default 768. */
    tabletBreakpoint?: number;
    /** Desktop min-width breakpoint in px. Default 1024. */
    desktopBreakpoint?: number;
    /** Grid gap in px, applied at every tier. */
    gap?: number;
}
export interface ResponsiveGrid {
    /** Class to attach to the grid element (pairs with `styleElement`). */
    className: string;
    /** Inline style for the grid element (display/columns/gap base). */
    style: React.CSSProperties;
    /** `<style>` element to render alongside the grid. */
    styleElement: React.ReactElement;
}
export declare const responsiveGrid: (options: ResponsiveGridOptions) => ResponsiveGrid;
//# sourceMappingURL=responsive-grid.d.ts.map