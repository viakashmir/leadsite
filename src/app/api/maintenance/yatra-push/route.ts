// ONE-TIME maintenance endpoint (2027-01-01): publishes the Char Dham and Do
// Dham hubs and the Kedarnath and Badrinath guides (src/data/content/yatra.ts)
// to the live database. Remove after use.
//
// POST with header x-push-token (checked against a SHA-256 hash). ?dry=1
// returns the current rows as a backup without writing. It touches only these
// four rows, only while they are DRAFT, and keeps anything already written.
import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { additiveMerge } from "@/lib/content-merge";
import { CITY_CONTENT, DESTINATION_CONTENT } from "@/data/content";
import type { GuideContent } from "@/lib/locations";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TOKEN_SHA256 = "c996f5b92574fda2d38aae8c59769071325e5aa8ba040cc03aef017e7f85379d";

function authorised(token: string | null): boolean {
  if (!token) return false;
  const a = Buffer.from(createHash("sha256").update(token).digest("hex"));
  const b = Buffer.from(TOKEN_SHA256);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  if (!authorised(req.headers.get("x-push-token"))) return NextResponse.json({ error: "not found" }, { status: 404 });
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  const [hubs, cities] = await Promise.all([
    prisma.destination.findMany({ where: { slug: { in: ["char-dham", "do-dham"] }, contentStatus: "DRAFT" } }),
    prisma.city.findMany({ where: { slug: { in: ["kedarnath", "badrinath"] }, contentStatus: "DRAFT" } }),
  ]);
  if (hubs.length + cities.length === 0) return NextResponse.json({ error: "already published" }, { status: 409 });
  const fill = (row: { slug: string; content: unknown; summary: string }, source: GuideContent) => {
    const next = additiveMerge((row.content ?? {}) as GuideContent, source);
    return {
      content: next as Prisma.InputJsonValue,
      summary: row.summary || (next.intro?.split("\n\n")[0] ?? ""),
      contentStatus: "READY" as const,
    };
  };
  if (!dry) {
    await prisma.$transaction([
      ...hubs.map((r) => prisma.destination.update({ where: { id: r.id }, data: fill(r, DESTINATION_CONTENT[r.slug]) })),
      ...cities.map((r) => prisma.city.update({ where: { id: r.id }, data: fill(r, CITY_CONTENT[r.slug]) })),
    ]);
    revalidateTag("indexable-paths", { expire: 0 });
    revalidateTag("site-data", { expire: 0 });
    revalidatePath("/sitemap.xml");
    revalidatePath("/", "layout");
  }
  return NextResponse.json({ dry, before: { hubs, cities } });
}
