// Build step: adds the written trip plans (src/data/packages/trip-plans.ts) to
// the database the first time a deploy carries them, and a starting price to
// plans that have none. It never changes anything else, so prices, photos and
// text edited in the admin panel (or a plan deleted there) are never touched.
// Like export-media.ts it never fails or hangs the build.
//
//   npx tsx scripts/sync-trip-plans.ts          (runs inside `npm run build`)
//   npx tsx scripts/sync-trip-plans.ts --add    also adds plans written later
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { planRow, TRIP_PLANS } from "../src/data/packages/trip-plans";

const DEADLINE_MS = 60 * 1000;

async function main() {
  if (!process.env.DATABASE_URL) return console.log("[trip-plans] skipped (no DATABASE_URL)");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1, connectionTimeoutMillis: 20000, query_timeout: 30000 }) });
  let priced = 0;
  try {
    const have = new Set((await prisma.package.findMany({ where: { slug: { in: TRIP_PLANS.map((p) => p.slug) } }, select: { slug: true } })).map((p) => p.slug));
    // Give a price to plans still on request; any other price is left alone.
    for (const p of TRIP_PLANS) {
      const { price } = planRow(p);
      if (have.has(p.slug) && price > 0) priced += (await prisma.package.updateMany({ where: { slug: p.slug, price: 0 }, data: { price } })).count;
    }
    if (priced) console.log(`[trip-plans] priced ${priced} packages`);
    if (have.size > 0 && !process.argv.includes("--add")) return console.log(`[trip-plans] already loaded (${have.size})`);
    const [dests, cities] = await Promise.all([
      prisma.destination.findMany({ select: { id: true, slug: true } }),
      prisma.city.findMany({ select: { id: true, slug: true, destinationId: true } }),
    ]);
    const destId = new Map(dests.map((d) => [d.slug, d.id]));
    const data = TRIP_PLANS.filter((p) => !have.has(p.slug)).flatMap((p) => {
      const destinationId = destId.get(p.dest);
      if (!destinationId) {
        console.warn(`[trip-plans] no destination "${p.dest}", skipped ${p.slug}`);
        return [];
      }
      const city = p.city ? cities.find((c) => c.slug === p.city && c.destinationId === destinationId) : undefined;
      if (p.city && !city) console.warn(`[trip-plans] no city "${p.city}" in ${p.dest} for ${p.slug}`);
      return [{ ...planRow(p), destinationId, cityId: city?.id ?? null, published: true }];
    });
    const { count } = await prisma.package.createMany({ data, skipDuplicates: true });
    console.log(`[trip-plans] added ${count} packages`);
  } catch (err) {
    console.warn(`[trip-plans] failed, no packages added: ${err}`);
  } finally {
    await prisma.$disconnect();
  }
}

const deadline = setTimeout(() => {
  console.warn("[trip-plans] gave up waiting for the database");
  process.exit(0);
}, DEADLINE_MS);
main().finally(() => clearTimeout(deadline));
