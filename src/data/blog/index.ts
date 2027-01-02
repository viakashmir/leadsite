import { questionHeading } from "@/lib/questionHeadings";
import type { BlogPost } from "./types";
import { KASHMIR_CORE } from "./kashmir-core";
import { KASHMIR_GUIDES } from "./kashmir-guides";
import { KASHMIR_LADAKH } from "./kashmir-ladakh";
import { HIMACHAL_UTTARAKHAND } from "./himachal-uttarakhand";
import { RAJASTHAN_NORTH } from "./rajasthan-north";
import { GOA_WEST_CENTRAL } from "./goa-west-central";
import { GOA_DEEP, GOA_UPGRADES } from "./goa-deep";
import { UTTARAKHAND_DEEP, UTTARAKHAND_UPGRADES } from "./uttarakhand-deep";
import { UTTARAKHAND_DEEP_2 } from "./uttarakhand-deep-2";
import { YATRA_2027 } from "./yatra-2027";
import { KASHMIR_CAB_ROUTES } from "./kashmir-cab-routes";
import { KASHMIR_SIGHTS_1 } from "./kashmir-sights-1";
import { KASHMIR_RATE_ADDITIONS, KASHMIR_SIGHTS_2 } from "./kashmir-sights-2";
import { KASHMIR_TRIP_TYPES } from "./kashmir-trip-types";
import { withCabFares } from "@/data/kashmir-cab-fares";
import { YATRA_QUESTIONS_1 } from "./yatra-questions-1";
import { YATRA_QUESTIONS_2 } from "./yatra-questions-2";
import { KASHMIR_GAPS_2027_1 } from "./kashmir-gaps-2027-1";
import { KASHMIR_GAPS_2027_2 } from "./kashmir-gaps-2027-2";
import { KERALA_DEEP, KERALA_UPGRADES } from "./kerala-deep";
import { KERALA_DEEP_2 } from "./kerala-deep-2";
import { RAJASTHAN_DEEP, RAJASTHAN_UPGRADES } from "./rajasthan-deep";
import { RAJASTHAN_DEEP_2 } from "./rajasthan-deep-2";
import { SOUTH_WEST_GUIDES } from "./south-west-guides";
import { SIKKIM_DEEP, SIKKIM_UPGRADES } from "./sikkim-deep";
import { SIKKIM_DEEP_2 } from "./sikkim-deep-2";
import { ANDAMAN_DEEP, ANDAMAN_UPGRADES } from "./andaman-deep";
import { ANDAMAN_DEEP_2 } from "./andaman-deep-2";
import { THAILAND_DEEP, THAILAND_UPGRADES } from "./thailand-deep";
import { THAILAND_DEEP_2 } from "./thailand-deep-2";
import { SOUTH_INDIA } from "./south-india";
import { EAST_ISLANDS } from "./east-islands";
import { INTERNATIONAL_ASIA } from "./international-asia";
import { INTERNATIONAL_WORLD } from "./international-world";
import { WORLD_AND_ROUNDUPS } from "./world-and-roundups";
import { PLANNING_GUIDES } from "./planning-guides";
import { HIMACHAL_DEEP } from "./himachal-deep";
import { KASHMIR_UPGRADES } from "./kashmir-deep";
import { KASHMIR_UPGRADES_2 } from "./kashmir-deep-2";
import { KASHMIR_UPGRADES_3 } from "./kashmir-deep-3";
import { KASHMIR_UPGRADES_4 } from "./kashmir-deep-4";
import { KASHMIR_UPGRADES_5 } from "./kashmir-deep-5";
import { SPITI_DEEP } from "./spiti-deep";
import { SPITI_DEEP_2 } from "./spiti-deep-2";
import { LADAKH_DEEP_5 } from "./ladakh-deep-5";
import { withSpitiLadakhExtras } from "./spiti-ladakh-extras";
import { SPITI_MONTHS } from "./spiti-months";
import { KINNAUR_LAHAUL_GUIDES } from "./kinnaur-lahaul-guides";
import { withSpitiKinnaurExtras } from "./spiti-kinnaur-extras";
import { KASHMIR_WINTER_MONTHS } from "./kashmir-winter-months";
import { KASHMIR_MONTHS_DEEP } from "./kashmir-months-deep";
import { KASHMIR_PLACES_DEEP } from "./kashmir-places-deep";
import { withDeepMore } from "./kashmir-deep-more";
import { KASHMIR_BATCH_2 } from "./kashmir-batch-2";
import { KASHMIR_BATCH_3 } from "./kashmir-batch-3";
import { KASHMIR_BATCH_4 } from "./kashmir-batch-4";
import { KASHMIR_PLANNING_DEEP } from "./kashmir-planning-deep";
import { KASHMIR_LOCAL_GUIDES } from "./kashmir-local-guides";
import { withKashmirExtras } from "./kashmir-extras";
import { LADAKH_DEEP } from "./ladakh-deep";
import { LADAKH_DEEP_2, LADAKH_UPGRADES } from "./ladakh-deep-2";
import { LADAKH_DEEP_3 } from "./ladakh-deep-3";
import { LADAKH_DEEP_4 } from "./ladakh-deep-4";
import { FOCUS_BATCH_1 } from "./focus-batch-1";
import { MONEY_FROM_CITIES } from "./money-from-cities";
import { SHIMLA_GUIDES } from "./shimla-guides";
import { MANALI_GUIDES } from "./manali-guides";
import { KASOL_GUIDES } from "./kasol-guides";
import { HIMACHAL_UPGRADES } from "./himachal-upgrades";
import { KASHMIR_WINTER_UPGRADES } from "./kashmir-winter-upgrades";
import { KASHMIR_KW_BLOG_ADDITIONS } from "./kashmir-keyword-additions";
import { KASHMIR_DEPTH_ADDITIONS } from "./kashmir-depth";
import { KASHMIR_DEPTH_2_ADDITIONS } from "./kashmir-depth-2";
import { KASHMIR_DEPTH_3_ADDITIONS } from "./kashmir-depth-3";
import { KASHMIR_DEPTH_4_ADDITIONS } from "./kashmir-depth-4";
import { TDI_DEPTH_1_ADDITIONS } from "./tdi-depth-1";
import { TDI_DEPTH_2_ADDITIONS } from "./tdi-depth-2";
import { TDI_DEPTH_3_ADDITIONS } from "./tdi-depth-3";
import { TDI_DEPTH_4_ADDITIONS } from "./tdi-depth-4";
import { TDI_DEPTH_5_ADDITIONS } from "./tdi-depth-5";
import { TDI_DEPTH_6_ADDITIONS } from "./tdi-depth-6";
import { TDI_DEPTH_7_ADDITIONS } from "./tdi-depth-7";
import { TDI_DEPTH_8_ADDITIONS } from "./tdi-depth-8";
import { TDI_DEPTH_9_ADDITIONS } from "./tdi-depth-9";
import { TDI_DEPTH_10_ADDITIONS } from "./tdi-depth-10";
import { TDI_DEPTH_11_ADDITIONS } from "./tdi-depth-11";

