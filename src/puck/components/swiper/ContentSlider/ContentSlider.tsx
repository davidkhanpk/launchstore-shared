import React from 'react';
import { SwiperSlide } from 'swiper/react';
import type { ComponentConfig } from '@puckeditor/core';
import type { ContentSliderProps, ContentSlide, ContentSliderEffect } from './contentslider.types';
import { SwiperBase } from '../../shared/SwiperBase';
import {
  sharedLayoutFields,
  buildLayoutClasses,
  defaultLayoutProps,
} from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';

const HEIGHT: Record<string, string> = { sm: 'h-[400px]', md: 'h-[500px]', lg: 'h-[600px]', xl: 'h-[700px]', full: 'h-screen' };
const CONTENT_ALIGN: Record<string, string> = { left: 'items-start text-left', center: 'items-center text-center', right: 'items-end text-right' };

const RADIO_YES_NO = [{ label: 'Yes', value: true }, { label: 'No', value: false }];

// ── Content fields (component-specific) ─────────────────────────────────────

const contentFields = {
  slides: {
    type: 'array' as const,
    label: 'Slides',
    arrayFields: {
      title: { type: 'text' as const, label: 'Title' },
      description: { type: 'textarea' as const, label: 'Description' },
      backgroundImage: { type: 'text' as const, label: 'Background Image URL' },
      backgroundColor: { type: 'text' as const, label: 'Background Color (hex or theme token)' },
      textColor: { type: 'text' as const, label: 'Text Color (hex or theme token)' },
      buttonText: { type: 'text' as const, label: 'Button Text' },
      buttonLink: { type: 'text' as const, label: 'Button Link' },
      buttonColor: { type: 'text' as const, label: 'Button Color (hex or theme token)' },
      buttonTextColor: { type: 'text' as const, label: 'Button Text Color (hex or theme token)' },
      htmlContent: { type: 'textarea' as const, label: 'Custom HTML (optional)' },
    },
    // A new slide starts blank, with no claim and a link to a page every store has (D88).
    defaultItemProps: {
      title: 'New slide', description: '',
      backgroundImage: '', backgroundColor: 'brand.primary', textColor: 'text.inverse',
      buttonText: 'Shop now', buttonLink: '/store', buttonColor: 'brand.accent', buttonTextColor: 'text.inverse', htmlContent: '',
    },
  } as any,
  slideHeight: {
    type: 'select' as const, label: 'Slide Height',
    options: [
      { label: 'Small (400px)', value: 'sm' }, { label: 'Medium (500px)', value: 'md' },
      { label: 'Large (600px)', value: 'lg' }, { label: 'Extra Large (700px)', value: 'xl' },
      { label: 'Full Screen', value: 'full' },
    ],
  },
  contentWidth: {
    type: 'select' as const, label: 'Content Width',
    options: [{ label: 'Full Width', value: 'full' }, { label: 'Contained', value: 'contained' }],
  },
  contentPosition: {
    type: 'select' as const, label: 'Content Position',
    options: [{ label: 'Left', value: 'left' }, { label: 'Center', value: 'center' }, { label: 'Right', value: 'right' }],
  },
};

// ── Carousel fields (component-specific) ────────────────────────────────────

const carouselFields = {
  effect: {
    type: 'select' as const, label: 'Transition Effect',
    options: [
      { label: 'Slide', value: 'slide' }, { label: 'Fade', value: 'fade' }, { label: 'Cube', value: 'cube' },
      { label: 'Coverflow', value: 'coverflow' }, { label: 'Flip', value: 'flip' },
    ],
  },
  speed: { type: 'number' as const, label: 'Transition Speed (ms)' },
  loop: { type: 'radio' as const, label: 'Loop', options: RADIO_YES_NO },
  showNavigation: { type: 'radio' as const, label: 'Show Navigation Arrows', options: RADIO_YES_NO },
  navigationColor: { type: 'text' as const, label: 'Navigation Color (hex or theme token)' },
  navigationPosition: {
    type: 'select' as const, label: 'Navigation Position',
    options: [{ label: 'Center', value: 'center' }, { label: 'Bottom', value: 'bottom' }],
  },
  showPagination: { type: 'radio' as const, label: 'Show Pagination', options: RADIO_YES_NO },
  paginationType: {
    type: 'select' as const, label: 'Pagination Type',
    options: [{ label: 'Bullets', value: 'bullets' }, { label: 'Fraction (1/5)', value: 'fraction' }, { label: 'Progress Bar', value: 'progressbar' }],
  },
  paginationColor: { type: 'text' as const, label: 'Pagination Color (hex or theme token)' },
  enableAutoplay: { type: 'radio' as const, label: 'Enable Autoplay', options: RADIO_YES_NO },
  autoplayDelay: { type: 'number' as const, label: 'Autoplay Delay (ms)' },
  pauseOnHover: { type: 'radio' as const, label: 'Pause on Hover', options: RADIO_YES_NO },
};

