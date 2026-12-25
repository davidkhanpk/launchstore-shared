'use client';

/**
 * Testimonials Puck component — render + inline accordion fields + defaultProps.
 *
 * Migrated to the ecommerce section control model: SectionShell provides the
 * background surface (scheme | image + overlay | gradient | color), density,
 * content width, and alignment.
 *
 * Both consumers import `Testimonials` from here:
 *   - launchstore-frontend (Puck editor) — extends color fields with ColorField
 *   - launchstore-storefront (renderer) — uses the base fields as-is
 *
 * The reviews are the `testimonials` list of the block: the merchant writes them
 * in the editor, and a consumer may hand in a list of the same shape. A new
 * block starts empty and shows an empty state, so a store never shows a review
 * that nobody wrote (E12-T03, D88). The block used to carry four invented
 * reviews with photos from a third-party site.
 */
import React from 'react';
import type { ComponentConfig } from '@puckeditor/core';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { resolveColor } from '../../../../theme/resolveColor';
import {
  SectionShell,
  sharedBackgroundFields,
  sharedSectionLayoutFields,
  RADIUS_OPTIONS,
  responsiveGrid,
} from '../../../design-system';
import type { TestimonialItem, TestimonialsProps } from './testimonials.types';

// Static lookups so Tailwind can see the classes at build time.
const RADIUS_CLASSES: Record<string, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full',
};
const TEXT_ALIGN_CLASSES: Record<string, string> = {
  left: 'text-left', center: 'text-center', right: 'text-right',
};

function renderStars(rating: number, filled: string, empty: string) {
  const count = Math.min(5, Math.max(0, Math.round(rating || 0)));
  return (
    <div className="flex gap-1" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: i < count ? filled : empty }}>
          ★
        </span>
      ))}
    </div>
  );
}

const testimonialItemFields = {
  name: { type: 'text' as const, label: 'Name' },
  role: { type: 'text' as const, label: 'Role or company' },
  text: { type: 'textarea' as const, label: 'Review' },
  rating: { type: 'number' as const, label: 'Rating (1 to 5)', min: 1, max: 5 },
  avatar: { type: 'text' as const, label: 'Avatar URL (optional)' },
  date: { type: 'text' as const, label: 'Date (optional)' },
};

// ── Content fields (section header + display toggles) ───────────────────────

