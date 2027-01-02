import type { Hotel, Town } from "./types";
import { GULMARG_HOTELS } from "./gulmarg";
import { PAHALGAM_HOTELS } from "./pahalgam";
import { SONAMARG_HOTELS } from "./sonamarg";
import { SRINAGAR_HOTELS } from "./srinagar";
import { guideUrl, tourPackagesUrl } from "@/lib/urls";
import { postUrl } from "@/lib/blog";

export type { Hotel, Town } from "./types";

export const HOTELS_PATH = "/kashmir-hotels";
export const hotelUrl = (slug: string) => `${HOTELS_PATH}/${slug}`;
/** When the facts on these pages were last checked. Change it only after a real check. */
export const HOTELS_CHECKED = new Date("2027-01-02T00:00:00+05:30");

type TownInfo = { slug: Town; name: string; intro: string; reach: string; links: { label: string; href: string }[] };

export const HOTEL_TOWNS: TownInfo[] = [
  {
    slug: "srinagar",
    name: "Srinagar",
    intro:
      "Choose the area before the hotel. The Boulevard and Gagribal put Dal Lake at your door, Rajbagh and MA Road are for shops and cafes, Nishat and Harwan are for gardens and quiet, and Humhama is only for flights.",
    reach: "Dal Lake is 12 to 15 km from Srinagar airport, 30 to 45 minutes by cab.",
    links: [
      { label: "Best areas to stay in Srinagar", href: postUrl("best-areas-to-stay-in-srinagar") },
      { label: "Srinagar packages", href: tourPackagesUrl("srinagar") },
      { label: "Srinagar travel guide", href: guideUrl("kashmir", "srinagar") },
    ],
  },
  {
    slug: "gulmarg",
    name: "Gulmarg",
    intro:
      "In Gulmarg the walk to the Gondola and the heating matter more than stars. Rooms are limited, so ski weeks, Christmas and New Year need booking well ahead.",
    reach: "Gulmarg is about 50 km from Srinagar, 1.5 to 2 hours by cab. In snow, vehicles need chains or four-wheel drive above Tangmarg.",
    links: [
      { label: "Where to stay in Gulmarg", href: postUrl("where-to-stay-in-gulmarg") },
      { label: "Srinagar to Gulmarg cab", href: postUrl("srinagar-to-gulmarg-taxi") },
      { label: "Gulmarg packages", href: tourPackagesUrl("gulmarg") },
    ],
  },
  {
    slug: "pahalgam",
    name: "Pahalgam",
    intro:
      "Pahalgam spreads along the Lidder. Stay in the market to walk everywhere, in Laripora or Laddi for river and forest, or at Movera for rafting and a shorter drive from Srinagar.",
    reach: "Pahalgam is about 95 km from Srinagar, 2.5 to 3 hours by cab. Aru, Betaab and Chandanwari are done in local union taxis.",
    links: [
      { label: "Where to stay in Pahalgam", href: postUrl("where-to-stay-in-pahalgam") },
      { label: "Srinagar to Pahalgam cab", href: postUrl("srinagar-to-pahalgam-taxi") },
      { label: "Pahalgam packages", href: tourPackagesUrl("pahalgam") },
    ],
  },
  {
    slug: "sonamarg",
    name: "Sonamarg",
    intro:
      "Most people see Sonamarg in a day. A night here gives you the meadow without the crowd, or a head start on the road to Kargil. Always check road status in winter.",
    reach: "Sonamarg is about 81 km from Srinagar, 2.5 to 3 hours by cab. Snow or an avalanche warning can close the road in winter.",
    links: [
      { label: "Where to stay in Sonamarg", href: postUrl("where-to-stay-in-sonamarg") },
      { label: "Srinagar to Sonamarg cab", href: postUrl("srinagar-to-sonamarg-taxi") },
      { label: "Sonamarg packages", href: tourPackagesUrl("sonamarg") },
    ],
  },
];

export const HOTELS: Hotel[] = [...SRINAGAR_HOTELS, ...GULMARG_HOTELS, ...PAHALGAM_HOTELS, ...SONAMARG_HOTELS];

export const hotelBySlug = (slug: string) => HOTELS.find((h) => h.slug === slug);
export const hotelsIn = (town: Town) => HOTELS.filter((h) => h.town === town);
export const townInfo = (town: Town) => HOTEL_TOWNS.find((t) => t.slug === town)!;
export const hotelTitle = (h: Hotel) => `${h.name}: ${h.angle}`;

/** Other hotels in the same town: the next few in the list, so each page shows different ones. */
export function otherHotels(h: Hotel, n = 4): Hotel[] {
  const list = hotelsIn(h.town);
  const i = list.indexOf(h);
  return list.slice(i + 1).concat(list.slice(0, i)).slice(0, n);
}

// Stay guides that list our hotel pages, so a reader can go from the area
// advice to one hotel.
const GUIDE_TOWN: Record<string, Town> = {
  "where-to-stay-in-gulmarg": "gulmarg",
  "where-to-stay-in-pahalgam": "pahalgam",
  "where-to-stay-in-sonamarg": "sonamarg",
  "best-areas-to-stay-in-srinagar": "srinagar",
};
const GUIDE_HOTELS: Record<string, string[]> = {
  "luxury-hotels-in-kashmir": [
    "the-lalit-grand-palace-srinagar", "taj-dal-view-srinagar", "radisson-collection-riverfront-srinagar", "qayaam-gah-srinagar",
    "khyber-himalayan-resort-gulmarg", "the-vintage-gulmarg", "welcomhotel-pine-n-peak-pahalgam", "radisson-golf-resort-pahalgam",
  ],
  "hotels-near-srinagar-airport": ["sarovar-portico-srinagar", "hotel-solar-residency-srinagar", "ramada-encore-rajbagh-srinagar", "golden-tulip-srinagar"],
};
export const hotelsForGuide = (slug: string): Hotel[] =>
  GUIDE_TOWN[slug] ? hotelsIn(GUIDE_TOWN[slug]) : HOTELS.filter((h) => GUIDE_HOTELS[slug]?.includes(h.slug));
