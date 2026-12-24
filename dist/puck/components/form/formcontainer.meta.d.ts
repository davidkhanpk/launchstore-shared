export declare const formContainerMeta: {
    readonly name: "FormContainer";
    readonly label: "Form Container";
    readonly description: "Form container with DropZone for FormField/FormHeading/FormDivider children. Theme tokens via resolveColor.";
    readonly category: "form";
    readonly intent: readonly ["form", "container"];
    readonly visualRole: "block";
    readonly dataDeps: readonly ["children (Puck DropZone)"];
    readonly copyFields: readonly [];
    readonly themeable: readonly ["backgroundColor", "borderColor"];
    readonly a11yRisk: "low";
    readonly a11yNotes: "Container with Puck DropZone. ColorField replaced with text+resolveColor().";
    readonly mobileBehavior: "responsive";
    readonly searchTags: readonly ["form", "container", "dropzone"];
    readonly props: {
        readonly maxWidth: {
            readonly type: "enum";
            readonly options: readonly ["full", "sm", "md", "lg", "xl", "2xl"];
            readonly required: true;
            readonly description: "Max width.";
        };
        readonly gap: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Field spacing.";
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
        readonly marginBottom: {
            readonly type: "enum";
            readonly options: readonly ["0", "1", "2", "4", "6", "8"];
            readonly required: true;
            readonly description: "Margin bottom.";
        };
        readonly backgroundColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Background color (token or hex).";
        };
        readonly borderWidth: {
            readonly type: "enum";
            readonly options: readonly ["0", "", "2", "4"];
            readonly required: true;
            readonly description: "Border width.";
        };
        readonly borderColor: {
            readonly type: "color";
            readonly required: true;
            readonly description: "Border color (token or hex).";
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
        readonly formId: {
            readonly type: "string";
            readonly required: true;
            readonly description: "The form the block belongs to. The page sets it.";
        };
    };
};
export type FormContainerMeta = typeof formContainerMeta;
//# sourceMappingURL=formcontainer.meta.d.ts.map