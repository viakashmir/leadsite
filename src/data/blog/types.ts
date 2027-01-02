// Travel Blog posts. Each post is a buying guide for one place: it answers the
// planning question first, links to that place's package pages and ends in a
// quote request pre-filled with the same place.

export const BLOG_CATEGORIES = [
  "Honeymoon",
  "Family",
  "Itineraries",
  "Weekend Trips",
  "Pilgrimage",
  "Adventure",
  "International",
  "Planning",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogSection = {
  h: string; // H2
  p?: string[]; // paragraphs
  list?: string[]; // bullet points
  days?: string[]; // day-by-day plan, rendered with DAY pills
};

export type BlogPost = {
  slug: string;
  title: string; // H1 and <title>
  description: string; // meta description, 140-160 chars
  category: BlogCategory;
  destination: string; // destination slug: photo fallback, package links, form pre-fill
  city?: string; // city slug when the post is about one town
  date: string; // YYYY-MM-DD first published
  updated?: string; // YYYY-MM-DD of the last full rewrite, when later than date
  intro: string; // answer-first opening paragraph
  keyFacts?: { label: string; value: string }[]; // short answers shown as a table right after the intro
  checked?: string; // YYYY-MM-DD the facts were last checked against the sources
  sources?: { label: string; url: string }[]; // official pages and news reports the facts come from
  /** Live packages shown after the key facts: by theme tag, or by words the title must contain. `people` adds the total for a group. */
  packages?: { theme?: string; title?: string[]; people?: number };
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
};
