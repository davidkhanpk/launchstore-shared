import React, { useEffect, useState } from 'react';
import type { ComponentConfig } from '@puckeditor/core';
import type {
  ProductVariantSelectorProps, VariantSelectorStyle,
  SelectedOptions, SetSelectedOptions, SetSelectedVariant,
  ProductVariantSelectorVariantLike,
} from './productvariantselector.types';
import type { ProductData, ProductDataOption } from '../ProductData';
import {
} from '../../../design-system';

const MARGIN_OPTS = (prefix: string) => [
  { label: 'None', value: `${prefix}-0` },
  { label: 'Small', value: `${prefix}-2` },
  { label: 'Medium', value: `${prefix}-4` },
  { label: 'Large', value: `${prefix}-6` },
  { label: 'Extra Large', value: `${prefix}-8` },
];

// ── All flat fields ─────────────────────────────────────────────────────────

const allFields = {
  selectorStyle: {
    type: 'select' as const, label: 'Selector Style',
    options: [
      { label: 'Dropdown', value: 'dropdown' },
      { label: 'Buttons', value: 'buttons' },
      { label: 'Color Swatches', value: 'color-swatches' },
    ],
  },
  showLabels: {
    type: 'radio' as const, label: 'Show Option Labels',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  marginTop: { type: 'select' as const, label: 'Margin Top', options: MARGIN_OPTS('mt') },
  marginBottom: { type: 'select' as const, label: 'Margin Bottom', options: MARGIN_OPTS('mb') },
  marginLeft: { type: 'select' as const, label: 'Margin Left', options: MARGIN_OPTS('ml').slice(0, 4) },
  marginRight: { type: 'select' as const, label: 'Margin Right', options: MARGIN_OPTS('mr').slice(0, 4) },
  paddingX: { type: 'select' as const, label: 'Padding Horizontal', options: MARGIN_OPTS('px') },
  paddingY: { type: 'select' as const, label: 'Padding Vertical', options: MARGIN_OPTS('py') },
};

const renderOptionRow = (option: ProductDataOption, selectorStyle: VariantSelectorStyle, showLabels: boolean, selected: string | undefined, onChange: (val: string) => void) => {
  if (selectorStyle === 'dropdown') {
    return (
      <div key={option.id} className="mb-4">
        {showLabels && <label className="block text-sm font-medium text-gray-700 mb-2">{option.title}</label>}
        <select
          value={selected || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {(option.values || []).map((v) => (
            <option key={v.id} value={v.value}>{v.value}</option>
          ))}
        </select>
      </div>
    );
  }
  if (selectorStyle === 'buttons') {
    return (
      <div key={option.id} className="mb-4">
        {showLabels && <label className="block text-sm font-medium text-gray-700 mb-2">{option.title}</label>}
        <div className="flex flex-wrap gap-2">
          {(option.values || []).map((v) => {
            const isSelected = selected === v.value;
            return (
              <button
                key={v.id} type="button"
                onClick={() => onChange(v.value)}
                className={`px-4 py-2 border rounded-md transition-colors ${isSelected ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300 hover:border-gray-400'}`}
              >
                {v.value}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  // color-swatches
  return (
    <div key={option.id} className="mb-4">
      {showLabels && <label className="block text-sm font-medium text-gray-700 mb-2">{option.title}</label>}
      <div className="flex flex-wrap gap-2">
        {(option.values || []).map((v) => {
          const isSelected = selected === v.id;
          const colorValue = v.metadata?.color || v.value.toLowerCase();
          return (
            <button
              key={v.id} type="button" title={v.value}
              onClick={() => onChange(v.id)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'}`}
              style={{ backgroundColor: colorValue }}
            />
          );
        })}
      </div>
    </div>
  );
};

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

export const ProductVariantSelector: ComponentConfig<ProductVariantSelectorWithState> = {
  label: 'Product Variant Selector',
  fields: allFields as any,
  defaultProps: {
    selectorStyle: 'buttons', showLabels: true,
    marginTop: 'mt-4', marginBottom: 'mb-4', marginLeft: 'ml-0', marginRight: 'mr-0',
    paddingX: 'px-0', paddingY: 'py-0',
  },
  render: (rawProps: any) => {
    const {
      selectorStyle = 'buttons', showLabels, marginTop, marginBottom,
      marginLeft, marginRight, paddingX, paddingY,
      product, selectedOptions: externalOpts, setSelectedOptions: externalSetOpts,
      setSelectedVariant: externalSetVariant, autoSelect = true,
    } = rawProps as ProductVariantSelectorWithState;

    const controlled = externalOpts !== undefined && typeof externalSetOpts === 'function';
    const [localOpts, setLocalOpts] = useState<SelectedOptions>({});
    const selectedOptions = controlled ? (externalOpts as SelectedOptions) : localOpts;
    const setOptions: SetSelectedOptions = controlled ? (externalSetOpts as SetSelectedOptions) : setLocalOpts;

    const variants = product?.variants || [];
    const options = product?.options || [];

    // Initialize selection when options become available and nothing is
    // selected yet. Runs in BOTH controlled and uncontrolled modes, and
    // RE-RUNS whenever options.length changes (e.g. when the product loads
    // asynchronously after the selector mounts, or when the user navigates
    // to a different product).
    // NOTE: all hooks run before the auto-hide early return below — early
    // returns above the hooks would change the hook count between renders
    // (React "rendered more hooks" error) when data arrives async.
    useEffect(() => {
      if (autoSelect && options.length > 0 && Object.keys(selectedOptions).length === 0) {
        const init: SelectedOptions = {};
        options.forEach((opt) => {
          if (opt.values && opt.values.length > 0) init[opt.id] = opt.values[0].value;
        });
        setOptions(init);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [options.length, autoSelect]);

    // Find matching variant when options change. For products with no
    // selectable options this resolves to no match and writes null —
    // consumers (AddToCart, StockIndicator) then fall back to the first
    // (default) variant.
    useEffect(() => {
      if (Object.keys(selectedOptions).length === options.length) {
        const match = variants.find((variant) =>
          variant.options?.every((vo) => {
            const oid = vo.option_id; const v = vo.value; return oid && v && selectedOptions[oid] === v;
          })
        );
        if (externalSetVariant && match) {
          externalSetVariant({
            id: match.id, sku: match.sku ?? undefined,
            inventory_quantity: match.inventory_quantity ?? null,
            options: match.options,
          });
        } else if (externalSetVariant) {
          externalSetVariant(null);
        }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedOptions]);

    // Auto-hide when there is no meaningful choice: fewer than 2 variants
    // (single "Default Variant" products) or every option has at most one
    // value. AddToCart resolves the default variant on its own, so nothing
    // is lost. Empty div keeps the selection outline in the Puck editor.
    const hasChoice = variants.length > 1 && options.some((opt) => (opt.values || []).length > 1);
    if (!hasChoice) {
      return <div />;
    }

    const sty = (selectorStyle as VariantSelectorStyle) || 'buttons';

    return (
      <div className={`space-y-4 ${marginTop || ''} ${marginBottom || ''} ${marginLeft || ''} ${marginRight || ''} ${paddingX || ''} ${paddingY || ''}`}>
        {options.map((opt) => renderOptionRow(opt, sty, !!showLabels, selectedOptions[opt.id], (val) => setOptions({ ...selectedOptions, [opt.id]: val })))}
      </div>
    );
  },
};

export default ProductVariantSelector;
