/**
 * Which blocks belong on which page (E09-T01, D57; E12-T03, D80).
 *
 * One rule for the editor's Add panel, the storefront and the backend. It was
 * copied by hand in three places, and the copies drifted: a block the editor
 * offered was refused elsewhere, and the system themes did not pass the
 * backend's copy. This is the one copy. The registry is built with it:
 * `byPageType`, and `pageTypes` on every block.
 *
 * The categories are those of the registry, named in lower case. A comparison
 * ignores case and blanks, so a caller may pass them as it used to.
 *
 * Three rules are about one block, not a whole category: the product card holds
 * seven blocks of the product category and not the rest, the form fields never
 * sit on a page (a form is one block, `FormEmbed`), and `RelatedProducts` sits
 * on the cart and on the order confirmation too. They are written by name next
 * to the table, so the `pageTypes` of a block in the registry are read from its
 * name as well as from its category.
 */
/** The page types a theme holds, as the platform names them. */
export type ThemePageType = 'HOMEPAGE' | 'PRODUCT_PAGE' | 'COLLECTION_PAGE' | 'CATEGORY_PAGE' | 'STORE_PAGE' | 'CART_PAGE' | 'CHECKOUT_PAGE' | 'ORDER_CONFIRMATION_PAGE' | 'HEADER' | 'FOOTER' | 'PRODUCT_CARD' | 'ACCOUNT_PAGE' | 'PRIVACY_POLICY_PAGE' | 'TERMS_PAGE' | 'CUSTOMER_SERVICE_PAGE';
/**
 * The product blocks a product card holds. The rest of the category needs the
 * page of one product: the description, the reviews, the suggestions.
 */
export declare const PRODUCT_CARD_BLOCKS: readonly string[];
/** Every page type of a theme, in the order above. */
export declare const THEME_PAGE_TYPES: readonly ThemePageType[];
/** The rule, for the registry: each page type of a theme and the categories it holds. */
export declare const PAGE_TYPE_CATEGORIES: Readonly<Record<ThemePageType, readonly string[]>>;
/** Every page type the rule answers for: those of a theme, then those of the editors it replaces. */
export declare const RULE_PAGE_TYPES: readonly string[];
/**
 * The categories a page type holds. Null for a type the rule does not know:
 * the mobile page types keep their own map.
 */
export declare function categoriesForPageType(pageType: string | null | undefined): readonly string[] | null;
/** True when a page type holds a category of blocks. False for a type the rule does not know. */
export declare function isCategoryOnPageType(category: string | null | undefined, pageType: string | null | undefined): boolean;
/** The page types of a theme that hold a category, in the order of `THEME_PAGE_TYPES`. */
export declare function pageTypesOfCategory(category: string | null | undefined): string[];
/**
 * True when a page type holds a block, by its category and by its name. The
 * name is compared as the registry writes it. False for a type the rule does
 * not know.
 */
export declare function isBlockOnPageType(category: string | null | undefined, name: string | null | undefined, pageType: string | null | undefined): boolean;
/** The page types of a theme that hold a block, in the order of `THEME_PAGE_TYPES`. */
export declare function pageTypesOfBlock(category: string | null | undefined, name: string | null | undefined): string[];
//# sourceMappingURL=page-type-scoping.d.ts.map