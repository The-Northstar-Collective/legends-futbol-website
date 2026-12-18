import type { SanityImageSource } from '@sanity/image-url';

/**
 * An image the site can render. `src` is a local path (seed content) or a Sanity
 * CDN URL; when `asset` is present the <Img> component builds sized, cropped URLs
 * from Sanity instead.
 */
export interface ImageRef {
  src: string;
  alt: string;
  asset?: SanityImageSource;
}

export interface Link {
  label: string;
  href: string;
}

export interface SectionHeading {
  eyebrow?: string;
  heading: string;
  body?: string;
  link?: Link;
}

export interface Honour {
  value: string;
  label: string;
}

export interface Partner {
  name: string;
  logo: ImageRef;
  url?: string;
}

export interface SiteSettings {
  siteName: string;
  description?: string;
  registrationUrl: string;
  shopUrl?: string;
  donateUrl?: string;
  noticeBar?: { message?: string; link?: Link };
  headerCta: Link;
  tagline?: string;
  address?: string;
  email?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  honours: Honour[];
  honoursNote?: string;
  newsletter: { heading: string; body?: string; formAction?: string };
  sponsors: Partner[];
  leagues: Partner[];
}

export type ArticleCategory = 'tryouts' | 'teams' | 'club-news' | 'academy' | 'community';

export interface ArticleSummary {
  title: string;
  slug: string;
  category: ArticleCategory;
  publishedAt: string;
  readMinutes: number;
  mainImage: ImageRef;
  excerpt?: string;
}

export interface Article extends ArticleSummary {
  body?: unknown[];
}

export interface Program {
  name: string;
  slug: string;
  order: number;
  ageRange: string;
  summary: string;
  image?: ImageRef;
  body?: unknown[];
}

export interface Fixture {
  team: string;
  opponent: string;
  opponentBadge?: ImageRef;
  competition?: string;
  kickoff: string;
  status: 'upcoming' | 'final';
  teamScore?: number;
  opponentScore?: number;
}

export interface Product {
  name: string;
  image: ImageRef;
  note?: string;
  url?: string;
}

export interface TryoutSession {
  title: string;
  date: string;
  time: string;
  location?: string;
  birthYears: string[];
  filterGroups: string[];
  registerUrl?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface HomePage {
  hero: {
    eyebrow?: string;
    heading: string;
    body?: string;
    image: ImageRef;
    primaryCta?: Link;
    secondaryCta?: Link;
  };
  programsSection: SectionHeading;
  datesSection: SectionHeading;
  newsSection: SectionHeading;
  partnerSection: { eyebrow?: string; heading: string; body?: string; image: ImageRef; cta?: Link };
  supportSection: { heading: string; body?: string; buttonLabel: string };
  seo?: Seo;
}

export interface TryoutsPage {
  heading: string;
  intro?: string;
  datesSection: { eyebrow?: string; heading: string; body?: string };
  steps: { title: string; body?: string }[];
  handoff: { heading: string; body?: string; buttonLabel: string };
  faqSection: { heading: string; body?: string };
  faqs: Faq[];
  seo?: Seo;
}

export interface Seo {
  title?: string;
  description?: string;
}
