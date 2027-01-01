// What the agent tools do. Read-only, public data only.
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { allPosts, postUrl } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { guideMarkdown, packageMarkdown } from "@/lib/markdown-pages";
import type { AgentToolName } from "@/lib/agent-tool-defs";

const SLUG = z.string().trim().max(160).regex(/^[a-z0-9-]+$/, "Use the last part of the page link");
const text = (max: number) => z.string().trim().min(1).max(max);

const searchPackages = z.strictObject({
  destination: text(80).optional(),
  theme: text(40).optional(),
  max_price: z.number().positive().optional(),
  nights: z.number().int().min(1).max(30).optional(),
  limit: z.number().int().min(1).max(20).default(8),
});
const searchGuides = z.strictObject({ query: text(120).min(2), limit: z.number().int().min(1).max(20).default(6) });
const bySlug = z.strictObject({ slug: SLUG });

/** Something the calling agent can fix: a bad argument or an unknown slug. */
export class ToolInputError extends Error {}

function parse<T extends z.ZodType>(schema: T, args: unknown): z.infer<T> {
  const r = schema.safeParse(args ?? {});
  if (r.success) return r.data;
  throw new ToolInputError(r.error.issues.map((i) => `${i.path.join(".") || "input"}: ${i.message}`).join("; "));
}

const STOP = new Set(["a", "an", "and", "at", "for", "from", "how", "in", "is", "of", "on", "the", "to", "what", "when", "with"]);
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w));

const TOOLS: Record<AgentToolName, (args: unknown) => Promise<string>> = {
  async search_packages(args) {
    const a = parse(searchPackages, args);
    const like = (v: string) => ({ contains: v, mode: "insensitive" as const });
    const rows = await prisma.package.findMany({
      where: {
        published: true,
        // A price limit leaves out trips that are priced on request.
        ...(a.max_price && { price: { gt: 0, lte: Math.floor(a.max_price) } }),
        ...(a.nights && { durationNights: a.nights }),
        ...(a.theme && { theme: like(a.theme) }),
        ...(a.destination && {
          OR: [{ destination: { name: like(a.destination) } }, { city: { name: like(a.destination) } }, { title: like(a.destination) }, { summary: like(a.destination) }],
        }),
      },
      select: { slug: true, title: true, price: true, durationNights: true, durationDays: true, theme: true, destination: { select: { name: true } } },
    });
    // Cheapest first, then the trips priced on request.
    rows.sort((x, y) => (x.price || Infinity) - (y.price || Infinity) || 0);
    rows.length = Math.min(rows.length, a.limit ?? rows.length);
    return JSON.stringify({
      count: rows.length,
      currency: "INR",
      price_basis: "per person, starting price; null means price on request",
      packages: rows.map((p) => ({
        slug: p.slug,
        title: p.title,
        destination: p.destination.name,
        nights: p.durationNights,
        days: p.durationDays,
        from_price: p.price > 0 ? p.price : null,
        themes: p.theme.split(",").map((t) => t.trim()).filter(Boolean),
        url: `${SITE_URL}/packages/${p.slug}`,
      })),
      quote_form: `${SITE_URL}/plan-my-trip`,
    });
  },

  async get_package(args) {
    const md = await packageMarkdown(parse(bySlug, args).slug);
    if (!md) throw new ToolInputError("No package has that slug. Use search_packages to find one.");
    return md;
  },

  async search_guides(args) {
    const a = parse(searchGuides, args);
    const want = words(a.query);
    const found = allPosts()
      .map((p) => {
        const title = new Set(words(p.title));
        const rest = new Set(words(`${p.slug} ${p.description} ${p.destination} ${p.category}`));
        return { p, score: want.reduce((n, w) => n + (title.has(w) ? 3 : rest.has(w) ? 1 : 0), 0) };
      })
      .filter((x) => x.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, a.limit);
    return JSON.stringify({
      count: found.length,
      guides: found.map(({ p }) => ({ slug: p.slug, title: p.title, description: p.description, updated: p.updated ?? p.date, url: `${SITE_URL}${postUrl(p.slug)}` })),
    });
  },

  async get_guide(args) {
    const md = guideMarkdown(parse(bySlug, args).slug);
    if (!md) throw new ToolInputError("No guide has that slug. Use search_guides to find one.");
    return md;
  },
};

export const isAgentTool = (name: unknown): name is AgentToolName => typeof name === "string" && Object.hasOwn(TOOLS, name);
export const runAgentTool = (name: AgentToolName, args: unknown) => TOOLS[name](args);
