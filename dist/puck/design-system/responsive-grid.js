import { jsx as _jsx } from "react/jsx-runtime";
const clampCols = (value, fallback) => Math.max(1, Math.min(12, Math.round(value ?? fallback) || fallback));
export const responsiveGrid = (options) => {
    const mobileCols = clampCols(options.mobile, 2);
    const desktopCols = clampCols(options.desktop ?? options.tablet, mobileCols);
    const tabletCols = clampCols(options.tablet ?? options.desktop, mobileCols);
    const tabletBp = Math.round(options.tabletBreakpoint ?? 768);
    const desktopBp = Math.round(options.desktopBreakpoint ?? 1024);
    const className = `${options.id}-${desktopCols}-${tabletCols}-${mobileCols}`;
    const style = {
        display: 'grid',
        gridTemplateColumns: `repeat(${mobileCols}, minmax(0, 1fr))`,
        ...(options.gap != null ? { gap: `${options.gap}px` } : {}),
    };
    // The media-query rules need `!important` to override the inline
    // gridTemplateColumns above (inline styles otherwise win specificity).
    const styleElement = (_jsx("style", { children: `
      @media (min-width: ${tabletBp}px) { .${className} { grid-template-columns: repeat(${tabletCols}, minmax(0, 1fr)) !important; } }
      @media (min-width: ${desktopBp}px) { .${className} { grid-template-columns: repeat(${desktopCols}, minmax(0, 1fr)) !important; } }
    ` }));
    return { className, style, styleElement };
};
//# sourceMappingURL=responsive-grid.js.map