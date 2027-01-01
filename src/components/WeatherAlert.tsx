"use client";

import Link from "@/components/SiteLink";
import { useSyncExternalStore } from "react";
import { STATUS_CHECKED_LABEL, STATUS_PAGE, WEATHER_ALERT } from "@/data/place-status";

const never = () => () => {};
const current = () => Date.now() < Date.parse(WEATHER_ALERT.until);

// Dated snow warning on Kashmir pages. Pages are built once per deploy, so the
// visitor's own clock decides when the warning has run out.
export default function WeatherAlert() {
  const show = useSyncExternalStore(never, current, current);
  if (!show) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4" aria-label="Weather alert" suppressHydrationWarning>
      <div className="max-w-3xl rounded-[14px] border border-red-300 bg-red-50 p-4 text-sm leading-relaxed text-ink">
        <p className="font-bold">{WEATHER_ALERT.title}</p>
        <p className="mt-1">{WEATHER_ALERT.text}</p>
        <p className="mt-1.5 text-ink-soft">
          Checked {STATUS_CHECKED_LABEL}.{" "}
          <Link href={STATUS_PAGE} className="font-semibold text-brand hover:underline">
            See what is open in Kashmir
          </Link>
        </p>
      </div>
    </section>
  );
}
