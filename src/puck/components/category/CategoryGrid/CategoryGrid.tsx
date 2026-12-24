import React from 'react';
import type { ComponentConfig } from '@puckeditor/core';

export interface CategoryGridProps {
  columns: number;
  gap: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showImages: boolean;
  showCounts: boolean;
  showDescriptions: boolean;
  cardStyle: 'standard' | 'luxury' | 'minimal';
  /** Subcategories (consumer-provided at render time on the storefront). */
  categories?: Array<{ id: string; name: string; image?: string; count?: number; description?: string }>;
}

const GAP: Record<CategoryGridProps['gap'], string> = { sm: 'gap-2', md: 'gap-4', lg: 'gap-6', xl: 'gap-8', '2xl': 'gap-12' };
const COLS: Record<number, string> = { 2: 'grid-cols-2', 3: 'grid-cols-2 md:grid-cols-3', 4: 'grid-cols-2 md:grid-cols-4', 5: 'grid-cols-2 md:grid-cols-5', 6: 'grid-cols-3 md:grid-cols-6' };
const CARD: Record<CategoryGridProps['cardStyle'], string> = {
  standard: 'bg-white shadow-sm rounded-lg overflow-hidden',
  luxury: 'bg-white rounded-none overflow-hidden',
  minimal: 'bg-transparent',
};

const PLACEHOLDER = Array.from({ length: 8 }, (_, i) => ({
  id: `cat-${i + 1}`, name: `Subcategory ${i + 1}`, image: '', count: (i + 1) * 6,
  description: 'Explore this collection',
}));

export const categoryGridFields: ComponentConfig<CategoryGridProps>['fields'] = {
  columns: {
    type: 'select', label: 'Columns',
    options: [{ label: '2', value: 2 }, { label: '3', value: 3 }, { label: '4', value: 4 }, { label: '5', value: 5 }, { label: '6', value: 6 }],
  },
  gap: {
    type: 'select', label: 'Gap',
    options: [{ label: 'Small', value: 'sm' }, { label: 'Medium', value: 'md' }, { label: 'Large', value: 'lg' }, { label: 'XL', value: 'xl' }, { label: '2XL', value: '2xl' }],
  },
  showImages: { type: 'radio', label: 'Show Images', options: [{ label: 'Yes', value: true }, { label: 'No', value: false }] },
  showCounts: { type: 'radio', label: 'Show Counts', options: [{ label: 'Yes', value: true }, { label: 'No', value: false }] },
  showDescriptions: { type: 'radio', label: 'Show Descriptions', options: [{ label: 'Yes', value: true }, { label: 'No', value: false }] },
  cardStyle: {
    type: 'select', label: 'Card Style',
    options: [{ label: 'Standard', value: 'standard' }, { label: 'Luxury', value: 'luxury' }, { label: 'Minimal', value: 'minimal' }],
  },
};

export const CategoryGrid: ComponentConfig<CategoryGridProps> = {
  label: 'Category Grid',
  fields: categoryGridFields,
  defaultProps: {
    columns: 4,
    gap: 'lg',
    showImages: true,
    showCounts: true,
    showDescriptions: false,
    cardStyle: 'standard',
  },
  render: ({ columns, gap, showImages, showCounts, showDescriptions, cardStyle, categories }) => {
    // The placeholder is for the editor, where nobody gives the block its
    // categories. A list that is given and is empty shows nothing.
    if (categories !== undefined && categories.length === 0) return <></>;
    const items = categories ?? PLACEHOLDER;

    const makePlaceholder = (name: string) =>
      `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="#f3f4f6"/><text x="50%" y="50%" font-size="48" fill="#d1d5db" text-anchor="middle" dy=".35em" font-family="sans-serif">${(name || '?')[0]}</text></svg>`
      )}`;

    return (
      <div className={`grid ${COLS[columns] || COLS[4]} ${GAP[gap] || 'gap-6'}`}>
        {items.map((cat) => {
          const placeholder = makePlaceholder(cat.name);
          const imageSrc = cat.image || placeholder;
          return (
            <a key={cat.id} href="#" className={`no-underline text-inherit ${CARD[cardStyle] || CARD.standard}`}>
              {showImages && (
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = placeholder; }}
                  />
                </div>
              )}
              <div className="p-3 text-center">
                <div className="font-medium text-gray-900">{cat.name}</div>
                {showCounts && typeof cat.count === 'number' && <div className="text-xs text-gray-500 mt-1">{cat.count} products</div>}
                {showDescriptions && cat.description && <div className="text-xs text-gray-500 mt-1">{cat.description}</div>}
              </div>
            </a>
          );
        })}
      </div>
    );
  },
};

export default CategoryGrid;
