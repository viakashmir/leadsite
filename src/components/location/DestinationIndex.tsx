import Link from "@/components/SiteLink";
import { ChipLinks, Faqs, PageHero, QuoteBox, Section, TwoColumn, type Crumb } from "@/components/location/blocks";
import { THEMES } from "@/data/locations";
import { HUB_FAQS } from "@/data/hub-faqs";
import PageDepth from "@/components/location/PageDepth";
import { withDepthFaqs } from "@/data/page-depth";
import { THEME_HUBS } from "@/data/theme-hubs";
import JsonLd from "@/components/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { getCircuits, getDestinationsByZone } from "@/lib/locations";
import { themeUrl, tourPackagesUrl } from "@/lib/urls";
import { linkableTest } from "@/lib/indexable";

// Zone-by-zone list of destinations. Used by /tour-packages, /tour-packages/india,
// /tour-packages/international and the theme indexes (/honeymoon-packages...).
export default async function DestinationIndex({
  crumbs,
  title,
  subtitle,
  scope,
  linkFor = (slug) => tourPackagesUrl(slug),
  showThemes = true,
  only,
}: {
  crumbs: Crumb[];
  title: string;
  subtitle: string;
  scope?: "india" | "international";
  linkFor?: (slug: string) => string;
  showThemes?: boolean;
  // When set, list only these slugs (theme indexes: slices that are real pages).
  only?: Set<string>;
}) {
  const pagePath = crumbs[crumbs.length - 1].href;
  // Trip-type pages open with a written answer and a comparison table.
  const hub = THEME_HUBS[pagePath.slice(1)];
  const faqs = withDepthFaqs(pagePath, [...(hub?.faqs ?? []), ...(HUB_FAQS[pagePath] ?? [])]);
  const [zones, circuits] = await Promise.all([getDestinationsByZone(), getCircuits()]);
  // Only destinations whose page is indexable (noindex pages are never linked).
  const linkable = await linkableTest();
  const shownZones = (scope ? zones.filter((z) => z.scope === scope) : zones)
    .map((z) => ({ ...z, destinations: z.destinations.filter((d) => (!only || only.has(d.slug)) && linkable(linkFor(d.slug))) }))
    .filter((z) => z.destinations.length > 0);
  const shownCircuits = circuits.filter(
    (c) => (!scope || (scope === "international") === c.isInternational) && (!only || only.has(c.slug)),
  );

  return (
    <div>
      <JsonLd
        data={webPageSchema({ path: crumbs[crumbs.length - 1].href, name: title, description: subtitle, type: "CollectionPage" })}
      />
      <PageHero crumbs={crumbs} title={title} subtitle={hub?.answer ?? subtitle}>
        {!scope && (
          <div className="mt-5 flex flex-wrap gap-2">
            <ChipLinks
              links={[
                { label: "India", href: tourPackagesUrl("india") },
                { label: "International", href: tourPackagesUrl("international") },
              ]}
            />
          </div>
        )}
      </PageHero>
      <TwoColumn
        main={
          <>
            {hub && (
              <Section title={`Which place is best for ${title.toLowerCase().replace(/ (tour )?packages$/, "")} trips?`}>
                <div className="overflow-x-auto rounded-xl border border-zinc-200">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="bg-zinc-50 text-xs text-ink-soft">
                      <tr>
                        {["Place", "Best for", "Best months", "Days"].map((h) => (
                          <th key={h} scope="col" className="px-3 py-2.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 text-ink">
                      {hub.picks.map((pick) => (
                        <tr key={pick.slug}>
                          <th scope="row" className="px-3 py-2.5 font-semibold">
                            {linkable(tourPackagesUrl(pick.slug)) ? (
                              <Link href={tourPackagesUrl(pick.slug)} className="text-brand hover:underline">
                                {pick.name}
                              </Link>
                            ) : (
                              pick.name
                            )}
                          </th>
                          <td className="px-3 py-2.5">{pick.best}</td>
                          <td className="px-3 py-2.5">{pick.months}</td>
                          <td className="whitespace-nowrap px-3 py-2.5">{pick.days}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>
            )}
            {hub && (
              <Section title="How to choose and book">
                <ul className="list-disc space-y-1.5 pl-5 text-ink">
                  {hub.choose.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </Section>
            )}
            {shownZones.map((z) => (
              <Section key={z.zone} title={z.name}>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {z.destinations.map((d) => (
                    <Link
                      key={d.slug}
                      href={linkFor(d.slug)}
                      className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
                    >
                      {d.name}
                      {d.premium && (
                        <span className="ml-2 rounded-full bg-brand-tint px-2 py-0.5 text-[10px] font-bold text-brand">
                          Premium
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </Section>
            ))}
            {shownCircuits.length > 0 && (
              <Section title="Popular circuits">
                <ChipLinks links={shownCircuits.map((c) => ({ label: c.name, href: linkFor(c.slug) }))} />
              </Section>
            )}
            {showThemes && (
              <Section title="Browse by holiday theme">
                <ChipLinks links={THEMES.map((t) => ({ label: `${t.name} Packages`, href: themeUrl(t.prefix) }))} />
              </Section>
            )}
            <PageDepth path={pagePath} />
            {faqs.length > 0 && (
              <Section title={`${title} FAQs`}>
                <Faqs faqs={faqs} />
              </Section>
            )}
          </>
        }
        side={<QuoteBox title="Not sure where to go? Ask our experts" />}
      />
    </div>
  );
}
