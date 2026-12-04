// @ts-check
import { defineConfig } from 'astro/config';

// Static site: Vercel builds it with `astro build` and serves dist/.
// Content changes in Sanity trigger a rebuild through a Vercel deploy hook (see README).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://legendsfutbol.org',
});
