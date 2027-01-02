import KashmirLinks from "@/components/KashmirLinks";
import PlaceNotice from "@/components/PlaceNotice";
import { fitDescription, leadSentences, nameList, travelYear } from "@/lib/search-copy";
import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";
import Link from "@/components/SiteLink";
import JsonLd from "@/components/JsonLd";
import { webPageSchema } from "@/lib/schema";
import RoutePage, { routeDescription, routeSearchTitle, routeTitle } from "@/components/location/RoutePage";
import { getRoute, routeSlug, routesTo } from "@/data/routes";
import { isPhoto } from "@/lib/media";
import { absoluteUrl } from "@/lib/site";
import {
  CardLinks,
  ChipLinks,
  ContentPending,
  Faqs,
  GuideBody,
  HowToReach,
  PageHero,
  QuickFacts,
  Seasons,
  QuoteBox,
  Section,
  TwoColumn,
  type Crumb,
  Blocks,
  Months,
  Prose,
  Routes,
} from "@/components/location/blocks";
import { GUIDE_SECTIONS } from "@/data/locations";
import { prisma } from "@/lib/prisma";
import { sharedQuery } from "@/lib/shared-cache";
import {
  getCity,
  getDestination,
  readContent,
  type CityWithPlaces,
  type GuideContent,
  type DestinationWithTree,
  availableSections,
} from "@/lib/locations";
import { guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";
import { clusterByCategory, postsForDestination, postsForPlace } from "@/lib/topicLinks";
import { ArticleCluster, TopicArticles } from "@/components/location/TopicArticles";
import { ogImages } from "@/lib/og";
import PageDepth from "@/components/location/PageDepth";
import { withDepthFaqs } from "@/data/page-depth";
import { linkableTest, onlyIndexable } from "@/lib/indexable";
import { liveGuidePath, redirectDraft } from "@/lib/unpublished";

type SectionSlug = (typeof GUIDE_SECTIONS)[number]["slug"];

export type GuideRoute =
  | { kind: "overview"; destination: DestinationWithTree; city: CityWithPlaces | null }
  | { kind: "section"; destination: DestinationWithTree; city: CityWithPlaces | null; section: SectionSlug }
  | {
      kind: "route";
      destination: DestinationWithTree;
      city: CityWithPlaces;
      route: NonNullable<ReturnType<typeof getRoute>>;
    }
  | {
      kind: "place";
      destination: DestinationWithTree;
      city: CityWithPlaces | null;
      place: NonNullable<Awaited<ReturnType<typeof getPlace>>>;
    };

const isSection = (s: string | undefined): s is SectionSlug =>
  GUIDE_SECTIONS.some((g) => g.slug === s);

const getPlace = (path: string) => prisma.place.findUnique({ where: { path } });

// /{dest}-tourism/[city]/[section]/[place]
export async function resolveGuide(destSlug: string, path: string[]): Promise<GuideRoute | null> {
  const destination = await getDestination(destSlug);
  if (!destination || destination.kind === "CIRCUIT") return null;

  let city: CityWithPlaces | null = null;
  let rest = path;
  if (rest.length > 0 && !isSection(rest[0])) {
    city = await getCity(rest[0]);
    if (!city || city.destinationId !== destination.id) return null;
    rest = rest.slice(1);
  }

  if (rest.length === 0) return { kind: "overview", destination, city };
  if (!isSection(rest[0])) return null;
  if (rest.length === 1) {
    // Empty sections 404 rather than showing a placeholder.
    const sections = await availableSections(destination.id, city?.id ?? null, city ? city.content : destination.content);
    return sections.has(rest[0]) ? { kind: "section", destination, city, section: rest[0] } : null;
  }
  if (rest.length === 2 && rest[0] === "how-to-reach" && city) {
    const route = getRoute(city.slug, rest[1]);
    return route ? { kind: "route", destination, city, route } : null;
  }
  if (rest.length === 2 && (rest[0] === "places-to-visit" || rest[0] === "things-to-do")) {
    const placePath = [city?.slug, rest[0], rest[1]].filter(Boolean).join("/");
    const place = await getPlace(placePath);
    if (!place || place.destinationId !== destination.id) return null;
    return { kind: "place", destination, city, place };
  }
  return null;
}

function names(r: GuideRoute) {
  const where = r.city ? r.city.name : r.destination.name;
  const sectionName = (s: SectionSlug) => GUIDE_SECTIONS.find((g) => g.slug === s)!.name;
  if (r.kind === "overview") {
    return { where, title: `${r.city ? r.city.name : (r.destination.officialName ?? r.destination.name)} Tourism` };
  }
  if (r.kind === "section") {
    const t =
      r.section === "how-to-reach"
        ? `How to Reach ${where}`
        : r.section === "travel-guide-tips"
          ? `${where} Travel Tips`
          : `${sectionName(r.section)} in ${where}`;
    if (r.section === "best-time-to-visit") return { where, title: `Best Time to Visit ${where}` };
    if (r.section === "local-food") return { where, title: `Famous Food of ${where}: Local Dishes to Try` };
    if (r.section === "culture-and-heritage") return { where, title: `Culture and Heritage of ${where}` };
    return { where, title: t };
  }
  if (r.kind === "route") return { where, title: `${routeTitle(r.route)} Distance and How to Reach` };
  return { where, title: `${r.place.name}, ${where}` };
}

// A guide page is indexable when its entity is READY and, for section pages,
// when that section actually has something to show.
async function indexable(r: GuideRoute) {
  const status = r.kind === "place" ? r.place.contentStatus : r.city ? r.city.contentStatus : r.destination.contentStatus;
  if (r.kind === "route") return status === "READY";
  if (status !== "READY") return false;
  if (r.kind !== "section") return true;
  const c = readContent(r.city ? r.city.content : r.destination.content);
  switch (r.section) {
    case "best-time-to-visit":
      return Boolean(c.bestTimeToVisit || c.months?.length || c.sections?.["best-time-to-visit"]?.intro);
    case "how-to-reach":
      return Boolean(
        c.howToReach?.air || c.howToReach?.rail || c.howToReach?.road || c.routes?.length || c.sections?.["how-to-reach"]?.intro,
      );
    case "travel-guide-tips":
      return Boolean(c.thingsToKnow?.length || c.sections?.["travel-guide-tips"]?.intro);
    case "local-food":
    case "culture-and-heritage":
      return Boolean(c.sections?.[r.section]?.intro);
    case "places-to-visit":
    case "things-to-do": {
      const kind = r.section === "places-to-visit" ? "PLACE" : "ACTIVITY";
      if (c.sections?.[r.section]?.intro) return true;
      const where = r.city ? { cityId: r.city.id } : { destinationId: r.destination.id };
      return (await prisma.place.count({ where: { ...where, kind } })) > 0;
    }
  }
}

function pathOf(r: GuideRoute) {
  const d = r.destination.slug;
  if (r.kind === "place") return guideUrl(d, r.place.path);
  if (r.kind === "route") return guideUrl(d, r.city.slug, "how-to-reach", routeSlug(r.route.origin.slug, r.city.slug));
  if (r.kind === "section") return guideUrl(d, r.city?.slug, r.section);
  return guideUrl(d, r.city?.slug);
}

// Title and description for search results, from the facts the page holds:
// how many places it lists, which ones, the best months, the gateway.
async function guideSearchCopy(r: Exclude<GuideRoute, { kind: "route" }>, own: GuideContent, title: string, where: string) {
  const y = travelYear();
  const best = own.bestMonths && own.bestMonths.length < 70 ? `Best months: ${own.bestMonths}.` : null;
  const ideal = own.idealDuration && own.idealDuration.length < 40 ? `Ideal stay: ${own.idealDuration}.` : null;
  const gateway = own.gateway && own.gateway.length < 60 ? `Main gateway: ${own.gateway}.` : null;

  if (r.kind === "place") {
    const c = readContent(r.place.content);
    const has = (re: RegExp) => Boolean(c.facts?.some((f) => re.test(f.label)));
    const extras = [
      has(/^(open|timings?|hours)$/i) && "Timings",
      has(/^(entry|tickets?)$/i) && "Entry",
      (has(/how to reach|distance|access|route/i) || c.routes?.length) && "How to Reach",
      (has(/best (months|season)|^season$/i) || c.months?.length) && "Best Time",
    ].filter(Boolean) as string[];
    const at = r.place.name.includes(where) ? r.place.name : `${r.place.name}, ${where}`;
    const sub = extras.length > 1 ? `${extras.slice(0, -1).join(", ")} & ${extras[extras.length - 1]}` : extras[0];
    const about = leadSentences(r.place.summary) || leadSentences(c.intro);
    return {
      search: sub ? [`${at}: ${sub}`] : [`${at}: Travel Guide ${y}`, at],
      description: fitDescription([about || `${r.place.name} in ${where}: what to see and how to fit it into your trip.`, "Plan your visit."]),
    };
  }

  if (r.kind === "overview") {
    const spots = r.city ? r.city.places.filter((p) => p.kind === "PLACE").map((p) => p.name) : r.destination.cities.map((c) => c.name);
    const see = nameList(spots, 70, 4);
    return {
      search: [`${title} ${y}: Places, Best Time & Trip Plan`, `${title} ${y}: Places & Best Time`, `${title} ${y}`],
      description: fitDescription([
        // Country guides have a written line with the visa rule; it goes first.
        !r.city && r.destination.isInternational && own.guideDescription,
        see ? `${where} travel guide: ${see}, and how to plan them.` : `${where} travel guide: what to see and how to plan it.`,
        best,
        ideal,
        gateway,
        "Free quotes from local agents.",
      ]),
    };
  }

  const sec = own.sections?.[r.section];
  const written = leadSentences(sec?.intro);
  switch (r.section) {
    case "places-to-visit":
    case "things-to-do": {
      const kind = r.section === "places-to-visit" ? "PLACE" : "ACTIVITY";
      const spots = (r.city || r.destination.cities.length === 0 ? placesOf(r, kind) : await destinationWidePlaces(r.destination.id, kind)).map(
        (p) => p.name,
      );
      const noun = kind === "PLACE" ? "Places to Visit" : "Things to Do";
      const see = nameList(spots, 80, 5);
      const more = spots.length > 5 ? `${spots.length} ${noun.toLowerCase()} in ${where}, including ${see}.` : see ? `${noun} in ${where}: ${see}.` : "";
      return {
        // The number is the count of places the page really lists.
        search:
          spots.length >= 6 ? [`${spots.length} Best ${noun} in ${where} ${y}`] : [`Best ${noun} in ${where} ${y}`, `${noun} in ${where} ${y}`],
        description: fitDescription([more || written || `${noun.toLowerCase().replace(/^./, (x) => x.toUpperCase())} in ${where}, by season and by town.`,
          spots.length > 0 && "How to reach each one and how long to keep.", ideal, best]),
      };
    }
    case "best-time-to-visit":
      return {
        search: [`${title} ${y}: Month by Month Weather`, `${title} ${y}`].slice(own.months?.length ? 0 : 1),
        description: fitDescription([
          own.bestMonths && `The best time to visit ${where} is ${own.bestMonths}.`,
          own.months?.length ? "Temperature, crowds and what is open, month by month." : `Weather and seasons in ${where}, and what each is good for.`,
          ideal,
        ]),
      };
    case "how-to-reach":
      // Island countries: no train or road leg to promise in the title.
      if (own.howToReach?.air && !own.howToReach.rail && !own.howToReach.road)
        return {
          search: [`${title}: Flights & Local Transfers ${y}`, `${title}: Flights & Transfers`, title],
          description: fitDescription([
            gateway ? `How to reach ${where}: fly to ${own.gateway}.` : `How to reach ${where} by air.`,
            "Direct flights, flight times and the transfer to where you stay.",
            ideal,
          ]),
        };
      return {
        search: [`${title}: Flight, Train & Road ${y}`, `${title}: Flight, Train & Road`, title],
        description: fitDescription([
          gateway ? `How to reach ${where}: main gateway is ${own.gateway}.` : `How to reach ${where} by air, train and road.`,
          "Nearest airport, railway station, road distances and local transport.",
          ideal,
        ]),
      };
    case "travel-guide-tips":
      return {
        search: [`${title} ${y}: What to Know Before You Go`, `${title} ${y}`],
        description: fitDescription([
          `${where} travel tips:`,
          leadSentences(own.thingsToKnow?.[0], 110),
          leadSentences(own.thingsToKnow?.[1], 80),
          "Plus permits, money and local rules.",
        ]),
      };
    default:
      return {
        search: [title],
        description:
          (written.length >= 70 && written) ||
          (r.section === "local-food"
            ? `Famous food of ${where}: local dishes, street food, sweets and drinks to try.`
            : `Culture and heritage of ${where}: history, festivals, crafts, monuments and customs to respect.`),
      };
  }
}

export async function guideMetadata(r: GuideRoute): Promise<Metadata> {
  const { title, where } = names(r);
  const own = readContent(r.city ? r.city.content : r.destination.content);
  if (r.kind === "route") {
    const t = routeSearchTitle(r.route);
    const desc = routeDescription(r.route);
    return {
      title: { absolute: fitTitle(t) },
      description: desc,
      alternates: { canonical: pathOf(r) },
      openGraph: { title: t, description: desc, url: pathOf(r), images: ogImages(t, r.city.heroImage, r.destination.heroImage) },
      robots: (await indexable(r)) ? undefined : { index: false, follow: true },
    };
  }
  const { search, description } = await guideSearchCopy(r, own, title, where);
  return {
    title: { absolute: fitTitle(search) },
    description,
    alternates: { canonical: pathOf(r) },
    openGraph: {
      title,
      description,
      url: pathOf(r),
      images: ogImages(title, r.kind === "place" ? r.place.heroImage : null, r.city?.heroImage, r.destination.heroImage),
    },
    robots: (await indexable(r)) ? undefined : { index: false, follow: true },
  };
}

function crumbsFor(r: GuideRoute): Crumb[] {
  const d = r.destination;
  const crumbs: Crumb[] = [{ name: `${d.name} Tourism`, href: guideUrl(d.slug) }];
  if (r.city) crumbs.push({ name: r.city.name, href: guideUrl(d.slug, r.city.slug) });
  if (r.kind === "section" || r.kind === "place" || r.kind === "route") {
    const sec =
      r.kind === "section"
        ? r.section
        : r.kind === "route"
          ? "how-to-reach"
          : r.place.kind === "ACTIVITY"
            ? "things-to-do"
            : "places-to-visit";
    const label = GUIDE_SECTIONS.find((g) => g.slug === sec)!.name;
    crumbs.push({ name: label, href: guideUrl(d.slug, r.city?.slug, sec) });
  }
  if (r.kind === "place") crumbs.push({ name: r.place.name, href: pathOf(r) });
  if (r.kind === "route") crumbs.push({ name: routeTitle(r.route), href: pathOf(r) });
  return crumbs;
}

// Places shown for a destination or city, optionally filtered by kind.
function placesOf(r: GuideRoute, kind: "PLACE" | "ACTIVITY") {
  if (r.city) return r.city.places.filter((p) => p.kind === kind);
  return r.destination.places.filter((p) => p.kind === kind);
}

// Link text for a guide section of a place, matching how people search it.
function sectionLabel(section: SectionSlug, where: string) {
  switch (section) {
    case "places-to-visit":
      return `Places to visit in ${where}`;
    case "things-to-do":
      return `Things to do in ${where}`;
    case "best-time-to-visit":
      return `Best time to visit ${where}`;
    case "how-to-reach":
      return `How to reach ${where}`;
    case "travel-guide-tips":
      return `${where} travel tips`;
    case "local-food":
      return `Food of ${where}`;
    case "culture-and-heritage":
      return `Culture of ${where}`;
  }
}

const listNames = (names: string[]) =>
  names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

// A short, factual intro built from the location data we hold, used until a
// written guide exists, so no page shows an empty "being written" box.
function autoIntro(r: GuideRoute): string | undefined {
  const d = r.destination;
  if (r.kind === "place") {
    const where = r.city ? `${r.city.name}, ${d.name}` : d.name;
    const others = (r.city ? r.city.places : d.places).filter((p) => p.id !== r.place.id && p.kind === "PLACE").slice(0, 4);
    return `${r.place.name} is one of the places to visit in ${where}. Most travellers see it as part of a ${r.city?.name ?? d.name} trip${
      others.length ? `, together with ${listNames(others.map((p) => p.name))}` : ""
    }. Local agents on Tavel Package can add it to a customised itinerary.`;
  }
  if (r.city) {
    const kind = r.city.kind ? r.city.kind.replace(/-/g, " ") : "destination";
    const places = r.city.places.filter((p) => p.kind === "PLACE").slice(0, 5);
    return `${r.city.name} is a ${kind} in ${d.officialName ?? d.name}.${
      places.length ? ` Places to visit include ${listNames(places.map((p) => p.name))}.` : ""
    } Verified local agents can plan a ${r.city.name} trip around your dates, group and budget.`;
  }
  if (d.cities.length) {
    return `${d.officialName ?? d.name} is a travel destination whose most visited places include ${listNames(
      d.cities.slice(0, 6).map((c) => c.name),
    )}. Verified local agents can plan a customised ${d.name} trip around your dates, group and budget.`;
  }
  return undefined;
}

const destinationWidePlaces = sharedQuery("destination-places", async (destinationId: string, kind: "PLACE" | "ACTIVITY") =>
  prisma.place.findMany({
    where: { destinationId, kind },
    omit: { content: true },
    include: { city: { omit: { content: true } } },
    orderBy: [{ city: { tier: "asc" } }, { city: { sortOrder: "asc" } }, { sortOrder: "asc" }],
  }),
);

// First sentence of a written paragraph, trimmed for the answer line.
function firstSentence(text?: string, maxWords = 40): string | undefined {
  const t = text?.split(/\n\s*\n/)[0]?.replace(/\s+/g, " ").trim();
  if (!t) return undefined;
  const m = t.match(/^.+?[.!?](?=\s+[A-Z(]|$)/);
  const sentence = (m ? m[0] : t).trim();
  return sentence.split(" ").length <= maxWords ? sentence : undefined;
}

// Whole sentences from the start of written copy until there are about `min`
// words, never more than 60.
function openingLines(text?: string, min = 25): string | undefined {
  const t = text?.split(/\n\s*\n/)[0]?.replace(/\s+/g, " ").trim();
  const sentences = t?.match(/.+?[.!?](?=\s+[A-Z(]|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    const next = `${out} ${s.trim()}`.trim();
    if (next.split(" ").length > 60) break;
    out = next;
    if (out.split(" ").length >= min) break;
  }
  return out || undefined;
}

// The question each section page answers, used as its first heading (the H1
// already carries the plain title).
function sectionQuestion(section: SectionSlug, where: string): string {
  switch (section) {
    case "places-to-visit":
      return `Which are the best places to visit in ${where}?`;
    case "things-to-do":
      return `What are the best things to do in ${where}?`;
    case "best-time-to-visit":
      return `When is the best time to visit ${where}?`;
    case "how-to-reach":
      return `How do you reach ${where}?`;
    case "travel-guide-tips":
      return `What should you know before visiting ${where}?`;
    case "local-food":
      return `What food is ${where} known for?`;
    case "culture-and-heritage":
      return `What is the culture and heritage of ${where}?`;
  }
}

// Answer-first line under the H1 of guide pages: the direct answer
// to the page's question, built only from facts this page already holds.
async function quickAnswer(r: GuideRoute, c: GuideContent, where: string): Promise<string | undefined> {
  const parts: (string | undefined)[] = [];
  const sec = r.kind === "section" ? c.sections?.[r.section] : undefined;
  if (r.kind === "overview" || r.kind === "place") {
    // Only written copy: the automatic intro is already the first paragraph.
    const written = readContent(r.kind === "place" ? r.place.content : r.city ? r.city.content : r.destination.content).intro;
    parts.push(firstSentence(written));
    if (c.bestMonths) parts.push(`Best months: ${c.bestMonths}.`);
    if (c.idealDuration) parts.push(`Ideal stay: ${c.idealDuration}.`);
    if (r.kind === "overview" && c.gateway) parts.push(`Main gateway: ${c.gateway}.`);
  } else if (r.kind === "section") {
    switch (r.section) {
      case "best-time-to-visit":
        {
          const written = firstSentence(sec?.intro) ?? firstSentence(c.bestTimeToVisit);
          if (c.bestMonths && !/best time/i.test(written ?? "")) parts.push(`The best time to visit ${where} is ${c.bestMonths}.`);
          parts.push(written);
        }
        break;
      case "how-to-reach":
        parts.push(firstSentence(sec?.intro) ?? firstSentence(c.howToReach?.air) ?? firstSentence(c.howToReach?.road));
        if (c.gateway && !/main gateway/i.test(parts[0] ?? "")) parts.push(`Main gateway: ${c.gateway}.`);
        break;
      case "places-to-visit":
      case "things-to-do": {
        const kind = r.section === "places-to-visit" ? "PLACE" : "ACTIVITY";
        const names = (r.city || r.destination.cities.length === 0 ? placesOf(r, kind) : await destinationWidePlaces(r.destination.id, kind))
          .slice(0, 5)
          .map((p) => p.name);
        if (names.length >= 2)
          parts.push(`${r.section === "places-to-visit" ? "Top places to visit" : "Top things to do"} in ${where} include ${listNames(names)}.`);
        parts.push(firstSentence(sec?.intro));
        break;
      }
      default:
        parts.push(firstSentence(sec?.intro));
    }
  }
  // Short answers are filled up from the page's own facts, so the opening can
  // stand alone when a search engine or an assistant quotes it.
  const words = () => parts.filter(Boolean).join(" ").split(" ").length;
  const said = (fact: string) => parts.some((p) => p?.includes(fact));
  const source = readContent(r.kind === "place" ? r.place.content : r.city ? r.city.content : r.destination.content);
  const written = sec?.intro ?? (r.kind === "section" ? undefined : source.intro);
  if (words() < 25 && written) {
    const lead = openingLines(written);
    if (lead && !parts[0]) parts.unshift(lead);
    else if (lead && parts[0] && lead.startsWith(parts[0])) parts[0] = lead;
    else if (lead && !said(lead)) parts.push(lead);
  }
  if (r.kind === "section" && r.section === "travel-guide-tips" && c.thingsToKnow?.length && words() < 25)
    parts.push(...c.thingsToKnow.slice(0, 2).map((t) => (/[.!?]$/.test(t) ? t : `${t}.`)));
  if (r.kind === "section" && r.section === "how-to-reach" && words() < 25)
    for (const t of [c.howToReach?.air, c.howToReach?.rail, c.howToReach?.road]) {
      const lead = openingLines(t, 12);
      if (!lead || words() >= 25 || said(lead)) continue;
      // The opening may already be this text's first sentence: extend it.
      const at = parts.findIndex((p) => p && lead.startsWith(p));
      if (at >= 0) parts[at] = lead;
      else parts.push(lead);
    }
  const atlas: [string | undefined, string][] = [
    [c.bestMonths, `Best months: ${c.bestMonths}.`],
    [c.idealDuration, `Ideal stay: ${c.idealDuration}.`],
    [c.gateway, `Main gateway: ${c.gateway}.`],
  ];
  if (r.kind !== "place")
    for (const [value, text] of atlas) if (value && words() < 25 && !said(value)) parts.push(text);
  const out = parts.filter(Boolean).join(" ");
  return out.split(" ").length >= 12 ? out : undefined;
}

export default async function GuidePage({ route: r }: { route: GuideRoute }) {
  const d = r.destination;
  // Not written yet (or an empty section): the nearest published guide instead.
  if (!(await indexable(r))) redirectDraft(liveGuidePath(d, r.city));
  if (r.kind === "route") {
    return (
      <RoutePage
        route={r.route}
        path={pathOf(r)}
        crumbs={crumbsFor(r)}
        updated={r.city.updatedAt}
        destinationId={d.id}
        cityId={r.city.id}
        hasOriginPackages={Boolean(
          readContent(r.route.notes ? d.content : r.city.content).packages?.fromOrigins?.[r.route.origin.slug],
        )}
      />
    );
  }
  const { title, where } = names(r);
  const raw = readContent(r.kind === "place" ? r.place.content : r.city ? r.city.content : d.content);
  // Pages without written copy get a factual intro from our location data.
  const content = raw.intro || raw.highlights?.length ? raw : { ...raw, intro: autoIntro(r) };
  // Every guide opens with a direct answer built from its own facts (Kashmir
  // since the five-competitor study, 2026-11-15; everywhere since 2026-12-28).
  const answer = await quickAnswer(r, content, where);
  const packagesSlug = r.city ? r.city.slug : d.slug;
  // Only indexable package pages; a place without packages yet links the state's.
  const planLinks = await onlyIndexable([
    { label: `${where} Tour Packages`, href: tourPackagesUrl(packagesSlug) },
    { label: `${where} Honeymoon Packages`, href: themeUrl("honeymoon-packages", packagesSlug) },
    { label: `${where} Family Packages`, href: themeUrl("family-packages", packagesSlug) },
    ...(r.city ? [{ label: `${d.name} Tour Packages`, href: tourPackagesUrl(d.slug) }] : []),
  ]);
  const updated = r.kind === "place" ? r.place.updatedAt : r.city ? r.city.updatedAt : d.updatedAt;
  const published = r.kind === "place" ? r.place.createdAt : r.city ? r.city.createdAt : d.createdAt;
  const subject =
    r.kind === "place"
      ? {
          "@type": "TouristAttraction",
          name: r.place.name,
          containedInPlace: { "@type": "Place", name: where },
          ...(isPhoto(r.place.heroImage) && { image: absoluteUrl(r.place.heroImage) }),
        }
      : {
          "@type": "TouristDestination",
          name: where,
          ...(r.city && { containedInPlace: { "@type": "Place", name: d.officialName ?? d.name } }),
        };
  const sectionBase = [d.slug, r.city?.slug] as const;

  const available = await availableSections(d.id, r.city?.id ?? null, r.city ? r.city.content : d.content);
  const sectionLinks = [
    { label: "Overview", href: guideUrl(...sectionBase), active: r.kind === "overview" },
    ...GUIDE_SECTIONS.filter((s) => available.has(s.slug)).map((s) => ({
      label: s.name,
      href: guideUrl(...sectionBase, s.slug),
      active: r.kind === "section" && r.section === s.slug,
    })),
  ];

  let main: React.ReactNode;

  if (r.kind === "overview") {
    const places =
      r.city || d.cities.length === 0
        ? placesOf(r, "PLACE").map((p) => ({ title: p.name, href: guideUrl(d.slug, p.path) }))
        : (await destinationWidePlaces(d.id, "PLACE")).slice(0, 12).map((p) => ({
            title: p.name,
            href: guideUrl(d.slug, p.path),
            meta: p.city?.name,
          }));
    main = (
      <>
        <Section title={`About ${where}`}>
          <GuideBody content={content} topic={where} />
          <div className="mt-4">
            <QuickFacts
              facts={[
                { label: "Ideal trip length", value: content.idealDuration },
                { label: "Best months", value: content.bestMonths },
                { label: "Main gateway", value: content.gateway },
                ...(content.facts ?? []),
              ]}
            />
          </div>
        </Section>
        <Blocks blocks={content.blocks} />
        {!r.city && d.cities.length > 0 && (
          <Section title={`Cities in ${d.name}`}>
            <CardLinks
              items={d.cities.map((c) => ({ title: c.name, href: guideUrl(d.slug, c.slug), meta: c.kind?.replace(/-/g, " ") }))}
            />
          </Section>
        )}
        {places.length > 0 && (
          <Section title={`Places to visit in ${where}`}>
            <CardLinks items={places} />
            {(await linkableTest())(guideUrl(...sectionBase, "places-to-visit")) && (
              <Link
                href={guideUrl(...sectionBase, "places-to-visit")}
                className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
              >
                All places to visit in {where} →
              </Link>
            )}
          </Section>
        )}
        {r.city && (
          <Section title={`More in ${d.name}`}>
            <ChipLinks
              links={d.cities
                .filter((c) => c.id !== r.city!.id)
                .map((c) => ({ label: c.name, href: guideUrl(d.slug, c.slug) }))}
            />
          </Section>
        )}
      </>
    );
  } else if (r.kind === "section") {
    const sec = content.sections?.[r.section];
    const question = sectionQuestion(r.section, where);
    if (r.section === "places-to-visit" || r.section === "things-to-do") {
      const kind = r.section === "places-to-visit" ? "PLACE" : "ACTIVITY";
      const items =
        r.city || d.cities.length === 0
          ? placesOf(r, kind).map((p) => ({ title: p.name, href: guideUrl(d.slug, p.path), description: p.summary || undefined }))
          : (await destinationWidePlaces(d.id, kind)).map((p) => ({
              title: p.name,
              href: guideUrl(d.slug, p.path),
              meta: p.city?.name,
              description: p.summary || undefined,
            }));
      main = (
        <Section title={question}>
          <Prose text={sec?.intro} />
          <div className={sec?.intro ? "mt-4" : undefined}>
            {items.length > 0 ? <CardLinks items={items} /> : <ContentPending topic={title.toLowerCase()} />}
          </div>
        </Section>
      );
    } else if (r.section === "best-time-to-visit") {
      main = (
        <>
          <Section title={question}>
            {content.bestTimeToVisit || sec?.intro ? (
              <div className="space-y-4">
                <Prose text={sec?.intro} />
                <Prose text={content.bestTimeToVisit} />
                <Seasons seasons={content.seasons} />
              </div>
            ) : (
              <ContentPending topic={`best time to visit ${where}`} />
            )}
          </Section>
          {content.months && content.months.length > 0 && (
            <Section title={`${content.monthsWhere ?? where} weather and temperature by month`}>
              <Months where={content.monthsWhere ?? where} months={content.months} />
            </Section>
          )}
        </>
      );
    } else if (r.section === "how-to-reach") {
      const h = content.howToReach;
      main = (
        <>
          <Section title={question}>
            {h && (h.air || h.rail || h.road) ? (
              <div className="space-y-4">
                <Prose text={sec?.intro} />
                <HowToReach howToReach={h} />
              </div>
            ) : sec?.intro ? (
              <Prose text={sec.intro} />
            ) : (
              <ContentPending topic={`how to reach ${where}`} />
            )}
          </Section>
          {content.routes && content.routes.length > 0 && (
            <Section title={`Distances and routes to ${where}`}>
              <Routes routes={content.routes} />
            </Section>
          )}
          {r.city && routesTo(r.city.slug).length > 0 && (
            <Section title={`How to reach ${where} from your city`}>
              <ChipLinks
                links={routesTo(r.city.slug).map((o) => ({
                  label: `${o.origin.name} to ${where} (${o.dist.km.toLocaleString("en-IN")} km)`,
                  href: guideUrl(d.slug, r.city!.slug, "how-to-reach", o.slug),
                }))}
              />
            </Section>
          )}
        </>
      );
    } else if (r.section === "local-food" || r.section === "culture-and-heritage") {
      main = (
        <Section title={question}>
          {sec?.intro ? <Prose text={sec.intro} /> : <ContentPending topic={title.toLowerCase()} />}
        </Section>
      );
    } else {
      main = (
        <Section title={question}>
          <Prose text={sec?.intro} />
          {content.thingsToKnow && content.thingsToKnow.length > 0 ? (
            <ul className="list-disc space-y-1 pl-5 text-ink">
              {content.thingsToKnow.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          ) : sec?.intro ? null : (
            <ContentPending topic={`${where} travel tips`} />
          )}
        </Section>
      );
    }
    // Lateral links: the same guide for the other places in this destination
    // (only where that guide has content), so long-tail pages link to each other.
    const section = r.section;
    const glance = [
      { label: "Best months", value: content.bestMonths },
      { label: "Ideal stay", value: content.idealDuration },
      { label: "Main gateway", value: content.gateway },
    ].filter((f) => f.value);
    const siblings = (
      await Promise.all(
        d.cities
          .filter((c) => c.id !== r.city?.id)
          .map(async (c) => ((await availableSections(d.id, c.id, c.content)).has(section) ? c : null)),
      )
    ).filter((c): c is NonNullable<typeof c> => c !== null);
    main = (
      <>
        {glance.length >= 2 && (
          <Section title={`${where} at a glance`}>
            <QuickFacts facts={glance} />
          </Section>
        )}
        {main}
        <Blocks blocks={sec?.blocks} />
        {siblings.length > 0 && (
          <Section title={`${GUIDE_SECTIONS.find((g) => g.slug === section)!.name}: More Places in ${d.name}`}>
            <ChipLinks
              links={siblings.map((c) => ({ label: sectionLabel(section, c.name), href: guideUrl(d.slug, c.slug, section) }))}
            />
          </Section>
        )}
      </>
    );
  } else {
    const siblings = (r.city ? r.city.places : d.places).filter(
      (p) => p.kind === r.place.kind && p.id !== r.place.id,
    );
    main = (
      <>
        <Section title={`About ${r.place.name}`}>
          <GuideBody content={content} topic={r.place.name} />
          {content.facts && content.facts.length > 0 && (
            <div className="mt-4">
              <QuickFacts facts={content.facts} />
            </div>
          )}
        </Section>
        <Blocks blocks={content.blocks} />
        {content.months && content.months.length > 0 && (
          <Section title={`${r.place.name} weather and temperature by month`}>
            <Months where={r.place.name} months={content.months} />
          </Section>
        )}
        {content.routes && content.routes.length > 0 && (
          <Section title={`How to reach ${r.place.name}`}>
            <Routes routes={content.routes} />
          </Section>
        )}
        {siblings.length > 0 && (
          <Section title={`More places in ${where}`}>
            <CardLinks items={siblings.map((p) => ({ title: p.name, href: guideUrl(d.slug, p.path) }))} />
          </Section>
        )}
      </>
    );
  }

  // Topic cluster: link this page down to the articles about the same place.
  let articles: React.ReactNode = null;
  if (r.kind === "overview" && !r.city) {
    const { groups } = clusterByCategory(d.slug);
    articles = <ArticleCluster title={`${d.name} travel guides and itineraries`} groups={groups} />;
  } else if (r.kind === "overview" && r.city) {
    const { groups, total } = clusterByCategory(d.slug, r.city.slug);
    const more = postsForDestination(d.slug).filter((p) => p.city !== r.city!.slug).length;
    articles = (
      <>
        <ArticleCluster title={`${r.city.name} travel guides`} groups={groups} />
        <TopicArticles
          title={total > 0 ? `More ${d.name} guides` : `${d.name} travel guides`}
          posts={postsForPlace({ destination: d.slug, limit: 4 }).filter((p) => p.city !== r.city!.slug)}
          moreHref={more > 4 ? `${guideUrl(d.slug)}#travel-guides` : undefined}
          moreLabel={`All ${d.name} guides`}
        />
      </>
    );
  } else if (r.kind === "section") {
    const posts = postsForPlace({ destination: d.slug, city: r.city?.slug, section: r.section, strict: true });
    articles = <TopicArticles title={`${title}: in-depth guides`} posts={posts} moreHref={`${guideUrl(d.slug)}#travel-guides`} moreLabel={`All ${d.name} guides`} />;
  } else if (r.kind === "place") {
    const posts = postsForPlace({ destination: d.slug, city: r.city?.slug, mention: r.place.name, limit: 4 });
    articles = <TopicArticles title={`Guides that cover ${r.place.name}`} posts={posts} />;
  }

  // Written depth for this exact path (data/page-depth), FAQs after the page's own.
  const faqs = withDepthFaqs(pathOf(r), r.kind === "section" ? content.sections?.[r.section]?.faqs : content.faqs);

  return (
    <article>
      <JsonLd
        data={webPageSchema({
          path: pathOf(r),
          name: title,
          type: "Article",
          description: (await guideMetadata(r)).description ?? undefined,
          datePublished: published,
          dateModified: updated,
          // The place's own photo, else its town's or state's, as on the share card.
          image: [r.kind === "place" ? r.place.heroImage : null, r.city?.heroImage, d.heroImage].filter(isPhoto).map(absoluteUrl)[0],
          about: subject,
        })}
      />
      <PageHero
        crumbs={crumbsFor(r)}
        title={title}
        updated={updated}
        subtitle={
          answer ??
          (r.kind === "place"
            ? `Part of a ${where} trip? Get customised packages that include ${r.place.name}.`
            : `Everything you need to plan ${where}: places, seasons, routes and tips, plus quotes from verified local agents.`)
        }
      >
        <div className="mt-5">
          <ChipLinks links={sectionLinks} scroll />
        </div>
      </PageHero>
      <PlaceNotice path={pathOf(r)} text={r.destination.slug === "kashmir" ? JSON.stringify(content) : undefined} />
      <TwoColumn
        main={
          <>
            {main}
            <PageDepth path={pathOf(r)} />
            {articles}
            <Section title={`Plan your ${where} trip`}>
              <ChipLinks links={planLinks} />
            </Section>
            {faqs && faqs.length > 0 && (
              <Section title={`${r.kind === "place" ? r.place.name : title} FAQs`}>
                <Faqs faqs={faqs} />
              </Section>
            )}
          </>
        }
        side={
          <QuoteBox
            destinationId={d.id}
            cityId={r.city?.id}
            title={`Plan your ${where} trip with a local expert`}
          />
        }
      />
      {d.slug === "kashmir" && <KashmirLinks path={pathOf(r)} />}
    </article>
  );
}
