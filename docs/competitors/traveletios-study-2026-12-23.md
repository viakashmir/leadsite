# traveletioskashmir.com study, 2026-12-23 (internal, never publish names)

- 500 pages crawled, 0 errors. Median 1,302 words, 6 FAQs a page, 2,913 unique questions.
- Pattern that suits AI answers: direct answer, at-a-glance table, last-checked date, official figures with links, llms.txt with short citable answers.
- About 300 of their questions had no close match on our site; many are about their own company.

## What we did
- 9 new guides: power cuts, alcohol, emergency numbers, scams, Ramadan 2027, trout, customs, unmarried couples, ancient temples.
- `kashmir-travel-updates` rewritten as the "Is Kashmir open" page, from the district closure lists.
- `keyFacts`, `checked` and `sources` on blog posts; Quick answers in llms.txt.
- Closed-place notice on every page about a closed place (`src/data/place-status.ts`): one edit when a place reopens.
- Search snippets: `src/lib/search-copy.ts`. Titles and descriptions use live counts, prices, places and months. Year moves to the next one from November.
- Leads record the page they came from (lead activity line).

## Still open
- Search Console data (clicks, impressions, position) is needed to rank the next title rewrites.
- Not covered yet: snowfall by month per town, museums and shrines of Srinagar, tunnels, treks (Tarsar Marsar, Gangabal), food places, winter gear rental.
- The Anantnag closure order ends 31 December 2026: recheck the lists on 1 January 2027.
