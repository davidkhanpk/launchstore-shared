export const formDividerMeta = {
    name: 'FormDivider',
    label: 'Form Divider',
    description: 'Form section divider with top/bottom margin + theme color.',
    category: 'form',
    intent: ['form', 'divider'],
    visualRole: 'inline',
    dataDeps: [],
    copyFields: [],
    themeable: ['borderColor'],
    a11yRisk: 'low',
    a11yNotes: 'Plain <hr>. ColorField → text+resolveColor.',
    mobileBehavior: 'responsive',
    searchTags: ['form', 'divider', 'separator'],
    props: {
        marginTop: { type: 'enum', options: ['0', '1', '2', '4', '6', '8'], required: true, description: 'Margin top.' },
        marginBottom: {
            type: 'enum',
            options: ['0', '1', '2', '4', '6', '8'],
            required: true,
            description: 'Margin bottom.',
        },
        borderWidth: { type: 'enum', options: ['0', '', '2', '4'], required: true, description: 'Line width.' },
        borderColor: { type: 'color', required: true, description: 'Line color (token or hex).' },
    },
};
//# sourceMappingURL=formdivider.meta.js.map