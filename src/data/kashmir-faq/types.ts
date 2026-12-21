// Kashmir FAQ hub (2026-12-21): short, direct answers grouped by topic, each
// pointing to the guide that holds the detail. Every question is unique
// across the site. No typed fares or prices, no em dashes.

export type HubFaq = {
  q: string;
  a: string;
  href?: string; // our page with the detail (must be indexable)
  more?: string; // link text, e.g. "Srinagar houseboat guide"
};

export type HubGroup = { h: string; intro?: string; faqs: HubFaq[] };

export type HubTopic = {
  slug: string; // /kashmir-faq/{slug}
  title: string; // H1 and <title>
  short: string; // card and chip label
  description: string; // meta description, 120-165 chars
  intro: string[]; // answer-first paragraphs
  groups: HubGroup[];
};
