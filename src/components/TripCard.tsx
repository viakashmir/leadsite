import TripCardView from "@/components/TripCardView";
import { isPhoto } from "@/lib/media";
import { formatINR } from "@/lib/format";
import { absoluteUrl } from "@/lib/site";
import { routeFromSummary, STYLE_TAGS, TIER_LABEL, TIERS } from "@/lib/packageTags";

// Package card used everywhere (homepage rows and listing pages): photo, duration chip, title, the
// route as a compact "2N Srinagar • 1N Gulmarg +2" strip, per-person price,
// and three quick actions (call, WhatsApp, request quotes). Everything shown
// comes from the package itself. The markup is in TripCardView, a client
// component: a server component's markup is sent twice (HTML, then again as
// script data), a client component's only as the props below.

export default function TripCard({
  slug,
  title,
  summary,
  durationDays,
  durationNights,
  price,
  referencePrice,
  destinationName,
  theme,
  heroImage,
  priority = false,
}: {
  slug: string;
  title: string;
  summary: string;
  durationDays: number;
  durationNights: number;
  price: number;
  referencePrice?: number | null;
  destinationName: string;
  theme: string;
  heroImage?: string | null;
  priority?: boolean;
}) {
  const tags = theme.split(",").map((t) => t.trim()).filter(Boolean);
  const tier = tags.find((t) => TIERS.includes(t));
  const style = tags.find((t) => STYLE_TAGS.includes(t)) ?? tags[0];
  const valuePick = Boolean(price > 0 && referencePrice && referencePrice > price);
  const route = routeFromSummary(summary);
  const shown = route.slice(0, 2);
  const more = route.length - shown.length;
  const href = `/packages/${slug}`;

  return (
    <TripCardView
      href={href}
      pageUrl={absoluteUrl(href)}
      title={title}
      photo={isPhoto(heroImage) ? heroImage : undefined}
      place={destinationName}
      style={style}
      valuePick={valuePick || undefined}
      length={`${durationDays}D/${durationNights}N`}
      tier={tier && TIER_LABEL[tier]}
      route={shown.map((r): [number, string] => [r.nights, r.place])}
      more={more}
      price={price > 0 ? formatINR(price) : undefined}
      priority={priority || undefined}
    />
  );
}
