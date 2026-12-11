import type { BlogPost, BlogSection } from "./types";

// Depth layer for the Pure Wave gap guides (2026-12-11), part 1: the
// itineraries, the package explainer, camping, Naseem Bagh and hidden places.
// Same rules as the base posts: no fares or timetables, pointers to official
// sources, Baisaran never suggested, no em dashes.

type Extra = { sections?: BlogSection[]; faqs?: { q: string; a: string }[] };

export const PUREWAVE_EXTRAS_1: Record<string, Extra> = {
  "kashmir-2-day-itinerary": {
    sections: [
      {
        h: "Hour by hour: a realistic day 1",
        list: [
          "8.00 to 11.00: flight lands at Srinagar; collect bags and meet your driver outside the terminal. Security checks at Srinagar airport are thorough on the way out, not on arrival.",
          "11.30: check in at the houseboat or hotel and have an early lunch; Srinagar restaurants on the Boulevard and in Rajbagh open from late morning.",
          "13.00 to 16.00: Nishat Bagh, Shalimar Bagh and Chashme Shahi. Each needs 30 to 45 minutes. Pari Mahal is on the way to Chashme Shahi and gives the best view of the lake.",
          "16.30 to 18.00: shikara from Ghat 9 to 15 on the Boulevard. Agree the time and route at the official rate board before you board.",
          "Evening: dinner and an early night; day 2 starts early.",
        ],
      },
      {
        h: "Hour by hour: a realistic day 2",
        list: [
          "7.30: leave Srinagar after breakfast. The road via Magam and Tangmarg is about 50 km.",
          "9.30: reach Gulmarg. Go straight to the Gondola base: queues grow quickly after 10 am in season.",
          "10.00 to 13.00: Phase 1 to Kongdoori, and Phase 2 to Apharwat if it is running. Allow at least three hours for both.",
          "13.30: lunch in Gulmarg, then a short walk on the meadow or a visit to St Mary's Church.",
          "14.30: leave Gulmarg for the airport. Reporting time at Srinagar is earlier than at most airports because of the extra security checks; aim to arrive two hours before departure.",
        ],
      },
      {
        h: "If you arrive by train instead",
        p: [
          "If you come by train to Katra and take the Vande Bharat, you reach Srinagar station at Nowgam around midday. The two-day plan still works: drive straight to the gardens, keep the shikara for the evening, and do Gulmarg on day two. Leave a margin for the return train, which departs on schedule regardless of how long the Gulmarg queue was.",
        ],
      },
      {
        h: "Two days in Kashmir with children or older parents",
        p: [
          "With small children or senior travellers, shorten each day rather than add more. On day one, choose two gardens instead of four and make the shikara the highlight. On day two, take only Gondola Phase 1, which reaches Kongdoori at about 3,000 m; Phase 2 goes to around 3,950 m, where thin air and cold can tire older people and small children quickly. Carry snacks and warm layers in the car, and ask for an Innova or similar for comfort on the Gulmarg road.",
        ],
      },
      {
        h: "Two days for couples: a slower version",
        p: [
          "Couples on a short break often prefer one night on a houseboat and an unhurried pace: a long shikara ride at sunset, dinner on the deck, and a lie-in before a late-morning drive to Gulmarg. Skip Phase 2 if the weather is grey and spend the time on the meadow or at a cafe with a view. If your flight is the next morning instead of the same evening, spend the second night in Gulmarg itself for the quiet after the day visitors leave.",
        ],
      },
      {
        h: "What two days cannot include, and the easy extensions",
        list: [
          "Pahalgam: add one day and one night for Aru, Betaab valley and the Lidder river.",
          "Sonamarg in winter: the road beyond Gagangir often closes after snow; plan it in summer.",
          "Doodhpathri or Yusmarg: each is an easy extra half day from Srinagar.",
          "Gurez: needs at least two extra nights and is open only from about late May to October.",
          "Vaishno Devi: add two nights in Katra before or after if you come by train.",
        ],
      },
      {
        h: "What to pack for a two-day trip",
        list: [
          "Summer: light layers, a fleece for the evening and for Gulmarg, sunglasses and sunscreen.",
          "Spring and autumn: a warm jacket; nights drop close to freezing in late October and November.",
          "Winter: thermals, a down jacket, gloves, a cap and waterproof shoes; rent snow boots and long coats at Tangmarg.",
          "A printed or digital ID for every traveller: hotels and checkposts ask for it.",
          "Some cash: shikaras, ponies and small shops prefer it.",
        ],
      },
    ],
    faqs: [
      { q: "How much time does the Gulmarg Gondola take?", a: "Allow about three hours for both phases including queues, or about 90 minutes for Phase 1 alone." },
      { q: "Can senior citizens do a 2-day Kashmir trip?", a: "Yes, at a slower pace: two gardens, a shikara, and Gondola Phase 1 only. Phase 2 is high and cold." },
      { q: "Should I stay in Gulmarg or Srinagar on a 2-day trip?", a: "Srinagar is easier because the airport and gardens are close. Stay in Gulmarg only if your flight is the next morning." },
    ],
  },

  "kashmir-10-day-itinerary": {
    sections: [
      {
        h: "Day by day, in detail",
        p: [
          "Day 1, Srinagar arrival: land, transfer to the Boulevard and board a shikara to your houseboat. Spend the late afternoon on the water as the light changes over the Zabarwan hills; the houseboat staff serve dinner on board. Day 2 is the classic garden day: Nishat Bagh with its twelve terraces, Shalimar Bagh built by Jahangir, Chashme Shahi with its spring, and Pari Mahal for the view. End at Hazratbal for the evening prayers.",
          "Day 3 is for the old city, which most short trips skip: the wooden Khanqah of Shah Hamadan on the Jhelum, Jamia Masjid with its 378 deodar pillars, the papier-mache and copper workshops of Zaina Kadal, and an early-morning shikara to the floating vegetable market. Day 4 moves you to Gulmarg, about two hours away. Take the Gondola after checking in, when queues are shorter than in the morning rush of day visitors.",
          "Day 5 in Gulmarg is unhurried: a pony or walk towards Alpather lake in summer, or skiing and sledging in winter, or a short drive to Drung waterfall, which freezes in deep winter. Day 6 crosses the valley: a morning in Doodhpathri or Yusmarg, then the drive to Pahalgam past the saffron fields of Pampore and the 9th-century Avantiswami temple ruins at Awantipora.",
          "Days 7 and 8 are in Pahalgam: Aru valley and Betaab valley on the first day by union taxi, and Chandanwari or simply a riverside walk on the second. Day 9 goes to Sonamarg via Srinagar, and day 10 is the Thajiwas glacier in the morning before the drive back to Srinagar for your flight.",
        ],
      },
      {
        h: "The circuit order and why it matters",
        p: [
          "Going Srinagar, Gulmarg, Pahalgam, Sonamarg keeps the longest drives in the middle of the trip and puts Sonamarg, the closest resort to the airport after Gulmarg, at the end. Reversing the order works too, but avoid doing Pahalgam on the last day: it is the furthest from the airport, and the drive back can be slowed by traffic on the national highway near Awantipora.",
        ],
      },
      {
        h: "Driving times between stops",
        list: [
          "Srinagar airport to Dal Lake Boulevard: 30 to 45 minutes.",
          "Srinagar to Gulmarg: 1.5 to 2 hours (about 50 km).",
          "Gulmarg to Doodhpathri: about 2.5 hours via Magam.",
          "Srinagar to Pahalgam: 2.5 to 3 hours (about 90 km).",
          "Pahalgam to Sonamarg: 4.5 to 5 hours via Srinagar.",
          "Srinagar to Sonamarg: about 2.5 hours (about 80 km).",
          "Srinagar to Gurez (Dawar): 6 to 7 hours over the Razdan Pass.",
        ],
      },
      {
        h: "Ten days by month: what changes",
        list: [
          "March: snow lingers in Gulmarg; the Tulip Garden may open at the end of the month.",
          "April: tulips and almond blossom in Srinagar; Gulmarg still snowy at Phase 2.",
          "May and June: everything open including Gurez from late May; the busiest weeks for Indian families.",
          "July and August: green and occasionally rainy; the Amarnath Yatra affects traffic near Pahalgam and Sonamarg on some days.",
          "September and October: clear skies, cool nights, apple harvest and the first chinar colours.",
          "November: chinars at their best early in the month; first snow possible in Gulmarg late in the month.",
          "December to February: snow everywhere; plan Gulmarg-heavy itineraries and keep a buffer.",
        ],
      },
      {
        h: "Ten days for families with children",
        p: [
          "Families do best with fewer hotel changes. A family version is four nights in Srinagar, using the houseboat for one, with Gulmarg and Doodhpathri as day trips; then three nights in Pahalgam and two in Sonamarg or back in Srinagar. Children enjoy the shikara, the Gondola, pony rides in Pahalgam and sledges in Gulmarg. Ask for interconnecting or family rooms, and an Innova for comfort on long drives.",
        ],
      },
      {
        h: "Ten days for honeymooners",
        p: [
          "Couples usually prefer two houseboat nights split between Dal and the quieter Nigeen Lake, three nights in Gulmarg with a room facing the meadow, three nights in a riverside hotel in Pahalgam, and a last night in Srinagar. Ask your agent for a candlelight dinner or room decoration only if you want it: these are usually extra.",
        ],
      },
      {
        h: "Ten days on a budget",
        list: [
          "Choose a standard houseboat and budget hotels, and keep the car shared for families or friends.",
          "Do Gulmarg and Sonamarg as day trips from Srinagar to avoid the pricier resort hotels.",
          "Travel in the shoulder months: September, early October, November and March.",
          "Book flights early and avoid Christmas to New Year and the May to June peak.",
          "Use the Gondola's Phase 1 only if the weather at Phase 2 is poor.",
        ],
      },
      {
        h: "Common mistakes on a 10-day Kashmir trip",
        list: [
          "Changing hotels every night: it wastes hours in packing and check-ins.",
          "Planning Sonamarg or Gurez in deep winter without checking the road.",
          "Not booking the Gondola online in peak weeks.",
          "Leaving no spare day for weather.",
          "Assuming the package car does Aru and Betaab: in Pahalgam, union taxis do that sightseeing.",
        ],
      },
    ],
    faqs: [
      { q: "How should I split 10 days in Kashmir?", a: "Three nights in Srinagar, two in Gulmarg, three in Pahalgam and one in Sonamarg, with Doodhpathri or Yusmarg as a day trip." },
      { q: "Is 10 days in Kashmir good for families?", a: "Yes. Families should change hotels less: four nights in Srinagar with day trips, then Pahalgam and Sonamarg." },
      { q: "Which order is best for a Kashmir circuit?", a: "Srinagar, Gulmarg, Pahalgam, Sonamarg. Avoid ending in Pahalgam, which is furthest from the airport." },
    ],
  },

  "kashmir-tour-package-what-to-expect": {
    sections: [
      {
        h: "Arrival day: what happens",
        p: [
          "Your driver meets you outside the arrivals hall at Srinagar airport, usually with a name board. Most packages take you straight to your houseboat or hotel; on a houseboat package, you cross the lake by shikara with your luggage. Expect to fill a short registration at check-in and show ID for every adult. Foreign nationals show passports and visas, and the hotel files Form C.",
        ],
      },
      {
        h: "Meal plans explained",
        list: [
          "CP (continental plan): breakfast only.",
          "MAP (modified American plan): breakfast and dinner; the most common in Kashmir packages.",
          "AP (American plan): all three meals; rare, because you are out sightseeing at lunchtime.",
          "Houseboats almost always include breakfast and dinner, cooked on board or in the owner's kitchen boat.",
          "Ask for vegetarian, Jain or children's meals in advance; most hotels can manage with notice.",
        ],
      },
      {
        h: "Houseboat categories",
        p: [
          "Houseboats are graded by the houseboat owners' association and the tourism department into categories such as super deluxe (luxury), deluxe, A, B, C and D. Super deluxe and deluxe boats have carved walnut-wood interiors, attached bathrooms and heating. The category describes the boat and its fittings, not the view; a boat further out on Nigeen Lake can be quieter and better than one in a crowded row on Dal Lake.",
        ],
      },
      {
        h: "Gondola tickets: why they are separate",
        p: [
          "The Gulmarg Gondola is run by the Jammu and Kashmir Cable Car Corporation (JKCCC). Tickets are sold for Phase 1 and Phase 2 separately, online on the official JKCCC portal and at the counters. Because Phase 2 can close at short notice for wind or snow, many agents leave tickets to you so you can choose on the day. If your agent includes the Gondola, ask which phase and what happens if it is closed.",
        ],
      },
      {
        h: "Ponies, guides and sledges",
        p: [
          "In Gulmarg, Pahalgam and Sonamarg you will meet pony owners, guides and sledge pullers. Rates for many routes are fixed by the local authorities and pony associations; ask to see the rate list, agree the destination and the price before you start, and pay at the end. Tips are welcome but not compulsory. Children and senior travellers often enjoy pony rides on the meadows; check that helmets are provided for children.",
        ],
      },
      {
        h: "Tipping and small costs",
        list: [
          "Drivers: a tip at the end of the trip is customary if you are happy with the service.",
          "Houseboat staff: a tip to the house boy and cook when you leave.",
          "Shikara: included in the package for one ride; extra rides are paid directly at the official rate.",
          "Garden entry: small tickets at each Mughal garden.",
          "Parking in Gulmarg and Pahalgam: usually included in the package car cost; confirm.",
        ],
      },
      {
        h: "Weather changes and what the agent can do",
        p: [
          "Snow, rain or a road closure can change the plan. A good agent swaps days, for example doing Pahalgam before Gulmarg if the Gulmarg road is snowbound, rather than cancelling sightseeing. What they cannot control is a flight delay or a highway closure. Ask before booking what happens if a day is lost to weather: whether a hotel night is refunded, moved, or lost.",
        ],
      },
      {
        h: "Payment and cancellation",
        p: [
          "Most Kashmir agents ask for an advance to confirm hotels, often 25 to 50 percent, and the balance before or on arrival. Get the payment schedule and the cancellation policy in writing: how much is refunded if you cancel 30, 15 or 7 days before travel, and what happens if hotels charge for cancellation. Pay to a business account in the agent's name and keep receipts.",
        ],
      },
    ],
    faqs: [
      { q: "What is MAP in a Kashmir package?", a: "Modified American Plan: breakfast and dinner included. It is the most common meal plan in Kashmir." },
      { q: "What are houseboat categories in Kashmir?", a: "Categories such as super deluxe, deluxe, A, B, C and D describe the boat's fittings, not the view." },
      { q: "Are pony rides included in Kashmir packages?", a: "Usually not. Agree the price at the official rate before the ride and pay at the end." },
    ],
  },

  "camping-in-kashmir": {
    sections: [
      {
        h: "The Kashmir Great Lakes trek",
        p: [
          "The best-known camping trek in Kashmir starts near Sonamarg and crosses high passes to a chain of alpine lakes, including Vishansar, Kishansar, Gadsar, Satsar and the twin lakes of Gangbal and Nundkol, ending at Naranag. It usually takes about seven days and reaches around 4,100 m at its highest pass. Campsites sit beside the lakes and in wide meadows. It is a moderate to difficult trek for fit walkers, with registered operators running batches from July to mid-September.",
        ],
      },
      {
        h: "Tarsar Marsar from Aru",
        p: [
          "Starting from Aru valley near Pahalgam, the Tarsar Marsar trek visits two lakes set below steep ridges, with camps at Lidderwat, Shekwas and beside Tarsar lake. It usually takes five to seven days and is a little easier than the Great Lakes trek. The meadows around Lidderwat are a good overnight even if you do not go further.",
        ],
      },
      {
        h: "Gangbal and Naranag",
        p: [
          "Naranag, with its ruined 8th-century temples, is the start of a steep climb to Trunkhol and the high meadows below Mount Harmukh, where Gangbal lake sits. Two to three days is enough for a camping trip to the lake and back. Gangbal is also the end point of the Great Lakes trek.",
        ],
      },
      {
        h: "Riverside camping in Sonamarg",
        p: [
          "Sonamarg has seasonal camps along the Sindh river, from simple tents to large tents with beds and attached bathrooms. They are popular with families and groups who want one night under canvas without trekking. Nights are cold even in July; camps usually provide thick quilts and hot water on request.",
        ],
      },
      {
        h: "Camping in Gurez",
        p: [
          "Gurez has riverside camps on the Kishanganga near Dawar and in villages along the valley, open roughly from June to September. The setting is quiet, with the river, wooden houses and the pyramid-shaped Habba Khatoon peak. Electricity and mobile signal are limited, which is part of the appeal.",
        ],
      },
      {
        h: "A typical day in a trekking camp",
        list: [
          "Wake up around 6 am with tea brought to the tent.",
          "Breakfast and pack the day bag; porters or ponies carry the tents.",
          "Walk four to seven hours with a packed lunch, stopping at lakes and meadows.",
          "Reach the next camp by mid-afternoon, with tents already pitched or pitched soon after.",
          "Evening tea, soup and dinner in the kitchen tent; early night as temperatures drop.",
        ],
      },
      {
        h: "Fitness and acclimatisation",
        p: [
          "The Great Lakes and Tarsar Marsar treks go above 3,500 m. Train for a month before: walking with a loaded backpack, stairs and some running. Spend a night in Sonamarg or Aru before starting to adjust to the altitude. Drink water regularly, go slowly on the passes, and tell your guide immediately about headache, nausea or breathlessness at rest, which can be signs of altitude sickness.",
        ],
      },
      {
        h: "Food and water at camp",
        p: [
          "Trek operators serve simple vegetarian meals: rice, dal, vegetables, roti, porridge, and soup. Water comes from streams and is boiled or filtered. Carry your own bottle and purification tablets as a backup. In fixed camps, Kashmiri dishes and non-vegetarian food are often available.",
        ],
      },
    ],
    faqs: [
      { q: "How long is the Kashmir Great Lakes trek?", a: "Usually about seven days from near Sonamarg to Naranag, reaching around 4,100 m at the highest pass." },
      { q: "Is Tarsar Marsar easier than the Great Lakes trek?", a: "It is usually considered a little easier and shorter, five to seven days from Aru valley." },
      { q: "Can I camp in Sonamarg without trekking?", a: "Yes. Seasonal riverside camps in Sonamarg are reachable by car and suit families and groups." },
    ],
  },

  "naseem-bagh-srinagar": {
    sections: [
      {
        h: "The chinar and Kashmir",
        p: [
          "The chinar, a large plane tree with five-lobed leaves, is the tree most associated with Kashmir. It is believed to have been brought to the valley from Persia, and the Mughals planted it widely in their gardens. Chinars can live for several hundred years and grow very large. Today they are protected in Jammu and Kashmir: cutting or even pruning a chinar needs official permission. Naseem Bagh is one of the best places to see a grove of them together.",
        ],
      },
      {
        h: "Why chinars turn red in autumn",
        p: [
          "As days shorten and nights turn cold in October, the green pigment in the leaves breaks down and the red and orange pigments take over. The colour changes from yellow-green to gold, then rust and deep red, usually peaking in the first half of November. A dry, sunny autumn gives the brightest colours; an early snow can strip the trees quickly. Ask locally in the last week of October for the best days.",
        ],
      },
      {
        h: "Photography tips for Naseem Bagh",
        list: [
          "Go in the morning, when light comes low through the trees and there are fewer people.",
          "Use the fallen leaves as foreground and the trunks as frames.",
          "A polarising filter deepens the reds and cuts glare from the lake.",
          "Respect the campus: do not set up tripods on paths or photograph students without asking.",
          "Combine with Nishat and Shalimar in the afternoon for more chinar shots.",
        ],
      },
      {
        h: "Other places to see chinars in Srinagar",
        list: [
          "Nishat Bagh and Shalimar Bagh: large old chinars along the terraces.",
          "Chinar Bagh on the Jhelum: a riverside grove near the city centre.",
          "The Hazratbal shore, next to Naseem Bagh, has chinars along the lake.",
          "Char Chinar: a small island in Dal Lake named for its four chinars, reached by shikara.",
          "Badamwari and the Hari Parbat slopes: almond blossom in spring, chinars in autumn.",
        ],
      },
      {
        h: "Naseem Bagh and the University of Kashmir",
        p: [
          "The University of Kashmir was established in 1948, and its Hazratbal campus grew up beside Naseem Bagh. The grove is part of the campus today, which keeps it green and quiet. Students study and walk under the trees; visitors are guests. If you are not allowed in on a given day, the chinars along the Hazratbal road and at Nishat give a similar autumn feel.",
        ],
      },
      {
        h: "Where to stay near Naseem Bagh",
        p: [
          "Nigeen Lake, a few minutes away, has quieter houseboats than Dal Lake and is the best base for this part of Srinagar. Hotels in Hazratbal and along the northern Dal shore are also close. From the Boulevard area, it is an easy half-day trip.",
        ],
      },
      {
        h: "Autumn trip plan with Naseem Bagh",
        days: [
          "Arrive in Srinagar; evening shikara on Dal Lake.",
          "Naseem Bagh and Hazratbal in the morning; Nishat and Shalimar in the afternoon.",
          "Pampore saffron fields in bloom (late October to early November) and Awantipora.",
          "Gulmarg in autumn colours; first snow is possible in late November.",
          "Pahalgam: Aru and Betaab valleys turning gold.",
        ],
      },
    ],
    faqs: [
      { q: "Why is the chinar tree important in Kashmir?", a: "It is the tree most associated with Kashmir, planted widely by the Mughals and now protected; cutting one needs official permission." },
      { q: "When do the chinars turn red in Srinagar?", a: "From late October, usually peaking in the first half of November." },
      { q: "Where else can I see chinars in Srinagar?", a: "Nishat Bagh, Shalimar Bagh, Chinar Bagh on the Jhelum and Char Chinar island on Dal Lake." },
    ],
  },

  "hidden-places-in-jammu-and-kashmir": {
    sections: [
      {
        h: "How to reach the offbeat valleys",
        list: [
          "Gurez and Tulail: from Srinagar via Bandipora and the Razdan Pass; 6 to 7 hours to Dawar.",
          "Bangus and Lolab: from Srinagar via Sopore and Kupwara; 3 to 4 hours to Lolab, longer to Bangus on a rough road.",
          "Keran and Teetwal: from Kupwara; registration needed.",
          "Daksum and Sinthan Top: from Srinagar via Anantnag and Kokernag; about 3 hours to Daksum.",
          "Aharbal: from Srinagar via Shopian or Kulgam; about 2.5 hours.",
          "Warwan: from Sinthan Top via Inshan, in Kishtwar district; a full day from Srinagar.",
          "Bhaderwah: from Jammu via Batote and Doda; 6 to 7 hours.",
          "Sanasar: from Jammu via Patnitop; about 3 hours.",
          "Paddar and Machail: from Kishtwar; long, rough roads.",
        ],
      },
      {
        h: "Where to stay in offbeat Kashmir",
        p: [
          "Expect simple stays. Gurez has homestays, guesthouses and tourist huts around Dawar. Lolab and Daksum have government tourist bungalows and a few guesthouses. Bhaderwah and Patnitop have hotels in the town and resorts nearby. In Bangus, Warwan and Tulail, stays are basic homestays or camps. Book through a local agent who can confirm what is open, because many places close in winter.",
        ],
      },
      {
        h: "A 7-day offbeat Kashmir plan",
        days: [
          "Srinagar arrival and old city walk.",
          "Drive to Gurez via Razdan Pass.",
          "Gurez: Dawar, the Kishanganga and Habba Khatoon peak.",
          "Back to Srinagar via Wular lake viewpoints.",
          "South Kashmir: Achabal, Kokernag and on to Daksum.",
          "Sinthan Top and back via Aharbal waterfall.",
          "Doodhpathri or Yusmarg and depart.",
        ],
      },
      {
        h: "A 5-day offbeat Jammu plan",
        days: [
          "Jammu arrival; drive to Patnitop and Sanasar.",
          "Sanasar meadows, Nathatop and a short walk in the deodar forests.",
          "Drive to Bhaderwah.",
          "Bhaderwah: Guptganga, Jai valley and the meadows towards Padri.",
          "Back to Jammu via Batote.",
        ],
      },
      {
        h: "Culture of the quieter valleys",
        p: [
          "The offbeat valleys show a different side of the region. In Gurez, the people are Dards who speak Shina, and the log houses are built differently from those in the main valley. Bhaderwah has its own language, Bhadarwahi, and the Mela Patt festival. The Gujjar and Bakarwal herders take their flocks to high meadows like Bangus and Warwan each summer, and you may see their tents and horses on the trail. Ask before taking photographs, and buy locally where you can.",
        ],
      },
      {
        h: "Responsible travel in offbeat places",
        list: [
          "Carry back all plastic; waste systems are limited in remote valleys.",
          "Dress modestly and ask before photographing people.",
          "Use local guides and homestays so that money stays in the valley.",
          "Do not light fires in forests or meadows.",
          "Respect military areas and do not photograph installations or checkposts.",
        ],
      },
    ],
    faqs: [
      { q: "What is the best offbeat trip from Jammu?", a: "Patnitop and Sanasar for a short trip, or Bhaderwah for a longer one in summer." },
      { q: "Are there hotels in Gurez?", a: "There are no large hotels. Stay in homestays, guesthouses and tourist huts around Dawar." },
      { q: "Which language is spoken in Gurez?", a: "Shina, the language of the Dard people of Gurez, along with Kashmiri and Urdu." },
    ],
  },
};

export function withPurewaveExtras(posts: BlogPost[], ...extras: Record<string, Extra>[]): BlogPost[] {
  return posts.map((p) => {
    const add = extras.map((e) => e[p.slug]).filter(Boolean) as Extra[];
    if (!add.length) return p;
    return {
      ...p,
      sections: [...p.sections, ...add.flatMap((a) => a.sections ?? [])],
      faqs: [...p.faqs, ...add.flatMap((a) => a.faqs ?? [])],
    };
  });
}
