import KashmirLinks from "@/components/KashmirLinks";
import { fitDescription } from "@/lib/search-copy";
import { formatINR } from "@/lib/format";
import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Blocks, ChipLinks, Faqs, PackageGrid, PageHero, Prose, QuoteBox, Section, TwoColumn } from "@/components/location/blocks";
import { durationStats, getPackagesFor, packageNightsFor, readContent, resolveTarget, robotsFor, targetName, type Target } from "@/lib/locations";
import { durationBySlug, durationsFor, indexableDurations, type Duration } from "@/lib/durations";
import { webPageSchema } from "@/lib/schema";
import { QuoteTarget } from "@/components/QuoteButton";
import { guideUrl, tourPackagesUrl } from "@/lib/urls";
import { ogImages } from "@/lib/og";
import { livePackagesPath, redirectDraft, redirectEmptySlice } from "@/lib/unpublished";
import { prerenderParams } from "@/lib/prerender";
import PageDepth from "@/components/location/PageDepth";
import { withDepthFaqs } from "@/data/page-depth";

// No timed rebuilds: every timed ISR rebuild is a billed ISR write, and
// crawlers hitting thousands of pages hourly blocked the Vercel account.
// Pages refresh on deploy and on demand (admin edits, new leads, unlocks).
export const revalidate = false;

// Every sitemap URL is prerendered at build (see lib/prerender.ts).
export async function generateStaticParams() {
  return prerenderParams(([root, slug, duration, ...rest]) =>
    root === "tour-packages" && slug && duration && rest.length === 0 ? { slug, duration } : null,
  );
}

async function resolve(slug: string, durationSlug: string) {
  const target = await resolveTarget(slug);
  const duration = durationBySlug(durationSlug);
  if (!target || !duration) return null;
  const content = readContent(target.type === "city" ? target.city.content : target.destination.content);
  if (!durationsFor(content).some((d) => d.slug === duration.slug)) return null;
  return { target, duration, content };
}

const title = (t: Target, d: Duration) => `${targetName(t)} ${d.nights} Nights ${d.days} Days Tour Package`;
const path = (t: Target, d: Duration) =>
  `${tourPackagesUrl(t.type === "city" ? t.city.slug : t.destination.slug)}/${d.slug}`;

const statusOf = (t: Target) => (t.type === "city" ? t.city.contentStatus : t.destination.contentStatus);
const realDurations = async (t: Target, content: ReturnType<typeof readContent>) =>
  indexableDurations(content, await packageNightsFor(t), tourPackagesUrl(t.type === "city" ? t.city.slug : t.destination.slug));

export async function generateMetadata({ params }: PageProps<"/tour-packages/[slug]/[duration]">): Promise<Metadata> {
  const { slug, duration } = await params;
  const r = await resolve(slug, duration);
  if (!r) return {};
  const t = `${title(r.target, r.duration)} (${r.duration.label})`;
  const live = await durationStats(r.target, r.duration.nights);
  const where = targetName(r.target);
  const description = fitDescription([
    `${where} ${r.duration.nights} nights ${r.duration.days} days package: day-by-day plan, stays and what is included.`,
    live.fromPrice ? `From ${formatINR(live.fromPrice)} per person.` : null,
    "Compare up to 3 free quotes from verified local agents.",
    "Compare up to 3 free quotes.",
  ]);
  const indexable = (await realDurations(r.target, r.content)).some((d) => d.slug === r.duration.slug);
  return {
    title: { absolute: fitTitle(t) },
    description,
    alternates: { canonical: path(r.target, r.duration) },
    openGraph: {
      title: t,
      description,
      url: path(r.target, r.duration),
      images: ogImages(t, r.target.type === "city" ? r.target.city.heroImage : null, r.target.destination.heroImage),
    },
    robots: indexable ? robotsFor(statusOf(r.target)) : { index: false, follow: true },
  };
}

