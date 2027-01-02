import KashmirLinks from "@/components/KashmirLinks";
import { cache } from "react";
import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";
import Link from "@/components/SiteLink";
import Image from "next/image";
import { packagePhoto } from "@/lib/media";
import { notFound, permanentRedirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { quotePlaces } from "@/lib/locations";
import { fitDescription, leadSentences } from "@/lib/search-copy";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import { publicDate, formatINR } from "@/lib/format";
import { EDITORIAL_TEAM, SITE_URL, PHOTO_QUALITY } from "@/lib/site";
import { ORG_ID, webPageSchema } from "@/lib/schema";
import TrustTicks from "@/components/TrustTicks";
import { Faqs, QuickFacts } from "@/components/location/blocks";
import { buildPackageDepth, packageLabel } from "@/lib/package-depth";
import { titleCase } from "@/lib/text";
import { ogImages } from "@/lib/og";
import { tourPackagesUrl } from "@/lib/urls";
import { planPriceBasis, tripPlan } from "@/data/packages/trip-plans";
import { postsForPlace } from "@/lib/topicLinks";

// No timed rebuilds: every timed ISR rebuild is a billed ISR write, and
// crawlers hitting thousands of pages hourly blocked the Vercel account.
// Pages refresh on deploy and on demand (admin edits, new leads, unlocks).
export const revalidate = false;

// cache(): the metadata and the page share one read.
const getPackage = cache(async (slug: string) => {
  // Unpublished packages (e.g. from agents awaiting verification) stay hidden.
  // Only the agent's public name is loaded — never their account row.
  return prisma.package.findFirst({
    where: { slug, published: true },
    include: {
      destination: { omit: { content: true } },
      city: { omit: { content: true } },
      agent: { select: { companyName: true } },
    },
  });
});

export async function generateStaticParams() {
  // Same switch as lib/prerender.ts: render on first visit instead of at build.
  if (process.env.SKIP_PRERENDER === "1") return [];
  const packages = await prisma.package.findMany({ where: { published: true }, select: { slug: true } });
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return {};
  // Google cuts descriptions near 160 characters and summaries run longer, so
  // lead with what people compare: the trip (titles are unique) and its price.
  const description =
    fitDescription([
      `${pkg.title}${pkg.price > 0 ? `, from ${formatINR(pkg.price)} per person` : ""}.`,
      // Written plans: the sentence that sells the route, not the list of nights.
      leadSentences(tripPlan(pkg.slug)?.intro ?? pkg.summary, 100),
      "Day-by-day plan, stays and what is included.",
      "Fully customisable; compare up to 3 free quotes.",
      "Compare up to 3 free quotes.",
    ]) || pkg.summary;

  return {
    title: { absolute: fitTitle(pkg.title) },
    description,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: { title: pkg.title, description, url: `/packages/${pkg.slug}`, images: ogImages(pkg.title, pkg.heroImage) },
  };
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) {
    // A package taken off sale keeps its URL alive: 301 to the packages page
    // of its town or state instead of a 404 (Search Console "Not found").
    const gone = await prisma.package.findFirst({
      where: { slug, published: false },
      select: { destination: { select: { slug: true } }, city: { select: { slug: true, contentStatus: true } } },
    });
    if (gone)
      permanentRedirect(tourPackagesUrl(gone.city?.contentStatus === "READY" ? gone.city.slug : gone.destination.slug));
    notFound();
  }

  const own = await quotePlaces(pkg.destinationId);
  // Circuit destinations are left out of the form list; keep this package's own.
  const formPlaces = own.length ? own : [{ id: pkg.destination.id, slug: pkg.destination.slug, name: pkg.destination.name, cities: [] }];
  const photo = packagePhoto(pkg);
  const tags = pkg.theme.split(",").map((t) => t.trim()).filter(Boolean);
  // Lines are usually "Day 1: ..."; split the label off so it can be styled.
  const itineraryDays = pkg.itinerary
    .split("\n")
    .filter(Boolean)
    .map((line, i) => {
      const m = /^\s*(Days?\s*\d+(?:\s*[-\u2013]\s*\d+)?)\s*[:.]\s*(.*)$/i.exec(line);
      return m ? { label: m[1], text: m[2] } : { label: `Day ${i + 1}`, text: line };
    });

  // Answer-style FAQ built only from this package's own data, so it is always
  // accurate. Search and AI answer engines quote this format directly.
  const place = pkg.city?.name ?? pkg.destination.name;
  const basis = planPriceBasis(pkg.slug);
  const faqs = [
    {
      q: `How much does the ${pkg.title} cost?`,
      a: pkg.price <= 0 ? `We do not print a price for this trip, because it changes with your dates, hotels, group size and starting city. Send your dates once and up to 3 verified agents quote it in writing, free, so you can compare the full cost before paying anything.` : `It starts from ${formatINR(pkg.price)} per person for ${pkg.durationNights} nights and ${pkg.durationDays} days${basis ? `, with ${basis}` : ""}. The final price depends on your dates, hotel category and group size; up to 3 verified agents send you quotes to compare.`,
    },
    {
      q: `How many days do I need for this ${pkg.destination.name} trip?`,
      a: `This plan is ${pkg.durationDays} days and ${pkg.durationNights} nights, based around ${place}. Agents can add or remove days to suit your travel dates.`,
    },
    {
      q: "What does the day-by-day plan cover?",
      a: itineraryDays.map((d) => `${d.label}: ${d.text}`).join(" "),
    },
    ...(tags.length
      ? [{ q: "Who is this package best for?", a: `It suits ${tags.join(", ").toLowerCase()} travellers. Tell the agents about your group and they adjust hotels and pace.` }]
      : []),
  ];
  // Long-form detail for Kashmir packages, built from this package's own route.
  // Its FAQs name the package by its shortest unique label and replace the
  // generic questions above (all but the price), so no two pages share one.
  const siblings =
    pkg.destination.slug === "kashmir"
      ? await prisma.package.findMany({
          where: { published: true, destination: { slug: "kashmir" } },
          select: { slug: true, title: true, durationNights: true, durationDays: true },
        })
      : [];
  const depth = buildPackageDepth(pkg, packageLabel(pkg, siblings));
  if (depth) faqs.splice(1, faqs.length - 1, ...depth.faqs);
  const dayDetail = depth?.days;
  // Written plans link the guides that back them up (visa, weather, routes).
  const guides = tripPlan(pkg.slug) ? postsForPlace({ destination: pkg.destination.slug, city: pkg.city?.slug, limit: 5 }) : [];

  return (
    <article>
      <JsonLd
        data={webPageSchema({
          path: `/packages/${pkg.slug}`,
          name: pkg.title,
          description: pkg.summary,
          dateModified: pkg.updatedAt,
          datePublished: pkg.createdAt,
          breadcrumb: false,
          about: { "@type": "TouristDestination", name: pkg.city?.name ?? pkg.destination.name },
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Packages", item: `${SITE_URL}/packages` },
            { "@type": "ListItem", position: 3, name: pkg.title, item: `${SITE_URL}/packages/${pkg.slug}` },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: pkg.title,
          description: pkg.summary,
          url: `${SITE_URL}/packages/${pkg.slug}`,
          touristType: pkg.theme.split(",").filter(Boolean),
          image: photo ? (photo.startsWith("http") ? photo : `${SITE_URL}${photo}`) : undefined,
          itinerary: {
            "@type": "ItemList",
            numberOfItems: itineraryDays.length,
            itemListElement: itineraryDays.map((d, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: d.label,
              description: d.text,
            })),
          },
          provider: pkg.agent
            ? { "@type": "TravelAgency", name: pkg.agent.companyName }
            : { "@id": ORG_ID },
          // An Offer without a price is invalid: leave it out for "price on request".
          ...(pkg.price > 0 && {
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: pkg.price,
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/packages/${pkg.slug}`,
              description: basis ? `Starting price per person: ${basis}` : "Starting price per person",
            },
          }),
        }}
      />

      {photo && (
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:pt-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-zinc-100 sm:aspect-[21/8]">
            <Image src={photo} alt={pkg.title} fill quality={PHOTO_QUALITY} sizes="(min-width: 1152px) 1120px, 100vw" priority fetchPriority="high" className="object-cover" />
            {tags[0] && (
              <span className="absolute left-3 top-3 rounded-md bg-brand px-2 py-1 text-xs font-semibold text-white">{tags[0]}</span>
            )}
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-5 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]">{pkg.title}</h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">
              {pkg.durationNights}N/{pkg.durationDays}D
            </span>
            <span className="text-ink-soft">
              {pkg.destination.name}
              {pkg.city ? ` · ${pkg.city.name}` : ""}
            </span>
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            Listed by <span className="font-semibold text-ink">{pkg.agent?.companyName ?? EDITORIAL_TEAM}</span>
            <span className="mx-1.5 text-zinc-300">·</span>
            Updated <time dateTime={pkg.updatedAt.toISOString()}>{publicDate(pkg.updatedAt)}</time>
          </p>
          <nav aria-label="Breadcrumb" className="mt-2.5 text-xs text-ink-soft">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-1.5 text-zinc-300">/</span>
            <Link href="/tour-packages" className="hover:text-brand">Tour Packages</Link>
            <span className="mx-1.5 text-zinc-300">/</span>
            <Link href={`/tour-packages/${pkg.destination.slug}`} className="hover:text-brand">{pkg.destination.name}</Link>
          </nav>

          <section className="mt-5 rounded-[14px] bg-[#fdf8f3] p-4 sm:p-6">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">Overview</h2>
            <p className="mt-2 leading-relaxed text-ink">{pkg.summary}</p>
            <TrustTicks className="mt-3" />
          </section>

          {depth && (
            <section className="mt-4">
              <h2 className="mb-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">Key Facts</h2>
              <QuickFacts facts={depth.facts} />
            </section>
          )}

          <section className="mt-4 rounded-[14px] bg-[#fdf8f3] p-4 sm:p-6">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">Day-by-Day Itinerary</h2>
            <ol className="mt-3 space-y-2">
              {itineraryDays.map((day, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-3 text-sm text-ink">
                  <span className="mt-0.5 shrink-0 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    {day.label}
                  </span>
                  <div className="min-w-0 space-y-2 leading-relaxed">
                    <p>{day.text}</p>
                    {dayDetail?.[i]?.detail && (
                      <>
                        <p className="text-ink-soft">{dayDetail[i].detail!.more}</p>
                        {dayDetail[i].detail!.optional && (
                          <p className="text-ink-soft">
                            <span className="font-semibold text-ink">Optional: </span>
                            {dayDetail[i].detail!.optional}
                          </p>
                        )}
                      </>
                    )}
                    {dayDetail?.[i]?.bed && <p className="text-xs font-semibold text-ink-soft">Overnight: {dayDetail[i].bed}</p>}
                    {dayDetail?.[i]?.sleep && dayDetail[i].sleep !== "home" && (
                      <p className="text-xs font-semibold text-ink-soft">
                        Overnight: {dayDetail[i].sleep === "houseboat" ? "Houseboat on the lake" : titleCase(dayDetail[i].sleep!)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {depth?.sections.map((s) => (
            <section key={s.h} className="mt-4 rounded-[14px] bg-[#fdf8f3] p-4 sm:p-6">
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{titleCase(s.h)}</h2>
              <div className="mt-2 space-y-2.5 leading-relaxed text-ink">
                {s.p?.map((t, j) => <p key={j}>{t}</p>)}
                {s.list && (
                  <ul className="list-disc space-y-1.5 pl-5">
                    {s.list.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <section className="mt-4">
            <h2 className="mb-3 text-xl font-bold tracking-tight text-ink sm:text-2xl">Questions About This Package</h2>
            <Faqs faqs={faqs} />
          </section>

          {guides.length > 0 && (
            <section className="mt-5">
              <h2 className="mb-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">Guides for This Trip</h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <Link href={tourPackagesUrl(pkg.city?.slug ?? pkg.destination.slug)} className="font-semibold text-brand hover:underline">
                    {pkg.city?.name ?? pkg.destination.name} tour packages
                  </Link>
                </li>
                {guides.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="font-semibold text-brand hover:underline">{g.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-ink">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {pkg.agent && (
            <p className="mt-5 text-xs text-ink-soft">This package is listed by {pkg.agent.companyName}.</p>
          )}
        </div>

        <div id="get-quotes" className="scroll-mt-20 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto">
          <div className="mb-2.5 flex items-center justify-between gap-3 rounded-[14px] bg-zinc-50 px-4 py-2.5">
            <p className="text-ink">
              {pkg.price > 0 ? (
                <>
                  <span className="block text-[11px] text-ink-soft">Starting price</span>
                  <span className="text-xl font-bold">{formatINR(pkg.price)}</span>{" "}
                  <span className="text-xs text-ink-soft">/ person</span>
                  {basis && <span className="mt-0.5 block text-[11px] leading-snug text-ink-soft">{basis}</span>}
                </>
              ) : (
                <>
                  <span className="block text-[11px] text-ink-soft">Price on request</span>
                  <span className="text-base font-bold">Up to 3 free quotes</span>
                </>
              )}
            </p>
            <p className="text-right text-xs text-ink-soft">
              <span className="block font-semibold text-ink">
                {pkg.durationNights}N/{pkg.durationDays}D
              </span>
              {pkg.destination.name}
            </p>
          </div>
          <EnquiryForm
            destinations={formPlaces}
            defaultDestinationId={pkg.destinationId}
            defaultCityId={pkg.cityId ?? undefined}
            sourcePackageId={pkg.id}
            dense
            title="Get a Custom Quote for this Package"
          />
        </div>
      </div>
      {pkg.destination.slug === "kashmir" && <KashmirLinks />}
    </article>
  );
}
