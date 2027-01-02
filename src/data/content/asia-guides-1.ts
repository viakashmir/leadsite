import type { GuideContent, MonthGuide } from "@/lib/locations";

// Vietnam and Sri Lanka guides for Indian travellers. Facts checked on
// 2027-01-01: Vietnam's national tourism site and the UK travel advice (visa,
// passport, arrival card), Sri Lanka's ETA site (free ETA since 25 May 2026),
// airport pages (airlines), national weather normals (months). No typed prices
// or visa fees. No em dashes.

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const rainWord = (mm: number) =>
  mm < 40 ? "dry" : mm < 100 ? "mostly dry" : mm < 200 ? "some rain" : mm < 300 ? "rainy" : "very wet";

/** Month table from weather normals: [place, highs, lows, rain in mm], plus what each month suits. */
export function monthTable(places: [string, number[], number[], number[]][], goodFor: string[]): MonthGuide[] {
  return MONTHS.map((month, i) => ({
    month,
    tempC: places.map(([p, hi, lo]) => `${p} ${Math.round(lo[i])} to ${Math.round(hi[i])}°C`).join("; "),
    weather: `${places.map(([p, , , mm]) => `${p}: ${rainWord(mm[i])} (about ${Math.round(mm[i])} mm)`).join(". ")}.`,
    goodFor: goodFor[i],
  }));
}

