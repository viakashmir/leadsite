import { NextResponse } from "next/server";
import { getEnquiryOptions, toEnquiryOptions } from "@/lib/locations";

// Every destination and town for the quote form's lists. One file the browser
// fetches once and keeps, instead of a copy inside every page (24 KB each).
export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  return NextResponse.json(toEnquiryOptions(await getEnquiryOptions()), {
    headers: { "Cache-Control": "public, max-age=3600", "X-Robots-Tag": "noindex" },
  });
}