import { KASHMIR_ROUTES } from "./kashmir-routes";
import { PUREWAVE_GAPS_1 } from "./purewave-gaps-1";
import { PUREWAVE_GAPS_2 } from "./purewave-gaps-2";
import { PUREWAVE_EXTRAS_1, withPurewaveExtras } from "./purewave-gaps-extras-1";
import { PUREWAVE_EXTRAS_2 } from "./purewave-gaps-extras-2";
import { PUREWAVE_EXTRAS_3 } from "./purewave-gaps-extras-3";
import { PUREWAVE_EXTRAS_4 } from "./purewave-gaps-extras-4";
import { PUREWAVE_EXTRAS_5 } from "./purewave-gaps-extras-5";
import { KEYWORD_GAPS_1 } from "./keyword-gaps-1";
import { KASHMIR_RANK_ADDITIONS, KASHMIR_RANK_POST_EXTRAS, KASHMIR_RANK_POSTS } from "./kashmir-rank-1";
import { KASHMIR_STAYS } from "./kashmir-stays";
import { KASHMIR_ACTIVITIES } from "./kashmir-activities";
import { KASHMIR_PLANS } from "./kashmir-plans";
import { KASHMIR_CULTURE } from "./kashmir-culture";
import { KASHMIR_WORLD } from "./kashmir-world";
import { KASHMIR_GAPS_1 } from "./kashmir-gaps-1";
import { withGapExtras } from "./gaps-extras";
import { KASHMIR_GAPS_2 } from "./kashmir-gaps-2";
import { LADAKH_GAPS_1 } from "./ladakh-gaps-1";
import { KASHMIR_GAPS_3 } from "./kashmir-gaps-3";
import { PACKAGE_KEYWORD_ADDITIONS, PACKAGE_KEYWORD_ADDITIONS_2, PACKAGE_KEYWORD_ADDITIONS_3, PACKAGE_KEYWORD_ADDITIONS_4, PACKAGE_KEYWORD_POSTS } from "./package-keywords";

