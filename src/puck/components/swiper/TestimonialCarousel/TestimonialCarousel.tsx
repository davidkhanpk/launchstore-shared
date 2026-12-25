import React from 'react';
import { SwiperSlide } from 'swiper/react';
import type { ComponentConfig } from '@puckeditor/core';
import type {
  TestimonialCarouselProps, TestimonialLayout, TestimonialRadius, TestimonialShadow,
  TestimonialItem, TestimonialEffect,
} from './testimonialcarousel.types';
import { SwiperBase } from '../../shared/SwiperBase';
import {
  sharedLayoutFields,
  buildLayoutClasses,
  defaultLayoutProps,
} from '../../../design-system';
import { resolveColor } from '../../../../theme/resolveColor';

const RADII: Record<TestimonialRadius, string> = {
  none: 'rounded-none', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', '2xl': 'rounded-2xl',
};
const SHADOWS: Record<TestimonialShadow, string> = {
  none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg', xl: 'shadow-xl',
};

const StarSvg = ({ size = 20, filled }: { size?: number; filled?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const Stars = ({ rating, color }: { rating: number; color: string }) => {
  // The empty stars take the theme's border color.
  const empty = resolveColor('ui.border') ?? '';
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: s <= rating ? color : empty }}>
          <StarSvg size={20} filled={s <= rating} />
        </span>
      ))}
    </div>
  );
};

