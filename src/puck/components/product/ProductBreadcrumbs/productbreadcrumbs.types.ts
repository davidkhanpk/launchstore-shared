export type ProductBreadcrumbsSeparator = 'arrow' | 'slash' | 'dot';
export type ProductBreadcrumbsTransform = 'none' | 'uppercase' | 'capitalize';

export interface ProductBreadcrumbsProps {
  showHomeIcon: boolean;
  separator: ProductBreadcrumbsSeparator;
  textTransform: ProductBreadcrumbsTransform;
  // The shared layout fields (the spacing scale: '0' | '1' | '2' | '4' | '6' | '8').
  marginTop?: string;
  marginBottom?: string;
  paddingX?: string;
  paddingY?: string;
}
