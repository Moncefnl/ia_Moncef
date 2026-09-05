export type ProjectType = 'webpage' | 'presentation' | 'document';

export type CardType =
  | 'hero'
  | 'features'
  | 'columns'
  | 'stats'
  | 'pricing'
  | 'testimonials'
  | 'faq'
  | 'cta'
  | 'gallery'
  | 'timeline'
  | 'contact';

export interface FeatureItem {
  id?: string;
  icon?: string;
  title: string;
  description: string;
  tag?: string;
}

export interface StatItem {
  id?: string;
  value: string;
  label: string;
  description?: string;
}

export interface PricingPlan {
  id?: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  buttonText?: string;
  buttonLink?: string;
}

export interface TestimonialItem {
  id?: string;
  quote: string;
  author: string;
  role?: string;
  company?: string;
  avatar?: string;
}

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id?: string;
  url: string;
  title?: string;
  caption?: string;
}

export interface TimelineItem {
  id?: string;
  yearOrStep: string;
  title: string;
  description: string;
}

export interface CardBlock {
  id: string;
  type: CardType;
  badge?: string;
  title: string;
  subtitle?: string;
  content?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: 'right' | 'left' | 'top' | 'bottom' | 'background';
  features?: string[] | FeatureItem[];
  items?: FeatureItem[];
  stats?: StatItem[];
  plans?: PricingPlan[];
  testimonials?: TestimonialItem[];
  faqs?: FaqItem[];
  gallery?: GalleryItem[];
  timeline?: TimelineItem[];
  contactEmail?: string;
  contactPhone?: string;
  contactAddress?: string;
  layout?: 'grid-2' | 'grid-3' | 'grid-4' | 'horizontal' | 'split' | 'card';
}

export interface SiteProject {
  id: string;
  title: string;
  tagline?: string;
  type: ProjectType;
  themeId: string;
  direction: 'ltr' | 'rtl';
  language?: 'ar' | 'en' | 'auto';
  cards: CardBlock[];
  createdAt: string;
  updatedAt: string;
  metaDescription?: string;
  favicon?: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  nameAr: string;
  isDark: boolean;
  previewBg: string;
  previewAccent: string;
  backgroundClass: string;
  cardBgClass: string;
  cardBorderClass: string;
  textPrimaryClass: string;
  textSecondaryClass: string;
  textMutedClass: string;
  accentGradientClass: string;
  accentBgClass: string;
  accentTextClass: string;
  buttonPrimaryClass: string;
  buttonSecondaryClass: string;
  badgeClass: string;
  fontFamily: string;
  headingFont: string;
  // CSS properties for exported files
  cssVariables: {
    bg: string;
    bgSubtle: string;
    cardBg: string;
    cardBorder: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    accent: string;
    accentHover: string;
    accentLight: string;
    accentGradient: string;
  };
}

export interface ExportBundle {
  html: string;
  css: string;
  js: string;
  readme: string;
  json: string;
}
