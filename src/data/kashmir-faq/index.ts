import type { HubTopic } from "./types";
import { FAQ_PACKAGES } from "./packages";
import { FAQ_HONEYMOON } from "./honeymoon";
import { FAQ_BEST_TIME } from "./best-time";
import { FAQ_STAYS } from "./stays";
import { FAQ_CABS } from "./cabs";
import { FAQ_HILL_STATIONS } from "./hill-stations";
import { FAQ_SAFETY } from "./safety";
import { FAQ_FROM_INDIA } from "./from-india";
import { FAQ_FROM_ABROAD } from "./from-abroad";
import { FAQ_FAMILY } from "./family-groups";
import { FAQ_FOOD_CULTURE } from "./food-culture";
import { FAQ_ADDONS } from "./addons";

export type { HubFaq, HubGroup, HubTopic } from "./types";
export { HUB_INDEX_FAQS } from "./index-faqs";

// Topics are added as they are written; the hub index, sitemap and llms.txt
// read this list, so an unwritten topic has no page and no link.
export const HUB_TOPICS: HubTopic[] = [FAQ_PACKAGES, FAQ_HONEYMOON, FAQ_BEST_TIME, FAQ_STAYS, FAQ_CABS, FAQ_HILL_STATIONS, FAQ_SAFETY, FAQ_FROM_INDIA, FAQ_FROM_ABROAD, FAQ_FAMILY, FAQ_FOOD_CULTURE, FAQ_ADDONS];

export const HUB_PATH = "/kashmir-faq";
export const topicUrl = (slug: string) => `${HUB_PATH}/${slug}`;
export const topicBySlug = (slug: string) => HUB_TOPICS.find((t) => t.slug === slug);
export const faqCount = (t: HubTopic) => t.groups.reduce((n, g) => n + g.faqs.length, 0);

// The quote form defaults to Kashmir. A failed lookup (database unreachable
// during a build) must not break the page: the form then has no default.
export async function kashmirDestinationId(): Promise<string | undefined> {
  try {
    const { prisma } = await import("@/lib/prisma");
    const d = await prisma.destination.findFirst({ where: { slug: "kashmir" }, select: { id: true } });
    return d?.id;
  } catch {
    return undefined;
  }
}
