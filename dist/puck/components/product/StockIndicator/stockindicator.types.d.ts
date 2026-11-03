export type { ProductData, ProductDataVariant } from '../ProductData';
export type StockIndicatorStyle = 'default' | 'badge' | 'minimal';
export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock' | 'backorder' | 'pre-order';
export type StockQuantityDisplay = 'always' | 'low-stock' | 'never';
export interface StockIndicatorProps {
    showIcon: boolean;
    showText: boolean;
    /** When the available count is shown: at all times, only in the
     * low-stock state (urgency), or never (status text only). */
    quantityDisplay: StockQuantityDisplay;
    lowStockThreshold: number;
    style: StockIndicatorStyle;
}
export interface StockIndicatorResolved {
    status: StockStatus;
    text: string;
    iconColor: string;
    bgColor?: string;
    borderColor?: string;
    quantity: number;
    isPreOrder: boolean;
}
/**
 * Evaluate stock status for a product.
 *
 * Evaluates the SELECTED variant if provided, else the first variant
 * (matching the AddToCart wrapper's behavior). No longer sums all variants.
 */
export declare const evaluateStock: (product: import("../ProductData").ProductData | null | undefined, threshold: number, selectedVariantId?: string) => StockIndicatorResolved;
//# sourceMappingURL=stockindicator.types.d.ts.map