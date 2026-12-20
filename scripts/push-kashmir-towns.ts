// Pushes the Kashmir small-town copy (src/data/content/kashmir-towns.ts) into
// the live database.
//
//   BACKUP_DIR=/abs/path npx tsx --env-file=<env> scripts/push-kashmir-towns.ts --dry-run
//
// Additive (src/lib/content-merge.ts). The town intro, the packages intro and
// each section intro are replaced only when the new text is longer. The live
// content is saved to BACKUP_DIR before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { KASHMIR_TOWNS_CITIES } from "../src/data/content/kashmir-towns";
import { additiveMerge } from "../src/lib/content-merge";
import type { GuideContent } from "../src/lib/locations";

const dryRun = process.argv.includes("--dry-run");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 2 }) });
const longer = (next?: string, cur?: string) => Boolean(next && next.length > (cur ?? "").length);

function build(live: GuideContent, add: GuideContent): GuideContent {
  const next = additiveMerge(live, add) as GuideContent;
  if (longer(add.intro, live.intro)) next.intro = add.intro;
  if (add.packages && longer(add.packages.intro, live.packages?.intro)) next.packages = { ...next.packages, intro: add.packages.intro };
  for (const [key, sec] of Object.entries(add.sections ?? {})) {
    const k = key as keyof NonNullable<GuideContent["sections"]>;
    const cur = next.sections?.[k];
    if (cur && longer(sec?.intro, live.sections?.[k]?.intro)) next.sections = { ...next.sections, [k]: { ...cur, intro: sec!.intro } };
  }
  return next;
}

const words = (c: GuideContent) => JSON.stringify(c).split(/\s+/).length;
const describe = (c: GuideContent) =>
  `intro ${c.intro?.length ?? 0}, blocks ${c.blocks?.length ?? 0}, faqs ${c.faqs?.length ?? 0}, facts ${c.facts?.length ?? 0}, ` +
  `pkg ${c.packages?.intro?.length ?? 0}/${c.packages?.faqs?.length ?? 0}, ` +
  ["places-to-visit", "how-to-reach"].map((k) => `${k} ${c.sections?.[k as "places-to-visit"]?.intro?.length ?? 0}`).join(", ") +
  `, ~${words(c)} words`;

async function main() {
  const backup: Record<string, unknown> = {};
  const jobs: (() => Promise<unknown>)[] = [];
  for (const [slug, add] of Object.entries(KASHMIR_TOWNS_CITIES)) {
    const c = await prisma.city.findUniqueOrThrow({ where: { slug } });
    const live = (c.content ?? {}) as GuideContent;
    const next = build(live, add);
    console.log(`${slug}:\n  ${describe(live)}\n  -> ${describe(next)}`);
    backup[`city:${slug}`] = live;
    jobs.push(() => prisma.city.update({ where: { id: c.id }, data: { content: next as Prisma.InputJsonValue } }));
  }
  if (dryRun) return console.log("Dry run: nothing written.");
  const dir = resolve(process.env.BACKUP_DIR ?? "../backups");
  mkdirSync(dir, { recursive: true });
  const file = `${dir}/kashmir-towns-before-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`Backup written: ${file}`);
  for (const j of jobs) await j();
  console.log(`Done: ${jobs.length} towns updated.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
