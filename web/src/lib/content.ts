/**
 * The one place pages get content from.
 *
 * With PUBLIC_SANITY_PROJECT_ID set, content comes from Sanity at build time; any
 * section an editor hasn't filled in yet falls back to the seed content so the page
 * never renders empty. Without it, the whole site renders from src/data/seed.ts.
 */
import {
  seedArticles,
  seedFixtures,
  seedHome,
  seedPrograms,
  seedSettings,
  seedTryoutSessions,
  seedTryoutsPage,
} from '../data/seed';
import {
  ARTICLE_QUERY,
  ARTICLE_SLUGS_QUERY,
  HOME_QUERY,
  PROGRAM_QUERY,
  PROGRAM_SLUGS_QUERY,
  SETTINGS_QUERY,
  TRYOUTS_QUERY,
} from './queries';
import { sanityClient } from './sanity';
import type {
  Article,
  ArticleSummary,
  Fixture,
  HomePage,
  Program,
  SiteSettings,
  TryoutSession,
  TryoutsPage,
} from './types';

type Raw<T> = { [K in keyof T]?: T[K] | null };

/** Drop null/undefined/empty-string values so `{ ...seed, ...clean(fromSanity) }` keeps seed defaults. */
function clean<T extends object>(value: Raw<T> | null | undefined): Partial<T> {
  if (!value) return {};
  return Object.fromEntries(
    Object.entries(value).filter(([, v]) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0)),
  ) as Partial<T>;
}

function toArticle(raw: any): ArticleSummary {
  return {
    title: raw.title,
    slug: raw.slug,
    category: raw.category,
    publishedAt: raw.publishedAt,
    readMinutes: Math.max(1, Math.round((raw.words ?? 0) / 200)),
    mainImage: raw.mainImage ?? { src: '', alt: '' },
    excerpt: raw.excerpt ?? undefined,
  };
}

// ---------------------------------------------------------------------------

let settingsPromise: Promise<SiteSettings> | undefined;

/** Site-wide settings. Cached for the build so the layout can call it on every page. */
export function getSettings(): Promise<SiteSettings> {
  settingsPromise ??= (async () => {
    if (!sanityClient) return seedSettings;
    const data = await sanityClient.fetch(SETTINGS_QUERY);
    const settings = clean<SiteSettings>(data?.settings as Raw<SiteSettings>);
    return {
      ...seedSettings,
      ...settings,
      noticeBar: settings.noticeBar?.message ? settings.noticeBar : settings.noticeBar ? undefined : seedSettings.noticeBar,
      newsletter: { ...seedSettings.newsletter, ...clean(settings.newsletter) },
      sponsors: data?.sponsors?.length ? data.sponsors : seedSettings.sponsors,
      leagues: data?.leagues?.length ? data.leagues : seedSettings.leagues,
    };
  })();
  return settingsPromise;
}

export interface HomeContent {
  page: HomePage;
  articles: ArticleSummary[];
  programs: Program[];
  fixtures: Fixture[];
  sessions: TryoutSession[];
}

/** Programs without their own photo in Sanity borrow the design's photo for that program. */
function withSeedImage(program: Program): Program {
  return program.image ? program : { ...program, image: seedPrograms.find((p) => p.slug === program.slug)?.image };
}

export async function getHome(): Promise<HomeContent> {
  if (!sanityClient) {
    return {
      page: seedHome,
      articles: seedArticles.slice(0, 3),
      programs: seedPrograms,
      fixtures: seedFixtures,
      sessions: seedTryoutSessions.slice(0, 3),
    };
  }

  const data = await sanityClient.fetch(HOME_QUERY);
  const page = (data?.page ?? {}) as any;
  const articles: ArticleSummary[] = (data?.articles ?? []).map(toArticle);
  const fixtures: Fixture[] = [data?.lastResult, ...(data?.nextFixtures ?? [])].filter(Boolean);
  const programs: Program[] = (data?.programs ?? []).map((p: any) => withSeedImage(clean<Program>(p) as Program));

  return {
    page: {
      hero: { ...seedHome.hero, ...clean(page.hero as Raw<HomePage['hero']>) },
      programsSection: { ...seedHome.programsSection, ...clean(page.programsSection) },
      datesSection: { ...seedHome.datesSection, ...clean(page.datesSection) },
      newsSection: { ...seedHome.newsSection, ...clean(page.newsSection) },
      partnerSection: { ...seedHome.partnerSection, ...clean(page.partnerSection) },
      supportSection: { ...seedHome.supportSection, ...clean(page.supportSection) },
      seo: page.seo ?? undefined,
    },
    articles: articles.length ? articles : seedArticles.slice(0, 3),
    programs: programs.length ? programs : seedPrograms,
    fixtures,
    // An empty list is real: no sessions are scheduled, and the dates band is left out.
    sessions: (data?.sessions ?? []) as TryoutSession[],
  };
}

export interface TryoutsContent {
  page: TryoutsPage;
  sessions: TryoutSession[];
}

export async function getTryouts(): Promise<TryoutsContent> {
  if (!sanityClient) return { page: seedTryoutsPage, sessions: seedTryoutSessions };

  const data = await sanityClient.fetch(TRYOUTS_QUERY);
  const page = clean<TryoutsPage>(data?.page as Raw<TryoutsPage>);
  return {
    page: {
      ...seedTryoutsPage,
      ...page,
      datesSection: { ...seedTryoutsPage.datesSection, ...clean(page.datesSection) },
      handoff: { ...seedTryoutsPage.handoff, ...clean(page.handoff) },
      faqSection: { ...seedTryoutsPage.faqSection, ...clean(page.faqSection) },
      faqs: (page.faqs ?? seedTryoutsPage.faqs).filter(Boolean),
    },
    // An empty list is real: it means no sessions are scheduled, and the page says so.
    sessions: (data?.sessions ?? []) as TryoutSession[],
  };
}

export async function getArticleSlugs(): Promise<string[]> {
  if (!sanityClient) return seedArticles.map((a) => a.slug);
  return sanityClient.fetch(ARTICLE_SLUGS_QUERY);
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (!sanityClient) return seedArticles.find((a) => a.slug === slug) ?? null;
  const raw = await sanityClient.fetch(ARTICLE_QUERY, { slug });
  return raw ? { ...toArticle(raw), body: raw.body ?? undefined } : null;
}

export async function getProgramSlugs(): Promise<string[]> {
  if (!sanityClient) return seedPrograms.map((p) => p.slug);
  return sanityClient.fetch(PROGRAM_SLUGS_QUERY);
}

export async function getProgram(slug: string): Promise<Program | null> {
  if (!sanityClient) return seedPrograms.find((p) => p.slug === slug) ?? null;
  return sanityClient.fetch(PROGRAM_QUERY, { slug });
}
