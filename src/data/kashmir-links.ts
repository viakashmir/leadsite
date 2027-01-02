// Link directory shown at the foot of every Kashmir page and the home page
// (components/KashmirLinks). One list, so each package, cab and guide page is
// reachable from all of them. Links whose page is not indexable are dropped at
// render, so nothing here can point to a thin or missing page.
import { ORIGIN_CITIES, THEMES } from "@/data/locations";
import { postUrl } from "@/lib/blog";
import { fromToUrl, guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";

export type DirectoryLink = { label: string; href: string };
export type DirectoryGroup = { title: string; links: DirectoryLink[] };

const REGIONS: { title: string; states: string[] }[] = [
  { title: "Kashmir packages from North India", states: ["Delhi", "Haryana", "Punjab", "Chandigarh", "Himachal Pradesh", "Uttarakhand", "Uttar Pradesh", "Jammu and Kashmir"] },
  { title: "Kashmir packages from West and Central India", states: ["Maharashtra", "Gujarat", "Rajasthan", "Goa", "Madhya Pradesh", "Chhattisgarh"] },
  { title: "Kashmir packages from South India", states: ["Karnataka", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Kerala", "Puducherry"] },
  { title: "Kashmir packages from East and North-East India", states: ["West Bengal", "Bihar", "Jharkhand", "Odisha", "Assam", "Meghalaya", "Sikkim", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Tripura"] },
];

const cab = (label: string, slug: string) => ({ label, href: postUrl(slug) });

const packageGroups: DirectoryGroup[] = [
  {
    title: "Kashmir packages by traveller",
    links: [
      { label: "Kashmir Tour Packages", href: tourPackagesUrl("kashmir") },
      ...THEMES.map((t) => ({ label: `Kashmir ${t.name} Packages`, href: themeUrl(t.prefix, "kashmir") })),
    ],
  },
  {
    title: "Kashmir packages by days",
    links: [2, 3, 4, 5, 6, 7, 8].map((n) => ({
      label: `Kashmir ${n} Nights ${n + 1} Days`,
      href: `${tourPackagesUrl("kashmir")}/${n}-nights-${n + 1}-days`,
    })),
  },
  {
    title: "Kashmir packages by place",
    links: [
      ...[["Srinagar", "srinagar"], ["Gulmarg", "gulmarg"], ["Pahalgam", "pahalgam"], ["Sonamarg", "sonamarg"], ["Gurez", "gurez"], ["Jammu", "jammu"], ["Katra", "katra"]].map(
        ([name, slug]) => ({ label: `${name} Tour Packages`, href: tourPackagesUrl(slug) }),
      ),
      ...[["Srinagar", "srinagar"], ["Gulmarg", "gulmarg"], ["Pahalgam", "pahalgam"]].map(([name, slug]) => ({
        label: `${name} Honeymoon Packages`,
        href: themeUrl("honeymoon-packages", slug),
      })),
    ],
  },
  ...REGIONS.map((r) => ({
    title: r.title,
    links: ORIGIN_CITIES.filter((o) => r.states.includes(o.state)).map((o) => ({
      label: `Kashmir Packages from ${o.name}`,
      href: fromToUrl(o.slug, "kashmir"),
    })),
  })),
];

const cabGroups: DirectoryGroup[] = [
  {
    title: "Cab routes from Srinagar",
    links: [
      cab("Srinagar to Gulmarg Cab", "srinagar-to-gulmarg-taxi"),
      cab("Srinagar to Pahalgam Cab", "srinagar-to-pahalgam-taxi"),
      cab("Srinagar to Sonamarg Cab", "srinagar-to-sonamarg-taxi"),
      cab("Srinagar to Doodhpathri Cab", "srinagar-to-doodhpathri-taxi"),
      cab("Srinagar to Yusmarg Cab", "srinagar-to-yusmarg-taxi"),
      cab("Srinagar to Gurez Cab", "srinagar-to-gurez-taxi"),
      cab("Srinagar to Verinag, Kokernag and Achabal Cab", "srinagar-to-verinag-kokernag-achabal-taxi"),
      cab("Srinagar to Kargil Cab", "srinagar-to-kargil-taxi"),
      cab("Srinagar to Leh Cab", "srinagar-to-leh-taxi"),
      cab("Srinagar Local Sightseeing Cab", "srinagar-local-sightseeing-taxi"),
    ],
  },
  {
    title: "Cabs from Srinagar airport",
    links: [
      cab("Srinagar Airport Taxi", "srinagar-airport-taxi"),
      cab("Srinagar Airport to Gulmarg Cab", "srinagar-airport-to-gulmarg-taxi"),
      cab("Srinagar Airport to Pahalgam Cab", "srinagar-airport-to-pahalgam-taxi"),
      cab("Srinagar Airport to Sonamarg Cab", "srinagar-airport-to-sonamarg-taxi"),
    ],
  },
  {
    title: "Cabs between Gulmarg, Pahalgam and Sonamarg",
    links: [
      cab("Gulmarg to Pahalgam Cab", "gulmarg-to-pahalgam-taxi"),
      cab("Gulmarg to Sonamarg Cab", "gulmarg-to-sonamarg-taxi"),
      cab("Pahalgam to Sonamarg Cab", "pahalgam-to-sonamarg-taxi"),
    ],
  },
  {
    title: "Cab routes from Jammu and Katra",
    links: [
      cab("Jammu to Srinagar Cab", "jammu-to-srinagar-taxi"),
      cab("Jammu to Pahalgam Cab", "jammu-to-pahalgam-taxi"),
      cab("Jammu to Gulmarg Cab", "jammu-to-gulmarg-taxi"),
      cab("Jammu to Katra Cab", "jammu-to-katra-taxi"),
      cab("Jammu to Patnitop Cab", "jammu-to-patnitop-taxi"),
      cab("Katra to Pahalgam Cab", "katra-to-pahalgam-taxi"),
      cab("Katra to Srinagar Cab or Train", "katra-to-srinagar-taxi-or-train"),
    ],
  },
];

const guideGroup: DirectoryGroup = {
  title: "Plan your Kashmir trip",
  links: [
    { label: "Kashmir Travel Guide", href: guideUrl("kashmir") },
    { label: "Places to Visit in Kashmir", href: guideUrl("kashmir", "places-to-visit") },
    { label: "Best Time to Visit Kashmir", href: guideUrl("kashmir", "best-time-to-visit") },
    cab("What Is Open in Kashmir Now", "kashmir-travel-updates"),
    cab("Kashmir Trip Cost", "kashmir-trip-cost-guide"),
    cab("Kashmir Distance Chart", "kashmir-distance-chart"),
    cab("Kashmir Taxi Guide", "kashmir-taxi-guide"),
    cab("Which Cab to Book in Kashmir", "kashmir-cab-types-innova-crysta-ertiga-dzire"),
    cab("Jammu Srinagar Highway Guide", "jammu-srinagar-highway-guide"),
    cab("Gulmarg Gondola Guide", "gulmarg-gondola-guide"),
    { label: "Kashmir Travel FAQs", href: "/kashmir-faq" },
  ],
};

export const KASHMIR_DIRECTORY: DirectoryGroup[] = [...packageGroups, ...cabGroups, guideGroup];
