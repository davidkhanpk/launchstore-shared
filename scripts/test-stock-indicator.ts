/**
 * Stock UX smoke test (SSR).
 *
 * Asserts the canonical stock matrix across StockIndicator, the variant
 * selector's auto-hide rule, and AddToCart's disabled/label state:
 *
 *   variant fixture        | indicator            | button
 *   -----------------------+----------------------+--------------
 *   tracked, qty 50        | In Stock             | enabled
 *   tracked, qty 3 (low)   | Low Stock (only 3..) | enabled
 *   tracked, 0, no BO      | Out of Stock         | disabled
 *   tracked, 0, backorder  | Available on backorder | enabled
 *   untracked              | In Stock (no count)  | enabled
 *
 * Run via esbuild:
 *   npx esbuild scripts/test-stock-indicator.ts --bundle --platform=node --format=cjs --loader:.css=empty --outfile=node_modules/.tmp/stock-test.cjs && node node_modules/.tmp/stock-test.cjs
 */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StockIndicator } from '../src/puck/components/product/StockIndicator/StockIndicator';
import { evaluateStock } from '../src/puck/components/product/StockIndicator/stockindicator.types';
import { ProductVariantSelector } from '../src/puck/components/product/ProductVariantSelector/ProductVariantSelector';
import { AddToCart } from '../src/puck/components/product/AddToCart/AddToCart';
import type { ProductData } from '../src/puck/components/product/ProductData';

const product = (variants: any[]): ProductData => ({
  id: 'p1',
  title: 'Test Product',
  variants,
} as ProductData);

const FIXTURES: any = {
  v_instock: { id: 'v1', inventory_quantity: 50, manage_inventory: true, allow_backorder: false },
  v_low: { id: 'v2', inventory_quantity: 3, manage_inventory: true, allow_backorder: false },
  v_out: { id: 'v3', inventory_quantity: 0, manage_inventory: true, allow_backorder: false },
  v_backorder: { id: 'v4', inventory_quantity: 0, manage_inventory: true, allow_backorder: true },
  v_untracked: { id: 'v5', inventory_quantity: 0, manage_inventory: false, allow_backorder: false },
};

let failures = 0;
const check = (name: string, cond: boolean) => {
  if (cond) console.log(`PASS ${name}`);
  else { failures++; console.log(`FAIL ${name}`); }
};

// ── 1. evaluateStock matrix ────────────────────────────────────────────────
const p = product(Object.values(FIXTURES));
const expect: Record<string, { status: string; text: string; quantity?: number }> = {
  v1: { status: 'in-stock', text: 'In Stock', quantity: 50 },
  v2: { status: 'low-stock', text: 'Low Stock', quantity: 3 },
  v3: { status: 'out-of-stock', text: 'Out of Stock' },
  v4: { status: 'backorder', text: 'Available on backorder' },
  v5: { status: 'in-stock', text: 'In Stock', quantity: 0 },
};
for (const [id, exp] of Object.entries(expect)) {
  const r = evaluateStock(p as any, 10, id);
  check(`evaluateStock ${id} → ${exp.status}`, r.status === exp.status && r.text === exp.text && (exp.quantity === undefined || r.quantity === exp.quantity));
}
// Unselected → first variant
check('evaluateStock (no selection) → variants[0]', evaluateStock(p as any, 10).status === 'in-stock');

// ── 2. StockIndicator renders per quantityDisplay mode ────────────────────
const renderIndicator = (extra: any) => renderToStaticMarkup(
  React.createElement(StockIndicator.render, { ...StockIndicator.defaultProps, product: p, ...extra } as any)
);
const lowOnly = renderIndicator({ selectedVariantId: 'v2' });
check('low-stock + low-stock mode shows "(only 3 left)"', lowOnly.includes('(only 3 left)'));
const inStockLowOnly = renderIndicator({ selectedVariantId: 'v1' });
check('in-stock + low-stock default hides count', !inStockLowOnly.includes('available'));
const inStockAlways = renderIndicator({ selectedVariantId: 'v1', quantityDisplay: 'always' });
check('in-stock + always mode shows "(50 available)"', inStockAlways.includes('(50 available)'));
const never = renderIndicator({ selectedVariantId: 'v2', quantityDisplay: 'never' });
check('never mode hides count entirely', !never.includes('(only') && !never.includes('available)'));
const backorderHtml = renderIndicator({ selectedVariantId: 'v4' });
check('backorder renders "Available on backorder"', backorderHtml.includes('Available on backorder'));
const outHtml = renderIndicator({ selectedVariantId: 'v3' });
check('out-of-stock renders red text', outHtml.includes('Out of Stock') && outHtml.includes('text-red-600'));

