import React from 'react';
/**
 * The icons the blocks draw, as outlines in a box of 24 by 24.
 *
 * They are the outlines of "heroicons" 2.2.0 (MIT License, Tailwind Labs,
 * Inc.). An icon is drawn with `currentColor`, so it takes the color of the
 * element it is in and reads in light and in dark. Before, blocks drew their
 * icons as emoji characters, against the rule for the UI (E05, open item 5).
 *
 * The names are those the blocks stored while they used emoji, so nothing
 * stored changes.
 */
export declare const OUTLINE_ICON_PATHS: Record<string, readonly string[]>;
/** True when the name is one of the icons. */
export declare function isOutlineIcon(name: unknown): name is string;
export interface OutlineIconProps {
    /** The name of the icon. */
    name?: string;
    /** The icon for a name that is no icon. The check, when this is none either. */
    fallback?: string;
    style?: React.CSSProperties;
    className?: string;
}
/** An icon, as tall as the text around it unless its size is given. */
export declare function OutlineIcon({ name, fallback, style, className }: OutlineIconProps): React.JSX.Element;
export default OutlineIcon;
//# sourceMappingURL=OutlineIcon.d.ts.map