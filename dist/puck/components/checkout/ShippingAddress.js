import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const RADIO_YES_NO = [{ label: 'Yes', value: true }, { label: 'No', value: false }];
const shippingAddressFields = {
    layout: { type: 'select', label: 'Form Layout', options: [{ label: 'Single Column', value: 'single-column' }, { label: 'Two Column', value: 'two-column' }] },
    showBillingAddress: { type: 'radio', label: 'Show Billing Address Option', options: RADIO_YES_NO },
    defaultSameAsBilling: { type: 'radio', label: 'Default Same as Shipping', options: RADIO_YES_NO },
    requirePhone: { type: 'radio', label: 'Require Phone Number', options: RADIO_YES_NO },
    showCompanyField: { type: 'radio', label: 'Show Company Field', options: RADIO_YES_NO },
    showAddress2Field: { type: 'radio', label: 'Show Address Line 2', options: RADIO_YES_NO },
    showProvinceField: { type: 'radio', label: 'Show State / Province', options: RADIO_YES_NO },
    enableAddressAutocomplete: { type: 'radio', label: 'Enable Address Autocomplete', options: RADIO_YES_NO },
};
const MapPin = ({ size = 20 }) => (_jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }), _jsx("circle", { cx: "12", cy: "10", r: "3" })] }));
const Mail = ({ size = 16 }) => (_jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [_jsx("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }), _jsx("polyline", { points: "22,6 12,13 2,6" })] }));
const Phone = ({ size = 16 }) => (_jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: _jsx("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" }) }));
// Inline spinner (same shape as src/modules/common/icons/spinner.tsx in the
// storefront). Kept inline so the shared package has no icon-lib dep.
const Spinner = ({ size = 18 }) => (_jsxs("svg", { className: "animate-spin", width: size, height: size, fill: "none", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [_jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }), _jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" })] }));
// No static MOCK_COUNTRIES — the storefront wrapper injects the cart's
// region countries via Puck context. If no data is passed, the country
// dropdown is empty (user must enter address manually or region has no
// configured countries).
export const ShippingAddress = {
    label: 'Shipping Address',
    fields: shippingAddressFields,
    defaultProps: {
        showBillingAddress: true,
        requirePhone: false,
        showCompanyField: false,
        showAddress2Field: true,
        showProvinceField: true,
        enableAddressAutocomplete: true,
        defaultSameAsBilling: true,
        layout: 'two-column',
    },
    render: (raw) => {
        const { showBillingAddress, requirePhone, showCompanyField, showAddress2Field, showProvinceField, layout = 'two-column', } = raw;
        const sameAsBilling = raw.sameAsBilling ?? true;
        const onSameAsBillingChange = raw.onSameAsBillingChange ?? (() => { });
        const onSelectSavedAddress = raw.onSelectSavedAddress ?? (() => { });
        const onContinue = raw.onContinue ?? (() => { });
        const showContinueButton = raw.showContinueButton ?? true;
        const isLoading = raw.isLoading ?? false;
        const loadingText = raw.loadingText ?? 'Saving…';
        const countries = raw.countries ?? [];
        const states = raw.states ?? [];
        const savedAddresses = raw.savedAddresses ?? [];
        // Controlled form state. If wrapper provides formData + onFormChange,
        // inputs render as controlled (value/onChange). Otherwise uncontrolled.
        const formData = raw.formData;
        const onFormChange = raw.onFormChange;
        const ctrl = onFormChange
            ? (key, val) => onFormChange({ ...(formData ?? {}), [key]: val })
            : null;
        const v = (key) => formData?.[key] ?? '';
        // Two-column layouts stack to a single column on phones.
        const gridCols = layout === 'two-column' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1';
        const cityGrid = layout === 'two-column' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1';
        return (_jsxs("div", { className: "border border-gray-200 rounded-lg p-6 bg-white", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6 pb-4 border-b border-gray-200", children: [_jsx(MapPin, {}), _jsx("h2", { className: "text-xl font-semibold text-gray-900", children: "Shipping Address" })] }), savedAddresses.length > 0 && (_jsxs("div", { className: "mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200", children: [_jsx("p", { className: "text-sm text-gray-700 mb-3", children: "Use a saved address:" }), _jsxs("select", { className: "w-full px-4 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500", onChange: (e) => {
                                const id = e.target.value;
                                if (!id)
                                    return;
                                const found = savedAddresses.find((a) => a.id === id);
                                if (found)
                                    onSelectSavedAddress(found);
                            }, defaultValue: "", children: [_jsx("option", { value: "", children: "Select a saved address\u2026" }), savedAddresses.map((a) => (_jsxs("option", { value: a.id, children: [a.first_name, " ", a.last_name, " \u2014 ", a.address_1, ", ", a.city, ", ", a.country_code?.toUpperCase()] }, a.id)))] })] })), _jsxs("div", { className: "mb-6", children: [_jsx("h3", { className: "text-sm font-medium text-gray-700 mb-4", children: "Contact Information" }), _jsxs("div", { className: `grid ${gridCols} gap-4`, children: [_jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: [_jsx(Mail, {}), " Email *"] }), _jsx("input", { type: "email", ...(ctrl ? { value: v('email'), onChange: (e) => ctrl('email', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "john@example.com" })] }), requirePhone && (_jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: [_jsx(Phone, {}), " Phone *"] }), _jsx("input", { type: "tel", ...(ctrl ? { value: v('phone'), onChange: (e) => ctrl('phone', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "+1 (555) 123-4567" })] }))] })] }), _jsxs("div", { className: "mb-6", children: [_jsx("h3", { className: "text-sm font-medium text-gray-700 mb-4", children: "Shipping Address" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: `grid ${gridCols} gap-4`, children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "First Name *" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('first_name'), onChange: (e) => ctrl('first_name', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "John" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Last Name *" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('last_name'), onChange: (e) => ctrl('last_name', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "Doe" })] })] }), showCompanyField && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Company (Optional)" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('company'), onChange: (e) => ctrl('company', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "Company Name" })] })), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Address *" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('address_1'), onChange: (e) => ctrl('address_1', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "123 Main Street" })] }), showAddress2Field && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Apartment, suite, etc. (Optional)" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('address_2'), onChange: (e) => ctrl('address_2', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "Apt 4B" })] })), _jsxs("div", { className: `grid ${cityGrid} gap-4`, children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "City *" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('city'), onChange: (e) => ctrl('city', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "New York" })] }), showProvinceField && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "State / Province" }), states.length > 0 ? (_jsxs("select", { ...(ctrl ? { value: v('province'), onChange: (e) => ctrl('province', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", children: [_jsx("option", { value: "", children: "Select\u2026" }), states.map((s) => _jsx("option", { value: s.code, children: s.name }, s.code))] })) : (_jsx("input", { type: "text", ...(ctrl ? { value: v('province'), onChange: (e) => ctrl('province', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "NY" }))] })), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "ZIP / Postal Code *" }), _jsx("input", { type: "text", ...(ctrl ? { value: v('postal_code'), onChange: (e) => ctrl('postal_code', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "10001" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Country *" }), _jsx("select", { ...(ctrl ? { value: v('country_code'), onChange: (e) => ctrl('country_code', e.target.value) } : {}), className: "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", children: countries.map((c) => _jsx("option", { value: c.code, children: c.name }, c.code)) })] })] })] }), showBillingAddress && (_jsx("div", { className: "pt-4 border-t border-gray-200", children: _jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "checkbox", checked: sameAsBilling, onChange: (e) => onSameAsBillingChange(e.target.checked), className: "mr-2 h-4 w-4" }), _jsx("span", { className: "text-sm text-gray-700", children: "Billing address same as shipping" })] }) })), showContinueButton && (_jsx("div", { className: "mt-6", children: _jsxs("button", { onClick: onContinue, disabled: isLoading, className: "w-full bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed", children: [isLoading && _jsx(Spinner, { size: 18 }), isLoading ? loadingText : 'Continue to Shipping Method'] }) }))] }));
    },
};
export default ShippingAddress;
//# sourceMappingURL=ShippingAddress.js.map