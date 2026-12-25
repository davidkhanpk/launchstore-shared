/**
 * Testimonials — AI capability metadata.
 *
 * Consumed by scripts/build-registry.ts which generates dist/registry.json
 * for the backend's AI prompt (powers "what can you build").
 *
 * Shape is validated by the build script — failed validations fail the CI
 * build.
 */
export declare const testimonialsMeta: {
    /** Must match the Puck `label` field (the type used in puck data) */
    readonly name: "Testimonials";
    /** Display name in the AI prompt */
    readonly label: "Testimonials";
    /** Short description — surfaced in Tier 3 catalog */
    readonly description: "A grid or carousel of customer reviews. The reviews are written in the block (name, role, text, rating, optional avatar and date). A block with no reviews shows an empty state; it never shows reviews the merchant did not write.";
    /** Category for grouping in the AI prompt */
    readonly category: "homepage";
    /** User-intent keywords the AI can match against */
    readonly intent: readonly ["social-proof", "reviews", "testimonials", "quotes", "trust", "ratings"];
    /** Visual role on the page */
    readonly visualRole: "mid-page";
    /** Does the component need data fetched at render time? */
    readonly dataDeps: readonly [];
    /** The reviews are the block's own list; no fetch. Only use the block with reviews the merchant supplied. */
    readonly dataDepsNote: "The reviews come from the `testimonials` list of the block, not from a reviews service. An empty list renders \"No testimonials yet.\".";
    /** Prop names that contain user-facing copy */
    readonly copyFields: readonly ["sectionTitle", "sectionSubtitle", "testimonials[].name", "testimonials[].role", "testimonials[].text", "testimonials[].date"];
    /** Prop names that accept theme tokens */
    readonly themeable: readonly ["backgroundColor", "textColor", "cardBackground", "accentColor"];
    /** Accessibility risk level for AI-generated variants */
    readonly a11yRisk: "low";
    /** How the component behaves on small viewports */
    readonly mobileBehavior: "responsive";
    /** Tags for the discover_components semantic search (E2 T-006) */
    readonly searchTags: readonly ["testimonials", "reviews", "social-proof", "quotes", "ratings", "carousel", "trust", "mid-page"];
    /** Prop schema — mirrors testimonials.types.ts for build-time validation */
    readonly props: {
        readonly sectionTitle: {
            readonly type: "string";
            readonly description: "Section heading";
        };
        readonly sectionSubtitle: {
            readonly type: "string";
            readonly description: "Section subheading";
        };
        readonly showTitle: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly testimonials: {
            readonly type: "array";
            readonly description: "The reviews to show: name, role, text, rating, avatar, date";
        };
        readonly displayMode: {
            readonly type: "enum";
            readonly options: readonly ["grid", "carousel"];
        };
        readonly layout: {
            readonly type: "enum";
            readonly options: readonly ["card", "quote", "minimal"];
        };
        readonly columns: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 4;
            readonly description: "Grid columns on desktop";
        };
        readonly columnsTablet: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 3;
            readonly description: "Grid columns on tablet";
        };
        readonly columnsMobile: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 2;
            readonly description: "Grid columns on mobile";
        };
        readonly maxTestimonials: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 20;
        };
        readonly slidesPerView: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 3;
        };
        readonly slidesPerViewTablet: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 2;
        };
        readonly slidesPerViewMobile: {
            readonly type: "number";
            readonly min: 1;
            readonly max: 1;
        };
        readonly spaceBetween: {
            readonly type: "number";
            readonly min: 0;
            readonly max: 100;
        };
        readonly autoplay: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly autoplayDelay: {
            readonly type: "number";
            readonly min: 2000;
            readonly max: 10000;
        };
        readonly loop: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly navigation: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly pagination: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly effect: {
            readonly type: "enum";
            readonly options: readonly ["slide", "fade"];
        };
        readonly showAvatar: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly showName: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly showRole: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly showRating: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly showDate: {
            readonly type: "boolean";
            readonly required: true;
        };
        readonly backgroundColor: {
            readonly type: "string";
        };
        readonly textColor: {
            readonly type: "string";
        };
        readonly cardBackground: {
            readonly type: "string";
        };
        readonly accentColor: {
            readonly type: "string";
        };
        readonly borderRadius: {
            readonly type: "enum";
            readonly options: readonly ["none", "sm", "md", "lg", "xl"];
        };
    };
};
export type TestimonialsMeta = typeof testimonialsMeta;
//# sourceMappingURL=testimonials.meta.d.ts.map