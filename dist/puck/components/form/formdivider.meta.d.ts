export declare const formDividerMeta: {
    readonly name: "FormDivider";
    readonly label: "Form Divider";
    readonly description: "Form section divider with top/bottom margin + theme color.";
    readonly category: "form";
    readonly intent: readonly ["form", "divider"];
    readonly visualRole: "inline";
    readonly dataDeps: readonly [];
    readonly copyFields: readonly [];
    readonly themeable: readonly ["borderColor"];
    readonly a11yRisk: "low";
    readonly a11yNotes: "Plain <hr>. ColorField → text+resolveColor.";
    readonly mobileBehavior: "responsive";
    readonly searchTags: readonly ["form", "divider", "separator"];
    readonly props: {
        readonly marginTop: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Margin top.";
        };
        readonly marginBottom: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Margin bottom.";
        };
        readonly borderWidth: {
            readonly type: "enum";
            readonly options: readonly ["0", "", "2", "4"];
            readonly required: true;
            readonly description: "Line width.";
        };
        readonly borderColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Line color (token or hex).";
        };
    };
};
export type FormDividerMeta = typeof formDividerMeta;
//# sourceMappingURL=formdivider.meta.d.ts.map