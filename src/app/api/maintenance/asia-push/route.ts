// ONE-TIME maintenance endpoint (2027-01-01): publishes the Vietnam, Sri Lanka,
// Malaysia, Azerbaijan and Cambodia guides (src/data/content/asia-guides-*.ts)
// to the live database and creates Cambodia. Remove after use.
//
// POST with header x-push-token (checked against a SHA-256 hash). ?dry=1
// returns the current rows as a backup without writing. Runs once: it stops
// when Cambodia exists. FAQs and package copy already on a page are kept.
import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { ASIA_GUIDES, asiaGuide } from "@/data/content";
import { DESTINATIONS, slugify } from "@/data/locations";
import type { GuideContent } from "@/lib/locations";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TOKEN_SHA256 = "2e57f2be2feb3094f83b3f044b30574ba378a00f7b34180ec97052ef8714e98b";

function authorised(token: string | null): boolean {
  if (!token) return false;
  const a = Buffer.from(createHash("sha256").update(token).digest("hex"));
  const b = Buffer.from(TOKEN_SHA256);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  if (!authorised(req.headers.get("x-push-token"))) return NextResponse.json({ error: "not found" }, { status: 404 });
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  const rows = await prisma.destination.findMany({ where: { slug: { in: Object.keys(ASIA_GUIDES) } } });
  if (rows.some((r) => r.slug === "cambodia")) return NextResponse.json({ error: "already published" }, { status: 409 });
  if (rows.length !== 4) return NextResponse.json({ error: "unexpected rows", found: rows.map((r) => r.slug) }, { status: 500 });

  const data = (slug: string, current: GuideContent | null) => {
    const content = asiaGuide(slug, current);
    return {
      content: content as Prisma.InputJsonValue,
      summary: (content.intro ?? "").split("\n\n")[0],
      contentStatus: "READY" as const,
    };
  };
  if (!dry) {
    const index = DESTINATIONS.findIndex((d) => d.slug === "cambodia");
    const def = DESTINATIONS[index];
    await prisma.$transaction(
      async (tx) => {
        for (const r of rows)
          await tx.destination.update({ where: { id: r.id }, data: data(r.slug, r.content as GuideContent | null) });
        const dest = await tx.destination.create({
          data: {
            slug: def.slug,
            name: def.name,
            kind: "COUNTRY",
            zone: def.zone,
            tier: def.tier,
            sortOrder: index,
            isInternational: true,
            country: def.name,
            ...data("cambodia", null),
          },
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
      { timeout: 30_000 },
    );
    revalidateTag("indexable-paths", { expire: 0 });
    revalidateTag("site-data", { expire: 0 });
    revalidatePath("/sitemap.xml");
    revalidatePath("/", "layout");
  }
  return NextResponse.json({ dry, before: rows });
}