// ── Overlay fields (component-specific) ─────────────────────────────────────

const overlayFields = {
  enableOverlay: { type: 'radio' as const, label: 'Enable Image Overlay', options: RADIO_YES_NO },
  overlayColor: { type: 'text' as const, label: 'Overlay Color (hex or theme token)' },
  overlayOpacity: { type: 'number' as const, label: 'Overlay Opacity (%)' },
};

// ── All flat fields ─────────────────────────────────────────────────────────

const allFields = {
  ...contentFields,
  ...carouselFields,
  ...overlayFields,
  ...sharedLayoutFields,
};

// ── Component ───────────────────────────────────────────────────────────────

export const ContentSlider: ComponentConfig<ContentSliderProps> = {
  label: 'Content Slider (Swiper)',
  fields: allFields as any,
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
  } as ContentSliderProps,
  render: (rawProps: any) => {
    const props = rawProps as ContentSliderProps;
    const heightCls = HEIGHT[(props.slideHeight as string) || 'lg'] || HEIGHT.lg;
    const alignCls = CONTENT_ALIGN[(props.contentPosition as string) || 'center'] || CONTENT_ALIGN.center;
    const slides = props.slides ?? [];

    const wrapperClassName = [
      'content-slider',
      buildLayoutClasses({
        marginTop: (rawProps as any).marginTop,
        marginBottom: (rawProps as any).marginBottom,
        paddingX: (rawProps as any).paddingX,
        paddingY: (rawProps as any).paddingY,
      }),
    ].filter(Boolean).join(' ');

    if (slides.length === 0) {
      return (
        <div className={wrapperClassName}>
          <p className="py-16 text-center text-gray-500">No slides yet.</p>
        </div>
      );
    }

    return (
      <div className={wrapperClassName}>
        {/* Fixed slide heights are capped on phones (Full Screen keeps its
            viewport height). Needs !important against the storefront's
            important:true Tailwind build. */}
        {props.slideHeight !== 'full' && (
          <style>{`@media (max-width: 767px) { .content-slider-fixed-height { height: min(70vh, 460px) !important; min-height: 340px !important; } }`}</style>
        )}
        <SwiperBase
          breakpoints={{ mobile: 1, tablet: 1, desktop: 1 }}
          spaceBetween={0}
          effect={props.effect as ContentSliderEffect}
          speed={props.speed}
          loop={props.loop}
          navigation={props.showNavigation}
          navigationColor={props.navigationColor}
          pagination={props.showPagination}
          paginationType={props.paginationType}
          paginationColor={props.paginationColor}
          autoplay={props.enableAutoplay ? { delay: props.autoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: props.pauseOnHover } : false}
          className={`${heightCls}${props.slideHeight !== 'full' ? ' content-slider-fixed-height' : ''}`}
        >
          {slides.map((stored, i) => {
            // Colors are hex codes or theme token paths (D81).
            const slide = {
              ...stored,
              backgroundColor: resolveColor(stored.backgroundColor) || stored.backgroundColor,
              textColor: resolveColor(stored.textColor) || stored.textColor,
              buttonColor: resolveColor(stored.buttonColor) || stored.buttonColor,
              buttonTextColor: resolveColor(stored.buttonTextColor || 'text.inverse'),
            };
            return (
            <SwiperSlide key={i}>
              <div className="slide-content relative w-full h-full flex flex-col justify-center" style={{
                backgroundColor: slide.backgroundColor,
                backgroundImage: slide.backgroundImage ? `url(${slide.backgroundImage})` : undefined,
                backgroundSize: 'cover', backgroundPosition: 'center',
              }}>
                {props.enableOverlay && slide.backgroundImage && (
                  <div className="absolute inset-0" style={{ backgroundColor: resolveColor(props.overlayColor) || props.overlayColor, opacity: props.overlayOpacity / 100 }} />
                )}
                <div className={`relative z-10 ${props.contentWidth === 'contained' ? 'container mx-auto px-4' : 'px-8'}`}>
                  <div className={`flex flex-col ${alignCls} gap-6 max-w-2xl ${props.contentPosition === 'center' ? 'mx-auto' : ''}`}>
                    {slide.htmlContent ? (
                      <div dangerouslySetInnerHTML={{ __html: slide.htmlContent }} style={{ color: slide.textColor }} />
                    ) : (
                      <>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold" style={{ color: slide.textColor }}>{slide.title}</h2>
                        <p className="text-lg md:text-xl lg:text-2xl" style={{ color: slide.textColor }}>{slide.description}</p>
                        {slide.buttonText && (
                          <div>
                            <a href={slide.buttonLink} className="inline-block px-8 py-4 text-lg font-semibold rounded-lg transition-transform hover:scale-105" style={{ backgroundColor: slide.buttonColor, color: slide.buttonTextColor }}>
                              {slide.buttonText}
                            </a>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
            );
          })}
        </SwiperBase>
      </div>
    );
  },
};

export default ContentSlider;
