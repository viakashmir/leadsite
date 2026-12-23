# StayPattern and Kashmir Travels: page-by-page study (2026-12-23)

Scoreboard: `staypattern-scoreboard-2026-12-23.csv` (all 608 staypattern.com
URLs, our paired page, before and after). WIN means our page has at least as
many words and at least as many FAQs. It measures depth, not Google position.
"After" is measured on the branch, before deployment.

## staypattern.com (608 pages, full crawl, no errors)

- 295 pages are city pages and variants (by flight, by train, couple, family,
  honeymoon, price). About 92% of the text is shared between them. We answer
  the same searches on one page per city and do not copy the variants, because
  near-duplicate doorway pages are what Google's spam policy targets.
- 58 hotel pages have a median of 68 words; 25 activity pages 147 words.
- Real strengths: 12 FAQs almost everywhere, long winter and transport guides,
  llms.txt.

| Result | Before | After |
|---|---|---|
| Win | 169 | 356 |
| Trailing on words, FAQs or both | 220 | 47 |
| Topic missing | 22 | 8 |
| City or state page we do not have | 76 | 76 |
| Hotel pages | 59 | 59 |
| Product and utility pages (not scored) | 62 | 62 |

## kashmirtravels.in (JKL Travels)

robots.txt, the sitemap and scripted requests return 403, so this was **not a
full crawl**. We read the home page, menu, blog index, seven content pages and one archive in
a normal browser, plus what search shows from the site. No score is given.

- Pages read ran from about 1,000 to 5,800 words. The strongest is the
  offbeat valleys guide (5,761 words).
- None of the four pages checked for it had FAQPage markup, though they print FAQs.
- The Gulmarg location archive we opened has no text of its own.
- Prices conflict between pages. We do not type prices, so nothing to match.
- Gaps found and filled: Vande Bharat tour from Jammu, Amritsar + Vaishno Devi
  + Kashmir, Jammu packages hub, Chatpal.

## What was done

1. 12 new guides (`staypattern-gaps-1/2/3.ts`).
2. 219 answers written for 40 city pages (`city-faqs-1.ts`), all different.
3. Deeper hubs (`layer-7.ts`) and existing posts (`staypattern-extras.ts`).
4. Train facts corrected: three Vande Bharat pairs run from Jammu Tawi.
5. A question that city pages printed twice is now printed once.
6. Search titles for all new guides, unique and within 60 characters.

## Left open

- Hotel pages: need verified hotel facts from the owner.
- 76 more cities and states: only where there is something specific to say.
- Ziplining, zorbing, ice climbing, kayaking, Gulmarg helicopter ride: no
  licensed operator confirmed. Trout fishing, Faqir Gujri and Wayil: small.
- 13 small city pages have 9 or 10 FAQs against 14. More would be filler.
- Database copy still has older train wording: `kashmir-keywords-towns.ts`,
  `india-north.ts`, `kashmir-origins-deep-1.ts`. Needs a database patch.
