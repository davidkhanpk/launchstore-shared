import React from 'react';
import type { ComponentConfig } from '@puckeditor/core';
import type { StockIndicatorProps, StockIndicatorStyle, StockStatus } from './stockindicator.types';
import { evaluateStock } from './stockindicator.types';
import {
} from '../../../design-system';

const StockIcon = ({ status, size = 20 }: { status: StockStatus; size?: number }) => {
  if (status === 'in-stock') return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
  );
  if (status === 'low-stock') return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
  );
  if (status === 'out-of-stock') return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
  );
  // backorder + pre-order: waiting semantics
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
  );
};
import type { ProductData } from '../ProductData';

export interface StockIndicatorWithProduct extends StockIndicatorProps {
  product?: ProductData | null;
  /** Id of the currently selected variant (consumer-injected). Falls back
   * to the product's first variant when absent. */
  selectedVariantId?: string | null;
}

// ── All flat fields ─────────────────────────────────────────────────────────

const allFields = {
  showIcon: {
    type: 'radio' as const, label: 'Show Icon',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  showText: {
    type: 'radio' as const, label: 'Show Text',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  quantityDisplay: {
    type: 'select' as const, label: 'Show Quantity Available',
    options: [
      { label: 'Only When Low Stock', value: 'low-stock' },
      { label: 'Always', value: 'always' },
      { label: 'Never', value: 'never' },
    ],
  },
  lowStockThreshold: { type: 'number' as const, label: 'Low Stock Threshold' },
  style: {
    type: 'select' as const, label: 'Style',
    options: [{ label: 'Default', value: 'default' }, { label: 'Badge', value: 'badge' }, { label: 'Minimal', value: 'minimal' }],
  },
};

export const StockIndicator: ComponentConfig<StockIndicatorWithProduct> = {
  label: 'Stock Indicator',
  fields: allFields as any,
  defaultProps: {
    showIcon: true, showText: true, quantityDisplay: 'low-stock',
    lowStockThreshold: 10, style: 'default',
  } as StockIndicatorProps,
  render: (rawProps: any) => {
    const { showIcon, showText, quantityDisplay = 'low-stock', lowStockThreshold = 10, style = 'default', product, selectedVariantId } = rawProps as StockIndicatorWithProduct;
    if (!product) return <></>;

    const resolved = evaluateStock(product, lowStockThreshold, selectedVariantId ?? undefined);
    const sty = (style as StockIndicatorStyle) || 'default';

    // Count visibility per the owner's display mode. Never shows for
    // qty 0 (out-of-stock/backorder/untracked) — "(0 available)" is noise.
    const countableStatus = resolved.status === 'in-stock' || resolved.status === 'low-stock';
    const showCount =
      !resolved.isPreOrder &&
      resolved.quantity > 0 &&
      countableStatus &&
      (quantityDisplay === 'always' || (quantityDisplay === 'low-stock' && resolved.status === 'low-stock'));
    const countLabel = resolved.status === 'low-stock'
      ? `(only ${resolved.quantity} left)`
      : `(${resolved.quantity} available)`;

    if (sty === 'badge') {
      return (
        <span className={`stock-indicator inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${resolved.iconColor} ${resolved.bgColor}`}>
          {showIcon && <span className="flex-shrink-0"><StockIcon status={resolved.status} /></span>}
          {showText && <span>{resolved.text}</span>}
          {showCount && (
            <span>• {countLabel}</span>
          )}
        </span>
      );
    }
    if (sty === 'minimal') {
      return (
        <div className={`stock-indicator flex items-center gap-2 text-sm ${resolved.iconColor}`}>
          {showIcon && <span className="flex-shrink-0"><StockIcon status={resolved.status} /></span>}
          {showText && <span className="font-medium">{resolved.text}</span>}
          {showCount && (
            <span className="text-xs opacity-75">{countLabel}</span>
          )}
        </div>
      );
    }
    // default
    return (
      <div className={`stock-indicator flex items-center gap-2 ${resolved.iconColor} ${resolved.bgColor} ${resolved.borderColor} p-3 rounded-lg border`}>
        {showIcon && <span className="flex-shrink-0"><StockIcon status={resolved.status} /></span>}
        <div className="flex-1">
          {showText && <span className="font-medium text-sm">{resolved.text}</span>}
          {showCount && (
            <span className="text-xs ml-2">{countLabel}</span>
          )}
        </div>
      </div>
    );
  },
};

export default StockIndicator;
