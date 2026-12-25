/**
 * Testimonials — AI capability metadata.
 *
 * Consumed by scripts/build-registry.ts which generates dist/registry.json
 * for the backend's AI prompt (powers "what can you build").
 *
 * Shape is validated by the build script — failed validations fail the CI
 * build.
 */
export const testimonialsMeta = {
    /** Must match the Puck `label` field (the type used in puck data) */
    name: 'Testimonials',
    /** Display name in the AI prompt */
    label: 'Testimonials',
    /** Short description — surfaced in Tier 3 catalog */
    description: 'A grid or carousel of customer reviews. The reviews are written in the block (name, role, text, rating, optional avatar and date). A block with no reviews shows an empty state; it never shows reviews the merchant did not write.',
    /** Category for grouping in the AI prompt */
    category: 'homepage',
    /** User-intent keywords the AI can match against */
    intent: ['social-proof', 'reviews', 'testimonials', 'quotes', 'trust', 'ratings'],
    /** Visual role on the page */
    visualRole: 'mid-page',
    /** Does the component need data fetched at render time? */
    dataDeps: [],
    /** The reviews are the block's own list; no fetch. Only use the block with reviews the merchant supplied. */
    dataDepsNote: 'The reviews come from the `testimonials` list of the block, not from a reviews service. An empty list renders "No testimonials yet.".',
    /** Prop names that contain user-facing copy */
    copyFields: ['sectionTitle', 'sectionSubtitle', 'testimonials[].name', 'testimonials[].role', 'testimonials[].text', 'testimonials[].date'],
    /** Prop names that accept theme tokens */
    themeable: ['backgroundColor', 'textColor', 'cardBackground', 'accentColor'],
    /** Accessibility risk level for AI-generated variants */
    a11yRisk: 'low',
    /** How the component behaves on small viewports */
    mobileBehavior: 'responsive',
    /** Tags for the discover_components semantic search (E2 T-006) */
    searchTags: ['testimonials', 'reviews', 'social-proof', 'quotes', 'ratings', 'carousel', 'trust', 'mid-page'],
    /** Prop schema — mirrors testimonials.types.ts for build-time validation */
    props: {
        sectionTitle: { type: 'string', description: 'Section heading' },
        sectionSubtitle: { type: 'string', description: 'Section subheading' },
        showTitle: { type: 'boolean', required: true },
        testimonials: { type: 'array', description: 'The reviews to show: name, role, text, rating, avatar, date' },
        displayMode: { type: 'enum', options: ['grid', 'carousel'] },
        layout: { type: 'enum', options: ['card', 'quote', 'minimal'] },
        columns: { type: 'number', min: 1, max: 4, description: 'Grid columns on desktop' },
        columnsTablet: { type: 'number', min: 1, max: 3, description: 'Grid columns on tablet' },
        columnsMobile: { type: 'number', min: 1, max: 2, description: 'Grid columns on mobile' },
        maxTestimonials: { type: 'number', min: 1, max: 20 },
        slidesPerView: { type: 'number', min: 1, max: 3 },
        slidesPerViewTablet: { type: 'number', min: 1, max: 2 },
        slidesPerViewMobile: { type: 'number', min: 1, max: 1 },
        spaceBetween: { type: 'number', min: 0, max: 100 },
        autoplay: { type: 'boolean', required: true },
        autoplayDelay: { type: 'number', min: 2000, max: 10000 },
        loop: { type: 'boolean', required: true },
        navigation: { type: 'boolean', required: true },
        pagination: { type: 'boolean', required: true },
        effect: { type: 'enum', options: ['slide', 'fade'] },
        showAvatar: { type: 'boolean', required: true },
        showName: { type: 'boolean', required: true },
        showRole: { type: 'boolean', required: true },
        showRating: { type: 'boolean', required: true },
        showDate: { type: 'boolean', required: true },
        backgroundColor: { type: 'string' },
        textColor: { type: 'string' },
        cardBackground: { type: 'string' },
        accentColor: { type: 'string' },
        borderRadius: { type: 'enum', options: ['none', 'sm', 'md', 'lg', 'xl'] },
    },
};
//# sourceMappingURL=testimonials.meta.js.map