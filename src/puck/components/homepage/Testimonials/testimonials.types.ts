/**
 * Testimonials props — used by the Puck ComponentConfig and the AI meta file.
 * The editor layer (launchstore-frontend) and the renderer layer
 * (launchstore-storefront) both consume this type.
 */

/** One review, as the merchant writes it in the block. */
export interface TestimonialItem {
  id?: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
  date: string;
}

export interface TestimonialsProps {
  /** Unique id used by Puck patch operations */
  id?: string;

  // Content
  sectionTitle: string;
  sectionSubtitle: string;
  showTitle: boolean;
  /** The reviews to show. A block that has none shows an empty state. */
  testimonials?: TestimonialItem[];

  // Display Mode
  displayMode: 'grid' | 'carousel';
  layout: 'card' | 'quote' | 'minimal';

  // Grid Settings
  columns: number;
  columnsTablet?: number;
  columnsMobile?: number;
  maxTestimonials: number;

  // Carousel Settings (Swiper)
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

  // Display Options
  showAvatar: boolean;
  showName: boolean;
  showRole: boolean;
  showRating: boolean;
  showDate: boolean;

  // Styling
  backgroundColor: string;
  textColor: string;
  cardBackground: string;
  accentColor: string;
  /** Tailwind radius scale value — see RADIUS_OPTIONS in the design system. */
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

  // Background (shared section control model: image > gradient > scheme > color)
  backgroundScheme?: string;
  backgroundImage?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
  overlayColor?: string;
  overlayOpacity?: string;
  gradientFrom?: string;
  gradientTo?: string;

  // Section layout (shared)
  density?: string;
  contentWidth?: string;
  contentAlign?: string;
  verticalAlign?: string;
  minHeight?: string;
}
