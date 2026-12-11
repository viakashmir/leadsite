# Pure Wave Travels Kashmir and Kesari: page-by-page study (2026-12-11)

Sites: purewavetravelskashmir.com (Kashmir DMC, WordPress, 84 sitemap URLs) and
kesari.in (national group-tour brand, 609 sitemap URLs). Every URL is mapped to
the tavelpackage.in page that answers it in
`purewave-kesari-page-map-2026-12-11.csv` (status `covered` or `GAP`).

Method: both sitemaps fetched in full; every Pure Wave page and every Kesari page
except the 269 fixed-departure itineraries measured for title, H1, main-text
words, JSON-LD types and FAQ schema; 27 matching tavelpackage pages measured the
same way. Rankings are not guaranteed by any of this: it removes every content
and structure gap, the part we control.

## What each competitor does well and badly

Pure Wave
- Long pages: 1,100 to 3,400 words on money pages and guides.
- Schema: Article, BreadcrumbList, LocalBusiness/TravelAgency geo, but FAQPage on
  one page only (contact). No question-answer blocks for AI answers.
- Titles lean on discounts ("Get Upto 50% OFF") that the page cannot prove.
- 2027 already in some titles (trip cost guide).

Kesari
- Strong brand and backlinks; Kashmir hub 7,568 words with FAQ schema.
- Product pages carry AggregateRating and AggregateOffer schema.
- Thin or empty pages at scale: Kerala hub 75 words, winter-for-kashmir and
  women-only-for-kashmir under 400 words, Goa hub 594.
- Only 17 of 340 measured pages have FAQ schema.
- The from-city pages repeat one template across 13 cities per region.

## Where tavelpackage already wins

- Kashmir: 49 of 62 Pure Wave content pages are covered, most with more FAQs
  (9 to 42 per page vs 0) and Article/FAQPage/ItemList schema.
- Kashmir month guides (all 12), houseboat, floating market, documents, senior
  citizens (5,059 words), Amarnath, Vaishno Devi, Kashmir-Ladakh are all longer
  or equal and carry FAQ schema.
- Kesari's 23 India state hubs and 205 of 269 itineraries map to our
  destination pages.

## Where we lose (to fix)

| Gap | Pages | Fix |
| --- | ---: | --- |
| Pure Wave Kashmir topics with no page | 13 | Batch 1: new full guides (this commit set) |
| Kesari theme pages: family, winter, spiritual, couple for non-Kashmir destinations | 74 | Batch 2: theme slice copy per destination (DB content push) |
| Kesari women-only and senior-citizen pages | 17 | Batch 3: guides per destination (blog) |
| Kesari from-city pages for international regions and Indian states | 138 | Batch 4: origin slice copy per destination (DB content push) |
| Kesari world-region hubs (Africa, Europe, America, Eurasia, Seychelles) | 5 | Batch 5: new destinations with hub copy |
| Thin money hubs on our side: Kerala 864 words, Goa 965, Dubai 515, all-packages 584 | 4+ | Batch 6: hub depth to beat Kesari/Pure Wave on length, FAQs and facts |
| Kesari's Kashmir hub (7,568) and family-for-kashmir (3,788) are longer than ours (4,650 / 2,093) | 2 | Batch 6 |

Kesari's fixed-departure itineraries in regions we do not sell (64) are their
own product; we answer the region instead of copying tours we do not run.

## Batch 1: Pure Wave gaps

| Their page | Our new page |
| --- | --- |
| /kashmir-itinerary-2-days/ | /blog/kashmir-2-day-itinerary |
| /kashmir-itinerary-10-days/ | /blog/kashmir-10-day-itinerary |
| /kashmir-tour-packages-what-to-expect/ | /blog/kashmir-tour-package-what-to-expect |
| /camping-in-kashmir/ | /blog/camping-in-kashmir |
| /naseem-bagh-srinagar/ | /blog/naseem-bagh-srinagar |
| /jammu-and-kashmir-tour-hidden-places/ | /blog/hidden-places-in-jammu-and-kashmir |
| /kashmir-film-shooting-package/ | /blog/film-shooting-in-kashmir |
| /destination-wedding-in-kashmir/ | /blog/destination-wedding-in-kashmir |
| /kashmir-tour-packages-from-aurangabad/ | /blog/kashmir-tour-packages-from-aurangabad |
| /kashmir-tour-packages-from-moradabad/ | /blog/kashmir-tour-packages-from-moradabad |
| /ajmer-to-kashmir-tour-packages/ | /blog/kashmir-tour-packages-from-ajmer |
| /kashmir-tour-packages-from-rishikesh/ | /blog/kashmir-tour-packages-from-rishikesh |
| /kashmir-tour-packages-from-mauritius/ | /blog/kashmir-tour-packages-from-mauritius |

Rules for every page: answer-first opening, question headings, 7+ FAQs with
FAQPage schema, no fares or timetables that change (pointers to the official
source instead), no invented discounts, no em dashes.
