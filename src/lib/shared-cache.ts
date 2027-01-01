import { cache } from "react";
import { unstable_cache } from "next/cache";

// Data that many pages read but that rarely changes (menus, the quote form's
// places, a destination with its towns), kept in the server's shared cache.
//
// Why: the database is about 200 ms away from the server, and every public
// page rendered after a deploy used to read all of this again, one round trip
// after another: 3 to 8 seconds for the first visitor (measured 2026-12-28).
//
// It never goes stale: admin edits call revalidatePath("/", "layout"), which
// also expires entries read under any page, and SITE_BUILD_ID (next.config.ts)
// starts a new set on each deploy, so copy written straight to the database
// still appears with the next deploy, as before. Hosts keep .next/cache between
// builds, which is why the build id has to be part of the key.
const DATE_KEY = /^(createdAt|updatedAt)$/;
const revive = (key: string, value: unknown) =>
  DATE_KEY.test(key) && typeof value === "string" ? new Date(value) : value;

/** Arguments must be strings: they are part of the cache key. */
export function sharedQuery<A extends string[], T>(name: string, query: (...args: A) => Promise<T>): (...args: A) => Promise<T> {
  // Stored as text so dates come back as dates.
  const stored = unstable_cache(async (...args: A) => JSON.stringify((await query(...args)) ?? null), [name, process.env.SITE_BUILD_ID ?? "dev"], {
    revalidate: false,
    tags: ["site-data"],
  });
  // cache(): one parse per page render, and one object shared by all callers.
  return cache(async (...args: A) => {
    // Scripts and tests run outside a Next.js request, where there is no cache.
    if (!process.env.NEXT_RUNTIME) return query(...args);
    return JSON.parse(await stored(...args), revive) as T;
  });
}
