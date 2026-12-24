export type CartButtonIconSize = 'sm' | 'md' | 'lg';
export type CartButtonStyle = 'minimal' | 'outlined' | 'filled';
export type CartButtonBadgePosition = 'top-right' | 'top-left' | 'bottom-right';
/**
 * CartButton is CART-CONTEXT-AGNOSTIC. The shared component
 * does NOT import useCart or any cart provider. Instead, the
 * consumer wrapper calls the consumer's CartContext and passes:
 *
 *   - cartCount: number — the badge count (0 hides badge)
 *   - onOpenCart: () => void — what happens when the user
 *     clicks the button (open a cart drawer, push to /cart route,
 *     etc.)
 *
 * That is the rule for every block: the block fetches nothing,
 * and the wrapper of a consumer injects the live data. See the
 * storefront's `useCart.ts` and the dashboard's `CartProvider.tsx`.
 */
export interface CartButtonProps {
    showLabel: boolean;
    label: string;
    showBadge: boolean;
    badgePosition: CartButtonBadgePosition;
    iconSize: CartButtonIconSize;
    iconColor?: string;
    hoverColor?: string;
    badgeBackgroundColor?: string;
    badgeTextColor?: string;
    style: CartButtonStyle;
    /** Injected at render-time by the consumer wrapper. */
    cartCount?: number;
    /** Injected at render-time by the consumer wrapper. */
    onOpenCart?: () => void;
}
//# sourceMappingURL=cartbutton.types.d.ts.map