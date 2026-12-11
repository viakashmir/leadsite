// Pushes the Kashmir and Srinagar "places to visit" copy
// (src/data/content/kashmir-rank-places.ts) into the live database.
//
//   BACKUP_DIR=/abs/path npx tsx --env-file=<env> scripts/push-kashmir-places.ts --dry-run
//
// Additive (src/lib/content-merge.ts); a section intro is replaced only when
// the new one is longer. The live content is saved to BACKUP_DIR first.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { KASHMIR_RANK_PLACES_CITIES, KASHMIR_RANK_PLACES_DESTINATIONS } from "../src/data/content/kashmir-rank-places";
import { additiveMerge } from "../src/lib/content-merge";
import type { GuideContent } from "../src/lib/locations";

const dryRun = process.argv.includes("--dry-run");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 2 }) });

function build(live: GuideContent, add: GuideContent): GuideContent {
  const next = additiveMerge(live, add) as GuideContent;
  for (const [key, sec] of Object.entries(add.sections ?? {})) {
    const k = key as keyof NonNullable<GuideContent["sections"]>;
    const cur = next.sections?.[k];
    if (sec?.intro && cur && (live.sections?.[k]?.intro ?? "").length < sec.intro.length) next.sections = { ...next.sections, [k]: { ...cur, intro: sec.intro } };
  }
  return next;
}
const describe = (c: GuideContent) =>
  Object.entries(c.sections ?? {})
    .filter(([k]) => k === "places-to-visit")
    .map(([k, s]) => `${k}: intro ${s?.intro?.length ?? 0}, blocks ${s?.blocks?.length ?? 0}, faqs ${s?.faqs?.length ?? 0}`)
    .join("; ");

async function main() {
  const backup: Record<string, unknown> = {};
  const jobs: (() => Promise<unknown>)[] = [];
  for (const [slug, add] of Object.entries(KASHMIR_RANK_PLACES_DESTINATIONS)) {
    const d = await prisma.destination.findUniqueOrThrow({ where: { slug } });
    const live = (d.content ?? {}) as GuideContent;
    const next = build(live, add);
    console.log(`destination ${slug}: ${describe(live)}  ->  ${describe(next)}`);
    backup[`destination:${slug}`] = live;
    jobs.push(() => prisma.destination.update({ where: { id: d.id }, data: { content: next as Prisma.InputJsonValue } }));
  }
  for (const [slug, add] of Object.entries(KASHMIR_RANK_PLACES_CITIES)) {
    const c = await prisma.city.findUniqueOrThrow({ where: { slug } });
    const live = (c.content ?? {}) as GuideContent;
    const next = build(live, add);
    console.log(`city ${slug}: ${describe(live)}  ->  ${describe(next)}`);
    backup[`city:${slug}`] = live;
    jobs.push(() => prisma.city.update({ where: { id: c.id }, data: { content: next as Prisma.InputJsonValue } }));
  }
  if (dryRun) return console.log("Dry run: nothing written.");
  const dir = resolve(process.env.BACKUP_DIR ?? "../backups");
  mkdirSync(dir, { recursive: true });
  const file = `${dir}/kashmir-places-before-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`Backup written: ${file}`);
  for (const j of jobs) await j();
  console.log(`Done: ${jobs.length} records updated.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
