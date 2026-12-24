/**
 * Which blocks belong on which page (E09-T01, D57).
 *
 * One rule for the editor's Add panel, the storefront and the backend. It was
 * copied by hand in three places, and the copies drifted: a block the editor
 * offered was refused elsewhere, and the four system themes did not pass the
 * backend's copy. This is the one copy. The registry is built with it:
 * `byPageType`, and `pageTypes` on every block.
 *
 * The categories are those of the registry, named in lower case. A comparison
 * ignores case and blanks, so a caller may pass them as it used to.
 */
/** The categories every page holds: containers, text, the generic pieces, and the store's own saved blocks. */
const EVERYWHERE = ['layout', 'content', 'generic', 'custom'];
/**
 * What each page holds beyond those. The four system themes were read to
 * write it: a block they put on a page is allowed there. So the filter and
 * the pagination of a listing (`storefront`) are allowed where a listing is,
 * the image gallery (`swiper`) in the product card, and the trust badges and
 * other pieces of the home page (`homepage`) where the themes put them.
 */
const BEYOND_EVERYWHERE = {
    HOMEPAGE: ['homepage', 'swiper', 'form'],
    PRODUCT_PAGE: ['product', 'product-image-gallery', 'swiper', 'homepage'],
    COLLECTION_PAGE: ['collection', 'swiper', 'storefront', 'product', 'homepage'],
    CATEGORY_PAGE: ['category', 'collection', 'swiper', 'homepage'],
    STORE_PAGE: ['collection', 'swiper', 'storefront'],
    CART_PAGE: ['cart', 'product', 'homepage'],
    CHECKOUT_PAGE: ['cart', 'checkout'],
    ORDER_CONFIRMATION_PAGE: ['order', 'product', 'homepage'],
    HEADER: ['navigation'],
    FOOTER: ['navigation', 'footer', 'content', 'homepage'],
    PRODUCT_CARD: ['product', 'product-image-gallery', 'swiper'],
    ACCOUNT_PAGE: ['account'],
    PRIVACY_POLICY_PAGE: ['form'],
    TERMS_PAGE: ['form'],
    CUSTOMER_SERVICE_PAGE: ['homepage', 'form'],
};
/**
 * The page types of the editors the theme editor replaces. They stay until
 * E10 removes those editors, and they read the rule from here too.
 */
const OLD_PAGE_TYPES = {
    HOME_PAGE: ['homepage', 'swiper', 'form'],
    CUSTOM: ['homepage', 'swiper', 'form'],
    SIDEBAR: ['navigation', 'footer', 'content'],
};
const frozen = (categories) => Object.freeze(categories.slice());
/** Every page type of a theme, in the order above. */
export const THEME_PAGE_TYPES = Object.freeze(Object.keys(BEYOND_EVERYWHERE));
/** The rule, for the registry: each page type of a theme and the categories it holds. */
export const PAGE_TYPE_CATEGORIES = Object.freeze(Object.fromEntries(THEME_PAGE_TYPES.map((pageType) => [pageType, frozen([...EVERYWHERE, ...BEYOND_EVERYWHERE[pageType]])])));
/** The rule by page type in upper case, the old page types included. */
const RULE = Object.freeze({
    ...PAGE_TYPE_CATEGORIES,
    ...Object.fromEntries(Object.entries(OLD_PAGE_TYPES).map(([pageType, beyond]) => [pageType, frozen([...EVERYWHERE, ...beyond])])),
});
const normalize = (value) => (value ?? '').trim().toLowerCase();
/** Every page type the rule answers for: those of a theme, then those of the editors it replaces. */
export const RULE_PAGE_TYPES = Object.freeze(Object.keys(RULE));
/**
 * The categories a page type holds. Null for a type the rule does not know:
 * the mobile page types keep their own map.
 */
export function categoriesForPageType(pageType) {
    return RULE[normalize(pageType).toUpperCase()] ?? null;
}
/** True when a page type holds a category of blocks. False for a type the rule does not know. */
export function isCategoryOnPageType(category, pageType) {
    return categoriesForPageType(pageType)?.includes(normalize(category)) ?? false;
}
/** The page types of a theme that hold a category, in the order of `THEME_PAGE_TYPES`. */
export function pageTypesOfCategory(category) {
    const wanted = normalize(category);
    return THEME_PAGE_TYPES.filter((pageType) => PAGE_TYPE_CATEGORIES[pageType].includes(wanted));
}
//# sourceMappingURL=page-type-scoping.js.map