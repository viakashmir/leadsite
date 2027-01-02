export type Town = "gulmarg" | "pahalgam" | "sonamarg" | "srinagar";

// One hotel page. Facts come from the hotel's own site, its brand, or several
// booking listings that agree. Where they disagree the text says so. No room
// rates: we hold none from the hotels, and a guessed price would mislead.
export type Hotel = {
  slug: string;
  name: string; // includes the town where the hotel name does not
  short: string; // label for chips and the comparison table
  angle: string; // second half of the page title
  town: Town;
  area: string;
  rooms?: string; // as shown in the table, with "about" or "listed" where unsure
  roomCount?: number; // only when sources agree; goes into the schema
  bestFor: string; // one line for the comparison table
  desc: string; // search description, 120 to 165 characters
  intro: string; // the short answer
  about: string[];
  facts: [string, string][];
  amenities?: string[]; // confirmed facilities, for the schema
  good: string[];
  think: string[];
  ask: string[];
  faqs: { q: string; a: string }[];
  guides: string[]; // blog slugs
};
