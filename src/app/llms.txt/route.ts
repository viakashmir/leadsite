import { prisma } from "@/lib/prisma";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { fromToUrl, guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";
import { ORIGIN_CITIES, THEMES } from "@/data/locations";
import { readContent } from "@/lib/locations";
import { BLOG_PATH, allPosts, postUrl } from "@/lib/blog";
import { HUB_PATH, HUB_TOPICS, faqCount, topicUrl } from "@/data/kashmir-faq";

// llms.txt (llmstxt.org): a plain-markdown map of the site for AI assistants.
// Lists only READY pages, the same set the sitemap exposes.
export const revalidate = 86400; // daily: each rebuild is a billed ISR write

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
      where: { published: true, price: { gt: 0 } },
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
    "## Tour packages",
    `- [All tour packages](${u("/tour-packages")})`,
    ...destinations.map((d) => `- [${d.name} tour packages](${u(tourPackagesUrl(d.slug))})`),
    "",
    ...(packages.length
      ? [
          "## Ready-made packages (starting price per person)",
          ...packages.map(
            (p) =>
              `- [${p.title}](${u(`/packages/${p.slug}`)}): ${p.destination.name}, ${p.durationNights} nights / ${p.durationDays} days, from ${inr(p.price)} per person`,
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
    ...destinations.map((d) => `- [${d.name} tourism guide](${u(guideUrl(d.slug))})`),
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
    "## Travel blog",
    `- [Travel Blog](${u(BLOG_PATH)}): itineraries, honeymoon and family trip plans, best-time guides`,
    ...allPosts().map((p) => `- [${p.title}](${u(postUrl(p.slug))}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
