// Build step: corrects where Welcomhotel Pine N Peak stands in the live Kashmir
// and Pahalgam guide copy. It is on a plateau above the town, not on the
// riverside. Replaces two exact phrases and nothing else, so text edited in the
// admin panel is kept, and does nothing once they are gone. It never fails or
// hangs the build.
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const DEADLINE_MS = 60 * 1000;
const PHRASES: [string, string][] = [
  ["an upscale riverside hotel in Pahalgam such as Welcomhotel Pine N Peak", "an upscale hotel in Pahalgam such as Welcomhotel Pine N Peak"],
  ["upscale riverside properties such as Welcomhotel Pine N Peak", "upscale hotels such as Welcomhotel Pine N Peak"],
];

function corrected(content: unknown): Prisma.InputJsonValue | null {
  const before = JSON.stringify(content ?? {});
  const after = PHRASES.reduce((s, [from, to]) => s.replaceAll(from, to), before);
  return after === before ? null : JSON.parse(after);
}
const report = (slug: string, found: boolean, count: number) =>
  console.log(`[pine-n-peak] ${slug}: ${!found ? "nothing to do" : count ? "corrected" : "row changed meanwhile, left for the next build"}`);

async function main() {
  if (!process.env.DATABASE_URL) return console.log("[pine-n-peak] skipped (no DATABASE_URL)");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1, connectionTimeoutMillis: 20000, query_timeout: 30000 }) });
  try {
    // Each row is saved only if nobody saved it since it was read.
    const d = await prisma.destination.findUnique({ where: { slug: "kashmir" } });
    const dc = d && corrected(d.content);
    report("kashmir", Boolean(dc), d && dc ? (await prisma.destination.updateMany({ where: { id: d.id, updatedAt: d.updatedAt }, data: { content: dc } })).count : 0);
    const c = await prisma.city.findUnique({ where: { slug: "pahalgam" } });
    const cc = c && corrected(c.content);
    report("pahalgam", Boolean(cc), c && cc ? (await prisma.city.updateMany({ where: { id: c.id, updatedAt: c.updatedAt }, data: { content: cc } })).count : 0);
  } catch (err) {
    console.warn(`[pine-n-peak] failed: ${err}`);
  } finally {
    await prisma.$disconnect();
  }
}

const deadline = setTimeout(() => {
  console.warn("[pine-n-peak] gave up waiting for the database");
  process.exit(0);
}, DEADLINE_MS);
main().finally(() => clearTimeout(deadline));
