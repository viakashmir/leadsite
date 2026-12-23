import { formatINR } from "@/lib/format";

// Wording for search results: the year people are planning for, and meta
// descriptions built from a page's own facts instead of one shared sentence.

// From November, holiday searches are about the coming year, and a page built
// then stays up for months, so titles move to the next year early.
export const travelYear = (now = new Date()) => now.getFullYear() + (now.getMonth() >= 10 ? 1 : 0);

export const DESC_MAX = 158;

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

// Adds whole sentences, in order of importance, while they still fit in what
// Google shows. A sentence that does not fit is skipped, never cut in half.
export function fitDescription(parts: (string | false | null | undefined)[], max = DESC_MAX): string {
  let out = "";
  for (const p of parts) {
    if (!p) continue;
    const s = clean(p);
    if ((out ? out.length + 1 : 0) + s.length <= max) out = out ? `${out} ${s}` : s;
  }
  return out;
}

// "Srinagar, Gulmarg and Pahalgam": as many names as fit in `max` characters.
export function nameList(names: string[], max = 60, limit = 4): string {
  const kept: string[] = [];
  for (const n of names.slice(0, limit)) {
    if ([...kept, n].join(", ").length + 4 > max) break;
    kept.push(n);
  }
  return kept.length < 2 ? kept.join("") : `${kept.slice(0, -1).join(", ")} and ${kept[kept.length - 1]}`;
}

// First full sentences of written copy, up to `max` characters.
export function leadSentences(text: string | undefined, max = DESC_MAX): string {
  const t = clean((text ?? "").split(/\n\s*\n/)[0] ?? "");
  const sentences = t.match(/.+?[.!?](?=\s+[A-Z(]|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    const next = clean(`${out} ${s}`);
    if (next.length > max) break;
    out = next;
  }
  // One long opening sentence: end it at a comma, semicolon or colon instead.
  if (!out && t.length > max) {
    const cut = Math.max(...[", ", "; ", ": "].map((c) => t.lastIndexOf(c, max - 1)));
    if (cut > 60) out = `${t.slice(0, cut)}.`;
  }
  return out;
}

export type PackageFacts = {
  count: number;
  fromPrice: number | null;
  minNights: number | null;
  maxNights: number | null;
};

// "12 ready trips of 3 to 6 nights from ₹8,999 per person", from live listings.
export function packageFactLine(f: PackageFacts | null): string | null {
  if (!f || f.count < 3 || !f.fromPrice) return null;
  const nights =
    f.minNights && f.maxNights ? (f.minNights === f.maxNights ? ` of ${f.minNights} nights` : ` of ${f.minNights} to ${f.maxNights} nights`) : "";
  return `${f.count} ready trips${nights} from ${formatINR(f.fromPrice)} per person`;
}
