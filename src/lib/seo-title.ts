import { SITE_NAME } from "@/lib/site";

// Search titles: Google shows about 60 characters before cutting a title off,
// so every page title goes through fitTitle(). It keeps the main keyword and
// adds the " | Tavel Package" suffix only when the whole thing still fits.
export const TITLE_MAX = 60;
const SUFFIX = ` | ${SITE_NAME}`;

// Package names look like "Family Valleys: Srinagar and Pahalgam 5N/6D with
// Houseboat (3-Star Hotels)". Put the length first and shorten the hotel class.
const PACKAGE = /^(.+?): (.+?) (\d+N\/\d+D)(.*?)(?: \((Budget|\d-Star) ?(?:Hotels)?\))?$/;

function packageForms(title: string): string[] {
  const m = PACKAGE.exec(title);
  if (!m) return [];
  const [, name, places, length, rest, tier] = m;
  const extra = rest.replace(/\bHotel Stay\b/, "").replace(/\s+/g, " ").trim();
  const t = tier ? ` (${tier})` : "";
  const x = extra ? ` ${extra}` : "";
  const list = places.replace(/ and /g, ", ");
  return [
    `${name} ${length}: ${places}${x}${t}`,
    `${name} ${length}: ${list}${x}${t}`,
    `${name} ${length}${x}${t}`,
    `${name} ${length}${t}`,
  ];
}

// Separators a subtitle can be cut at, so what is left is whole phrases.
const CUTS = [", ", " & ", " and ", " with ", " or ", " plus "];

function lastCut(text: string): number {
  let at = -1;
  for (const c of CUTS) at = Math.max(at, text.lastIndexOf(c));
  return at;
}

// "Routes, Rates" reads better as "Routes & Rates" once a list has been cut.
const tidy = (sub: string) => {
  const i = sub.lastIndexOf(", ");
  return i > 0 && !/ (and|&|or) /.test(sub) ? `${sub.slice(0, i)} & ${sub.slice(i + 2)}` : sub;
};

// Shorter forms of one title, longest first: drop trailing subtitle phrases.
function cutForms(title: string): string[] {
  const colon = title.indexOf(": ");
  const head = colon > 0 ? title.slice(0, colon) : "";
  let sub = colon > 0 ? title.slice(colon + 2) : title;
  const out: string[] = [];
  for (let at = lastCut(sub); at > 0; at = lastCut(sub)) {
    sub = sub.slice(0, at).trim().replace(/,$/, "");
    out.push(head ? `${head}: ${tidy(sub)}` : sub);
  }
  if (head) out.push(head);
  return out;
}

// candidates: preferred wording first (for example with and without a call to
// action). Returns the first that fits, with the suffix when there is room.
export function fitTitle(candidates: string | string[], max = TITLE_MAX): string {
  const list = (Array.isArray(candidates) ? candidates : [candidates]).map((s) => s.replace(/\s+/g, " ").trim());
  const forms = [...list, ...list.flatMap(packageForms), ...list.flatMap(cutForms)];
  for (const f of forms) {
    if (f.length + SUFFIX.length <= max) return f + SUFFIX;
    if (f.length <= max) return f;
  }
  return forms.reduce((a, b) => (b.length < a.length ? b : a));
}
