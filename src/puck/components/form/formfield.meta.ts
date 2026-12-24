export const formFieldMeta = {
  name: 'FormField',
  label: 'Form Field',
  description:
    'Form input field with 6 types (text/email/phone/number/textarea/URL), label, placeholder, help text, required flag, length constraints, theme colors.',
  category: 'form',
  intent: ['form', 'input', 'field'],
  visualRole: 'inline',
  dataDeps: [],
  copyFields: ['label', 'placeholder', 'helpText'],
  themeable: ['labelColor', 'inputBackgroundColor', 'inputTextColor', 'inputBorderColor', 'focusBorderColor'],
  a11yRisk: 'low',
  a11yNotes: 'Real <input>/<textarea> with type. Required indicator via red asterisk. ColorField → text+resolveColor.',
  mobileBehavior: 'responsive',
  searchTags: ['form', 'input', 'field', 'text', 'email', 'phone', 'textarea'],
  props: {
    fieldType: { type: 'enum', options: ['text', 'email', 'phone', 'number', 'textarea', 'url'], required: true },
    label: { type: 'string', required: true },
    placeholder: { type: 'string', required: false },
    helpText: { type: 'string', required: false },
    required: { type: 'boolean', required: true },
    rows: { type: 'number', required: true },
    labelColor: { type: 'string', required: true },
    inputBackground: { type: 'string', required: true },
    borderColor: { type: 'string', required: true },
  },
} as const;
export type FormFieldMeta = typeof formFieldMeta;
