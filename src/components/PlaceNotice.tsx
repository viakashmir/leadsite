import Link from "@/components/SiteLink";
import WeatherAlert from "@/components/WeatherAlert";
import { STATUS_CHECKED, STATUS_CHECKED_LABEL, STATUS_PAGE, closedMentions, isKashmirPath, statusFor } from "@/data/place-status";

// Shown under the heading of any page about a place that is closed to visitors.
// With `text`, also names any other closed place the page mentions.
export default function PlaceNotice({ path, text }: { path: string; text?: string }) {
  const s = statusFor(path);
  const others = text ? closedMentions(path, text) : [];
  const alert = isKashmirPath(path) ? <WeatherAlert /> : null;
  if (!s && others.length === 0) return alert;
  const list = others.length > 1 ? `${others.slice(0, -1).join(", ")} and ${others.at(-1)}` : others[0];
  return (
    <>
    {alert}
    <section className="mx-auto max-w-7xl px-4 pt-4" aria-label="Visitor status">
      <div className="max-w-3xl rounded-[14px] border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-ink">
        {s && (
          <>
            <p className="font-bold">{s.name}: {s.headline ?? "closed to tourists for now"}</p>
            <p className="mt-1">
              {s.text} {s.instead}
            </p>
          </>
        )}
        {list && (
          <p className={s ? "mt-1" : undefined}>
            <span className="font-bold">{s ? "Also closed for now:" : "Closed for now:"}</span> {list}. Leave{" "}
            {others.length > 1 ? "them" : "it"} out of your plan until a reopening order is published.
          </p>
        )}
        <p className="mt-1.5 text-ink-soft">
          Checked <time dateTime={STATUS_CHECKED}>{STATUS_CHECKED_LABEL}</time>.{" "}
          <Link href={STATUS_PAGE} className="font-semibold text-brand hover:underline">
            See what is open in Kashmir
          </Link>
        </p>
      </div>
    </section>
    </>
  );
}
