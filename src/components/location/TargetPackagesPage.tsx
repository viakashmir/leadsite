import KashmirLinks from "@/components/KashmirLinks";
import PageDepth from "@/components/location/PageDepth";
import { fitTitle } from "@/lib/seo-title";
import { withDepthFaqs } from "@/data/page-depth";
import type { Metadata } from "next";
import PlaceNotice from "@/components/PlaceNotice";
import { fitDescription, leadSentences, nameList, packageFactLine, travelYear } from "@/lib/search-copy";
import { postsForPlace, THEME_CATEGORIES, yatraPosts } from "@/lib/topicLinks";
import { TopicArticles } from "@/components/location/TopicArticles";
import Link from "@/components/SiteLink";
import JsonLd from "@/components/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { indexableDurations } from "@/lib/durations";
import type { GuideContent, Itinerary } from "@/lib/locations";
import {
  CardLinks,
  ChipLinks,
  Faqs,
  GuideBody,
  HowToReach,
  PackageGrid,
  QuickFacts,
  Seasons,
  PageHero,
  QuoteBox,
  Section,
  TwoColumn,
  type Crumb,
  Blocks,
  ItineraryCards,
  Prose,
  PriceGuideBlock,
  priceFaqs,
} from "@/components/location/blocks";
import { QuoteTarget } from "@/components/QuoteButton";
import TrustTicks from "@/components/TrustTicks";
import { formatINR } from "@/lib/format";
import { originTripFaqs, originTripPrices, TripPriceTable } from "@/components/location/TripPriceTable";
import { CIRCUITS, GUIDE_SECTIONS, ORIGIN_CITIES, THEMES } from "@/data/locations";
import {
  getMorePackageLinks,
  getPackagesFor,
  getPriceGuide,
  packageNightsFor,
  readContent,
  scopeStats,
  robotsFor,
  targetName,
  targetSlug,
  type Target,
  availableSections,
} from "@/lib/locations";
import { SITE_URL } from "@/lib/site";
import { fromToUrl, guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";
import { ogImages } from "@/lib/og";
import { livePackagesPath, redirectDraft, redirectEmptySlice } from "@/lib/unpublished";
import { indexablePaths, linkableTest, onlyIndexable } from "@/lib/indexable";

type Theme = (typeof THEMES)[number];
type Origin = (typeof ORIGIN_CITIES)[number];

// One template for every "packages" landing page:
//   /tour-packages/{target}                 (no theme, no origin)
//   /{theme-prefix}/{target}                (theme)
//   /tour-packages/from-{origin}-to-{target} (origin)
export type PackagesPageVariant = { theme?: Theme; origin?: Origin };


// People search for these as a yatra ("Kedarnath yatra package"), not a tour.
const YATRA = new Set(["char-dham", "do-dham", "kedarnath", "badrinath"]);

export function packagesPageTitle(t: Target, v: PackagesPageVariant) {
  const name = targetName(t);
  if (!v.theme && YATRA.has(targetSlug(t))) {
    const yatra = / Yatra$/.test(name) ? name : `${name} Yatra`;
    return `${yatra} Packages${v.origin ? ` from ${v.origin.name}` : ""}`;
  }
  if (v.theme) return `${name} ${v.theme.name} Packages`;
  if (v.origin) return `${name} Tour Packages from ${v.origin.name}`;
  return `${name} Tour Packages`;
}

export function packagesPagePath(t: Target, v: PackagesPageVariant) {
  const slug = targetSlug(t);
  if (v.theme) return themeUrl(v.theme.prefix, slug);
  if (v.origin) return fromToUrl(v.origin.slug, slug);
  return tourPackagesUrl(slug);
}

function statusOf(t: Target) {
  return t.type === "city" ? t.city.contentStatus : t.destination.contentStatus;
}

// Theme/origin slices reuse the base page's copy, so they are only indexable
// once they have enough of their own packages to be a distinct page.
const MIN_PACKAGES_FOR_SLICE = 3;

// The packages-page copy that applies to this variant: the base page's, or a
// theme/origin slice's own.
function sliceContent(c: GuideContent, v: PackagesPageVariant) {
  if (v.origin) return c.packages?.fromOrigins?.[v.origin.slug];
  if (v.theme) return c.packages?.themes?.[v.theme.prefix];
  return c.packages;
}

// A theme or departure-city page is a real page with its own copy or enough
// packages. Minor departure cities need their own copy.
async function sliceReady(t: Target, v: PackagesPageVariant): Promise<boolean> {
  if (!v.theme && !v.origin) return true;
  const own = readContent(t.type === "city" ? t.city.content : t.destination.content);
  if (sliceContent(own, v)?.intro) return true;
  if (v.origin && !v.origin.major) return false;
  return (await scopeStats(t, v.theme?.tag)).catalogueCount >= MIN_PACKAGES_FOR_SLICE;
}

export async function packagesPageMetadata(t: Target, v: PackagesPageVariant): Promise<Metadata> {
  const base = `${packagesPageTitle(t, v)} ${travelYear()}`;
  // Live listings: the lowest price goes in the title only where the page
  // itself shows it, and never on "from {city}" pages, where the traveller's
  // own fare to the destination is not part of it.
  const facts = await scopeStats(t, v.theme?.tag);
  const line = packageFactLine(facts);
  const price = line && facts.fromPrice ? formatINR(facts.fromPrice) : null;
  const title = fitTitle(
    v.origin
      ? [`${base}: Route, Plan & Quotes`, `${base}: Route & Quotes`, base]
      : price
        ? [`${base} from ${price}: Compare Quotes`, `${base} from ${price}`, base]
        : [`${base}: Itineraries & Free Quotes`, `${base}: Compare Free Quotes`, `${base}: Free Quotes`, base],
  );
  const own = readContent(t.type === "city" ? t.city.content : t.destination.content);
  const sliceCopy = sliceContent(own, v);
  const name = targetName(t);
  const stops =
    t.type === "city"
      ? t.city.places.filter((p) => p.kind === "PLACE").map((p) => p.name)
      : t.type === "circuit"
        ? t.destination.circuitStops.flatMap((x) => (x.city ? [x.city.name] : x.destination ? [x.destination.name] : []))
        : t.destination.cities.map((c) => c.name);
  const covering = nameList(stops, 52, 4);
  const what = YATRA.has(targetSlug(t)) && !v.theme && !v.origin
    ? packagesPageTitle(t, v).replace(/ Packages$/, " packages")
    : `${name} ${v.theme ? `${v.theme.name.toLowerCase()} ` : "tour "}packages`;
  // What makes this departure city's page different: how people get there.
  const originLine = v.origin
    ? (sliceCopy?.intro ?? "")
        .split(/\n\s*\n/)[0]
        .split(/(?<=[.!?])\s+(?=[A-Z])/)
        .find((x) => x.includes(v.origin!.name) && !/ packages from |^Most travellers/.test(x) && x.length <= 118)
    : undefined;
  const description = fitDescription([
    v.origin && (originLine ?? `Plan ${name} from ${v.origin.name}: route, days needed and a sample plan.`),
    !v.origin &&
      (line
        ? `${what}: ${line}${covering && `, covering ${covering}`}.`
        : `${what}${covering ? ` covering ${covering}` : ""}, planned around your dates.`),
    line && v.origin && price && `${name} packages from ${price} a person, travel extra.`,
    own.idealDuration && !line && own.idealDuration.length < 30 && `Ideal trip: ${own.idealDuration}.`,
    own.bestMonths && own.bestMonths.length < 45 && `Best months: ${own.bestMonths}.`,
    "Compare up to 3 free quotes from verified local agents.",
    "Compare up to 3 free quotes.",
  ]) || leadSentences(own.packagesDescription);
  const path = packagesPagePath(t, v);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: ogImages(title, t.type === "city" ? t.city.heroImage : null, t.destination.heroImage) },
    robots: (await sliceReady(t, v)) ? robotsFor(statusOf(t)) : { index: false, follow: true },
  };
}

