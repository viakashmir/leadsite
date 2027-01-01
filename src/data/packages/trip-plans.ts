import { NORTH_PLANS } from "./trip-plans-north";
import { INDIA_PLANS } from "./trip-plans-india";
import { ABROAD_PLANS } from "./trip-plans-abroad";
import { TRIP_PLAN_PRICES } from "./trip-plan-prices";
import type { TripPlan } from "./trip-plans-type";

export const TRIP_PLANS: TripPlan[] = [...NORTH_PLANS, ...INDIA_PLANS, ...ABROAD_PLANS];
const bySlug = new Map(TRIP_PLANS.map((p) => [p.slug, p]));
export const tripPlan = (slug: string) => bySlug.get(slug);
// What a plan's starting price assumes, said next to the price on its page.
export function planPriceBasis(slug: string): string | undefined {
  const p = TRIP_PLAN_PRICES[slug];
  return p && `${p.group} adults travelling together, two to a room, flights and GST/TCS extra`;
}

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
    price: TRIP_PLAN_PRICES[p.slug]?.price ?? 0,
    theme: p.theme,
  };
}
