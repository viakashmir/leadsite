// Publishes the Maldives guide (src/data/content/maldives.ts) to the live
// database: fills the destination's content and marks it READY.
//
//   BACKUP_DIR=/abs/path npx tsx --env-file=<env> scripts/push-maldives.ts --dry-run
//   BACKUP_DIR=/abs/path npx tsx --env-file=<env> scripts/push-maldives.ts
//
// Additive (src/lib/content-merge.ts): anything already written in the admin
// is kept. The live row is saved to BACKUP_DIR first. Public pages only show
// the new copy after a deploy (revalidate = false).
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { DESTINATION_CONTENT } from "../src/data/content";
import { additiveMerge } from "../src/lib/content-merge";
import type { GuideContent } from "../src/lib/locations";

const dryRun = process.argv.includes("--dry-run");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1 }) });

async function main() {
  const dest = await prisma.destination.findUniqueOrThrow({ where: { slug: "maldives" } });
  const next = additiveMerge((dest.content ?? {}) as GuideContent, DESTINATION_CONTENT.maldives) as GuideContent;
  console.log(`maldives: ${dest.contentStatus}, live content ${JSON.stringify(dest.content ?? {}).length} chars -> READY, ${JSON.stringify(next).length} chars`);
  if (dryRun) return console.log("Dry run: nothing written.");
  const dir = resolve(process.env.BACKUP_DIR ?? "../backups");
  mkdirSync(dir, { recursive: true });
  const file = `${dir}/maldives-before-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(dest, null, 2));
  console.log(`Backup written: ${file}`);
  await prisma.destination.update({
    where: { id: dest.id },
    data: {
      content: next as Prisma.InputJsonValue,
      summary: dest.summary || next.intro?.split("\n\n")[0],
      contentStatus: "READY",
    },
  });
  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
