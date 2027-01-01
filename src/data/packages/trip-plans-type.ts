// Ready-made trip plans outside the Kashmir builder (2027-01-01). Each plan is
// written once here and used twice: scripts/sync-trip-plans.ts stores the
// package row, lib/package-depth.ts builds the long page from the same plan.
// No prices: none of these has a verified rate yet, so they are published as
// "price on request" (price 0). Never type a fare, a visa fee or a visa rule
// here: they change, and the destination guides carry the dated version.
// No em dashes, no other company's name.
export type TripPlan = {
  slug: string;
  title: string;
  dest: string; // Destination.slug
  city?: string; // City.slug, also decides which circuit hubs list it
  theme: string; // tags from lib/packageTags.ts STYLE_TAGS
  kind: "yatra" | "road" | "fly" | "abroad"; // which usual inclusions apply
  start: string; // where the plan starts and ends
  route: [place: string, nights: number][];
  intro: string; // one or two sentences after the generated route line
  days: [headline: string, detail: string][];
  stay: string;
  best: string;
  suits: string;
  extra?: string[]; // inclusions worth asking for on this route
  notIncluded?: string[]; // paid on the spot on this route
  know: string[];
  faqs: { q: string; a: string }[];
};
