/**
 * Site navigation, from the Legends Futbol sitemap in Contextian.
 * Calendar is its own top-level link because families check it most.
 * Pages not built yet are listed so the menu matches the agreed sitemap.
 */
export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  items?: NavItem[];
}

export const mainNav: NavGroup[] = [
  {
    label: 'The Club',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Coaches & staff', href: '/coaches' },
      { label: 'Coaching methodology', href: '/methodology' },
    ],
  },
  {
    label: 'Programs',
    items: [
      { label: 'Programs & teams', href: '/programs' },
      { label: 'Tryouts & registration', href: '/tryouts' },
    ],
  },
  {
    label: 'Community',
    items: [
      { label: 'Showcase', href: '/showcase' },
      { label: 'Alumni & commitments', href: '/alumni' },
      { label: 'News', href: '/news' },
    ],
  },
  { label: 'Calendar', href: '/calendar' },
  {
    label: 'Partners & Shop',
    items: [
      { label: 'Puma partner', href: '/puma' },
      { label: 'Apparel', href: '/apparel' },
    ],
  },
];

export const footerColumns: { label: string; items: NavItem[] }[] = [
  { label: 'The Club', items: mainNav[0].items! },
  {
    label: 'Programs',
    items: [
      { label: 'Programs & teams', href: '/programs' },
      { label: 'Tryouts', href: '/tryouts' },
      { label: 'Calendar', href: '/calendar' },
    ],
  },
  { label: 'Community', items: mainNav[2].items! },
  { label: 'Partners & Shop', items: mainNav[4].items! },
  {
    label: 'Help',
    items: [
      { label: 'Resources', href: '/resources' },
      { label: 'Contact', href: '/contact' },
      // Donate's href is replaced with the donation link from Site settings.
      { label: 'Donate', href: '#donate' },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Player Terms', href: '/player-terms' },
];
