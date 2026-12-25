import { jsx as _jsx } from "react/jsx-runtime";
import { SwiperSlide } from 'swiper/react';
import { SwiperBase } from '../../shared/SwiperBase';
import { sharedLayoutFields, buildLayoutClasses, defaultLayoutProps, } from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';
const RADII = { none: 'rounded-none', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' };
const RADIO_YES_NO = [{ label: 'Yes', value: true }, { label: 'No', value: false }];
// ── Content fields (component-specific) ─────────────────────────────────────
const contentFields = {
    logoUrls: { type: 'textarea', label: 'Logo URLs (one per line)' },
    logosPerView: { type: 'number', label: 'Logos Per View (Desktop)' },
    logosPerViewTablet: { type: 'number', label: 'Logos Per View (Tablet)' },
    logosPerViewMobile: { type: 'number', label: 'Logos Per View (Mobile)' },
    logoMaxHeight: { type: 'number', label: 'Logo Max Height (px)' },
};
// ── Carousel fields (component-specific) ────────────────────────────────────
const carouselFields = {
    enableAutoplay: { type: 'radio', label: 'Enable Autoplay', options: RADIO_YES_NO },
    autoplaySpeed: { type: 'number', label: 'Autoplay Speed (ms)' },
    freeMode: { type: 'radio', label: 'Free Mode (smooth scroll)', options: RADIO_YES_NO },
    loop: { type: 'radio', label: 'Infinite Loop', options: RADIO_YES_NO },
    spaceBetween: { type: 'number', label: 'Space Between Logos (px)' },
};
// ── Appearance fields (component-specific) ──────────────────────────────────
const appearanceFields = {
    grayscale: { type: 'radio', label: 'Grayscale Logos', options: RADIO_YES_NO },
    grayscaleHover: { type: 'radio', label: 'Color on Hover', options: RADIO_YES_NO },
    showBorder: { type: 'radio', label: 'Show Logo Border', options: RADIO_YES_NO },
};
// ── Color fields (component-specific) ───────────────────────────────────────
const colorFields = {
    backgroundColor: { type: 'text', label: 'Section Background Color (hex or theme token)' },
    logoBackgroundColor: { type: 'text', label: 'Logo Background Color (hex or theme token)' },
    borderColor: { type: 'text', label: 'Border Color (hex or theme token)' },
    borderRadius: {
        type: 'select', label: 'Border Radius',
        options: [
            { label: 'None', value: 'none' }, { label: 'Small', value: 'sm' }, { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' }, { label: 'Extra Large', value: 'xl' }, { label: 'Full', value: 'full' },
        ],
    },
};
// ── All flat fields ─────────────────────────────────────────────────────────
const allFields = {
    ...contentFields,
    ...carouselFields,
    ...appearanceFields,
    ...colorFields,
    ...sharedLayoutFields,
};
// ── Component ───────────────────────────────────────────────────────────────
export const LogoCarousel = {
    label: 'Logo Carousel (Swiper)',
    fields: allFields,
    defaultProps: {
        // No logos ship with the block: the merchant adds their own (D88).
        logoUrls: '',
        logosPerView: 6, logosPerViewTablet: 4, logosPerViewMobile: 2,
        enableAutoplay: true, autoplaySpeed: 2000, freeMode: true, loop: true, spaceBetween: 40,
        grayscale: true, grayscaleHover: true, logoMaxHeight: 60,
        backgroundColor: 'ui.background', logoBackgroundColor: 'transparent',
        showBorder: false, borderColor: 'ui.border', borderRadius: 'none',
        ...defaultLayoutProps,
        paddingY: 'xl',
        paddingX: 'md',
    },
    render: (rawProps) => {
        const props = rawProps;
        const urls = (props.logoUrls || '').split('\n').filter((u) => u.trim()).map((u) => u.trim());
        const rad = RADII[props.borderRadius || 'none'];
        const wrapperClassName = [
            'logo-carousel',
            buildLayoutClasses({ marginTop: props.marginTop, marginBottom: props.marginBottom, paddingX: props.paddingX, paddingY: props.paddingY }),
        ].filter(Boolean).join(' ');
        const wrapperStyle = {
            backgroundColor: resolveColor(props.backgroundColor),
        };
        if (urls.length === 0) {
            return (_jsx("div", { className: wrapperClassName, style: wrapperStyle, children: _jsx("p", { className: "max-w-7xl mx-auto py-16 text-center text-gray-500", children: "No logos yet." }) }));
        }
        return (_jsx("div", { className: wrapperClassName, style: wrapperStyle, children: _jsx("div", { className: "max-w-7xl mx-auto", children: _jsx(SwiperBase, { breakpoints: { mobile: props.logosPerViewMobile, tablet: props.logosPerViewTablet, desktop: props.logosPerView }, spaceBetween: props.spaceBetween, loop: props.loop, freeMode: props.freeMode, autoplay: props.enableAutoplay ? { delay: props.autoplaySpeed, disableOnInteraction: false } : false, className: "logo-swiper", children: urls.map((url, i) => (_jsx(SwiperSlide, { children: _jsx("div", { className: `logo-container flex items-center justify-center p-4 transition-all duration-300 ${rad} ${props.showBorder ? 'border-2' : ''} ${props.grayscale ? 'filter grayscale opacity-60' : ''} ${props.grayscaleHover ? 'hover:grayscale-0 hover:opacity-100' : ''}`, style: { backgroundColor: resolveColor(props.logoBackgroundColor), borderColor: resolveColor(props.borderColor), maxHeight: `${props.logoMaxHeight}px`, cursor: 'pointer' }, children: _jsx("img", { src: url, alt: `Logo ${i + 1}`, className: "max-w-full max-h-full object-contain", style: { maxHeight: `${props.logoMaxHeight - 32}px` } }) }) }, i))) }) }) }));
    },
};
export default LogoCarousel;
//# sourceMappingURL=LogoCarousel.js.map