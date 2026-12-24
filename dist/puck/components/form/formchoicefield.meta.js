export const formChoiceFieldMeta = {
    name: 'FormChoiceField',
    label: 'Form Choice (Radio / Checkbox)',
    description: 'Radio or checkbox group with configurable options, label, help text, required flag, theme colors.',
    category: 'form',
    intent: ['form', 'choice', 'radio', 'checkbox'],
    visualRole: 'block',
    dataDeps: [],
    copyFields: ['label', 'helpText'],
    themeable: ['labelColor', 'accentColor', 'inputBackgroundColor', 'inputBorderColor', 'focusBorderColor'],
    a11yRisk: 'medium',
    a11yNotes: 'Real <input type="radio">/type="checkbox">. ColorField → text+resolveColor.',
    mobileBehavior: 'responsive',
    searchTags: ['form', 'choice', 'radio', 'checkbox', 'multi'],
    props: {
        choiceType: { type: 'enum', options: ['radio', 'checkbox'], required: true },
        label: { type: 'string', required: true },
        required: { type: 'boolean', required: true },
        options: { type: 'array', required: true },
        labelColor: { type: 'string', required: true },
        accentColor: { type: 'string', required: true },
    },
};
//# sourceMappingURL=formchoicefield.meta.js.map