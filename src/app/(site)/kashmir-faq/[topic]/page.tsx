import KashmirLinks from "@/components/KashmirLinks";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import HubFaqList from "@/components/location/HubFaqList";
import { ChipLinks, PageHero, Prose, QuoteBox, Section, TwoColumn } from "@/components/location/blocks";
import { HUB_PATH, HUB_TOPICS, faqCount, kashmirDestinationId, topicBySlug, topicUrl } from "@/data/kashmir-faq";
import { webPageSchema } from "@/lib/schema";
import { ogImages } from "@/lib/og";
import { fitTitle } from "@/lib/seo-title";

// No timed rebuilds (see AGENTS.md): the copy lives in code and changes on deploy.
export const revalidate = false;
// Built at deploy unless the build skips prerendering (Hostinger's low-memory
// build sets SKIP_PRERENDER=1); then each topic renders on its first visit.
// Unknown topics 404 through notFound() below.
export function generateStaticParams() {
  if (process.env.SKIP_PRERENDER === "1") return [];
  return HUB_TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kashmir-faq/[topic]">): Promise<Metadata> {
  const { topic } = await params;
  const t = topicBySlug(topic);
  if (!t) return {};
  return {
    title: { absolute: fitTitle(t.title) },
    description: t.description,
    alternates: { canonical: topicUrl(t.slug) },
    openGraph: { title: t.title, description: t.description, url: topicUrl(t.slug), images: ogImages(t.title) },
  };
}

export default async function HubTopicPage({ params }: PageProps<"/kashmir-faq/[topic]">) {
  const { topic } = await params;
  const t = topicBySlug(topic);
  if (!t) notFound();
  const kashmirId = await kashmirDestinationId();
  const all = t.groups.flatMap((g) => g.faqs);
  return (
    <article>
      <JsonLd data={webPageSchema({ path: topicUrl(t.slug), name: t.title, description: t.description, type: "WebPage" })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero
        crumbs={[
          { name: "Kashmir Travel FAQs", href: HUB_PATH },
          { name: t.short, href: topicUrl(t.slug) },
        ]}
        title={t.title}
        subtitle={`${all.length} questions travellers ask, answered briefly, with a link to the full guide for each.`}
      >
        <div className="mt-5">
          <ChipLinks
            scroll
            links={HUB_TOPICS.map((o) => ({ label: o.short, href: topicUrl(o.slug), active: o.slug === t.slug }))}
          />
        </div>
      </PageHero>
      <TwoColumn
        main={
          <>
            <Section title={`${t.short}: the short answer`}>
              <Prose text={t.intro.join("\n\n")} />
              <ul className="mt-4 grid gap-1.5 text-sm sm:grid-cols-2">
                {t.groups.map((g) => (
                  <li key={g.h}>
                    <a href={`#${anchor(g.h)}`} className="text-brand hover:underline">
                      {g.h}
                    </a>{" "}
                    <span className="text-ink-soft">({g.faqs.length})</span>
                  </li>
                ))}
              </ul>
            </Section>
            {t.groups.map((g) => (
              <Section key={g.h} id={anchor(g.h)} title={g.h}>
                {g.intro && (
                  <div className="mb-3">
                    <Prose text={g.intro} />
                  </div>
                )}
                <HubFaqList faqs={g.faqs} />
              </Section>
            ))}
            <Section title="More Kashmir questions">
              <ul className="space-y-1.5 text-sm">
                {HUB_TOPICS.filter((o) => o.slug !== t.slug).map((o) => (
                  <li key={o.slug}>
                    <Link href={topicUrl(o.slug)} className="font-semibold text-brand hover:underline">
                      {o.short}
                    </Link>{" "}
                    <span className="text-ink-soft">({faqCount(o)} questions)</span>
                  </li>
                ))}
              </ul>
            </Section>
          </>
        }
        side={<QuoteBox destinationId={kashmirId} title="Get Kashmir quotes from up to 3 agents" />}
      />
      <KashmirLinks />
    </article>
  );
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
