'use client';

import React from 'react';
import type { ComponentConfig, Field } from '@puckeditor/core';
import { resolveColor } from '../../../../theme/resolveColor';
import {
  SectionShell,
  sharedBackgroundFields,
  sharedSectionLayoutFields,
  RADIUS_OPTIONS,
} from '../../../design-system';
import type { TrustBadgesProps, TrustBadgeItem } from './trustbadges.types';
import { OutlineIcon } from '../../../design-system/OutlineIcon';

// The names are those the badges stored while the icons were emoji (E05, open item 5).
// The labels name the picture only: what a badge promises is the merchant's to write (E12-T03).
const ICON_OPTIONS = [
  { label: 'Truck', value: 'truck' },
  { label: 'Lock', value: 'lock' },
  { label: 'Return', value: 'return' },
  { label: 'Star', value: 'star' },
  { label: 'Card', value: 'card' },
  { label: 'Package', value: 'package' },
  { label: 'Check', value: 'check' },
  { label: 'Chat', value: 'chat' },
  { label: 'Globe', value: 'globe' },
  { label: 'Lightning', value: 'lightning' },
  { label: 'Shield', value: 'shield' },
  { label: 'Refresh', value: 'refresh' },
  { label: 'Support', value: 'support' },
];

// Static lookup for responsive column classes so Tailwind can see them
// at build time (dynamic `md:grid-cols-${n}` template literals are purged).
const COLS: Record<string, string> = {
  '2': 'md:grid-cols-2',
  '3': 'md:grid-cols-3',
  '4': 'md:grid-cols-4',
  '5': 'md:grid-cols-5',
};

// Static lookups so Tailwind can see the classes at build time.
const RADIUS_CLASSES: Record<string, string> = {
  none: 'rounded-none', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg',
  xl: 'rounded-xl', full: 'rounded-full',
};
const TEXT_ALIGN_CLASSES: Record<string, string> = {
  left: 'text-left', center: 'text-center', right: 'text-right',
};

// ── Badges array field (custom render — Puck array field) ───────────────────
// Sub-field schema mirrors the original BADGES_ARRAY_FIELDS.

const BADGES_ARRAY_FIELDS = {
  icon: { type: 'select' as const, label: 'Icon', options: ICON_OPTIONS },
  title: { type: 'text' as const, label: 'Title' },
  description: { type: 'text' as const, label: 'Description' },
  iconColor: { type: 'text' as const, label: 'Icon Color' },
  link: { type: 'text' as const, label: 'Link' },
  linkText: { type: 'text' as const, label: 'Link Text' },
} as any;

/**
 * Custom array field renderer for `badges`. Puck's ArrayField widget is the
 * ideal UI but its React component isn't exported from `@puckeditor/core` in
 * all builds, so this minimal list editor covers add/remove/edit. The
 * frontend editor may still override this field with a richer widget.
 */