import { KASHMIR_ANSWERS_1 } from "./kashmir-answers-1";
import { KASHMIR_ANSWERS_2 } from "./kashmir-answers-2";
import { STAYPATTERN_FAQ_TOPUPS } from "./staypattern-extras";
import { STAYPATTERN_GAPS_3 } from "./staypattern-gaps-3";
import { STAYPATTERN_GAPS_1 } from "./staypattern-gaps-1";
import { STAYPATTERN_ADDITIONS, STAYPATTERN_GAPS_2 } from "./staypattern-gaps-2";
import { KASHMIR_SNOW_PILLAR_ADDITIONS } from "./kashmir-snow-pillar";
import { KASHMIR_RANK_2_ADDITIONS } from "./kashmir-rank-2";
import { TDI_FAQ_TOPUPS } from "./tdi-faq-topups";
import { SUPERSEDED_POSTS } from "./superseded";
export { SUPERSEDED_POSTS };

const ALL_POSTS: BlogPost[] = [
  ...KASHMIR_CORE,
  ...withKashmirExtras([...KASHMIR_WINTER_MONTHS, ...withDeepMore([...KASHMIR_MONTHS_DEEP, ...KASHMIR_PLACES_DEEP, ...KASHMIR_BATCH_2, ...KASHMIR_BATCH_3, ...KASHMIR_BATCH_4]), ...KASHMIR_PLANNING_DEEP, ...KASHMIR_LOCAL_GUIDES]),
  ...KASHMIR_GUIDES,
  ...KASHMIR_LADAKH,
  ...HIMACHAL_UTTARAKHAND,
  ...RAJASTHAN_NORTH,
  ...GOA_WEST_CENTRAL,
  ...GOA_DEEP,
  ...UTTARAKHAND_DEEP,
  ...UTTARAKHAND_DEEP_2,
  ...YATRA_2027,
  ...KASHMIR_CAB_ROUTES,
  ...KASHMIR_SIGHTS_1,
  ...KASHMIR_TRIP_TYPES,
  ...KASHMIR_SIGHTS_2,
  ...YATRA_QUESTIONS_1,
  ...YATRA_QUESTIONS_2,
  ...KASHMIR_GAPS_2027_1,
  ...KASHMIR_GAPS_2027_2,
  ...KERALA_DEEP,
  ...KERALA_DEEP_2,
  ...RAJASTHAN_DEEP,
  ...RAJASTHAN_DEEP_2,
  ...SOUTH_WEST_GUIDES,
  ...SIKKIM_DEEP,
  ...SIKKIM_DEEP_2,
  ...ANDAMAN_DEEP,
  ...ANDAMAN_DEEP_2,
  ...THAILAND_DEEP,
  ...THAILAND_DEEP_2,
  ...SOUTH_INDIA,
  ...EAST_ISLANDS,
  ...INTERNATIONAL_ASIA,
  ...INTERNATIONAL_WORLD,
  ...WORLD_AND_ROUNDUPS,
  ...PLANNING_GUIDES,
  ...HIMACHAL_DEEP,
  ...FOCUS_BATCH_1,
  ...MONEY_FROM_CITIES,
  ...SHIMLA_GUIDES,
  ...MANALI_GUIDES,
  ...LADAKH_DEEP,
  ...LADAKH_DEEP_2,
  ...LADAKH_DEEP_3,
  ...LADAKH_DEEP_4,
  ...withSpitiLadakhExtras([...LADAKH_DEEP_5, ...SPITI_DEEP, ...SPITI_DEEP_2]),
  ...withSpitiKinnaurExtras([...SPITI_MONTHS, ...KINNAUR_LAHAUL_GUIDES]),
  ...KASOL_GUIDES,
  ...KASHMIR_ROUTES,
  ...KASHMIR_STAYS,
  ...KASHMIR_ACTIVITIES,
  ...KASHMIR_PLANS,
  ...KASHMIR_CULTURE,
  ...KASHMIR_WORLD,
  ...withGapExtras([...KASHMIR_GAPS_1, ...KASHMIR_GAPS_2, ...LADAKH_GAPS_1, ...KASHMIR_GAPS_3]),
  ...PACKAGE_KEYWORD_POSTS,
  ...withPurewaveExtras([...PUREWAVE_GAPS_1, ...PUREWAVE_GAPS_2], PUREWAVE_EXTRAS_1, PUREWAVE_EXTRAS_2, PUREWAVE_EXTRAS_3, PUREWAVE_EXTRAS_4, PUREWAVE_EXTRAS_5),
  ...KEYWORD_GAPS_1,
  ...withPurewaveExtras(KASHMIR_RANK_POSTS, KASHMIR_RANK_POST_EXTRAS),
  ...KASHMIR_ANSWERS_1,
  ...KASHMIR_ANSWERS_2,
  ...STAYPATTERN_GAPS_1,
  ...STAYPATTERN_GAPS_2,
  ...STAYPATTERN_GAPS_3,
];

