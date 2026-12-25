import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { SwiperSlide } from 'swiper/react';
import { SwiperBase } from '../../shared/SwiperBase';
import { sharedLayoutFields, buildLayoutClasses, defaultLayoutProps, } from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';
const HEIGHT = { sm: 'h-[400px]', md: 'h-[500px]', lg: 'h-[600px]', xl: 'h-[700px]', full: 'h-screen' };
const CONTENT_ALIGN = { left: 'items-start text-left', center: 'items-center text-center', right: 'items-end text-right' };
const RADIO_YES_NO = [{ label: 'Yes', value: true }, { label: 'No', value: false }];
// ── Content fields (component-specific) ─────────────────────────────────────
const contentFields = {
    slides: {
        type: 'array',
        label: 'Slides',
        arrayFields: {
            title: { type: 'text', label: 'Title' },
            description: { type: 'textarea', label: 'Description' },
            backgroundImage: { type: 'text', label: 'Background Image URL' },
            backgroundColor: { type: 'text', label: 'Background Color (hex or theme token)' },
            textColor: { type: 'text', label: 'Text Color (hex or theme token)' },
            buttonText: { type: 'text', label: 'Button Text' },
            buttonLink: { type: 'text', label: 'Button Link' },
            buttonColor: { type: 'text', label: 'Button Color (hex or theme token)' },
            buttonTextColor: { type: 'text', label: 'Button Text Color (hex or theme token)' },
            htmlContent: { type: 'textarea', label: 'Custom HTML (optional)' },
        },
        // A new slide starts blank, with no claim and a link to a page every store has (D88).
        defaultItemProps: {
            title: 'New slide', description: '',
            backgroundImage: '', backgroundColor: 'brand.primary', textColor: 'text.inverse',
            buttonText: 'Shop now', buttonLink: '/store', buttonColor: 'brand.accent', buttonTextColor: 'text.inverse', htmlContent: '',
        },
    },
    slideHeight: {
        type: 'select', label: 'Slide Height',
        options: [
            { label: 'Small (400px)', value: 'sm' }, { label: 'Medium (500px)', value: 'md' },
            { label: 'Large (600px)', value: 'lg' }, { label: 'Extra Large (700px)', value: 'xl' },
            { label: 'Full Screen', value: 'full' },
        ],
    },
    contentWidth: {
        type: 'select', label: 'Content Width',
        options: [{ label: 'Full Width', value: 'full' }, { label: 'Contained', value: 'contained' }],
    },
    contentPosition: {
        type: 'select', label: 'Content Position',
        options: [{ label: 'Left', value: 'left' }, { label: 'Center', value: 'center' }, { label: 'Right', value: 'right' }],
    },
};
// ── Carousel fields (component-specific) ────────────────────────────────────
const carouselFields = {
    effect: {
        type: 'select', label: 'Transition Effect',
        options: [
            { label: 'Slide', value: 'slide' }, { label: 'Fade', value: 'fade' }, { label: 'Cube', value: 'cube' },
            { label: 'Coverflow', value: 'coverflow' }, { label: 'Flip', value: 'flip' },
        ],
    },
    speed: { type: 'number', label: 'Transition Speed (ms)' },
    loop: { type: 'radio', label: 'Loop', options: RADIO_YES_NO },
    showNavigation: { type: 'radio', label: 'Show Navigation Arrows', options: RADIO_YES_NO },
    navigationColor: { type: 'text', label: 'Navigation Color (hex or theme token)' },
    navigationPosition: {
        type: 'select', label: 'Navigation Position',
        options: [{ label: 'Center', value: 'center' }, { label: 'Bottom', value: 'bottom' }],
    },
    showPagination: { type: 'radio', label: 'Show Pagination', options: RADIO_YES_NO },
    paginationType: {
        type: 'select', label: 'Pagination Type',
        options: [{ label: 'Bullets', value: 'bullets' }, { label: 'Fraction (1/5)', value: 'fraction' }, { label: 'Progress Bar', value: 'progressbar' }],
    },
    paginationColor: { type: 'text', label: 'Pagination Color (hex or theme token)' },
    enableAutoplay: { type: 'radio', label: 'Enable Autoplay', options: RADIO_YES_NO },
    autoplayDelay: { type: 'number', label: 'Autoplay Delay (ms)' },
    pauseOnHover: { type: 'radio', label: 'Pause on Hover', options: RADIO_YES_NO },
};
// ── Overlay fields (component-specific) ─────────────────────────────────────
const overlayFields = {
    enableOverlay: { type: 'radio', label: 'Enable Image Overlay', options: RADIO_YES_NO },
    overlayColor: { type: 'text', label: 'Overlay Color (hex or theme token)' },
    overlayOpacity: { type: 'number', label: 'Overlay Opacity (%)' },
};
// ── All flat fields ─────────────────────────────────────────────────────────
const allFields = {
    ...contentFields,
    ...carouselFields,
    ...overlayFields,
    ...sharedLayoutFields,
};
// ── Component ───────────────────────────────────────────────────────────────
export const ContentSlider = {
    label: 'Content Slider (Swiper)',
    fields: allFields,
    defaultProps: {
        // No slides ship with the block: the merchant adds their own (D88).
        slides: [],
        slideHeight: 'lg', contentWidth: 'contained', contentPosition: 'center',
        effect: 'fade', showNavigation: true, navigationColor: 'text.inverse', navigationPosition: 'center',
        showPagination: true, paginationType: 'bullets', paginationColor: 'text.inverse',
        enableAutoplay: true, autoplayDelay: 5000, pauseOnHover: true,
        loop: true, speed: 600,
        enableOverlay: true, overlayColor: 'ui.overlay', overlayOpacity: 40,
        ...defaultLayoutProps,
    },
    render: (rawProps) => {
        const props = rawProps;
        const heightCls = HEIGHT[props.slideHeight || 'lg'] || HEIGHT.lg;
        const alignCls = CONTENT_ALIGN[props.contentPosition || 'center'] || CONTENT_ALIGN.center;
        const slides = props.slides ?? [];
        const wrapperClassName = [
            'content-slider',
            buildLayoutClasses({
                marginTop: rawProps.marginTop,
                marginBottom: rawProps.marginBottom,
                paddingX: rawProps.paddingX,
                paddingY: rawProps.paddingY,
            }),
        ].filter(Boolean).join(' ');
        if (slides.length === 0) {
            return (_jsx("div", { className: wrapperClassName, children: _jsx("p", { className: "py-16 text-center text-gray-500", children: "No slides yet." }) }));
        }
        return (_jsxs("div", { className: wrapperClassName, children: [props.slideHeight !== 'full' && (_jsx("style", { children: `@media (max-width: 767px) { .content-slider-fixed-height { height: min(70vh, 460px) !important; min-height: 340px !important; } }` })), _jsx(SwiperBase, { breakpoints: { mobile: 1, tablet: 1, desktop: 1 }, spaceBetween: 0, effect: props.effect, speed: props.speed, loop: props.loop, navigation: props.showNavigation, navigationColor: props.navigationColor, pagination: props.showPagination, paginationType: props.paginationType, paginationColor: props.paginationColor, autoplay: props.enableAutoplay ? { delay: props.autoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: props.pauseOnHover } : false, className: `${heightCls}${props.slideHeight !== 'full' ? ' content-slider-fixed-height' : ''}`, children: slides.map((stored, i) => {
                        // Colors are hex codes or theme token paths (D81).
                        const slide = {
                            ...stored,
                            backgroundColor: resolveColor(stored.backgroundColor) || stored.backgroundColor,
                            textColor: resolveColor(stored.textColor) || stored.textColor,
                            buttonColor: resolveColor(stored.buttonColor) || stored.buttonColor,
                            buttonTextColor: resolveColor(stored.buttonTextColor || 'text.inverse'),
                        };
                        return (_jsx(SwiperSlide, { children: _jsxs("div", { className: "slide-content relative w-full h-full flex flex-col justify-center", style: {
                                    backgroundColor: slide.backgroundColor,
                                    backgroundImage: slide.backgroundImage ? `url(${slide.backgroundImage})` : undefined,
                                    backgroundSize: 'cover', backgroundPosition: 'center',
                                }, children: [props.enableOverlay && slide.backgroundImage && (_jsx("div", { className: "absolute inset-0", style: { backgroundColor: resolveColor(props.overlayColor) || props.overlayColor, opacity: props.overlayOpacity / 100 } })), _jsx("div", { className: `relative z-10 ${props.contentWidth === 'contained' ? 'container mx-auto px-4' : 'px-8'}`, children: _jsx("div", { className: `flex flex-col ${alignCls} gap-6 max-w-2xl ${props.contentPosition === 'center' ? 'mx-auto' : ''}`, children: slide.htmlContent ? (_jsx("div", { dangerouslySetInnerHTML: { __html: slide.htmlContent }, style: { color: slide.textColor } })) : (_jsxs(_Fragment, { children: [_jsx("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-bold", style: { color: slide.textColor }, children: slide.title }), _jsx("p", { className: "text-lg md:text-xl lg:text-2xl", style: { color: slide.textColor }, children: slide.description }), slide.buttonText && (_jsx("div", { children: _jsx("a", { href: slide.buttonLink, className: "inline-block px-8 py-4 text-lg font-semibold rounded-lg transition-transform hover:scale-105", style: { backgroundColor: slide.buttonColor, color: slide.buttonTextColor }, children: slide.buttonText }) }))] })) }) })] }) }, i));
                    }) })] }));
    },
};
export default ContentSlider;
//# sourceMappingURL=ContentSlider.js.map