function renderBadgesArray({ value, onChange }: { value: any; onChange: (v: any) => void }) {
  const items: TrustBadgeItem[] = Array.isArray(value) ? value : [];

  const update = (index: number, key: keyof TrustBadgeItem, v: any) => {
    const next = items.map((it, i) => (i === index ? { ...it, [key]: v } : it));
    onChange(next);
  };
  const remove = (index: number) => onChange(items.filter((_, i) => i !== index));
  const add = () =>
    onChange([
      ...items,
      { id: String(Date.now()), icon: 'star', title: 'New Badge', description: '', iconColor: 'brand.accent' },
    ]);

  return (
    <div style={{ marginBottom: '12px' }}>
      <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '4px', color: '#374151' }}>
        Badges
      </label>
      {items.map((item, index) => (
        <div key={item.id || index} style={{ border: '1px solid #e5e7eb', borderRadius: '6px', padding: '8px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280' }}>Badge {index + 1}</span>
            <button type="button" onClick={() => remove(index)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '12px' }}>Remove</button>
          </div>
          <select
            value={item.icon || ''}
            onChange={(e) => update(index, 'icon', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' }}
          >
            {ICON_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
          <input
            type="text" placeholder="Title" value={item.title || ''}
            onChange={(e) => update(index, 'title', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' }}
          />
          <input
            type="text" placeholder="Description" value={item.description || ''}
            onChange={(e) => update(index, 'description', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' }}
          />
          <input
            type="text" placeholder="Icon Color" value={item.iconColor || ''}
            onChange={(e) => update(index, 'iconColor', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' }}
          />
          <input
            type="text" placeholder="Link (a page of the store, such as /track-order)" value={item.link || ''}
            onChange={(e) => update(index, 'link', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' }}
          />
          <input
            type="text" placeholder="Link Text" value={item.linkText || ''}
            onChange={(e) => update(index, 'linkText', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
          />
        </div>
      ))}
      <button type="button" onClick={add} style={{ padding: '6px 12px', border: '1px dashed #9ca3af', borderRadius: '6px', background: '#f9fafb', cursor: 'pointer', fontSize: '13px', width: '100%' }}>+ Add Badge</button>
    </div>
  );
}

// ── Content fields ──────────────────────────────────────────────────────────

const contentFields = {
  title: { type: 'text' as const, label: 'Title' },
  subtitle: { type: 'text' as const, label: 'Subtitle' },
  badges: { type: 'custom' as const, label: '', render: renderBadgesArray, arrayFields: BADGES_ARRAY_FIELDS } as Field,
};

// ── Layout fields ───────────────────────────────────────────────────────────

const layoutFields = {
  layout: {
    type: 'select' as const, label: 'Layout',
    options: [
      { label: 'Horizontal', value: 'horizontal' },
      { label: 'Grid', value: 'grid' },
      { label: 'Stacked', value: 'stacked' },
    ],
  },
  columns: {
    type: 'select' as const, label: 'Columns',
    options: [
      { label: '2', value: '2' },
      { label: '3', value: '3' },
      { label: '4', value: '4' },
      { label: '5', value: '5' },
    ],
  },
  showBorder: {
    type: 'radio' as const, label: 'Show Border',
    options: [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ],
  },
};

// ── Color fields ────────────────────────────────────────────────────────────

const colorFields = {
  backgroundColor: { type: 'text' as const, label: 'Background Color (hex or theme token)' },
  textColor: { type: 'text' as const, label: 'Text Color (hex or theme token)' },
  borderRadius: { type: 'select' as const, label: 'Border Radius', options: RADIUS_OPTIONS },
};

// ── All flat fields ─────────────────────────────────────────────────────────

const allFields = {
  ...contentFields,
  ...layoutFields,
  ...colorFields,
  ...sharedBackgroundFields,
  ...sharedSectionLayoutFields,
};

// ── Component ───────────────────────────────────────────────────────────────

export const TrustBadges: ComponentConfig<TrustBadgesProps> = {
  label: 'Trust Badges',
  fields: allFields as any,
  // Three statements that hold for every store, with no promise about shipping or returns:
  // those are the merchant's to make (E12-T03, D88).
  defaultProps: {
    title: '',
    subtitle: '',
    layout: 'horizontal',
    columns: '3',
    badges: [
      { id: '1', icon: 'lock', title: 'Secure checkout', description: 'Your order is placed over an encrypted connection.', iconColor: 'brand.accent' },
      { id: '2', icon: 'package', title: 'Order tracking', description: 'Follow your order from your account or with your order number.', iconColor: 'brand.accent', link: '/track-order', linkText: 'Track an order' },
      { id: '3', icon: 'chat', title: 'Customer support', description: 'Questions about a product or an order? Write to us.', iconColor: 'brand.accent', link: '/customer-service', linkText: 'Contact us' },
    ],
    backgroundColor: 'ui.background',
    textColor: 'text.primary',
    showBorder: true,
    borderRadius: 'none',

    // Background (shared section control model)
    backgroundScheme: '',
    backgroundImage: '',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    overlayColor: '',
    overlayOpacity: '0',
    gradientFrom: '',
    gradientTo: '',

    // Section layout (shared)
    density: 'comfortable',
    contentWidth: 'wide',
    contentAlign: 'center',
    verticalAlign: 'top',
    minHeight: '',
  } as TrustBadgesProps,
  render: ({
    title, subtitle, layout, columns, badges, backgroundColor,
    textColor, showBorder, borderRadius,
    backgroundScheme, backgroundImage, backgroundSize, backgroundPosition,
    overlayColor, overlayOpacity, gradientFrom, gradientTo,
    density, contentWidth, contentAlign, verticalAlign, minHeight,
  }) => {
    // When a scheme is active its text color flows from SectionShell; the
    // explicit textColor prop only applies on plain/gradient backgrounds.
    const fg = backgroundScheme ? undefined : (resolveColor(textColor) || textColor);
    const fgStyle = fg ? { color: fg } : undefined;

    return (
      <SectionShell
        backgroundScheme={backgroundScheme}
        backgroundImage={backgroundImage}
        backgroundSize={backgroundSize}
        backgroundPosition={backgroundPosition}
        overlayColor={overlayColor}
        overlayOpacity={overlayOpacity}
        gradientFrom={gradientFrom}
        gradientTo={gradientTo}
        backgroundColor={backgroundColor}
        density={density}
        contentWidth={contentWidth}
        contentAlign={contentAlign}
        verticalAlign={verticalAlign}
        minHeight={minHeight}
        className={showBorder ? 'border-t border-b' : ''}
        style={showBorder ? { borderColor: resolveColor('ui.border') } : undefined}
        contentClassName="px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full">
          {(title || subtitle) && (
            <div className={`mb-8 ${TEXT_ALIGN_CLASSES[contentAlign || 'center'] || 'text-center'}`}>
              {title && <h2 className="text-2xl font-bold mb-2" style={fgStyle}>{title}</h2>}
              {subtitle && <p className="text-base opacity-75" style={fgStyle}>{subtitle}</p>}
            </div>
          )}

          <div
            className={`grid gap-6 ${
              layout === 'horizontal'
                ? `grid-cols-1 ${COLS[columns as string] || COLS['4']}`
                : layout === 'grid'
                ? `grid-cols-2 ${COLS[columns as string] || COLS['4']}`
                : 'grid-cols-1 max-w-md mx-auto'
            }`}
          >
            {(badges || []).map((badge: TrustBadgeItem) => (
              <div
                key={badge.id}
                className={`flex ${
                  layout === 'stacked' ? 'flex-row items-center' : 'flex-col items-center'
                } ${TEXT_ALIGN_CLASSES[contentAlign || 'center'] || 'text-center'} ${RADIUS_CLASSES[borderRadius || 'none'] || 'rounded-none'} p-4`}
              >
                <div
                  className={`text-4xl ${layout === 'stacked' ? 'mr-4' : 'mb-3'}`}
                  style={{ color: resolveColor(badge.iconColor) || fg }}
                >
                  <OutlineIcon name={badge.icon} />
                </div>
                <div className={layout === 'stacked' ? 'flex-1' : ''}>
                  <h3 className="font-semibold text-base mb-1" style={fgStyle}>
                    {badge.title}
                  </h3>
                  {badge.description && (
                    <p className="text-sm opacity-75" style={fgStyle}>
                      {badge.description}
                    </p>
                  )}
                  {badge.link && (
                    <a href={badge.link} className="text-sm underline" style={fgStyle}>
                      {badge.linkText || badge.title}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>
    );
  },
};

export default TrustBadges;
