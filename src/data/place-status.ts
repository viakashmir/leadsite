// Kashmir places that visitors are currently turned away from. One list feeds
// the notice shown on every page about that place, so a reopening is a single
// edit here. Never remove an entry without a published reopening order.
//
// Sources, read again on 2027-01-01 (no renewal or reopening notice found):
//  - "Details of closed Tourist Destinations as on 07-07-2026", published by
//    the Anantnag and Budgam district administrations (Anantnag: to 31-12-2026)
//  - Kulgam district "Closed Tourist Destinations" page
//  - Doodhpathri and Yusmarg: visitors asked to stay away from 4 September
//    2026; still reported closed on 4 December 2026; no reopening order found.
export const STATUS_CHECKED = "2027-01-01";
export const STATUS_CHECKED_LABEL = "1 January 2027";

// Short weather warning for every Kashmir page. Readers stop seeing it at
// `until`, so an old warning never lingers when nobody has updated the site.
// Sources: Ganderbal Police advisory of 31 December 2026 (Kashmir Life),
// Baramulla avalanche order to 2 January (Kashmir Life), Gondola closure on
// 1 January (Kashmir Images), Bandipora advisory of 10 November (Rising Kashmir).
export const WEATHER_ALERT = {
  until: "2027-01-06T00:00:00+05:30",
  title: "Kashmir snow alert: check before you travel",
  text: "Heavy snow has raised the avalanche risk. Tourists are barred from going to Sonamarg until further notice, Gurez is out of bounds, and the Gulmarg Gondola was shut on 1 January. More snow is forecast from 2 January. If you travel this week, confirm your flight, road and hotel first. Emergency number: 112.",
};
export const isKashmirPath = (path: string) => /kashmir|srinagar|gulmarg|pahalgam|sonamarg|gurez|dal-lake|naranag|gangbal|wular/.test(path);
export const STATUS_PAGE = "/blog/kashmir-travel-updates";

export type PlaceStatus = {
  name: string;
  // Matches the whole path of pages that are about this place.
  match: RegExp;
  text: string;
  instead: string;
  // Shut by snow rather than by the closed list: shown on the place's own
  // pages only, not on every plan that mentions it.
  snow?: boolean;
  // Heading when access is unclear, in place of "closed to tourists for now".
  headline?: string;
};

const LISTED = "is on the official list of closed tourist destinations dated 7 July 2026";

export const PLACE_STATUS: PlaceStatus[] = [
  {
    name: "Sonamarg",
    match: /sonamarg|sonmarg/,
    text: "On 31 December 2026 Ganderbal Police barred tourists from going towards Sonamarg until further notice, because of heavy snow and snow clearance.",
    instead: "This is a snow measure, not a permanent closure. You can still plan later dates: check again in the week you travel.",
    snow: true,
  },
  {
    name: "Kashmir Great Lakes and Gangbal treks",
    headline: "access not confirmed",
    match: /great-lakes|gangbal/,
    text: "We found no official order confirming that these treks are open to tourists. The high routes were shut after April 2025, and reports through November 2026 still described the Great Lakes area as restricted.",
    instead: "Ask the Ganderbal administration, and see the written permission before you pay an operator. Naranag village itself reopened in June 2026.",
    snow: true,
  },
  {
    name: "Gurez Valley",
    match: /gurez|tulail/,
    text: "The Bandipora administration declared Gurez out of bounds for tourists on 10 November 2026, and the valley has had deadly avalanches since. The road over Razdan Pass is shut by snow.",
    instead: "Plan Gurez for summer, after the road reopens.",
    snow: true,
  },
  {
    name: "Doodhpathri",
    match: /doodhpathri/,
    text: "Visitors were asked to stay away from 4 September 2026 until further orders, and it was still reported closed in December 2026. We found no reopening order.",
    instead: "For snow, plan Gulmarg instead and check the weather alert first.",
  },
  {
    name: "Yusmarg",
    match: /yusmarg/,
    text: "It has been shut to tourists since 4 September 2026 and was still reported closed in December 2026. We found no reopening order.",
    instead: "Pahalgam town and Betaab Valley, which are not on the closed list, offer similar meadows and forest.",
  },
  {
    name: "Chandanwari",
    match: /chandanwari/,
    text: `Chandanwari ${LISTED}. That order ran to 31 December 2026. On 1 January 2027 we found no renewal and no reopening notice, so treat it as closed.`,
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
    instead: "Betaab Valley and Aru Valley near Pahalgam are not on the closed list.",
  },
  {
    name: "Tosamaidan",
    match: /tosa ?maidan/,
    text: `Tosamaidan ${LISTED}.`,
    instead: "Gulmarg has meadows in summer and snow in winter.",
  },
  {
    name: "Daksum",
    match: /daksum/,
    text: `Daksum ${LISTED}. That order ran to 31 December 2026. On 1 January 2027 we found no renewal and no reopening notice, so treat it as closed.`,
    instead: "Kokernag, Verinag and Achabal gardens in south Kashmir are not on the list.",
  },
];

// Closed places a page mentions beyond its own subject, so older plans that
// include them always carry the current status.
export const closedMentions = (path: string, text: string) => {
  if (SKIP.test(path)) return [];
  const own = statusFor(path);
  const t = text.toLowerCase();
  return PLACE_STATUS.filter((s) => s !== own && !s.snow && s.match.test(t)).map((s) => s.name);
};

// Pages that already cover status in their own text, or only pass through.
const SKIP = /kashmir-travel-updates/;

export const statusFor = (path: string) => (SKIP.test(path) ? undefined : PLACE_STATUS.find((s) => s.match.test(path)));
