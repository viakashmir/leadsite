import type { BlogPost } from "./types";

// Pure Wave gap guides, batch 1 part 1 (2026-12-11): the Kashmir topics
// purewavetravelskashmir.com has a page for and we did not (2-day and 10-day
// plans, what a package includes, camping, Naseem Bagh, hidden places, film
// shoots, weddings). Fees, timetables and permit rules change, so each is
// stated with a pointer to the official source. Baisaran meadow has been
// closed since April 2025 and is never suggested.

const DATE = "2026-12-11";

export const PUREWAVE_GAPS_1: BlogPost[] = [
  {
    slug: "kashmir-2-day-itinerary",
    title: "Kashmir 2 Day Itinerary: Srinagar and Gulmarg in One Night, Plans by Season",
    description: "A realistic 2-day Kashmir plan: Srinagar sights and a shikara on day 1, Gulmarg and the Gondola on day 2, with winter, tulip and houseboat versions.",
    category: "Itineraries",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "Two days in Kashmir is enough for Srinagar and one day trip, not for the whole valley. The plan that works is one night in Srinagar: arrive by noon, see the Mughal gardens and take a sunset shikara on Dal Lake on day one, then spend day two in Gulmarg with the Gondola and fly out in the evening, or take Sonamarg instead in summer. Pahalgam is too far to add as a day trip on a two-day visit. Book the earliest flight in and a late afternoon flight out, use a private cab for both days, and keep the plan simple; weather in the mountains, not distance, is what usually breaks a short trip.",
    sections: [
      {
        h: "Is 2 days enough for Kashmir?",
        p: [
          "Two days is enough to see Srinagar properly and one of the mountain resorts. It is not enough for Pahalgam, which is about 90 km and two and a half to three hours each way, or for Gurez, Doodhpathri and the other quieter valleys. If you have a long weekend, add a third day for Pahalgam and stay a night there.",
          "A two-day trip suits business travellers with a free weekend, people already in Jammu or Ladakh, and anyone who wants to see whether they like Kashmir before planning a longer holiday.",
        ],
      },
      {
        h: "Day 1: Srinagar, the Mughal gardens and a shikara",
        days: [
          "Land at Srinagar airport (SXR) by late morning. The drive to the Boulevard on Dal Lake takes 30 to 45 minutes.",
          "After lunch, drive along the lake to the Mughal gardens: Nishat Bagh and Shalimar Bagh are a few minutes apart; Chashme Shahi and Pari Mahal sit higher up the hill with views over the lake.",
          "Late afternoon, take a shikara from one of the Boulevard ghats for about an hour as the light turns gold, past the floating gardens and the houseboats.",
          "Evening on the Boulevard or in a houseboat on Dal or Nigeen Lake. Try kahwa and a light wazwan dish such as rogan josh or yakhni.",
        ],
      },
      {
        h: "Day 2: Gulmarg and the Gondola",
        days: [
          "Leave Srinagar by 7.30 am; Gulmarg is about 50 km, a drive of one and a half to two hours via Tangmarg.",
          "Take the Gulmarg Gondola: Phase 1 to Kongdoori runs in most weather, Phase 2 to Apharwat depends on wind and snow. Book tickets online on the official JKCCC portal before you travel; counter tickets sell out in season.",
          "Walk the meadow, see St Mary's Church and the old golf course, or try a sledge ride in winter.",
          "Leave Gulmarg by 2 pm to reach Srinagar airport in time for a late afternoon flight. In winter, keep a buffer: snow at Tangmarg can slow the road down.",
        ],
      },
      {
        h: "Summer version: Sonamarg instead of Gulmarg",
        p: [
          "From May to October, Sonamarg is a good alternative for day two. It is about 80 km from Srinagar, two and a half hours along the Sindh river. Walk or ride towards the Thajiwas glacier, and be back in Srinagar by early evening. Sonamarg needs a little more time than Gulmarg, so pair it with an evening flight. In winter, the road beyond Gagangir is often closed after snow, so Gulmarg is the safer choice from December to March.",
        ],
      },
      {
        h: "Winter version: snow in 2 days",
        list: [
          "Fly in on the morning flight; afternoon flights are the ones most often delayed in fog and snow.",
          "Day 1: Srinagar gardens are bare in winter, so spend the afternoon at the old city, Hazratbal and the Shankaracharya temple instead, and take a short shikara if the lake is not frozen at the edges.",
          "Day 2: Gulmarg for snow. Rent boots and a coat at Tangmarg, and use a 4x4 or a car with chains if the road needs it.",
          "Book the return for the next day if your schedule allows; a fresh snowfall can close the Gulmarg road or delay flights for a few hours.",
        ],
      },
      {
        h: "Tulip season version (late March to April)",
        p: [
          "In tulip season, start day one at the Indira Gandhi Memorial Tulip Garden below the Zabarwan hills, then visit Botanical Garden next door and Nishat Bagh. The garden is open for only a few weeks a year, usually from late March to late April depending on the bloom; the dates are announced by the Floriculture Department each year. Go early in the morning to avoid the crowds, then keep Gulmarg for day two.",
        ],
      },
      {
        h: "Where to stay for one night",
        list: [
          "A houseboat on Dal or Nigeen Lake: the most Kashmiri night, and a shikara ride is part of arriving.",
          "A hotel on or near the Boulevard: easy access to the gardens and quick departure for Gulmarg in the morning.",
          "Gulmarg itself: only if you arrive early on day one and want snow at sunrise; it adds driving on the day you fly out.",
        ],
      },
      {
        h: "What a 2-day plan costs and what to book",
        p: [
          "The main costs are flights, one night of stay, a private cab for both days, the shikara and the Gondola. The flight usually costs more than the rest of the trip combined, so book it first. Ask for a package that names the hotel or houseboat, includes the cab for both days with airport transfers, and lists exclusions clearly: Gondola tickets, pony rides and lunches are usually extra. In Gulmarg, local guides and pony owners will approach you; agree the price before any service.",
        ],
      },
      {
        h: "Common mistakes on a short Kashmir trip",
        list: [
          "Trying to add Pahalgam: two long drives leave no time to see it.",
          "Booking the last flight out: a delay means missing a connection the same evening.",
          "Not booking Gondola tickets online: in peak weeks the counter queue can take hours.",
          "Skipping the shikara because the trip is short: it takes an hour and is the most memorable part of Srinagar.",
        ],
      },
    ],
    faqs: [
      { q: "Is 2 days enough for Kashmir?", a: "It is enough for Srinagar and one day trip to Gulmarg or Sonamarg. For Pahalgam as well, plan at least three days." },
      { q: "What is the best 2-day itinerary for Kashmir?", a: "Day 1: Srinagar, the Mughal gardens and a sunset shikara. Day 2: Gulmarg and the Gondola, then fly out in the evening." },
      { q: "Can I visit Gulmarg and Sonamarg in 2 days?", a: "Only by skipping Srinagar sightseeing, and only in summer. One resort plus Srinagar is the better plan." },
      { q: "Can I do Pahalgam in a 2-day trip?", a: "It is about 2.5 to 3 hours each way from Srinagar, so it is not practical as a day trip on a 2-day visit. Add a third day and stay a night." },
      { q: "Should I stay on a houseboat for one night?", a: "Yes, if you can. One houseboat night is the most Kashmiri part of a short trip, and it is close to the gardens." },
      { q: "Can I see snow in Kashmir in 2 days?", a: "Yes, from about December to March in Gulmarg. Keep a buffer before your flight because snow can slow the Tangmarg road." },
      { q: "Do I need to book Gulmarg Gondola tickets in advance?", a: "In peak weeks, yes. Book on the official JKCCC portal; Phase 2 depends on the weather on the day." },
    ],
  },
  {
    slug: "kashmir-10-day-itinerary",
    title: "Kashmir 10 Day Itinerary: Srinagar, Gulmarg, Pahalgam, Sonamarg and Gurez or Doodhpathri",
    description: "A 9-night, 10-day Kashmir plan with houseboat, Gulmarg, Pahalgam, Sonamarg and a quiet valley, plus Vaishno Devi, Ladakh and winter versions.",
    category: "Itineraries",
    destination: "kashmir",
    date: DATE,
    intro:
      "Ten days, or nine nights, is the length at which Kashmir stops feeling rushed. The plan that works best is three nights in Srinagar including a houseboat, two nights in Gulmarg, three nights in Pahalgam, and one night in Sonamarg, with day trips to Doodhpathri or Yusmarg; in summer you can swap two Pahalgam nights for Gurez. Ten days also leaves room for weather, which is the real reason short Kashmir trips feel tight. Below is a day-by-day plan, versions for summer, winter and Vaishno Devi, and what to book.",
    sections: [
      {
        h: "Why 10 days in Kashmir",
        p: [
          "With five or six days you see Srinagar, Gulmarg, Pahalgam and Sonamarg mostly as day trips. With ten, you sleep in the mountains instead of driving back every evening, which means early mornings in the meadows before the day crowds arrive, and you reach one of the quieter valleys most visitors skip. You also have one or two spare days if a road closes after snow or rain.",
        ],
      },
      {
        h: "Day by day: the classic 10-day plan",
        days: [
          "Arrive in Srinagar. Shikara at sunset and a night on a houseboat on Dal or Nigeen Lake.",
          "Srinagar: Nishat, Shalimar and Chashme Shahi gardens, Pari Mahal and the Hazratbal shrine.",
          "Srinagar old city: Jamia Masjid, Khanqah of Shah Hamadan, the Jhelum bridges and a walk through the spice and copper markets. Early morning floating vegetable market on Dal Lake.",
          "Drive to Gulmarg (about 1.5 to 2 hours). Gondola Phase 1, and Phase 2 if the weather allows.",
          "Gulmarg: walk to Alpather in summer or ski and sledge in winter; or a day trip to Drung waterfall.",
          "Day trip to Doodhpathri or Yusmarg on the way back to Srinagar, then on to Pahalgam (about 2.5 to 3 hours from Srinagar), with stops at the Pampore saffron fields and Awantipora ruins.",
          "Pahalgam: Aru valley and Betaab valley by local union taxi.",
          "Pahalgam: Chandanwari, or a walk along the Lidder river; an easy rest day.",
          "Drive to Sonamarg (about 4.5 to 5 hours via Srinagar). Evening by the Sindh river.",
          "Sonamarg: Thajiwas glacier walk or pony ride in the morning, then back to Srinagar for an evening flight or a final night.",
        ],
      },
      {
        h: "Summer swap: Gurez instead of two Pahalgam nights",
        p: [
          "From about late May to October, when the Razdan Pass road from Bandipora is open, Gurez is the best use of two of your ten days. It is a long drive, about six to seven hours from Srinagar, and stays are simple homestays and huts around Dawar. You see the Kishanganga river, wooden villages and Habba Khatoon peak, with far fewer visitors than anywhere in the main circuit. Indian nationals carry ID; check current registration rules with your agent because Gurez is close to the Line of Control.",
        ],
      },
      {
        h: "Winter version: 10 days of snow",
        list: [
          "Srinagar 3 nights, with a frozen-edge Dal Lake morning and old city walks.",
          "Gulmarg 3 nights for skiing, sledging and the Gondola; take a ski lesson if you are a beginner.",
          "Pahalgam 2 nights: snow-covered Betaab and Aru when the roads are open.",
          "Sonamarg as a day trip only if the road beyond Gagangir is open after snow clearance; otherwise a second day in Gulmarg.",
          "Keep one day free for weather. Fresh snow can close the Pahalgam and Sonamarg roads or delay flights.",
        ],
      },
      {
        h: "With Vaishno Devi: 10 days from Katra",
        days: [
          "Reach Katra by train. Night in Katra.",
          "Vaishno Devi yatra to the Bhawan on foot, by pony, palki or helicopter to Sanjichhat; register on the shrine board's official site.",
          "Vande Bharat from Katra to Srinagar (about 3 hours). Shikara and houseboat night.",
          "Srinagar gardens and Hazratbal.",
          "Gulmarg overnight.",
          "Gulmarg morning, drive to Pahalgam.",
          "Pahalgam: Aru and Betaab.",
          "Pahalgam: Chandanwari or rest.",
          "Sonamarg day trip and night in Srinagar.",
          "Fly home from Srinagar.",
        ],
      },
      {
        h: "With Ladakh: Kashmir and Leh in 10 days",
        p: [
          "In summer, a common 10-day plan is five nights in Kashmir and five in Ladakh: Srinagar, Gulmarg and Sonamarg, then the drive over Zoji La to Kargil and on to Leh, flying home from Leh. Spend at least one rest day in Leh before going higher to Nubra or Pangong, because of the altitude. The road over Zoji La is usually open from about May to November; check before you book.",
        ],
      },
      {
        h: "Which hotels and car to ask for",
        list: [
          "Srinagar: one houseboat night and two hotel nights is the most common mix.",
          "Gulmarg: book early for December to March and the May to June holidays; rooms are limited.",
          "Pahalgam: riverside hotels on the Lidder are worth the extra.",
          "A private car for the whole trip; in Pahalgam and Sonamarg, local union taxis do the sightseeing beyond the town.",
          "An Innova or similar for families of five or more and for long drives like Gurez.",
        ],
      },
      {
        h: "What a 10-day package should list",
        list: [
          "Every hotel and houseboat by name, with meal plan.",
          "The car type and whether it stays with you for all ten days.",
          "Which sightseeing is by your car and which by union taxi.",
          "Exclusions: flights, Gondola tickets, pony rides, ski equipment, lunches.",
          "A local contact and a written cancellation policy.",
        ],
      },
    ],
    faqs: [
      { q: "Is 10 days too long for Kashmir?", a: "No. Ten days lets you stay in Gulmarg, Pahalgam and Sonamarg instead of day-tripping, add a quiet valley like Gurez or Doodhpathri, and keep a spare day for weather." },
      { q: "What is the best 10-day Kashmir itinerary?", a: "Three nights in Srinagar with a houseboat, two in Gulmarg, three in Pahalgam and one in Sonamarg, with Doodhpathri or Yusmarg as a day trip." },
      { q: "Can I add Gurez to a 10-day Kashmir trip?", a: "Yes, from about late May to October when the Razdan Pass road is open. Swap two Pahalgam nights for two nights in Gurez." },
      { q: "Can I combine Kashmir and Ladakh in 10 days?", a: "Yes, in summer: five nights in Kashmir, then drive over Zoji La to Kargil and Leh, with a rest day in Leh before going higher." },
      { q: "Can I add Vaishno Devi to a 10-day Kashmir trip?", a: "Yes. Start in Katra for the yatra, then take the Vande Bharat to Srinagar and continue with the Kashmir plan." },
      { q: "Is 10 days in Kashmir good in winter?", a: "Yes, especially for skiing and snow. Spend three nights in Gulmarg and keep a spare day, because snow can close roads." },
      { q: "Is Baisaran included in Pahalgam sightseeing?", a: "No. Baisaran meadow has been closed to visitors since April 2025. Pahalgam sightseeing covers Aru, Betaab and Chandanwari." },
    ],
  },
  {
    slug: "kashmir-tour-package-what-to-expect",
    title: "What to Expect from a Kashmir Tour Package: Inclusions, Union Taxis, Hotels and Hidden Costs",
    description: "What a Kashmir package really includes, what it leaves out (Gondola, union taxis, ponies), how hotels and cabs work, and questions to ask before paying.",
    category: "Planning",
    destination: "kashmir",
    date: DATE,
    intro:
      "A Kashmir tour package usually includes your hotels and houseboat with breakfast and dinner, a private cab with driver from the airport for the whole trip, one shikara ride, and the sightseeing drives between Srinagar, Gulmarg, Pahalgam and Sonamarg. It usually does not include flights, the Gulmarg Gondola, the local union taxis you must use in Pahalgam and Sonamarg, pony rides, lunches and entry tickets. Knowing those exclusions in advance is what separates a good Kashmir trip from one full of surprise payments. This guide explains each part of a package and the questions to ask before you pay.",
    sections: [
      {
        h: "What is normally included",
        list: [
          "Stays: named hotels and usually one houseboat night, on a breakfast and dinner (MAP) plan.",
          "Transport: a private car with driver from airport pickup to drop, for all the transfers and sightseeing in the itinerary.",
          "One shikara ride on Dal Lake, usually about an hour.",
          "Sightseeing drives to the Mughal gardens and to Gulmarg, Pahalgam and Sonamarg as listed.",
          "Driver allowances, tolls, parking and fuel for the itinerary.",
          "Taxes on the package price.",
        ],
      },
      {
        h: "What is normally not included",
        list: [
          "Flights or trains to Srinagar, Jammu or Katra.",
          "Gulmarg Gondola tickets for Phase 1 and Phase 2, booked on the official JKCCC portal.",
          "Union taxis in Pahalgam (Aru, Betaab, Chandanwari) and Sonamarg (towards Zero Point), which outside cars are not allowed to use for that sightseeing.",
          "Pony rides, sledges, guides, ski equipment and lessons.",
          "Lunches, snacks and drinks.",
          "Entry tickets to gardens and monuments, which are small.",
          "Personal expenses, tips, and anything not written in the itinerary.",
        ],
      },
      {
        h: "How union taxis work in Pahalgam and Sonamarg",
        p: [
          "In Pahalgam and Sonamarg, local taxi unions run the sightseeing beyond the town. Your package cab brings you to the town and takes you back, but for Aru valley, Betaab valley and Chandanwari in Pahalgam, and for the onward trips in Sonamarg, you hire a union taxi at the stand. Rates are fixed by the union and displayed or available at the counter. This is the most common surprise for first-time visitors, so check whether your package includes these taxis or leaves them to you.",
        ],
      },
      {
        h: "Hotels: what the category really means",
        p: [
          "Packages are sold as budget, deluxe, premium or luxury. The names mean different things to different agents, so ask for the hotel names for every night and look them up. In Pahalgam, riverside hotels on the Lidder cost more than those in the market; in Gulmarg, rooms are limited and the best ones book out early for winter. A houseboat category (deluxe, A class, super deluxe) is set by the houseboat owners and describes the boat, not the lake view.",
        ],
      },
      {
        h: "The car: which type and for how long",
        list: [
          "Sedans such as a Dzire or Etios suit two to three people.",
          "An Innova or Crysta suits families of four to six and long drives.",
          "A tempo traveller suits groups of eight to twelve.",
          "Check whether the car stays with you for all days or only for transfers, and whether airport pickup is included on arrival day.",
          "In winter, ask whether a 4x4 or chains are arranged for Gulmarg after snowfall.",
        ],
      },
      {
        h: "Questions to ask before paying",
        list: [
          "Can I have the hotel names for each night in writing?",
          "Is the car with me for all days, and which type?",
          "Are union taxis in Pahalgam and Sonamarg included?",
          "Is the Gondola included, and if so which phase?",
          "What is the cancellation policy, in writing?",
          "Who is my contact in Kashmir during the trip?",
          "Which places in the itinerary are open in my travel month?",
        ],
      },
      {
        h: "Places that may be closed or seasonal",
        list: [
          "Baisaran meadow above Pahalgam has been closed to visitors since April 2025; a package that lists it is out of date.",
          "Sonamarg beyond Gagangir and the Zoji La road are often closed after snowfall in winter.",
          "Gurez and the Razdan Pass road are open roughly from late May to October.",
          "The Tulip Garden opens for only a few weeks, usually late March to April.",
          "Gondola Phase 2 depends on wind, snow and avalanche control on the day.",
        ],
      },
      {
        h: "Red flags in a Kashmir package",
        list: [
          "\"Hotel or similar\" for every night with no names.",
          "Prices far below every other quote for the same dates and hotels.",
          "Sightseeing listed that is closed or impossible in your travel month.",
          "Full payment demanded upfront with no written cancellation terms.",
          "No phone number of anyone actually based in Kashmir.",
        ],
      },
      {
        h: "How to compare quotes fairly",
        p: [
          "Two quotes for the same number of nights can differ by a lot simply because of the hotels, the car, and what is included. Put the quotes side by side: same hotels or category, same car, same meal plan, same inclusions. Then compare price. On Tavel Package you can get up to three quotes from local Kashmir agents for the same plan, which makes this comparison easy.",
        ],
      },
    ],
    faqs: [
      { q: "What does a Kashmir tour package usually include?", a: "Hotels and a houseboat with breakfast and dinner, a private car with driver for the whole trip, one shikara ride and the sightseeing drives in the itinerary." },
      { q: "Is the Gulmarg Gondola included in a Kashmir package?", a: "Usually not. Gondola tickets are booked separately on the official JKCCC portal; ask your agent if they include it." },
      { q: "What are union taxis in Pahalgam?", a: "Local taxis run by the Pahalgam taxi union. They do the sightseeing to Aru, Betaab and Chandanwari, which outside package cars are not allowed to cover." },
      { q: "Are flights included in Kashmir packages?", a: "Most Kashmir packages are land-only, from Srinagar airport. Some agents add flights on request." },
      { q: "Is Baisaran included in Pahalgam sightseeing?", a: "No. Baisaran meadow has been closed to visitors since April 2025. Any package that lists it is out of date." },
      { q: "What are the hidden costs in a Kashmir trip?", a: "Gondola tickets, union taxis, pony rides, lunches, entry tickets and tips are the usual extra costs. Ask for them in writing." },
      { q: "How do I know if a Kashmir package is genuine?", a: "It names every hotel, states the car type, lists inclusions and exclusions, gives a written cancellation policy and a local contact." },
    ],
  },
  {
    slug: "camping-in-kashmir",
    title: "Camping in Kashmir: Best Campsites, Season, Permits and Safety",
    description: "Where to camp in Kashmir (Sonamarg, Gurez, Aru, Lidderwat, Gangbal, Doodhpathri), the June to September season, permits, weather and what to pack.",
    category: "Adventure",
    destination: "kashmir",
    date: DATE,
    intro:
      "Camping in Kashmir is a summer activity: the season runs roughly from June to September, when the high meadows are free of snow. The easiest options are fixed camps with tents, beds and meals at Sonamarg, Gurez, Pahalgam and Aru valley, which you reach by car. For wilder camping, you join a trek: the Kashmir Great Lakes route from Sonamarg, the Tarsar Marsar trek from Aru, or Gangbal from Naranag, with a registered local operator who handles permits, guides and porters. Wild camping alone is not a good idea in Kashmir: many areas need registration, weather changes fast, and some valleys are close to sensitive border zones.",
    sections: [
      {
        h: "Best places to camp in Kashmir",
        list: [
          "Sonamarg: riverside camps along the Sindh, and the start of the Kashmir Great Lakes trek. Easy to reach, good for a first camp.",
          "Aru valley near Pahalgam: meadow camps and the start of the Tarsar Marsar and Lidderwat routes.",
          "Lidderwat: a meadow camp a day's walk from Aru, by the Lidder river.",
          "Gurez: riverside camps on the Kishanganga near Dawar, open when the Razdan Pass road is open.",
          "Gangbal and Naranag: high lakes below Harmukh, reached on a two or three-day trek.",
          "Doodhpathri and Yusmarg: day visits and a few seasonal camps; check current arrangements with your agent.",
        ],
      },
      {
        h: "When is the camping season?",
        p: [
          "Fixed camps at Sonamarg, Aru and Gurez usually run from June to September, with some opening in late May and closing in early October depending on snow. The high trekking camps at the lakes are reliable from about July to mid-September. July and August bring occasional rain and the greenest meadows; September is clearer and colder at night. Outside these months, nights drop below freezing and snow can block routes.",
        ],
      },
      {
        h: "Fixed camps vs trekking camps",
        list: [
          "Fixed camps: walk-in tents with beds, blankets, attached or shared toilets, and meals. Reached by car. Good for families and first-timers.",
          "Trekking camps: two-person tents, sleeping bags and mats, kitchen and toilet tents carried by porters or ponies. Reached only on foot.",
          "Glamping: larger tents with proper beds and private bathrooms at a few places near Sonamarg and Pahalgam, at a higher price.",
        ],
      },
      {
        h: "Permits and registration",
        p: [
          "For treks like the Kashmir Great Lakes and Tarsar Marsar, trekkers must register and carry ID, and on some routes pass army or police checkposts where your documents are checked. Registered operators arrange this. Foreign nationals should check the current rules before booking, because some areas near the Line of Control are restricted. For fixed camps, your ID is enough. Rules change, so confirm with your operator and the J&K Tourism department when you plan.",
        ],
      },
      {
        h: "What to pack for camping in Kashmir",
        list: [
          "A warm down or fleece jacket: night temperatures in high camps can fall close to zero even in August.",
          "Thermal layers, a woollen cap and gloves.",
          "A rain jacket and pack cover for July and August.",
          "Trekking shoes with good grip; meadows are wet in the morning.",
          "Sunscreen, sunglasses and a cap: the sun is strong at altitude.",
          "A torch or headlamp, a water bottle and purification tablets.",
          "Basic medicines, including for altitude headaches and stomach upsets.",
        ],
      },
      {
        h: "Safety tips",
        list: [
          "Camp with a registered operator or at an established campsite, not alone.",
          "Stay away from riverbeds at night; rivers rise after rain or snowmelt upstream.",
          "Respect wildlife: black bears live in these forests; do not leave food outside the tent.",
          "Carry cash: there are no ATMs at the camps and mobile networks are patchy beyond the towns.",
          "Follow your guide on weather: turn back if a storm is forecast on a pass.",
          "Leave no trace: carry all plastic back down.",
        ],
      },
      {
        h: "Camping with family and children",
        p: [
          "For families, a fixed riverside camp at Sonamarg or Aru for one or two nights is the best choice: you can reach the car, the tents are comfortable, and the camp kitchen handles meals. Avoid high-altitude trekking camps with young children. Pack extra warm clothes for children, who feel the cold faster, and choose July to early September.",
        ],
      },
      {
        h: "Adding a camp night to a Kashmir package",
        p: [
          "Most Kashmir packages are hotel-based. Ask your agent to replace one Sonamarg or Pahalgam hotel night with a camp night, or to add two nights in Gurez with a riverside camp. For a trek, plan the trek separately with a specialist trekking operator and add Srinagar nights before and after.",
        ],
      },
    ],
    faqs: [
      { q: "Is camping allowed in Kashmir?", a: "Yes, at established camps in Sonamarg, Aru, Gurez and other areas, and on registered treks with a local operator. Some areas near the border are restricted." },
      { q: "What is the best time for camping in Kashmir?", a: "June to September. High trekking camps are most reliable from July to mid-September." },
      { q: "Where are the best campsites in Kashmir?", a: "Sonamarg, Aru valley, Lidderwat, Gurez, and the lakes of Gangbal and the Great Lakes trek." },
      { q: "Do I need a permit for camping in Kashmir?", a: "For treks you register and carry ID, with checkposts on some routes. Fixed camps need only your ID. Confirm current rules before you go." },
      { q: "Is camping in Kashmir safe?", a: "It is safe with registered operators at established campsites. Avoid wild camping alone, stay away from riverbeds at night and follow your guide on weather." },
      { q: "How cold is it at night in Kashmir camps?", a: "High camps can fall close to zero even in August. Pack a down jacket, thermals, cap and gloves." },
      { q: "Can families with children go camping in Kashmir?", a: "Yes, at fixed riverside camps in Sonamarg or Aru that you can reach by car. Avoid high trekking camps with young children." },
    ],
  },
  {
    slug: "naseem-bagh-srinagar",
    title: "Naseem Bagh, Srinagar: Akbar's Chinar Garden on Dal Lake, Autumn Colours and How to Visit",
    description: "Naseem Bagh is Srinagar's oldest Mughal garden, a chinar grove on the University of Kashmir campus near Hazratbal. History, autumn timing and visitor tips.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "Naseem Bagh is the oldest Mughal garden in Srinagar, a grove of old chinar trees on the north-western shore of Dal Lake, next to the Hazratbal shrine. It was laid out in the time of the emperor Akbar in the late 16th century, and the name means \"garden of the morning breeze\". Today it is part of the University of Kashmir campus, so it is a quiet green space rather than a formal terraced garden like Nishat or Shalimar. Its best season is autumn, from late October to mid-November, when the chinars turn red and gold. Visitor access is through the university, so check whether entry is open when you plan.",
    sections: [
      {
        h: "History of Naseem Bagh",
        p: [
          "Naseem Bagh is generally dated to around 1586 to 1588, soon after the Mughals took Kashmir under Akbar, which makes it older than Nishat Bagh, Shalimar Bagh and Chashme Shahi. Unlike those terraced gardens with water channels and fountains, Naseem Bagh was planted as a grove, with chinar trees set in rows near the lake to catch the cool breeze. The chinar, a plane tree that came to Kashmir from Persia, became a symbol of the valley partly through gardens like this one.",
          "Later rulers added to the grove, and many of the trees standing today are very old. The University of Kashmir campus grew around it in the 20th century, which has protected the grove from building.",
        ],
      },
      {
        h: "What you see there today",
        list: [
          "A grove of tall chinar trees, some with very wide trunks, spread over lawns.",
          "Views towards Dal Lake and the Zabarwan hills.",
          "A quiet, shaded space used by students, with benches and paths.",
          "In autumn, carpets of fallen red and gold leaves.",
        ],
      },
      {
        h: "Best time to visit: the chinar season",
        p: [
          "The chinars turn colour from late October, and the peak is usually in the first half of November, when the whole grove glows red, orange and gold. This is also the best time for photography. In spring and summer, the grove is cool and green and a good escape from the midday heat. In winter, the trees are bare, and the grove can be covered in snow after a snowfall.",
        ],
      },
      {
        h: "Location and how to reach",
        p: [
          "Naseem Bagh is on the University of Kashmir campus at Hazratbal, on the north-western side of Dal Lake, about 10 km from Lal Chowk. Any Srinagar cab can take you; combine it with the Hazratbal shrine next door. From the Boulevard, the drive along the lake via Nishat and Shalimar takes about 30 to 40 minutes, so it fits on the same day as the eastern gardens.",
        ],
      },
      {
        h: "Entry and timings",
        p: [
          "Because the garden is on a university campus, entry for visitors is managed by the university and can be limited on some days or during exams and events. There is no formal ticketed tourist entry like at Nishat or Shalimar. Ask your driver or hotel the day before whether visitors are being allowed in, and be respectful of the campus: no loud music, no littering, and ask before photographing students.",
        ],
      },
      {
        h: "Naseem Bagh vs the other Mughal gardens",
        list: [
          "Nishat Bagh: twelve terraces, fountains and lake views; the grandest garden.",
          "Shalimar Bagh: built by Jahangir for Nur Jahan, with water channels and pavilions.",
          "Chashme Shahi: small, with a natural spring, higher on the hill.",
          "Pari Mahal: terraced ruins on the hillside with the best view of the lake.",
          "Naseem Bagh: no terraces or fountains, but the oldest garden and the best chinar grove for autumn colours.",
        ],
      },
      {
        h: "A half-day plan around Naseem Bagh",
        days: [
          "Morning: Hazratbal shrine (dress modestly; women cover their heads).",
          "Late morning: walk in Naseem Bagh, if access is open, under the chinars.",
          "Afternoon: Nigeen Lake shikara ride, quieter than Dal.",
          "Evening: back via the Boulevard, or a houseboat night on Nigeen Lake.",
        ],
      },
    ],
    faqs: [
      { q: "What is Naseem Bagh famous for?", a: "It is the oldest Mughal garden in Srinagar, a grove of old chinar trees planted in Akbar's time, and is best known for its autumn colours." },
      { q: "Where is Naseem Bagh in Srinagar?", a: "On the University of Kashmir campus at Hazratbal, on the north-western shore of Dal Lake." },
      { q: "When was Naseem Bagh built?", a: "It is generally dated to around 1586 to 1588, during Akbar's reign, which makes it older than Nishat and Shalimar." },
      { q: "What is the best time to visit Naseem Bagh?", a: "Late October to mid-November for the red and gold chinars. Spring and summer are green and cool." },
      { q: "Is there an entry fee for Naseem Bagh?", a: "There is no formal tourist ticket. It is on a university campus, so visitor access depends on the university; ask the day before." },
      { q: "How far is Naseem Bagh from Dal Lake Boulevard?", a: "About 30 to 40 minutes by car along the lake via Nishat and Shalimar." },
      { q: "What can I see near Naseem Bagh?", a: "Hazratbal shrine is next door, and Nigeen Lake is a short drive away." },
    ],
  },
  {
    slug: "hidden-places-in-jammu-and-kashmir",
    title: "Hidden Places in Jammu and Kashmir: 20 Offbeat Valleys, Lakes and Villages",
    description: "20 offbeat places in Jammu and Kashmir beyond Gulmarg and Pahalgam: Gurez, Bangus, Lolab, Wular, Warwan, Daksum, Bhaderwah and more, with season and access notes.",
    category: "Adventure",
    destination: "kashmir",
    date: DATE,
    intro:
      "The quieter side of Jammu and Kashmir is in valleys most visitors never reach: Gurez on the Kishanganga, Bangus and Lolab in Kupwara, Daksum and Sinthan Top beyond Kokernag, Warwan at the end of a long road, and Bhaderwah, Sanasar and Paddar in the Jammu hills. Most are open only from late spring to autumn, have simple stays, and need a full day's drive from Srinagar or Jammu. Several are close to the Line of Control, where Indian visitors carry ID and register, and foreign nationals may need permission. This guide lists 20 of the best, from lakes like Wular and Manasbal to the Verinag spring and the Shiv Khori cave, with season and access notes for each.",
    sections: [
      {
        h: "Gurez valley",
        p: [
          "A wide valley on the Kishanganga, about six to seven hours from Srinagar over the Razdan Pass, open roughly from late May to October. Wooden villages, Habba Khatoon peak, trout streams and riverside camps. Stays are homestays and huts around Dawar. Indian visitors carry ID; it is close to the Line of Control, so follow local rules.",
        ],
      },
      {
        h: "Tulail valley",
        p: [
          "Further up from Gurez, Tulail is even more remote, with a handful of villages and homestays. Plan it as an extension of a Gurez trip, in summer only.",
        ],
      },
      {
        h: "Bangus valley",
        p: [
          "High meadows in Kupwara district, reached by a rough road. Grass, streams and grazing herds, with very little tourist infrastructure. A day trip or camping trip with a local operator from Kupwara or Handwara in summer.",
        ],
      },
      {
        h: "Lolab valley",
        p: [
          "A green, oval valley of orchards, rice fields and forests in Kupwara, known as the land of love and beauty in Kashmiri poetry. Kalaroos caves and the springs at Lolab are the sights. Easier to reach than Bangus, with a few guesthouses.",
        ],
      },
      {
        h: "Keran and Teetwal",
        p: [
          "Villages on the Kishanganga facing the other side of the Line of Control, opened to tourists in recent years. Access requires registration and is subject to current security rules; go only with an agent who arranges it.",
        ],
      },
      {
        h: "Daksum",
        p: [
          "A forest camp on the Bringi stream beyond Kokernag in Anantnag district, with pine and fir woods and a tourist bungalow. Peaceful in summer and the gateway to Sinthan Top.",
        ],
      },
      {
        h: "Sinthan Top",
        p: [
          "A high pass on the road from Daksum to Kishtwar, with snow walls into early summer and wide views. Open roughly from May to October; the road can close after snow.",
        ],
      },
      {
        h: "Kokernag and Achabal",
        p: [
          "Kokernag has a spring garden and a trout farm; Achabal has a Mughal garden built around a spring by Nur Jahan's time. Both are easy stops on a south Kashmir day.",
        ],
      },
      {
        h: "Aharbal waterfall",
        p: [
          "A powerful waterfall on the Veshaw river in Kulgam district, about two and a half hours from Srinagar, with pine forests around. Best from May to September when the water is high.",
        ],
      },
      {
        h: "Yusmarg and Doodhpathri",
        p: [
          "Two meadow valleys in Budgam district, each about one and a half to two hours from Srinagar. Doodhpathri has the Shaliganga river flowing over stones; Yusmarg has pine forests and the walk to Nilnag lake. Easy day trips most visitors skip.",
        ],
      },
      {
        h: "Warwan valley",
        p: [
          "One of the most remote inhabited valleys in the region, reached via Sinthan and Inshan in Kishtwar district. Very few visitors, simple homestays, and treks towards Kashmir and Himachal. Summer only, with a local guide.",
        ],
      },
      {
        h: "Bhaderwah",
        p: [
          "Known as mini Kashmir, Bhaderwah in Doda district has meadows, forests and the Padri pass, with a strong local culture. A good summer base in the Jammu region, about six to seven hours from Jammu.",
        ],
      },
      {
        h: "Sanasar and Patnitop",
        p: [
          "Patnitop is a well-known hill stop near the Jammu to Srinagar highway; Sanasar, a short drive away, is quieter, with a meadow ringed by deodars, paragliding in season and easy walks. Good for a night from Jammu, especially for families.",
        ],
      },
      {
        h: "Paddar and Machail",
        p: [
          "Paddar is a high valley in Kishtwar known for sapphire mines and the Machail Mata temple, the goal of a summer yatra. Roads are long and rough; plan with a local agent and check that the route is open.",
        ],
      },
      {
        h: "Planning tips for offbeat Jammu and Kashmir",
        list: [
          "Most of these places are summer-only: late May to October.",
          "Carry printed and digital ID; areas near the Line of Control have checkposts.",
          "Foreign nationals should check permission rules before planning Gurez, Keran, Teetwal, Bangus or Machail.",
          "Mobile networks are patchy; prepaid SIMs from outside J&K do not work, so use a postpaid connection.",
          "Carry cash; ATMs are rare beyond the district towns.",
          "Use a local driver who knows the road; many routes are narrow and unpaved.",
        ],
      },
    ],
    faqs: [
      { q: "What are the hidden places in Jammu and Kashmir?", a: "Gurez, Tulail, Bangus, Lolab, Keran, Daksum, Sinthan Top, Kokernag, Aharbal, Yusmarg, Doodhpathri, Warwan, Bhaderwah, Sanasar, Paddar, Wular, Manasbal, Verinag, Tosamaidan, Mansar and Shiv Khori." },
      { q: "Which is the most beautiful offbeat valley in Kashmir?", a: "Gurez is the favourite for many travellers, with the Kishanganga river, wooden villages and Habba Khatoon peak." },
      { q: "When can I visit offbeat places in Kashmir?", a: "Most are open from late May to October; snow closes the high roads in winter." },
      { q: "Do I need permission to visit Gurez or Keran?", a: "Indian visitors carry ID and register at checkposts. Keran and Teetwal need registration under current security rules. Foreign nationals should check permission rules first." },
      { q: "Which offbeat places are easy day trips from Srinagar?", a: "Doodhpathri and Yusmarg, each about 1.5 to 2 hours away, and Kokernag and Achabal in south Kashmir." },
      { q: "What are the offbeat places near Jammu?", a: "Sanasar, Patnitop, Bhaderwah and Mansar lake are the best-known; Paddar and Warwan are remote summer trips." },
      { q: "Is it safe to visit offbeat places in Kashmir?", a: "Most are visited safely every summer. Go with a local driver or agent, carry ID, and follow local advice on roads and security." },
    ],
  },
  {
    slug: "film-shooting-in-kashmir",
    title: "Film Shooting in Kashmir: Permissions, Locations by Season and Crew Logistics",
    description: "How to plan a film, ad or music video shoot in Kashmir: J&K film permissions, drone rules, locations by season, crew stays and transport.",
    category: "Planning",
    destination: "kashmir",
    date: DATE,
    intro:
      "Kashmir has been a film location since the 1960s, and shoots of all sizes, from feature films and web series to ads, music videos and pre-wedding films, are planned there every season. To shoot at public locations you apply for permission through the Jammu and Kashmir government's film facilitation process under the J&K Film Policy, and drones need separate clearance under the central drone rules and local permission. The best locations change with the season: Gulmarg and Sonamarg for snow, the Mughal gardens and Tulip Garden in spring, Pahalgam's valleys in summer, and the chinars in autumn. This guide covers permissions, locations, and how to handle stays and transport for a crew.",
    sections: [
      {
        h: "Permissions you need",
        list: [
          "Location permission: apply through the J&K government's single-window film facilitation process set up under the J&K Film Policy, which coordinates with the departments that control each location.",
          "Gardens and monuments: Mughal gardens are managed by the Floriculture Department; protected monuments need permission from the authority that manages them.",
          "Gulmarg Gondola and ski slopes: coordinate with the Gulmarg Development Authority and the Gondola operator (JKCCC).",
          "Drones: register and get clearance under the national drone rules, and local permission from the district administration and police. Many areas are no-fly zones.",
          "Police intimation for crowds, traffic and night shoots.",
          "Foreign crews: a film visa or the right visa category, and filming permission from the Ministry of Information and Broadcasting for foreign productions.",
        ],
      },
      {
        h: "How long permissions take",
        p: [
          "Apply well in advance: several weeks is normal, more for drones, foreign crews, or sensitive locations. Keep the shooting script, location list with dates, crew list with ID, equipment list and a local coordinator's details ready. Rules and processes change, so confirm the current procedure with the J&K Film Development Council and the J&K Tourism department when you plan.",
        ],
      },
      {
        h: "Locations by season",
        list: [
          "Winter (December to February): Gulmarg and the Gondola slopes for deep snow; frozen edges of Dal Lake; snowy Pahalgam when roads are open.",
          "Spring (March to April): Indira Gandhi Tulip Garden, almond blossom at Badamwari, the Mughal gardens in bloom.",
          "Summer (May to August): green meadows of Gulmarg, Aru and Betaab valleys in Pahalgam, Sonamarg and the Sindh river, Doodhpathri and Yusmarg.",
          "Autumn (October to November): chinars in Naseem Bagh, Nishat and Shalimar; saffron flowers at Pampore in late October and early November.",
          "Year-round: houseboats and shikaras on Dal and Nigeen Lake, the old city of Srinagar, and the Jhelum bridges.",
        ],
      },
      {
        h: "Well-known film locations",
        p: [
          "Betaab valley near Pahalgam takes its name from the 1983 film shot there. Gulmarg, Sonamarg, Pahalgam, Dal Lake and the Mughal gardens have appeared in many Hindi films over the decades, and Gurez and Doodhpathri have been used more recently for their untouched look. Popular locations get crowded in peak season, so shoot early in the morning, or choose a quieter valley.",
        ],
      },
      {
        h: "Crew stays and transport",
        list: [
          "Srinagar hotels near the Boulevard suit a base crew; houseboats work for small teams.",
          "In Gulmarg and Pahalgam, book rooms early for a crew; inventory is limited in peak season.",
          "Tempo travellers for crew and Innovas for leads; equipment trucks need loading points close to the location.",
          "In Pahalgam and Sonamarg, local union taxis must be used for some sightseeing roads; plan with your coordinator.",
          "Generators and lighting can be hired locally in Srinagar; specialised camera gear usually comes from Delhi or Mumbai.",
        ],
      },
      {
        h: "Working with local people",
        p: [
          "Pony owners, shikara wallahs, villagers and houseboat owners are part of most Kashmir shoots, as extras or for logistics. Agree rates in advance, pay fairly and on time, and get consent for anyone recognisable on camera. Kashmir is a conservative society: discuss costumes and scenes at religious places with your coordinator first, and avoid shooting at shrines without explicit permission.",
        ],
      },
      {
        h: "Weather and light",
        p: [
          "Light is soft and clear in spring and autumn. In winter, days are short and snow brings flat light; afternoon flights and roads can be disrupted by weather, so keep buffer days. In summer, afternoon clouds build over the mountains, so plan important outdoor scenes for the morning.",
        ],
      },
      {
        h: "Smaller shoots: pre-wedding, music video and content",
        p: [
          "For pre-wedding photography and short content shoots, the permissions are lighter, but gardens and some sites still charge fees or need permission for professional equipment. Drones always need clearance. A local photographer or coordinator knows the current rules and the best light at each location. See our pre-wedding photoshoot guide for couples' locations by season.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need permission to shoot a film in Kashmir?", a: "Yes, for public locations. Apply through the J&K government's film facilitation process under the J&K Film Policy, with separate permissions for drones and some sites." },
      { q: "Can I fly a drone in Kashmir?", a: "Only with clearance under the national drone rules and local permission from the district administration and police. Many areas are no-fly zones." },
      { q: "What are the best film locations in Kashmir?", a: "Gulmarg, Sonamarg, Pahalgam's Betaab and Aru valleys, Dal Lake, the Mughal gardens, the Tulip Garden, Doodhpathri and Gurez." },
      { q: "When is the best time to shoot in Kashmir?", a: "It depends on the look: December to February for snow, March to April for tulips and blossom, May to August for green meadows, October to November for chinars." },
      { q: "How long does film permission take in Kashmir?", a: "Several weeks is normal; drones, foreign crews and sensitive locations take longer. Apply early and confirm the current process." },
      { q: "Can foreign crews shoot in Kashmir?", a: "Yes, with the right visa and filming permission from the Ministry of Information and Broadcasting, plus local permissions." },
      { q: "Is a pre-wedding shoot allowed in the Mughal gardens?", a: "Usually with a fee or permission for professional equipment. Drones need clearance. A local coordinator can confirm current rules." },
    ],
  },
  {
    slug: "destination-wedding-in-kashmir",
    title: "Destination Wedding in Kashmir: Venues, Seasons, Wazwan, Guests and Planning",
    description: "Plan a destination wedding in Kashmir: venues in Srinagar, Gulmarg and Pahalgam, best months, wazwan catering, guest logistics, permissions and budget drivers.",
    category: "Honeymoon",
    destination: "kashmir",
    date: DATE,
    intro:
      "A destination wedding in Kashmir is usually held in Srinagar, where heritage hotels and lakeside lawns can host functions for 50 to a few hundred guests, with Gulmarg and Pahalgam suiting smaller, more intimate weddings in the mountains. The best months are April to June and September to October, when the weather is pleasant and gardens are green or golden; winter weddings in Gulmarg are possible for small groups that want snow. Kashmir's wazwan feast, shikara processions on Dal Lake and Mughal-garden photoshoots make it special, but flights, limited large venues and peak-season hotel availability mean planning should start six to twelve months ahead.",
    sections: [
      {
        h: "Where to hold the wedding",
        list: [
          "Srinagar: the most venues, from heritage palace hotels and large hotels with lawns overlooking Dal Lake to houseboat clusters for intimate functions. Best for 100+ guests.",
          "Gulmarg: a few resorts with banquet spaces and mountain views; best for 30 to 100 guests and for winter snow weddings.",
          "Pahalgam: riverside resorts on the Lidder; good for small summer weddings of 30 to 80 guests.",
          "Sonamarg: limited inventory; suits very small ceremonies or a function day trip.",
        ],
      },
      {
        h: "Best season for a Kashmir wedding",
        list: [
          "April to June: spring and early summer, flowers in the gardens, long days. The busiest tourist season, so book rooms early.",
          "September to October: clear skies, cool evenings, golden light; chinars turn colour from late October.",
          "July to August: green, some rain, school holidays mean busy hotels.",
          "December to February: snow in Gulmarg for small weddings; Srinagar is cold and gardens are bare. Flights and roads can be disrupted by weather.",
        ],
      },
      {
        h: "Wedding experiences only Kashmir offers",
        list: [
          "A shikara procession or baraat on Dal Lake.",
          "Mehendi or sangeet on a houseboat or a lakeside lawn.",
          "A traditional Kashmiri wazwan feast, prepared by waza cooks, with dishes like rista, rogan josh and gushtaba.",
          "Kahwa and Kashmiri bakery for guests' welcome.",
          "Pre-wedding and couple shoots in the Mughal gardens, Gulmarg meadows or Betaab valley.",
          "Kashmiri crafts as guest gifts: pashmina, papier-mache, walnut wood and saffron.",
        ],
      },
      {
        h: "Guests: travel, rooms and schedule",
        p: [
          "Most guests fly to Srinagar through Delhi or Mumbai. Block flights early for peak weeks and keep at least one arrival day before the first function. Block hotel rooms six to twelve months ahead in peak season. Arrange tempo travellers or Innovas for guest movement, and plan sightseeing for guests on non-function days: a shikara ride, the Mughal gardens and a Gulmarg day trip are the favourites.",
          "For older guests, choose venues without many steps, and give clear information on weather and warm clothing.",
        ],
      },
      {
        h: "Permissions and practical rules",
        list: [
          "Hotels handle most permissions for functions on their own property.",
          "Events in public gardens or on the lake need permission from the relevant department; your planner arranges this.",
          "Loud music and fireworks may be restricted, especially at night; check with the venue.",
          "Drones for photography need clearance and local permission.",
          "Alcohol rules vary by venue; many venues in Kashmir do not serve alcohol, so confirm in advance.",
        ],
      },
      {
        h: "What drives the budget",
        list: [
          "Guest count and the number of rooms blocked, especially in peak months.",
          "Venue type: a heritage hotel or large lakeside lawn costs more than a resort in the off-season.",
          "Catering: a full wazwan for a large group is a significant cost, priced per head.",
          "Decor and flowers: local flowers are seasonal; specialised decor is often brought from Delhi.",
          "Guest flights and transfers if you are paying for them.",
          "Season: April to June and October are the most expensive; November and March can be better value.",
        ],
      },
      {
        h: "A sample 3-day wedding schedule",
        days: [
          "Guests arrive in Srinagar. Welcome kahwa, evening shikara and mehendi on a houseboat or lakeside lawn.",
          "Morning Mughal garden visit for guests. Evening sangeet or haldi at the hotel.",
          "Wedding ceremony and wazwan reception. Guests depart the next day or extend for Gulmarg and Pahalgam.",
        ],
      },
      {
        h: "Honeymoon after the wedding",
        p: [
          "Many couples stay on after the guests leave: two nights in Gulmarg and two in Pahalgam, with a houseboat night on the way. See our Kashmir honeymoon packages for plans and quotes from local agents.",
        ],
      },
    ],
    faqs: [
      { q: "Can I have a destination wedding in Kashmir?", a: "Yes. Srinagar has heritage hotels and lakeside lawns for weddings of 50 to a few hundred guests, and Gulmarg and Pahalgam suit smaller weddings." },
      { q: "What is the best month for a wedding in Kashmir?", a: "April to June and September to October. Winter suits only small snow weddings in Gulmarg." },
      { q: "How many guests can a Kashmir wedding venue host?", a: "Srinagar's larger hotels can host a few hundred guests; Gulmarg and Pahalgam resorts suit 30 to 100." },
      { q: "Can we have a wedding on a houseboat?", a: "Small functions like a mehendi or sangeet are possible on houseboats or clusters; the main ceremony is usually at a hotel or lawn." },
      { q: "What food is served at a Kashmiri wedding?", a: "Wazwan, a multi-course feast cooked by waza cooks, with dishes such as rista, rogan josh, yakhni and gushtaba." },
      { q: "How far in advance should I plan a Kashmir wedding?", a: "Six to twelve months, especially for April to June and October, to secure venues, rooms and flights." },
      { q: "Is alcohol allowed at Kashmir weddings?", a: "It depends on the venue; many venues in Kashmir do not serve alcohol. Confirm before booking." },
    ],
  },
];
