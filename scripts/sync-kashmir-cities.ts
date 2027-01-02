// Build step: adds the third set of "Kashmir from {city}" pages
// (src/data/content/kashmir-origins-more.ts) to the Kashmir row. It only adds
// cities that are not there yet, so text edited in the admin panel is kept, and
// it does nothing once all are present. It never fails or hangs the build.
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { KASHMIR_MORE_ORIGINS } from "../src/data/content/kashmir-origins-more";
import type { GuideContent } from "../src/lib/locations";

const DEADLINE_MS = 60 * 1000;

async function main() {
  if (!process.env.DATABASE_URL) return console.log("[kashmir-cities] skipped (no DATABASE_URL)");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1, connectionTimeoutMillis: 20000, query_timeout: 30000 }) });
  try {
    const row = await prisma.destination.findUnique({ where: { slug: "kashmir" } });
    if (!row) return console.log("[kashmir-cities] no Kashmir row");
    const content = (row.content ?? {}) as GuideContent;
    const have = content.packages?.fromOrigins ?? {};
    const missing = Object.entries(KASHMIR_MORE_ORIGINS).filter(([slug]) => !have[slug]);
    if (missing.length === 0) return console.log("[kashmir-cities] nothing to do");
    const next = { ...content, packages: { ...content.packages, fromOrigins: { ...have, ...Object.fromEntries(missing) } } };
    // Only if nobody saved the row since it was read.
    const { count } = await prisma.destination.updateMany({
      where: { id: row.id, updatedAt: row.updatedAt },
      data: { content: next as Prisma.InputJsonValue },
    });
    console.log(`[kashmir-cities] ${count ? `added ${missing.length} cities` : "row changed meanwhile, left for the next build"}`);
  } catch (err) {
    console.warn(`[kashmir-cities] failed, nothing changed: ${err}`);
  } finally {
    await prisma.$disconnect();
  }
}

const deadline = setTimeout(() => {
  console.warn("[kashmir-cities] gave up waiting for the database");
  process.exit(0);
}, DEADLINE_MS);
main().finally(() => clearTimeout(deadline));
