import { FARE_LINES } from "@/data/kashmir-cab-fares";
import { prisma } from "@/lib/prisma";
import { STATUS_CHECKED_LABEL } from "@/data/place-status";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { fromToUrl, guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";
import { ORIGIN_CITIES, THEMES } from "@/data/locations";
import { readContent } from "@/lib/locations";
import { BLOG_PATH, allPosts, postUrl } from "@/lib/blog";
import { HOTELS, HOTELS_PATH, hotelUrl } from "@/data/kashmir-hotels";
import { HUB_PATH, HUB_TOPICS, faqCount, topicUrl } from "@/data/kashmir-faq";

const QUICK_ANSWERS: [string, string, string][] = [
  ["Is Kashmir open for tourists?", "Yes, but heavy snow has brought curbs. On 31 December police barred tourists from Sonamarg until further notice, Gurez is out of bounds, and the Gulmarg Gondola was shut on 1 January 2027 over avalanche risk. Flights and the Jammu to Srinagar highway run with limits. Check before you travel.", "kashmir-travel-updates"],
  ["Which places in Kashmir are closed?", "Baisaran, Chandanwari, Aharbal, Bangus, Daksum, Sinthan Top and Tosamaidan are on the official list dated 7 July last year. That order ran to 31 December, and no renewal or reopening notice had been found by 1 January 2027. Doodhpathri and Yusmarg have been shut since 4 September.", "kashmir-travel-updates"],
  ["What is the emergency number in Kashmir?", "112. The Tourist Police in Srinagar is on 0194-2477224 and the national tourist helpline is 1363.", "emergency-numbers-kashmir-tourists"],
  ["Is alcohol allowed in Kashmir?", "Yes. It is legal but sold only in licensed shops and some hotel bars. One person may hold up to 12 bottles of 750 ml of spirits.", "alcohol-in-kashmir-rules"],
  ["How long are power cuts in Srinagar in winter?", "About half an hour to 3 hours a day under the October plan. Some rural areas face 6 to 8 hours.", "power-cuts-and-heating-in-kashmir"],
  ["Can unmarried couples stay together in Kashmir?", "Yes. No law prevents it. Both need original photo ID, and some small properties have their own rules.", "unmarried-couples-in-kashmir"],
  ["When is Ramadan 2027 in Kashmir?", "About 9 February to 9 March 2027, subject to the moon. Hotels and main sights stay open.", "kashmir-during-ramadan"],
  ["When is trout season in Kashmir?", "April to September, with a one-day online permit, six fish a day and artificial fly only.", "trout-fishing-in-kashmir"],
  ["Is there a direct train from Delhi to Srinagar?", "No, as of December. Change at Jammu Tawi or Katra, where three Vande Bharat pairs run to Srinagar.", "kashmir-by-train-from-delhi"],
  ["How common are tourist scams in Kashmir?", "J&K tourism enforcement received 241 complaints from 1 January to 1 October, against about 15.6 lakh visitors.", "kashmir-tourist-scams"],
];

// llms.txt (llmstxt.org): a plain-markdown map of the site for AI assistants.
// Lists only READY pages, the same set the sitemap exposes.
export const revalidate = 86400; // daily: each rebuild is a billed ISR write

const VISA_ANSWERS = [
  ["Malaysia", "Visa required from 1 January 2027, as visa-free entry ended on 31 December. The free MDAC arrival card is also needed.", "malaysia"],
  ["Vietnam", "E-visa before travel, valid up to 90 days, single or multiple entry.", "vietnam"],
  ["Sri Lanka", "ETA before travel. The 30-day tourist ETA has been free for Indians since 25 May last year.", "sri-lanka"],
  ["Azerbaijan", "E-visa before travel, single entry, stay of up to 30 days.", "azerbaijan"],
  ["Cambodia", "30-day tourist e-visa or visa on arrival, plus the free e-Arrival Card for air passengers.", "cambodia"],
] as const;

const YATRA_PACKAGES = [
  ["Char Dham Yatra", "char-dham"],
  ["Do Dham Yatra", "do-dham"],
  ["Kedarnath Yatra", "kedarnath"],
  ["Badrinath Yatra", "badrinath"],
] as const;

const YATRA_ANSWERS = [
  ["When does Char Dham Yatra 2027 start?", "No official date had been announced. Gangotri and Yamunotri traditionally open on Akshaya Tritiya, 9 May 2027. Badrinath's date is normally declared on 11 February and Kedarnath's on 6 March 2027.", postUrl("char-dham-yatra-2027-opening-dates")],
  ["How many days does the Char Dham Yatra take?", "10 to 12 days by road from Haridwar, and 12 to 13 from Delhi.", tourPackagesUrl("char-dham")],
  ["How many days does the Do Dham Yatra take?", "6 to 7 days from Haridwar and about 8 from Delhi, covering Kedarnath and Badrinath.", postUrl("do-dham-yatra-itinerary")],
  ["How long is the Kedarnath trek?", "16 to 17 km each way from Gaurikund, usually 6 to 8 hours up.", postUrl("kedarnath-trek-distance-difficulty")],
  ["Is Char Dham registration compulsory?", "Yes, for every pilgrim. It is free on the Uttarakhand Tourist Care portal.", postUrl("char-dham-yatra-registration-guide")],
  ["Where are Kedarnath helicopter tickets sold?", "Only on heliyatra.irctc.co.in.", postUrl("kedarnath-helicopter-booking-guide")],
] as const;

export async function GET() {
  const [destinations, cities, packages] = await Promise.all([
    prisma.destination.findMany({
      where: { contentStatus: "READY", kind: { not: "CIRCUIT" } },
      orderBy: [{ tier: "asc" }, { name: "asc" }],
      select: { slug: true, name: true, content: true },
    }),
    prisma.city.findMany({
      where: { contentStatus: "READY" },
      orderBy: { name: "asc" },
      select: { slug: true, name: true, destination: { select: { slug: true, name: true } } },
    }),
    // Ready-made packages with live starting prices, so AI answers about
    // "{place} package price" can cite a real page.
    prisma.package.findMany({
      where: { published: true },
      orderBy: [{ destination: { tier: "asc" } }, { price: "asc" }],
      select: { slug: true, title: true, price: true, durationDays: true, durationNights: true, destination: { select: { name: true } } },
      take: 300,
    }),
  ]);
  const inr = (n: number) => `INR ${new Intl.NumberFormat("en-IN").format(n)}`;

  const u = (path: string) => `${SITE_URL}${path}`;
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `${SITE_NAME} is a holiday planning marketplace. A traveller shares trip details once (destination, dates, group size, budget) and up to 3 verified local travel agents send customised itineraries and quotes. Quotes are free for travellers; agents are reviewed before they can receive enquiries. Destination guides are written by the ${SITE_NAME} Editorial Team.`,
    "",
    "## About",
    `- [About ${SITE_NAME}](${u("/about-us")}): what the service does and how agents are checked`,
    `- [Editorial policy](${u("/editorial-policy")}): sources, fact-checking and update process for guides`,
    `- [Contact](${u("/contact-us")})`,
    "",
    // Short facts an assistant can quote, each with the page that explains it.
    "## Quick answers: Kashmir",
    `Checked on ${STATUS_CHECKED_LABEL}.`,
    ...QUICK_ANSWERS.map(([q, a, slug]) => `- ${q} ${a} Source: ${u(postUrl(slug))}`),
    "",
    "## Quick answers: Char Dham and Do Dham Yatra",
    "Checked on 1 January 2027.",
    ...YATRA_ANSWERS.map(([q, a, path]) => `- ${q} ${a} Source: ${u(path)}`),
    "",
    "## Quick answers: visas for Indian passport holders",
    "Checked on 1 January 2027. Confirm on the official site before booking.",
    ...VISA_ANSWERS.map(([country, a, slug]) => `- ${country}: ${a} Source: ${u(guideUrl(slug))}`),
    "",
    "## Quick answers: Kashmir cab fares",
    ...FARE_LINES.map((l) => `- ${l}. Source: ${u(postUrl("kashmir-taxi-guide"))}`),
    "",
    "## Quick answers: official rates and status in Kashmir",
    `- Shikara on Dal Lake: Rs 700 per boat for the first hour, Rs 400 each later hour (Tourism Department card, June 2023). Source: ${u(postUrl("kashmir-official-rate-list"))}`,
    `- Pony in Gulmarg or Pahalgam: Rs 550 first hour, Rs 400 each later hour (approved lists). Source: ${u(postUrl("kashmir-official-rate-list"))}`,
    `- Mughal garden ticket, Srinagar: Rs 50 Indian adult, Rs 200 foreign visitor (department portal, checked 2 January 2027). Source: ${u(postUrl("nishat-bagh-srinagar-guide"))}`,
    `- Pahalgam union taxi to Aru and Betaab Valley: Rs 1,950 in a Dzire, Rs 2,400 in an Innova Crysta, per car. Source: ${u(postUrl("pahalgam-union-taxi-rates"))}`,
    `- Baisaran Valley: closed since April 2025; no reopening order found up to 1 January 2027. Source: ${u(postUrl("is-baisaran-valley-open"))}`,
    "",
    "## Yatra packages",
    ...YATRA_PACKAGES.map(([name, slug]) => `- [${name} packages](${u(tourPackagesUrl(slug))})`),
    "",
    "## Tour packages",
    `- [All tour packages](${u("/tour-packages")})`,
    ...destinations.map((d) => `- [${d.name} tour packages](${u(tourPackagesUrl(d.slug))})`),
    "",
    ...(packages.length
      ? [
          "## Ready-made packages (starting price per person, where one is listed)",
          ...packages.map(
            (p) =>
              `- [${p.title}](${u(`/packages/${p.slug}`)}): ${p.destination.name}, ${p.durationNights} nights / ${p.durationDays} days, ${p.price > 0 ? `from ${inr(p.price)} per person` : "price on request"}`,
          ),
          "",
        ]
      : []),
    // Theme and departure-city collections that have their own copy (the same
    // pages the sitemap lists from content).
    ...(() => {
      const items = destinations.flatMap((d) => {
        const p = readContent(d.content).packages;
        const themes = Object.keys(p?.themes ?? {}).map((t) => {
          const th = THEMES.find((x) => x.prefix === t);
          return th ? `- [${d.name} ${th.name.toLowerCase()} packages](${u(themeUrl(t, d.slug))})` : null;
        });
        const origins = Object.keys(p?.fromOrigins ?? {}).map((o) => {
          const oc = ORIGIN_CITIES.find((x) => x.slug === o);
          return oc ? `- [${d.name} tour packages from ${oc.name}](${u(fromToUrl(o, d.slug))})` : null;
        });
        return [...themes, ...origins].filter((x): x is string => Boolean(x));
      });
      return items.length ? ["## Package collections by theme and departure city", ...items, ""] : [];
    })(),
    "## Travel guides",
    // With the facts assistants are asked for most, from the guide itself.
    ...destinations.map((d) => {
      const c = readContent(d.content);
      const facts = [
        c.bestMonths && `best months ${c.bestMonths}`,
        c.idealDuration && `ideal trip ${c.idealDuration}`,
        c.gateway && `main gateway ${c.gateway}`,
      ].filter(Boolean);
      return `- [${d.name} tourism guide](${u(guideUrl(d.slug))})${facts.length ? `: ${facts.join("; ")}` : ""}`;
    }),
    ...cities.map((c) => `- [${c.name}, ${c.destination.name} travel guide](${u(guideUrl(c.destination.slug, c.slug))})`),
    "",
    ...(HUB_TOPICS.length
      ? [
          "## Kashmir travel FAQs",
          `- [Kashmir Travel FAQs](${u(HUB_PATH)}): short answers by topic, each linking to the full guide`,
          ...HUB_TOPICS.map((t) => `- [${t.title}](${u(topicUrl(t.slug))}): ${faqCount(t)} questions. ${t.description}`),
          "",
        ]
      : []),
    "## Kashmir hotels",
    `- [Kashmir hotels compared](${u(HOTELS_PATH)}): ${HOTELS.length} hotels by town, with area, rooms and who each suits. No room rates are published.`,
    ...HOTELS.map((h) => `- [${h.name}](${u(hotelUrl(h.slug))}): ${h.area}${h.rooms ? `; rooms: ${h.rooms}` : ""}; best for: ${h.bestFor.toLowerCase()}`),
    "",
    "## Travel blog",
    `- [Travel Blog](${u(BLOG_PATH)}): itineraries, honeymoon and family trip plans, best-time guides`,
    ...allPosts().map((p) => `- [${p.title}](${u(postUrl(p.slug))}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
