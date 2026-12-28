// ONE-TIME maintenance endpoint (2026-12-28): publishes the Maldives guide
// (src/data/content/maldives.ts) to the live database. Remove after use.
//
// POST with header x-push-token (checked against a SHA-256 hash). ?dry=1
// reports, and returns the current row as a backup, without writing. It only
// touches the "maldives" destination and refuses to run once that is READY.
import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { additiveMerge } from "@/lib/content-merge";
import { DESTINATION_CONTENT } from "@/data/content";
import type { GuideContent } from "@/lib/locations";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TOKEN_SHA256 = "d7c0a26dc85b0778f8682ec9e0b985e459f6833725ee5e192c0ad319d52dbd8b";

function authorised(token: string | null): boolean {
  if (!token) return false;
  const a = Buffer.from(createHash("sha256").update(token).digest("hex"));
  const b = Buffer.from(TOKEN_SHA256);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  if (!authorised(req.headers.get("x-push-token"))) return NextResponse.json({ error: "not found" }, { status: 404 });
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  const row = await prisma.destination.findUnique({ where: { slug: "maldives" } });
  if (!row) return NextResponse.json({ error: "maldives not found" }, { status: 404 });
  if (row.contentStatus === "READY") return NextResponse.json({ error: "already published" }, { status: 409 });
  const next = additiveMerge((row.content ?? {}) as GuideContent, DESTINATION_CONTENT.maldives);
  const summary = row.summary || (next.intro?.split("\n\n")[0] ?? "");
  if (!dry) {
    await prisma.destination.update({
      where: { id: row.id },
      data: { content: next as Prisma.InputJsonValue, summary, contentStatus: "READY" },
    });
    revalidateTag("indexable-paths", { expire: 0 });
    revalidatePath("/sitemap.xml");
    revalidatePath("/", "layout");
  }
  return NextResponse.json({ dry, before: row, chars: JSON.stringify(next).length, summary });
}
