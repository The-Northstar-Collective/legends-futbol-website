# Legends Futbol Academy website

Marketing site for Legends Futbol Academy, built from the **Club Elite** direction in Figma
(Legends Futbol › Option 3 — Club Elite).

| Folder    | What                                  | Hosted on                        |
| --------- | ------------------------------------- | -------------------------------- |
| `web/`    | Astro site (static)                   | Vercel                           |
| `studio/` | Sanity Studio, where the club edits content | Sanity (`npm run deploy`)  |

The site works **before Sanity is connected**: with no project ID it renders the seed
content in `web/src/data/seed.ts`, which is the copy and photos from the Figma design.

## Run it locally

```bash
cd web && npm install && npm run dev      # http://localhost:4321
```

```bash
cd studio && npm install && npm run dev   # http://localhost:3333 (needs a Sanity project, below)
```

## Connect Sanity

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage) (dataset `production`).
2. Copy `studio/.env.example` to `studio/.env` and `web/.env.example` to `web/.env`, and fill in the project ID.
3. Load the design's content into the dataset: `cd studio && npx sanity login && npm run seed`.
4. Deploy the Studio for the club: `cd studio && npm run deploy`.

The site fetches published content at build time, so it never needs a token or CORS origin.

## Deploy to Vercel

1. Import the repo in Vercel and set **Root Directory** to `web` (framework: Astro).
2. Add the environment variables `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` and `SITE_URL`.
3. Rebuild when content changes: in Vercel create a **Deploy Hook**, then in Sanity
   (Manage › API › Webhooks) add a webhook to that URL for create/update/delete.
   Scores, tryout dates and news then go live within about a minute of publishing.

## Content model

| Studio item          | Used for                                                           |
| -------------------- | ------------------------------------------------------------------ |
| Home page            | Lead story, section headings and buttons                           |
| Tryouts page         | Intro, sign-up steps, registration card, FAQ selection             |
| News                 | Editorial grid, “More from the club” rail, `/news/[slug]`          |
| Scores & fixtures    | Score row: last result plus the next two matches                   |
| Tryout sessions      | Tryout date rows and birth-year filter (past dates hide themselves) |
| Programs             | The Legends pathway band, `/programs/[slug]`                       |
| Shop products        | Puma kit tiles                                                     |
| FAQs                 | Tryouts page accordion                                             |
| Sponsors & leagues   | Sponsor marquee and “We compete in” footer panel                   |
| Site settings        | Notice bar, header button, registration/shop/donate links, contact, honours, newsletter |

## Before launch

Search `TODO` in `web/src/data/seed.ts`. Placeholders still to confirm with the club:

- Registration platform, shop and donation links (currently `example.com`)
- Honours (1× State Champions, 2× State Finalists, 15+ league titles), to be confirmed with Nana
- Real fixtures, tryout dates and season fees
- Newsletter provider form URL (the sign-up form is disabled until one is set in Site settings)
- Pages in the navigation that aren’t designed yet (About, Calendar, News index, etc.) currently 404
