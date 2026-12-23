// Written depth for single pages that compete head to head with
// tdiholidayventures.com package pages (scoreboard 2026-11-15): duration
// pages, place package hubs and the honeymoon index. Keyed by page path.
// Code, not database copy, so it ships with a deploy and needs no DB push.
// Rules: facts a traveller can check, no typed fares or prices, no em dashes.

import type { BlogSection } from "@/data/blog/types";
import { KASHMIR_PAGE_DEPTH } from "./kashmir";
import { LADAKH_PAGE_DEPTH } from "./ladakh";
import { HUB_PAGE_DEPTH } from "./hubs";
import { KASHMIR_PAGE_DEPTH_2 } from "./kashmir-2";
import { LADAKH_PAGE_DEPTH_2 } from "./ladakh-2";
import { HUB_PAGE_DEPTH_2 } from "./hubs-2";
import { LAYER_3 } from "./layer-3";
import { LAYER_4 } from "./layer-4";
import { LAYER_5, LAYER_6 } from "./layer-5";
import { KASHMIR_GUIDES_DEPTH } from "./kashmir-guides";
import { KASHMIR_GUIDES_DEPTH_2 } from "./kashmir-guides-2";
import { KASHMIR_GUIDES_DEPTH_3 } from "./kashmir-guides-3";
import { FAQ_TOPUPS } from "./faq-topups";
import { LAYER_7 } from "./layer-7";
import { CITY_FAQS_1 } from "./city-faqs-1";

export type Faq = { q: string; a: string };
export type PageDepthEntry = { sections: BlogSection[]; faqs: Faq[] };

// Later layers add sections and FAQs to the same path (headings and
// questions already present are skipped).
const LAYERS: Record<string, PageDepthEntry>[] = [
  KASHMIR_PAGE_DEPTH,
  LADAKH_PAGE_DEPTH,
  HUB_PAGE_DEPTH,
  KASHMIR_PAGE_DEPTH_2,
  LADAKH_PAGE_DEPTH_2,
  HUB_PAGE_DEPTH_2,
  LAYER_3,
  LAYER_4,
  LAYER_5,
  LAYER_6,
  KASHMIR_GUIDES_DEPTH,
  KASHMIR_GUIDES_DEPTH_2,
  KASHMIR_GUIDES_DEPTH_3,
  FAQ_TOPUPS,
  CITY_FAQS_1,
  LAYER_7,
];
const ALL: Record<string, PageDepthEntry> = {};
for (const layer of LAYERS) {
  for (const [path, e] of Object.entries(layer)) {
    const cur = ALL[path];
    if (!cur) {
      ALL[path] = { sections: [...e.sections], faqs: [...e.faqs] };
      continue;
    }
    const heads = new Set(cur.sections.map((x) => x.h.toLowerCase()));
    const qs = new Set(cur.faqs.map((x) => x.q.toLowerCase()));
    cur.sections.push(...e.sections.filter((x) => !heads.has(x.h.toLowerCase())));
    cur.faqs.push(...e.faqs.filter((x) => !qs.has(x.q.toLowerCase())));
  }
}

export function pageDepth(path: string): PageDepthEntry | undefined {
  return ALL[path];
}

// The page's own FAQs first, then the written ones it does not already ask.
export function withDepthFaqs(path: string, faqs: Faq[] | undefined): Faq[] {
  const seen = new Set<string>();
  // Also drops a question the page's own list asks twice (city pages did).
  return [...(faqs ?? []), ...(ALL[path]?.faqs ?? [])].filter((f) => {
    const k = f.q.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// When a layer went live, for the sitemap: these edits ship in code, so the
// page's database updatedAt does not move. Add each new layer here.
const LAYER_DATES: [Record<string, PageDepthEntry>, string][] = [
  [KASHMIR_GUIDES_DEPTH, "2026-11-25"],
  [KASHMIR_GUIDES_DEPTH_2, "2026-11-25"],
  [KASHMIR_GUIDES_DEPTH_3, "2026-11-25"],
  [FAQ_TOPUPS, "2026-12-21"],
  [CITY_FAQS_1, "2026-12-23"],
  [LAYER_7, "2026-12-23"],
];
const UPDATED: Record<string, string> = {};
for (const [layer, day] of LAYER_DATES)
  for (const path of Object.keys(layer)) if (!UPDATED[path] || UPDATED[path] < day) UPDATED[path] = day;

export function pageDepthUpdated(path: string): Date | undefined {
  return UPDATED[path] ? new Date(`${UPDATED[path]}T00:00:00+05:30`) : undefined;
}

export const PAGE_DEPTH_PATHS = Object.keys(ALL);