export default async function TargetPackagesPage({
  target: t,
  variant: v,
}: {
  target: Target;
  variant: PackagesPageVariant;
}) {
  if (!(await sliceReady(t, v))) redirectEmptySlice(t);
  // Unpublished: only a destination's or circuit's own hub stays up as a quote page.
  if (statusOf(t) !== "READY" && (t.type === "city" || v.theme || v.origin)) redirectDraft(livePackagesPath(t));
  const name = targetName(t);
  const slug = targetSlug(t);
  const dest = t.destination;
  const content = readContent(t.type === "city" ? t.city.content : dest.content);
  const [packages, priceGuide, morePackages, packageNights] = await Promise.all([
    getPackagesFor(t, { themeTag: v.theme?.tag }),
    getPriceGuide(t, { themeTag: v.theme?.tag }),
    // Origin pages show the same packages as the hub; list the rest only there.
    v.origin ? Promise.resolve([]) : getMorePackageLinks(t, { themeTag: v.theme?.tag }),
    v.theme || v.origin ? Promise.resolve([] as number[]) : packageNightsFor(t),
  ]);
  const durationChips = v.theme || v.origin ? [] : indexableDurations(content, packageNights, tourPackagesUrl(slug));
  // State hubs link every major departure city; city and circuit hubs link the
  // departure cities they have their own copy for (other origin pages 404 there).
  const originLinks = ORIGIN_CITIES.filter(
    (o) =>
      o.slug !== slug &&
      (Boolean(content.packages?.fromOrigins?.[o.slug]) || (o.major && t.type === "destination")),
  );
  const heading = packagesPageTitle(t, v);
  const copy = sliceContent(content, v);
  const itineraries = (copy as { itineraries?: Itinerary[] } | undefined)?.itineraries;
  const baseFaqs = copy?.faqs ?? (!v.theme && !v.origin ? content.faqs : undefined);
  // Live price answers first: the questions people (and AI assistants) ask most.
  const pagePath = packagesPagePath(t, v);
  // One page per departure city answers honeymoon, family, couple and group
  // prices, instead of a near-identical page for each.
  const tripPrices = v.origin && t.type === "destination" && slug === "kashmir" ? await originTripPrices(t) : [];
  const faqs = withDepthFaqs(
    pagePath,
    tripPrices.length > 0 && v.origin ? [...(baseFaqs ?? []), ...originTripFaqs(name, v.origin.name, tripPrices)] :
    priceGuide && !v.origin ? [...priceFaqs(v.theme ? `${name} ${v.theme.name}` : name, priceGuide), ...(baseFaqs ?? [])] : baseFaqs,
  );
  const isCircuit = t.type === "circuit";
  // The quote form lists states, not circuits: a circuit inside one state
  // (Char Dham) opens on that state instead of an empty "Where to?".
  const stopStates = new Map(
    isCircuit ? dest.circuitStops.flatMap((s) => (s.city ? [s.city.destination] : s.destination ? [s.destination] : [])).map((d) => [d.id, d]) : [],
  );
  const formDestination = stopStates.size === 1 ? [...stopStates.values()][0] : null;
  // Totals over every published package in scope, not only the newest 24 in
  // the grid, so the badges and the answer line never disagree.
  const totals = packages.length > 0 ? await scopeStats(t, v.theme?.tag) : null;
  const packageCount = totals?.count ?? packages.length;
  const fromPrice = totals?.fromPrice ?? null;
  // Kashmir hubs open with a direct answer built from live listings (the
  // five-competitor study, 2026-11-15): how many packages, how long, from what price.
  const stats = dest.slug === "kashmir" && !v.origin ? totals : null;
  // Every other place opens with its own written facts when it has them.
  const headingRest = v.origin
    ? heading.slice(name.length).toLowerCase().replace(v.origin.name.toLowerCase(), v.origin.name)
    : heading.slice(name.length).toLowerCase();
  const facts = [
    content.idealDuration && `Ideal trip length: ${content.idealDuration}.`,
    content.bestMonths && `Best months: ${content.bestMonths}.`,
    content.gateway && t.type !== "circuit" && `Main gateway: ${content.gateway}.`,
  ].filter(Boolean);
  const plainAnswer =
    !stats && facts.length >= 1
      ? `${name}${headingRest} are planned to order around your dates. ${facts.join(" ")} Up to 3 verified local agents send free quotes to compare.`
      : undefined;
  const answer = stats
    ? [
        `${stats.count} ready ${name} ${v.theme ? `${v.theme.name.toLowerCase()} packages` : "tour packages"}${
          stats.minNights && stats.maxNights ? `, ${stats.minNights} to ${stats.maxNights} nights` : ""
        }${stats.fromPrice ? `, starting from ${formatINR(stats.fromPrice)} per person` : ""}.`,
        content.bestMonths ? `Best months: ${content.bestMonths}.` : null,
        content.idealDuration ? `Ideal trip length: ${content.idealDuration}.` : null,
        "Up to 3 verified local agents customise any of them for your dates.",
      ]
        .filter(Boolean)
        .join(" ")
    : plainAnswer;
  // Last change to this page's copy or to any package listed on it.
  const updated = new Date(
    Math.max(
      (t.type === "city" ? t.city.updatedAt : dest.updatedAt).getTime(),
      ...packages.map((p) => p.updatedAt.getTime()),
    ),
  );

  const crumbs: Crumb[] = [{ name: "Tour Packages", href: tourPackagesUrl() }];
  if (t.type === "city") crumbs.push({ name: dest.name, href: tourPackagesUrl(dest.slug) });
  if (v.theme) {
    crumbs.push({ name, href: tourPackagesUrl(slug) });
    crumbs.push({ name: `${v.theme.name} Packages`, href: packagesPagePath(t, v) });
  } else if (v.origin) {
    crumbs.push({ name, href: tourPackagesUrl(slug) });
    crumbs.push({ name: `From ${v.origin.name}`, href: packagesPagePath(t, v) });
  } else {
    crumbs.push({ name, href: tourPackagesUrl(slug) });
  }

  // "Places to explore": cities of a destination, stops of a circuit, places of a city.
  const linkable = await linkableTest();
  const explore = await onlyIndexable(
    t.type === "destination"
      ? dest.cities.length > 0
        ? [
            // Circuits that stay inside this state, e.g. Char Dham in Uttarakhand.
            ...CIRCUITS.filter((x) => x.covers.every((slug) => dest.cities.some((c) => c.slug === slug))),
            ...dest.cities,
          ].map((c) => ({
            title: c.name,
            href: tourPackagesUrl(c.slug),
            meta: "Packages",
          }))
        : dest.places.map((p) => ({ title: p.name, href: guideUrl(dest.slug, p.path) }))
      : t.type === "circuit"
        ? dest.circuitStops.flatMap((s) =>
            s.city
              ? [{ title: s.city.name, href: tourPackagesUrl(s.city.slug), meta: s.city.destination.name }]
              : s.destination
                ? [{ title: s.destination.name, href: tourPackagesUrl(s.destination.slug) }]
                : [],
          )
        : t.city.places
            .filter((p) => p.kind === "PLACE")
            .map((p) => ({ title: p.name, href: guideUrl(dest.slug, p.path) })),
  );

  // Link only theme slices that are indexable pages; empty slices are noindex.
  const themeLinks = (
    await onlyIndexable(
      THEMES.map((th) => ({
        label: `${th.name}`,
        href: themeUrl(th.prefix, slug),
        active: v.theme?.prefix === th.prefix,
      })),
    )
  ).concat(
    v.theme && !(await indexablePaths()).has(themeUrl(v.theme.prefix, slug))
      ? [{ label: v.theme.name, href: themeUrl(v.theme.prefix, slug), active: true }]
      : [],
  );

  const guideCity = t.type === "city" ? t.city.slug : undefined;
  // Topic cluster: the articles about this place, matched to the page's
  // theme (honeymoon, family...) or, for "from {city}" pages, to routes.
  const articles = isCircuit
    ? (YATRA.has(slug) ? yatraPosts(slug) : [])
    : postsForPlace({
        destination: dest.slug,
        city: guideCity,
        categories: v.theme ? THEME_CATEGORIES[v.theme.tag] : undefined,
        section: v.origin ? "how-to-reach" : undefined,
        limit: 6,
      });
  const guideSections = isCircuit
    ? new Set<string>()
    : await availableSections(dest.id, t.type === "city" ? t.city.id : null, t.type === "city" ? t.city.content : dest.content);

  return (
    <div>
      {formDestination && <QuoteTarget slugs={[formDestination.slug]} />}
      <JsonLd
        data={webPageSchema({
          path: packagesPagePath(t, v),
          name: heading,
          type: "CollectionPage",
          dateModified: updated,
          about: {
            "@type": "TouristDestination",
            name,
            ...(t.type === "city" && { containedInPlace: { "@type": "Place", name: dest.officialName ?? dest.name } }),
          },
        })}
      />
      {packages.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: heading,
            numberOfItems: packages.length,
            itemListElement: packages.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}/packages/${p.slug}`,
              name: p.title,
            })),
          }}
        />
      )}
      <PageHero
        crumbs={crumbs}
        title={heading}
        updated={updated}
        subtitle={
          answer ??
          `Share your dates, group and budget once. Up to 3 verified local agents send customised ${name} quotes, you compare and book the one you like.`
        }
        badges={[
          dest.isInternational ? "International" : "India",
          ...(dest.premium ? ["Premium destination"] : []),
          ...(packageCount > 0 ? [`${packageCount} ready ${packageCount === 1 ? "package" : "packages"}`] : []),
          ...(fromPrice ? [`From ${formatINR(fromPrice)}`] : []),
        ]}
      >
        <TrustTicks className="mt-3" />
        {!isCircuit && (
          <div className="mt-5">
            <ChipLinks links={[{ label: "All", href: tourPackagesUrl(slug), active: !v.theme }, ...themeLinks]} scroll />
            {durationChips.length > 0 && (
              <div className="mt-2">
                <ChipLinks
                  scroll
                  links={durationChips.map((d) => ({ label: `${d.nights} Nights ${d.days} Days`, href: `${tourPackagesUrl(slug)}/${d.slug}` }))}
                />
              </div>
            )}
          </div>
        )}
      </PageHero>
      <PlaceNotice path={pagePath} />

      <TwoColumn
        main={
          <>
            <Section
              title={`${packages.length > 0 ? `Showing ${packages.length} ` : ""}${heading}`}
              subtitle="Every package can be customised: hotels, days, transport and activities."
            >
              <PackageGrid
                compact={Boolean(v.origin)}
                lead
                packages={packages}
                emptyText={`No ready-made ${name}${headingRest} are listed yet. Share your dates, group and budget, and up to 3 verified local agents build one for you${
                  itineraries?.length ? ", or start from a sample plan below" : ""
                }.`}
              />
            </Section>
            {morePackages.length > 0 && (
              <Section title={`More ${heading}`} subtitle="Every published package in this collection, newest first.">
                <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                  {morePackages.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/packages/${p.slug}`} className="text-ink hover:text-brand hover:underline">
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Section>
            )}
            {priceGuide && (
              <Section title={`${heading} price guide`} subtitle="Live starting prices per person from the packages listed here.">
                <PriceGuideBlock name={v.theme ? `${name} ${v.theme.name}` : name} guide={priceGuide} />
              </Section>
            )}

            {tripPrices.length > 0 && v.origin && (
              <Section
                title={`${name} honeymoon, family and friends packages from ${v.origin.name}`}
                subtitle={`Live starting prices for the land trip. Your fare from ${v.origin.name} is separate.`}
              >
                <TripPriceTable name={name} slug={slug} rows={tripPrices} />
              </Section>
            )}

            {itineraries && itineraries.length > 0 && (
              <Section tint="warm" title={`${name} itinerary`} subtitle="Sample plans agents start from. Ask for quotes on any of them.">
                <ItineraryCards itineraries={itineraries} />
              </Section>
            )}

            {!v.theme && !v.origin && (content.intro || content.highlights) && (
              <Section title={`About ${name} tour packages`}>
                <GuideBody content={content} topic={name} />
                <div className="mt-4">
                  <QuickFacts
                    facts={[
                      { label: "Ideal trip length", value: content.idealDuration },
                      { label: "Best months", value: content.bestMonths },
                      { label: "Main gateway", value: content.gateway },
                    ]}
                  />
                </div>
              </Section>
            )}

            {copy?.intro && (
              <Section
                title={
                  v.origin
                    ? `About ${name} tour packages from ${v.origin.name}`
                    : v.theme
                      ? `Planning your ${heading.replace(/ Packages?$/, "").replace(/ Tour$/, "")} trip`
                      : `${name} holiday packages, tours and trip plans`
                }
              >
                <Prose text={copy.intro} />
              </Section>
            )}
            <Blocks blocks={copy?.blocks} />

            {explore.length > 0 && (
              <Section
                title={
                  t.type === "city" ? `Places to visit in ${name}` : `Places to explore on your ${name} tour`
                }
              >
                <CardLinks items={explore} />
              </Section>
            )}

            {!v.origin && originLinks.length > 0 && (
              <Section title={`${name} tour packages from top cities`}>
                <ChipLinks
                  links={originLinks.map((o) => ({
                    label: `From ${o.name}`,
                    href: fromToUrl(o.slug, slug),
                  }))}
                />
              </Section>
            )}

            {!isCircuit && (
              <Section title={`${name} travel guide`}>
                <ChipLinks
                  links={[
                    { label: `${name} Tourism`, href: guideUrl(dest.slug, guideCity) },
                    ...GUIDE_SECTIONS.filter((s) => guideSections.has(s.slug)).map((s) => ({
                      label: s.name,
                      href: guideUrl(dest.slug, guideCity, s.slug),
                    })),
                  ]}
                />
              </Section>
            )}

            <TopicArticles
              title={`Plan your ${name} trip: travel guides`}
              posts={articles}
              moreHref={linkable(guideUrl(dest.slug)) ? `${guideUrl(dest.slug)}#travel-guides` : undefined}
              moreLabel={`All ${dest.name} guides`}
            />

            {!v.theme && !v.origin && content.seasons && content.seasons.length > 0 && (
              <Section title={`Best time for a ${name} tour`}>
                <Seasons seasons={content.seasons} />
              </Section>
            )}

            {!v.theme && !v.origin && content.howToReach && (
              <Section title={`How to reach ${name}`}>
                <HowToReach howToReach={content.howToReach} />
              </Section>
            )}

            <PageDepth path={pagePath} />

            <Section tint="green" title="How booking works on Tavel Package">
              <ol className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Share your plan", `Tell us your ${name} dates, group size, hotel category and budget in the form. It takes about a minute.`],
                  ["Compare up to 3 quotes", "Up to 3 verified travel agents who operate this destination call you and send customised itineraries with prices."],
                  ["Customise and book", "Change hotels, days or activities with the agent you prefer and book directly with them. You are never obliged to book."],
                ].map(([title, body], i) => (
                  <li key={title} className="rounded-xl bg-white p-4">
                    <p className="inline-block rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">Step {i + 1}</p>
                    <p className="mt-1 font-bold text-ink">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{body}</p>
                  </li>
                ))}
              </ol>
            </Section>

            {faqs && faqs.length > 0 && (
              <Section title={`${heading} FAQs`}>
                <Faqs faqs={faqs} />
              </Section>
            )}

            {t.type === "city" && linkable(tourPackagesUrl(dest.slug)) && (
              <p className="py-4 text-sm text-ink-soft">
                Planning more of {dest.name}?{" "}
                <Link href={tourPackagesUrl(dest.slug)} className="font-semibold text-brand hover:underline">
                  See all {dest.name} tour packages
                </Link>
              </p>
            )}
          </>
        }
        side={
          <QuoteBox
            destinationId={formDestination?.id ?? dest.id}
            cityId={t.type === "city" ? t.city.id : undefined}
            title={`Get ${name} quotes from verified agents`}
          />
        }
      />
      {dest.slug === "kashmir" && <KashmirLinks path={pagePath} />}
    </div>
  );
}
