/**
 * Seed content, taken from the Figma "Club Elite" design.
 *
 * The site renders this whenever Sanity is not configured (no PUBLIC_SANITY_PROJECT_ID),
 * and `studio/scripts/seed.ts` imports it to fill a fresh Sanity dataset.
 * Image paths are relative to web/public.
 *
 * Items marked TODO are placeholders that need confirming with the club before launch.
 */
import type {
  ArticleSummary,
  Faq,
  Fixture,
  HomePage,
  Product,
  Program,
  SiteSettings,
  TryoutSession,
  TryoutsPage,
} from '../lib/types';

const img = (src: string, alt: string) => ({ src, alt });

export const seedSettings: SiteSettings = {
  siteName: 'Legends Futbol Academy',
  description:
    'Year-round youth soccer in Santa Barbara, from first touches to the college pathway. Find your child’s team and book a tryout.',
  // TODO: replace with the club's registration platform link.
  registrationUrl: 'https://example.com/register',
  // TODO: replace with the Puma team shop link.
  shopUrl: 'https://example.com/shop',
  // TODO: replace with the third-party donation page.
  donateUrl: 'https://example.com/donate',
  noticeBar: {
    message: 'Spring tryouts are open for every age group.',
    link: { label: 'See dates →', href: '/tryouts#dates' },
  },
  headerCta: { label: 'Register for tryouts', href: '/tryouts' },
  tagline: 'A Puma Premier Club',
  address: '3905 State Street, Ste. 7-400\nSanta Barbara, CA 93105',
  email: 'info@legendsfutbol.org',
  facebookUrl: 'https://www.facebook.com/Legendsfutbolacademy',
  instagramUrl: 'https://www.instagram.com/legendsfutbolacademy/',
  // TODO: confirm honours with Nana before launch (taken from the club's Facebook intro).
  honours: [
    { value: '1×', label: 'State champions' },
    { value: '2×', label: 'State finalists' },
    { value: '15+', label: 'League titles' },
  ],
  newsletter: {
    heading: 'Never miss a matchday',
    body: 'Tryout dates, schedules and club news, straight to your inbox.',
  },
  sponsors: [
    { name: 'Puma', logo: img('/images/sponsors/puma.png', 'Puma') },
    { name: 'Soccer.com', logo: img('/images/sponsors/soccer-com.png', 'Soccer.com') },
    { name: 'Madera Concepts', logo: img('/images/sponsors/madera.png', 'Madera Concepts') },
    { name: 'Women’s Fund of Santa Barbara', logo: img('/images/sponsors/womens-fund.png', 'Women’s Fund of Santa Barbara') },
    { name: 'Visionary Network Audio Video', logo: img('/images/sponsors/visionary.png', 'Visionary Network Audio Video') },
    { name: 'Kim’s Market', logo: img('/images/sponsors/kims-market.png', 'Kim’s Market') },
  ],
  leagues: [
    { name: 'MLS NEXT', logo: img('/images/leagues/mls-next.png', 'MLS NEXT') },
    { name: 'Elite Academy', logo: img('/images/leagues/elite-academy.png', 'Elite Academy League') },
    { name: 'Elite Academy 2', logo: img('/images/leagues/elite-academy-2.png', 'Elite Academy 2 League') },
    { name: 'DPL', logo: img('/images/leagues/dpl.png', 'Development Player League') },
  ],
};

