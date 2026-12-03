# zensite-web

The marketing site for [zensite.co.uk](https://zensite.co.uk), built with [Astro](https://astro.build) as a fast static site.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static site in dist/
```

## Pages and URLs

| URL | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/web-design/`, `/seo/`, `/google-ads/`, `/it-support/`, `/content-design/` | `src/pages/[service]/index.astro` + `src/data/services.json` |
| `/web-design/[region]/` and `/web-design/[town]/` | `src/pages/web-design/[place].astro` + `src/data/regions.json`, `src/data/towns.json` |
| `/areas/` | `src/pages/areas/index.astro` |
| `/switch/`, `/switch/yell/`, `/switch/bt/` | `src/pages/switch/` + `src/data/switch.json` |
| `/free/` (served as free.zensite.co.uk) | `src/pages/free/index.astro` |

## Adding a town

Town pages are generated from `src/data/towns.json`. **A town page is only built once its `intro` is filled in.** This keeps out thin, near-identical "doorway" pages that Google penalises.

To publish a town:

1. Write 2–3 sentences of real local detail in `intro` (nearby areas, local business types).
2. Optionally add `visits` (how often you're there) and `faqs` (`[{ "q": "...", "a": "..." }]`).
3. Build. The page appears at `/web-design/<slug>/`, and nearby towns link to it automatically.

Currently live: Chichester and Saltburn-by-the-Sea, plus the West Sussex and Teesside region pages.

## Deploying (Cloudflare Pages)

1. Create a Cloudflare Pages project from this repo. Build command `npm run build`, output folder `dist`.
2. Add the custom domain `zensite.co.uk`.
3. For `free.zensite.co.uk`: add it as a second custom domain and a redirect rule sending `free.zensite.co.uk/*` to `https://zensite.co.uk/free/`, or make a second Pages project that serves only the free page.

## Still to do

- Contact forms currently open an email (`mailto:`). Point them at the admin panel's leads endpoint once it exists (see `TODO` in `src/components/ContactForm.astro` and `src/pages/free/index.astro`).
- Fill placeholders: `[YOUR RATE]` and `[X] working days` on the free page, the hero image, and client reviews.
- Write intros for the rest of the wave 1 towns.