const renderSlide = (testimonial: TestimonialItem, layout: TestimonialLayout, props: TestimonialCarouselProps) => {
  const rad = RADII[(props.borderRadius as TestimonialRadius) || 'lg'];
  const sh = SHADOWS[(props.cardShadow as TestimonialShadow) || 'md'];

  if (layout === 'quote') {
    return (
      <div className={`p-8 h-full flex flex-col ${rad} ${sh} border-l-4`} style={{ backgroundColor: props.cardBackground, color: props.textColor, borderLeftColor: props.accentColor }}>
        <svg className="w-10 h-10 mb-4 opacity-30" fill={props.accentColor} viewBox="0 0 24 24">
          <path d="M6.5 10c-1.5 0-2.5 1-2.5 2.5S5 15 6.5 15 9 14 9 12.5 8 10 6.5 10zm11 0c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5z" />
        </svg>
        <p className="text-lg mb-6 flex-1 leading-relaxed italic">{testimonial.text}</p>
        {props.showRating && <div className="mb-4"><Stars rating={testimonial.rating} color={props.accentColor} /></div>}
        <div className="flex items-center gap-3">
          {props.showAvatar && testimonial.avatar && <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />}
          <div>
            <div className="font-bold text-lg">{testimonial.name}</div>
            {props.showRole && <div className="opacity-70">{testimonial.role}</div>}
          </div>
        </div>
      </div>
    );
  }
  if (layout === 'minimal') {
    return (
      <div className={`p-6 h-full flex flex-col text-center ${rad}`} style={{ backgroundColor: props.cardBackground, color: props.textColor }}>
        {props.showAvatar && testimonial.avatar && <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4" />}
        {props.showRating && <div className="mb-4 flex justify-center"><Stars rating={testimonial.rating} color={props.accentColor} /></div>}
        <p className="text-base mb-4 flex-1 leading-relaxed">{testimonial.text}</p>
        <div className="font-semibold">{testimonial.name}</div>
        {props.showRole && <div className="text-sm opacity-70">{testimonial.role}</div>}
      </div>
    );
  }
  // card
  return (
    <div className={`p-6 h-full flex flex-col ${rad} ${sh}`} style={{ backgroundColor: props.cardBackground, color: props.textColor }}>
      {props.showRating && <div className="mb-4"><Stars rating={testimonial.rating} color={props.accentColor} /></div>}
      <p className="text-base mb-6 flex-1 leading-relaxed">"{testimonial.text}"</p>
      <div className="flex items-center gap-3">
        {props.showAvatar && testimonial.avatar && <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />}
        <div>
          <div className="font-semibold">{testimonial.name}</div>
          {props.showRole && <div className="text-sm opacity-70">{testimonial.role}</div>}
        </div>
      </div>
    </div>
  );
};

export interface TestimonialCarouselWithItems extends TestimonialCarouselProps {
  items?: TestimonialItem[];
}

const RADIO_YES_NO = [{ label: 'Yes', value: true }, { label: 'No', value: false }];

// ── Content fields (component-specific) ─────────────────────────────────────

const contentFields = {
  // The testimonials are the merchant's own: none ship with the block (D88).
  items: {
    type: 'array' as const,
    label: 'Testimonials',
    arrayFields: {
      name: { type: 'text' as const, label: 'Name' },
      role: { type: 'text' as const, label: 'Role or title' },
      avatar: { type: 'text' as const, label: 'Avatar image URL' },
      rating: {
        type: 'select' as const, label: 'Rating',
        options: [
          { label: '5 stars', value: 5 }, { label: '4 stars', value: 4 }, { label: '3 stars', value: 3 },
          { label: '2 stars', value: 2 }, { label: '1 star', value: 1 },
        ],
      },
      text: { type: 'textarea' as const, label: 'Testimonial' },
    },
    defaultItemProps: { name: 'New testimonial', role: '', avatar: '', rating: 5, text: '' },
  } as any,
  layout: {
    type: 'select' as const, label: 'Layout Style',
    options: [{ label: 'Card', value: 'card' }, { label: 'Quote', value: 'quote' }, { label: 'Minimal', value: 'minimal' }],
  },
  showAvatar: { type: 'radio' as const, label: 'Show Avatar', options: RADIO_YES_NO },
  showRating: { type: 'radio' as const, label: 'Show Rating', options: RADIO_YES_NO },
  showRole: { type: 'radio' as const, label: 'Show Role/Title', options: RADIO_YES_NO },
};

// ── Carousel fields (component-specific) ────────────────────────────────────

const carouselFields = {
  cardsPerView: { type: 'number' as const, label: 'Cards Per View (Desktop)' },
  cardsPerViewTablet: { type: 'number' as const, label: 'Cards Per View (Tablet)' },
  cardsPerViewMobile: { type: 'number' as const, label: 'Cards Per View (Mobile)' },
  effect: { type: 'select' as const, label: 'Transition Effect', options: [{ label: 'Slide', value: 'slide' }, { label: 'Fade', value: 'fade' }] },
  showNavigation: { type: 'radio' as const, label: 'Show Navigation Arrows', options: RADIO_YES_NO },
  navigationColor: { type: 'text' as const, label: 'Navigation Color (hex or theme token)' },
  showPagination: { type: 'radio' as const, label: 'Show Pagination', options: RADIO_YES_NO },
  paginationType: { type: 'select' as const, label: 'Pagination Type', options: [{ label: 'Bullets', value: 'bullets' }, { label: 'Fraction', value: 'fraction' }] },
  paginationColor: { type: 'text' as const, label: 'Pagination Color (hex or theme token)' },
  enableAutoplay: { type: 'radio' as const, label: 'Enable Autoplay', options: RADIO_YES_NO },
  autoplayDelay: { type: 'number' as const, label: 'Autoplay Delay (ms)' },
  pauseOnHover: { type: 'radio' as const, label: 'Pause on Hover', options: RADIO_YES_NO },
  loop: { type: 'radio' as const, label: 'Loop', options: RADIO_YES_NO },
  spaceBetween: { type: 'number' as const, label: 'Space Between Cards (px)' },
  centeredSlides: { type: 'radio' as const, label: 'Centered Slides', options: RADIO_YES_NO },
};

// ── Color fields (component-specific) ───────────────────────────────────────

const colorFields = {
  backgroundColor: { type: 'text' as const, label: 'Background Color (hex or theme token)' },
  cardBackground: { type: 'text' as const, label: 'Card Background Color (hex or theme token)' },
  textColor: { type: 'text' as const, label: 'Text Color (hex or theme token)' },
  accentColor: { type: 'text' as const, label: 'Accent Color (ratings/quotes) (hex or theme token)' },
  borderRadius: {
    type: 'select' as const, label: 'Border Radius',
    options: [
      { label: 'None', value: 'none' }, { label: 'Small', value: 'sm' },
      { label: 'Medium', value: 'md' }, { label: 'Large', value: 'lg' },
      { label: 'Extra Large', value: 'xl' }, { label: '2XL', value: '2xl' },
    ],
  },
  cardShadow: {
    type: 'select' as const, label: 'Card Shadow',
    options: [
      { label: 'None', value: 'none' }, { label: 'Small', value: 'sm' }, { label: 'Medium', value: 'md' },
      { label: 'Large', value: 'lg' }, { label: 'Extra Large', value: 'xl' },
    ],
  },
};

// ── All flat fields ─────────────────────────────────────────────────────────

const allFields = {
  ...contentFields,
  ...carouselFields,
  ...colorFields,
  ...sharedLayoutFields,
};

// ── Component ───────────────────────────────────────────────────────────────

export const TestimonialCarousel: ComponentConfig<TestimonialCarouselWithItems> = {
  label: 'Testimonial Carousel (Swiper)',
  fields: allFields as any,
  defaultProps: {
    items: [],
    layout: 'card', cardsPerView: 3, cardsPerViewTablet: 2, cardsPerViewMobile: 1,
    effect: 'slide', showNavigation: true, navigationColor: 'text.primary',
    showPagination: true, paginationType: 'bullets', paginationColor: 'brand.accent',
    enableAutoplay: true, autoplayDelay: 5000, pauseOnHover: true,
    loop: true, spaceBetween: 24, centeredSlides: false,
    showAvatar: true, showRating: true, showRole: true,
    backgroundColor: 'ui.surface', cardBackground: 'ui.background',
    textColor: 'text.primary', accentColor: 'brand.accent',
    borderRadius: 'lg', cardShadow: 'md',
    ...defaultLayoutProps,
    paddingY: 'xl',
    paddingX: 'md',
  } as TestimonialCarouselWithItems,
  render: (rawProps: any) => {
    const { items = [], ...props } = rawProps as TestimonialCarouselWithItems;
    // Colors are hex codes or theme token paths (D81).
    props.backgroundColor = resolveColor(props.backgroundColor) || props.backgroundColor;
    props.cardBackground = resolveColor(props.cardBackground) || props.cardBackground;
    props.textColor = resolveColor(props.textColor) || props.textColor;
    props.accentColor = resolveColor(props.accentColor) || props.accentColor;
    const layout = (props.layout as TestimonialLayout) || 'card';

    const wrapperClassName = [
      'testimonial-carousel',
      buildLayoutClasses({ marginTop: props.marginTop, marginBottom: props.marginBottom, paddingX: props.paddingX, paddingY: props.paddingY }),
    ].filter(Boolean).join(' ');

    const wrapperStyle: React.CSSProperties = {
      backgroundColor: props.backgroundColor,
    };

    if (items.length === 0) {
      return (
        <div className={wrapperClassName} style={wrapperStyle}>
          <p className="max-w-7xl mx-auto py-16 text-center text-gray-500">No testimonials yet.</p>
        </div>
      );
    }

    return (
      <div className={wrapperClassName} style={wrapperStyle}>
        <div className="max-w-7xl mx-auto">
          <SwiperBase
            breakpoints={{ mobile: props.cardsPerViewMobile, tablet: props.cardsPerViewTablet, desktop: props.cardsPerView }}
            spaceBetween={props.spaceBetween}
            effect={props.effect as TestimonialEffect}
            loop={props.loop}
            centeredSlides={props.centeredSlides}
            navigation={props.showNavigation}
            navigationColor={props.navigationColor}
            pagination={props.showPagination}
            paginationType={props.paginationType}
            paginationColor={props.paginationColor}
            autoplay={props.enableAutoplay ? { delay: props.autoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: props.pauseOnHover } : false}
          >
            {items.map((t) => (
              <SwiperSlide key={t.id}>{renderSlide(t, layout, props)}</SwiperSlide>
            ))}
          </SwiperBase>
        </div>
      </div>
    );
  },
};

export default TestimonialCarousel;
