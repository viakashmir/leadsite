import { permanentRedirect, redirect } from "next/navigation";
import type { Target } from "@/lib/locations";
import { guideUrl, tourPackagesUrl } from "@/lib/urls";

// Location URLs with nothing of their own to show used to answer 200 with a
// noindex tag. Google kept about 1,290 of them on file (Search Console,
// "Excluded by noindex", 2026-12-28) and visitors landed on a near-empty
// template. They now go straight to the closest page with real content, in one
// hop. Internal links and the sitemap already leave them out (lib/indexable.ts).
//
// The one exception is a DRAFT destination or circuit hub (/tour-packages/maldives):
// it stays up, noindex, because the header search opens it with the quote form
// set to that place. So a destination's packages page is always a safe target.

/** The closest packages page that is always live: the town's, else its state's or country's. */
export function livePackagesPath(t: Target): string {
  return tourPackagesUrl(t.type === "city" && t.city.contentStatus === "READY" ? t.city.slug : t.destination.slug);
}

/** The closest published guide page, else the destination's packages page. */
export function liveGuidePath(
  destination: { slug: string; contentStatus: string },
  city: { slug: string; contentStatus: string } | null,
): string {
  if (city?.contentStatus === "READY") return guideUrl(destination.slug, city.slug);
  return destination.contentStatus === "READY" ? guideUrl(destination.slug) : tourPackagesUrl(destination.slug);
}

/** Theme, departure-city or trip-length page without packages or copy: 308. */
export function redirectEmptySlice(t: Target): never {
  permanentRedirect(livePackagesPath(t));
}

/** Page whose copy is not published yet: 307, since it goes live once written. */
export function redirectDraft(path: string): never {
  redirect(path);
}
