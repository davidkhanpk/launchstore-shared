'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { resolveColor } from '../../../../theme/resolveColor';
import { SectionShell, sharedBackgroundFields, sharedSectionLayoutFields, RADIUS_OPTIONS, responsiveGrid, } from '../../../design-system';
// Static lookups so Tailwind can see the classes at build time.
const RADIUS_CLASSES = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
};
const TEXT_ALIGN_CLASSES = {
    left: 'text-left', center: 'text-center', right: 'text-right',
};
function renderStars(rating, filled, empty) {
    const count = Math.min(5, Math.max(0, Math.round(rating || 0)));
    return (_jsx("div", { className: "flex gap-1", role: "img", "aria-label": `${count} out of 5 stars`, children: Array.from({ length: 5 }).map((_, i) => (_jsx("span", { style: { color: i < count ? filled : empty }, children: "\u2605" }, i))) }));
}
const testimonialItemFields = {
    name: { type: 'text', label: 'Name' },
    role: { type: 'text', label: 'Role or company' },
    text: { type: 'textarea', label: 'Review' },
    rating: { type: 'number', label: 'Rating (1 to 5)', min: 1, max: 5 },
    avatar: { type: 'text', label: 'Avatar URL (optional)' },
    date: { type: 'text', label: 'Date (optional)' },
};
// ── Content fields (section header + display toggles) ───────────────────────
const contentFields = {
    sectionTitle: { type: 'text', label: 'Section Title' },
    sectionSubtitle: { type: 'text', label: 'Section Subtitle' },
    showTitle: {
        type: 'radio', label: 'Show Section Title',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    testimonials: {
        type: 'array',
        label: 'Testimonials',
        arrayFields: testimonialItemFields,
        defaultItemProps: { name: '', role: '', text: '', rating: 5, avatar: '', date: '' },
        getItemSummary: (item) => item?.name || item?.text || 'Testimonial',
    },
    layout: {
        type: 'select', label: 'Testimonial Layout',
        options: [
            { label: 'Card', value: 'card' },
            { label: 'Quote', value: 'quote' },
            { label: 'Minimal', value: 'minimal' },
        ],
    },
    maxTestimonials: { type: 'number', label: 'Maximum Testimonials', min: 1, max: 20 },
    showAvatar: {
        type: 'radio', label: 'Show Avatar',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    showName: {
        type: 'radio', label: 'Show Customer Name',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    showRole: {
        type: 'radio', label: 'Show Role/Company',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    showRating: {
        type: 'radio', label: 'Show Star Rating',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    showDate: {
        type: 'radio', label: 'Show Date',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
};
// ── Layout fields (display mode + grid + carousel) ──────────────────────────
const layoutFields = {
    displayMode: {
        type: 'select', label: 'Display Mode',
        options: [
            { label: 'Grid', value: 'grid' },
            { label: 'Carousel (Swiper)', value: 'carousel' },
        ],
    },
    columns: { type: 'number', label: 'Columns (Grid — Desktop)', min: 1, max: 4 },
    columnsTablet: { type: 'number', label: 'Columns — Tablet (Grid)', min: 1, max: 3 },
    columnsMobile: { type: 'number', label: 'Columns — Mobile (Grid)', min: 1, max: 2 },
    slidesPerView: { type: 'number', label: 'Slides Per View (Desktop)', min: 1, max: 3 },
    slidesPerViewTablet: { type: 'number', label: 'Slides Per View — Tablet', min: 1, max: 2 },
    slidesPerViewMobile: { type: 'number', label: 'Slides Per View — Mobile', min: 1, max: 1 },
    spaceBetween: { type: 'number', label: 'Space Between Slides (px)', min: 0, max: 100 },
    autoplay: {
        type: 'radio', label: 'Auto-play Carousel',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    autoplayDelay: { type: 'number', label: 'Auto-play Delay (ms)', min: 2000, max: 10000 },
    loop: {
        type: 'radio', label: 'Loop Carousel',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    navigation: {
        type: 'radio', label: 'Show Navigation Arrows',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    pagination: {
        type: 'radio', label: 'Show Pagination',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    effect: {
        type: 'select', label: 'Transition Effect',
        options: [
            { label: 'Slide', value: 'slide' },
            { label: 'Fade', value: 'fade' },
        ],
    },
};
// ── Color fields ────────────────────────────────────────────────────────────
const colorFields = {
    backgroundColor: { type: 'text', label: 'Background Color (hex or theme token)' },
    textColor: { type: 'text', label: 'Text Color (hex or theme token)' },
    cardBackground: { type: 'text', label: 'Card Background (hex or theme token)' },
    accentColor: { type: 'text', label: 'Accent Color (hex or theme token)' },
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
export const Testimonials = {
    label: 'Testimonials',
    fields: allFields,
    // A new block has no reviews of its own to show, and what it shows is a
    // still grid that does not move under the pointer (E12-T03). Its colors
    // follow the theme (D81).
    defaultProps: {
        sectionTitle: 'What customers say',
        sectionSubtitle: '',
        showTitle: true,
        testimonials: [],
        displayMode: 'grid',
        layout: 'card',
        columns: 3,
        columnsTablet: 2,
        columnsMobile: 1,
        maxTestimonials: 6,
        slidesPerView: 2,
        slidesPerViewTablet: 1,
        slidesPerViewMobile: 1,
        spaceBetween: 32,
        autoplay: false,
        autoplayDelay: 5000,
        loop: false,
        navigation: true,
        pagination: true,
        effect: 'slide',
        showAvatar: true,
        showName: true,
        showRole: true,
        showRating: true,
        showDate: false,
        backgroundColor: 'ui.surface',
        textColor: 'text.primary',
        cardBackground: 'ui.background',
        accentColor: 'brand.accent',
        borderRadius: 'lg',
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
    render: (props) => {
        // When a scheme is active its text color flows from SectionShell; the
        // explicit textColor prop only applies on plain/gradient backgrounds.
        const fg = props.backgroundScheme
            ? undefined
            : (resolveColor(props.textColor) || props.textColor);
        const fgStyle = fg ? { color: fg } : undefined;
        const cardStyle = {
            backgroundColor: resolveColor(props.cardBackground) || props.cardBackground,
        };
        const accent = resolveColor(props.accentColor) || props.accentColor;
        const muted = resolveColor('text.muted') ?? '';
        // A review without text is one the merchant has not written yet; it is skipped.
        const testimonials = (props.testimonials || [])
            .filter((testimonial) => !!testimonial?.text?.trim())
            .slice(0, props.maxTestimonials);
        const headerAlign = TEXT_ALIGN_CLASSES[props.contentAlign || 'center'] || 'text-center';
        if (testimonials.length === 0) {
            return (_jsx(SectionShell, { ...props, className: "overflow-hidden", contentClassName: "px-4", children: _jsxs("div", { className: "w-full", children: [props.showTitle && (_jsxs("div", { className: `${headerAlign} mb-6`, children: [_jsx("h2", { className: "text-4xl font-bold mb-2", style: fgStyle, children: props.sectionTitle }), props.sectionSubtitle && (_jsx("p", { className: "text-lg opacity-80", style: fgStyle, children: props.sectionSubtitle }))] })), _jsx("p", { className: `${headerAlign} text-lg`, style: { color: muted }, children: "No testimonials yet." })] }) }));
        }
        const renderTestimonial = (testimonial, index) => (_jsxs("div", { className: `testimonial-card p-6 ${RADIUS_CLASSES[props.borderRadius] || 'rounded-lg'} shadow-lg`, style: cardStyle, children: [props.showRating && _jsx("div", { className: "mb-4", children: renderStars(testimonial.rating, accent, muted) }), props.layout === 'quote' && (_jsx("div", { className: "text-6xl mb-4", style: { color: accent, opacity: 0.2 }, children: "\u201C" })), _jsxs("p", { className: "text-lg mb-6 italic", style: fgStyle, children: ["\u201C", testimonial.text, "\u201D"] }), (props.showAvatar || props.showName || props.showRole || props.showDate) && (_jsxs("div", { className: "flex items-center gap-4", children: [props.showAvatar && testimonial.avatar && (_jsx("img", { src: testimonial.avatar, alt: "", className: "w-12 h-12 rounded-full object-cover" })), _jsxs("div", { children: [props.showName && testimonial.name && (_jsx("p", { className: "font-bold", style: fgStyle, children: testimonial.name })), props.showRole && testimonial.role && (_jsx("p", { className: "text-sm opacity-70", style: fgStyle, children: testimonial.role })), props.showDate && testimonial.date && (_jsx("p", { className: "text-xs opacity-50 mt-1", style: fgStyle, children: testimonial.date }))] })] }))] }, testimonial.id || index));
        // Responsive grid columns (grid display mode): mobile inline (base),
        // tablet/desktop via generated-class media queries.
        const grid = responsiveGrid({
            id: 'testimonials-grid',
            mobile: props.columnsMobile || 1,
            tablet: props.columnsTablet || 2,
            desktop: props.columns,
            gap: 32,
        });
        return (_jsx(SectionShell, { ...props, className: "overflow-hidden", contentClassName: "px-4", children: _jsxs("div", { className: "w-full", children: [props.showTitle && (_jsxs("div", { className: `${headerAlign} mb-12`, children: [_jsx("h2", { className: "text-4xl font-bold mb-2", style: fgStyle, children: props.sectionTitle }), props.sectionSubtitle && (_jsx("p", { className: "text-lg opacity-80", style: fgStyle, children: props.sectionSubtitle }))] })), props.displayMode === 'grid' ? (_jsxs(_Fragment, { children: [grid.styleElement, _jsx("div", { className: grid.className, style: grid.style, children: testimonials.map(renderTestimonial) })] })) : (_jsx(Swiper, { modules: [Navigation, Pagination, Autoplay, EffectFade], slidesPerView: props.slidesPerViewMobile, spaceBetween: props.spaceBetween, navigation: props.navigation, pagination: props.pagination ? { clickable: true } : false, autoplay: props.autoplay
                            ? { delay: props.autoplayDelay, disableOnInteraction: false }
                            : false, loop: props.loop, effect: props.effect, breakpoints: {
                            640: { slidesPerView: props.slidesPerViewTablet },
                            1024: { slidesPerView: props.slidesPerView },
                        }, className: "testimonials-swiper", children: testimonials.map((testimonial, index) => (_jsx(SwiperSlide, { children: renderTestimonial(testimonial, index) }, testimonial.id || testimonial.text))) }))] }) }));
    },
};
export default Testimonials;
//# sourceMappingURL=Testimonials.js.map