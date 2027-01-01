import { NORTH_PLANS } from "./trip-plans-north";
import { INDIA_PLANS } from "./trip-plans-india";
import { ABROAD_PLANS } from "./trip-plans-abroad";
import type { TripPlan } from "./trip-plans-type";

export const TRIP_PLANS: TripPlan[] = [...NORTH_PLANS, ...INDIA_PLANS, ...ABROAD_PLANS];
const bySlug = new Map(TRIP_PLANS.map((p) => [p.slug, p]));
export const tripPlan = (slug: string) => bySlug.get(slug);

// The package row built from a plan. "N nights across A 2N, B 1N." is the form
// routeFromSummary() reads for the route strip on the cards.
export function planRow(p: TripPlan) {
  const nights = p.route.reduce((n, [, x]) => n + x, 0);
  return {
    slug: p.slug,
    title: p.title,
    summary: `${nights} nights across ${p.route.map(([place, n]) => `${place} ${n}N`).join(", ")}. ${p.intro}`,
    itinerary: p.days.map(([headline], i) => `Day ${i + 1}: ${headline}.`).join("\n"),
    heroImage: "",
    durationNights: nights,
    durationDays: nights + 1,
    price: 0,
    theme: p.theme,
  };
}