export const seedArticles: ArticleSummary[] = [
  {
    title: 'Spring tryout dates are now open for every age group',
    slug: 'spring-tryout-dates-open',
    category: 'tryouts',
    publishedAt: '2026-03-04T17:00:00Z',
    readMinutes: 3,
    mainImage: img('/images/news-1.png', 'Legends girls team smiling under the Legends Futbol Academy tent'),
    excerpt: 'Sessions for every birth year from 2008 to 2017+. Pick a date and register online.',
  },
  {
    title: 'Three Legends teams qualify for league playoffs',
    slug: 'three-teams-qualify-for-playoffs',
    category: 'teams',
    publishedAt: '2026-03-04T16:00:00Z',
    readMinutes: 3,
    mainImage: img('/images/news-2.png', 'Two Legends players celebrating on the pitch'),
  },
  {
    title: 'New Puma kit arrives for the 2026 season',
    slug: 'new-puma-kit-2026',
    category: 'club-news',
    publishedAt: '2026-03-04T15:00:00Z',
    readMinutes: 3,
    mainImage: img('/images/news-3.png', 'Players in the new blue Puma kit'),
  },
  {
    title: 'Little Legends: first touches, big smiles',
    slug: 'little-legends-first-touches',
    category: 'academy',
    publishedAt: '2026-03-04T14:00:00Z',
    readMinutes: 3,
    mainImage: img('/images/news-4.png', 'A young Legends player pointing during a match'),
  },
  {
    title: 'Thank you to our families this season',
    slug: 'thank-you-families',
    category: 'community',
    publishedAt: '2026-03-04T13:00:00Z',
    readMinutes: 3,
    mainImage: img('/images/news-5.png', 'Legends players in yellow training bibs'),
  },
  {
    title: 'Meet the coaches leading our U9–U12 program',
    slug: 'meet-the-u9-u12-coaches',
    category: 'academy',
    publishedAt: '2026-03-03T13:00:00Z',
    readMinutes: 4,
    mainImage: img('/images/news-4.png', 'A young Legends player pointing during a match'),
  },
];

export const seedPrograms: Program[] = [
  { name: 'Little Legends', slug: 'little-legends', order: 1, ageRange: 'U5–U8', summary: 'Fun first touches and fundamentals.', image: img('/images/programs/little-legends.jpg', 'A young Legends player pointing during a match') },
  { name: 'Development', slug: 'development', order: 2, ageRange: 'U9–U12', summary: 'Skills, small-sided games, real teams.', image: img('/images/programs/development.jpg', 'A Legends player in white dribbling the ball') },
  { name: 'DPL', slug: 'dpl', order: 3, ageRange: 'U13–U19', summary: 'Development Player League pathway.', image: img('/images/programs/dpl.jpg', 'Legends players competing in a DPL match') },
  { name: 'Elite Academy', slug: 'elite-academy', order: 4, ageRange: 'U13–U19', summary: 'Competitive Elite Academy teams.', image: img('/images/programs/elite-academy.jpg', 'Legends girls chasing the ball in a match') },
  { name: 'MLS NEXT', slug: 'mls-next', order: 5, ageRange: 'U13–U19', summary: 'Top tier, college-focused pathway.', image: img('/images/programs/mls-next.jpg', 'Legends players in yellow bibs at training') },
];

// TODO: placeholder fixtures from the design; real results come from Sanity.
export const seedFixtures: Fixture[] = [
  { team: 'Legends U17', opponent: 'Opponent', competition: 'MLS NEXT', kickoff: '2026-11-22T18:00:00Z', status: 'final', teamScore: 3, opponentScore: 1 },
  { team: 'Legends U17', opponent: 'Opponent', competition: 'MLS NEXT', kickoff: '2026-11-29T18:00:00Z', status: 'upcoming' },
  { team: 'Legends U14', opponent: 'Opponent', competition: 'DPL', kickoff: '2026-11-30T20:00:00Z', status: 'upcoming' },
];

export const seedProducts: Product[] = [
  { name: 'Home kit 2026', image: img('/images/product-1.png', 'Legends players in the blue home kit'), note: 'Puma · sizing guide' },
  { name: 'Training top', image: img('/images/product-2.png', 'Players wearing the blue training top'), note: 'Puma · sizing guide' },
  { name: 'Away kit 2026', image: img('/images/product-3.png', 'Players walking off the pitch in training bibs'), note: 'Puma · sizing guide' },
  { name: 'Club hoodie', image: img('/images/product-4.png', 'A Legends player running with the ball'), note: 'Puma · sizing guide' },
];

