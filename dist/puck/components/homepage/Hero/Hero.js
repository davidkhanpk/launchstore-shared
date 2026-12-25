import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SectionShell, sharedBackgroundFields, sharedSectionLayoutFields, sharedTypographyFields, buildTypographyClasses, } from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';
// Text alignment is handled by the section-level `contentAlign` control —
// drop the standalone textAlign field to avoid two competing controls.
const { textAlign: _textAlign, ...heroTypographyFields } = sharedTypographyFields;
const TEXT_ALIGN_CLASSES = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
};
const VERTICAL_JUSTIFY = {
    top: 'justify-start',
    middle: 'justify-center',
    bottom: 'justify-end',
};
const HORIZONTAL_ITEMS = {
    left: 'items-start',
    center: 'items-center',
    right: 'items-end',
};
const BUTTON_JUSTIFY = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
};
// ── Content fields (title, subtitle, description, buttons, image) ───────────
const contentFields = {
    title: { type: 'text', label: 'Title' },
    subtitle: { type: 'text', label: 'Subtitle' },
    description: { type: 'textarea', label: 'Description' },
    showPrimaryButton: {
        type: 'radio', label: 'Show Primary Button',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    primaryButtonText: { type: 'text', label: 'Primary Button Text' },
    primaryButtonLink: { type: 'text', label: 'Primary Button Link' },
    showSecondaryButton: {
        type: 'radio', label: 'Show Secondary Button',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    secondaryButtonText: { type: 'text', label: 'Secondary Button Text' },
    secondaryButtonLink: { type: 'text', label: 'Secondary Button Link' },
    showImage: {
        type: 'radio', label: 'Show Image',
        options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
    },
    imageUrl: { type: 'text', label: 'Image URL' },
    imagePosition: {
        type: 'select', label: 'Image Position',
        options: [
            { label: 'Left', value: 'left' },
            { label: 'Right', value: 'right' },
            { label: 'Background', value: 'background' },
        ],
    },
    imageAlt: { type: 'text', label: 'Image Alt Text' },
};
// ── All flat fields ─────────────────────────────────────────────────────────
const allFields = {
    ...contentFields,
    ...heroTypographyFields,
    ...sharedBackgroundFields,
    ...sharedSectionLayoutFields,
};
// ── Component ───────────────────────────────────────────────────────────────
export const HeroSection = {
    label: 'Hero Section',
    fields: allFields,
    // A new hero makes no claim and links to pages every store has (E12-T03, D88).
    defaultProps: {
        title: 'Welcome to our store',
        subtitle: 'Browse our products',
        description: '',
        showPrimaryButton: true,
        primaryButtonText: 'Shop all products',
        primaryButtonLink: '/store',
        showSecondaryButton: false,
        secondaryButtonText: 'Contact us',
        secondaryButtonLink: '/customer-service',
        showImage: true,
        imageUrl: '',
        imagePosition: 'right',
        imageAlt: '',
        // Typography (fontSize/fontWeight drive the title, textTransform/
        // letterSpacing drive the subtitle eyebrow)
        fontSize: '5xl',
        fontWeight: 'bold',
        lineHeight: 'normal',
        textTransform: 'none',
        letterSpacing: 'normal',
        textColor: 'text.primary',
        // Background (shared section control model): the page's own background until the merchant chooses one
        backgroundScheme: '',
        backgroundImage: '',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overlayColor: '',
        overlayOpacity: '40',
        gradientFrom: '',
        gradientTo: '',
        backgroundColor: 'ui.background',
        // Section layout (shared)
        density: 'spacious',
        contentWidth: 'wide',
        contentAlign: 'left',
        verticalAlign: 'middle',
        minHeight: 'lg',
    },
    render: (props) => {
        const { imagePosition = 'right', contentAlign = 'left', verticalAlign = 'middle', } = props;
        // A background scheme decides the text color too (the section shell sets it); without one the block's own.
        const textColor = props.backgroundScheme ? undefined : resolveColor(props.textColor);
        const isBackground = imagePosition === 'background';
        // Legacy hero data kept the background image in `imageUrl` when
        // imagePosition === 'background' — fall back to it when the shared
        // backgroundImage field is empty so existing content keeps rendering.
        const backgroundImage = isBackground
            ? (props.backgroundImage || (props.showImage ? props.imageUrl : ''))
            : props.backgroundImage;
        const textAlignClass = TEXT_ALIGN_CLASSES[contentAlign] || 'text-left';
        // Title: size + weight (+ line height). Subtitle: transform + tracking.
        const titleTypography = buildTypographyClasses({
            fontSize: props.fontSize,
            fontWeight: props.fontWeight,
            lineHeight: props.lineHeight,
        });
        const subtitleTypography = buildTypographyClasses({
            textTransform: props.textTransform,
            letterSpacing: props.letterSpacing,
        });
        return (_jsxs(SectionShell, { ...props, backgroundImage: backgroundImage, className: "overflow-hidden", contentClassName: "px-4", children: [_jsx("style", { children: `
          @media (max-width: 767px) {
            .hero-split { flex-direction: column !important; }
            .hero-split-half { width: 100% !important; }
          }
        ` }), _jsxs("div", { className: `hero-split flex-1 w-full flex ${isBackground
                        ? 'flex-col'
                        : imagePosition === 'left'
                            ? 'flex-row-reverse'
                            : 'flex-row'} gap-8 items-center ${textAlignClass}`, children: [_jsxs("div", { className: `hero-split-half flex flex-col ${VERTICAL_JUSTIFY[verticalAlign] || 'justify-center'} ${HORIZONTAL_ITEMS[contentAlign] || 'items-start'} ${isBackground ? 'w-full' : 'w-1/2'}`, children: [props.subtitle && (_jsx("p", { className: `text-sm font-semibold mb-2 ${subtitleTypography}`, style: { color: textColor, opacity: 0.8 }, children: props.subtitle })), _jsx("h1", { className: `${titleTypography || 'text-5xl font-bold'} mb-4`, style: { color: textColor }, children: props.title }), props.description && (_jsx("p", { className: `text-xl mb-8 max-w-2xl ${contentAlign === 'center'
                                        ? 'mx-auto'
                                        : contentAlign === 'right'
                                            ? 'ml-auto'
                                            : ''}`, style: { color: textColor, opacity: 0.9 }, children: props.description })), _jsxs("div", { className: `flex flex-wrap gap-4 ${BUTTON_JUSTIFY[contentAlign] || 'justify-start'}`, children: [props.showPrimaryButton && (_jsx("a", { href: props.primaryButtonLink, className: "px-8 py-3 font-semibold rounded-lg transition hover:opacity-90", style: {
                                                backgroundColor: resolveColor('button.primary.background'),
                                                color: resolveColor('button.primary.text'),
                                            }, children: props.primaryButtonText })), props.showSecondaryButton && (_jsx("a", { href: props.secondaryButtonLink, className: "px-8 py-3 border-2 font-semibold rounded-lg transition hover:opacity-80", style: {
                                                borderColor: textColor,
                                                color: textColor,
                                            }, children: props.secondaryButtonText }))] })] }), props.showImage && !isBackground && props.imageUrl && (_jsx("div", { className: "hero-split-half w-1/2 flex items-center justify-center", children: _jsx("img", { src: props.imageUrl, alt: props.imageAlt, className: "max-w-full h-auto rounded-lg shadow-2xl" }) }))] })] }));
    },
};
export default HeroSection;
//# sourceMappingURL=Hero.js.map