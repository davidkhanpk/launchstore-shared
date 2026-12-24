export declare const formSubmitButtonMeta: {
    readonly name: "FormSubmitButton";
    readonly label: "Form Submit Button";
    readonly description: "Submit button with theme colors, full-width option, 5 border-radius values. ColorField → text+resolveColor.";
    readonly category: "form";
    readonly intent: readonly ["form", "submit", "button"];
    readonly visualRole: "inline";
    readonly dataDeps: readonly [];
    readonly copyFields: readonly ["buttonText", "successMessage"];
    readonly themeable: readonly ["backgroundColor", "textColor", "hoverBackgroundColor"];
    readonly a11yRisk: "low";
    readonly a11yNotes: "Real <button type=\"submit\">.";
    readonly mobileBehavior: "responsive";
    readonly searchTags: readonly ["form", "submit", "button"];
    readonly props: {
        readonly buttonText: {
            readonly type: "string";
            readonly required: true;
            readonly description: "Button text.";
        };
        readonly fullWidth: {
            readonly type: "boolean";
            readonly required: true;
            readonly description: "Full width.";
        };
        readonly successMessage: {
            readonly type: "string";
            readonly required: true;
            readonly description: "Success message (shown after submit).";
        };
        readonly successRedirectUrl: {
            readonly type: "string";
            readonly required: true;
            readonly description: "Success redirect URL (optional — overrides message).";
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
        readonly backgroundColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Background color (token or hex).";
        };
        readonly textColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Text color (token or hex).";
        };
        readonly hoverBackgroundColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Hover background (token or hex).";
        };
        readonly borderRadius: {
            readonly type: "enum";
            readonly options: readonly ["none", "sm", "md", "lg", "xl", "full"];
            readonly required: true;
            readonly description: "Border radius.";
        };
        readonly shadow: {
            readonly type: "enum";
            readonly options: readonly ["none", "sm", "md", "lg", "xl"];
            readonly required: true;
            readonly description: "Shadow.";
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
        readonly marginTop: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Margin top.";
        };
    };
};
export type FormSubmitButtonMeta = typeof formSubmitButtonMeta;
//# sourceMappingURL=formsubmitbutton.meta.d.ts.map