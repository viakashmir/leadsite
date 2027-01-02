// Link directory shown at the foot of every Kashmir page and the home page
// (components/KashmirLinks). One list, so each package, cab and guide page is
// reachable from all of them. Links whose page is not indexable are dropped at
// render, so nothing here can point to a thin or missing page.
import { ORIGIN_CITIES, THEMES } from "@/data/locations";
import { fareFrom } from "@/data/kashmir-cab-fares";
import { postUrl } from "@/lib/blog";
import { fromToUrl, guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";

export type DirectoryLink = { label: string; href: string };
export type DirectoryGroup = { title: string; links: DirectoryLink[] };
/** One cab route: road distance and a realistic drive time, as in its guide. */
export type CabRoute = { from: string; to: string; km: string; time: string; href: string; fare: string | null };

const REGIONS: { title: string; states: string[] }[] = [
  { title: "North India", states: ["Delhi", "Haryana", "Punjab", "Chandigarh", "Himachal Pradesh", "Uttarakhand", "Uttar Pradesh", "Jammu and Kashmir"] },
  { title: "West and Central India", states: ["Maharashtra", "Gujarat", "Rajasthan", "Goa", "Madhya Pradesh", "Chhattisgarh"] },
  { title: "South India", states: ["Karnataka", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Kerala", "Puducherry"] },
  { title: "East and North-East India", states: ["West Bengal", "Bihar", "Jharkhand", "Odisha", "Assam", "Meghalaya", "Sikkim", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Tripura"] },
];

export const KASHMIR_TRIPS: DirectoryGroup[] = [
  {
    title: "Who is travelling?",
    links: [
      { label: "All Kashmir packages", href: tourPackagesUrl("kashmir") },
      ...THEMES.map((t) => ({ label: `Kashmir ${t.name.toLowerCase()} packages`, href: themeUrl(t.prefix, "kashmir") })),
    ],
  },
  {
    title: "How many people?",
    links: [
      { label: "Kashmir for 2 persons", href: postUrl("kashmir-tour-package-for-2-persons") },
      { label: "Kashmir for 3 persons", href: postUrl("kashmir-tour-package-for-3-persons") },
      { label: "Kashmir for 4 persons", href: postUrl("kashmir-tour-package-for-4-persons") },
      { label: "Kashmir with flight", href: postUrl("kashmir-tour-package-with-flight") },
      { label: "Houseboat packages", href: postUrl("kashmir-houseboat-stay-package") },
      { label: "Anniversary trip", href: postUrl("kashmir-anniversary-trip") },
      { label: "All four: Srinagar to Sonamarg", href: postUrl("srinagar-gulmarg-pahalgam-sonamarg-package") },
      { label: "15 days in Kashmir", href: postUrl("kashmir-15-day-itinerary") },
    ],
  },
  {
    title: "How many days?",
    links: [2, 3, 4, 5, 6, 7, 8].map((n) => ({
      label: `${n + 1} days in Kashmir`,
      href: `${tourPackagesUrl("kashmir")}/${n}-nights-${n + 1}-days`,
    })),
  },
  {
    title: "Which place?",
    links: [
      ...[["Srinagar", "srinagar"], ["Gulmarg", "gulmarg"], ["Pahalgam", "pahalgam"], ["Sonamarg", "sonamarg"], ["Gurez", "gurez"], ["Jammu", "jammu"], ["Katra", "katra"]].map(
        ([name, slug]) => ({ label: `${name} packages`, href: tourPackagesUrl(slug) }),
      ),
      ...[["Srinagar", "srinagar"], ["Gulmarg", "gulmarg"], ["Pahalgam", "pahalgam"]].map(([name, slug]) => ({
        label: `${name} honeymoon`,
        href: themeUrl("honeymoon-packages", slug),
      })),
    ],
  },
];

export const KASHMIR_FROM_CITY: DirectoryGroup[] = REGIONS.map((r) => ({
  title: r.title,
  links: ORIGIN_CITIES.filter((o) => r.states.includes(o.state)).map((o) => ({
    label: `${o.name} to Kashmir`,
    href: fromToUrl(o.slug, "kashmir"),
  })),
}));

const cab = (from: string, to: string, km: string, time: string, slug = `${from}-to-${to}-taxi`.toLowerCase().replace(/ /g, "-")): CabRoute => ({
  from,
  to,
  km,
  time,
  href: postUrl(slug),
  fare: fareFrom(slug),
});

export const KASHMIR_CABS: CabRoute[] = [
  cab("Srinagar", "Gulmarg", "50 km", "1.5 to 2 hr"),
  cab("Srinagar", "Pahalgam", "95 km", "2.5 to 3 hr"),
  cab("Srinagar", "Sonamarg", "81 km", "2.5 to 3 hr"),
  cab("Srinagar airport", "Dal Lake", "12 to 15 km", "30 to 45 min", "srinagar-airport-taxi"),
  cab("Srinagar airport", "Gulmarg", "59 km", "1.5 to 2.5 hr"),
  cab("Srinagar airport", "Pahalgam", "98 km", "2.5 to 3 hr"),
  cab("Srinagar airport", "Sonamarg", "97 km", "3 to 3.5 hr"),
  cab("Gulmarg", "Pahalgam", "148 km", "4 to 5 hr"),
  cab("Gulmarg", "Sonamarg", "121 km", "3.5 to 4.5 hr"),
  cab("Pahalgam", "Sonamarg", "173 km", "5 to 6 hr"),
  cab("Jammu", "Srinagar", "235 km", "6 to 8 hr"),
  cab("Jammu", "Pahalgam", "222 km", "6 to 8 hr"),
  cab("Jammu", "Gulmarg", "286 km", "8 to 10 hr"),
  cab("Jammu", "Katra", "41 to 50 km", "1 to 1.5 hr"),
  cab("Jammu", "Patnitop", "100 to 110 km", "2.5 to 3 hr"),
  cab("Katra", "Srinagar", "240 km", "6 to 8 hr", "katra-to-srinagar-taxi-or-train"),
  cab("Katra", "Pahalgam", "200 km", "6 to 7 hr"),
  cab("Srinagar", "Doodhpathri", "42 km", "1.5 to 2 hr"),
  cab("Srinagar", "Yusmarg", "48 km", "1.5 to 2 hr"),
  cab("Srinagar", "Gurez", "125 to 140 km", "5 to 6 hr"),
  cab("Srinagar", "Verinag and Kokernag", "84 km", "2 to 2.5 hr", "srinagar-to-verinag-kokernag-achabal-taxi"),
  cab("Srinagar", "Kargil", "201 km", "7 to 8 hr"),
  cab("Srinagar", "Leh", "420 km", "2 days"),
  cab("Srinagar", "City sights", "Half or full day", "4 to 9 hr", "srinagar-local-sightseeing-taxi"),
];

const guide = (label: string, slug: string) => ({ label, href: postUrl(slug) });

export const KASHMIR_GUIDES: DirectoryLink[] = [
  guide("What is open in Kashmir now", "kashmir-travel-updates"),
  { label: "Best time to visit Kashmir", href: guideUrl("kashmir", "best-time-to-visit") },
  { label: "Places to visit in Kashmir", href: guideUrl("kashmir", "places-to-visit") },
  guide("Kashmir trip cost", "kashmir-trip-cost-guide"),
  { label: "Kashmir hotels compared", href: "/kashmir-hotels" },
  guide("Kashmir distance chart", "kashmir-distance-chart"),
  guide("Kashmir taxi guide", "kashmir-taxi-guide"),
  guide("Which cab to book", "kashmir-cab-types-innova-crysta-ertiga-dzire"),
  guide("Jammu Srinagar highway", "jammu-srinagar-highway-guide"),
  guide("Gulmarg Gondola", "gulmarg-gondola-guide"),
  guide("Official Kashmir rate list", "kashmir-official-rate-list"),
  guide("Pahalgam taxi rates", "pahalgam-union-taxi-rates"),
  guide("Nishat Bagh", "nishat-bagh-srinagar-guide"),
  guide("Pari Mahal", "pari-mahal-srinagar-guide"),
  guide("Jamia Masjid", "jamia-masjid-srinagar-guide"),
  guide("Kheer Bhawani", "kheer-bhawani-temple-tulmulla-guide"),
  guide("Martand Sun Temple", "martand-sun-temple-guide"),
  guide("Is Baisaran open?", "is-baisaran-valley-open"),
  guide("Snowmobile in Gulmarg", "snowmobile-ride-in-gulmarg"),
  guide("Sledging", "sledging-in-gulmarg-kashmir"),
  guide("Snowboarding", "snowboarding-in-gulmarg"),
  guide("Helicopter ride", "gulmarg-helicopter-ride"),
  guide("Khanqah-e-Moula", "khanqah-e-moula-srinagar-guide"),
  guide("Chenab Bridge", "chenab-bridge-by-train-guide"),
  guide("Kashmiri phrases", "kashmiri-phrases-for-tourists"),
  { label: "Kashmir travel FAQs", href: "/kashmir-faq" },
  { label: "Kashmir travel guide", href: guideUrl("kashmir") },
];