export const seedHome: HomePage = {
  hero: {
    eyebrow: 'Santa Barbara · Puma Premier Club',
    heading: 'Play like a legend',
    body: 'Year-round youth soccer, from first touches to the college pathway. Find your child’s team and book a tryout.',
    image: img('/images/hero.png', 'A Legends girls team celebrating with medals and the state cup trophy'),
    primaryCta: { label: 'Register for tryouts', href: '/tryouts' },
    secondaryCta: { label: 'Explore programs', href: '/#programs' },
  },
  programsSection: {
    eyebrow: 'Programs',
    heading: 'Find the right program',
    body: 'Every program, by age and level. Not sure where your child fits? Start with tryouts.',
    link: { label: 'See all programs', href: '/programs' },
  },
  datesSection: { eyebrow: 'Calendar', heading: 'Upcoming dates', link: { label: 'Full calendar', href: '/calendar' } },
  newsSection: { eyebrow: 'News', heading: 'Latest from the club', link: { label: 'All news', href: '/news' } },
  partnerSection: {
    eyebrow: 'Official kit partner',
    heading: 'A Puma Premier Club',
    body: 'Every Legends player trains and plays in Puma. See the 2026 kit, order gear and find sizing help.',
    // The original Puma × Legends artwork: never recolour it.
    image: img('/images/puma-legends.jpg', 'Puma and Legends Futbol Academy logos side by side'),
    cta: { label: 'Shop the kit', href: seedSettings.shopUrl! },
  },
  supportSection: {
    heading: 'Keep the game open to every player',
    body: 'Your gift funds scholarships, equipment and field time.',
    buttonLabel: 'Donate',
  },
};

// TODO: placeholder sessions from the design, moved to spring 2027 so they are upcoming.
export const seedTryoutSessions: TryoutSession[] = [
  { title: 'Girls · U9–U12', date: '2027-03-13', time: 'Sat 9:00–10:30', location: 'Field to be confirmed', birthYears: ['2014', '2015', '2016–2017'], filterGroups: ['2014-2016', '2017-plus'] },
  { title: 'Girls · U13–U19', date: '2027-03-13', time: 'Sat 11:00–12:30', location: 'Field to be confirmed', birthYears: ['2008–2011', '2012', '2013'], filterGroups: ['2008-2011', '2012-2013'] },
  { title: 'Boys · U9–U12', date: '2027-03-14', time: 'Sun 9:00–10:30', location: 'Field to be confirmed', birthYears: ['2014', '2015', '2016–2017'], filterGroups: ['2014-2016', '2017-plus'] },
  { title: 'Boys · U13–U19', date: '2027-03-14', time: 'Sun 11:00–12:30', location: 'Field to be confirmed', birthYears: ['2008–2011', '2012', '2013'], filterGroups: ['2008-2011', '2012-2013'] },
];

export const seedFaqs: Faq[] = [
  {
    question: 'Does my child need club experience to try out?',
    answer: 'No. Tryouts place every player at the right level, from first-timers to experienced players.',
  },
  {
    question: 'What should my child bring?',
    answer: 'Boots, shin guards, a water bottle and a light and dark shirt. Arrive 15 minutes early to check in.',
  },
  {
    // TODO: confirm fees with the club.
    question: 'How much does a season cost?',
    answer: 'Fees depend on the program and team. You’ll see the full cost and payment options on the registration platform before you pay.',
  },
  {
    question: 'What if we miss the tryout dates?',
    answer: 'Email the club and we’ll arrange a time for your child to train with the right team.',
  },
  {
    question: 'How are teams chosen?',
    answer: 'Coaches place players by birth year and level after watching the tryout, and share placements within a week.',
  },
];

export const seedTryoutsPage: TryoutsPage = {
  heading: 'Tryouts & registration',
  intro: 'Find your child’s birth year, pick a session, and register on our registration platform.',
  datesSection: { eyebrow: 'Spring 2027', heading: 'Upcoming tryout dates', body: 'Chips show the birth years each session is for.' },
  steps: [
    { title: 'Pick a session', body: 'Find your child’s birth year and choose a tryout that fits.' },
    { title: 'Register online', body: 'Complete the short form on our registration platform.' },
    { title: 'Come and play', body: 'Arrive 15 minutes early with boots, shin guards and water.' },
    { title: 'Hear back', body: 'Coaches share team placements within a week.' },
  ],
  handoff: {
    heading: 'Ready to register?',
    body: 'Registration and payment happen on our registration platform. You’ll leave this site and can come back any time.',
    buttonLabel: 'Register on the platform ↗',
  },
  faqSection: { heading: 'Questions parents ask', body: 'Still stuck? Email the club and we’ll reply within two days.' },
  faqs: seedFaqs,
};
