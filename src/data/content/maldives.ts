import type { GuideContent } from "@/lib/locations";

// Maldives guide for Indian travellers. Facts checked on 2026-12-28 against
// the UK, Australian and New Zealand government travel advice, the Maldives
// High Commission in London (visa, customs), MIRA (green tax, airport taxes),
// the Met Office and Statistics Maldives (weather), the Maldives EPA and Visit
// Maldives (whale shark rules). Sources disagree on the total airport charge,
// on 90-day stays for Indians and on Chennai flights, so the copy says to
// check. Flight distances are great-circle, from airport coordinates. No typed prices or tax amounts. No em dashes.

export const MALDIVES: GuideContent = {
  intro:
    "The Maldives is a chain of nearly 1,200 low coral islands in the Indian Ocean, south-west of Kerala, known for lagoon villas, reef snorkelling and resorts that have a whole island to themselves. For Indian travellers it is one of the simplest beach holidays abroad: the flight from south India takes about two hours or less, and a tourist visa is given on arrival.\n\nThe choice that shapes your trip is where you sleep. A resort island is private and complete, with its own beach, restaurants and dive centre, and you usually stay on it from arrival to departure. A local island such as Maafushi has guesthouses, cafes and Maldivian families living around you, and costs far less. Many travellers now combine the two.\n\nThe second choice is distance. Islands near Male are reached by speedboat at almost any hour. Islands further out need a seaplane or a domestic flight, which costs more and depends on daylight or a timetable. Settle these two points first and the rest of the plan becomes easy.",
  highlights: [
    "Overwater villas with steps straight into the lagoon",
    "Snorkelling from the beach on a house reef",
    "Manta rays at Hanifaru Bay in Baa Atoll, roughly May to November",
    "Whale sharks around South Ari Atoll through the year",
    "Local island life in Maafushi, with guesthouses and day trips",
    "Sandbank picnics and sunset dolphin cruises",
    "Male's coral stone Old Friday Mosque and fish market",
  ],
  idealDuration: "4 to 6 days",
  bestMonths: "December to April",
  gateway: "Velana International Airport, Male (MLE)",
  facts: [
    { label: "Visa for Indians", value: "Tourist visa on arrival, 30 days, no visa fee" },
    { label: "Before you fly", value: "Traveller Declaration on the IMUGA website, within 96 hours of arrival" },
    { label: "Currency", value: "Maldivian rufiyaa; resorts bill in US dollars" },
    { label: "Time", value: "30 minutes behind India" },
    { label: "Language", value: "Dhivehi; English is widely spoken in tourism" },
    { label: "Weekend", value: "Friday and Saturday; fewer public ferries run on Friday" },
  ],
  bestTimeToVisit:
    "December to April is the best time to visit the Maldives. The north-east monsoon brings drier air, calmer lagoons and long sunny spells, and February and March are usually the most settled months. Christmas, New Year and the February honeymoon season are the busiest and most expensive weeks.\n\nMay to November is the south-west monsoon. Expect passing showers, some windy or rainy days and rougher boat rides, along with lower resort rates. It is also the season when manta rays gather in Baa Atoll. The temperature hardly changes: days stay near 30 to 32°C all year, and the sea is warm in every month.",
  seasons: [
    { name: "Dry season", months: "December to April", note: "Sunshine, calm lagoons and the clearest water. Peak rates around Christmas, New Year and February." },
    { name: "Change of monsoon", months: "Late April to May, and November", note: "Mixed weather. Good value if you can accept a wet day or two." },
    { name: "Wet season", months: "May to October", note: "Showers and wind between sunny spells, lower rates, manta rays in Baa Atoll and surf on the outer reefs." },
  ],
  monthsWhere: "Maldives",
  months: [
    { month: "January", tempC: "Day about 30°C, night about 26°C", weather: "Mostly dry and sunny with a light breeze.", goodFor: "Honeymoons, snorkelling and seaplane transfers with little disruption." },
    { month: "February", tempC: "Day about 31°C, night about 26°C", weather: "One of the driest months, with calm lagoons.", goodFor: "Couples and first visits. Book early, as this is a busy month." },
    { month: "March", tempC: "Day about 32°C, night about 27°C", weather: "Dry, hot and still.", goodFor: "Clear water for snorkelling and diving." },
    { month: "April", tempC: "Day about 32°C, night about 27°C", weather: "Among the hottest months. Showers begin to return late in the month.", goodFor: "Swimming, and quieter resorts once the Easter holidays end." },
    { month: "May", tempC: "Day about 32°C, night about 27°C", weather: "The south-west monsoon arrives with rain and wind.", goodFor: "Value stays in the Indian school holidays. The manta season begins in Baa Atoll." },
    { month: "June", tempC: "Day about 31°C, night about 26°C", weather: "Showers and breezy days with sunny gaps.", goodFor: "Surfers and budget travellers." },
    { month: "July", tempC: "Day about 31°C, night about 26°C", weather: "Mixed sun and showers.", goodFor: "Manta rays in Baa Atoll, where the larger gatherings start about now." },
    { month: "August", tempC: "Day about 31°C, night about 26°C", weather: "Showers, some of them heavy, between bright spells.", goodFor: "Manta rays, and long weekends around Independence Day." },
    { month: "September", tempC: "Day about 30°C, night about 26°C", weather: "One of the wetter months.", goodFor: "Manta rays and low-season rates." },
    { month: "October", tempC: "Day about 30°C, night about 26°C", weather: "Often wet, with rain that can last a day or more.", goodFor: "Travellers who put price ahead of guaranteed sun." },
    { month: "November", tempC: "Day about 30°C, night about 26°C", weather: "Rain eases as the monsoon changes, though wet days are still common.", goodFor: "A good balance of price and weather late in the month." },
    { month: "December", tempC: "Day about 30°C, night about 26°C", weather: "Turning dry and sunny, with the odd shower early on.", goodFor: "Winter breaks. Christmas and New Year rates are the highest of the year." },
  ],
  howToReach: {
    air: "All international visitors to the Male area land at Velana International Airport (MLE), on its own island beside Male. IndiGo flies non-stop from Mumbai, Bengaluru and Kochi, Air India from Delhi, and Maldivian and IndiGo from Thiruvananthapuram. Hyderabad has had seasonal winter flights. Routes and days change every season, so check the current schedule, and check Chennai in particular, before you fix your dates.",
    local: "Your resort or guesthouse normally arranges the last leg and sends staff to meet you at arrivals. Speedboats serve islands near Male, seaplanes serve resorts further out, and domestic flights serve the far north and south, followed by a short boat ride. Male, the airport and Hulhumale are joined by the Sinamale Bridge, so you can travel between them by taxi or bus.",
  },
  routes: [
    { from: "Kochi", to: "Male", distanceKm: "about 730 km by air", time: "about 1 hour 30 minutes", how: "One of the shortest flights to the Maldives from India, operated by IndiGo and Maldivian. A good choice if you want to combine Kerala with the Maldives." },
    { from: "Thiruvananthapuram", to: "Male", distanceKm: "about 610 km by air", time: "under 2 hours", how: "Served by Maldivian and IndiGo. Travellers from southern Tamil Nadu often use this airport too." },
    { from: "Bengaluru", to: "Male", distanceKm: "about 1,100 km by air", time: "about 2 hours 15 minutes", how: "Non-stop flights by IndiGo. Pick one that lands by early afternoon if your resort uses a seaplane." },
    { from: "Mumbai", to: "Male", distanceKm: "about 1,660 km by air", time: "about 2 hours 35 minutes", how: "Non-stop flights by IndiGo, and the usual starting point for Pune and Gujarat travellers." },
    { from: "Delhi", to: "Male", distanceKm: "about 2,740 km by air", time: "about 4 hours", how: "Non-stop flights by Air India. One-stop routes through Mumbai, Bengaluru or Kochi give more departure times." },
    { from: "Male airport", to: "Maafushi", distanceKm: "about 27 km by sea", time: "30 to 45 minutes by speedboat, about 1 hour 40 minutes by public ferry", how: "Shared speedboats run through the day and guesthouses book the seats. The public ferry leaves from Male, not the airport, and does not run on Friday." },
  ],
  thingsToKnow: [
    "Fill in the Traveller Declaration on the official IMUGA website within 96 hours before you land. There is no charge for it, so avoid lookalike sites that ask for money.",
    "Carry a machine-readable passport, your return ticket and confirmed hotel bookings for the full stay. Six months of passport validity is the safe rule, because airlines often ask for it at check-in.",
    "Do not pack alcohol, including duty-free bottles, pork products, e-cigarettes or vapes. Customs will take them.",
    "Idols for worship are on the prohibited list. If you travel with a small idol or a religious picture, ask the airline or the Maldives mission before you pack it.",
    "Keep medicines in their original packing, with the prescription or a doctor's letter.",
    "Alcohol is served on resort islands and licensed boats. Drinking or carrying it on local islands is an offence.",
    "On local islands, swimwear is for the marked bikini beach. Cover shoulders and thighs in the village. Resort islands have no such rule.",
    "Tobacco is banned for anyone born on or after 1 January 2007, and this applies to tourists as well. Vaping is banned for everyone.",
    "Taxes, a service charge and a nightly green tax may be added to the room rate. Ask for a quote that includes all of them.",
    "Currents in the channels between islands can be strong. Ask staff where it is safe to swim and snorkel, and never go alone.",
    "During Ramadan, avoid eating, drinking or smoking in public on local islands in the daytime. Resorts run as normal.",
  ],
  blocks: [
    {
      heading: "Resort island or local island: which one suits you?",
      items: [
        "Resort island: one hotel on one island, with its own beach, restaurants, spa and water sports. Best for honeymoons, water villas and complete rest.",
        "Local island: guesthouses, small cafes and shops in a Maldivian community. Best for budget trips, solo travellers and anyone who wants to see daily life.",
        "Both: two or three nights on Maafushi or another local island, then two nights at a resort. You save on part of the stay and still get the villa.",
        "Day visit: many resorts sell day passes to guests of nearby local islands. Book ahead, as numbers are limited.",
      ],
    },
    {
      heading: "Speedboat, seaplane or domestic flight",
      items: [
        "Speedboat: for North and South Male Atoll, usually 15 minutes to an hour. Works for late arrivals as well as daytime ones.",
        "Seaplane: for Baa, Ari and other atolls further out. The views are superb, but seaplanes fly only in daylight. Plan to land in Male by about 3 pm, or keep one night near the airport.",
        "Domestic flight and boat: for the far northern and southern atolls. It can run after dark, which helps with evening arrivals.",
        "Baggage: seaplanes have tighter limits than your international flight. Ask for the allowance before you pack.",
      ],
    },
    {
      heading: "Indian and vegetarian food in the Maldives",
      body: "Vegetarians eat well with a little planning. Larger resorts usually have Indian dishes on the buffet or an Indian chef, and guesthouses can cook simple vegetarian meals when told in advance. Maldivian food itself leans on tuna and coconut, so say clearly that you do not eat fish. Jain meals need notice before you arrive. Ask your agent to have the resort confirm it in writing.",
    },
    {
      heading: "How to choose a Maldives resort",
      items: [
        "House reef: if you want to snorkel, ask whether the reef can be reached from the beach or only by boat.",
        "Transfer: ask for the type, the timings and whether it is part of the quoted price.",
        "Meal plan: there is nowhere else to eat on a resort island, so compare half board, full board and all-inclusive for the same villa.",
        "Villa position: sunset or sunrise side, distance from the jetty, and whether the water below is deep enough to swim in.",
        "Children: some resorts are for adults only, and some do not place young children in water villas.",
      ],
    },
  ],
  faqs: [
    { q: "Can Indians get a Maldives visa at the airport?", a: "Yes. Indian passport holders receive a 30-day tourist visa on arrival and pay no visa fee. Carry a valid passport, a return ticket and confirmed accommodation, and complete the online Traveller Declaration within 96 hours before arrival. The immigration officer makes the final decision." },
    { q: "How many days are enough for the Maldives?", a: "Four nights suit most travellers: enough for one resort without rushing. Take five or six nights if you want to pair a local island with a resort, or if your resort needs a seaplane." },
    { q: "Which month should we avoid in the Maldives?", a: "September and October are among the wetter months, so avoid them if sunshine matters most. They are also when resort rates are low and manta rays are in Baa Atoll, so the choice depends on your priorities." },
    { q: "Is the Maldives possible on a budget?", a: "Yes. Stay in a guesthouse on a local island such as Maafushi, use shared speedboats or the public ferry, eat in island cafes and join group snorkelling trips. Travelling between May and October lowers the cost further." },
    { q: "Can we bring alcohol from duty-free to the Maldives?", a: "No. Bringing alcohol into the country is prohibited and customs will take it, including sealed duty-free bottles. Resorts and licensed boats serve drinks to guests." },
    { q: "Do I need to know swimming for a Maldives trip?", a: "No. Many lagoons are shallow, and life jackets are provided on snorkelling trips. Tell the guide you are a non-swimmer, stay inside the lagoon and avoid the channels and the reef edge." },
    { q: "Which currency should Indians carry to the Maldives?", a: "US dollars and an international card cover almost everything. Resorts add your spending to the room bill, usually in dollars. Keep a little local rufiyaa for cafes, shops and ferries on local islands." },
    { q: "Is it safe to travel to the Maldives with family?", a: "The Maldives is a calm destination, and resort islands are easy with children. The main risk is the sea. Watch children near the water and villa decks, use life jackets and follow the advice of resort staff on currents." },
  ],
  guideDescription:
    "Maldives travel guide for Indians: visa on arrival, best months, resort or local island, speedboat or seaplane, and the rules to know before you pack.",
  packagesDescription:
    "Maldives tour packages from India: resort and local island plans, water villas, transfers and meal plans explained. Compare up to 3 free quotes.",
  sections: {
    "places-to-visit": {
      intro:
        "In the Maldives you choose an atoll rather than a list of sights. An atoll is a ring of small islands around a lagoon, and moving between them takes time and money, so most visitors pick one and stay there. These are the areas Indian travellers ask about most, and what each one does best.",
      blocks: [
        { heading: "North Male Atoll", body: "The easiest resort area to reach, by speedboat from the airport. It has a wide spread of water villa resorts, the long-established Banana Reef dive site, and surf breaks on its eastern side in the wet season. Choose it for short stays, late flights and first visits." },
        { heading: "South Male Atoll", body: "Also within speedboat range, and a little quieter. It holds both resort islands and local islands, including Maafushi, Gulhi and Guraidhoo. The channels here, such as Guraidhoo Kandu, are known for drift diving." },
        { heading: "Maafushi", body: "The best-known local island for guesthouse stays. It has a marked bikini beach, dive centres, cafes and daily trips to sandbanks, snorkelling reefs and nearby resorts. No alcohol is sold on the island." },
        { heading: "Ari Atoll", body: "South-west of Male, reached by seaplane, or by speedboat for some islands. The southern end is a marine protected area where whale sharks are seen through the year, with the higher numbers reported from May to November. Sightings are never guaranteed." },
        { heading: "Baa Atoll", body: "A UNESCO Biosphere Reserve north-west of Male. Its Hanifaru Bay draws feeding manta rays from about May to November, most of all from July to October. Only snorkelling is allowed there, in small groups with a guide." },
        { heading: "Male and Hulhumale", body: "Male is a small, dense capital that you can walk across. See the Old Friday Mosque, built of interlocking coral stone in the 17th century, and the fish market when the boats come in during the afternoon. Hulhumale, across the bridge, has a public beach and hotels that suit a night before or after a flight." },
      ],
      faqs: [
        { q: "Which atoll is best for a first trip to the Maldives?", a: "North or South Male Atoll. Speedboats run at most hours, transfers cost less than seaplanes, and there are resorts at many price levels." },
        { q: "Is Male city worth visiting?", a: "Half a day is enough for the Old Friday Mosque, the fish market and the waterfront. It fits well before an evening flight. Dress modestly, as this is a working city." },
        { q: "Where can we see manta rays and whale sharks in the Maldives?", a: "Manta rays gather at Hanifaru Bay in Baa Atoll from about May to November. Whale sharks are seen around South Ari Atoll all year. Both are wild animals, so no operator can promise a sighting." },
      ],
    },
    "things-to-do": {
      intro:
        "Almost everything to do in the Maldives happens in, on or beside the water. Resorts run their own activity desks, and guesthouses on local islands sell the same kinds of trips in shared groups. Book boat trips early in your stay, so that a windy day can be moved to another one.",
      blocks: [
        { heading: "Snorkelling on the reef", body: "The simplest pleasure here, and often possible from the beach. Go in the morning when the light is good, wear a rash vest against the sun, and do not stand on or touch the coral." },
        { heading: "Scuba diving", body: "Dive centres run trial dives for beginners and drift dives for certified divers. Leave at least 18 to 24 hours between your last dive and your flight home, and follow the dive centre's advice on this. A seaplane counts as a flight." },
        { heading: "Swimming with whale sharks and mantas", body: "National rules ask swimmers to keep at least three metres from a whale shark's body and four metres from its tail, and touching is not allowed. Choose operators who limit their groups and brief you before you enter the water." },
        { heading: "Dolphin cruise at sunset", body: "Spinner dolphins often follow the boats in the late afternoon. It is a gentle trip for all ages, and a good choice for non-swimmers." },
        { heading: "Sandbank picnic", body: "A boat leaves you on a strip of white sand in open water for a few hours. There is no shade, so carry water, a hat and strong sunscreen." },
        { heading: "Island hopping", body: "Day trips from Maafushi or your resort visit fishing villages and quiet beaches. Cover up before you walk into a village, and ask before taking photos of people." },
      ],
      faqs: [
        { q: "What can non-swimmers do in the Maldives?", a: "Dolphin cruises, sandbank picnics, glass-bottom boat rides, island visits, spa time and wading in shallow lagoons. Several resorts also teach beginners to snorkel in a life jacket." },
        { q: "Are water sports included in Maldives packages?", a: "Non-motorised ones such as kayaks and snorkelling gear are often included at resorts. Jet skis, parasailing, diving and boat trips are normally extra. Ask for the list in writing." },
      ],
    },
    "best-time-to-visit": {
      intro:
        "The Maldives has two seasons and one temperature. December to April is drier and calmer. May to November is wetter, breezier and cheaper. The best month for you depends on whether you care most about sunshine, price or marine life.",
      faqs: [
        { q: "Is the Maldives good in June and July?", a: "It can be. Expect showers and wind along with sunny hours, and lower rates than in winter. It suits travellers who want value, surf or manta rays more than unbroken sun." },
        { q: "Is December a good time for the Maldives?", a: "Yes, the weather turns dry during the month. Early December often gives the best balance. From about 20 December to the first week of January rates are at their highest, and some resorts ask for a minimum stay." },
        { q: "Do seaplanes get cancelled in the rainy season?", a: "Delays happen in poor visibility or rough water, and seaplanes never fly after dark. In the wet months, keep a gap between your seaplane and your flight to India, or pick a speedboat resort." },
      ],
    },
    "how-to-reach": {
      intro:
        "You reach the Maldives by air, and then your island by speedboat, seaplane or domestic flight. Plan both legs together: a cheaper flight that lands in the evening can cost you an extra hotel night if your resort depends on a seaplane.",
      faqs: [
        { q: "Is there a direct flight from India to the Maldives?", a: "Yes, from Delhi, Mumbai, Bengaluru, Kochi and Thiruvananthapuram, with seasonal flights from some other cities. Check the schedule for your dates, because airlines change these routes often." },
        { q: "Can we go to the Maldives by ship from Kochi?", a: "Plan to fly. We do not know of a regular passenger ship that tourists can book for this route today." },
        { q: "What if our flight lands in Male at night?", a: "Choose a resort that uses speedboats, or sleep one night in Hulhumale or Male and take the first seaplane in the morning." },
        { q: "Are the airport taxes included in our ticket?", a: "The Maldives charges a departure tax and an airport development fee, which depend on your travel class. Airlines on scheduled flights are responsible for collecting them, so look for them in the fare breakdown." },
      ],
    },
    "travel-guide-tips": {
      intro:
        "The Maldives is an easy trip once the papers and the packing are right. It is also a Muslim country with clear rules outside the resorts, and knowing them saves trouble at customs and embarrassment on local islands.",
      blocks: [
        {
          heading: "Maldives packing list",
          items: [
            "Passport, return ticket, hotel confirmations and the IMUGA declaration on your phone and on paper.",
            "Reef-safe sunscreen, a rash vest, a hat and polarised sunglasses.",
            "Light cotton clothes, and one outfit that covers shoulders and knees for Male and local islands.",
            "Your own mask and snorkel if you have them, and shoes that can get wet.",
            "A universal travel adapter, a dry bag and any medicines with their prescription.",
            "A soft bag instead of a hard suitcase if you are taking a seaplane.",
          ],
        },
        {
          heading: "Costs to ask about before you book",
          items: [
            "Return transfer for each person, including children.",
            "Service charge, tourism tax and the nightly green tax.",
            "Meal plan, and whether drinks and speciality restaurants are covered.",
            "Compulsory gala dinners on Christmas Eve and New Year's Eve.",
            "Charges for an early check-in or a late check-out, as many flights do not match hotel timings.",
          ],
        },
      ],
      faqs: [
        { q: "What should Indians not carry to the Maldives?", a: "Alcohol, pork products, e-cigarettes and vapes, narcotics, pornographic material and idols for worship are all prohibited. Medicines should travel with a prescription." },
        { q: "What should women wear in the Maldives?", a: "Anything you like on a resort island, including swimwear. On local islands and in Male, wear clothes that cover shoulders and thighs, and keep bikinis for the marked beach." },
      ],
    },
    "local-food": {
      intro:
        "Maldivian cooking is built on tuna, coconut and flatbread, with curry leaves, chilli and lime that feel familiar to anyone from Kerala or Sri Lanka. Try it on a local island or in a Male tea shop, where short eats and black tea are served through the day.",
      blocks: [
        {
          heading: "Maldivian dishes to try",
          items: [
            "Mas huni: shredded tuna with coconut, onion, chilli and lime, eaten with roshi flatbread at breakfast.",
            "Garudhiya: a clear tuna broth served with rice, lime and chilli.",
            "Hedhikaa: tea-time snacks such as bajiya and gulha, usually filled with fish and coconut.",
            "Fihunu mas: fish rubbed with chilli paste and grilled.",
            "Rihaakuru: a thick, salty tuna paste eaten with rice or roshi.",
          ],
        },
      ],
      faqs: [
        { q: "Is vegetarian food available in the Maldives?", a: "Yes. Resorts and tourist cafes offer vegetarian meals, and many resorts have Indian dishes. On local islands, say that you eat no fish, since tuna is used in many snacks and curries." },
      ],
    },
    "culture-and-heritage": {
      intro:
        "The Maldives has been a Muslim country since the 12th century, and its culture carries traces of India, Sri Lanka, Arabia and East Africa. The language, Dhivehi, is related to Sinhala and is written from right to left in the Thaana script.",
      blocks: [
        { heading: "Coral stone mosques", body: "Before cement, builders cut living coral into blocks, dried them and joined them without mortar. Male's Old Friday Mosque is the finest example, with carved coral walls and lacquered wood inside. The country's coral stone mosques are on UNESCO's tentative list. Visitors should ask permission before going in." },
        { heading: "Boduberu and island crafts", body: "Boduberu is a performance of large drums and singing that starts slowly and ends at a fast pace. Many resorts hold a weekly show. Look too for lacquered wooden boxes, a craft linked with Baa Atoll, and fine reed mats from the south." },
        { heading: "Respecting local customs", body: "Friday is the day of prayer, and shops close around midday. Dress modestly in villages, avoid public displays of affection outside resorts and keep religious practice private, as public worship of other faiths is not permitted." },
      ],
    },
  },
  packages: {
    intro:
      "Maldives tour packages from India usually cover 3 to 5 nights on one island, with breakfast and dinner or all meals, and return transfers from Male airport. Flights may be included or quoted separately. The same number of nights can differ widely in price, because the resort, the villa type, the transfer and the meal plan each change the total.\n\nTell us your dates, your departure city and whether you prefer a resort, a guesthouse or a mix. Up to 3 verified agents send quotes, and you compare them line by line before deciding.",
    itineraries: [
      {
        title: "Resort stay: 4 nights and 5 days",
        days: [
          "Fly to Male, meet the resort team and transfer by speedboat. Evening on the beach.",
          "Snorkel on the house reef in the morning. Free afternoon by the lagoon.",
          "Sandbank picnic or a trial dive, then a sunset dolphin cruise.",
          "Move to a water villa for the last night if you are splitting the stay. Spa or kayaking.",
          "Breakfast, transfer to the airport and flight home.",
        ],
      },
      {
        title: "Local island and resort: 5 nights and 6 days",
        days: [
          "Fly to Male and take a shared speedboat to Maafushi.",
          "Group trip with snorkelling stops, a sandbank and dolphins.",
          "Day pass to a nearby resort, or a dive with a Maafushi dive centre.",
          "Transfer to a resort in South or North Male Atoll. Rest of the day at leisure.",
          "Full resort day: reef, pool and dinner by the sea.",
          "Return to the airport. Stop in Male for the mosque and fish market if time allows.",
        ],
      },
      {
        title: "Baa Atoll in manta season: 6 nights and 7 days",
        days: [
          "Land in Male by early afternoon and take the seaplane to Baa Atoll.",
          "Check your snorkelling skills on the house reef with a guide.",
          "First guided visit to Hanifaru Bay, if conditions suit.",
          "Free day, kept open in case the bay visit has to move.",
          "Second marine trip or a visit to a local island known for lacquer work.",
          "Beach, spa and a farewell dinner.",
          "Seaplane back to Male with several hours before your flight.",
        ],
      },
    ],
    blocks: [
      {
        heading: "What a Maldives package should include",
        items: [
          "The exact resort and villa category by name, not only a star rating.",
          "The meal plan for every day, with drinks explained.",
          "Return transfers, with the type of boat or plane and its timings.",
          "All taxes, the service charge and the green tax.",
          "Any honeymoon or family extras in writing.",
          "The cancellation and date-change terms of the resort.",
        ],
      },
      {
        heading: "How to bring the cost down",
        items: [
          "Travel from May to October, or in the first half of December.",
          "Choose a speedboat resort over a seaplane resort.",
          "Take a beach villa for most nights and a water villa for the last one.",
          "Spend part of the trip in a guesthouse on a local island.",
          "Compare all-inclusive with full board for the same villa. Non-drinkers often do better on full board.",
          "Fly from Kochi, Bengaluru or Mumbai if your own city has no direct flight.",
        ],
      },
    ],
    faqs: [
      { q: "What is the cost of a Maldives package from India?", a: "It depends mainly on four things: the resort, the villa type, the transfer and the meal plan. Guesthouse trips cost the least and seaplane resorts with water villas the most. Share your dates and budget to get up to 3 quotes that you can compare for the same dates." },
      { q: "Are flights included in Maldives tour packages?", a: "Some agents include them and others quote the land part alone. Ask for both figures, so that you can compare them with fares you find yourself." },
      { q: "How early should we book a Maldives package?", a: "Two to three months ahead for most dates, and four to six months for Christmas, New Year and February. Seats on direct flights from India tend to fill first." },
      { q: "Can a Maldives package be combined with Sri Lanka or Kerala?", a: "Yes. Male has short flights to Colombo and Kochi, so three or four nights in either place pair well with a Maldives stay. Check the entry rules of each country separately." },
    ],
    themes: {
      "honeymoon-packages": {
        intro:
          "Maldives honeymoon packages are built around one island and very little travel. Most couples stay four nights: two in a beach villa and two in a water villa, or all four in the villa they like best. Resorts often add a decorated bed, a cake or a private dinner for newly married couples, usually on showing a wedding invitation or certificate.\n\nDecide three things before you ask for quotes: how private you want the resort to be, whether a seaplane is part of the dream or an added cost, and which meals you want paid for in advance.",
        blocks: [
          {
            heading: "Choosing a honeymoon resort in the Maldives",
            items: [
              "Adults-only resorts are quieter. Family resorts have more activities and often better rates.",
              "Ask whether the water villa has a private pool, and whether its deck is overlooked by the next villa.",
              "Sunset-side villas cost more. Sunrise-side villas get the softer morning light.",
              "Small islands feel private but have fewer restaurants. For stays beyond four nights, look for at least two or three places to eat.",
            ],
          },
          {
            heading: "Romantic things to ask your agent for",
            items: [
              "A private dinner on the beach or on a sandbank.",
              "A sunset cruise for two on a traditional dhoni.",
              "A couple's spa session on the first afternoon, after the journey.",
              "A floating breakfast, if your villa has a pool.",
              "A photographer for one hour. Drones need permission, so ask first.",
            ],
          },
          {
            heading: "Best months for a Maldives honeymoon",
            body: "January to March gives the driest weather and calm lagoons, and suits couples from the November to February wedding season. April is hot and a little quieter. Couples marrying in the May and June season will find lower rates, with some rain to plan around. Keep one free day in the plan so that a boat trip can move.",
          },
        ],
        faqs: [
          { q: "Is 3 nights enough for a Maldives honeymoon?", a: "It works for a speedboat resort with good flight timings. With a seaplane, or flights that land late, four nights are better because you lose part of the first and last days." },
          { q: "Do honeymoon couples need a marriage certificate in the Maldives?", a: "Not for entry. Resorts may ask for a wedding invitation or certificate before giving honeymoon extras, so carry a copy on your phone." },
          { q: "Should we take a water villa for the whole honeymoon?", a: "Only if the budget allows it comfortably. Splitting the stay gives you the sand at your door for part of the trip and the lagoon for the rest. Ask whether the villa change is free and who moves the bags." },
        ],
      },
      "family-packages": {
        intro:
          "Maldives family packages work best on a resort with a shallow lagoon, a children's club and a short speedboat transfer. Children can swim, build sandcastles and see reef fish in knee-deep water, and parents do not have to plan a new outing each day.\n\nTwo details matter more here than on other beach holidays: the resort's age rules for water villas, and the way child meals and transfers are charged. Ask for both in writing.",
        blocks: [
          {
            heading: "What families should check before booking",
            items: [
              "Minimum age for water villas. With toddlers, a beach villa is the safer choice in any case.",
              "Whether two rooms connect, or a family villa costs less than two separate ones.",
              "Child policy for meals, transfers and extra beds, by exact age.",
              "Children's club hours, and the ages it accepts.",
              "Availability of milk, simple Indian food and a kettle or fridge in the room.",
              "Distance to a doctor or clinic, and life jackets in small sizes.",
            ],
          },
          {
            heading: "Easy activities with children",
            items: [
              "Snorkelling lessons in the lagoon with a guide.",
              "Late afternoon dolphin cruise, which is short and needs no swimming.",
              "Glass-bottom boat ride over the reef.",
              "Watching baby reef sharks and rays from the jetty. Do not feed or chase them.",
              "Cooking or craft sessions at the children's club on a rainy afternoon.",
            ],
          },
          {
            heading: "Travelling with grandparents",
            body: "Pick a resort close to Male with a smooth transfer, and ask for help on the jetty, since stepping between a boat and a pier can be hard in a swell. Many resorts have buggies for the paths. A ground-level beach villa near the restaurant saves a great deal of walking.",
          },
        ],
        faqs: [
          { q: "Is the Maldives good for kids?", a: "Yes, if you choose a resort that welcomes them. Look for a shallow lagoon, a children's club, a beach villa and a speedboat transfer. Avoid adults-only resorts and villas with open decks for toddlers." },
          { q: "How many nights should a family spend in the Maldives?", a: "Four or five nights. That leaves two or three full days for the water without the children getting restless." },
          { q: "Do children pay for Maldives transfers and meals?", a: "Usually yes, at a reduced rate that depends on age. Each resort sets its own age bands, so give the children's exact ages when you ask for quotes." },
        ],
      },
    },
  },
};
