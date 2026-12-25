export const trustBadgesMeta = {
  name: 'TrustBadges',
  label: 'Trust Badges',
  description: 'A row or grid of short statements a store can keep, each with an outline icon, a title, a line of text and an optional link (for example "Secure checkout", "Order tracking", "Customer support"). 13 icons available. Promise nothing the store has not set, such as free shipping or a return period.',
  category: 'homepage',
  intent: ['trust', 'reassurance', 'support', 'security'],
  visualRole: 'mid-page',
  dataDeps: [],
  copyFields: ['title', 'subtitle', 'badges[].title', 'badges[].description', 'badges[].linkText'],
  themeable: ['backgroundColor', 'textColor', 'badges[].iconColor'],
  a11yRisk: 'low',
  a11yNotes: 'The icons are outline drawings next to the title, which carries the meaning. A link repeats as text, so it reads without the icon.',
  mobileBehavior: 'responsive',
  searchTags: ['trust', 'badges', 'icons', 'shipping', 'security', 'support', 'reassurance'],

  props: {
    title: { type: 'string' },
    subtitle: { type: 'string' },
    layout: { type: 'enum', options: ['horizontal', 'grid', 'stacked'] },
    columns: { type: 'enum', options: ['2', '3', '4', '5'] },
    alignment: { type: 'enum', options: ['left', 'center', 'right'] },
    badges: { type: 'array' },
    backgroundColor: { type: 'string' },
    textColor: { type: 'string' },
    spacing: { type: 'enum', options: ['compact', 'normal', 'spacious'] },
    showBorder: { type: 'boolean', required: true },
    borderRadius: { type: 'enum', options: ['none', 'sm', 'md', 'lg'] },
  },
} as const;

export type TrustBadgesMeta = typeof trustBadgesMeta;
