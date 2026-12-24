import type { ComponentConfig } from '@puckeditor/core';
export interface FormEmbedProps {
    /** The theme slot the form sits in, such as "contact". The storefront shows the store's form in that slot. Read before `formId`. */
    formKey?: string;
    formId: string;
    maxWidth: string;
    paddingX: string;
    paddingY: string;
    backgroundColor: string;
    borderRadius: string;
}
/**
 * FormEmbed — places a form designed in Dashboard → Forms onto any page.
 * This render is the editor fallback (placeholder card); both the dashboard
 * editor and the storefront override `render` to display the actual form.
 */
export declare const FormEmbed: ComponentConfig<FormEmbedProps>;
export default FormEmbed;
//# sourceMappingURL=FormEmbed.d.ts.map