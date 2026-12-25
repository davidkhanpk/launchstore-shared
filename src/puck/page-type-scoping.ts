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
export type ThemePageType =
  | 'HOMEPAGE'
  | 'PRODUCT_PAGE'
  | 'COLLECTION_PAGE'
  | 'CATEGORY_PAGE'
  | 'STORE_PAGE'
  | 'CART_PAGE'
  | 'CHECKOUT_PAGE'
  | 'ORDER_CONFIRMATION_PAGE'
  | 'HEADER'
  | 'FOOTER'
  | 'PRODUCT_CARD'
  | 'ACCOUNT_PAGE'
  | 'PRIVACY_POLICY_PAGE'
  | 'TERMS_PAGE'
  | 'CUSTOMER_SERVICE_PAGE';

/** The categories every page holds: containers, text, the generic pieces, and the store's own saved blocks. */
const EVERYWHERE: readonly string[] = ['layout', 'content', 'generic', 'custom'];

/**
 * What each page type holds beyond those (D80). A page holds the blocks that
 * need its data and no others: the product blocks on the product page, the
 * listing blocks on a listing, the cart on the cart and the checkout. The
 * home page keeps `form` and the footer gains it: the newsletter and the
 * contact form are the merchant's content, placed by slot (E04-T12).
 */
const BEYOND_EVERYWHERE: Readonly<Record<ThemePageType, readonly string[]>> = {
  HOMEPAGE: ['homepage', 'swiper', 'form'],
  PRODUCT_PAGE: ['product', 'product-image-gallery', 'swiper'],
  COLLECTION_PAGE: ['collection', 'swiper', 'storefront'],
  CATEGORY_PAGE: ['category', 'collection', 'swiper', 'storefront'],
  STORE_PAGE: ['collection', 'swiper', 'storefront'],
  CART_PAGE: ['cart'],
  CHECKOUT_PAGE: ['cart', 'checkout'],
  ORDER_CONFIRMATION_PAGE: ['order'],
  HEADER: ['navigation'],
  FOOTER: ['navigation', 'footer', 'form'],
  PRODUCT_CARD: ['product-image-gallery', 'swiper'],
  ACCOUNT_PAGE: ['account'],
  PRIVACY_POLICY_PAGE: ['form'],
  TERMS_PAGE: ['form'],
  CUSTOMER_SERVICE_PAGE: ['form'],
};

/**
 * The product blocks a product card holds. The rest of the category needs the
 * page of one product: the description, the reviews, the suggestions.
 */
export const PRODUCT_CARD_BLOCKS: readonly string[] = Object.freeze([
  'ProductTitle',
  'ProductPrice',
  'ProductRating',
  'ProductVariantSelector',
  'AddToCart',
  'WishlistButton',
  'StockIndicator',
]);

/** The one block of the form category that sits on a page. The fields belong to the form designer. */
const FORM_BLOCK_ON_PAGES = 'FormEmbed';

/** The page types a block holds beyond what its category allows, by block name. */
const BLOCK_EXCEPTIONS: Readonly<Record<string, readonly ThemePageType[]>> = Object.freeze({
  RelatedProducts: Object.freeze<ThemePageType[]>(['CART_PAGE', 'ORDER_CONFIRMATION_PAGE']),
});

/**
 * The page types of the editors the theme editor replaces. They stay until
 * E10 removes those editors, and they read the rule from here too.
 */
const OLD_PAGE_TYPES: Readonly<Record<string, readonly string[]>> = {
  HOME_PAGE: ['homepage', 'swiper', 'form'],
  CUSTOM: ['homepage', 'swiper', 'form'],
  SIDEBAR: ['navigation', 'footer', 'content'],
};

const frozen = (categories: readonly string[]): readonly string[] => Object.freeze(categories.slice());

/** Every page type of a theme, in the order above. */
export const THEME_PAGE_TYPES: readonly ThemePageType[] = Object.freeze(Object.keys(BEYOND_EVERYWHERE)) as readonly ThemePageType[];

/** The rule, for the registry: each page type of a theme and the categories it holds. */
export const PAGE_TYPE_CATEGORIES: Readonly<Record<ThemePageType, readonly string[]>> = Object.freeze(
  Object.fromEntries(
    THEME_PAGE_TYPES.map((pageType) => [pageType, frozen([...EVERYWHERE, ...BEYOND_EVERYWHERE[pageType]])]),
  ) as Record<ThemePageType, readonly string[]>,
);

/** The rule by page type in upper case, the old page types included. */
const RULE: Readonly<Record<string, readonly string[]>> = Object.freeze({
  ...PAGE_TYPE_CATEGORIES,
  ...Object.fromEntries(Object.entries(OLD_PAGE_TYPES).map(([pageType, beyond]) => [pageType, frozen([...EVERYWHERE, ...beyond])])),
});

const normalize = (value: string | null | undefined): string => (value ?? '').trim().toLowerCase();

/** Every page type the rule answers for: those of a theme, then those of the editors it replaces. */
export const RULE_PAGE_TYPES: readonly string[] = Object.freeze(Object.keys(RULE));

/**
 * The categories a page type holds. Null for a type the rule does not know:
 * the mobile page types keep their own map.
 */
export function categoriesForPageType(pageType: string | null | undefined): readonly string[] | null {
  return RULE[normalize(pageType).toUpperCase()] ?? null;
}

/** True when a page type holds a category of blocks. False for a type the rule does not know. */
export function isCategoryOnPageType(category: string | null | undefined, pageType: string | null | undefined): boolean {
  return categoriesForPageType(pageType)?.includes(normalize(category)) ?? false;
}

/** The page types of a theme that hold a category, in the order of `THEME_PAGE_TYPES`. */
export function pageTypesOfCategory(category: string | null | undefined): string[] {
  const wanted = normalize(category);
  return THEME_PAGE_TYPES.filter((pageType) => PAGE_TYPE_CATEGORIES[pageType].includes(wanted));
}

/**
 * True when a page type holds a block, by its category and by its name. The
 * name is compared as the registry writes it. False for a type the rule does
 * not know.
 */
export function isBlockOnPageType(
  category: string | null | undefined,
  name: string | null | undefined,
  pageType: string | null | undefined,
): boolean {
  const type = normalize(pageType).toUpperCase();
  const block = (name ?? '').trim();
  const cat = normalize(category);
  const categories = RULE[type];
  if (!categories) return false;
  if (cat === 'form' && block !== FORM_BLOCK_ON_PAGES) return false;
  if (categories.includes(cat)) return true;
  if (BLOCK_EXCEPTIONS[block]?.some((excepted) => excepted === type)) return true;
  return type === 'PRODUCT_CARD' && cat === 'product' && PRODUCT_CARD_BLOCKS.includes(block);
}

/** The page types of a theme that hold a block, in the order of `THEME_PAGE_TYPES`. */
export function pageTypesOfBlock(category: string | null | undefined, name: string | null | undefined): string[] {
  return THEME_PAGE_TYPES.filter((pageType) => isBlockOnPageType(category, name, pageType));
}
