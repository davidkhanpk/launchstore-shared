'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { resolveColor } from '../../../../theme/resolveColor';
import { SectionShell, sharedBackgroundFields, sharedSectionLayoutFields, RADIUS_OPTIONS, } from '../../../design-system';
import { OutlineIcon } from '../../../design-system/OutlineIcon';
// The names are those the badges stored while the icons were emoji (E05, open item 5).
// The labels name the picture only: what a badge promises is the merchant's to write (E12-T03).
const ICON_OPTIONS = [
    { label: 'Truck', value: 'truck' },
    { label: 'Lock', value: 'lock' },
    { label: 'Return', value: 'return' },
    { label: 'Star', value: 'star' },
    { label: 'Card', value: 'card' },
    { label: 'Package', value: 'package' },
    { label: 'Check', value: 'check' },
    { label: 'Chat', value: 'chat' },
    { label: 'Globe', value: 'globe' },
    { label: 'Lightning', value: 'lightning' },
    { label: 'Shield', value: 'shield' },
    { label: 'Refresh', value: 'refresh' },
    { label: 'Support', value: 'support' },
];
// Static lookup for responsive column classes so Tailwind can see them
// at build time (dynamic `md:grid-cols-${n}` template literals are purged).
const COLS = {
    '2': 'md:grid-cols-2',
    '3': 'md:grid-cols-3',
    '4': 'md:grid-cols-4',
    '5': 'md:grid-cols-5',
};
// Static lookups so Tailwind can see the classes at build time.
const RADIUS_CLASSES = {
    none: 'rounded-none', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg',
    xl: 'rounded-xl', full: 'rounded-full',
};
const TEXT_ALIGN_CLASSES = {
    left: 'text-left', center: 'text-center', right: 'text-right',
};
// ── Badges array field (custom render — Puck array field) ───────────────────
// Sub-field schema mirrors the original BADGES_ARRAY_FIELDS.
const BADGES_ARRAY_FIELDS = {
    icon: { type: 'select', label: 'Icon', options: ICON_OPTIONS },
    title: { type: 'text', label: 'Title' },
    description: { type: 'text', label: 'Description' },
    iconColor: { type: 'text', label: 'Icon Color' },
    link: { type: 'text', label: 'Link' },
    linkText: { type: 'text', label: 'Link Text' },
};
/**
 * Custom array field renderer for `badges`. Puck's ArrayField widget is the
 * ideal UI but its React component isn't exported from `@puckeditor/core` in
 * all builds, so this minimal list editor covers add/remove/edit. The
 * frontend editor may still override this field with a richer widget.
 */
