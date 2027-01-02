// Build step: adds the second pass of the Char Dham, Do Dham and Kedarnath
// package pages (YATRA_HUB_MORE in src/data/content/yatra.ts) to the database.
// It only adds blocks and FAQs, keeps everything already there, and does nothing
// once any of the new blocks is on the page. It never fails or hangs the build.
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { YATRA_HUB_MORE } from "../src/data/content/yatra";
import { additiveMerge } from "../src/lib/content-merge";
import type { GuideContent } from "../src/lib/locations";

const DEADLINE_MS = 60 * 1000;

function next(current: unknown, more: GuideContent): Prisma.InputJsonValue | null {
  const cur = (current ?? {}) as GuideContent;
  const have = new Set((cur.packages?.blocks ?? []).map((b) => b.heading));
  if (more.packages?.blocks?.some((b) => have.has(b.heading))) return null;
  return additiveMerge(cur, more) as Prisma.InputJsonValue;
}

async function main() {
  if (!process.env.DATABASE_URL) return console.log("[yatra-hubs] skipped (no DATABASE_URL)");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1, connectionTimeoutMillis: 20000, query_timeout: 30000 }) });
  try {
    for (const slug of ["char-dham", "do-dham"] as const) {
      const row = await prisma.destination.findUnique({ where: { slug } });
      const content = row && next(row.content, YATRA_HUB_MORE[slug]);
      if (row && content) await prisma.destination.update({ where: { id: row.id }, data: { content } });
      console.log(`[yatra-hubs] ${slug}: ${content ? "added" : "nothing to do"}`);
    }
    const row = await prisma.city.findUnique({ where: { slug: "kedarnath" } });
    const content = row && next(row.content, YATRA_HUB_MORE.kedarnath);
    if (row && content) await prisma.city.update({ where: { id: row.id }, data: { content } });
    console.log(`[yatra-hubs] kedarnath: ${content ? "added" : "nothing to do"}`);
  } catch (err) {
    console.warn(`[yatra-hubs] failed: ${err}`);
  } finally {
    await prisma.$disconnect();
  }
}

const deadline = setTimeout(() => {
  console.warn("[yatra-hubs] gave up waiting for the database");
  process.exit(0);
}, DEADLINE_MS);
main().finally(() => clearTimeout(deadline));
