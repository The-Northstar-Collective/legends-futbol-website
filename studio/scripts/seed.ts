/**
 * Fills a fresh Sanity dataset with the content from the Figma design
 * (web/src/data/seed.ts), uploading its images from web/public.
 *
 *   cd studio && npm run seed
 *
 * Safe to run more than once: singletons are replaced, and documents that already
 * exist (matched by slug, name or title) are skipped.
 */
import {createReadStream} from 'node:fs'
import {basename, resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'
import {
  seedArticles,
  seedFaqs,
  seedFixtures,
  seedHome,
  seedPrograms,
  seedProducts,
  seedSettings,
  seedTryoutSessions,
  seedTryoutsPage,
} from '../../web/src/data/seed'

const client = getCliClient({apiVersion: '2026-12-01'})
const PUBLIC_DIR = resolve(process.cwd(), '../web/public')
const uploaded = new Map<string, string>()

async function image(src: string, alt?: string) {
  if (!uploaded.has(src)) {
    const asset = await client.assets.upload('image', createReadStream(resolve(PUBLIC_DIR, `.${src}`)), {
      filename: basename(src),
    })
    uploaded.set(src, asset._id)
  }
  return {
    _type: 'image',
    asset: {_type: 'reference', _ref: uploaded.get(src)!},
    ...(alt !== undefined ? {alt} : {}),
  }
}

const key = () => Math.random().toString(36).slice(2, 10)
const withKeys = <T extends object>(items: T[]) => items.map((item) => ({_key: key(), ...item}))
const link = (l?: {label: string; href: string}) => (l ? {_type: 'link', ...l} : undefined)

async function createIfMissing(type: string, field: string, value: string, doc: object) {
  const existing = await client.fetch(`*[_type == $type && ${field} == $value][0]._id`, {type, value})
  if (existing) return existing as string
  const created = await client.create({_type: type, ...doc})
  return created._id
}

async function run() {
  console.log('Seeding partners…')
  let order = 0
  for (const [kind, list] of [['sponsor', seedSettings.sponsors], ['league', seedSettings.leagues]] as const) {
    for (const p of list) {
      await createIfMissing('partner', 'name', p.name, {name: p.name, kind, logo: await image(p.logo.src), order: ++order})
    }
  }

  console.log('Seeding articles…')
  const articleIds: Record<string, string> = {}
  for (const a of seedArticles) {
    articleIds[a.slug] = await createIfMissing('article', 'slug.current', a.slug, {
      title: a.title,
      slug: {_type: 'slug', current: a.slug},
      category: a.category,
      publishedAt: a.publishedAt,
      excerpt: a.excerpt,
      mainImage: await image(a.mainImage.src, a.mainImage.alt),
    })
  }

  console.log('Seeding programs, fixtures, sessions, products and FAQs…')
  for (const {image: photo, ...p} of seedPrograms) {
    await createIfMissing('program', 'slug.current', p.slug, {
      ...p,
      slug: {_type: 'slug', current: p.slug},
      ...(photo && {image: await image(photo.src, photo.alt)}),
    })
  }
  for (const f of seedFixtures) {
    await createIfMissing('fixture', 'kickoff', f.kickoff, f)
  }
  for (const s of seedTryoutSessions) {
    await createIfMissing('tryoutSession', 'title', s.title, s)
  }
  order = 0
  for (const p of seedProducts) {
    await createIfMissing('product', 'name', p.name, {
      name: p.name,
      note: p.note,
      url: seedSettings.shopUrl,
      image: await image(p.image.src, p.image.alt),
      order: ++order,
    })
  }
  const faqIds: string[] = []
  for (const f of seedFaqs) faqIds.push(await createIfMissing('faq', 'question', f.question, f))

  console.log('Seeding singletons…')
  const {sponsors, leagues, ...settings} = seedSettings
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    ...settings,
    noticeBar: settings.noticeBar && {message: settings.noticeBar.message, link: link(settings.noticeBar.link)},
    headerCta: link(settings.headerCta),
    honours: withKeys(settings.honours),
  })

  const {hero} = seedHome
  await client.createOrReplace({
    _id: 'homePage',
    _type: 'homePage',
    hero: {
      eyebrow: hero.eyebrow,
      heading: hero.heading,
      body: hero.body,
      image: await image(hero.image.src, hero.image.alt),
      primaryCta: link(hero.primaryCta),
      secondaryCta: link(hero.secondaryCta),
    },
    pathwaySection: {heading: {...seedHome.programsSection, link: link(seedHome.programsSection.link)}},
    datesSection: {...seedHome.datesSection, link: link(seedHome.datesSection.link)},
    newsSection: {...seedHome.newsSection, link: link(seedHome.newsSection.link)},
    partnerSection: {
      ...seedHome.partnerSection,
      image: await image(seedHome.partnerSection.image.src, seedHome.partnerSection.image.alt),
      cta: link(seedHome.partnerSection.cta),
    },
    supportSection: seedHome.supportSection,
  })

  const {faqs, steps, ...tryouts} = seedTryoutsPage
  await client.createOrReplace({
    _id: 'tryoutsPage',
    _type: 'tryoutsPage',
    ...tryouts,
    steps: withKeys(steps),
    faqs: faqIds.map((id) => ({_key: key(), _type: 'reference', _ref: id})),
  })

  console.log('Done.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
