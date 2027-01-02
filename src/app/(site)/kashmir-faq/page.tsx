import KashmirLinks from "@/components/KashmirLinks";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import JsonLd from "@/components/JsonLd";
import HubFaqList from "@/components/location/HubFaqList";
import { PageHero, QuoteBox, Section, TwoColumn } from "@/components/location/blocks";
import { HUB_INDEX_FAQS, HUB_PATH, HUB_TOPICS, faqCount, kashmirDestinationId, topicUrl } from "@/data/kashmir-faq";
import { webPageSchema } from "@/lib/schema";
import { ogImages } from "@/lib/og";
import { fitTitle } from "@/lib/seo-title";

export const revalidate = false;

const title = "Kashmir Travel FAQs: Every Question Before You Go";
const description =
  "Kashmir travel questions answered by topic: packages, honeymoon, best time, hotels and houseboats, cabs, Gulmarg and Pahalgam, safety, food, and getting there.";

export const metadata: Metadata = {
  title: { absolute: fitTitle(title) },
  description,
  alternates: { canonical: HUB_PATH },
  openGraph: { title, description, url: HUB_PATH, images: ogImages(title) },
};

export default async function KashmirFaqHub() {
  const kashmirId = await kashmirDestinationId();
  const total = HUB_TOPICS.reduce((n, t) => n + faqCount(t), 0);
  return (
    <article>
      <JsonLd data={webPageSchema({ path: HUB_PATH, name: title, description, type: "CollectionPage" })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HUB_INDEX_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Kashmir Travel FAQs", href: HUB_PATH }]}
        title={title}
        subtitle={`${total} questions in ${HUB_TOPICS.length} topics, each answered in a few lines with a link to the guide that has the detail.`}
      />
      <TwoColumn
        main={
          <>
            <Section title="How to use these FAQs">
              <p className="text-[15px] leading-7 text-ink">
                Pick the topic closest to your question. Each answer is short and direct; where a topic needs more than a
                few lines, the answer links to the full guide. Nothing here quotes fixed prices, because Kashmir rates
                change by season and by hotel: for a price on your dates, ask agents for quotes.
              </p>
            </Section>
            {HUB_TOPICS.map((t) => (
              <Section key={t.slug} title={t.short}>
                <p className="text-sm leading-relaxed text-ink-soft">{t.description}</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {t.groups.slice(0, 4).map((g) => (
                    <li key={g.h} className="text-ink">
                      {g.faqs[0].q}
                    </li>
                  ))}
                </ul>
                <Link href={topicUrl(t.slug)} className="mt-2 inline-block text-sm font-semibold text-brand hover:underline">
                  All {faqCount(t)} {t.short.toLowerCase()} questions →
                </Link>
              </Section>
            ))}
            <Section title="Questions about these FAQs and where to look">
              <HubFaqList faqs={HUB_INDEX_FAQS} />
            </Section>
          </>
        }
        side={<QuoteBox destinationId={kashmirId} title="Get Kashmir quotes from up to 3 agents" />}
      />
      <KashmirLinks />
    </article>
  );
}
