// Corrections to written copy that lives in the database, applied when it is
// read. A fact that changes can be fixed here with a normal deploy, without
// touching production data. The matching seed files carry the same new text.
import { withoutPastYear } from "@/lib/past-year";

export const CONTENT_CORRECTIONS: [from: string, to: string][] = [
  ["Places open and closed in 2026", "Places open and closed now"],
  [
    "Doodhpathri, Yusmarg and the Tulip Garden reopened in February 2026. Baisaran meadow above Pahalgam has been closed to visitors since April 2025 and is not part of any package listed here.",
    "Doodhpathri and Yusmarg reopened in February 2026 but have been shut again since 4 September 2026. Chandanwari, Aharbal, Bangus and Sinthan Top are on the official closed list, and Baisaran meadow above Pahalgam has been closed since April 2025. The Tulip Garden opens only in spring.",
  ],
  [
    "Since June 2025 Vande Bharat trains run from Shri Mata Vaishno Devi Katra station to Srinagar across the Chenab Bridge, stopping at Banihal.",
    "Three Vande Bharat trains a day run from Shri Mata Vaishno Devi Katra station to Srinagar across the Chenab Bridge, each six days a week.",
  ],
  [
    "Yes. Vande Bharat trains connect Shri Mata Vaishno Devi Katra with Srinagar, and Katra has direct trains from Delhi and other cities, so you can travel by rail end to end with a change at Katra.",
    "Yes. Vande Bharat trains run from Jammu Tawi and Shri Mata Vaishno Devi Katra to Srinagar. Both stations have direct trains from Delhi and other cities, so you can travel by rail end to end with one change.",
  ],
  [
    "you can travel from Delhi to Srinagar by train with a change at Shri Mata Vaishno Devi Katra.",
    "you can travel from Delhi to Srinagar by train with one change, at Jammu Tawi or Shri Mata Vaishno Devi Katra.",
  ],
  [
    "Pahalgam: Aru Valley, Betaab Valley and Chandanwari (when open) by union taxi.",
    "Pahalgam: Aru Valley and Betaab Valley by union taxi (Chandanwari is closed to tourists for now).",
  ],
];

export function correctContent<T>(value: T): T {
  if (typeof value === "string") {
    let s: string = value;
    for (const [from, to] of CONTENT_CORRECTIONS) if (s.includes(from)) s = s.replaceAll(from, to);
    return withoutPastYear(s) as T;
  }
  if (Array.isArray(value)) return value.map(correctContent) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, correctContent(v)])) as T;
  return value;
}
