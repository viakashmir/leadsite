// The owner wants no past year printed on the site (2 January 2027). Facts that
// happened in 2026 keep their meaning: "in May 2026" reads "in May last year"
// and "since 4 September 2026" reads "since 4 September". A past date is never
// turned into a 2027 date. Used on copy stored in the database, and once over
// the files in src/data. ISO dates and web addresses are left alone.
// When the year turns again, check the "last year" wording and move PAST on.
const PAST = "2026";
const EARLY = "January|February|March|April|May|June|July|August|Jan|Feb|Mar|Apr|Jun|Jul|Aug";
const LATE = "September|October|November|December|Sept|Sep|Oct|Nov|Dec";
const END = `${PAST}(?![-\\d])`;

const RULES: [RegExp, string][] = [
  [new RegExp(`\\b(?:in )?(late|early) ${END}`, "g"), "$1 last year"],
  [new RegExp(`\\b(${LATE}),? ${END}`, "g"), "$1"],
  [new RegExp(`\\b(${EARLY}),? ${END}`, "g"), "$1 last year"],
  [new RegExp(`\\bIn the ${PAST} season\\b`, "g"), "Last season"],
  [new RegExp(`\\b(?:in )?the ${PAST} season\\b`, "g"), "last season"],
  [new RegExp(`\\bIn ${END}`, "g"), "Last year"],
  [new RegExp(`\\b(?:in|during) ${END}`, "g"), "last year"],
  [new RegExp(`\\bThe ${PAST} (?=[a-z])`, "g"), "Last year's "],
  [new RegExp(`\\bthe ${PAST} (?=[a-z])`, "g"), "last year's "],
  [new RegExp(`\\b(for|from|than|of) ${END}`, "g"), "$1 last year"],
];

export function withoutPastYear(text: string): string {
  if (!text.includes(PAST)) return text;
  return text
    .split(/(https?:\/\/[^\s"]+)/)
    .map((part, i) => (i % 2 ? part : RULES.reduce((t, [re, to]) => t.replace(re, to), part)))
    .join("");
}
