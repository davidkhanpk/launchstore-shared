export declare const formHeadingMeta: {
    readonly name: "FormHeading";
    readonly label: "Form Heading / Instruction";
    readonly description: "Form section heading or instruction text. Nine sizes, the color of the theme, a bottom margin.";
    readonly category: "form";
    readonly intent: readonly ["form", "heading", "instruction"];
    readonly visualRole: "block";
    readonly dataDeps: readonly [];
    readonly copyFields: readonly ["text"];
    readonly themeable: readonly ["textColor"];
    readonly a11yRisk: "low";
    readonly a11yNotes: "Plain <p>. ColorField → text+resolveColor.";
    readonly mobileBehavior: "responsive";
    readonly searchTags: readonly ["form", "heading", "instruction"];
    readonly props: {
        readonly text: {
            readonly type: "string";
            readonly required: true;
            readonly description: "Text.";
        };
        readonly fontSize: {
            readonly type: "enum";
            readonly options: readonly ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"];
            readonly required: true;
            readonly description: "Font size.";
        };
        readonly fontWeight: {
            readonly type: "enum";
            readonly options: readonly ["light", "normal", "medium", "semibold", "bold"];
            readonly required: true;
            readonly description: "Font weight.";
        };
        readonly textAlign: {
            readonly type: "enum";
            readonly options: readonly ["left", "center", "right"];
            readonly required: true;
            readonly description: "Text align.";
        };
        readonly lineHeight: {
            readonly type: "enum";
            readonly options: readonly ["tight", "snug", "normal", "relaxed", "loose"];
            readonly required: true;
            readonly description: "Line height.";
        };
        readonly textColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Text color (token or hex).";
        };
        readonly marginBottom: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Margin bottom.";
        };
    };
};
export type FormHeadingMeta = typeof formHeadingMeta;
//# sourceMappingURL=formheading.meta.d.ts.map