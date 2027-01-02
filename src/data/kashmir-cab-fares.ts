// Kashmir cab rate card, per car in rupees. Set by the owner on 2 January 2027:
// change a fare here and the taxi guides, their FAQs, the rate card and the cab
// cards in the Kashmir planner all follow. Places closed to tourists
// (data/place-status.ts) are left out until they reopen.
import type { BlogPost } from "@/data/blog/types";

export type CabFare = { from: string; to: string; sedan?: number; innova?: number; crysta?: number; tempo?: number };

export const CAB_FARES: CabFare[] = [
  { from: "Srinagar airport", to: "Srinagar city", sedan: 550, tempo: 1550 },
  { from: "Srinagar local", to: "sightseeing (full day)", sedan: 2450, innova: 2950, crysta: 3450, tempo: 4450 },
  { from: "Srinagar", to: "Achabal", crysta: 3950 },
  { from: "Srinagar", to: "Drass", crysta: 8950 },
  { from: "Srinagar", to: "Drung", sedan: 1950, crysta: 2950, tempo: 4450 },
  { from: "Srinagar", to: "Gulmarg", sedan: 2450, crysta: 3450, tempo: 4950 },
  { from: "Srinagar", to: "Gurez", sedan: 8950, crysta: 11950, tempo: 13950 },
  { from: "Srinagar", to: "Jammu", sedan: 8950, crysta: 11950, tempo: 14950 },
  { from: "Srinagar", to: "Kargil", sedan: 15950, crysta: 19950, tempo: 24950 },
  { from: "Srinagar", to: "Katra", crysta: 8950 },
  { from: "Srinagar", to: "Kokernag", crysta: 3950 },
  { from: "Srinagar", to: "Leh", sedan: 19950, crysta: 24950, tempo: 27950 },
  { from: "Srinagar", to: "Lolab Valley", crysta: 6450 },
  { from: "Srinagar", to: "Manasbal Lake", crysta: 3450 },
  { from: "Srinagar", to: "Pahalgam", sedan: 2950, crysta: 3950, tempo: 5450 },
  { from: "Srinagar", to: "Patnitop", crysta: 7950 },
  { from: "Srinagar", to: "Sonamarg", sedan: 2950, crysta: 3950, tempo: 5450 },
  { from: "Srinagar", to: "Verinag", crysta: 3950 },
  { from: "Gulmarg", to: "Achabal", crysta: 6950, tempo: 8950 },
  { from: "Gulmarg", to: "Drung", sedan: 1950, innova: 1950, crysta: 1950 },
  { from: "Gulmarg", to: "Gurez", sedan: 9950, innova: 10950, crysta: 11950, tempo: 15950 },
  { from: "Gulmarg", to: "Jammu", innova: 10950, crysta: 13950 },
  { from: "Gulmarg", to: "Katra", sedan: 7950, innova: 8950, crysta: 9950, tempo: 11950 },
  { from: "Gulmarg", to: "Kokernag", sedan: 3950, innova: 4950, crysta: 5950, tempo: 7950 },
  { from: "Gulmarg", to: "Lolab Valley", crysta: 7950, tempo: 11950 },
  { from: "Gulmarg", to: "Manasbal Lake", sedan: 3950, innova: 4950, crysta: 5950, tempo: 8950 },
  { from: "Gulmarg", to: "Pahalgam", sedan: 2950, innova: 3450, crysta: 3950, tempo: 5450 },
  { from: "Gulmarg", to: "Patnitop", sedan: 12950, innova: 13950, crysta: 14950, tempo: 16950 },
  { from: "Gulmarg", to: "Sonamarg", sedan: 2950, innova: 3450, crysta: 3950, tempo: 4950 },
  { from: "Gulmarg", to: "Srinagar", sedan: 1950, innova: 2450, crysta: 2950, tempo: 3950 },
  { from: "Gulmarg", to: "Verinag", crysta: 6950, tempo: 8950 },
  { from: "Jammu", to: "Drass", tempo: 27950 },
  { from: "Jammu", to: "Drung", sedan: 9950, crysta: 12950, tempo: 16950 },
  { from: "Jammu", to: "Gulmarg", sedan: 10950, crysta: 13950, tempo: 17950 },
  { from: "Jammu", to: "Gurez (2 days)", crysta: 19950, tempo: 37950 },
  { from: "Jammu", to: "Kargil", sedan: 13950, crysta: 17950, tempo: 19950 },
  { from: "Jammu", to: "Katra", crysta: 3950, tempo: 5950 },
  { from: "Jammu", to: "Leh", sedan: 19950, crysta: 24950 },
  { from: "Jammu", to: "Patnitop", crysta: 5950, tempo: 7950 },
  { from: "Jammu", to: "Srinagar", sedan: 8950, crysta: 10950, tempo: 14950 },
];

