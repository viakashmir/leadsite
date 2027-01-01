"use client";

import { useSyncExternalStore } from "react";
import type { DestinationOption } from "@/components/EnquiryForm";

// The full list of places for quote forms, loaded once per visit after the
// page has settled (or at once when a form needs it). Until then a form shows
// the place its page is about, which is all most travellers need.
let places: DestinationOption[] | null = null;
let pending: Promise<void> | null = null;
let scheduled = false;
const listeners = new Set<() => void>();

export function loadQuotePlaces(): Promise<void> {
  if (places) return Promise.resolve();
  pending ??= fetch("/quote-places.json", { signal: AbortSignal.timeout(6000) })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((list: DestinationOption[]) => {
      places = list;
      listeners.forEach((l) => l());
    })
    .catch(() => {})
    // A failed try can be repeated the next time a form is opened.
    .finally(() => {
      pending = null;
    });
  return pending;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!scheduled) {
    scheduled = true;
    const later = () => setTimeout(loadQuotePlaces, 1200);
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  }
  return () => {
    listeners.delete(listener);
  };
}

/** All places once loaded, else null. */
export const useAllPlaces = () => useSyncExternalStore(subscribe, () => places, () => null);

/** All places once loaded, else the page's own; keeps own ones missing from the list (circuits). */
export function useQuotePlaces(own: DestinationOption[]): DestinationOption[] {
  const all = useAllPlaces();
  if (!all) return own;
  const extra = own.filter((o) => !all.some((d) => d.id === o.id));
  return extra.length ? [...extra, ...all] : all;
}
