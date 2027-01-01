"use client";

import Link from "@/components/SiteLink";
import Image from "next/image";
import { SITE_NAME, WHATSAPP_DIGITS, WHATSAPP_NUMBER, PHOTO_QUALITY } from "@/lib/site";

// Draws a TripCard. A page holds up to 40 of these, so the styles are the
// .trip-* classes in globals.css and the icons are references to the shapes in
// CardIcons, instead of a full copy of both in every card.
export default function TripCardView({
  href,
  pageUrl,
  title,
  photo,
  place,
  style,
  valuePick,
  length,
  tier,
  route,
  more,
  price,
  priority = false,
}: {
  href: string;
  pageUrl: string;
  title: string;
  photo?: string;
  place: string;
  style?: string;
  valuePick?: boolean;
  length: string;
  tier?: string;
  route: [nights: number, place: string][];
  more: number;
  price?: string; // missing: price on request
  priority?: boolean;
}) {
  const waText = `Hi ${SITE_NAME}, I'd like a quote for "${title}" (${pageUrl})`;
  return (
    <article className="trip group">
      <Link href={href} tabIndex={-1} className="trip-photo">
        {photo ? (
          <Image src={photo} alt={title} fill priority={priority} fetchPriority={priority ? "high" : undefined} quality={PHOTO_QUALITY} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 82vw" className="trip-img" />
        ) : (
          <span className="trip-nophoto">{place}</span>
        )}
        <span className="trip-tags">
          {style && <span className="bg-brand">{style}</span>}
          {valuePick && <span className="bg-gold-deep">Value pick</span>}
        </span>
      </Link>

      <div className="trip-meta">
        <span>{length}</span>
        {tier && <i>{tier}</i>}
      </div>

      <h3 className="trip-title">
        <Link href={href}>{title}</Link>
      </h3>

      <p className="trip-route">
        {route.length > 0 ? (
          <>
            {route.map(([nights, stop], i) => (
              <span key={i}>
                {i > 0 && <i aria-hidden>•</i>}
                <b>{nights}N</b> {stop}
              </span>
            ))}
            {more > 0 && <em>+{more}</em>}
          </>
        ) : (
          place
        )}
      </p>

      <p className="trip-price">
        {price ? (
          <>
            <span>From </span>
            <b>{price}</b>
            <small> / person</small>
          </>
        ) : (
          <b>Price on request</b>
        )}
      </p>

      <div className="trip-actions">
        <a href={`tel:${WHATSAPP_NUMBER.replace(/\s/g, "")}`} aria-label="Call us" title="Call us" className="trip-call">
          <svg aria-hidden="true">
            <use href="#i-call" />
          </svg>
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ask on WhatsApp"
          title="Ask on WhatsApp"
          className="trip-wa"
        >
          <svg aria-hidden="true">
            <use href="#i-wa" />
          </svg>
        </a>
        <Link href={`${href}#get-quotes`} className="trip-go">
          Enquire Now
        </Link>
      </div>
    </article>
  );
}