const contentFields = {
  sectionTitle: { type: 'text' as const, label: 'Section Title' },
  sectionSubtitle: { type: 'text' as const, label: 'Section Subtitle' },
  showTitle: {
    type: 'radio' as const, label: 'Show Section Title',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  testimonials: {
    type: 'array' as const,
    label: 'Testimonials',
    arrayFields: testimonialItemFields,
    defaultItemProps: { name: '', role: '', text: '', rating: 5, avatar: '', date: '' },
    getItemSummary: (item: TestimonialItem) => item?.name || item?.text || 'Testimonial',
  },
  layout: {
    type: 'select' as const, label: 'Testimonial Layout',
    options: [
      { label: 'Card', value: 'card' },
      { label: 'Quote', value: 'quote' },
      { label: 'Minimal', value: 'minimal' },
    ],
  },
  maxTestimonials: { type: 'number' as const, label: 'Maximum Testimonials', min: 1, max: 20 },
  showAvatar: {
    type: 'radio' as const, label: 'Show Avatar',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  showName: {
    type: 'radio' as const, label: 'Show Customer Name',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  showRole: {
    type: 'radio' as const, label: 'Show Role/Company',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  showRating: {
    type: 'radio' as const, label: 'Show Star Rating',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  showDate: {
    type: 'radio' as const, label: 'Show Date',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
};

// ── Layout fields (display mode + grid + carousel) ──────────────────────────

const layoutFields = {
  displayMode: {
    type: 'select' as const, label: 'Display Mode',
    options: [
      { label: 'Grid', value: 'grid' },
      { label: 'Carousel (Swiper)', value: 'carousel' },
    ],
  },
  columns: { type: 'number' as const, label: 'Columns (Grid — Desktop)', min: 1, max: 4 },
  columnsTablet: { type: 'number' as const, label: 'Columns — Tablet (Grid)', min: 1, max: 3 },
  columnsMobile: { type: 'number' as const, label: 'Columns — Mobile (Grid)', min: 1, max: 2 },
  slidesPerView: { type: 'number' as const, label: 'Slides Per View (Desktop)', min: 1, max: 3 },
  slidesPerViewTablet: { type: 'number' as const, label: 'Slides Per View — Tablet', min: 1, max: 2 },
  slidesPerViewMobile: { type: 'number' as const, label: 'Slides Per View — Mobile', min: 1, max: 1 },
  spaceBetween: { type: 'number' as const, label: 'Space Between Slides (px)', min: 0, max: 100 },
  autoplay: {
    type: 'radio' as const, label: 'Auto-play Carousel',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  autoplayDelay: { type: 'number' as const, label: 'Auto-play Delay (ms)', min: 2000, max: 10000 },
  loop: {
    type: 'radio' as const, label: 'Loop Carousel',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  navigation: {
    type: 'radio' as const, label: 'Show Navigation Arrows',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  pagination: {
    type: 'radio' as const, label: 'Show Pagination',
    options: [{ label: 'Yes', value: true }, { label: 'No', value: false }],
  },
  effect: {
    type: 'select' as const, label: 'Transition Effect',
    options: [
      { label: 'Slide', value: 'slide' },
      { label: 'Fade', value: 'fade' },
    ],
  },
};

// ── Color fields ────────────────────────────────────────────────────────────

const colorFields = {
  backgroundColor: { type: 'text' as const, label: 'Background Color (hex or theme token)' },
  textColor: { type: 'text' as const, label: 'Text Color (hex or theme token)' },
  cardBackground: { type: 'text' as const, label: 'Card Background (hex or theme token)' },
  accentColor: { type: 'text' as const, label: 'Accent Color (hex or theme token)' },
  borderRadius: { type: 'select' as const, label: 'Border Radius', options: RADIUS_OPTIONS },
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

export const Testimonials: ComponentConfig<TestimonialsProps> = {
  label: 'Testimonials',
  fields: allFields as any,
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
  } as TestimonialsProps,
  render: (props) => {
    // When a scheme is active its text color flows from SectionShell; the
    // explicit textColor prop only applies on plain/gradient backgrounds.
    const fg = props.backgroundScheme
      ? undefined
      : (resolveColor(props.textColor) || props.textColor);
    const fgStyle = fg ? { color: fg } : undefined;
    const cardStyle: React.CSSProperties = {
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
      return (
        <SectionShell
          {...props}
          className="overflow-hidden"
          contentClassName="px-4"
        >
          <div className="w-full">
            {props.showTitle && (
              <div className={`${headerAlign} mb-6`}>
                <h2 className="text-4xl font-bold mb-2" style={fgStyle}>
                  {props.sectionTitle}
                </h2>
                {props.sectionSubtitle && (
                  <p className="text-lg opacity-80" style={fgStyle}>
                    {props.sectionSubtitle}
                  </p>
                )}
              </div>
            )}
            <p className={`${headerAlign} text-lg`} style={{ color: muted }}>No testimonials yet.</p>
          </div>
        </SectionShell>
      );
    }

    const renderTestimonial = (testimonial: TestimonialItem, index: number) => (
      <div
        key={testimonial.id || index}
        className={`testimonial-card p-6 ${RADIUS_CLASSES[props.borderRadius] || 'rounded-lg'} shadow-lg`}
        style={cardStyle}
      >
        {props.showRating && <div className="mb-4">{renderStars(testimonial.rating, accent, muted)}</div>}
        {props.layout === 'quote' && (
          <div className="text-6xl mb-4" style={{ color: accent, opacity: 0.2 }}>
            &ldquo;
          </div>
        )}
        <p className="text-lg mb-6 italic" style={fgStyle}>
          &ldquo;{testimonial.text}&rdquo;
        </p>
        {(props.showAvatar || props.showName || props.showRole || props.showDate) && (
          <div className="flex items-center gap-4">
            {/* The name stands next to the photo, so the photo is decorative. */}
            {props.showAvatar && testimonial.avatar && (
              <img src={testimonial.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
            )}
            <div>
              {props.showName && testimonial.name && (
                <p className="font-bold" style={fgStyle}>
                  {testimonial.name}
                </p>
              )}
              {props.showRole && testimonial.role && (
                <p className="text-sm opacity-70" style={fgStyle}>
                  {testimonial.role}
                </p>
              )}
              {props.showDate && testimonial.date && (
                <p className="text-xs opacity-50 mt-1" style={fgStyle}>
                  {testimonial.date}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    );

    // Responsive grid columns (grid display mode): mobile inline (base),
    // tablet/desktop via generated-class media queries.
    const grid = responsiveGrid({
      id: 'testimonials-grid',
      mobile: props.columnsMobile || 1,
      tablet: props.columnsTablet || 2,
      desktop: props.columns,
      gap: 32,
    });

    return (
      <SectionShell
        {...props}
        className="overflow-hidden"
        contentClassName="px-4"
      >
        <div className="w-full">
          {props.showTitle && (
            <div className={`${headerAlign} mb-12`}>
              <h2 className="text-4xl font-bold mb-2" style={fgStyle}>
                {props.sectionTitle}
              </h2>
              {props.sectionSubtitle && (
                <p className="text-lg opacity-80" style={fgStyle}>
                  {props.sectionSubtitle}
                </p>
              )}
            </div>
          )}

          {props.displayMode === 'grid' ? (
            <>
              {grid.styleElement}
              <div className={grid.className} style={grid.style}>
                {testimonials.map(renderTestimonial)}
              </div>
            </>
          ) : (
            <Swiper
              modules={[Navigation, Pagination, Autoplay, EffectFade]}
              slidesPerView={props.slidesPerViewMobile}
              spaceBetween={props.spaceBetween}
              navigation={props.navigation}
              pagination={props.pagination ? { clickable: true } : false}
              autoplay={
                props.autoplay
                  ? { delay: props.autoplayDelay, disableOnInteraction: false }
                  : false
              }
              loop={props.loop}
              effect={props.effect}
              breakpoints={{
                640: { slidesPerView: props.slidesPerViewTablet },
                1024: { slidesPerView: props.slidesPerView },
              }}
              className="testimonials-swiper"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={testimonial.id || testimonial.text}>{renderTestimonial(testimonial, index)}</SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </SectionShell>
    );
  },
};

export default Testimonials;