export const VIETNAM: GuideContent = {
  intro:
    "Vietnam is a long, narrow country on the South China Sea, known for the limestone islands of Ha Long Bay, the lantern town of Hoi An, the Golden Bridge near Da Nang and the busy streets of Hanoi and Ho Chi Minh City. Indian travellers need an e-visa, which is applied for online before the trip, and there are flights from several Indian cities.\n\nThe country stretches about 1,650 km from north to south, so the weather differs by region on the same day. Most first trips join two or three areas with short domestic flights: Hanoi and Ha Long Bay in the north, Da Nang and Hoi An in the centre, and Ho Chi Minh City or the beaches of Phu Quoc in the south.",
  highlights: [
    "An overnight cruise among the limestone islands of Ha Long Bay",
    "Hoi An's old town and its lantern-lit river at night",
    "Ba Na Hills and the Golden Bridge, about 42 km from Da Nang",
    "Hanoi's Old Quarter, Hoan Kiem Lake and street food",
    "The Cu Chi tunnels and the Mekong Delta from Ho Chi Minh City",
    "White-sand beaches and the sea cable car on Phu Quoc",
  ],
  idealDuration: "6 to 9 days",
  bestMonths: "February to April for the whole country",
  gateway: "Hanoi (HAN), Ho Chi Minh City (SGN) or Da Nang (DAD)",
  facts: [
    { label: "Visa for Indians", value: "E-visa before travel, valid up to 90 days, single or multiple entry" },
    { label: "Passport", value: "Valid at least 6 months from arrival, with 2 blank pages" },
    { label: "Currency", value: "Vietnamese dong" },
    { label: "Time", value: "1 hour 30 minutes ahead of India" },
    { label: "Language", value: "Vietnamese; English in hotels and tourist areas" },
    { label: "First trip", value: "7 days for the north and centre, 9 for all three regions" },
  ],
  bestTimeToVisit:
    "February to April is the best time to see the whole of Vietnam in one trip. The south is dry, the centre is turning warm and sunny, and the north is mild. Hanoi can be grey and damp in these months, but heavy rain is rare.\n\nIf you visit one region, pick its own season. Go north from October to April, to Da Nang and Hoi An from February to August, and to Ho Chi Minh City and Phu Quoc from December to April. The centre is wettest from September to November, when storms can flood Hoi An's old town.",
  seasons: [
    { name: "North: Hanoi and Ha Long", months: "October to April", note: "Cool and fairly dry, with mist on the bay in January and February. May to September is hot, with heavy showers." },
    { name: "Centre: Da Nang and Hoi An", months: "February to August", note: "Beach weather. October and November are the wettest months, with a risk of floods and storms." },
    { name: "South: Ho Chi Minh City and Phu Quoc", months: "December to April", note: "Dry and sunny. From May to October expect a short, strong shower on many afternoons." },
  ],
  monthsWhere: "Vietnam",
  months: monthTable(
    [
      ["Hanoi", [19.7, 20.1, 22.9, 27.2, 31.4, 32.9, 33.1, 32.3, 31.2, 28.8, 25.3, 22], [14.1, 15.3, 18.1, 21.7, 24.6, 26.1, 26.3, 26, 24.9, 22.3, 18.9, 15.6], [19.8, 20.2, 35.8, 103.7, 165.3, 264.4, 253.9, 273.7, 228.3, 155.1, 60.7, 19.5]],
      ["Da Nang", [25, 26.2, 28.3, 31, 33.3, 34.5, 34.4, 33.9, 31.8, 29.5, 27.4, 25.1], [19.3, 20.2, 21.8, 23.8, 25.2, 26, 25.7, 25.6, 24.5, 23.5, 22.1, 20], [81.9, 23.6, 25, 35.3, 81.1, 82.6, 92.5, 141.2, 350.7, 628, 448.2, 218.4]],
      ["Ho Chi Minh City", [32, 32.7, 33.6, 34.5, 34.9, 33.5, 33, 32.9, 32.6, 32.3, 32.4, 31.6], [23.4, 23.1, 24.9, 26.4, 26.4, 25.5, 25.2, 25.1, 25, 25, 24.9, 23.9], [12, 8, 18, 57, 202, 224, 231, 219, 490, 340, 128, 41]],
    ],
    [
      "Phu Quoc beaches and the south. Carry a jacket for Hanoi.",
      "All three regions. Check the dates of Tet, the lunar new year, when many shops close and trains fill up.",
      "A full north-to-south trip.",
      "The whole country, before the summer heat.",
      "Da Nang and Hoi An beaches.",
      "Central beaches. Indian school holidays make this a popular month.",
      "Da Nang and Nha Trang by the sea. Ha Long cruises can be cancelled in storms.",
      "The centre, early in the month.",
      "Value trips to the north late in the month. Avoid the central coast.",
      "Hanoi and the northern hills. Avoid Hoi An and Da Nang.",
      "Hanoi and Ha Long Bay, with clear, cool days.",
      "The north for cool weather and the south for beaches. Christmas week is busy.",
    ],
  ),
  howToReach: {
    air: "Airlines list flights from Delhi, Mumbai, Bengaluru, Kolkata, Hyderabad, Ahmedabad and Kochi to Hanoi or Ho Chi Minh City, among them Vietjet, Vietnam Airlines, IndiGo and Air India. Da Nang has a link with Ahmedabad, and Vietjet lists Delhi from 5 March 2027. Routes change each season, so check the schedule for your dates.",
    local: "Domestic flights join Hanoi, Da Nang, Ho Chi Minh City and Phu Quoc in one to two hours. Ha Long Bay is about 2.5 hours from Hanoi by expressway. Hoi An is about 30 km from Da Nang by car. In the cities, use ride-hailing apps so the fare is fixed before you start.",
  },
  routes: [
    { from: "Hanoi", to: "Ha Long Bay", distanceKm: "about 155 km by road", time: "about 2.5 hours", how: "Shuttle vans and private cars use the expressway. Cruise companies usually offer a pick-up from hotels in the Old Quarter." },
    { from: "Da Nang", to: "Hoi An", distanceKm: "about 30 km by road", time: "45 minutes", how: "Hoi An has no airport or railway station. Take a car from Da Nang airport." },
    { from: "Da Nang", to: "Ba Na Hills", distanceKm: "about 42 km by road", time: "about 1 hour", how: "Drive to the base station, then ride the cable car up to the resort at about 1,500 m." },
    { from: "Ho Chi Minh City", to: "Cu Chi Tunnels", distanceKm: "about 60 km by road", time: "1.5 to 2 hours", how: "Join a half-day tour, or combine the tunnels with the Mekong Delta on a long day." },
  ],
  thingsToKnow: [
    "Apply for the e-visa on the official site, evisa.gov.vn, and allow at least a week. Processing normally takes 3 to 5 working days, longer around public holidays.",
    "Name, passport number and birth date must match your passport exactly. A small mistake can stop you at check-in.",
    "Enter through the airport or border gate you chose on the e-visa form.",
    "A free online arrival form was introduced in April last year at prearrival.immigration.gov.vn. Reports in November described it as voluntary at the main airports, and the rule may change. Fill it in within three days before you land, and keep a screenshot.",
    "Declare cash above 5,000 US dollars, or 15 million dong, at customs.",
    "Many dishes use fish sauce. Say \"an chay\" for vegetarian food, and look for restaurants with the word \"chay\".",
    "Cross city roads slowly and steadily, and let the scooters move around you.",
    "Cover shoulders and knees in temples and at the Ho Chi Minh Mausoleum.",
  ],
  blocks: [
    {
      heading: "How to divide your days in Vietnam",
      items: [
        "5 to 6 days: one region and a half, such as Hanoi, Ha Long Bay and Da Nang.",
        "7 days: Hanoi, one night on the bay, then Da Nang, Ba Na Hills and Hoi An.",
        "9 to 10 days: add Ho Chi Minh City, Cu Chi and the Mekong Delta.",
        "Beach finish: swap the south for 3 nights on Phu Quoc, from December to April.",
      ],
    },
    {
      heading: "Ha Long Bay: day trip or overnight cruise",
      body: "A day trip from Hanoi means about five hours on the road for four hours on the water. One night on board lets you see the bay at sunset and early morning, when it is quietest. Ask for the boat's name, its route, and whether it visits Ha Long, Lan Ha or Bai Tu Long Bay. The last two have fewer boats. Port authorities stop cruises in rough weather, so ask about the refund rule.",
    },
    {
      heading: "Vietnam for vegetarians and Jain travellers",
      body: "Hanoi, Da Nang, Hoi An and Ho Chi Minh City all have Indian restaurants, and Buddhist vegetarian kitchens are common. Smaller towns and cruise boats need notice. Give your agent a written list of what you do not eat, including egg, fish sauce, onion and garlic, and ask each hotel and boat to confirm.",
    },
  ],
  faqs: [
    { q: "Do Indians need a visa for Vietnam?", a: "Yes. Indian passport holders need an e-visa before travel. It can be valid for up to 90 days and is available for single or multiple entry. Apply only on the official site, evisa.gov.vn." },
    { q: "How many days are enough for Vietnam?", a: "Seven days cover Hanoi, Ha Long Bay, Da Nang and Hoi An. Take nine or ten to add Ho Chi Minh City and the Mekong Delta." },
    { q: "Which is the best month to visit Vietnam from India?", a: "March. The south is dry, the centre is warm and sunny, and the north is mild. February and April are also good." },
    { q: "Is Vietnam expensive for Indians?", a: "Food, local transport and mid-range hotels cost less than in most of Europe or Singapore. Flights, the cruise and domestic flights make up the largest part of the budget." },
    { q: "Is Indian food available in Vietnam?", a: "Yes, in Hanoi, Da Nang, Hoi An, Ho Chi Minh City and Phu Quoc. Carry snacks for cruises and day trips." },
    { q: "Is Vietnam safe for families and women?", a: "It is generally a safe trip. Watch for bag and phone snatching by scooters in big cities, agree taxi fares through an app, and take care when crossing roads." },
  ],
  guideDescription: "Vietnam travel guide for Indians: e-visa, best months by region, flights, how to split 7 to 9 days, Ha Long cruises, vegetarian food and local tips.",
  packagesDescription: "Vietnam tour packages from India: Hanoi, Ha Long Bay, Da Nang, Hoi An and the south in 6 to 9 days. Compare up to 3 free quotes.",
  sections: {
    "places-to-visit": {
      intro: "Pick places in Vietnam by region and season, and not only by fame. These are the stops Indian travellers choose most, with the time each one needs.",
      blocks: [
        { heading: "Hanoi: 1 to 2 days", body: "Walk around Hoan Kiem Lake, the 36 old trade streets and the Temple of Literature. See the Ho Chi Minh Mausoleum from outside if it is closed. Access to Train Street is often restricted for safety, so follow the guards." },
        { heading: "Ha Long Bay: 1 night", body: "A UNESCO World Heritage bay with well over a thousand limestone islands. Cruises stop for kayaking, a cave such as Sung Sot, and a viewpoint such as Ti Top." },
        { heading: "Da Nang: 2 days", body: "A clean beach city with My Khe Beach, the Marble Mountains and the Dragon Bridge. It is the base for Ba Na Hills, where the Golden Bridge is held up by two giant stone hands." },
        { heading: "Hoi An: 1 to 2 days", body: "A preserved trading port with yellow shophouses, the Japanese Covered Bridge, tailors and lantern boats. Stay one night, since the old town is at its best after dark." },
        { heading: "Ho Chi Minh City: 2 days", body: "See the War Remnants Museum, Ben Thanh Market and the old post office. Keep a day for the Cu Chi tunnels or the Mekong Delta." },
        { heading: "Phu Quoc: 3 days", body: "An island with Sao Beach, a long cable car over the sea to Hon Thom and large family parks. Go between December and April." },
      ],
      faqs: [
        { q: "Hanoi or Ho Chi Minh City: which is better?", a: "Hanoi for old streets, lakes and Ha Long Bay. Ho Chi Minh City for modern life, recent history and the Mekong Delta. First-time visitors usually prefer Hanoi." },
        { q: "Is Ba Na Hills worth a full day?", a: "Yes, with an early start. Take one of the first cable cars to see the Golden Bridge before the crowd and the cloud arrive." },
      ],
    },
    "travel-guide-tips": {
      intro: "A Vietnam trip runs smoothly when the visa, the domestic flights and the food requests are settled before you leave India.",
      blocks: [
        {
          heading: "Before you fly to Vietnam",
          items: [
            "Apply for the e-visa two to three weeks ahead and print two copies.",
            "Keep your passport valid for six months beyond arrival.",
            "Book domestic flights with a gap of at least three hours after an international landing.",
            "Buy an eSIM or a SIM card at the airport.",
            "Carry an international card, and some US dollars to change into dong.",
          ],
        },
      ],
    },
    "local-food": {
      intro: "Vietnamese food is light and full of herbs, with rice, noodles and broth at its centre. Chilli is served on the side, so children can usually eat it.",
      blocks: [
        {
          heading: "Dishes to try in Vietnam",
          items: [
            "Pho: rice noodles in a clear broth, usually beef or chicken. Ask for pho chay for a vegetarian bowl.",
            "Banh mi: a crisp baguette with fillings. Tofu and egg versions are common.",
            "Fresh spring rolls: herbs and noodles in rice paper, with peanut sauce.",
            "Cao lau: Hoi An's own thick noodles.",
            "Egg coffee: a Hanoi speciality with a sweet, whipped egg top.",
          ],
        },
      ],
      faqs: [{ q: "Does vegetarian food in Vietnam contain fish sauce?", a: "It can. Say that you eat no fish sauce, and choose restaurants marked \"chay\", which serve Buddhist vegetarian food." }],
    },
  },
  packages: {
    intro:
      "Vietnam tour packages from India usually run 6 to 9 days. The most popular plan joins Hanoi, a night on Ha Long Bay, and Da Nang with Ba Na Hills and Hoi An. Longer trips add Ho Chi Minh City, the Cu Chi tunnels and the Mekong Delta, or a beach stay on Phu Quoc.\n\nA typical package covers hotels with breakfast, airport transfers, the cruise with meals, and group or private day tours. International flights, domestic flights and the e-visa may be included or quoted separately, so ask for each one by name. Share your dates and compare up to 3 free quotes for the same plan.",
    itineraries: [
      {
        title: "7-day Vietnam itinerary: Hanoi, Ha Long Bay, Da Nang and Hoi An",
        days: [
          "Arrive in Hanoi. Evening walk around Hoan Kiem Lake and the Old Quarter.",
          "Drive to Ha Long Bay, about 2.5 hours, and board the cruise. Kayaking and sunset on deck.",
          "Morning cave visit, back to Hanoi and an evening flight to Da Nang.",
          "Ba Na Hills and the Golden Bridge.",
          "My Khe Beach and the Marble Mountains, then transfer to Hoi An for the lanterns.",
          "Hoi An old town, a basket boat ride or a cooking class.",
          "Transfer to Da Nang airport and fly home.",
        ],
      },
      {
        title: "Vietnam north to south in 9 nights and 10 days",
        days: [
          "Arrive in Hanoi and rest.",
          "Hanoi city tour.",
          "Ha Long Bay cruise, night on board.",
          "Return to Hanoi and fly to Da Nang.",
          "Ba Na Hills.",
          "Hoi An, night in the old town.",
          "Fly to Ho Chi Minh City. Evening at leisure.",
          "Cu Chi tunnels and a city tour.",
          "Mekong Delta day trip.",
          "Fly home.",
        ],
      },
      {
        title: "Ho Chi Minh City and Phu Quoc beach break: 5 nights and 6 days",
        days: [
          "Arrive in Ho Chi Minh City.",
          "Cu Chi tunnels and city sights, evening flight to Phu Quoc.",
          "Hon Thom cable car and beach.",
          "Free day, or a snorkelling trip.",
          "Sao Beach and the night market.",
          "Fly home through Ho Chi Minh City.",
        ],
      },
    ],
    durations: {
      "6-nights-7-days": {
        intro:
          "Seven days is the best length for a first Vietnam trip. It allows a night on Ha Long Bay, a full day at Ba Na Hills and a night in Hoi An, with one domestic flight.\n\nFly into Hanoi and out of Da Nang, or the other way round, so you do not have to double back. From September to November, replace Da Nang and Hoi An with Sapa or Ninh Binh in the north, as the central coast is very wet.",
        faqs: [{ q: "Can 7 days cover both north and south Vietnam?", a: "Yes, if you skip the centre: Hanoi and Ha Long Bay, then Ho Chi Minh City and Cu Chi. Most first-time visitors enjoy the north and centre more." }],
      },
    },
    blocks: [
      {
        heading: "What to check in a Vietnam quote",
        items: [
          "The cruise by name, its star rating and the number of hours on the water.",
          "Whether the domestic flight is included, with baggage.",
          "Ba Na Hills entry and cable car tickets, which are often left out.",
          "Group or private tours, and the size of the group.",
          "Who applies for the e-visa, and what that service costs.",
          "Indian or vegetarian meals, written for each day.",
        ],
      },
      {
        heading: "What changes the price of a Vietnam trip",
        items: [
          "The number of domestic flights. Each one adds to the total.",
          "The cruise class. This is the easiest place to save or spend.",
          "Travel dates. Christmas, New Year, Tet and May holidays cost the most.",
          "Your departure city. A direct flight saves a hotel night as well as time.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cost of a Vietnam package from India?", a: "It depends on flights, the cruise class, the number of domestic flights and the season. Ask for the land part and the flights as two figures, and compare up to 3 quotes on the same dates." },
      { q: "Does a Vietnam package include the visa?", a: "Sometimes. The e-visa fee is paid to the Vietnamese government, and an agent may add a service charge. Ask for both amounts." },
      { q: "Can Vietnam be combined with Cambodia?", a: "Yes. Short flights join Hanoi, Da Nang or Ho Chi Minh City with Siem Reap. Allow 10 days, and choose a multiple-entry Vietnam visa if you will return." },
      { q: "When should we book a Vietnam trip?", a: "Six to eight weeks ahead for most months, and three months ahead for December, January and the May school holidays." },
    ],
    themes: {
      "honeymoon-packages": {
        intro:
          "Vietnam honeymoon packages mix a cruise, an old town and a beach, and usually cost less than island resorts. The classic plan is a balcony cabin on Ha Long Bay, two nights in Hoi An and three by the sea, in Da Nang from February to August or Phu Quoc from December to April.\n\nAsk for a cabin with a private balcony, a hotel inside walking distance of Hoi An's old town, and one free day with no tour. Most couples enjoy seven or eight days.",
        blocks: [
          {
            heading: "Romantic things to do in Vietnam",
            items: [
              "Release a paper lantern on the river in Hoi An.",
              "Watch sunrise from the deck on Ha Long or Lan Ha Bay.",
              "Ride the cable car to the Golden Bridge before the crowds.",
              "Have matching clothes made by a Hoi An tailor. Allow two days for fittings.",
            ],
          },
        ],
        faqs: [{ q: "Is Vietnam or Bali better for a honeymoon?", a: "Choose Vietnam for variety: a cruise, old towns and cities. Choose Bali for private pool villas and a slower trip in one place." }],
      },
    },
  },
};

export const SRI_LANKA: GuideContent = {
  intro:
    "Sri Lanka is an island just off the southern tip of India, with ancient rock fortresses, tea hills, Buddhist temples, wildlife parks and long beaches within a few hours of each other. Flights from south India take about an hour to an hour and a half. Indian citizens need an Electronic Travel Authorisation, and the tourist ETA has been free for Indians since 25 May last year.\n\nMost trips make a loop from Colombo: Sigiriya and Dambulla, Kandy, Nuwara Eliya, then the south coast at Bentota or Galle. Families also come for the Ramayana trail, which links places tied to Sita, Hanuman and Ravana.",
  highlights: [
    "Sigiriya, a rock fortress that rises about 180 m above the plain",
    "The Temple of the Sacred Tooth Relic in Kandy",
    "Tea estates and cool air in Nuwara Eliya",
    "The Ramayana trail, including Seetha Amman Temple and Ashok Vatika",
    "Galle Fort and the beaches of Bentota and Unawatuna",
    "Leopards at Yala and elephants at Udawalawe or Minneriya",
  ],
  idealDuration: "5 to 8 days",
  bestMonths: "December to March for the west, south and hills; May to September for the east",
  gateway: "Bandaranaike International Airport, Colombo (CMB)",
  facts: [
    { label: "Visa for Indians", value: "ETA before travel; free tourist ETA, 30 days, double entry" },
    { label: "Official site", value: "eta.gov.lk" },
    { label: "Currency", value: "Sri Lankan rupee" },
    { label: "Time", value: "Same as India" },
    { label: "Language", value: "Sinhala and Tamil; English is widely spoken" },
    { label: "Driving", value: "On the left. Most visitors hire a car with a driver." },
  ],
  bestTimeToVisit:
    "December to March is the best time for a first Sri Lanka trip. The west and south coasts are at their driest, the sea is calm, and the hills are clear. This is also the busiest and dearest season.\n\nThe island has two monsoons, so some part of it is always in season. From May to September, when the south-west is wet, go to Trincomalee and Pasikudah on the east coast. October and November bring rain almost everywhere. The Cultural Triangle around Sigiriya is good from January to September.",
  seasons: [
    { name: "West, south and hills", months: "December to March", note: "Dry days and calm seas at Bentota, Galle and Mirissa. Whale-watching season in the south." },
    { name: "East coast", months: "May to September", note: "The best beach weather at Trincomalee, Nilaveli and Pasikudah." },
    { name: "Between the monsoons", months: "October and November", note: "Heavy showers across the island. Keep plans flexible, especially in the hills." },
  ],
  monthsWhere: "Sri Lanka",
  months: monthTable(
    [
      ["Colombo", [31.4, 31.6, 32, 32, 31.5, 30.7, 30.3, 30.3, 30.4, 30.4, 30.6, 30.9], [23.1, 23.6, 24.8, 25.3, 26.2, 26.1, 25.9, 25.9, 25.4, 24.7, 23.9, 23.5], [79.6, 77.4, 102.7, 248.9, 313.6, 196.7, 122.6, 115.5, 264.2, 359.3, 345.8, 170.7]],
      ["Nuwara Eliya", [19.9, 21, 22.3, 22.5, 21.5, 19.2, 18.6, 19, 19.5, 19.7, 19.8, 19.4], [10.4, 10.2, 10.8, 11.9, 13.4, 13.8, 13.5, 13.3, 12.9, 12.6, 12.3, 11.5], [115.6, 72.7, 72.2, 133.5, 171.7, 168.3, 155, 132.4, 161.2, 246.6, 226.4, 182.9]],
      ["Trincomalee", [28.9, 30.1, 31.7, 33.4, 35.2, 35.4, 35.3, 35.3, 34.8, 32.4, 29.8, 28.8], [24, 24.3, 24.8, 25.5, 26.2, 26.3, 25.8, 25.5, 25.1, 24.5, 24, 23.8], [152.4, 96.1, 71.8, 54.8, 48.1, 25.9, 51, 66.6, 112.6, 215.6, 375.6, 339]],
    ],
    [
      "The classic loop, south coast beaches and whale watching.",
      "The driest month in the hills. Good for every region.",
      "Beaches, hills and Sigiriya before the heat peaks.",
      "Nuwara Eliya's spring season. Sinhala and Tamil New Year falls in mid-April, when many shops close.",
      "The east coast, and lower rates in the south.",
      "Trincomalee and Pasikudah. Cool, misty days in the hills.",
      "East coast beaches, and the Kandy Esala Perahera in July or August.",
      "Kandy's festival season and the elephant gathering at Minneriya.",
      "The east coast in the first half, and Sigiriya.",
      "Low rates, with a plan that can change for rain.",
      "Value trips. Check for storm warnings before you travel.",
      "South coast holidays from the middle of the month. Book early for Christmas.",
    ],
  ),
  howToReach: {
    air: "SriLankan Airlines, IndiGo, Air India and FitsAir list flights to Colombo from many Indian cities, including Chennai, Bengaluru, Mumbai, Delhi, Hyderabad and Kochi. The airport is at Katunayake, about 35 km north of Colombo and close to Negombo.",
    local: "A private car with a driver is the easiest way to see the island, and most packages use one. Trains are slow and scenic. Ask which sections of the hill line between Kandy, Nanu Oya and Ella are running before you plan around it, as storms have damaged this railway in the past.",
  },
  routes: [
    { from: "Colombo airport", to: "Sigiriya", distanceKm: "about 150 km by road", time: "about 4 hours", how: "Drive straight from the airport if you land in the morning, and skip Colombo until the end." },
    { from: "Sigiriya", to: "Kandy", distanceKm: "about 95 km by road", time: "about 3 hours", how: "Stop at the Dambulla cave temple and a spice garden at Matale." },
    { from: "Kandy", to: "Nuwara Eliya", distanceKm: "about 77 km by road", time: "about 2.5 to 3 hours", how: "A winding climb past waterfalls and tea factories. The Hanuman temple at Ramboda is on this road." },
    { from: "Nuwara Eliya", to: "Bentota", distanceKm: "about 220 km by road", time: "about 6 hours", how: "A long day down to the coast. Break it at Kitulgala, or go through Ella and the south." },
  ],
  thingsToKnow: [
    "Get the ETA before you fly, on eta.gov.lk. Free does not mean visa-free: you still need the approval.",
    "The free tourist ETA lasts 30 days and allows two entries within that time. A longer stay needs a paid extension.",
    "Cover shoulders and knees at temples, and take off shoes and hats. Carry socks, as stone floors get hot.",
    "Do not pose with your back to a Buddha statue. Visible Buddha tattoos can lead to refusal of entry.",
    "Do not fly a drone without permission from the civil aviation authority.",
    "Climb Sigiriya at opening time or late in the afternoon. There is little shade on the rock.",
    "Keep small notes for tuk-tuks, temple shoe-keepers and tips.",
    "Check landslide and flood warnings in the hills during the monsoons.",
  ],
  blocks: [
    {
      heading: "The Ramayana trail in Sri Lanka",
      items: [
        "Seetha Amman Temple at Seetha Eliya, near Nuwara Eliya, beside the stream where Sita is believed to have bathed.",
        "Ashok Vatika, linked with the Hakgala Botanical Garden close by.",
        "Ramboda, where a large Hanuman temple stands above the valley.",
        "Divurumpola, believed to be the place of Sita's Agni Pariksha.",
        "Munneswaram and Manavari temples near Chilaw, linked with Rama's worship of Shiva.",
        "Koneswaram temple in Trincomalee, on a cliff above the sea.",
      ],
    },
    {
      heading: "Yala, Udawalawe or Minneriya: which safari",
      body: "Yala is the best known for leopards and is also the most crowded. Udawalawe has elephants all year and is easier with children. Minneriya, near Sigiriya, is famous for large elephant herds from about July to October. Yala's main block usually closes for some weeks around September, so check before you book.",
    },
    {
      heading: "Sri Lanka with parents and children",
      body: "Keep each drive under four hours and stay two nights in most places. Grandparents can enjoy Kandy, Nuwara Eliya and Bentota without any climbing, while others go up Sigiriya. Vegetarian rice and curry is easy to find, and hotels are used to Indian guests.",
    },
  ],
  faqs: [
    { q: "Do Indians need a visa for Sri Lanka?", a: "Yes, an Electronic Travel Authorisation before travel. Since 25 May last year, the 30-day tourist ETA has been free for Indian citizens. Apply on eta.gov.lk, and check there that the scheme is still running before you book." },
    { q: "How many days are enough for Sri Lanka?", a: "Six days cover Sigiriya, Kandy, Nuwara Eliya and one beach. Take eight to add a safari or Ella." },
    { q: "Which month is best for Sri Lanka?", a: "January and February for the classic loop, and June to August for the east coast." },
    { q: "Is the Ramayana trail suitable for elderly travellers?", a: "Yes. Most temples are reached by car with only a few steps. Plan 5 to 6 days and skip the Sigiriya climb." },
    { q: "How difficult is the Sigiriya climb?", a: "It is a steady climb on stairs, with some narrow metal steps near the top. Most healthy adults take 1.5 to 2 hours up and down. People with a fear of heights may prefer nearby Pidurangala or the view from below." },
    { q: "Can we use Indian rupees in Sri Lanka?", a: "Change money into Sri Lankan rupees or use an international card. Some shops may accept Indian rupees or UPI, but do not depend on it." },
  ],
  guideDescription: "Sri Lanka travel guide for Indians: free ETA, best months by coast, Sigiriya, Kandy, Nuwara Eliya, the Ramayana trail, safaris and road distances.",
  packagesDescription: "Sri Lanka tour packages from India: Sigiriya, Kandy, Nuwara Eliya, Ramayana trail and beaches in 5 to 8 days. Compare up to 3 free quotes.",
  sections: {
    "places-to-visit": {
      intro: "Sri Lanka's main sights sit on a natural loop. Follow it in one direction and you will never drive the same road twice.",
      blocks: [
        { heading: "Sigiriya and Dambulla: 1 to 2 days", body: "Climb the fifth-century rock fortress for its frescoes, lion's paws and summit gardens. Dambulla's five cave temples hold painted ceilings and more than a hundred Buddha statues." },
        { heading: "Kandy: 1 to 2 days", body: "The last royal capital, set around a lake. Visit the Temple of the Sacred Tooth Relic during a puja, and the botanical garden at Peradeniya." },
        { heading: "Nuwara Eliya: 1 to 2 days", body: "A hill town at about 1,890 m with tea estates, Gregory Lake and Horton Plains. Nights are cold, so carry a sweater even in April." },
        { heading: "Ella: 1 to 2 days", body: "A small hill village known for the Nine Arches Bridge and the short walk up Little Adam's Peak." },
        { heading: "Bentota: 2 days", body: "Wide beaches, water sports and boat trips on the Madu River. It is the easiest beach to reach from Colombo airport." },
        { heading: "Galle: 1 day", body: "A walled Dutch fort on the sea, with a lighthouse, cafes and small museums. Unawatuna beach is a few minutes away." },
        { heading: "Colombo: half a day to 1 day", body: "Gangaramaya Temple, Galle Face Green and Pettah market. Keep it for the last day before your flight." },
      ],
      faqs: [{ q: "Is Colombo or Kandy better to stay in?", a: "Kandy. It has more to see and is a better base for the hills. One night in Colombo or Negombo is enough, usually before the flight home." }],
    },
    "travel-guide-tips": {
      intro: "Sri Lanka feels familiar to Indian travellers, which makes it easy to forget the few rules that matter: the ETA, temple manners and the two monsoons.",
      blocks: [
        {
          heading: "Before you fly to Sri Lanka",
          items: [
            "Apply for the ETA at least a few days ahead and print it.",
            "Use only eta.gov.lk. Other websites may charge for a free document.",
            "Carry hotel confirmations and a return ticket.",
            "Agree the driver's hours, fuel and night stay in writing.",
            "Pack light cotton, a sweater for the hills and clothes that cover your knees.",
          ],
        },
      ],
    },
    "local-food": {
      intro: "Rice and curry here means several small dishes around a mound of rice, often with coconut, pandan and roasted spices. Vegetarian plates are common because many Buddhists and Hindus avoid meat on certain days.",
      blocks: [
        {
          heading: "Dishes to try in Sri Lanka",
          items: [
            "Hoppers: bowl-shaped rice pancakes, plain or with an egg.",
            "String hoppers with dal and coconut sambol.",
            "Kottu: chopped roti fried with vegetables, egg or meat.",
            "Polos: young jackfruit curry.",
            "Curd with kithul treacle, a sweet palm syrup.",
          ],
        },
      ],
      faqs: [{ q: "Is vegetarian food easy to find in Sri Lanka?", a: "Yes. Ask whether a curry or sambol contains Maldive fish, a dried tuna that is often added for flavour." }],
    },
  },
  packages: {
    intro:
      "Sri Lanka tour packages usually run 5 to 7 nights and follow a loop: Sigiriya and Dambulla, Kandy, Nuwara Eliya, then a beach at Bentota or the south coast. A private car with a driver stays with you for the whole trip, which suits families and couples alike.\n\nMost packages include hotels with breakfast or half board, the car, fuel and the driver. Flights, entry tickets and safaris are often extra. The tourist ETA is free for Indian citizens, so no quote should list a government visa fee. Compare up to 3 free quotes from verified agents for the same route.",
    itineraries: [
      {
        title: "6-day Sri Lanka itinerary: Sigiriya, Kandy, Nuwara Eliya and Bentota",
        days: [
          "Land in Colombo and drive to Sigiriya or Dambulla, about 4 hours.",
          "Climb Sigiriya early, visit the Dambulla caves, then drive to Kandy.",
          "Temple of the Tooth, the lake and Peradeniya garden.",
          "Tea estates and Ramboda on the way to Nuwara Eliya. Visit Seetha Amman Temple.",
          "Drive down to Bentota. Evening on the beach.",
          "Madu River boat ride, a short Colombo tour and the flight home.",
        ],
      },
      {
        title: "Ramayana trail: 5 nights and 6 days",
        days: [
          "Land in Colombo. Visit Munneswaram and Manavari temples near Chilaw, then stay in the Dambulla area.",
          "Koneswaram temple in Trincomalee, and back.",
          "Drive to Kandy. Temple of the Tooth in the evening.",
          "Ramboda Hanuman temple, then Nuwara Eliya.",
          "Seetha Amman Temple, Ashok Vatika at Hakgala, and Divurumpola.",
          "Drive to Colombo, with Kelaniya temple on the way, and fly home.",
        ],
      },
      {
        title: "Hills, safari and south coast: 7 nights and 8 days",
        days: [
          "Land in Colombo and drive to Sigiriya.",
          "Sigiriya and Dambulla.",
          "Kandy.",
          "Nuwara Eliya through the tea country.",
          "Ella: Nine Arches Bridge and Little Adam's Peak.",
          "Safari at Yala or Udawalawe.",
          "Galle Fort and a south coast beach.",
          "Drive to Colombo airport.",
        ],
      },
    ],
    durations: {
      "5-nights-6-days": {
        intro:
          "Six days is enough for Sri Lanka's classic loop, with one night each in Sigiriya, Kandy and Nuwara Eliya and a beach at the end. Land in the morning if you can, because the first drive takes about four hours.\n\nWith children or grandparents, drop one stop and stay two nights in Kandy. From May to September, end on the east coast at Trincomalee, since the sea at Bentota is rough.",
        faqs: [{ q: "Is there time for a safari in 6 days?", a: "Yes, near Sigiriya. Minneriya or Kaudulla needs only an afternoon. Yala is too far for a six-day loop." }],
      },
    },
    blocks: [
      {
        heading: "What to check in a Sri Lanka quote",
        items: [
          "Car type, and whether fuel, tolls, parking and the driver's stay are included.",
          "Entry tickets for Sigiriya, Dambulla, the Temple of the Tooth and the parks.",
          "Safari jeep: private or shared.",
          "Meal plan, with vegetarian or Jain food confirmed.",
          "Distance of the beach hotel from the sea.",
        ],
      },
      {
        heading: "How to keep the cost down",
        items: [
          "Travel in May, June, September or early December.",
          "Share one van between two families.",
          "Fly from Chennai, Bengaluru or Kochi, which are closest.",
          "Spend more nights in fewer places.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cost of a Sri Lanka package from India?", a: "It depends on the flight city, hotel class, season and the number of people in the car. Ask for entry tickets and safaris as a separate line so quotes can be compared." },
      { q: "Can we combine Sri Lanka with the Maldives?", a: "Yes. Colombo and Male are linked by short flights. Five nights in Sri Lanka and three in the Maldives make a popular honeymoon." },
      { q: "Is a guide needed in Sri Lanka?", a: "Not for the whole trip. Most drivers speak English and know the route. Hire a site guide at Sigiriya or the Temple of the Tooth if you like history." },
    ],
    themes: {
      "honeymoon-packages": {
        intro:
          "Sri Lanka honeymoon packages put hills and beaches into one short trip. Couples usually spend a night or two in a tea estate bungalow near Nuwara Eliya or Ella, then three nights by the sea at Bentota, Galle or Mirissa. From May to September, the east coast at Pasikudah or Trincomalee is the better beach.\n\nSeven nights is a comfortable length. Fewer hotels with longer stays feel more like a honeymoon than a new town every night.",
        blocks: [
          {
            heading: "Ideas for couples in Sri Lanka",
            items: [
              "Stay in a tea planter's bungalow with a fireplace.",
              "Walk the walls of Galle Fort at sunset.",
              "Take a morning whale-watching boat from Mirissa between December and April.",
              "Book an Ayurveda session in Bentota.",
            ],
          },
        ],
      },
    },
  },
};
