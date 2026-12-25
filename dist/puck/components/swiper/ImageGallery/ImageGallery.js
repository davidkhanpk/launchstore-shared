import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs } from 'swiper/modules';
import { SwiperBase } from '../../shared/SwiperBase';
import { sharedLayoutFields, buildLayoutClasses, defaultLayoutProps, } from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';
const RADII = { none: 'rounded-none', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' };
const ASPECT = { square: 'aspect-square', portrait: 'aspect-[3/4]', landscape: 'aspect-[4/3]', wide: 'aspect-[16/9]' };
const WIDTH = { full: '100%', large: '1200px', medium: '800px', small: '600px', custom: '800px' };
const RADIO_YES_NO = [{ label: 'Yes', value: true }, { label: 'No', value: false }];
// ── Content fields (component-specific) ─────────────────────────────────────
const contentFields = {
    containerWidth: {
        type: 'select', label: 'Container Width',
        options: [
            { label: 'Full Width (100%)', value: 'full' },
            { label: 'Large (1200px)', value: 'large' },
            { label: 'Medium (800px)', value: 'medium' },
            { label: 'Small (600px)', value: 'small' },
            { label: 'Custom', value: 'custom' },
        ],
    },
    customWidth: { type: 'number', label: 'Custom Width (px)' },
    layout: {
        type: 'select', label: 'Gallery Layout',
        options: [
            { label: 'Standard (Full Image)', value: 'standard' },
            { label: 'With Thumbnails', value: 'thumbnails' },
            { label: 'Grid View', value: 'grid' },
        ],
    },
    mainImageAspectRatio: {
        type: 'select', label: 'Main Image Aspect Ratio',
        options: [
            { label: 'Square (1:1)', value: 'square' },
            { label: 'Portrait (3:4)', value: 'portrait' },
            { label: 'Landscape (4:3)', value: 'landscape' },
            { label: 'Wide (16:9)', value: 'wide' },
        ],
    },
};
// ── Thumbnails fields (component-specific) ──────────────────────────────────
const thumbnailFields = {
    showThumbnails: { type: 'radio', label: 'Show Thumbnails', options: RADIO_YES_NO },
    thumbnailPosition: {
        type: 'select', label: 'Thumbnail Position',
        options: [
            { label: 'Bottom', value: 'bottom' },
            { label: 'Right', value: 'right' },
            { label: 'Left', value: 'left' },
        ],
    },
    thumbnailsPerView: { type: 'number', label: 'Thumbnails Per View' },
    thumbnailSpacing: { type: 'number', label: 'Thumbnail Spacing (px)' },
};
// ── Carousel fields (component-specific) ────────────────────────────────────
const carouselFields = {
    showNavigation: { type: 'radio', label: 'Show Navigation Arrows', options: RADIO_YES_NO },
    navigationColor: { type: 'text', label: 'Navigation Color (hex or theme token)' },
    navigationSize: {
        type: 'select', label: 'Navigation Size',
        options: [{ label: 'Small', value: 'sm' }, { label: 'Medium', value: 'md' }, { label: 'Large', value: 'lg' }],
    },
    showPagination: { type: 'radio', label: 'Show Pagination', options: RADIO_YES_NO },
    paginationType: {
        type: 'select', label: 'Pagination Type',
        options: [{ label: 'Bullets', value: 'bullets' }, { label: 'Fraction (1/5)', value: 'fraction' }],
    },
    paginationColor: { type: 'text', label: 'Pagination Color (hex or theme token)' },
    enableZoom: { type: 'radio', label: 'Enable Zoom (click/pinch)', options: RADIO_YES_NO },
    maxZoomScale: { type: 'number', label: 'Max Zoom Scale' },
    loop: { type: 'radio', label: 'Loop', options: RADIO_YES_NO },
    spaceBetween: { type: 'number', label: 'Space Between Images (px)' },
};
// ── Color fields (component-specific) ───────────────────────────────────────
const colorFields = {
    borderRadius: {
        type: 'select', label: 'Border Radius',
        options: [
            { label: 'None', value: 'none' }, { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' }, { label: 'Large', value: 'lg' }, { label: 'Extra Large', value: 'xl' },
        ],
    },
    showBorder: { type: 'radio', label: 'Show Border', options: RADIO_YES_NO },
    borderColor: { type: 'text', label: 'Border Color (hex or theme token)' },
    backgroundColor: { type: 'text', label: 'Background Color (hex or theme token)' },
};
// ── All flat fields ─────────────────────────────────────────────────────────
const allFields = {
    ...contentFields,
    ...thumbnailFields,
    ...carouselFields,
    ...colorFields,
    ...sharedLayoutFields,
};
// ── Component ───────────────────────────────────────────────────────────────
export const ImageGallery = {
    label: 'Image Gallery (Swiper)',
    fields: allFields,
    defaultProps: {
        containerWidth: 'large', customWidth: 800,
        layout: 'thumbnails', mainImageAspectRatio: 'landscape',
        showThumbnails: true, thumbnailPosition: 'bottom', thumbnailsPerView: 5, thumbnailSpacing: 12,
        showNavigation: true, navigationColor: 'text.primary', navigationSize: 'md',
        showPagination: false, paginationType: 'bullets', paginationColor: 'brand.accent',
        enableZoom: true, maxZoomScale: 3,
        loop: true, spaceBetween: 10,
        borderRadius: 'md', showBorder: true, borderColor: 'ui.border', backgroundColor: 'ui.background',
        ...defaultLayoutProps,
    },
    render: (rawProps) => {
        const { containerWidth, customWidth, layout, mainImageAspectRatio, showThumbnails, thumbnailPosition, thumbnailsPerView, thumbnailSpacing, showNavigation, navigationColor, navigationSize, showPagination, paginationType, paginationColor, enableZoom, maxZoomScale, loop, spaceBetween, borderRadius, showBorder, borderColor, backgroundColor, marginTop, marginBottom, paddingX, paddingY, images = [], productTitle = 'Product', } = rawProps;
        const [thumbsSwiper, setThumbsSwiper] = useState(null);
        // Vertical thumbnail rails collapse to a horizontal strip below the main
        // image on phones. Decided via matchMedia (not CSS) because Swiper's
        // vertical mode positions slides with Y transforms — a pure CSS
        // flex-direction override would desync the transform math.
        const [isMobile, setIsMobile] = useState(false);
        useEffect(() => {
            const mq = window.matchMedia('(max-width: 767px)');
            const update = () => setIsMobile(mq.matches);
            update();
            mq.addEventListener('change', update);
            return () => mq.removeEventListener('change', update);
        }, []);
        const rad = RADII[borderRadius || 'md'];
        const cwidth = containerWidth === 'custom' ? `${customWidth || 800}px` : WIDTH[containerWidth];
        // The letterbox color may be a theme token path, so it is resolved before it reaches a style.
        const bg = resolveColor(backgroundColor);
        const wrapperClassName = buildLayoutClasses({ marginTop, marginBottom, paddingX, paddingY });
        if (!images || images.length === 0) {
            return (_jsx("div", { className: wrapperClassName, children: _jsx("div", { className: "bg-gray-100 flex items-center justify-center aspect-square rounded-lg p-8", children: _jsx("p", { className: "text-gray-400", children: "No images available" }) }) }));
        }
        const requestedVertical = thumbnailPosition === 'left' || thumbnailPosition === 'right';
        const effectivePosition = isMobile && requestedVertical ? 'bottom' : thumbnailPosition;
        const isVertical = effectivePosition === 'left' || effectivePosition === 'right';
        const thumbSwiper = (_jsx(Swiper, { modules: [Thumbs], onSwiper: setThumbsSwiper, direction: isVertical ? 'vertical' : 'horizontal', spaceBetween: thumbnailSpacing, slidesPerView: thumbnailsPerView, watchSlidesProgress: true, className: "thumbnail-swiper h-full", children: images.map((img, i) => (_jsx(SwiperSlide, { children: _jsx("img", { src: img.url, alt: img.alt || `Thumb ${i + 1}`, className: `w-full ${ASPECT[mainImageAspectRatio || 'landscape']} object-cover cursor-pointer opacity-60 hover:opacity-100 transition ${rad}` }) }, i))) }, effectivePosition));
        return (_jsx("div", { className: wrapperClassName, children: _jsxs("div", { className: "image-gallery p-4", style: { backgroundColor: bg, maxWidth: cwidth, margin: '0 auto' }, children: [_jsxs("div", { className: `gallery-container ${isVertical ? 'flex gap-4' : ''}`, children: [showThumbnails && effectivePosition === 'left' && (_jsx("div", { className: "w-24 shrink-0 overflow-hidden", children: thumbSwiper })), _jsx("div", { className: "flex-1 min-w-0", children: _jsx(SwiperBase, { breakpoints: { mobile: 1, tablet: 1, desktop: 1 }, spaceBetween: spaceBetween, loop: loop, navigation: showNavigation, navigationColor: navigationColor, pagination: showPagination, paginationType: paginationType, paginationColor: paginationColor, zoomMaxRatio: enableZoom ? maxZoomScale : undefined, thumbsSwiper: thumbsSwiper, className: `main-gallery ${rad} ${showBorder ? 'border-2' : ''}`, children: images.map((img, i) => (_jsx(SwiperSlide, { children: _jsx("div", { className: `${ASPECT[mainImageAspectRatio || 'landscape']} w-full overflow-hidden`, style: { backgroundColor: bg }, children: _jsx("img", { src: img.url, alt: img.alt || `${productTitle} - Image ${i + 1}`, className: "w-full h-full max-w-full object-contain" }) }) }, i))) }) }), showThumbnails && effectivePosition === 'right' && (_jsx("div", { className: "w-24 shrink-0 overflow-hidden", children: thumbSwiper }))] }), showThumbnails && effectivePosition === 'bottom' && (_jsx("div", { className: "mt-4 max-w-4xl mx-auto", children: thumbSwiper }))] }) }));
    },
};
export default ImageGallery;
//# sourceMappingURL=ImageGallery.js.map