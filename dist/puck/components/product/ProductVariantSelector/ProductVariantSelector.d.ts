import type { ComponentConfig } from '@puckeditor/core';
import type { ProductVariantSelectorProps, SelectedOptions, SetSelectedOptions, SetSelectedVariant, ProductVariantSelectorVariantLike } from './productvariantselector.types';
import type { ProductData } from '../ProductData';
export interface ProductVariantSelectorWithState extends ProductVariantSelectorProps {
    product?: ProductData | null;
    selectedOptions?: SelectedOptions;
    setSelectedOptions?: SetSelectedOptions;
    selectedVariant?: ProductVariantSelectorVariantLike | null;
    setSelectedVariant?: SetSelectedVariant;
    /** Seed the first value of each option on load (default true). Cards pass
     * false so nothing is selected until the shopper picks — the card button
     * then shows "View Options" until an explicit choice is made. */
    autoSelect?: boolean;
}
export declare const ProductVariantSelector: ComponentConfig<ProductVariantSelectorWithState>;
export default ProductVariantSelector;
//# sourceMappingURL=ProductVariantSelector.d.ts.map