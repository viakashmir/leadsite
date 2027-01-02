import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import KashmirLinks from "@/components/KashmirLinks";
import Link from "@/components/SiteLink";
import { ChipLinks, Faqs, PageHero, QuoteBox, Section, TwoColumn } from "@/components/location/blocks";
import { kashmirDestinationId } from "@/data/kashmir-faq";
import { HOTELS, HOTELS_CHECKED, HOTELS_PATH, HOTEL_TOWNS, hotelBySlug, hotelUrl, hotelsIn } from "@/data/kashmir-hotels";
import { ogImages } from "@/lib/og";
import { webPageSchema } from "@/lib/schema";
import { fitTitle } from "@/lib/seo-title";
import { SITE_URL } from "@/lib/site";

export const revalidate = false;

const title = `Kashmir Hotels Compared: ${HOTELS.length} Stays by Town`;
const description = `Compare ${HOTELS.length} hotels in Srinagar, Gulmarg, Pahalgam and Sonamarg: rooms, exact area, pools, distance to the Gondola or Dal Lake, and who each one suits.`;

export const metadata: Metadata = {
  title: { absolute: fitTitle(title) },
  description,
  alternates: { canonical: HOTELS_PATH },
  openGraph: { title, description, url: HOTELS_PATH, images: ogImages(title) },
};

// Short lists by need. Each hotel is here because of a fact on its own page.
const PICKS: { need: string; slugs: string[] }[] = [
  { need: "Indoor pool, usable in winter", slugs: ["khyber-himalayan-resort-gulmarg", "ramada-encore-rajbagh-srinagar", "radisson-collection-riverfront-srinagar"] },
  { need: "Five minutes or less to the Gondola on foot", slugs: ["hotel-hilltop-gulmarg", "kolahoi-green-heights-gulmarg", "hotel-alpine-ridge-gulmarg"] },
  { need: "Dal Lake a minute away", slugs: ["the-vintage-srinagar", "hotel-grand-boulevard-srinagar"] },
  { need: "A lift, for parents who avoid stairs", slugs: ["royal-grandiose-pahalgam", "hotel-grand-boulevard-srinagar", "four-points-by-sheraton-srinagar", "hotel-solar-residency-srinagar"] },
  { need: "A cottage for the whole family", slugs: ["welcomhotel-pine-n-peak-pahalgam", "the-hermitage-pahalgam", "rah-bagh-by-the-orchard-srinagar"] },
  { need: "An early flight the next day", slugs: ["sarovar-portico-srinagar"] },
  { need: "Rafting from the door", slugs: ["white-water-resorts-pahalgam", "eden-resorts-spa-pahalgam"] },
  { need: "Real heritage", slugs: ["the-lalit-grand-palace-srinagar"] },
];

const FAQS = [
  { q: "Which is the best hotel in Gulmarg near the Gondola?", a: "For luxury, The Khyber, about 450 metres away with a heated indoor pool. On a smaller budget, Hotel Hilltop is about 300 metres away and Kolahoi Green Heights is three to four minutes on foot." },
  { q: "Which Kashmir hotels have a swimming pool?", a: "The Khyber in Gulmarg and Ramada Encore in Srinagar have indoor pools, and Radisson Collection Riverfront lists both indoor and outdoor ones. Taj Dal View, Rah Bagh, Radisson Hotel Srinagar, Hotel Snowland and Eden Resorts have outdoor pools, which are for the warm months." },
  { q: "Which area of Srinagar is best for a hotel?", a: "The Boulevard or Gagribal for a first visit, because Dal Lake is on foot. Rajbagh suits cafes and shopping, Nishat and Harwan suit quiet, and Humhama is best only before an early flight." },
  { q: "Should I stay in Sonamarg or visit for the day?", a: "A day trip from Srinagar is enough for most people. Stay a night if you want the meadow without crowds or are driving on to Kargil. In winter, check that the road is open first." },
  { q: "Why are there no room rates on these pages?", a: "Hotel rates in Kashmir move with the month, the weekday and the meal plan, and an old number would mislead you. Send your dates and the hotel name in the quote form to get a current price." },
  { q: "How many nights should I spend in each town?", a: "A common five-night split is two in Srinagar, one or two in Gulmarg and the rest in Pahalgam. Changing hotel every day is tiring with children or parents." },
];

export default async function KashmirHotelsHub() {
  const kashmirId = await kashmirDestinationId();
  return (
    <article>
      <JsonLd data={webPageSchema({ path: HOTELS_PATH, name: title, description, type: "CollectionPage", dateModified: HOTELS_CHECKED })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: HOTELS.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: `${SITE_URL}${hotelUrl(h.slug)}` })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Kashmir Hotels", href: HOTELS_PATH }]}
        title={title}
        subtitle="Where each hotel really is, how big it is, and who it suits. Facts only, with the doubtful ones marked."
        updated={HOTELS_CHECKED}
      >
        <nav aria-label="Towns" className="mt-4 flex flex-wrap gap-2">
          {HOTEL_TOWNS.map((t) => (
            <a key={t.slug} href={`#${t.slug}`} className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[13px] font-medium text-ink hover:text-brand">
              {t.name} ({hotelsIn(t.slug).length})
            </a>
          ))}
        </nav>
      </PageHero>
      <TwoColumn
        main={
          <>
            <Section title="Start with what you need">
              <dl className="divide-y divide-zinc-200 text-[15px]">
                {PICKS.map((p) => (
                  <div key={p.need} className="py-2.5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-ink">{p.need}</dt>
                    <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 sm:mt-0">
                      {p.slugs.map((s) => (
                        <Link key={s} href={hotelUrl(s)} className="text-brand hover:underline">
                          {hotelBySlug(s)!.short}
                        </Link>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>
            {HOTEL_TOWNS.map((t) => (
              <Section key={t.slug} id={t.slug} title={`Hotels in ${t.name}`}>
                <p className="text-[15px] leading-7 text-ink">{t.intro}</p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[34rem] text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-300 text-xs text-ink-soft">
                        <th scope="col" className="py-2 pr-3 font-semibold">Hotel</th>
                        <th scope="col" className="py-2 pr-3 font-semibold">Area</th>
                        <th scope="col" className="py-2 pr-3 font-semibold">Rooms</th>
                        <th scope="col" className="py-2 font-semibold">Best for</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 align-top text-ink">
                      {hotelsIn(t.slug).map((h) => (
                        <tr key={h.slug}>
                          <th scope="row" className="py-2.5 pr-3 font-semibold">
                            <Link href={hotelUrl(h.slug)} className="text-brand hover:underline">
                              {h.short}
                            </Link>
                          </th>
                          <td className="py-2.5 pr-3">{h.area}</td>
                          <td className="py-2.5 pr-3">{h.rooms ?? "Not confirmed"}</td>
                          <td className="py-2.5">{h.bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4">
                  <ChipLinks links={t.links} />
                </div>
              </Section>
            ))}
            <Section title="Kashmir hotel questions">
              <Faqs faqs={FAQS} />
            </Section>
            <p className="py-4 text-xs leading-relaxed text-ink-soft">
              This is an independent guide. Tavel Package is not the website of any hotel listed. Details were checked
              against brand sites and booking listings and can change.
            </p>
          </>
        }
        side={<QuoteBox destinationId={kashmirId} title="Get Kashmir quotes from up to 3 agents" />}
      />
      <KashmirLinks path={HOTELS_PATH} />
    </article>
  );
}
