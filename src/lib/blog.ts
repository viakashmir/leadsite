import { BLOG_POSTS } from "@/data/blog";
import { travelYear } from "@/lib/search-copy";
import { META_TITLES } from "@/data/blog/meta-titles";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPost } from "@/data/blog/types";

export const BLOG_PATH = "/blog";

// The region the blog leads with: shown first on /blog and listed first in categories.
export const FEATURED_DESTINATION = { slug: "kashmir", name: "Kashmir" };
export const postUrl = (slug: string) => `${BLOG_PATH}/${slug}`;

// Pages about one December are about this December; the rest plan ahead.
const titleYear = (slug: string, now: Date) => (/december|christmas|new-year/.test(slug) ? now.getFullYear() : travelYear(now));

const bySlug = new Map(BLOG_POSTS.map((p) => [p.slug, p]));
export const getPost = (slug: string) => bySlug.get(slug);

// Search title for a post, with {year} filled in; falls back to the H1.
// {nextSeason} is for New Year, January and February trips: from July on,
// people are planning the coming winter, so it shows next year.
export const metaTitle = (post: BlogPost) => {
  const now = new Date();
  const year = now.getFullYear();
  return (META_TITLES[post.slug] ?? post.title)
    .replace("{year}", String(titleYear(post.slug, now)))
    .replace("{nextSeason}", String(now.getMonth() >= 6 ? year + 1 : year));
};

// Newest first; on the same date the featured region's guides come first.
const featuredFirst = (p: { destination: string }) => (p.destination === FEATURED_DESTINATION.slug ? 0 : 1);
export const allPosts = () =>
  [...BLOG_POSTS].sort(
    (a, b) => b.date.localeCompare(a.date) || featuredFirst(a) - featuredFirst(b) || a.title.localeCompare(b.title),
  );

export const postsByCategory = () =>
  BLOG_CATEGORIES.map((category) => ({ category, posts: allPosts().filter((p) => p.category === category) })).filter(
    (g) => g.posts.length > 0,
  );

export function readMinutes(post: BlogPost) {
  const text = [
    post.intro,
    ...post.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? []), ...(s.days ?? [])]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return Math.max(3, Math.round(text.split(/\s+/).length / 200));
}

// Same place first, then same category.
// Topic pillars: the one guide each cluster should rank with. Every post of the
// same destination whose slug matches the cluster lists the pillar first in its
// related links, so internal links concentrate on the page meant to rank
// (Kashmir site study, 2026-12-20: the pillars had 1 to 9 internal links).
const PILLARS: { destination: string; pillar: string; match: RegExp }[] = [
  { destination: "uttarakhand", pillar: "char-dham-yatra-plan", match: /dham|kedarnath|badrinath|gangotri|haridwar/ },
  { destination: "uttarakhand", pillar: "char-dham-yatra-2027-opening-dates", match: /dham|kedarnath|badrinath|gangotri/ },
  { destination: "kashmir", pillar: "kashmir-in-winter-snow-trip-guide", match: /snow|winter|december|january|february|chillai|ski|christmas|new-year|gulmarg/ },
  { destination: "kashmir", pillar: "gulmarg-gondola-guide", match: /gondola|gulmarg|apharwat|kongdori|cable-car/ },
  { destination: "kashmir", pillar: "best-time-to-visit-kashmir", match: /kashmir-in-|weather|temperature|season|best-time|packing/ },
  { destination: "kashmir", pillar: "shikara-ride-dal-lake-guide", match: /shikara|dal-lake|floating|boulevard|char-chinar/ },
  { destination: "kashmir", pillar: "srinagar-houseboat-guide", match: /houseboat|nigeen|where-to-stay|hotels?-in-srinagar|stay-in-srinagar/ },
  { destination: "kashmir", pillar: "kashmir-trip-cost-guide", match: /cost|budget|cheap|price|value|under-|package-checklist/ },
  { destination: "kashmir", pillar: "is-kashmir-safe-to-visit", match: /safe|documents|sim-card|travel-updates|international|solo|from-(usa|uk|uae|singapore|sri-lanka)|drone/ },
  { destination: "kashmir", pillar: "kashmir-taxi-guide", match: /taxi|cab|tempo|car-rental|self-drive|bike-rental/ },
  { destination: "kashmir", pillar: "tulip-garden-srinagar-guide", match: /tulip|spring|march|april|blossom|badamwari/ },
  { destination: "kashmir", pillar: "kashmir-shopping-handicrafts-guide", match: /shopping|pashmina|saffron|carpet|craft|papier|souvenir/ },
];

export function relatedPosts(post: BlogPost, n = 3) {
  const pillars = new Set(
    PILLARS.filter((c) => c.destination === post.destination && c.pillar !== post.slug && c.match.test(post.slug)).map((c) => c.pillar),
  );
  const score = (p: BlogPost) =>
    (pillars.has(p.slug) ? 10 : 0) +
    (p.city && p.city === post.city ? 4 : 0) +
    (p.destination === post.destination ? 2 : 0) +
    (p.category === post.category ? 1 : 0);
  // Equal scores are ordered by a stable hash of the pair, not list order, so
  // each post shows a different set of equally related guides and every guide
  // gets linked (list order left 65 of 155 Kashmir guides with no links).
  return allPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, s: score(p), h: pairHash(post.slug, p.slug) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.h - b.h)
    .slice(0, n)
    .map((x) => x.p);
}

function pairHash(a: string, b: string): number {
  let h = 2166136261;
  for (const ch of `${a}|${b}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

// Yatra package pages an article should send readers to, most specific first.
export const yatraHubs = (slug: string): { name: string; slug: string }[] =>
  [
    { re: /kedarnath/, name: "Kedarnath Yatra", slug: "kedarnath" },
    { re: /badrinath/, name: "Badrinath Yatra", slug: "badrinath" },
    { re: /do-dham|kedarnath|badrinath/, name: "Do Dham Yatra", slug: "do-dham" },
    { re: /char-dham|do-dham|kedarnath|badrinath|gangotri|haridwar/, name: "Char Dham Yatra", slug: "char-dham" },
  ].filter((h) => h.re.test(slug));

// Theme package page that matches a post's category, where one exists.
// Winter, snow and New Year posts also link to the destination's winter packages page.
export const isWinterPost = (post: Pick<BlogPost, "slug" | "title">) =>
  /winter|snow|december|january|february|new-year|christmas|chillai|ski/i.test(`${post.slug} ${post.title}`);

export const CATEGORY_THEME: Partial<Record<BlogCategory, string>> = {
  Honeymoon: "honeymoon-packages",
  Family: "family-packages",
  Pilgrimage: "pilgrimage-tour-packages",
  Adventure: "adventure-tour-packages",
};
