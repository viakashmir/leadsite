// Long-form part of a package page built from a written trip plan
// (data/packages/trip-plans-*.ts). Same shape as the Kashmir builder in
// package-depth.ts. No prices, no visa rules typed here.
import type { PackageDepth } from "@/lib/package-depth";
import type { TripPlan } from "@/data/packages/trip-plans-type";

const INCLUDED: Record<TripPlan["kind"], string[]> = {
  yatra: ["Hotels or the best available rooms on twin sharing", "Breakfast and vegetarian dinner at the hotels", "A private vehicle with a hill-experienced driver"],
  road: ["Hotels on twin sharing in the category you choose", "A private car with driver for the whole route", "Fuel, toll, parking, state taxes and the driver's allowance"],
  fly: ["Hotels on twin sharing in the category you choose", "Airport transfers and sightseeing as written in the plan"],
  abroad: ["Hotels on twin or double sharing in the category you choose", "Airport transfers and the tours written in the plan"],
};
const EXCLUDED: Record<TripPlan["kind"], string[]> = {
  yatra: ["Train or flight tickets to the starting point", "Lunches, snacks and personal expenses"],
  road: ["Train or flight tickets to the starting point", "Lunches, entry tickets and guides", "Anything not written in the quote"],
  fly: ["Lunches, entry tickets and personal expenses", "Anything not written in the quote"],
  abroad: ["Travel insurance, which we strongly suggest", "Lunches and dinners not named in the quote"],
};

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export function buildTripPlanDepth(p: TripPlan): PackageDepth {
  const nights = p.route.reduce((n, [, x]) => n + x, 0);
  const beds = p.route.flatMap(([place, n]) => Array<string>(n).fill(place));
  const name = p.title.split(":")[0].trim();
  const label = `${name} ${nights}N/${nights + 1}D`;
  const stops = [...new Set(p.route.map(([place]) => place))];
  const routeLine = p.route.map(([place, n]) => `${place} (${n} ${n === 1 ? "night" : "nights"})`);
  return {
    days: p.days.map(([, detail], i) => ({
      label: `Day ${i + 1}`,
      text: detail,
      detail: { more: detail },
      bed: beds[i],
    })),
    facts: [
      { label: "Length", value: `${nights} nights, ${nights + 1} days` },
      { label: "Starts", value: p.start },
      { label: "Route", value: p.route.map(([place, n]) => `${place} ${n}N`).join(", ") },
      { label: "Type of trip", value: "Private, planned around your dates" },
    ],
    sections: [
      { h: "Where you stay", p: [`You sleep in ${list(routeLine)}.`, p.stay] },
      {
        h: "What is included and what is not",
        p: ["Ask for a written quote that lists each of these, so you can compare agents line by line."],
        list: [
          ...[...INCLUDED[p.kind], ...(p.extra ?? [])].map((x) => `Usually included: ${x}.`),
          ...[...(p.notIncluded ?? []), ...EXCLUDED[p.kind]].map((x) => `Usually not included: ${x}.`),
        ],
      },
      { h: `Best time for ${stops.length === 1 ? stops[0] : "this trip"}`, p: [p.best] },
      { h: "Who this trip suits", p: [p.suits] },
      { h: "Good to know before you book", list: p.know },
    ],
    faqs: [
      ...p.faqs,
      {
        q: `Which places does the ${label} plan cover?`,
        a: `It covers ${list(stops)} over ${nights} nights, starting from ${p.start}. ${p.intro}`,
      },
      {
        q: `Can the ${label} itinerary be changed?`,
        a: "Yes. It is a private trip, not a fixed group departure. Tell agents your dates, group and hotel choice, and they can add a night, drop a stop or start from another city.",
      },
    ],
  };
}
