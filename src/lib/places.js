import towns from '../data/towns.json';
import regions from '../data/regions.json';

// A town page is only built once it has a hand-written local intro.
// This avoids thin, near-identical "doorway" pages that Google penalises.
export const publishedTowns = towns.filter((t) => t.intro && t.intro.trim().length > 0);

export const townBySlug = (slug) => towns.find((t) => t.slug === slug);
export const regionBySlug = (slug) => regions.find((r) => r.slug === slug);

export const townsInRegion = (regionSlug) =>
  publishedTowns.filter((t) => t.region === regionSlug);

// Nearby links only point at towns that have a live page.
export const nearbyPublished = (town) =>
  town.nearby
    .map((slug) => townBySlug(slug))
    .filter((t) => t && publishedTowns.includes(t));

export { towns, regions };
