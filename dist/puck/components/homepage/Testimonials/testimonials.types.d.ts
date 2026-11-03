/**
 * Testimonials props — used by the Puck ComponentConfig and the AI meta file.
 * The editor layer (launchstore-frontend) and the renderer layer
 * (launchstore-storefront) both consume this type.
 */
export interface TestimonialsProps {
    /** Unique id used by Puck patch operations */
    id?: string;
    sectionTitle: string;
    sectionSubtitle: string;
    showTitle: boolean;
    displayMode: 'grid' | 'carousel';
    layout: 'card' | 'quote' | 'minimal';
    columns: number;
    columnsTablet?: number;
    columnsMobile?: number;
    maxTestimonials: number;
    slidesPerView: number;
    slidesPerViewTablet: number;
    slidesPerViewMobile: number;
    spaceBetween: number;
    autoplay: boolean;
    autoplayDelay: number;
    loop: boolean;
    navigation: boolean;
    pagination: boolean;
    effect: 'slide' | 'fade';
    showAvatar: boolean;
    showName: boolean;
    showRole: boolean;
    showRating: boolean;
    showDate: boolean;
    backgroundColor: string;
    textColor: string;
    cardBackground: string;
    accentColor: string;
    /** Tailwind radius scale value — see RADIUS_OPTIONS in the design system. */
    borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
    backgroundScheme?: string;
    backgroundImage?: string;
    backgroundSize?: string;
    backgroundPosition?: string;
    overlayColor?: string;
    overlayOpacity?: string;
    gradientFrom?: string;
    gradientTo?: string;
    density?: string;
    contentWidth?: string;
    contentAlign?: string;
    verticalAlign?: string;
    minHeight?: string;
}
//# sourceMappingURL=testimonials.types.d.ts.map