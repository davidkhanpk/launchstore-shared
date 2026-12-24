export declare const formEmbedMeta: {
    readonly name: "FormEmbed";
    readonly label: "Form Embed";
    readonly description: "Embed marker for cross-store form references. Shows the form ID placeholder. Heroicons Clipboard replaced with inline SVG.";
    readonly category: "form";
    readonly intent: readonly ["form", "embed", "reference"];
    readonly visualRole: "block";
    readonly dataDeps: readonly ["formId (consumer)"];
    readonly copyFields: readonly [];
    readonly themeable: readonly ["backgroundColor"];
    readonly a11yRisk: "low";
    readonly a11yNotes: "Plain placeholder; no inputs. ColorField → text.";
    readonly mobileBehavior: "responsive";
    readonly searchTags: readonly ["form", "embed", "reference", "form-id", "form slot"];
    readonly props: {
        readonly formKey: {
            readonly type: "string";
            readonly required: false;
            readonly description: "Form slot (contact, newsletter).";
        };
        readonly formId: {
            readonly type: "string";
            readonly required: true;
            readonly description: "Form ID.";
        };
        readonly maxWidth: {
            readonly type: "enum";
            readonly options: readonly ["full", "sm", "md", "lg", "xl", "2xl"];
            readonly required: true;
            readonly description: "Max width.";
        };
        readonly paddingX: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Padding X.";
        };
        readonly paddingY: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Padding Y.";
        };
        readonly backgroundColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Background color (token or hex).";
        };
        readonly borderRadius: {
            readonly type: "enum";
            readonly options: readonly ["none", "sm", "md", "lg", "xl", "full"];
            readonly required: true;
            readonly description: "Border radius.";
        };
    };
};
export type FormEmbedMeta = typeof formEmbedMeta;
//# sourceMappingURL=formembed.meta.d.ts.map