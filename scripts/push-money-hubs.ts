// Pushes the money-hub package copy (src/data/content/money-hubs-*.ts) into
// the live database.
//
//   BACKUP_DIR=/abs/path npx tsx --env-file=<env> scripts/push-money-hubs.ts --dry-run
//   BACKUP_DIR=/abs/path npx tsx --env-file=<env> scripts/push-money-hubs.ts
//
// Additive (src/lib/content-merge.ts): blocks, itineraries and FAQs are added
// when their heading, title or question is new; themes, origins and admin
// edits are kept. The one replacement: packages.intro, when the new intro is
// longer than the live one. The live content is saved to BACKUP_DIR first.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { MONEY_HUBS } from "../src/data/content";
import { additiveMerge } from "../src/lib/content-merge";
import type { GuideContent } from "../src/lib/locations";

const dryRun = process.argv.includes("--dry-run");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 2 }) });

async function main() {
  const backup: Record<string, unknown> = {};
  const writes: { id: string; slug: string; next: GuideContent }[] = [];
  for (const [slug, hub] of Object.entries(MONEY_HUBS)) {
    const dest = await prisma.destination.findUnique({ where: { slug } });
    if (!dest) {
      console.log(`  ! no destination "${slug}", skipped`);
      continue;
    }
    const live = (dest.content ?? {}) as GuideContent;
    const next = additiveMerge(live, hub) as GuideContent;
    const intro = hub.packages?.intro;
    if (intro && next.packages && (live.packages?.intro ?? "").length < intro.length) next.packages = { ...next.packages, intro };
    const n = (c?: GuideContent) => `intro ${c?.packages?.intro?.length ?? 0}, blocks ${c?.packages?.blocks?.length ?? 0}, itineraries ${c?.packages?.itineraries?.length ?? 0}, faqs ${c?.packages?.faqs?.length ?? 0}`;
    console.log(`${slug} (${dest.contentStatus}): ${n(live)}  ->  ${n(next)}; themes kept ${Object.keys(next.packages?.themes ?? {}).length}, origins kept ${Object.keys(next.packages?.fromOrigins ?? {}).length}`);
    backup[slug] = live;
    writes.push({ id: dest.id, slug, next });
  }
  if (dryRun) {
    console.log("Dry run: nothing written.");
    return;
  }
  const dir = resolve(process.env.BACKUP_DIR ?? "../backups");
  mkdirSync(dir, { recursive: true });
  const file = `${dir}/money-hubs-before-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`Backup written: ${file}`);
  for (const w of writes) await prisma.destination.update({ where: { id: w.id }, data: { content: w.next as Prisma.InputJsonValue } });
  console.log(`Done: ${writes.length} destinations updated.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