const CARS = [
  ["sedan", "Sedan (Etios or Dzire)", "sedan"],
  ["innova", "Innova", "Innova"],
  ["crysta", "Innova Crysta", "Innova Crysta"],
  ["tempo", "Tempo Traveller", "Tempo Traveller"],
] as const;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const find = (from: string, to: string) => CAB_FARES.find((f) => f.from === from && f.to === to)!;
const lowest = (f: CabFare) => Math.min(...CARS.flatMap(([k]) => f[k] ?? []));
const inline = (f: CabFare) => CARS.flatMap(([k, , name]) => (f[k] ? [`${name} ${inr(f[k])}`] : [])).join(", ");
const routeName = (f: CabFare) => (f.from === "Srinagar local" ? "Srinagar sightseeing, full day" : `${f.from} to ${f.to}`);

const TERMS =
  "Fares are for the whole car with its driver, not per person, and one way unless your quote says otherwise. Peak weeks, snow days and extra stops can cost more. You get the final fare in writing before you pay.";

// Guide slug -> the fares it shows. "ref" guides start at the airport, which
// has no fare of its own beyond the city: they show the fare from Srinagar.
const GUIDES: Record<string, { fares: CabFare[]; ref?: string }> = {
  "srinagar-to-gulmarg-taxi": { fares: [find("Srinagar", "Gulmarg")] },
  "srinagar-to-pahalgam-taxi": { fares: [find("Srinagar", "Pahalgam")] },
  "srinagar-to-sonamarg-taxi": { fares: [find("Srinagar", "Sonamarg")] },
  "srinagar-to-gurez-taxi": { fares: [find("Srinagar", "Gurez")] },
  "srinagar-to-kargil-taxi": { fares: [find("Srinagar", "Kargil")] },
  "srinagar-to-leh-taxi": { fares: [find("Srinagar", "Leh")] },
  "srinagar-airport-taxi": { fares: [find("Srinagar airport", "Srinagar city")] },
  "srinagar-local-sightseeing-taxi": { fares: [find("Srinagar local", "sightseeing (full day)")] },
  "srinagar-to-verinag-kokernag-achabal-taxi": {
    fares: [find("Srinagar", "Achabal"), find("Srinagar", "Kokernag"), find("Srinagar", "Verinag")],
  },
  "srinagar-airport-to-gulmarg-taxi": { fares: [find("Srinagar", "Gulmarg")], ref: "Gulmarg" },
  "srinagar-airport-to-pahalgam-taxi": { fares: [find("Srinagar", "Pahalgam")], ref: "Pahalgam" },
  "srinagar-airport-to-sonamarg-taxi": { fares: [find("Srinagar", "Sonamarg")], ref: "Sonamarg" },
  "gulmarg-to-pahalgam-taxi": { fares: [find("Gulmarg", "Pahalgam")] },
  "gulmarg-to-sonamarg-taxi": { fares: [find("Gulmarg", "Sonamarg")] },
  "jammu-to-srinagar-taxi": { fares: [find("Jammu", "Srinagar")] },
  "jammu-to-gulmarg-taxi": { fares: [find("Jammu", "Gulmarg")] },
  "jammu-to-katra-taxi": { fares: [find("Jammu", "Katra")] },
  "jammu-to-patnitop-taxi": { fares: [find("Jammu", "Patnitop")] },
};

/** Lowest fare for a cab guide, for the cards in the Kashmir planner. */
export function fareFrom(slug: string): string | null {
  const g = GUIDES[slug];
  return g && !g.ref ? inr(Math.min(...g.fares.map(lowest))) : null;
}

const ADDED = "2027-01-02";
const updated = (p: BlogPost) => (p.date < ADDED ? ADDED : p.updated);

const RATE_CARD = "kashmir-taxi-guide";

