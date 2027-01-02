import Link from "@/components/SiteLink";
import { THEMES } from "@/data/locations";
import { formatINR } from "@/lib/format";
import { scopeStats, type Target } from "@/lib/locations";
import { themeUrl } from "@/lib/urls";

// Starting prices by kind of trip on "from {city}" pages, from live listings.
const KINDS: { tag: string; label: string }[] = [
  { tag: "Honeymoon", label: "Honeymoon or couple" },
  { tag: "Family", label: "Family" },
  { tag: "Friends", label: "Friends" },
  { tag: "Group", label: "Group" },
  { tag: "Budget", label: "Budget" },
  { tag: "Luxury", label: "Luxury" },
];

export type TripPrice = { tag: string; label: string; prefix: string; count: number; from: number; nights: string };

export async function originTripPrices(t: Target): Promise<TripPrice[]> {
  const rows = await Promise.all(
    KINDS.map(async ({ tag, label }): Promise<TripPrice | null> => {
      const s = await scopeStats(t, tag);
      const prefix = THEMES.find((x) => x.tag === tag)?.prefix;
      if (!prefix || !s.fromPrice || s.catalogueCount < 3) return null;
      const nights = s.minNights === s.maxNights ? `${s.minNights}` : `${s.minNights} to ${s.maxNights}`;
      return { tag, label, prefix, count: s.count, from: s.fromPrice, nights };
    }),
  );
  return rows.filter((r): r is TripPrice => r !== null);
}

export function originTripFaqs(name: string, city: string, rows: TripPrice[]) {
  const by = (tag: string) => rows.find((r) => r.tag === tag);
  const honeymoon = by("Honeymoon");
  const family = by("Family");
  return [
    honeymoon && {
      q: `What is the price of a ${name} honeymoon package from ${city}?`,
      a: `${name} honeymoon packages start from ${formatINR(honeymoon.from)} per person, so from ${formatINR(honeymoon.from * 2)} for a couple sharing a room, for ${honeymoon.nights} nights. Travel from ${city} is extra unless your quote includes it.`,
    },
    family && {
      q: `How much does a ${name} family package from ${city} cost?`,
      a: `${name} family packages start from ${formatINR(family.from)} per person for the land trip. Children usually pay less, depending on their age and whether they need a bed. Add your fare from ${city}.`,
    },
    {
      q: `Can I get a ${name} package from ${city} with flights or train tickets?`,
      a: `Yes. Listed prices cover hotels, car and sightseeing. Ask for travel from ${city} in your quote request, and agents add it as a separate line that you can compare with the fare you find yourself.`,
    },
  ].filter((f): f is { q: string; a: string } => Boolean(f));
}

export function TripPriceTable({ name, slug, rows }: { name: string; slug: string; rows: TripPrice[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50 text-xs text-ink-soft">
          <tr>
            <th className="px-3 py-2 font-medium">Trip</th>
            <th className="px-3 py-2 font-medium">Nights</th>
            <th className="px-3 py-2 text-right font-medium">Per person from</th>
            <th className="px-3 py-2 text-right font-medium">For two from</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((r) => (
            <tr key={r.tag}>
              <th scope="row" className="px-3 py-2.5 font-semibold">
                <Link href={themeUrl(r.prefix, slug)} className="text-brand hover:underline">
                  {name} {r.label.toLowerCase()}
                </Link>
              </th>
              <td className="px-3 py-2.5 text-ink">{r.nights}</td>
              <td className="px-3 py-2.5 text-right font-semibold text-ink">{formatINR(r.from)}</td>
              <td className="px-3 py-2.5 text-right text-ink-soft">{formatINR(r.from * 2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