function renderBadgesArray({ value, onChange }) {
    const items = Array.isArray(value) ? value : [];
    const update = (index, key, v) => {
        const next = items.map((it, i) => (i === index ? { ...it, [key]: v } : it));
        onChange(next);
    };
    const remove = (index) => onChange(items.filter((_, i) => i !== index));
    const add = () => onChange([
        ...items,
        { id: String(Date.now()), icon: 'star', title: 'New Badge', description: '', iconColor: 'brand.accent' },
    ]);
    return (_jsxs("div", { style: { marginBottom: '12px' }, children: [_jsx("label", { style: { display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '4px', color: '#374151' }, children: "Badges" }), items.map((item, index) => (_jsxs("div", { style: { border: '1px solid #e5e7eb', borderRadius: '6px', padding: '8px', marginBottom: '8px' }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }, children: [_jsxs("span", { style: { fontSize: '12px', fontWeight: 600, color: '#6b7280' }, children: ["Badge ", index + 1] }), _jsx("button", { type: "button", onClick: () => remove(index), style: { background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '12px' }, children: "Remove" })] }), _jsx("select", { value: item.icon || '', onChange: (e) => update(index, 'icon', e.target.value), style: { width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' }, children: ICON_OPTIONS.map((opt) => _jsx("option", { value: opt.value, children: opt.label }, opt.value)) }), _jsx("input", { type: "text", placeholder: "Title", value: item.title || '', onChange: (e) => update(index, 'title', e.target.value), style: { width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' } }), _jsx("input", { type: "text", placeholder: "Description", value: item.description || '', onChange: (e) => update(index, 'description', e.target.value), style: { width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' } }), _jsx("input", { type: "text", placeholder: "Icon Color", value: item.iconColor || '', onChange: (e) => update(index, 'iconColor', e.target.value), style: { width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' } }), _jsx("input", { type: "text", placeholder: "Link (a page of the store, such as /track-order)", value: item.link || '', onChange: (e) => update(index, 'link', e.target.value), style: { width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', marginBottom: '6px', fontSize: '13px' } }), _jsx("input", { type: "text", placeholder: "Link Text", value: item.linkText || '', onChange: (e) => update(index, 'linkText', e.target.value), style: { width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' } })] }, item.id || index))), _jsx("button", { type: "button", onClick: add, style: { padding: '6px 12px', border: '1px dashed #9ca3af', borderRadius: '6px', background: '#f9fafb', cursor: 'pointer', fontSize: '13px', width: '100%' }, children: "+ Add Badge" })] }));
}
// ── Content fields ──────────────────────────────────────────────────────────
const contentFields = {
    title: { type: 'text', label: 'Title' },
    subtitle: { type: 'text', label: 'Subtitle' },
    badges: { type: 'custom', label: '', render: renderBadgesArray, arrayFields: BADGES_ARRAY_FIELDS },
};
// ── Layout fields ───────────────────────────────────────────────────────────
const layoutFields = {
    layout: {
        type: 'select', label: 'Layout',
        options: [
            { label: 'Horizontal', value: 'horizontal' },
            { label: 'Grid', value: 'grid' },
            { label: 'Stacked', value: 'stacked' },
        ],
    },
    columns: {
        type: 'select', label: 'Columns',
        options: [
            { label: '2', value: '2' },
            { label: '3', value: '3' },
            { label: '4', value: '4' },
            { label: '5', value: '5' },
        ],
    },
    showBorder: {
        type: 'radio', label: 'Show Border',
        options: [
            { label: 'Yes', value: true },
            { label: 'No', value: false },
        ],
    },
};
// ── Color fields ────────────────────────────────────────────────────────────
const colorFields = {
    backgroundColor: { type: 'text', label: 'Background Color (hex or theme token)' },
    textColor: { type: 'text', label: 'Text Color (hex or theme token)' },
    borderRadius: { type: 'select', label: 'Border Radius', options: RADIUS_OPTIONS },
};
// ── All flat fields ─────────────────────────────────────────────────────────
const allFields = {
    ...contentFields,
    ...layoutFields,
    ...colorFields,
    ...sharedBackgroundFields,
    ...sharedSectionLayoutFields,
};
// ── Component ───────────────────────────────────────────────────────────────
export const TrustBadges = {
    label: 'Trust Badges',
    fields: allFields,
    // Three statements that hold for every store, with no promise about shipping or returns:
    // those are the merchant's to make (E12-T03, D88).
    defaultProps: {
        title: '',
        subtitle: '',
        layout: 'horizontal',
        columns: '3',
        badges: [
            { id: '1', icon: 'lock', title: 'Secure checkout', description: 'Your order is placed over an encrypted connection.', iconColor: 'brand.accent' },
            { id: '2', icon: 'package', title: 'Order tracking', description: 'Follow your order from your account or with your order number.', iconColor: 'brand.accent', link: '/track-order', linkText: 'Track an order' },
            { id: '3', icon: 'chat', title: 'Customer support', description: 'Questions about a product or an order? Write to us.', iconColor: 'brand.accent', link: '/customer-service', linkText: 'Contact us' },
        ],
        backgroundColor: 'ui.background',
        textColor: 'text.primary',
        showBorder: true,
        borderRadius: 'none',
        // Background (shared section control model)
        backgroundScheme: '',
        backgroundImage: '',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overlayColor: '',
        overlayOpacity: '0',
        gradientFrom: '',
        gradientTo: '',
        // Section layout (shared)
        density: 'comfortable',
        contentWidth: 'wide',
        contentAlign: 'center',
        verticalAlign: 'top',
        minHeight: '',
    },
    render: ({ title, subtitle, layout, columns, badges, backgroundColor, textColor, showBorder, borderRadius, backgroundScheme, backgroundImage, backgroundSize, backgroundPosition, overlayColor, overlayOpacity, gradientFrom, gradientTo, density, contentWidth, contentAlign, verticalAlign, minHeight, }) => {
        // When a scheme is active its text color flows from SectionShell; the
        // explicit textColor prop only applies on plain/gradient backgrounds.
        const fg = backgroundScheme ? undefined : (resolveColor(textColor) || textColor);
        const fgStyle = fg ? { color: fg } : undefined;
        return (_jsx(SectionShell, { backgroundScheme: backgroundScheme, backgroundImage: backgroundImage, backgroundSize: backgroundSize, backgroundPosition: backgroundPosition, overlayColor: overlayColor, overlayOpacity: overlayOpacity, gradientFrom: gradientFrom, gradientTo: gradientTo, backgroundColor: backgroundColor, density: density, contentWidth: contentWidth, contentAlign: contentAlign, verticalAlign: verticalAlign, minHeight: minHeight, className: showBorder ? 'border-t border-b' : '', style: showBorder ? { borderColor: resolveColor('ui.border') } : undefined, contentClassName: "px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "w-full", children: [(title || subtitle) && (_jsxs("div", { className: `mb-8 ${TEXT_ALIGN_CLASSES[contentAlign || 'center'] || 'text-center'}`, children: [title && _jsx("h2", { className: "text-2xl font-bold mb-2", style: fgStyle, children: title }), subtitle && _jsx("p", { className: "text-base opacity-75", style: fgStyle, children: subtitle })] })), _jsx("div", { className: `grid gap-6 ${layout === 'horizontal'
                            ? `grid-cols-1 ${COLS[columns] || COLS['4']}`
                            : layout === 'grid'
                                ? `grid-cols-2 ${COLS[columns] || COLS['4']}`
                                : 'grid-cols-1 max-w-md mx-auto'}`, children: (badges || []).map((badge) => (_jsxs("div", { className: `flex ${layout === 'stacked' ? 'flex-row items-center' : 'flex-col items-center'} ${TEXT_ALIGN_CLASSES[contentAlign || 'center'] || 'text-center'} ${RADIUS_CLASSES[borderRadius || 'none'] || 'rounded-none'} p-4`, children: [_jsx("div", { className: `text-4xl ${layout === 'stacked' ? 'mr-4' : 'mb-3'}`, style: { color: resolveColor(badge.iconColor) || fg }, children: _jsx(OutlineIcon, { name: badge.icon }) }), _jsxs("div", { className: layout === 'stacked' ? 'flex-1' : '', children: [_jsx("h3", { className: "font-semibold text-base mb-1", style: fgStyle, children: badge.title }), badge.description && (_jsx("p", { className: "text-sm opacity-75", style: fgStyle, children: badge.description })), badge.link && (_jsx("a", { href: badge.link, className: "text-sm underline", style: fgStyle, children: badge.linkText || badge.title }))] })] }, badge.id))) })] }) }));
    },
};
export default TrustBadges;
//# sourceMappingURL=TrustBadges.js.map