function rateCard(): BlogPost["sections"] {
  const groups: [string, (f: CabFare) => boolean][] = [
    ["Srinagar cab fares", (f) => f.from.startsWith("Srinagar")],
    ["Gulmarg cab fares", (f) => f.from === "Gulmarg"],
    ["Jammu cab fares", (f) => f.from === "Jammu"],
  ];
  return groups.map(([h, test], i) => ({
    h,
    ...(i === 0 && { p: [TERMS] }),
    list: CAB_FARES.filter(test).map((f) => `${routeName(f)}: ${inline(f).replace(/^sedan/, "Sedan")}`),
  }));
}

/** Adds the rate card, or a route's own fares and fare answer, to a taxi guide. */
export function withCabFares(post: BlogPost): BlogPost {
  if (post.slug === RATE_CARD) {
    const [a, b, c] = [find("Srinagar", "Gulmarg"), find("Srinagar", "Pahalgam"), find("Srinagar", "Sonamarg")];
    // Older answers on this page that said to ask for a quote.
    const answers: Record<string, string> = {
      "What is the taxi fare from Srinagar to Gulmarg, Sonmarg and Pahalgam?": `Gulmarg: ${inline(a)}. Pahalgam: ${inline(b)}. Sonamarg: ${inline(c)}. These are our fares per car, not per person.`,
      "What are the taxi charges from Katra or Jammu to Srinagar?": `From Jammu to Srinagar: ${inline(find("Jammu", "Srinagar"))} per car. Katra pick-ups are quoted for your date.`,
      "What is the Srinagar to Gurez taxi fare?": `${inline(find("Srinagar", "Gurez"))} per car. Gurez is about 125 to 140 km over Razdan Pass, so most people stay overnight. The road is shut by snow in winter.`,
    };
    return {
      ...post,
      updated: updated(post),
      sections: [...post.sections.slice(0, 1), ...rateCard(), ...post.sections.slice(1)],
      faqs: [...post.faqs].sort((x, y) => Number(y.q in answers) - Number(x.q in answers)).map((f) => (answers[f.q] ? { ...f, a: answers[f.q] } : f)),
    };
  }
  const g = GUIDES[post.slug];
  if (!g) return post;
  const several = g.fares.length > 1;
  const start = g.ref
    ? `From Srinagar city to ${g.ref}, our fares are ${inline(g.fares[0])}. An airport pick-up is added in your quote.`
    : several
      ? `One garden only, per car: ${g.fares.map((f) => `${f.to}, ${inline(f)}`).join("; ")}. All three in one day is quoted as a single full-day price.`
      : `Our fares start from ${inr(lowest(g.fares[0]))} per car: ${inline(g.fares[0])}.`;
  const name = post.title.split(":")[0].replace(/( by)? taxi$/i, "");
  const only = g.fares[0];
  const list = several ? g.fares.map((f) => `${routeName(f)}: ${inline(f)}`) : CARS.flatMap(([k, label]) => (only[k] ? [`${label}: ${inr(only[k])}`] : []));
  const isFare = (q: string) => /\bfare\b|\bcost\b/i.test(q) && /^what (is|are)/i.test(q);
  const has = post.faqs.some((f) => isFare(f.q));
  return {
    ...post,
    updated: updated(post),
    sections: [
      ...post.sections.slice(0, 1),
      {
        h: `${name} taxi fare by car`,
        p: [g.ref ? `These are our fares from Srinagar city to ${g.ref}. The airport is on the edge of the city, and the pick-up is added in your quote. ${TERMS}` : TERMS],
        list,
      },
      ...post.sections.slice(1),
    ],
    faqs: has
      ? post.faqs.map((f) => (isFare(f.q) ? { ...f, a: `${start} ${f.a}` } : f))
      : [{ q: `What is the ${name} taxi fare?`, a: `${start} Fares are for the whole car, not per person.` }, ...post.faqs],
  };
}

/** One line per popular route, for llms.txt. */
export const FARE_LINES = [find("Srinagar", "Gulmarg"), find("Srinagar", "Pahalgam"), find("Srinagar", "Sonamarg"), find("Jammu", "Srinagar"), find("Gulmarg", "Pahalgam")].map(
  (f) => `${routeName(f)} cab: ${inline(f)} (per car)`,
);
