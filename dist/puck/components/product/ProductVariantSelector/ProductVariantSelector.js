import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
const MARGIN_OPTS = (prefix) => [
    { label: 'None', value: `${prefix}-0` },
    { label: 'Small', value: `${prefix}-2` },
    { label: 'Medium', value: `${prefix}-4` },
    { label: 'Large', value: `${prefix}-6` },
    { label: 'Extra Large', value: `${prefix}-8` },
];
// ── All flat fields ─────────────────────────────────────────────────────────
const allFields = {
    selectorStyle: {
        type: 'select', label: 'Selector Style',
        options: [
            { label: 'Dropdown', value: 'dropdown' },
            { label: 'Buttons', value: 'buttons' },
            { label: 'Color Swatches', value: 'color-swatches' },
        ],
    },
    showLabels: {
        type: 'radio', label: 'Show Option Labels',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    marginTop: { type: 'select', label: 'Margin Top', options: MARGIN_OPTS('mt') },
    marginBottom: { type: 'select', label: 'Margin Bottom', options: MARGIN_OPTS('mb') },
    marginLeft: { type: 'select', label: 'Margin Left', options: MARGIN_OPTS('ml').slice(0, 4) },
    marginRight: { type: 'select', label: 'Margin Right', options: MARGIN_OPTS('mr').slice(0, 4) },
    paddingX: { type: 'select', label: 'Padding Horizontal', options: MARGIN_OPTS('px') },
    paddingY: { type: 'select', label: 'Padding Vertical', options: MARGIN_OPTS('py') },
};
const renderOptionRow = (option, selectorStyle, showLabels, selected, onChange) => {
    if (selectorStyle === 'dropdown') {
        return (_jsxs("div", { className: "mb-4", children: [showLabels && _jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: option.title }), _jsx("select", { value: selected || '', onChange: (e) => onChange(e.target.value), className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500", children: (option.values || []).map((v) => (_jsx("option", { value: v.value, children: v.value }, v.id))) })] }, option.id));
    }
    if (selectorStyle === 'buttons') {
        return (_jsxs("div", { className: "mb-4", children: [showLabels && _jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: option.title }), _jsx("div", { className: "flex flex-wrap gap-2", children: (option.values || []).map((v) => {
                        const isSelected = selected === v.value;
                        return (_jsx("button", { type: "button", onClick: () => onChange(v.value), className: `px-4 py-2 border rounded-md transition-colors ${isSelected ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300 hover:border-gray-400'}`, children: v.value }, v.id));
                    }) })] }, option.id));
    }
    // color-swatches
    return (_jsxs("div", { className: "mb-4", children: [showLabels && _jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: option.title }), _jsx("div", { className: "flex flex-wrap gap-2", children: (option.values || []).map((v) => {
                    const isSelected = selected === v.id;
                    const colorValue = v.metadata?.color || v.value.toLowerCase();
                    return (_jsx("button", { type: "button", title: v.value, onClick: () => onChange(v.id), className: `w-10 h-10 rounded-full border-2 transition-all ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'}`, style: { backgroundColor: colorValue } }, v.id));
                }) })] }, option.id));
};
export const ProductVariantSelector = {
    label: 'Product Variant Selector',
    fields: allFields,
    defaultProps: {
        selectorStyle: 'buttons', showLabels: true,
        marginTop: 'mt-4', marginBottom: 'mb-4', marginLeft: 'ml-0', marginRight: 'mr-0',
        paddingX: 'px-0', paddingY: 'py-0',
    },
    render: (rawProps) => {
        const { selectorStyle = 'buttons', showLabels, marginTop, marginBottom, marginLeft, marginRight, paddingX, paddingY, product, selectedOptions: externalOpts, setSelectedOptions: externalSetOpts, setSelectedVariant: externalSetVariant, autoSelect = true, } = rawProps;
        const controlled = externalOpts !== undefined && typeof externalSetOpts === 'function';
        const [localOpts, setLocalOpts] = useState({});
        const selectedOptions = controlled ? externalOpts : localOpts;
        const setOptions = controlled ? externalSetOpts : setLocalOpts;
        const variants = product?.variants || [];
        const options = product?.options || [];
        // Initialize selection when options become available and nothing is
        // selected yet. Runs in BOTH controlled and uncontrolled modes, and
        // RE-RUNS whenever options.length changes (e.g. when the product loads
        // asynchronously after the selector mounts, or when the user navigates
        // to a different product).
        // NOTE: all hooks run before the auto-hide early return below — early
        // returns above the hooks would change the hook count between renders
        // (React "rendered more hooks" error) when data arrives async.
        useEffect(() => {
            if (autoSelect && options.length > 0 && Object.keys(selectedOptions).length === 0) {
                const init = {};
                options.forEach((opt) => {
                    if (opt.values && opt.values.length > 0)
                        init[opt.id] = opt.values[0].value;
                });
                setOptions(init);
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [options.length, autoSelect]);
        // Find matching variant when options change. For products with no
        // selectable options this resolves to no match and writes null —
        // consumers (AddToCart, StockIndicator) then fall back to the first
        // (default) variant.
        useEffect(() => {
            if (Object.keys(selectedOptions).length === options.length) {
                const match = variants.find((variant) => variant.options?.every((vo) => {
                    const oid = vo.option_id;
                    const v = vo.value;
                    return oid && v && selectedOptions[oid] === v;
                }));
                if (externalSetVariant && match) {
                    externalSetVariant({
                        id: match.id, sku: match.sku ?? undefined,
                        inventory_quantity: match.inventory_quantity ?? null,
                        options: match.options,
                    });
                }
                else if (externalSetVariant) {
                    externalSetVariant(null);
                }
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [selectedOptions]);
        // Auto-hide when there is no meaningful choice: fewer than 2 variants
        // (single "Default Variant" products) or every option has at most one
        // value. AddToCart resolves the default variant on its own, so nothing
        // is lost. Empty div keeps the selection outline in the Puck editor.
        const hasChoice = variants.length > 1 && options.some((opt) => (opt.values || []).length > 1);
        if (!hasChoice) {
            return _jsx("div", {});
        }
        const sty = selectorStyle || 'buttons';
        return (_jsx("div", { className: `space-y-4 ${marginTop || ''} ${marginBottom || ''} ${marginLeft || ''} ${marginRight || ''} ${paddingX || ''} ${paddingY || ''}`, children: options.map((opt) => renderOptionRow(opt, sty, !!showLabels, selectedOptions[opt.id], (val) => setOptions({ ...selectedOptions, [opt.id]: val }))) }));
    },
};
export default ProductVariantSelector;
//# sourceMappingURL=ProductVariantSelector.js.map