// ── 3. Variant selector auto-hide ─────────────────────────────────────────
const renderPvs = (pv: any) => renderToStaticMarkup(
  React.createElement(ProductVariantSelector.render, { ...ProductVariantSelector.defaultProps, ...pv } as any)
);
check('PVS hidden: single variant, no options', renderPvs({ product: product([FIXTURES.v_instock]) }) === '<div></div>');
check(
  'PVS hidden: single variant with single-value option ("Default Title" leak)',
  renderPvs({
    product: {
      ...product([FIXTURES.v_instock]),
      options: [{ id: 'o1', title: 'Title', values: [{ id: 'ov1', value: 'Default Title' }] }],
    } as any,
  }) === '<div></div>'
);
const multiHtml = renderPvs({
  product: {
    ...product([FIXTURES.v_instock, FIXTURES.v_low]),
    options: [{ id: 'o1', title: 'Size', values: [{ id: 'ov1', value: 'S' }, { id: 'ov2', value: 'M' }] }],
  } as any,
});
check('PVS visible: 2 variants with 2-value option', multiHtml.includes('S') && multiHtml.includes('M'));
check('PVS no stock display anymore', !multiHtml.includes('In stock') && !multiHtml.includes('available'));

// ── 4. AddToCart button state ─────────────────────────────────────────────
const renderBtn = (inStock: boolean) => renderToStaticMarkup(
  React.createElement(AddToCart.render, {
    ...(AddToCart as any).defaultProps,
    selectedVariantId: 'v1', quantity: 1, inStock, onAdd: async () => {},
  } as any)
);
// The class list legitimately contains `disabled:opacity-50` etc., so the
// assertion must match the HTML *attribute* (followed by space/=/tag end),
// not the substring "disabled".
const hasDisabledAttr = (html: string) => /disabled(="")?(?=[\s>])/.test(html);
const disabledBtn = renderBtn(false);
check('AddToCart disabled + "Out of Stock" when !inStock', disabledBtn.includes('Out of Stock') && hasDisabledAttr(disabledBtn));
const enabledBtn = renderBtn(true);
check('AddToCart enabled + "Add to Cart" when inStock', enabledBtn.includes('Add to Cart') && !hasDisabledAttr(enabledBtn));

// Field config sanity: old props gone, new prop present
check('StockIndicator fields: quantityDisplay, no showQuantity',
  Object.keys((StockIndicator as any).fields).includes('quantityDisplay') &&
  !Object.keys((StockIndicator as any).fields).includes('showQuantity'));
check('PVS fields: no showStock', !Object.keys((ProductVariantSelector as any).fields).includes('showStock'));

// ── 5. Card mode "View Options" link ───────────────────────────────────────
const viewOptionsHtml = renderToStaticMarkup(
  React.createElement(AddToCart.render, {
    ...(AddToCart as any).defaultProps,
    selectedVariantId: 'v1', quantity: 1, inStock: true, onAdd: async () => {},
    viewOptionsHref: '/products/test-handle',
  } as any)
);
check('AddToCart renders View Options link when viewOptionsHref set',
  viewOptionsHtml.includes('<a') &&
  viewOptionsHtml.includes('href="/products/test-handle"') &&
  viewOptionsHtml.includes('View Options') &&
  !/<button/.test(viewOptionsHtml));
const customLabelHtml = renderToStaticMarkup(
  React.createElement(AddToCart.render, {
    ...(AddToCart as any).defaultProps,
    selectedVariantId: 'v1', quantity: 1, inStock: true, onAdd: async () => {},
    viewOptionsHref: '/products/x', viewOptionsText: 'See Sizes',
  } as any)
);
check('AddToCart View Options label is merchant-controlled', customLabelHtml.includes('See Sizes'));

if (failures) { console.log(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll stock UX checks passed.');
