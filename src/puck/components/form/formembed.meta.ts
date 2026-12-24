export const formEmbedMeta = {
  name: 'FormEmbed',
  label: 'Form Embed',
  description:
    'Embed marker for cross-store form references. Shows the form ID placeholder. Heroicons Clipboard replaced with inline SVG.',
  category: 'form',
  intent: ['form', 'embed', 'reference'],
  visualRole: 'block',
  dataDeps: ['formId (consumer)'],
  copyFields: [],
  themeable: ['backgroundColor'],
  a11yRisk: 'low',
  a11yNotes: 'Plain placeholder; no inputs. ColorField → text.',
  mobileBehavior: 'responsive',
  searchTags: ['form', 'embed', 'reference', 'form-id', 'form slot'],
  props: {
    formKey: { type: 'string', required: false, description: 'Form slot (contact, newsletter).' },
    formId: { type: 'string', required: true, description: 'Form ID.' },
    maxWidth: {
      type: 'enum',
      options: ['full', 'sm', 'md', 'lg', 'xl', '2xl'],
      required: true,
      description: 'Max width.',
    },
    paddingX: { type: 'enum', options: ['0', '1', '2', '4', '6', '8'], required: true, description: 'Padding X.' },
    paddingY: { type: 'enum', options: ['0', '1', '2', '4', '6', '8'], required: true, description: 'Padding Y.' },
    backgroundColor: { type: 'color', required: true, description: 'Background color (token or hex).' },
    borderRadius: {
      type: 'enum',
      options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
      required: true,
      description: 'Border radius.',
    },
  },
} as const;
export type FormEmbedMeta = typeof formEmbedMeta;