export default async function DurationPage({ params }: PageProps<"/tour-packages/[slug]/[duration]">) {
  const { slug, duration } = await params;
  const r = await resolve(slug, duration);
  if (!r) notFound();
  const { target: t, duration: d, content } = r;
  const real = await realDurations(t, content);
  if (!real.some((x) => x.slug === d.slug)) redirectEmptySlice(t);
  if (statusOf(t) !== "READY") redirectDraft(livePackagesPath(t));
  const name = targetName(t);
  const dest = t.destination;
  const all = await getPackagesFor(t);
  const fitting = all.filter((p) => p.durationNights === d.nights);
  const itinerary = content.packages?.itineraries?.find((it) => it.title.startsWith(`${d.days}-day`));
  const places =
    t.type === "city" ? t.city.places.filter((p) => p.kind === "PLACE").map((p) => p.name) : t.type === "circuit"
        ? dest.circuitStops.flatMap((x) => (x.city ? [x.city.name] : x.destination ? [x.destination.name] : []))
        : dest.cities.map((c) => c.name);
  const others = real.filter((o) => o.slug !== d.slug);
  const updated = t.type === "city" ? t.city.updatedAt : dest.updatedAt;

  // Kashmir duration pages open with a direct answer from live listings and
  // the place's own facts (the five-competitor study, 2026-11-15).
  const stats = dest.slug === "kashmir" ? await durationStats(t, d.nights) : null;
  const answer = stats
    ? [
        stats.count > 0 && stats.fromPrice
          ? `${stats.count} ready ${name} ${stats.count === 1 ? "package runs" : "packages run"} ${d.nights} nights ${d.days} days, starting from ${formatINR(stats.fromPrice)} per person.`
          : `${/^(8|11|18)$/.test(String(d.nights)) ? "An" : "A"} ${d.nights} nights ${d.days} days ${name} trip is planned to order by up to 3 verified local agents.`,
        content.idealDuration ? `Most ${name} trips run ${content.idealDuration}.` : null,
        content.bestMonths ? `Best months: ${content.bestMonths}.` : null,
      ]
        .filter(Boolean)
        .join(" ")
    : undefined;

  // Written copy for this length, when there is any (packages.durations).
  const own = content.packages?.durations?.[d.slug];

  const generated = [
    {
      q: `Is ${d.nights} nights enough for ${name}?`,
      a: content.idealDuration
        ? `Most ${name} trips run ${content.idealDuration}. A ${d.nights} nights ${d.days} days plan ${
            d.days < Number((content.idealDuration.match(/\d+/) ?? ["0"])[0]) ? "covers the highlights at a quick pace" : "covers the main sights comfortably"
          }${d.days >= 7 ? ", with time to add nearby places" : ""}.`
        : `It depends on how much you want to see; agents will suggest a plan for ${d.days} days.`,
    },
    {
      q: `What does a ${name} ${d.label} package include?`,
      a: `Usually ${d.nights} nights of hotels with breakfast, a private cab for transfers and sightseeing, and the main entry or permit arrangements. Flights or trains from your city are quoted separately or included on request.`,
    },
    {
      q: `When is the best time for a ${d.nights} nights ${name} trip?`,
      a: content.bestMonths ? `${content.bestMonths}.` : `Ask the agents for the best dates for your plan.`,
    },
  ];
  const ownQs = new Set((own?.faqs ?? []).map((f) => f.q.toLowerCase()));
  // Written depth (data/page-depth) adds its questions after the page's own.
  const faqs = withDepthFaqs(path(t, d), [...(own?.faqs ?? []), ...generated.filter((f) => !ownQs.has(f.q.toLowerCase()))]);

  return (
    <article>
      {t.type === "circuit" && dest.circuitStops[0]?.city && <QuoteTarget slugs={[dest.circuitStops[0].city.destination.slug]} />}
      <JsonLd
        data={webPageSchema({
          path: path(t, d),
          name: title(t, d),
          type: "CollectionPage",
          dateModified: updated,
          about: { "@type": "TouristDestination", name },
        })}
      />
      <PageHero
        crumbs={[
          { name: "Tour Packages", href: tourPackagesUrl() },
          { name: `${name} Tour Packages`, href: tourPackagesUrl(t.type === "city" ? t.city.slug : dest.slug) },
          { name: d.label, href: path(t, d) },
        ]}
        title={title(t, d)}
        subtitle={
          answer ??
          [
            `A ${d.nights} nights ${d.days} days ${name} trip usually covers hotels with breakfast and a private cab, and up to 3 verified local agents customise it for your dates.`,
            content.idealDuration && `Most ${name} trips run ${content.idealDuration}.`,
            content.bestMonths && `Best months: ${content.bestMonths}.`,
          ]
            .filter(Boolean)
            .join(" ")
        }
        updated={updated}
      >
        {others.length > 0 && (
          <div className="mt-5">
            <ChipLinks
              scroll
              links={[d, ...others]
                .sort((a, b) => a.nights - b.nights)
                .map((o) => ({ label: o.label, href: path(t, o), active: o.slug === d.slug }))}
            />
          </div>
        )}
      </PageHero>
      <TwoColumn
        main={
          <>
            <Section title={`${d.nights} Nights ${d.days} Days ${name} ${itinerary ? "Itinerary" : "Plan"}`}>
              {own?.intro && (
                <div className="mb-4">
                  <Prose text={own.intro} />
                </div>
              )}
              {itinerary ? (
                <ol className="space-y-1.5">
                  {itinerary.days.map((day, i) => (
                    <li key={i} className="leading-relaxed text-ink">
                      <span className="font-semibold">Day {i + 1}:</span> {day}
                    </li>
                  ))}
                </ol>
              ) : (
                <Prose
                  text={`${content.packages?.intro ?? content.intro?.split("\n\n")[0] ?? ""}\n\nWith ${d.days} days, plan the first and last days for travel and spend the rest on ${
                    places.slice(0, 5).join(", ") || name
                  }. Agents adjust the order to your arrival point and season.`}
                />
              )}
            </Section>
            <Blocks blocks={own?.blocks} />
            <Section title={`${name} ${d.label} Packages`}>
              <PackageGrid
                packages={fitting}
                emptyText={`No ready-made ${d.label} ${name} packages are listed yet. Share your dates and agents will build one for ${d.days} days.`}
              />
            </Section>
            <PageDepth path={path(t, d)} />
            <Section title={`Plan Your ${name} Trip`}>
              <p className="text-ink">
                See all{" "}
                <Link href={tourPackagesUrl(t.type === "city" ? t.city.slug : dest.slug)} className="font-semibold text-brand hover:underline">
                  {name} tour packages
                </Link>
                {/* Circuits have no travel guide of their own. */}
                {t.type !== "circuit" && (
                  <>
                    {" "}
                    and the{" "}
                    <Link href={guideUrl(dest.slug, t.type === "city" ? t.city.slug : undefined)} className="font-semibold text-brand hover:underline">
                      {name} travel guide
                    </Link>
                  </>
                )}
                .
              </p>
            </Section>
            <Section title={`${name} ${d.label} Package FAQs`}>
              <Faqs faqs={faqs} />
            </Section>
          </>
        }
        side={
          <QuoteBox
            destinationId={(t.type === "circuit" && dest.circuitStops[0]?.city?.destinationId) || dest.id}
            cityId={t.type === "city" ? t.city.id : undefined}
            title={`Get ${d.label} ${name} quotes`}
          />
        }
      />
      {dest.slug === "kashmir" && <KashmirLinks path={`${tourPackagesUrl(slug)}/${d.slug}`} />}
    </article>
  );
}
