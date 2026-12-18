import { defineQuery } from 'groq';

// Every image is returned in the same shape as ImageRef (src, alt, asset).
const image = (field: string) =>
  `"${field}": select(defined(${field}.asset) => {
    "src": ${field}.asset->url,
    "alt": coalesce(${field}.alt, ""),
    "asset": { "asset": ${field}.asset, "crop": ${field}.crop, "hotspot": ${field}.hotspot }
  })`;

const link = `{ label, href }`;

const articleFields = `
  title,
  "slug": slug.current,
  category,
  publishedAt,
  "words": length(pt::text(body)) / 5,
  excerpt,
  ${image('mainImage')}`;

const articleSummary = `{${articleFields}}`;

const partner = `{ name, url, ${image('logo')} }`;

export const SETTINGS_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings"][0]{
    siteName, description, registrationUrl, shopUrl, donateUrl,
    noticeBar { message, link ${link} },
    headerCta ${link},
    tagline, address, email, facebookUrl, instagramUrl,
    honours[]{ value, label }, honoursNote,
    newsletter { heading, body, formAction }
  },
  "sponsors": *[_type == "partner" && kind == "sponsor" && defined(logo.asset)] | order(order asc) ${partner},
  "leagues": *[_type == "partner" && kind == "league" && defined(logo.asset)] | order(order asc) ${partner}
}`);

const sectionHeading = `{ eyebrow, heading, body, link ${link} }`;

const session = `{
  title, date, time, location, birthYears, "filterGroups": coalesce(filterGroups, []), registerUrl
}`;

/** Tryout sessions from today on (dates are stored as plain calendar dates). */
const upcomingSessions = `*[_type == "tryoutSession" && date >= string::split(string(now()), "T")[0]] | order(date asc, _createdAt asc)`;

export const HOME_QUERY = defineQuery(`{
  "page": *[_type == "homePage"][0]{
    hero {
      eyebrow, heading, body,
      ${image('image')},
      primaryCta ${link},
      secondaryCta ${link}
    },
    "programsSection": pathwaySection.heading ${sectionHeading},
    datesSection ${sectionHeading},
    newsSection ${sectionHeading},
    partnerSection { eyebrow, heading, body, ${image('image')}, cta ${link} },
    supportSection { heading, body, buttonLabel },
    seo { title, description }
  },
  "articles": *[_type == "article" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc)[0...3] ${articleSummary},
  "programs": *[_type == "program" && defined(slug.current)] | order(order asc) {
    name, "slug": slug.current, order, ageRange, summary, ${image('image')}
  },
  "lastResult": *[_type == "fixture" && status == "final"] | order(kickoff desc)[0] {
    team, opponent, competition, kickoff, status, teamScore, opponentScore, ${image('opponentBadge')}
  },
  "nextFixtures": *[_type == "fixture" && status == "upcoming" && kickoff >= now()] | order(kickoff asc)[0...2] {
    team, opponent, competition, kickoff, status, ${image('opponentBadge')}
  },
  "sessions": ${upcomingSessions}[0...3] ${session}
}`);

export const TRYOUTS_QUERY = defineQuery(`{
  "page": *[_type == "tryoutsPage"][0]{
    heading, intro,
    datesSection { eyebrow, heading, body },
    steps[]{ title, body },
    handoff { heading, body, buttonLabel },
    faqSection { heading, body },
    "faqs": faqs[]->{ question, answer },
    seo { title, description }
  },
  "sessions": ${upcomingSessions} ${session}
}`);

export const ARTICLE_SLUGS_QUERY = defineQuery(
  `*[_type == "article" && defined(slug.current) && publishedAt <= now()].slug.current`,
);

export const ARTICLE_QUERY = defineQuery(`*[_type == "article" && slug.current == $slug][0]{
  ${articleFields},
  body,
  seo { title, description }
}`);

export const PROGRAM_SLUGS_QUERY = defineQuery(`*[_type == "program" && defined(slug.current)].slug.current`);

export const PROGRAM_QUERY = defineQuery(`*[_type == "program" && slug.current == $slug][0]{
  name, "slug": slug.current, order, ageRange, summary, ${image('image')}, body,
  seo { title, description }
}`);
