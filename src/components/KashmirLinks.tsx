import {
  KASHMIR_CABS,
  KASHMIR_FROM_CITY,
  KASHMIR_GUIDES,
  KASHMIR_TRIPS,
  type DirectoryGroup,
  type DirectoryLink,
} from "@/data/kashmir-links";
import { linkableTest } from "@/lib/indexable";

// Kashmir planner at the foot of Kashmir pages and the home page: trips by
// traveller, length and place, packages from each city, cab routes with their
// distance and time, and guides. Parts fold on phones and lie open on larger
// screens (globals.css); every link is in the HTML either way. Plain anchors on
// purpose: about 100 links would otherwise each load client code.
export default async function KashmirLinks({ path }: { path?: string }) {
  const linkable = await linkableTest();
  const show = (l: { href: string }) => l.href !== path && linkable(l.href);
  const live = (groups: DirectoryGroup[]) => groups.map((g) => ({ ...g, links: g.links.filter(show) })).filter((g) => g.links.length > 0);
  const trips = live(KASHMIR_TRIPS);
  const cities = live(KASHMIR_FROM_CITY);
  const cabs = KASHMIR_CABS.filter(show);
  const guides = KASHMIR_GUIDES.filter(show);

  return (
    <nav aria-labelledby="kashmir-links" className="mx-auto mt-8 w-full max-w-7xl px-4">
      <div className="overflow-hidden rounded-[18px] bg-[#fdf8f3] ring-1 ring-gold/25">
        <div className="border-l-4 border-brand px-4 py-5 sm:px-7 sm:py-6">
          <h2 id="kashmir-links" className="font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            Your Kashmir Trip, Start to Finish
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-soft">
            Kashmir trips booked with us are handled directly by a Kashmir travel company, from the airport pick-up to the last transfer.
          </p>
        </div>

        <Part title="Pick a Kashmir package">
          <div className="grid gap-5 lg:grid-cols-3">
            {trips.map((g) => (
              <div key={g.title}>
                <Label>{g.title}</Label>
                <Chips links={g.links} />
              </div>
            ))}
          </div>
        </Part>

        <Part title="Packages from your city">
          <div className="grid gap-5 sm:grid-cols-2">
            {cities.map((g) => (
              <div key={g.title}>
                <Label>{g.title}</Label>
                <Chips links={g.links} />
              </div>
            ))}
          </div>
        </Part>

        <Part title="Kashmir by cab: distance, drive time and fare">
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {cabs.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="group block h-full rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-zinc-200 transition hover:ring-brand">
                  <span className="block text-sm font-semibold leading-snug text-ink group-hover:text-brand">
                    {c.from} to {c.to} cab
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-soft">
                    {c.km} · {c.time}
                    {c.fare && <span className="font-semibold text-brand"> · from {c.fare}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Part>

        <Part title="Before you go">
          <Chips links={guides} />
        </Part>
      </div>
    </nav>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="link-group border-t border-gold/25">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-[15px] font-bold text-brand sm:cursor-default sm:px-7 sm:pb-0 sm:pt-5">
        {title}
        <span aria-hidden className="link-group-mark text-lg leading-none sm:hidden">+</span>
      </summary>
      <div className="px-4 pb-4 sm:px-7 sm:pb-6 sm:pt-3">{children}</div>
    </details>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => <p className="mb-2 text-xs font-semibold text-ink-soft">{children}</p>;

function Chips({ links }: { links: DirectoryLink[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="inline-block rounded-full bg-white px-3 py-1.5 text-[13px] leading-snug text-ink ring-1 ring-zinc-200 transition hover:bg-brand hover:text-white hover:ring-brand sm:py-1">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
