import type { GuideContent } from "@/lib/locations";
import { monthTable } from "./asia-guides-1";

// Malaysia, Azerbaijan and Cambodia guides for Indian travellers. Facts checked
// on 2027-01-01: Malaysia's immigration department (visa exemption for Indians
// to 31 Dec 2026) and press reports of its 17 Nov 2026 notice; Azerbaijan's
// tourism board (e-visa, seasons); the UK travel advice (borders, areas to
// avoid, Cambodia entry); Angkor Enterprise (passes). No typed prices or visa
// fees. No em dashes.

export const MALAYSIA: GuideContent = {
  intro:
    "Malaysia joins a modern capital, hill resorts, rainforest and islands in one easy trip, with Tamil widely spoken and Indian food on almost every street. Kuala Lumpur, Genting Highlands and Langkawi make the most popular first route from India, and Penang adds heritage and food.\n\nThe entry rule has just changed. Visa-free entry for Indian passport holders ended on 31 December 2026, so Indians arriving from 1 January 2027 need a visa before they travel. Apply through Malaysia's official visa site, and complete the free arrival card in the three days before you land.",
  highlights: [
    "The Petronas Twin Towers and Bukit Bintang in Kuala Lumpur",
    "Batu Caves, with 272 steps beside a 42.7 m statue of Lord Murugan",
    "Genting Highlands, a cool hill resort with a theme park",
    "Langkawi's cable car and curved Sky Bridge, 660 m above the sea",
    "George Town in Penang, for street art, temples and food",
    "Rainforest walks at Taman Negara and tea hills in Cameron Highlands",
  ],
  idealDuration: "5 to 7 days",
  bestMonths: "December to March for Langkawi and Penang; May to July for Kuala Lumpur",
  gateway: "Kuala Lumpur (KUL)",
  facts: [
    { label: "Visa for Indians", value: "Required from 1 January 2027; apply online before travel" },
    { label: "Arrival card", value: "Free Malaysia Digital Arrival Card (MDAC), within 3 days before arrival" },
    { label: "Passport", value: "Valid at least 6 months from arrival" },
    { label: "Currency", value: "Malaysian ringgit" },
    { label: "Time", value: "2 hours 30 minutes ahead of India" },
    { label: "Language", value: "Malay; English and Tamil are widely spoken" },
  ],
  bestTimeToVisit:
    "Malaysia is warm all year, so choose your month by the coast you want to see. Langkawi and Penang, on the west coast, are best from December to March, when rain is low and the sea is calm.\n\nKuala Lumpur has showers in every month, usually in the afternoon. June to August are its drier months, and April and November are the wettest. The east coast islands, such as Perhentian, Redang and Tioman, work from about April to September and largely close during the north-east monsoon from November to February.",
  seasons: [
    { name: "West coast: Langkawi and Penang", months: "December to March", note: "The driest months and the best sea. Book early for Christmas and the lunar new year." },
    { name: "Kuala Lumpur and the hills", months: "May to August", note: "Less rain than the rest of the year, though short storms are always possible." },
    { name: "East coast islands", months: "April to September", note: "Clear water at Perhentian, Redang and Tioman. Many resorts shut from November to February." },
  ],
  monthsWhere: "Malaysia",
  months: monthTable(
    [
      ["Kuala Lumpur", [32.6, 33.3, 33.7, 33.7, 33.6, 33.3, 32.8, 32.8, 32.7, 32.6, 32.3, 32], [23.8, 24, 24.5, 24.7, 25, 24.8, 24.4, 24.5, 24.2, 24.2, 24.1, 24], [226.7, 192.8, 270.4, 301.5, 229.9, 145.8, 165.2, 174.3, 220.3, 283.8, 355.8, 280.6]],
      ["Langkawi", [32.9, 33.2, 33, 32.3, 31.7, 31.5, 31.1, 30.9, 30.6, 30.7, 31.3, 31.6], [24.4, 24.4, 24.7, 25, 25.2, 24.9, 24.6, 24.7, 24.4, 24.3, 24.5, 24.4], [23.9, 32.7, 104.8, 196.6, 206.9, 249.9, 265.5, 319.2, 340.6, 372.5, 193, 57.5]],
    ],
    [
      "Langkawi and Penang beaches. Thaipusam brings huge crowds to Batu Caves in January or February.",
      "Langkawi, and lunar new year decorations in the cities.",
      "Beaches early in the month, and lower crowds.",
      "City breaks. East coast islands reopen.",
      "School holidays from India, and the east coast islands.",
      "Kuala Lumpur, Genting and the east coast.",
      "Kuala Lumpur and the east coast islands.",
      "City trips. National Day is on 31 August.",
      "Value trips to Kuala Lumpur and Penang.",
      "Food and city trips. Langkawi is at its wettest.",
      "Shopping and indoor sights. Carry an umbrella.",
      "Langkawi, and year-end holidays. Rates are high.",
    ],
  ),
  howToReach: {
    air: "Kuala Lumpur has flights from many Indian cities with AirAsia, Batik Air Malaysia, Malaysia Airlines, IndiGo and Air India. IndiGo also lists Bengaluru to Langkawi and Chennai to Penang. Check the schedule for your dates, because several routes change in 2027.",
    rail: "Electric trains run from Kuala Lumpur to Butterworth, the station for Penang.",
    local: "The KLIA Ekspres train links the airport with KL Sentral in about half an hour. In cities, use ride-hailing apps, the metro and the monorail. Langkawi has little public transport, so hire a car or a driver by the day.",
  },
  routes: [
    { from: "Kuala Lumpur airport", to: "Kuala Lumpur city", distanceKm: "about 55 km by road", time: "about 1 hour", how: "Take the KLIA Ekspres to KL Sentral, or a car if you are a family with bags." },
    { from: "Kuala Lumpur", to: "Batu Caves", distanceKm: "about 13 km by road", time: "about 30 minutes", how: "The KTM commuter train stops beside the caves." },
    { from: "Kuala Lumpur", to: "Genting Highlands", distanceKm: "about 55 km by road", time: "about 1 hour", how: "Drive or take a bus to Awana station, then ride the cable car to the top." },
    { from: "Kuala Lumpur", to: "Langkawi", distanceKm: "by air", time: "about 1 hour", how: "Fly. The road and ferry route takes most of a day." },
  ],
  thingsToKnow: [
    "Get your visa before you fly. Visa-free entry for Indians ended on 31 December 2026, and the date you land is what counts.",
    "The official visa site is malaysiavisa.imi.gov.my. Reports say tourist eVisas allow stays of up to 30 days and take about 2 to 7 working days; confirm both on the site.",
    "The arrival card is separate from the visa. It is free at imigresen-online.imi.gov.my/mdac/main.",
    "Declare cash worth more than 10,000 US dollars.",
    "Cover shoulders and knees at mosques and temples. Large mosques lend robes to visitors.",
    "Penalties for drugs are extremely severe. Never carry a bag for someone else.",
    "Dress for heat outside and strong air conditioning inside.",
    "The UK government advises against all but essential travel to the islands off eastern Sabah, from Sandakan to Tawau. The usual Kuala Lumpur, Langkawi and Penang route is far from there.",
  ],
  blocks: [
    {
      heading: "Malaysia visa for Indians in 2027: what to prepare",
      items: [
        "A passport valid for six months, and a clear scan of its photo page.",
        "A recent passport photo that meets the size rules on the form.",
        "Return flight details and hotel bookings with matching dates.",
        "Recent bank statements as proof of funds.",
        "At least two to three weeks before travel, in case more papers are requested.",
        "The MDAC arrival card, filled in during the three days before you land.",
      ],
    },
    {
      heading: "Langkawi or Penang: which to add to Kuala Lumpur",
      body: "Choose Langkawi for beaches, the Sky Bridge, island hopping and mangrove boats. It suits couples and families from December to March. Choose Penang for street food, temples, clan houses and George Town's lanes, which work in any month. With seven days you can see both, as a short flight or ferry links them in season.",
    },
    {
      heading: "Malaysia with Singapore",
      body: "Three nights in Kuala Lumpur and three or four in Singapore is a well-tested plan. The flight takes about an hour and a coach five to six hours with border checks. Indians now need separate visas for both countries, so start both applications together.",
    },
  ],
  faqs: [
    { q: "Is Malaysia visa-free for Indians in 2027?", a: "No. Visa-free entry for Indian citizens ended on 31 December 2026. Indians arriving from 1 January 2027 need a visa before travel. We found no extension when we checked on 1 January 2027, so confirm on malaysiavisa.imi.gov.my before you book." },
    { q: "Do Indians need the MDAC as well as a visa?", a: "Yes. The Malaysia Digital Arrival Card is separate from the visa. It is free and is filled in online within three days before arrival." },
    { q: "How many days are enough for Malaysia?", a: "Five days cover Kuala Lumpur, Batu Caves, Genting Highlands and a short Langkawi stay. Take seven to add Penang." },
    { q: "Which is the best month for Langkawi?", a: "January or February, which are the driest months. December and March are also good." },
    { q: "Is Indian food easy to find in Malaysia?", a: "Very easy. Kuala Lumpur, Penang and Langkawi have South and North Indian restaurants, including pure vegetarian ones." },
    { q: "Can elderly visitors see Batu Caves?", a: "Yes. The main cave needs 272 steps, but the statue, the courtyard and the lower temples are at ground level." },
  ],
  guideDescription: "Malaysia travel guide for Indians: the new 2027 visa rule, arrival card, best months, Kuala Lumpur, Genting, Langkawi and Penang, routes and tips.",
  packagesDescription: "Malaysia tour packages from India: Kuala Lumpur, Genting Highlands, Langkawi and Penang in 5 to 7 days. Compare up to 3 free quotes.",
  sections: {
    "places-to-visit": {
      intro: "Most Malaysia trips start in Kuala Lumpur and add one hill and one island. These are the places that fit best into five to seven days.",
      blocks: [
        { heading: "Kuala Lumpur: 2 days", body: "See the Petronas Twin Towers, KLCC Park, Merdeka Square, the KL Tower and Bukit Bintang. Book tower tickets ahead, as entry is by time slot." },
        { heading: "Batu Caves: half a day", body: "A limestone hill with cave temples and a golden Murugan statue. Go before 9 am to avoid heat and crowds, and keep food away from the monkeys." },
        { heading: "Genting Highlands: 1 day", body: "A hilltop resort with the SkyWorlds theme park, indoor games and cool, misty air. Chin Swee Temple is at a middle station of the cable car." },
        { heading: "Langkawi: 2 to 3 days", body: "Ride the cable car to the Sky Bridge, a 125 m curved walkway, and spend time on Cenang beach. The mangrove boat trip at Kilim suits all ages." },
        { heading: "Penang: 2 days", body: "George Town is a UNESCO World Heritage city of shophouses, murals and hawker food. Add Penang Hill and Kek Lok Si Temple." },
        { heading: "Cameron Highlands: 1 to 2 days", body: "Tea estates and strawberry farms about four hours by road from Kuala Lumpur, and much cooler than the coast." },
      ],
      faqs: [{ q: "Is one day enough for Genting Highlands?", a: "Yes, as a day trip from Kuala Lumpur. Stay a night only if the children want a full day at the theme park." }],
    },
    "travel-guide-tips": {
      intro: "Two documents matter in 2027: the visa and the arrival card. With those ready, Malaysia is one of the simpler countries for Indian families to travel in.",
      blocks: [
        {
          heading: "Before you fly to Malaysia",
          items: [
            "Apply for the visa first, then pay for anything that cannot be refunded.",
            "Fill in the MDAC within three days before arrival and keep a screenshot.",
            "Carry printed copies of the visa, return ticket and hotel bookings.",
            "Ask hotels about the tourism tax, which is often paid at check-in.",
            "Pack a light jacket for Genting and for air-conditioned malls.",
          ],
        },
      ],
    },
    "local-food": {
      intro: "Malay, Chinese and Indian kitchens have shared streets here for generations, and the best food is often at simple hawker stalls.",
      blocks: [
        {
          heading: "Dishes to try in Malaysia",
          items: [
            "Nasi lemak: coconut rice with sambal, peanuts and egg.",
            "Roti canai: flaky flatbread with dal, close to a Kerala parotta.",
            "Laksa: noodles in a spicy or sour broth.",
            "Banana leaf rice: a South Indian meal, usually with free refills.",
            "Cendol: shaved ice with coconut milk and palm sugar.",
          ],
        },
      ],
      faqs: [{ q: "Is sambal vegetarian in Malaysia?", a: "Usually not. It often contains dried shrimp or anchovies, so ask before you order." }],
    },
  },
  packages: {
    intro:
      "Malaysia tour packages from India usually run 5 to 7 days and cover Kuala Lumpur, Batu Caves, Genting Highlands and Langkawi, with Penang or Singapore added on longer trips. Most include hotels with breakfast, airport transfers and shared day tours. Flights between Kuala Lumpur and Langkawi are often extra.\n\nFrom 1 January 2027 Indians need a visa for Malaysia, so check that any quote or older brochure reflects this. Ask whether visa help is included and what it costs. Share your dates and compare up to 3 free quotes from verified agents.",
    itineraries: [
      {
        title: "6-day Malaysia itinerary: Kuala Lumpur, Genting and Langkawi",
        days: [
          "Arrive in Kuala Lumpur. Evening at KLCC Park for the fountain show.",
          "City tour: Petronas Towers, Merdeka Square and KL Tower. Bukit Bintang at night.",
          "Batu Caves early, then Genting Highlands by cable car.",
          "Fly to Langkawi. Evening on Cenang beach.",
          "Cable car and Sky Bridge, or island hopping.",
          "Mangrove boat ride if time allows, then fly home through Kuala Lumpur.",
        ],
      },
      {
        title: "Kuala Lumpur and Penang: 4 nights and 5 days",
        days: [
          "Arrive in Kuala Lumpur.",
          "City sights and Batu Caves.",
          "Train or flight to Penang. George Town by evening.",
          "Penang Hill, Kek Lok Si and a hawker food walk.",
          "Fly home.",
        ],
      },
      {
        title: "Malaysia and Singapore: 6 nights and 7 days",
        days: [
          "Arrive in Kuala Lumpur.",
          "City tour and Batu Caves.",
          "Genting Highlands.",
          "Fly or take a coach to Singapore. Gardens by the Bay.",
          "Sentosa and Universal Studios.",
          "City tour and Night Safari.",
          "Fly home from Singapore.",
        ],
      },
    ],
    blocks: [
      {
        heading: "What to check in a Malaysia quote",
        items: [
          "Visa help: the government fee and the agent's charge, listed separately.",
          "The Langkawi or Penang flight, with baggage.",
          "Tickets for the Twin Towers, KL Tower, SkyWorlds and the Langkawi cable car.",
          "Tourism tax at hotels.",
          "The refund terms if the visa is refused.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cost of a Malaysia package from India?", a: "It depends on flights, hotel class, the Langkawi flight and attraction tickets. From 2027, add the visa. Compare up to 3 quotes for the same dates and the same list of tickets." },
      { q: "Does a Malaysia package include the visa?", a: "Not always. Older packages were sold when entry was visa-free. Ask for the visa as a separate line in the quote." },
      { q: "Is Malaysia a good family trip?", a: "Yes. Drives are short, Indian food is easy to find, and Genting, the aquariums and Langkawi's cable car suit children." },
    ],
    themes: {
      "honeymoon-packages": {
        intro:
          "Malaysia honeymoon packages usually pair two nights in Kuala Lumpur with three or four in Langkawi. December to March is the best time for the island. Look for a beachfront room at Cenang, or a quieter resort on the north coast at Datai or Tanjung Rhu.\n\nApply for both visas as soon as your passports are ready. If one partner is changing a surname, travel on the current passport, with every booking in the same name.",
        blocks: [
          {
            heading: "Ideas for couples in Malaysia",
            items: [
              "A sunset dinner cruise around Langkawi's islands.",
              "The Sky Bridge early in the morning, before the queues.",
              "A rooftop view of the Petronas Towers after dark.",
              "A mangrove kayak trip at Kilim.",
            ],
          },
        ],
      },
    },
  },
};

export const AZERBAIJAN: GuideContent = {
  intro:
    "Azerbaijan lies between the Caspian Sea and the Caucasus mountains, and gives Indian travellers a European-looking city, old caravan towns and snow on one short trip. Baku is the base, with its walled Old City, Flame Towers and seaside boulevard. Gabala and Shahdag add mountains, cable cars and skiing.\n\nIndians need an e-visa, which the tourism board says is normally issued within 3 working days. You must arrive by air: the land borders remain closed to most people entering the country.",
  highlights: [
    "Icherisheher, Baku's walled Old City, with the Maiden Tower",
    "The Ateshgah fire temple, which has Hindu and Sikh inscriptions",
    "Yanar Dag, a hillside where natural gas burns day and night",
    "Gobustan's rock carvings and mud volcanoes",
    "The Tufandag cable car and Nohur Lake in Gabala",
    "Snow and skiing at Shahdag from December to March",
  ],
  idealDuration: "4 to 6 days",
  bestMonths: "May, June, September and October; December to March for snow",
  gateway: "Heydar Aliyev International Airport, Baku (GYD)",
  facts: [
    { label: "Visa for Indians", value: "E-visa before travel, single entry, stay of up to 30 days" },
    { label: "Official site", value: "evisa.gov.az" },
    { label: "Passport", value: "Valid at least 3 months beyond the e-visa; 6 months is safer" },
    { label: "Currency", value: "Azerbaijani manat" },
    { label: "Time", value: "1 hour 30 minutes behind India" },
    { label: "Language", value: "Azerbaijani; Russian is common, and English in Baku's tourist areas" },
  ],
  bestTimeToVisit:
    "May, June, September and October are the best months for Azerbaijan. Baku is warm and mostly dry, and the hills around Gabala are green in spring and golden in autumn.\n\nFor snow, go between late December and early March. Shahdag and Tufandag run their ski season from December to the end of March, while snow is rare in Baku itself. July and August are hot in the city, often above 30°C, and are better spent in the mountains.",
  seasons: [
    { name: "Spring", months: "April to June", note: "Mild days in Baku, wild flowers in the hills, and some rain in Gabala." },
    { name: "Summer", months: "July and August", note: "Hot and dry in Baku, pleasant in Gabala and Shahdag." },
    { name: "Autumn", months: "September to November", note: "Comfortable sightseeing weather and forest colours." },
    { name: "Winter", months: "December to March", note: "Snow in the mountains. Baku is cold and windy, and rarely white." },
  ],
  monthsWhere: "Azerbaijan",
  months: monthTable(
    [
      ["Baku", [7.3, 7.6, 10.9, 16.8, 23.4, 28, 30.5, 30.6, 25.8, 19.5, 13.4, 9.4], [2.9, 2.7, 4.6, 8.9, 14.6, 19.7, 22.9, 22.5, 18.7, 13.2, 8.4, 4.7], [32.4, 30.3, 18.4, 16.6, 15.1, 9.3, 3.9, 8.2, 28.5, 32.5, 44.3, 34.6]],
      ["Gabala", [4.4, 5, 9.4, 17.3, 21.1, 26, 29.5, 28.6, 24.8, 17.4, 11.4, 7], [-3.9, -2.8, 1, 6.7, 11.2, 15.4, 18.2, 17.4, 13.9, 8.5, 3, -1.4], [43, 50, 72, 73, 101, 97, 53, 55, 51, 102, 57, 41]],
    ],
    [
      "Snow and skiing at Shahdag.",
      "The most reliable month for snow.",
      "Novruz, the spring festival, around 20 and 21 March. Many offices close for several days.",
      "Baku's Old City and green hills.",
      "The best all-round month, before the summer heat.",
      "Long days in Baku and the mountains.",
      "Gabala and Shahdag for cooler air. Baku is hot.",
      "Mountain stays, and Caspian beaches.",
      "City and hill trips in comfortable weather.",
      "Autumn forests around Gabala and Sheki.",
      "Low-season rates and quiet museums. Pack a windproof jacket.",
      "City lights, and the first ski weeks.",
    ],
  ),
  howToReach: {
    air: "Azerbaijan Airlines lists flights to Baku from Delhi and Mumbai. Other airlines have started and stopped this route, so check before you plan around it. Connections through Gulf cities are the usual alternative. The airport is about 25 km from the centre.",
    local: "Use ride-hailing apps and the metro in Baku. A private car with a driver is the simplest way to reach Gobustan, Gabala and Shahdag, particularly in snow. Entry by land is closed to most travellers, so Georgia and Azerbaijan can only be joined by air when you are entering Azerbaijan.",
  },
  routes: [
    { from: "Baku", to: "Gobustan", distanceKm: "about 70 km by road", time: "about 1 hour", how: "Half-day trip by car. Local jeeps take visitors to the mud volcanoes." },
    { from: "Baku", to: "Gabala", distanceKm: "about 215 km by road", time: "about 3 hours", how: "Stop at Shamakhi's Juma Mosque on the way. Stay a night if you can." },
    { from: "Baku", to: "Shahdag", distanceKm: "about 210 km by road", time: "3 to 3.5 hours", how: "Drive through Quba and Qusar. In winter, ask for a car with snow tyres." },
    { from: "Gabala", to: "Sheki", distanceKm: "about 95 km by road", time: "about 1.5 hours", how: "A good second night for the Khan's Palace and the old caravanserai." },
  ],
  thingsToKnow: [
    "Apply on evisa.gov.az, and print the e-visa. Similar-looking websites charge more.",
    "If you stay longer than 15 days, register with the State Migration Service. Hotels often do this for guests.",
    "Land borders are closed to most people entering, and the border with Armenia is fully closed.",
    "Do not travel within 5 km of the Armenian border, or to Karabakh and nearby districts without permission. Landmines remain there. Baku, Gabala and Shahdag are not in this area.",
    "Do not photograph military sites or equipment.",
    "Drones cannot be brought in by visitors.",
    "Cards work in Baku. Carry manat in cash for villages and small shops.",
    "Cover shoulders and knees at mosques, and carry a scarf.",
  ],
  blocks: [
    {
      heading: "Ateshgah: the fire temple with an Indian link",
      body: "The Ateshgah at Surakhani, on the edge of Baku, was a place of worship and a stop for Indian merchants in the 17th to 19th centuries. Its walls carry 14 Hindu and 2 Sikh inscriptions, and one in Persian. One Sanskrit line salutes Ganesha and the sacred fire, Jwala Ji. It pairs well with Yanar Dag on the same half-day.",
    },
    {
      heading: "Gabala or Shahdag: which mountain stop",
      body: "Gabala is better for a first visit: lakes, forest, a cable car and family hotels in every season. Shahdag is a proper ski resort and makes sense between December and March, or for adventure rides in summer. Both are about three hours from Baku, in different directions, so choose one on a five-day trip.",
    },
    {
      heading: "Food for Indian travellers in Baku",
      body: "Baku has several Indian restaurants, and agents can arrange Indian dinners for groups. Local food is heavy on lamb, bread and herbs. Vegetarians can eat qutab filled with greens, lentil soup, aubergine dishes, cheese, salads and rice. Outside Baku the choice is smaller, so carry some food.",
    },
  ],
  faqs: [
    { q: "Do Indians need a visa for Azerbaijan?", a: "Yes. Indian passport holders apply for an e-visa online before travel, on evisa.gov.az. It is normally issued within 3 working days and allows one entry and a stay of up to 30 days. An urgent option is also offered." },
    { q: "How many days are enough for Azerbaijan?", a: "Five days cover Baku, Gobustan, the fire sites and a night in Gabala or Shahdag. Four days are enough for Baku and one day trip." },
    { q: "When does it snow in Azerbaijan?", a: "From December to March in the mountains at Shahdag and Gabala. February is the most reliable month. Snow is rare in Baku city." },
    { q: "Is Azerbaijan safe for Indian tourists?", a: "Baku, Gabala and Shahdag are regular tourist areas with generally low crime. Stay away from the Armenian border and the Karabakh region, and check the latest travel advice before you book." },
    { q: "Can we visit Georgia and Azerbaijan together?", a: "Yes, by flying between Baku and Tbilisi. Azerbaijan's land borders are closed to most people entering. Each country has its own visa rules for Indians." },
    { q: "Is vegetarian food available in Azerbaijan?", a: "Yes in Baku, which has Indian restaurants. In smaller towns, ask your hotel a day ahead." },
  ],
  guideDescription: "Azerbaijan travel guide for Indians: e-visa, best months, snow season, Baku, Gabala and Shahdag, the Ateshgah fire temple, routes and safety tips.",
  packagesDescription: "Azerbaijan tour packages from India: Baku, Gobustan, Gabala and Shahdag in 4 to 6 days, with snow in winter. Compare up to 3 free quotes.",
  sections: {
    "places-to-visit": {
      intro: "Base yourself in Baku and add one mountain area. Most sights outside the city fit into day trips.",
      blocks: [
        { heading: "Baku Old City: half a day", body: "Walk the lanes of Icherisheher, a UNESCO World Heritage Site, past the Maiden Tower and the Palace of the Shirvanshahs." },
        { heading: "Modern Baku: 1 day", body: "See the Heydar Aliyev Center by Zaha Hadid, the Flame Towers, the Carpet Museum and Nizami Street. Highland Park has the best night view." },
        { heading: "Gobustan: half a day", body: "More than 6,000 rock carvings of people, animals and boats, some of them many thousands of years old, with mud volcanoes nearby." },
        { heading: "Ateshgah and Yanar Dag: half a day", body: "A temple built around fire, and a hillside where gas flames rise up to three metres. Yanar Dag looks best after sunset." },
        { heading: "Gabala: 1 to 2 days", body: "Tufandag cable car, Nohur Lake, forest and waterfalls in the Caucasus foothills." },
        { heading: "Shahdag: 1 to 2 days", body: "The country's main ski resort, with slopes for beginners, a coaster and mountain views." },
        { heading: "Sheki: 1 day", body: "A silk-road town with the painted Khan's Palace, an old caravanserai and its own halva." },
      ],
      faqs: [{ q: "Can Gabala be done as a day trip from Baku?", a: "Yes, but it means about six hours on the road. An overnight stay is more relaxed, especially in winter when it gets dark early." }],
    },
    "travel-guide-tips": {
      intro: "Azerbaijan is simple to enter with an e-visa and a flight. The points below cover what surprises Indian visitors most often.",
      blocks: [
        {
          heading: "Before you fly to Azerbaijan",
          items: [
            "Apply for the e-visa at least a week ahead, although it usually takes less.",
            "Check that your name and passport number match exactly.",
            "Pack a windproof jacket for Baku in any cool month, and snow boots for the hills in winter.",
            "Carry US dollars or euros to change into manat.",
            "Download offline maps and a translation app.",
          ],
        },
      ],
    },
    "local-food": {
      intro: "Azerbaijani meals begin with bread, cheese and herbs, and end with black tea in small pear-shaped glasses, served with jam.",
      blocks: [
        {
          heading: "Dishes to try in Azerbaijan",
          items: [
            "Plov: saffron rice with dried fruit, and meat served beside it.",
            "Qutab: thin stuffed flatbread. The version with greens is vegetarian.",
            "Dolma: vine leaves or vegetables with a filling, usually lamb.",
            "Dushbara: small dumplings in broth.",
            "Pakhlava and Sheki halva, with tea.",
          ],
        },
      ],
    },
  },
  packages: {
    intro:
      "Azerbaijan tour packages from India are usually 4 to 6 days long, with three or four nights in Baku and one or two in Gabala or Shahdag. They suit couples, groups of friends and families who want snow or a European feel without a long flight.\n\nA standard package has a hotel with breakfast, airport transfers, a Baku city tour, Gobustan, the fire sites and a mountain day. Ask whether the e-visa, cable car tickets and Indian dinners are included. Compare up to 3 free quotes for the same plan.",
    itineraries: [
      {
        title: "5-day Azerbaijan itinerary: Baku and Gabala",
        days: [
          "Arrive in Baku. Evening on the Boulevard with a view of the Flame Towers.",
          "Old City, Shirvanshahs' Palace and the Heydar Aliyev Center.",
          "Gobustan in the morning, Ateshgah and Yanar Dag later in the day.",
          "Drive to Gabala: cable car and Nohur Lake. Return to Baku, or stay the night.",
          "Free morning for shopping on Nizami Street, then fly home.",
        ],
      },
      {
        title: "Winter snow trip: 5 nights and 6 days",
        days: [
          "Arrive in Baku.",
          "Baku city tour.",
          "Drive to Shahdag and play in the snow.",
          "Ski lesson or cable car, night at the resort.",
          "Return to Baku. Ateshgah and Yanar Dag in the evening.",
          "Fly home.",
        ],
      },
      {
        title: "Baku, Gabala and Sheki: 6 nights and 7 days",
        days: [
          "Arrive in Baku.",
          "Old City and modern Baku.",
          "Gobustan and the fire sites.",
          "Drive to Gabala through Shamakhi.",
          "Tufandag and Nohur Lake.",
          "Sheki: Khan's Palace and the caravanserai.",
          "Return to Baku and fly home.",
        ],
      },
    ],
    blocks: [
      {
        heading: "What to check in an Azerbaijan quote",
        items: [
          "E-visa fee and any service charge.",
          "Shared coach or private car for Gabala and Shahdag.",
          "Cable car, museum and ski equipment charges.",
          "Hotel location. Near Nizami Street or the Old City saves taxi time.",
          "What happens if snow closes the mountain road.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cost of an Azerbaijan package from India?", a: "Flights are the largest part, followed by hotel class and whether the car is private. Ask for the land package and the flights separately, and compare up to 3 quotes." },
      { q: "Is Azerbaijan good for a honeymoon?", a: "Yes, for couples who like city lights, old streets and mountains. Choose May or October for mild weather, or February for snow." },
      { q: "Are Indian meals included in Azerbaijan packages?", a: "Many group packages include Indian dinners in Baku. Outside the city, check what will be served." },
    ],
    themes: {},
  },
};

export const CAMBODIA: GuideContent = {
  intro:
    "Cambodia is the home of Angkor, a vast group of temples that includes Angkor Wat, built in the 12th century for the Hindu god Vishnu. For Indian travellers it is a rare chance to see the Ramayana and the Mahabharata carved in stone across hundreds of metres of wall, far from India.\n\nMost trips stay three nights in Siem Reap for the temples and add Phnom Penh or the coast. Indians can get a 30-day tourist visa online or on arrival. One caution applies: the land border with Thailand is closed, and the area within 20 km of it should be avoided.",
  highlights: [
    "Sunrise at Angkor Wat",
    "The stone faces of the Bayon in Angkor Thom",
    "Ta Prohm, where tree roots grip the temple walls",
    "Ramayana and Mahabharata carvings at Angkor Wat",
    "Banteay Srei's fine pink sandstone carving",
    "The Royal Palace and Silver Pagoda in Phnom Penh",
  ],
  idealDuration: "4 to 6 days",
  bestMonths: "November to February",
  gateway: "Siem Reap-Angkor (SAI) or Techo International, Phnom Penh (KTI)",
  facts: [
    { label: "Visa for Indians", value: "Tourist e-visa or visa on arrival, 30 days" },
    { label: "Arrival card", value: "Free e-Arrival Card for air passengers, within 7 days before arrival" },
    { label: "Passport", value: "Valid at least 6 months from arrival" },
    { label: "Currency", value: "Cambodian riel; US dollars are widely accepted" },
    { label: "Time", value: "1 hour 30 minutes ahead of India" },
    { label: "Angkor pass", value: "1, 3 or 7 days, sold by Angkor Enterprise" },
  ],
  bestTimeToVisit:
    "November to February is the best time to visit Cambodia. Days are warm, mornings are cooler, and rain is rare from December. These are also the busiest months at Angkor, so start early.\n\nMarch to May is very hot, with afternoons near 35°C. From June to October short, heavy showers fall on many afternoons. The countryside is then at its greenest, the moats are full and the temples are quieter. September and October are the wettest months.",
  seasons: [
    { name: "Cool and dry", months: "November to February", note: "The best weather for temples. Book Siem Reap hotels early for Christmas and New Year." },
    { name: "Hot", months: "March to May", note: "See temples from opening time to 10 am, and rest in the afternoon." },
    { name: "Rainy", months: "June to October", note: "Green fields and fewer people. Some rural roads flood." },
  ],
  monthsWhere: "Cambodia",
  months: monthTable(
    [
      ["Siem Reap", [31.7, 33.5, 34.9, 35.8, 34.8, 33.6, 32.9, 32.4, 31.7, 31.5, 31.2, 30.6], [20.4, 22.4, 24.1, 25.4, 25.4, 25.1, 24.9, 25.1, 24.7, 24.5, 22.6, 20.7], [3.7, 4.7, 29, 57.3, 149.7, 214.1, 192.6, 208.9, 287.7, 199.6, 51.3, 7.3]],
      ["Phnom Penh", [31.5, 33.3, 34.7, 35.5, 35, 34, 33.1, 32.9, 32.3, 31.7, 31.5, 30.9], [21.9, 22.9, 24.4, 25.6, 25.7, 25.1, 24.9, 24.8, 24.5, 24.4, 23.6, 22.4], [24.2, 14.1, 43, 85.1, 129.8, 160.6, 167.6, 184.7, 253.8, 259.9, 112.6, 37.7]],
    ],
    [
      "Temples in cool, dry weather.",
      "Dry days for Angkor and the islands.",
      "Early starts. The equinox sunrise over Angkor Wat's central tower falls around 21 March.",
      "Khmer New Year in mid-April. It is very hot, and many businesses close.",
      "Low rates, for travellers who do not mind heat.",
      "Green landscapes and quiet temples.",
      "Temples between showers.",
      "Full moats and good photographs.",
      "The lowest crowds, with the most rain in Siem Reap.",
      "Late in the month, as the rain eases.",
      "The start of the best season, and the Water Festival in most years.",
      "Cool mornings. Book early for the holidays.",
    ],
  ),
  howToReach: {
    air: "IndiGo lists flights from Kolkata to Siem Reap, and Air Cambodia from Delhi to Phnom Penh. From other cities, connect through Bangkok, Singapore, Kuala Lumpur or Vietnam. Check current schedules, as these routes are new and can change.",
    local: "Siem Reap-Angkor airport is about 50 km from the town, so arrange a transfer. Tuk-tuks are ideal for the main temples, and a car is better for Banteay Srei and Beng Mealea. Do not plan to enter by land from Thailand, because those crossings are closed.",
  },
  routes: [
    { from: "Siem Reap airport", to: "Siem Reap town", distanceKm: "about 50 km by road", time: "about 1 hour", how: "Use a hotel car or the airport shuttle." },
    { from: "Siem Reap", to: "Angkor Wat", distanceKm: "about 6 km by road", time: "15 to 20 minutes", how: "Hire a tuk-tuk for the day. Buy the pass before the temples." },
    { from: "Siem Reap", to: "Banteay Srei", distanceKm: "about 37 km by road", time: "about 1 hour", how: "Go by car or tuk-tuk, and add the landmine museum on the way." },
    { from: "Siem Reap", to: "Phnom Penh", distanceKm: "about 315 km by road", time: "about 6 hours", how: "Take a daytime bus or private car, or a flight of under an hour." },
  ],
  thingsToKnow: [
    "Get the e-visa only from evisa.gov.kh, or take the visa on arrival with a photo and US dollars in cash.",
    "Fill in the free e-Arrival Card at arrival.gov.kh within seven days before you fly in.",
    "Stay more than 20 km away from the Thai border. Crossings are suspended, and there are landmines in the area. Preah Vihear temple is closed.",
    "Shoulders and knees must be covered at Angkor. Visitors in short or sleeveless clothes can be refused entry.",
    "Carry clean, undamaged US dollar notes. Torn ones are often refused.",
    "Keep to marked paths in the countryside because of old landmines.",
    "Watch phones and bags in Phnom Penh, where snatching from motorbikes happens.",
    "Ignore job offers made online or by strangers. Scam centres have trapped foreign workers, including Indians.",
  ],
  blocks: [
    {
      heading: "Which Angkor pass to buy",
      items: [
        "1-day pass: Angkor Wat, the Bayon and Ta Prohm, if your time is short.",
        "3-day pass: the best choice for most visitors. It is used on any 3 days within 10 days.",
        "7-day pass: valid for 30 days, for those who want the distant temples too.",
        "Temples open at 5 am at the earliest and close at 6.30 pm. Some open later, so check each one.",
        "Beng Mealea and Koh Ker have separate tickets.",
      ],
    },
    {
      heading: "The Hindu story of Angkor",
      body: "King Suryavarman II built Angkor Wat in the 12th century and dedicated it to Vishnu. It later became a Buddhist temple, and monks still pray there. Walk the lower gallery to see the battle of Kurukshetra, the battle of Lanka and the churning of the ocean of milk. Banteay Srei, older and smaller, was dedicated to Shiva. A licensed guide for half a day makes these panels far easier to follow.",
    },
    {
      heading: "Cambodia with Vietnam",
      body: "Siem Reap has short flights to Ho Chi Minh City, Hanoi and Da Nang. Three nights in Siem Reap and five in Vietnam make a balanced trip of nine or ten days. If you return to Vietnam after Cambodia, you need a multiple-entry Vietnam e-visa.",
    },
  ],
  faqs: [
    { q: "Do Indians need a visa for Cambodia?", a: "Yes. Indians can apply for a 30-day tourist e-visa on evisa.gov.kh or take a visa on arrival at the main airports. Carry a photo, and US dollars for the fee. Air passengers also complete the free e-Arrival Card." },
    { q: "How many days are enough for Cambodia?", a: "Three full days suit Siem Reap and Angkor. Take five or six days in all to add Phnom Penh." },
    { q: "Is Cambodia safe to visit now?", a: "Siem Reap and Phnom Penh are open to visitors. As of 1 January 2027, the UK government advises against all but essential travel within 20 km of the Thai border. A ceasefire was signed on 27 December, but the area remains tense. Check the latest advice before you book." },
    { q: "Is Angkor Wat a Hindu temple?", a: "It was built in the 12th century as a Hindu temple to Vishnu and later became Buddhist. Its walls still show scenes from the Ramayana and the Mahabharata." },
    { q: "Is Indian food available in Cambodia?", a: "Yes. Siem Reap and Phnom Penh both have Indian restaurants with vegetarian food. Local dishes often contain fish sauce or prahok, a fish paste." },
    { q: "Can we cross from Thailand to Cambodia by road?", a: "No, not at present. Crossings on the Thai border are suspended. Fly into Siem Reap or Phnom Penh instead." },
  ],
  guideDescription: "Cambodia travel guide for Indians: visa, e-Arrival Card, Angkor passes, best months, the Hindu carvings of Angkor Wat and current border advice.",
  packagesDescription: "Cambodia tour packages from India: Siem Reap, Angkor Wat and Phnom Penh in 4 to 6 days, alone or with Vietnam. Compare up to 3 free quotes.",
  sections: {
    "places-to-visit": {
      intro: "Siem Reap deserves most of your time in Cambodia. Group the temples by area, and leave the hottest hours free.",
      blocks: [
        { heading: "Angkor Wat: half a day", body: "Arrive before sunrise and stand by the northern pool for the reflection. Then walk the carved galleries while others go to breakfast." },
        { heading: "Angkor Thom and the Bayon: half a day", body: "A walled royal city. At its centre, the Bayon has dozens of towers carved with calm, smiling faces." },
        { heading: "Ta Prohm: 1 to 2 hours", body: "The temple left partly in the grip of giant tree roots. Go early or late to avoid the narrow passages at their fullest." },
        { heading: "Banteay Srei: half a day", body: "A small temple to Shiva from the 10th century, with the most delicate carving in the region." },
        { heading: "Tonle Sap: half a day", body: "South-East Asia's largest freshwater lake, with stilt and floating villages. It is most attractive from August to December, when the water is high." },
        { heading: "Phnom Penh: 1 to 2 days", body: "The Royal Palace, the National Museum and the riverside. Tuol Sleng and Choeung Ek record the Khmer Rouge years. They are moving, and not suitable for young children." },
      ],
      faqs: [{ q: "Is one day enough for Angkor Wat?", a: "One day covers Angkor Wat, the Bayon and Ta Prohm at a quick pace. Two or three days let you rest at midday and reach Banteay Srei." }],
    },
    "travel-guide-tips": {
      intro: "Cambodia is easy for visitors who respect the heat, the dress rule and the border advice.",
      blocks: [
        {
          heading: "Before you fly to Cambodia",
          items: [
            "Print the e-visa, or carry a passport photo and US dollars for a visa on arrival.",
            "Complete the e-Arrival Card in the week before you travel.",
            "Pack light clothes that cover shoulders and knees, and shoes with grip for steep steps.",
            "Check that your insurance covers Cambodia. Policies may exclude areas under a travel warning.",
            "Bring small dollar notes for tuk-tuks and tips.",
          ],
        },
      ],
    },
    "local-food": {
      intro: "Khmer food is milder than Thai food, with lemongrass, turmeric, coconut and river fish.",
      blocks: [
        {
          heading: "Dishes to try in Cambodia",
          items: [
            "Amok: a soft coconut curry steamed in banana leaf, usually with fish. Tofu versions are available.",
            "Nom banh chok: rice noodles with a green herb gravy, eaten at breakfast.",
            "Lok lak: stir-fried beef or mushroom with a lime and pepper dip.",
            "Kuy teav: clear noodle soup.",
            "Fresh fruit and sugar cane juice. Ask for bottled water or ice from a proper cafe.",
          ],
        },
      ],
    },
  },
  packages: {
    intro:
      "Cambodia tour packages from India usually run 4 to 6 days, with three nights in Siem Reap for the Angkor temples and one or two in Phnom Penh. Many travellers join Cambodia with Vietnam in a trip of nine or ten days.\n\nA typical package includes hotels with breakfast, airport transfers, a guide and a car or tuk-tuk for the temples. The Angkor pass and the visa are often extra, so ask for both by name. Every route should reach Cambodia by air, as the Thai land border is closed. Compare up to 3 free quotes.",
    itineraries: [
      {
        title: "5-day Cambodia itinerary: Siem Reap and Phnom Penh",
        days: [
          "Arrive in Siem Reap. Evening at the Old Market and Pub Street.",
          "Sunrise at Angkor Wat, then Angkor Thom and the Bayon. Rest in the afternoon.",
          "Banteay Srei in the morning and Ta Prohm later in the day.",
          "Travel to Phnom Penh. Evening by the river.",
          "Royal Palace and National Museum, then fly home.",
        ],
      },
      {
        title: "Angkor in depth: 3 nights and 4 days",
        days: [
          "Arrive in Siem Reap and visit the Angkor National Museum.",
          "Angkor Wat at sunrise with a guide, then the Bayon and Ta Prohm.",
          "Banteay Srei and a Tonle Sap village.",
          "Free morning, then fly home.",
        ],
      },
      {
        title: "Cambodia and Vietnam: 9 nights and 10 days",
        days: [
          "Arrive in Siem Reap.",
          "Angkor Wat, the Bayon and Ta Prohm.",
          "Banteay Srei and Tonle Sap.",
          "Fly to Hanoi.",
          "Ha Long Bay cruise.",
          "Return to Hanoi and fly to Da Nang.",
          "Ba Na Hills.",
          "Hoi An.",
          "Fly to Ho Chi Minh City and see the city.",
          "Fly home.",
        ],
      },
    ],
    blocks: [
      {
        heading: "What to check in a Cambodia quote",
        items: [
          "Angkor pass: 1 or 3 days, included or extra.",
          "Visa fee and help with the e-Arrival Card.",
          "A licensed guide at the temples, and for how many hours.",
          "Airport transfers, as Siem Reap's airport is far from town.",
          "Refund terms if travel advice changes.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cost of a Cambodia package from India?", a: "It depends on flights, hotel class, the Angkor pass and whether you add Vietnam. Hotels and food in Siem Reap are good value. Compare up to 3 quotes for the same dates." },
      { q: "Is the Angkor pass included in packages?", a: "Sometimes. Ask whether it is the 1-day or the 3-day pass. It is sold by Angkor Enterprise, and each pass carries the visitor's photo." },
      { q: "Is Cambodia suitable for parents and grandparents?", a: "Yes, with a slow plan. Angkor Wat's lower gallery has few steps, and a car can stop close to most temples. Skip the steep upper levels." },
    ],
    themes: {},
  },
};
