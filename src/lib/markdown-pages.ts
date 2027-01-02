// Markdown versions of public pages, for agents that ask for text/markdown.
// Built from the same data as the HTML pages, never from a second copy.
import { publicDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { allPosts, getPost, postUrl, BLOG_PATH } from "@/lib/blog";
import { formatINR } from "@/lib/format";
import { buildPackageDepth, packageLabel } from "@/lib/package-depth";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";
import { guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";
import { THEMES } from "@/data/locations";
import { PLACE_STATUS, STATUS_CHECKED_LABEL, STATUS_PAGE, closedMentions, statusFor } from "@/data/place-status";

const u = (path: string) => `${SITE_URL}${path}`;
// The same closure warning the HTML page shows, for Kashmir places visitors
// are turned away from.
const closedLines = (path: string, text: string) => {
  const names = new Set(closedMentions(path, text));
  const own = statusFor(path);
  if (own) names.add(own.name);
  const closed = PLACE_STATUS.filter((s) => names.has(s.name));
  if (!closed.length) return [];
  return [`## Closed places (checked ${STATUS_CHECKED_LABEL})`, "", ...closed.map((s) => `- ${s.name}: ${s.text} ${s.instead}`), `- Updates: ${u(STATUS_PAGE)}`, ""];
};
const faqLines = (faqs: { q: string; a: string }[]) =>
  faqs.length ? ["## Questions and answers", "", ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""])] : [];

export async function homeMarkdown(): Promise<string> {
  const [destinations, packages] = await Promise.all([
    prisma.destination.findMany({
      where: { contentStatus: "READY", kind: { not: "CIRCUIT" } },
      orderBy: [{ tier: "asc" }, { name: "asc" }],
      select: { slug: true, name: true },
    }),
    prisma.package.findMany({
      where: { published: true, price: { gt: 0 } },
      orderBy: { price: "asc" },
      select: { slug: true, title: true, price: true, durationNights: true, durationDays: true, destinationId: true },
      take: 400,
    }),
  ]);
  // Cheapest first, at most eight from one destination.
  const perPlace = new Map<string, number>();
  const shown = packages
    .filter((p) => {
      const n = (perPlace.get(p.destinationId) ?? 0) + 1;
      perPlace.set(p.destinationId, n);
      return n <= 8;
    })
    .slice(0, 24);
  return [
    `# ${SITE_NAME}: Holiday Packages for India and Abroad`,
    "",
    SITE_DESCRIPTION,
    "",
    `- [Ask for quotes](${u("/plan-my-trip")})`,
    `- [All tour packages](${u(tourPackagesUrl())})`,
    `- [Travel guides](${u(BLOG_PATH)})`,
    `- [About](${u("/about-us")}) and [contact](${u("/contact-us")}); WhatsApp ${WHATSAPP_NUMBER}`,
    `- [Full site map for AI assistants](${u("/llms.txt")})`,
    "",
    "## Packages by starting price",
    "",
    "Per person. The final price depends on dates, hotel category and group size.",
    "",
    ...shown.map((p) => `- [${p.title}](${u(`/packages/${p.slug}`)}): ${p.durationNights} nights, ${p.durationDays} days, from ${formatINR(p.price)}`),
    "",
    "## Holiday types",
    "",
    ...THEMES.map((t) => `- [${t.name} packages](${u(themeUrl(t.prefix))})`),
    "",
    "## Destinations",
    "",
    ...destinations.map((d) => `- ${d.name}: [packages](${u(tourPackagesUrl(d.slug))}), [guide](${u(guideUrl(d.slug))})`),
    "",
    "## Latest travel guides",
    "",
    ...allPosts().slice(0, 12).map((p) => `- [${p.title}](${u(postUrl(p.slug))})`),
    "",
  ].join("\n");
}

export function guideMarkdown(slug: string): string | null {
  const post = getPost(slug);
  if (!post) return null;
  return [
    `# ${post.title}`,
    "",
    post.intro,
    "",
    `Source: ${u(postUrl(post.slug))}`,
    `Updated ${publicDate(post.updated ?? post.date)}${post.checked ? `. Facts checked ${publicDate(post.checked)}` : ""}.`,
    "",
    ...(post.destination === "kashmir" ? closedLines(postUrl(post.slug), JSON.stringify([post.intro, post.sections, post.faqs])) : []),
    ...(post.keyFacts?.length ? ["## Key facts", "", ...post.keyFacts.map((f) => `- ${f.label}: ${f.value}`), ""] : []),
    ...post.sections.flatMap((s) => [
      `## ${s.h}`,
      "",
      ...(s.p ?? []).flatMap((p) => [p, ""]),
      ...(s.list?.length ? [...s.list.map((l) => `- ${l}`), ""] : []),
      ...(s.days?.length ? [...s.days.map((d, i) => `${i + 1}. ${d}`), ""] : []),
    ]),
    ...faqLines(post.faqs),
    ...(post.sources?.length ? ["## Sources", "", ...post.sources.map((s) => `- [${s.label}](${s.url})`), ""] : []),
  ].join("\n");
}

export async function packageMarkdown(slug: string): Promise<string | null> {
  const pkg = await prisma.package.findFirst({
    where: { slug, published: true },
    include: { destination: { omit: { content: true } }, city: { select: { name: true } } },
  });
  if (!pkg) return null;
  const siblings =
    pkg.destination.slug === "kashmir"
      ? await prisma.package.findMany({
          where: { published: true, destination: { slug: "kashmir" } },
          select: { slug: true, title: true, durationNights: true, durationDays: true },
        })
      : [];
  const depth = buildPackageDepth(pkg, packageLabel(pkg, siblings));
  return [
    `# ${pkg.title}`,
    "",
    pkg.summary,
    "",
    `- Destination: ${pkg.destination.name}`,
    `- Length: ${pkg.durationNights} nights, ${pkg.durationDays} days`,
    ...(pkg.price > 0 ? [`- Starting price: ${formatINR(pkg.price)} per person; the final price depends on dates, hotels and group size`] : []),
    `- Page: ${u(`/packages/${pkg.slug}`)}`,
    `- Ask for quotes: ${u(`/packages/${pkg.slug}#get-quotes`)}`,
    "",
    ...(pkg.destination.slug === "kashmir" ? closedLines(`/packages/${pkg.slug}`, `${pkg.title} ${pkg.summary} ${pkg.itinerary}`) : []),
    "## Day-by-day plan",
    "",
    ...pkg.itinerary.split("\n").filter(Boolean).map((l) => `- ${l.trim()}`),
    "",
    ...(depth?.sections ?? []).flatMap((s) => [
      `## ${s.h}`,
      "",
      ...(s.p ?? []).flatMap((p) => [p, ""]),
      ...(s.list?.length ? [...s.list.map((l) => `- ${l}`), ""] : []),
    ]),
    ...faqLines(depth?.faqs ?? []),
  ].join("\n");
}
