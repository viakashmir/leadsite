import { KASHMIR_DIRECTORY } from "@/data/kashmir-links";
import { linkableTest } from "@/lib/indexable";

// Directory of Kashmir packages, cab routes and guides at the foot of Kashmir
// pages. Groups fold on phones and lie open on larger screens (globals.css);
// every link is in the HTML either way. Plain anchors on purpose: about 100
// links would otherwise each load client code.
export default async function KashmirLinks({ path }: { path?: string }) {
  const linkable = await linkableTest();
  const groups = KASHMIR_DIRECTORY.map((g) => ({ ...g, links: g.links.filter((l) => l.href !== path && linkable(l.href)) })).filter(
    (g) => g.links.length > 0,
  );
  if (groups.length === 0) return null;
  return (
    <nav aria-labelledby="kashmir-links" className="mx-auto mt-6 w-full max-w-7xl border-t border-zinc-200 px-4 pt-6">
      <h2 id="kashmir-links" className="font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
        Kashmir Packages, Cab Routes and Guides
      </h2>
      <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Kashmir trips booked with us are handled directly by a Kashmir travel company, from the airport pick-up to the last transfer.
      </p>
      <div className="mt-3 sm:mt-4 sm:space-y-4">
        {groups.map((g) => (
          <details key={g.title} className="link-group border-b border-zinc-200 sm:border-0">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-bold text-ink sm:cursor-default sm:py-0">
              {g.title}
              <span aria-hidden className="link-group-mark text-ink-soft sm:hidden">+</span>
            </summary>
            <ul className="flex flex-wrap gap-x-4 pb-3 text-sm text-ink-soft sm:pb-0 sm:pt-1">
              {g.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-1.5 hover:text-brand hover:underline sm:py-0.5">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </nav>
  );
}
