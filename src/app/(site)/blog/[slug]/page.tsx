import KashmirLinks from "@/components/KashmirLinks";
import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo-title";
import { publicDate } from "@/lib/format";
import PlaceNotice from "@/components/PlaceNotice";
import Link from "@/components/SiteLink";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { sharedQuery } from "@/lib/shared-cache";
import JsonLd from "@/components/JsonLd";
import QuoteButton, { QuoteTarget } from "@/components/QuoteButton";
import TrustTicks from "@/components/TrustTicks";
import { packagesForGuide, resolveTarget } from "@/lib/locations";
import { formatINR } from "@/lib/format";
import { Breadcrumbs, Byline, ChipLinks, DayList, Faqs, PackageGrid, QuoteBox, Section, TwoColumn } from "@/components/location/blocks";
import { isPhoto } from "@/lib/media";
import { absoluteUrl, PHOTO_QUALITY } from "@/lib/site";
import { webPageSchema } from "@/lib/schema";
import { guideUrl, themeUrl, tourPackagesUrl } from "@/lib/urls";
import { HOTELS_PATH, hotelUrl, hotelsForGuide } from "@/data/kashmir-hotels";
import { BLOG_PATH, CATEGORY_THEME, getPost, isWinterPost, metaTitle, postUrl, readMinutes, relatedPosts, yatraHubs } from "@/lib/blog";
import { createLinker, entitiesFor } from "@/lib/entityLinks";
import { ogImages } from "@/lib/og";
import { tableRows } from "@/lib/questionHeadings";
import { onlyIndexable } from "@/lib/indexable";
import { prerenderParams } from "@/lib/prerender";

// No timed rebuilds: every timed ISR rebuild is a billed ISR write, and
// crawlers hitting thousands of pages hourly blocked the Vercel account.
// Pages refresh on deploy and on demand (admin edits, new leads, unlocks).
export const revalidate = false;

// Every sitemap URL is prerendered at build (see lib/prerender.ts).
export async function generateStaticParams() {
  return prerenderParams(([root, slug, ...rest]) => (root === "blog" && slug && rest.length === 0 ? { slug } : null));
}

// Jump links shown before "Show all sections" in the contents box.
const TOC_VISIBLE = 8;

