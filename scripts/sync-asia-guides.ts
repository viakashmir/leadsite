// Build step: publishes the Vietnam, Sri Lanka, Malaysia, Azerbaijan and
// Cambodia guides (src/data/content/asia-guides-*.ts) to the database, and
// creates Cambodia. Once Cambodia exists it only fills fields that are blank.
// Text edited in the admin panel is kept; only the short starter copy and blank
// fields (the admin form saves empty sections) are replaced. Like
// sync-trip-plans.ts it never fails or hangs the build.
import { isDeepStrictEqual } from "node:util";
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { ASIA_GUIDES, asiaGuide } from "../src/data/content";
import { INTL_DESTINATIONS } from "../src/data/content/international";
import { DESTINATIONS, slugify } from "../src/data/locations";
import type { GuideContent } from "../src/lib/locations";

const DEADLINE_MS = 60 * 1000;

/** Nothing in it to show: null, "", [], {} or only such values. */
function blank(v: unknown): boolean {
  if (v === null || v === undefined || v === "") return true;
  return typeof v === "object" && Object.values(v).every(blank);
}

/** The guide with only its blank fields filled in, or null when none are. */
function filled(slug: string, current: GuideContent): { content: GuideContent; keys: string[] } | null {
  const cur = current as Record<string, unknown>;
  const keys = Object.entries(ASIA_GUIDES[slug]).filter(([k, v]) => !blank(v) && blank(cur[k])).map(([k]) => k);
  if (keys.length === 0) return null;
  const full = ASIA_GUIDES[slug] as Record<string, unknown>;
  return { content: { ...cur, ...Object.fromEntries(keys.map((k) => [k, full[k]])) } as GuideContent, keys };
}

/** The full guide, with any field that was edited since the starter copy left as it is. */
function merged(slug: string, current: GuideContent | null): GuideContent {
  const full = asiaGuide(slug, current) as Record<string, unknown>;
  const starter = ((INTL_DESTINATIONS as Record<string, GuideContent>)[slug] ?? {}) as Record<string, unknown>;
  for (const [key, value] of Object.entries(current ?? {})) {
    if (key === "faqs" || key === "packages" || blank(value) || isDeepStrictEqual(value, starter[key])) continue;
    console.log(`[asia-guides] kept edited ${slug}.${key}`);
    full[key] = value;
  }
  return full as GuideContent;
}

const row = (content: GuideContent) => ({
  content: content as Prisma.InputJsonValue,
  summary: (content.intro ?? "").split("\n\n")[0],
  contentStatus: "READY" as const,
});

async function main() {
  if (!process.env.DATABASE_URL) return console.log("[asia-guides] skipped (no DATABASE_URL)");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1, connectionTimeoutMillis: 20000, query_timeout: 30000 }) });
  try {
    const rows = await prisma.destination.findMany({ where: { slug: { in: Object.keys(ASIA_GUIDES) } } });
    if (rows.some((r) => r.slug === "cambodia")) {
      for (const r of rows) {
        const fix = filled(r.slug, (r.content ?? {}) as GuideContent);
        if (!fix) continue;
        await prisma.destination.update({ where: { id: r.id }, data: { content: fix.content as Prisma.InputJsonValue } });
        console.log(`[asia-guides] filled ${r.slug}: ${fix.keys.join(", ")}`);
      }
      return console.log("[asia-guides] already published");
    }
    const index = DESTINATIONS.findIndex((d) => d.slug === "cambodia");
    const def = DESTINATIONS[index];
    await prisma.$transaction(
      async (tx) => {
        for (const r of rows)
          await tx.destination.update({ where: { id: r.id }, data: row(merged(r.slug, r.content as GuideContent | null)) });
        const dest = await tx.destination.create({
          data: { slug: def.slug, name: def.name, kind: "COUNTRY", zone: def.zone, tier: def.tier, sortOrder: index, isInternational: true, country: def.name, ...row(asiaGuide("cambodia", null)) },
        });
        for (const [j, c] of def.cities.entries()) {
          const city = await tx.city.create({
            data: { slug: c.slug, name: c.name, kind: c.kind, tier: c.tier, sortOrder: j, destinationId: dest.id },
          });
          await tx.place.createMany({
            data: c.places.map((name, i) => ({
              path: `${c.slug}/places-to-visit/${slugify(name)}`,
              name,
              slug: slugify(name),
              sortOrder: i,
              destinationId: dest.id,
              cityId: city.id,
              kind: "PLACE" as const,
            })),
          });
        }
      },
      { timeout: 45_000, maxWait: 20_000 },
    );
    console.log(`[asia-guides] published ${rows.length} guides and created Cambodia`);
  } catch (err) {
    console.warn(`[asia-guides] failed, nothing changed: ${err}`);
  } finally {
    await prisma.$disconnect();
  }
}

const deadline = setTimeout(() => {
  console.warn("[asia-guides] gave up waiting for the database");
  process.exit(0);
}, DEADLINE_MS);
main().finally(() => clearTimeout(deadline));
