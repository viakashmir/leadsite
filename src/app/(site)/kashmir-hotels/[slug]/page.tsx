import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import KashmirLinks from "@/components/KashmirLinks";
import Link from "@/components/SiteLink";
import { ChipLinks, Faqs, PageHero, Prose, QuickFacts, QuoteBox, Section, TwoColumn } from "@/components/location/blocks";
import { kashmirDestinationId } from "@/data/kashmir-faq";
import { HOTELS, HOTELS_CHECKED, HOTELS_PATH, hotelBySlug, hotelTitle, hotelUrl, otherHotels, townInfo } from "@/data/kashmir-hotels";
import { getPost, postUrl } from "@/lib/blog";
import { ogImages } from "@/lib/og";
import { webPageSchema } from "@/lib/schema";
import { fitTitle } from "@/lib/seo-title";
import { SITE_URL } from "@/lib/site";

// No timed rebuilds (see AGENTS.md): the copy lives in code and changes on deploy.
export const revalidate = false;
export function generateStaticParams() {
  if (process.env.SKIP_PRERENDER === "1") return [];
  return HOTELS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kashmir-hotels/[slug]">): Promise<Metadata> {
  const h = hotelBySlug((await params).slug);
  if (!h) return {};
  const title = hotelTitle(h);
  return {
    title: { absolute: fitTitle(title) },
    description: h.desc,
    alternates: { canonical: hotelUrl(h.slug) },
    openGraph: { title, description: h.desc, url: hotelUrl(h.slug), images: ogImages(title) },
  };
}

export default async function HotelPage({ params }: PageProps<"/kashmir-hotels/[slug]">) {
  const h = hotelBySlug((await params).slug);
  if (!h) notFound();
  const kashmirId = await kashmirDestinationId();
  const town = townInfo(h.town);
  const title = hotelTitle(h);
  const path = hotelUrl(h.slug);
  const guides = h.guides.map(getPost).filter((p) => p !== undefined);
  return (
    <article>
      <JsonLd
        data={webPageSchema({
          path,
          name: title,
          description: h.desc,
          dateModified: HOTELS_CHECKED,
          // The hotel this page is about. No rating and no price: we hold neither.
          about: {
            "@type": "Hotel",
            "@id": `${SITE_URL}${path}#hotel`,
            name: h.name,
            address: { "@type": "PostalAddress", streetAddress: h.area, addressLocality: town.name, addressRegion: "Jammu and Kashmir", addressCountry: "IN" },
            ...(h.roomCount && { numberOfRooms: h.roomCount }),
            ...(h.amenities?.length && {
              amenityFeature: h.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
            }),
          },
        })}
      />
      <PageHero
        crumbs={[
          { name: "Kashmir Hotels", href: HOTELS_PATH },
          { name: h.short, href: path },
        ]}
        title={title}
        updated={HOTELS_CHECKED}
      />
      <TwoColumn
        main={
          <>
            <Section title={`${h.short} at a glance`}>
              <Prose text={h.intro} />
              <div className="mt-4">
                <QuickFacts facts={h.facts.map(([label, value]) => ({ label, value }))} />
              </div>
            </Section>
            <Section title="What it is like to stay here">
              <Prose text={h.about.join("\n\n")} />
            </Section>
            <div className="grid gap-x-8 sm:grid-cols-2">
              <Section title="Good reasons to pick it">
                <Bullets items={h.good} />
              </Section>
              <Section title="Think about this first">
                <Bullets items={h.think} />
              </Section>
            </div>
            <Section title="Ask before you pay">
              <Bullets items={h.ask} />
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                We do not print a room rate, because it changes with the date, meal plan and room. Send your dates
                in the quote form and ask for {h.short} by name.
              </p>
            </Section>
            <Section title={`Questions about ${h.short}`}>
              <Faqs faqs={h.faqs} />
            </Section>
            <Section title={`Getting to ${town.name}`}>
              <p className="text-[15px] leading-7 text-ink">{town.reach}</p>
              <div className="mt-3">
                <ChipLinks links={town.links} />
              </div>
            </Section>
            <Section title={`Other hotels in ${town.name}`}>
              <ul className="space-y-2 text-sm">
                {otherHotels(h).map((o) => (
                  <li key={o.slug}>
                    <Link href={hotelUrl(o.slug)} className="font-semibold text-brand hover:underline">
                      {o.short}
                    </Link>{" "}
                    <span className="text-ink-soft">({o.area})</span>
                  </li>
                ))}
              </ul>
              <Link href={`${HOTELS_PATH}#${h.town}`} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
                Compare all {town.name} hotels →
              </Link>
            </Section>
            {guides.length > 0 && (
              <Section title="Useful for this stay">
                <ul className="space-y-1.5 text-sm">
                  {guides.map((p) => (
                    <li key={p.slug}>
                      <Link href={postUrl(p.slug)} className="font-semibold text-brand hover:underline">
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Section>
            )}
            <p className="py-4 text-xs leading-relaxed text-ink-soft">
              This is an independent guide, not the hotel&apos;s own website. Details were checked against brand sites and
              booking listings and can change.
            </p>
          </>
        }
        side={<QuoteBox destinationId={kashmirId} title={`Get a quote with ${h.short}`} />}
      />
      <KashmirLinks path={path} />
    </article>
  );
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-ink">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);