const anchor = (h: string) =>
  h
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const placeFor = sharedQuery("post-place", async (destinationSlug: string, citySlug: string) => {
  const [destination, city, towns] = await Promise.all([
    prisma.destination.findUnique({
      where: { slug: destinationSlug },
      select: { id: true, slug: true, name: true, heroImage: true, contentStatus: true },
    }),
    citySlug
      ? prisma.city.findFirst({
          where: { slug: citySlug },
          select: { id: true, slug: true, name: true, heroImage: true, contentStatus: true },
        })
      : null,
    prisma.city.findMany({ where: { destination: { slug: destinationSlug } }, select: { name: true } }),
  ]);
  return { destination, city, towns };
});

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = postUrl(post.slug);
  const title = fitTitle(metaTitle(post));
  const { destination, city } = await placeFor(post.destination, post.city ?? "");
  return {
    // Absolute: the keyword-led title uses the full width Google shows, without the site suffix.
    title: { absolute: title },
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title,
      description: post.description,
      url: path,
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      images: ogImages(post.title, city?.heroImage, destination?.heroImage),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { destination, city, towns } = await placeFor(post.destination, post.city ?? "");
  // The place the post is about: its town only when the post names that town
  // and no other, so a Kashmir-wide guide tagged with Srinagar says "Kashmir"
  // and "Gulmarg vs Pahalgam vs Sonamarg" is not filed under one of them.
  const named = ` ${post.title} ${post.slug.replace(/-/g, " ")} `.toLowerCase();
  const townsNamed = towns.filter((c) => named.includes(` ${c.name.toLowerCase()}`)).length;
  const placeName =
    city && named.includes(` ${city.name.toLowerCase()}`) && townsNamed <= 1
      ? city.name
      : (destination?.name ?? city?.name ?? post.destination);
  const photo = [city?.heroImage, destination?.heroImage].find((src) => isPhoto(src)) ?? null;
  const published = new Date(`${post.date}T00:00:00+05:30`);
  const modified = post.updated ? new Date(`${post.updated}T00:00:00+05:30`) : published;
  const minutes = readMinutes(post);
  const related = relatedPosts(post, 6);
  const hotels = hotelsForGuide(post.slug);
  const theme = CATEGORY_THEME[post.category];
  const target = post.packages ? await resolveTarget(post.destination) : null;
  const live = target && post.packages ? await packagesForGuide(target, post.packages) : null;
  const people = post.packages?.people;

  const moneyLinks = await onlyIndexable([
    ...(post.destination === "uttarakhand" ? yatraHubs(post.slug).map((h) => ({ label: `${h.name} packages`, href: tourPackagesUrl(h.slug) })) : []),
    ...(city ? [{ label: `${city.name} tour packages`, href: tourPackagesUrl(city.slug) }] : []),
    ...(destination ? [{ label: `${destination.name} tour packages`, href: tourPackagesUrl(destination.slug) }] : []),
    ...(destination && theme
      ? [{ label: `${destination.name} ${post.category.toLowerCase()} packages`, href: themeUrl(theme, destination.slug) }]
      : []),
    ...(destination && isWinterPost(post)
      ? [{ label: `${destination.name} winter packages`, href: themeUrl("winter-tour-packages", destination.slug) }]
      : []),
    ...(destination ? [{ label: `${destination.name} travel guide`, href: guideUrl(destination.slug, city?.slug) }] : []),
  ]);

  // Topic cluster, spoke to hub: the article sits under its place's guide in
  // the breadcrumb, and the first mention of each place links to its guide.
  const destinationGuide = destination?.contentStatus === "READY" ? guideUrl(destination.slug) : null;
  const cityGuide = destination && city?.contentStatus === "READY" ? guideUrl(destination.slug, city.slug) : null;
  const subjectGuide = city && placeName === city.name ? (cityGuide ?? destinationGuide) : destinationGuide;
  const crumbs = [
    ...(destination && destinationGuide ? [{ name: `${destination.name} Travel Guide`, href: destinationGuide }] : [{ name: "Travel Blog", href: BLOG_PATH }]),
    ...(city && cityGuide ? [{ name: city.name, href: cityGuide }] : []),
    { name: post.title, href: postUrl(post.slug) },
  ];
  const linker = createLinker(await entitiesFor(post.destination));
  const tables = post.destination === "kashmir";
  const intro = linker.link(post.intro);
  const body = (
    <>
    {post.sections.map((s, i) => (
      <div key={s.h}>
        <Section id={anchor(s.h)} title={s.h} tint={s.days ? "warm" : undefined}>
          <div className="space-y-3 leading-relaxed text-ink">
            {s.p?.map((para, j) => <p key={j}>{linker.link(para)}</p>)}
            {s.list && (tables ? tableRows(s.list) : null) ? (
              <div className="overflow-x-auto rounded-xl border border-zinc-200">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {tableRows(s.list)!.map(([label, value], k) => (
                      <tr key={k} className="border-b border-zinc-200 last:border-0">
                        <th scope="row" className="w-1/3 bg-zinc-50 px-3 py-2 align-top font-semibold text-ink">
                          {label}
                        </th>
                        <td className="px-3 py-2 align-top text-ink">{linker.link(value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : s.list && (
              <ul className="list-disc space-y-1.5 pl-5">
                {s.list.map((item, j) => (
                  <li key={j}>{linker.link(item)}</li>
                ))}
              </ul>
            )}
            {s.days && <DayList days={s.days} />}
          </div>
        </Section>
        {i === 1 && (
          <aside className="my-4 flex flex-col gap-3 rounded-[14px] bg-brand p-5 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-bold leading-snug">Want this {placeName} trip planned for you?</p>
              <p className="mt-1 text-sm text-white/80">
                Share your dates and budget once. Up to 3 verified local agents send customised quotes.
              </p>
            </div>
            <QuoteButton className="shrink-0 rounded-lg bg-white px-5 py-2.5 text-center text-sm font-semibold text-brand hover:bg-zinc-100">
              Get Free Quotes
            </QuoteButton>
          </aside>
        )}
      </div>
    ))}
    </>
  );
  const mentions = linker.linked().map((e) => ({ "@type": e.type, name: e.name, url: absoluteUrl(e.href) }));

  return (
    <article>
      <JsonLd
        data={webPageSchema({
          path: postUrl(post.slug),
          name: post.title,
          description: post.description,
          type: "Article",
          datePublished: published,
          dateModified: modified,
          image: photo ? absoluteUrl(photo) : undefined,
          about: {
            "@type": "TouristDestination",
            name: placeName,
            ...(subjectGuide && { url: absoluteUrl(subjectGuide) }),
          },
          ...(mentions.length > 0 && { mentions }),
        })}
      />
      <QuoteTarget slugs={(city && placeName === city.name ? [city.slug, post.destination] : [post.destination]).filter(Boolean)} />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-1 pt-4 sm:pt-6">
          <Breadcrumbs items={crumbs} />
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <Link
              href={`${BLOG_PATH}#${anchor(post.category)}`}
              className="rounded-md bg-brand px-2 py-0.5 font-semibold text-white hover:bg-brand-dark"
            >
              {post.category}
            </Link>
            <span className="text-ink-soft">{minutes} min read</span>
          </div>
          <h1 className="mt-2 max-w-4xl font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[30px]">
            {post.title}
          </h1>
          <Byline updated={modified} />
        </div>
      </section>
      <PlaceNotice path={postUrl(post.slug)} text={post.destination === "kashmir" ? JSON.stringify([post.intro, post.sections, post.faqs]) : undefined} />

      <TwoColumn
        main={
          <>
            {photo && (
              <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-[14px] bg-zinc-100">
                <Image src={photo} alt={placeName} fill priority fetchPriority="high" quality={PHOTO_QUALITY} sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
              </div>
            )}
            <p className="text-[17px] leading-relaxed text-ink">{intro}</p>
            {post.keyFacts && (
              <section aria-labelledby="key-facts" className="mt-5 overflow-hidden rounded-[14px] border border-zinc-200">
                <h2 id="key-facts" className="bg-zinc-50 px-4 py-2.5 text-sm font-bold text-ink">
                  Key facts
                </h2>
                <table className="w-full text-left text-sm">
                  <tbody>
                    {post.keyFacts.map((k) => (
                      <tr key={k.label} className="border-t border-zinc-200 align-top">
                        <th scope="row" className="w-2/5 px-4 py-2.5 font-semibold text-ink sm:w-1/3">
                          {k.label}
                        </th>
                        <td className="px-4 py-2.5 leading-relaxed text-ink">{k.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {post.checked && (
                  <p className="border-t border-zinc-200 px-4 py-2 text-xs text-ink-soft">
                    Facts last checked on <time dateTime={post.checked}>{publicDate(post.checked)}</time>
                  </p>
                )}
              </section>
            )}

            {live && destination && (
              <Section title={people ? `Live ${destination.name} package prices for ${people} persons` : `Live ${destination.name} packages for this trip`}>
                <p className="mb-4 leading-relaxed text-ink">
                  {live.count} matching {live.count === 1 ? "package starts" : "packages start"} from {formatINR(live.from)} per person
                  {people ? `, or ${formatINR(live.from * people)} for ${people} persons at the same rate` : ""}. The middle price is{" "}
                  {formatINR(live.median)} per person. Prices cover the land part of the trip, with two people sharing a room.
                </p>
                <PackageGrid compact packages={live.packages} emptyText="" />
              </Section>
            )}

            {/* Long guides have 30+ sections: show the first few and fold the
                rest into a native <details>, so the article starts sooner while
                every jump link stays in the HTML for readers and crawlers. */}
            <nav aria-label="In this guide" className="mt-5 rounded-[14px] bg-zinc-50 p-4">
              <p className="text-sm font-bold text-ink">In this guide</p>
              <ol className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {post.sections.slice(0, TOC_VISIBLE).map((s) => (
                  <li key={s.h}>
                    <a href={`#${anchor(s.h)}`} className="text-ink-soft hover:text-brand">
                      {s.h}
                    </a>
                  </li>
                ))}
              </ol>
              {post.sections.length > TOC_VISIBLE && (
                <details className="group mt-2 text-sm">
                  <summary className="cursor-pointer list-none font-semibold text-brand hover:underline [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Show all {post.sections.length} sections</span>
                    <span className="hidden group-open:inline">Show fewer</span>
                  </summary>
                  <ol start={TOC_VISIBLE + 1} className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                    {post.sections.slice(TOC_VISIBLE).map((s) => (
                      <li key={s.h}>
                        <a href={`#${anchor(s.h)}`} className="text-ink-soft hover:text-brand">
                          {s.h}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
            </nav>

            {body}
            {hotels.length > 0 && (
              <Section title="Hotels in detail">
                <ChipLinks links={hotels.map((h) => ({ label: h.short, href: hotelUrl(h.slug) }))} />
                <Link href={HOTELS_PATH} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
                  Compare all Kashmir hotels →
                </Link>
              </Section>
            )}
            {post.faqs.length > 0 && (
              <Section title={`${placeName} trip FAQs`}>
                <Faqs faqs={post.faqs} />
              </Section>
            )}
            {post.sources && (
              <Section title="Sources">
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-soft">
                  {post.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <section className="my-5 rounded-[14px] bg-[#fdf8f3] p-5 sm:p-6">
              <h2 className="text-xl font-bold tracking-tight text-ink">Ready to plan your {placeName} trip?</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Tell us your dates, group size and hotel category. Verified agents who run {placeName} trips send
                customised itineraries with prices, and you book only if you like one.
              </p>
              <TrustTicks className="mt-3" />
              <QuoteButton className="mt-4 inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
                Get Free Quotes
              </QuoteButton>
              {moneyLinks.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold text-ink">Compare packages</p>
                  <ChipLinks links={moneyLinks} />
                </div>
              )}
            </section>

            {related.length > 0 && (
              <Section title={`More ${placeName} travel guides`}>
                <ul className="grid gap-3 sm:grid-cols-3">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={postUrl(r.slug)}
                        className="block h-full rounded-xl border border-zinc-200 p-3.5 transition hover:border-zinc-300 hover:shadow-sm"
                      >
                        <span className="text-xs font-semibold text-brand">{r.category}</span>
                        <span className="mt-1 block font-semibold leading-snug text-ink">{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </>
        }
        side={
          <QuoteBox
            destinationId={destination?.id}
            cityId={city?.id}
            title={`Get ${placeName} quotes from verified agents`}
          />
        }
      />
      {(post.destination === "kashmir" || post.slug === "srinagar-to-kargil-taxi") && <KashmirLinks path={postUrl(post.slug)} />}
    </article>
  );
}
