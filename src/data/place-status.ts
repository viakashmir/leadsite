// Kashmir places that visitors are currently turned away from. One list feeds
// the notice shown on every page about that place, so a reopening is a single
// edit here. Never remove an entry without a published reopening order.
//
// Sources, read on 2026-12-23:
//  - "Details of closed Tourist Destinations as on 07-07-2026", published by
//    the Anantnag and Budgam district administrations (Anantnag: to 31-12-2026)
//  - Kulgam district "Closed Tourist Destinations" page
//  - Doodhpathri and Yusmarg: visitors asked to stay away from 4 September
//    2026; still reported closed on 4 December 2026; no reopening order found.
export const STATUS_CHECKED = "2026-12-23";
export const STATUS_CHECKED_LABEL = "23 December 2026";
export const STATUS_PAGE = "/blog/kashmir-travel-updates";

export type PlaceStatus = {
  name: string;
  // Matches the whole path of pages that are about this place.
  match: RegExp;
  text: string;
  instead: string;
};

const LISTED = "is on the official list of closed tourist destinations dated 7 July 2026";

export const PLACE_STATUS: PlaceStatus[] = [
  {
    name: "Doodhpathri",
    match: /doodhpathri/,
    text: "Visitors were asked to stay away from 4 September 2026 until further orders, and it was still reported closed in December 2026. We found no reopening order.",
    instead: "Gulmarg and Sonamarg are open and have snow in winter.",
  },
  {
    name: "Yusmarg",
    match: /yusmarg/,
    text: "It has been shut to tourists since 4 September 2026 and was still reported closed in December 2026. We found no reopening order.",
    instead: "Pahalgam town, Betaab Valley and Aru Valley are open for meadows and forest walks.",
  },
  {
    name: "Chandanwari",
    match: /chandanwari/,
    text: `Chandanwari ${LISTED}, in force to 31 December 2026. The order can be extended.`,
    instead: "Betaab Valley and Aru Valley, both by Pahalgam union taxi, are not on the list.",
  },
  {
    name: "Aharbal",
    match: /aharbal/,
    text: `Aharbal ${LISTED}, and Kulgam district still names it as closed.`,
    instead: "Kokernag, Verinag and Achabal gardens in south Kashmir are not on the list.",
  },
  {
    name: "Sinthan Top",
    match: /sinthan/,
    text: `Sinthan Top ${LISTED}, and traffic over the pass is suspended for winter.`,
    instead: "For high snow views, take the Gulmarg Gondola when it runs.",
  },
  {
    name: "Bangus Valley",
    match: /bangus/,
    text: `Bangus Valley ${LISTED}.`,
    instead: "Lolab Valley, also in Kupwara district, is not on the list.",
  },
  {
    name: "Warwan Valley road over Margan Top",
    match: /warwan/,
    text: `Margan Top, the pass on the Kashmir side of Warwan, ${LISTED}, and it is under snow in winter.`,
    instead: "Wait for summer and check that the pass has been cleared before you plan it.",
  },
  {
    name: "Baisaran",
    match: /baisaran/,
    text: `Baisaran has been closed since April 2025 and ${LISTED}.`,
    instead: "Betaab Valley and Aru Valley are open near Pahalgam.",
  },
  {
    name: "Tosamaidan",
    match: /tosa ?maidan/,
    text: `Tosamaidan ${LISTED}.`,
    instead: "Gulmarg is open for meadows and snow.",
  },
  {
    name: "Daksum",
    match: /daksum/,
    text: `Daksum ${LISTED}, in force to 31 December 2026. The order can be extended.`,
    instead: "Kokernag, Verinag and Achabal gardens in south Kashmir are not on the list.",
  },
];

// Closed places a page mentions beyond its own subject, so older plans that
// include them always carry the current status.
export const closedMentions = (path: string, text: string) => {
  if (SKIP.test(path)) return [];
  const own = statusFor(path);
  const t = text.toLowerCase();
  return PLACE_STATUS.filter((s) => s !== own && s.match.test(t)).map((s) => s.name);
};

// Pages that already cover status in their own text, or only pass through.
const SKIP = /kashmir-travel-updates/;

export const statusFor = (path: string) => (SKIP.test(path) ? undefined : PLACE_STATUS.find((s) => s.match.test(path)));