// Full rewrites keep the published slug, title and description and replace
// the body, so the URL keeps its history while the page stops being thin.
// Each rewrite batch, with the day it went live (sets the post's updated date,
// so the sitemap, Article dateModified and byline reflect the rewrite).
const UPGRADE_BATCHES: [Record<string, Pick<BlogPost, "intro" | "sections" | "faqs">>, string][] = [
  [KASHMIR_UPGRADES, "2026-11-01"],
  [KASHMIR_UPGRADES_2, "2026-11-01"],
  [KASHMIR_UPGRADES_3, "2026-11-01"],
  [HIMACHAL_UPGRADES, "2026-11-01"],
  [LADAKH_UPGRADES, "2026-11-01"],
  [KASHMIR_UPGRADES_4, "2026-11-02"],
  [GOA_UPGRADES, "2026-11-02"],
  [UTTARAKHAND_UPGRADES, "2026-11-02"],
  [KERALA_UPGRADES, "2026-11-02"],
  [RAJASTHAN_UPGRADES, "2026-11-02"],
  [SIKKIM_UPGRADES, "2026-11-02"],
  [KASHMIR_UPGRADES_5, "2026-11-03"],
  [ANDAMAN_UPGRADES, "2026-11-02"],
  [THAILAND_UPGRADES, "2026-11-02"],
  [KASHMIR_WINTER_UPGRADES, "2026-11-06"],
];
const UPGRADES: Record<string, Pick<BlogPost, "intro" | "sections" | "faqs" | "updated">> = Object.fromEntries(
  UPGRADE_BATCHES.flatMap(([batch, updated]) => Object.entries(batch).map(([slug, u]) => [slug, { ...u, updated }])),
);

// Additions append sections and FAQs to a post (after any rewrite) without
// replacing its body; the batch date becomes the post's updated date.
const ADDITION_BATCHES: [Record<string, Partial<Pick<BlogPost, "sections" | "faqs">>>, string][] = [
  [KASHMIR_KW_BLOG_ADDITIONS, "2026-11-07"],
  [KASHMIR_DEPTH_ADDITIONS, "2026-11-11"],
  [KASHMIR_DEPTH_2_ADDITIONS, "2026-11-13"],
  [KASHMIR_DEPTH_3_ADDITIONS, "2026-11-13"],
  [KASHMIR_DEPTH_4_ADDITIONS, "2026-11-13"],
  [PACKAGE_KEYWORD_ADDITIONS, "2026-11-15"],
  [PACKAGE_KEYWORD_ADDITIONS_2, "2026-11-15"],
  [PACKAGE_KEYWORD_ADDITIONS_3, "2026-11-15"],
  [PACKAGE_KEYWORD_ADDITIONS_4, "2026-11-15"],
  [TDI_DEPTH_1_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_2_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_3_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_4_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_5_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_6_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_7_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_8_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_9_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_10_ADDITIONS, "2026-11-25"],
  [TDI_DEPTH_11_ADDITIONS, "2026-11-25"],
  [KASHMIR_RANK_ADDITIONS, "2026-12-11"],
  [KASHMIR_SNOW_PILLAR_ADDITIONS, "2026-12-20"],
  [KASHMIR_RANK_2_ADDITIONS, "2026-12-20"],
  [TDI_FAQ_TOPUPS, "2026-12-21"],
  [STAYPATTERN_ADDITIONS, "2026-12-23"],
  [STAYPATTERN_FAQ_TOPUPS, "2026-12-23"],
  [KASHMIR_RATE_ADDITIONS, "2027-01-02"],
];

function withAdditions(p: BlogPost): BlogPost {
  let out = p;
  for (const [batch, updated] of ADDITION_BATCHES) {
    const a = batch[p.slug];
    if (!a) continue;
    const heads = new Set(out.sections.map((s) => s.h.toLowerCase()));
    const qs = new Set(out.faqs.map((f) => f.q.toLowerCase()));
    out = {
      ...out,
      sections: [...out.sections, ...(a.sections ?? []).filter((s) => !heads.has(s.h.toLowerCase()))],
      faqs: [...out.faqs, ...(a.faqs ?? []).filter((f) => !qs.has(f.q.toLowerCase()))],
      updated: updated > (out.updated ?? out.date) ? updated : out.updated,
    };
  }
  return out;
}

// Kashmir posts get question-led H2s where the heading reads as a search
// question (see lib/questionHeadings). Applied last, after rewrites and
// additions, which match sections by their written heading.
const withQuestions = (p: BlogPost): BlogPost =>
  p.destination === "kashmir" ? { ...p, sections: p.sections.map((s) => ({ ...s, h: questionHeading(s.h) })) } : p;

export const BLOG_POSTS: BlogPost[] = ALL_POSTS.filter((p) => !(p.slug in SUPERSEDED_POSTS)).map((p) => {
  const u = UPGRADES[p.slug];
  if (!u) return withQuestions(withCabFares(withAdditions(p)));
  return withQuestions(withCabFares(withAdditions({ ...p, ...u, updated: u.updated && u.updated > p.date ? u.updated : undefined })));
});
