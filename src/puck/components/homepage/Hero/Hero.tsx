/**
 * Hero Puck component — render function + inline accordion fields + default props.
 *
 * Migrated to the ecommerce section control model: SectionShell provides the
 * background surface (scheme | image + overlay | gradient | color), density,
 * content width, alignment, and min-height. The typography fields drive the
 * headline (size / weight) and the subtitle eyebrow (transform / tracking).
 *
 * Consumed by both:
 *   - launchstore-frontend (editor — extends fields with custom widgets)
 *   - launchstore-storefront (renderer — uses as-is)
 */
import React from 'react';
import type { ComponentConfig } from '@puckeditor/core';
import type { HeroSectionProps } from './hero.types';
import {
  SectionShell,
  sharedBackgroundFields,
  sharedSectionLayoutFields,
  sharedTypographyFields,
  buildTypographyClasses,
} from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';

// Text alignment is handled by the section-level `contentAlign` control —
// drop the standalone textAlign field to avoid two competing controls.
const { textAlign: _textAlign, ...heroTypographyFields } = sharedTypographyFields;

const TEXT_ALIGN_CLASSES: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const VERTICAL_JUSTIFY: Record<string, string> = {
  top: 'justify-start',
  middle: 'justify-center',
  bottom: 'justify-end',
};

const HORIZONTAL_ITEMS: Record<string, string> = {
  left: 'items-start',
  center: 'items-center',
  right: 'items-end',
};

const BUTTON_JUSTIFY: Record<string, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
};

// ── Content fields (title, subtitle, description, buttons, image) ───────────

const contentFields = {
  title: { type: 'text' as const, label: 'Title' },
  subtitle: { type: 'text' as const, label: 'Subtitle' },
  description: { type: 'textarea' as const, label: 'Description' },

  showPrimaryButton: {
    type: 'radio' as const, label: 'Show Primary Button',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  primaryButtonText: { type: 'text' as const, label: 'Primary Button Text' },
  primaryButtonLink: { type: 'text' as const, label: 'Primary Button Link' },

  showSecondaryButton: {
    type: 'radio' as const, label: 'Show Secondary Button',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  secondaryButtonText: { type: 'text' as const, label: 'Secondary Button Text' },
  secondaryButtonLink: { type: 'text' as const, label: 'Secondary Button Link' },

  showImage: {
    type: 'radio' as const, label: 'Show Image',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  imageUrl: { type: 'text' as const, label: 'Image URL' },
  imagePosition: {
    type: 'select' as const, label: 'Image Position',
    options: [
      { label: 'Left', value: 'left' },
      { label: 'Right', value: 'right' },
      { label: 'Background', value: 'background' },
    ],
  },
  imageAlt: { type: 'text' as const, label: 'Image Alt Text' },
};

// ── All flat fields ─────────────────────────────────────────────────────────

const allFields = {
  ...contentFields,
  ...heroTypographyFields,
  ...sharedBackgroundFields,
  ...sharedSectionLayoutFields,
};

// ── Component ───────────────────────────────────────────────────────────────

export const HeroSection: ComponentConfig<HeroSectionProps> = {
  label: 'Hero Section',
  fields: allFields as any,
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
  } as HeroSectionProps,
  render: (props) => {
    const {
      imagePosition = 'right',
      contentAlign = 'left',
      verticalAlign = 'middle',
    } = props;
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

    return (
      <SectionShell
        {...props}
        backgroundImage={backgroundImage}
        className="overflow-hidden"
        contentClassName="px-4"
      >
        {/* Mobile stacking via a self-contained media query — works regardless of
            the consumer's Tailwind config (overrides need !important because the
            storefront's Tailwind compiles utilities with important:true). */}
        <style>{`
          @media (max-width: 767px) {
            .hero-split { flex-direction: column !important; }
            .hero-split-half { width: 100% !important; }
          }
        `}</style>
        <div
          className={`hero-split flex-1 w-full flex ${
            isBackground
              ? 'flex-col'
              : imagePosition === 'left'
              ? 'flex-row-reverse'
              : 'flex-row'
          } gap-8 items-center ${textAlignClass}`}
        >
          <div
            className={`hero-split-half flex flex-col ${VERTICAL_JUSTIFY[verticalAlign] || 'justify-center'} ${
              HORIZONTAL_ITEMS[contentAlign] || 'items-start'
            } ${isBackground ? 'w-full' : 'w-1/2'}`}
          >
            {props.subtitle && (
              <p
                className={`text-sm font-semibold mb-2 ${subtitleTypography}`}
                style={{ color: textColor, opacity: 0.8 }}
              >
                {props.subtitle}
              </p>
            )}

            <h1 className={`${titleTypography || 'text-5xl font-bold'} mb-4`} style={{ color: textColor }}>
              {props.title}
            </h1>

            {props.description && (
              <p
                className={`text-xl mb-8 max-w-2xl ${
                  contentAlign === 'center'
                    ? 'mx-auto'
                    : contentAlign === 'right'
                    ? 'ml-auto'
                    : ''
                }`}
                style={{ color: textColor, opacity: 0.9 }}
              >
                {props.description}
              </p>
            )}

            <div className={`flex flex-wrap gap-4 ${BUTTON_JUSTIFY[contentAlign] || 'justify-start'}`}>
              {props.showPrimaryButton && (
                <a
                  href={props.primaryButtonLink}
                  className="px-8 py-3 font-semibold rounded-lg transition hover:opacity-90"
                  style={{
                    backgroundColor: resolveColor('button.primary.background'),
                    color: resolveColor('button.primary.text'),
                  }}
                >
                  {props.primaryButtonText}
                </a>
              )}

              {props.showSecondaryButton && (
                <a
                  href={props.secondaryButtonLink}
                  className="px-8 py-3 border-2 font-semibold rounded-lg transition hover:opacity-80"
                  style={{
                    borderColor: textColor,
                    color: textColor,
                  }}
                >
                  {props.secondaryButtonText}
                </a>
              )}
            </div>
          </div>

          {/* No image until the merchant gives one: an empty address would show a broken image. */}
          {props.showImage && !isBackground && props.imageUrl && (
            <div className="hero-split-half w-1/2 flex items-center justify-center">
              <img
                src={props.imageUrl}
                alt={props.imageAlt}
                className="max-w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          )}
        </div>
      </SectionShell>
    );
  },
};

export default HeroSection;
