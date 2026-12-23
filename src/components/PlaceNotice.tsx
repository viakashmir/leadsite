import Link from "next/link";
import { STATUS_CHECKED, STATUS_CHECKED_LABEL, STATUS_PAGE, statusFor } from "@/data/place-status";

// Shown under the heading of any page about a place that is closed to visitors.
export default function PlaceNotice({ path }: { path: string }) {
  const s = statusFor(path);
  if (!s) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4" aria-label="Visitor status">
      <div className="max-w-3xl rounded-[14px] border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-ink">
        <p className="font-bold">{s.name}: closed to tourists for now</p>
        <p className="mt-1">
          {s.text} {s.instead}
        </p>
        <p className="mt-1.5 text-ink-soft">
          Checked <time dateTime={STATUS_CHECKED}>{STATUS_CHECKED_LABEL}</time>.{" "}
          <Link href={STATUS_PAGE} className="font-semibold text-brand hover:underline">
            See what is open in Kashmir
          </Link>
        </p>
      </div>
    </section>
  );
}
