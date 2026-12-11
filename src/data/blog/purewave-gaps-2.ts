import type { BlogPost } from "./types";

// Pure Wave gap guides, batch 1 part 2 (2026-12-11): the five origin markets
// purewavetravelskashmir.com has a page for and we did not (Aurangabad,
// Moradabad, Ajmer, Rishikesh, Mauritius). Flight routes, train names and visa
// rules change, so each is stated with a pointer to the official source; no
// fares or timetables.

const DATE = "2026-12-11";

const KASHMIR_PLAN_6N = [
  "Arrive in Srinagar. Shikara at sunset and a night on a houseboat.",
  "Srinagar: Nishat, Shalimar and Chashme Shahi gardens, Hazratbal.",
  "Gulmarg: Gondola Phase 1, and Phase 2 if the weather allows. Night in Gulmarg or back in Srinagar.",
  "Sonamarg day trip: the Sindh river and Thajiwas glacier.",
  "Drive to Pahalgam via the Pampore saffron fields and Awantipora ruins.",
  "Pahalgam: Aru and Betaab valleys and Chandanwari by union taxi.",
  "Back to Srinagar and depart.",
];

export const PUREWAVE_GAPS_2: BlogPost[] = [
  {
    slug: "kashmir-tour-packages-from-aurangabad",
    title: "Kashmir Tour Packages from Aurangabad (Chhatrapati Sambhajinagar): Flights, Trains and Best Time",
    description: "Kashmir from Aurangabad: fly from Chhatrapati Sambhajinagar via Delhi or Mumbai, trains towards Jammu and Katra, nights to plan, Diwali timing and food tips.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "From Aurangabad, now officially Chhatrapati Sambhajinagar, the fastest way to Kashmir is to fly from Chikalthana airport (IXU) to Delhi or Mumbai and connect to Srinagar the same day. There is no nonstop flight to Srinagar. By rail, you take a train towards New Delhi, or from Manmad or Jalna towards Jammu Tawi, then continue from Katra to Srinagar on the Vande Bharat, which takes two days or more. Most travellers from Aurangabad and Marathwada plan five to seven nights in Kashmir, often in the May holidays or the Diwali break, and ask for vegetarian-friendly hotels. This guide covers the routes, timing, length of stay, and what a package should include.",
    sections: [
      {
        h: "Flying from Aurangabad to Srinagar",
        p: [
          "Chhatrapati Sambhajinagar airport (IXU) has flights to Delhi, Mumbai and Hyderabad; the exact routes and frequencies change by season, so check the airline sites. For Srinagar, Delhi is the best connection: it has the most Srinagar flights through the day, and the second leg is about one and a half hours. Mumbai also has nonstop Srinagar flights on most days.",
          "Plan a morning departure from Aurangabad so you reach Srinagar by afternoon. Keep two to three hours between flights if they are on separate tickets. Some travellers drive to Pune or Mumbai for more flight options, but that adds a day.",
        ],
      },
      {
        h: "Trains towards Kashmir from Aurangabad",
        p: [
          "There is no direct train from Aurangabad to Srinagar. Travellers usually take a train from Aurangabad or nearby Manmad towards New Delhi, and then a train to Jammu Tawi or Katra, or a flight. Long-distance trains from Maharashtra to Jammu Tawi also run via Manmad on some days. From Katra, the Vande Bharat runs through the Chenab and Anji bridges to Srinagar in about three hours. Train names, routes and days change, so check IRCTC when you plan, and book early for the May and Diwali holidays.",
        ],
      },
      {
        h: "Flight, train or both",
        list: [
          "Fly both ways: about one travel day each way. Best for five to six nights in Kashmir.",
          "Train one way, fly the other: cheaper, adds about two days. Good with Vaishno Devi at Katra.",
          "Train both ways: cheapest, adds four days or more. Suits retired travellers and long holidays.",
        ],
      },
      {
        h: "Best time for travellers from Aurangabad",
        list: [
          "May and June: Marathwada's hottest months, when Kashmir is in the low to mid 20s°C. Busy and pricier; book early.",
          "Diwali break (October or November): clear autumn skies and chinar colours from late October.",
          "Christmas to January: snow in Gulmarg; the Christmas to New Year week is the most expensive.",
          "Late March to April: tulips and blossom; good for couples.",
        ],
      },
      {
        h: "How many nights to plan",
        p: [
          "With flights, five to six nights in Kashmir is the usual length: two in Srinagar including a houseboat night, one in Gulmarg or a day trip, two in Pahalgam, and Sonamarg as a day trip. If you travel by train and add Vaishno Devi, plan eight to nine nights in all. In winter, keep one extra night for weather.",
        ],
      },
      {
        h: "Food and comfort tips",
        list: [
          "Vegetarian food is easy to find in Srinagar, Gulmarg and Pahalgam; ask your agent for hotels with pure vegetarian kitchens if needed.",
          "Maharashtrian dishes are rare; carry a few snacks you like for long drive days.",
          "Aurangabad's climate is warm and dry; Kashmir evenings are cold even in summer, so pack a jacket.",
          "Prepaid SIMs from outside J&K do not work there; a postpaid connection does.",
        ],
      },
      {
        h: "What the package should include",
        list: [
          "Named hotels and houseboat with breakfast and dinner.",
          "A private car from Srinagar airport or station for the whole trip.",
          "One shikara ride on Dal Lake.",
          "Clear exclusions: flights or trains, Gondola tickets, union taxis in Pahalgam and Sonamarg, ponies, lunches.",
          "A local contact in Kashmir and a written cancellation policy.",
        ],
      },
      { h: "A 6-night Kashmir plan from Aurangabad", days: KASHMIR_PLAN_6N },
    ],
    faqs: [
      { q: "Is there a direct flight from Aurangabad to Srinagar?", a: "No. Fly from Chhatrapati Sambhajinagar airport (IXU) to Delhi or Mumbai and connect to Srinagar the same day." },
      { q: "How do I go from Aurangabad to Kashmir by train?", a: "Take a train towards New Delhi or from Manmad towards Jammu Tawi, then to Katra and the Vande Bharat to Srinagar. Check current trains on IRCTC." },
      { q: "How many days are enough for Kashmir from Aurangabad?", a: "Five to six nights in Kashmir with flights; eight to nine in all by train with Vaishno Devi." },
      { q: "What is the best time to visit Kashmir from Aurangabad?", a: "May and June to escape the heat, the Diwali break for autumn, winter for snow, and April for tulips." },
      { q: "Is vegetarian food available in Kashmir?", a: "Yes, in Srinagar, Gulmarg and Pahalgam. Ask for hotels with pure vegetarian kitchens if you need them." },
      { q: "Is Aurangabad the same as Chhatrapati Sambhajinagar?", a: "Yes. The city was officially renamed Chhatrapati Sambhajinagar; the airport code is still IXU." },
      { q: "Can I add Vaishno Devi to a Kashmir trip from Aurangabad?", a: "Yes. Reach Katra by train, do the yatra, then take the Vande Bharat from Katra to Srinagar." },
    ],
  },
  {
    slug: "kashmir-tour-packages-from-moradabad",
    title: "Kashmir Tour Packages from Moradabad: Trains to Jammu and Katra, Delhi Flights and Road Trips",
    description: "Kashmir from Moradabad: trains towards Jammu Tawi and Katra, flying via Delhi, the long drive option, best months and how many nights to plan.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "From Moradabad, the usual way to Kashmir is by train to Jammu Tawi or Shri Mata Vaishno Devi Katra, because several long-distance trains from eastern Uttar Pradesh and beyond pass through Moradabad on their way north, and then the Vande Bharat from Katra to Srinagar. The faster option is to go to Delhi airport, about 170 km away, and fly to Srinagar in about one and a half hours. Families from Moradabad, Rampur and Sambhal often combine Kashmir with Vaishno Devi, and plan six to eight nights. This guide covers the routes, timing and what to book.",
    sections: [
      {
        h: "Trains from Moradabad towards Kashmir",
        p: [
          "Moradabad Junction is on the main line between Lucknow and Saharanpur, and some trains to Jammu Tawi and Katra pass through it, especially those from eastern Uttar Pradesh, Bihar and Bengal. The journey to Jammu or Katra is usually overnight. From Katra, the Vande Bharat runs to Srinagar in about three hours through the Chenab and Anji bridges.",
          "Train names, days and timings change, so check IRCTC when you plan, and book early for the summer holidays and Navratri, when trains to Katra fill up fast.",
        ],
      },
      {
        h: "Flying via Delhi",
        p: [
          "Delhi airport is the nearest airport with regular Srinagar flights. The drive or train from Moradabad to Delhi takes about three to four hours. Delhi has many Srinagar flights a day, so a mid-morning flight gets you to Srinagar by lunchtime. Leave plenty of buffer for traffic on the drive to the airport.",
        ],
      },
      {
        h: "By road from Moradabad",
        p: [
          "Driving to Srinagar is possible but long, roughly 850 to 900 km via Delhi or Saharanpur, Ambala, Jalandhar, Pathankot and Jammu. Most people split it with a night in Jammu or Katra. The Jammu to Srinagar highway can close for weather or traffic control, so keep a buffer day. In Kashmir, outside vehicles can drive, but union taxis are required for some sightseeing in Pahalgam and Sonamarg.",
        ],
      },
      {
        h: "Best time for travellers from Moradabad",
        list: [
          "May and June: escape the plains' heat; Kashmir is in the low to mid 20s°C.",
          "Navratri and Dussehra (September or October): combine Vaishno Devi with autumn in Kashmir.",
          "Winter holidays: snow in Gulmarg from about December to March.",
          "April: tulips and blossom in Srinagar.",
        ],
      },
      {
        h: "Vaishno Devi and Kashmir together",
        p: [
          "Most travellers from Moradabad by train add Vaishno Devi. Reach Katra in the morning, do the yatra to the Bhawan on foot, by pony, palki or the helicopter to Sanjichhat, rest a night, and take the Vande Bharat to Srinagar the next day. Register for the yatra on the shrine board's official site, and book helicopter tickets only through the official portal.",
        ],
      },
      {
        h: "How many nights to plan",
        p: [
          "Plan five to six nights in Kashmir, plus two in Katra if you add Vaishno Devi, for seven to eight nights in all. If you fly via Delhi, five nights in Kashmir is enough for Srinagar, Gulmarg, Sonamarg and Pahalgam.",
        ],
      },
      {
        h: "What the package should include",
        list: [
          "Named hotels and a houseboat night with breakfast and dinner.",
          "A private car from Katra, Jammu or Srinagar for the whole trip.",
          "One shikara ride.",
          "Exclusions in writing: trains or flights, Gondola, union taxis, ponies and lunches.",
          "A local contact and a written cancellation policy.",
        ],
      },
      { h: "A 6-night Kashmir plan from Moradabad", days: KASHMIR_PLAN_6N },
    ],
    faqs: [
      { q: "How do I reach Kashmir from Moradabad?", a: "By train to Jammu Tawi or Katra and then the Vande Bharat to Srinagar, or by flying from Delhi to Srinagar." },
      { q: "Which is the nearest airport to Moradabad for Kashmir?", a: "Delhi, about 170 km away, which has many daily flights to Srinagar." },
      { q: "Is there a train from Moradabad to Katra?", a: "Some long-distance trains to Jammu Tawi and Katra pass through Moradabad. Check current trains and days on IRCTC." },
      { q: "How far is Srinagar from Moradabad by road?", a: "Roughly 850 to 900 km, usually split with a night in Jammu or Katra." },
      { q: "How many days are needed for Kashmir from Moradabad?", a: "Five to six nights in Kashmir, or seven to eight in all with Vaishno Devi." },
      { q: "Can I combine Vaishno Devi with Kashmir from Moradabad?", a: "Yes. Most train travellers do the yatra at Katra and then take the Vande Bharat to Srinagar." },
      { q: "When should I visit Kashmir from Moradabad?", a: "May and June for the cool weather, autumn with Navratri, winter for snow, and April for tulips." },
    ],
  },
  {
    slug: "kashmir-tour-packages-from-ajmer",
    title: "Ajmer to Kashmir Tour Packages: Trains, Jaipur Flights, Road Route and Trip Plan",
    description: "Ajmer to Kashmir: trains towards Jammu Tawi, flying from Jaipur or Kishangarh via Delhi, the road route, best months and a 6-night Kashmir plan.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "From Ajmer, the easiest ways to Kashmir are a train towards Jammu Tawi or Katra followed by the Vande Bharat to Srinagar, or a flight from Jaipur (about 135 km away) to Srinagar, usually with a change in Delhi. Kishangarh airport near Ajmer has a few domestic flights but none to Srinagar. Many travellers from Ajmer and Pushkar go in May and June to escape the Rajasthan heat, and plan five to seven nights in Kashmir. This guide compares the routes and gives a plan.",
    sections: [
      {
        h: "Trains from Ajmer towards Jammu and Katra",
        p: [
          "Ajmer Junction has trains towards Delhi and Punjab, and an express to Jammu Tawi has run from Ajmer via Jaipur and Delhi on some days. From Jammu or Katra, continue to Srinagar: the Vande Bharat from Katra takes about three hours. Check IRCTC for the current trains and days, because routes and timings change.",
        ],
      },
      {
        h: "Flying from Jaipur or Kishangarh",
        p: [
          "Jaipur airport (JAI) has the most flights near Ajmer, including to Delhi, which connects to many Srinagar flights a day; some days have a one-stop flight to Srinagar. Kishangarh airport (KQH), about 30 km from Ajmer, has a few domestic routes; check whether any connect well to Srinagar. For most travellers, Jaipur via Delhi is the most reliable option.",
        ],
      },
      {
        h: "Ajmer to Kashmir by road",
        p: [
          "The drive is roughly 1,000 km via Jaipur, Delhi or the Haryana expressways, Ambala, Jalandhar, Pathankot and Jammu. Split it into two days with a night in Delhi, Amritsar or Jammu. The Jammu to Srinagar highway can close for weather; keep a spare day.",
        ],
      },
      {
        h: "Best time for travellers from Ajmer",
        list: [
          "May and June: Ajmer crosses 40°C, while Srinagar is around 25°C; the most popular time.",
          "September to October: clear autumn days and fewer crowds.",
          "December to February: snow in Gulmarg; pack properly warm clothes.",
          "April: tulips in Srinagar.",
        ],
      },
      {
        h: "Food, faith and comfort",
        list: [
          "Pure vegetarian meals are easy to find in Srinagar, Gulmarg and Pahalgam.",
          "Halal food is standard in Kashmir, and the Hazratbal shrine is a peaceful visit for pilgrims from Ajmer Sharif.",
          "Rajasthan's dry heat is very different from Kashmir's cool, damp evenings; pack layers.",
        ],
      },
      {
        h: "How many nights to plan",
        p: [
          "Five to six nights in Kashmir is ideal with flights. If you take the train and add Vaishno Devi, plan eight nights in all. In winter, add a buffer night.",
        ],
      },
      { h: "A 6-night Kashmir plan from Ajmer", days: KASHMIR_PLAN_6N },
    ],
    faqs: [
      { q: "How do I go from Ajmer to Kashmir?", a: "By train towards Jammu Tawi or Katra and the Vande Bharat to Srinagar, or by flying from Jaipur via Delhi." },
      { q: "Is there a direct flight from Ajmer to Srinagar?", a: "No. Kishangarh has a few domestic flights; most travellers fly from Jaipur via Delhi." },
      { q: "Is there a direct train from Ajmer to Jammu?", a: "An express from Ajmer to Jammu Tawi has run on some days. Check IRCTC for current trains." },
      { q: "How far is Kashmir from Ajmer by road?", a: "About 1,000 km, best split over two days with a night in Delhi, Amritsar or Jammu." },
      { q: "When is the best time to visit Kashmir from Ajmer?", a: "May and June to escape the heat, autumn for clear skies, winter for snow and April for tulips." },
      { q: "How many days are enough for Kashmir from Ajmer?", a: "Five to six nights in Kashmir with flights; about eight in all by train with Vaishno Devi." },
      { q: "Is vegetarian food available in Kashmir?", a: "Yes, in all the main towns; ask for pure vegetarian hotels if needed." },
    ],
  },
  {
    slug: "kashmir-tour-packages-from-rishikesh",
    title: "Kashmir Tour Packages from Rishikesh: Trains to Katra, Dehradun Flights and Road Route",
    description: "Rishikesh to Kashmir: trains from Rishikesh or Haridwar towards Katra and Jammu, flights via Dehradun and Delhi, the road route and a combined itinerary.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "From Rishikesh, the most direct way to Kashmir is by train: an express has connected Rishikesh and Haridwar to Shri Mata Vaishno Devi Katra, from where the Vande Bharat goes on to Srinagar in about three hours. By air, fly from Dehradun's Jolly Grant airport, about 20 km from Rishikesh, to Delhi and connect to Srinagar. Many travellers combine Rishikesh or Haridwar with Vaishno Devi and Kashmir in one trip of eight to ten days. This guide covers each route, the best season, and a combined plan.",
    sections: [
      {
        h: "Trains from Rishikesh and Haridwar",
        p: [
          "Yog Nagari Rishikesh and Haridwar have trains towards Jammu Tawi and Katra, including an express that has run between Rishikesh and Katra. Haridwar has more trains overall. The journey to Katra is overnight. Then take the Vande Bharat from Katra to Srinagar. Check IRCTC for current trains, days and timings.",
        ],
      },
      {
        h: "Flying via Dehradun",
        p: [
          "Jolly Grant airport (DED) near Dehradun is the closest airport to Rishikesh, about 20 km away. It has flights to Delhi and several other cities; there is usually no regular nonstop to Srinagar. Fly to Delhi and connect to one of the many Srinagar flights. Alternatively, drive or take a train to Delhi and fly from there.",
        ],
      },
      {
        h: "By road from Rishikesh",
        p: [
          "The drive is roughly 750 to 800 km via Dehradun, Paonta Sahib or Saharanpur, Ambala, Jalandhar, Pathankot and Jammu. Split it with a night in Jammu or Katra. Keep a buffer day for the Jammu to Srinagar highway.",
        ],
      },
      {
        h: "Best time for travellers from Rishikesh",
        list: [
          "May and June: Rishikesh is hot and busy; Kashmir is cool and green.",
          "September and October: after the monsoon, clear skies in Kashmir and pleasant days in Rishikesh too.",
          "December to February: snow in Gulmarg; Rishikesh is mild.",
          "Avoid travelling by road in the Uttarakhand monsoon (July to August) when landslides are common on hill roads.",
        ],
      },
      {
        h: "Rishikesh, Vaishno Devi and Kashmir in one trip",
        days: [
          "Rishikesh: Ganga aarti at Triveni Ghat or Parmarth Niketan.",
          "Overnight train to Katra.",
          "Vaishno Devi yatra; night in Katra.",
          "Vande Bharat to Srinagar; shikara and houseboat night.",
          "Srinagar gardens and Hazratbal.",
          "Gulmarg and the Gondola.",
          "Sonamarg day trip.",
          "Pahalgam: Aru and Betaab valleys.",
          "Back to Srinagar and fly home.",
        ],
      },
      {
        h: "Tips for travellers from Rishikesh",
        list: [
          "Vegetarian and sattvic food is available in Srinagar and Katra; ask your hotel in advance.",
          "Foreign travellers in Rishikesh should check visa and registration rules for J&K; hotels fill in Form C as usual.",
          "Prepaid SIMs from outside J&K do not work there; postpaid connections do.",
        ],
      },
      {
        h: "How many nights to plan",
        p: [
          "Five to six nights in Kashmir, plus one or two in Katra if you add Vaishno Devi. Eight to ten days in total is comfortable for a combined trip.",
        ],
      },
    ],
    faqs: [
      { q: "How do I reach Kashmir from Rishikesh?", a: "By train from Rishikesh or Haridwar to Katra and the Vande Bharat to Srinagar, or by flying from Dehradun via Delhi." },
      { q: "Is there a train from Rishikesh to Katra?", a: "An express has run between Rishikesh and Katra, and Haridwar has more trains. Check IRCTC for current services." },
      { q: "Which airport is nearest to Rishikesh?", a: "Jolly Grant airport (DED) near Dehradun, about 20 km away. Fly to Delhi and connect to Srinagar." },
      { q: "How far is Srinagar from Rishikesh by road?", a: "Roughly 750 to 800 km, usually split with a night in Jammu or Katra." },
      { q: "Can I combine Rishikesh, Vaishno Devi and Kashmir?", a: "Yes, in eight to ten days: Rishikesh, overnight train to Katra, the yatra, then Vande Bharat to Srinagar and the Kashmir circuit." },
      { q: "When is the best time to go from Rishikesh to Kashmir?", a: "May and June, September and October, or winter for snow. Avoid road travel in the Uttarakhand monsoon." },
      { q: "How many days are needed?", a: "Five to six nights in Kashmir; eight to ten days in all with Vaishno Devi." },
    ],
  },
  {
    slug: "kashmir-tour-packages-from-mauritius",
    title: "Kashmir Tour Packages from Mauritius: Flights, India e-Visa, Best Season and Itinerary",
    description: "Kashmir from Mauritius: flights to Delhi or Mumbai and on to Srinagar, India e-Visa and OCI rules, best months for snow or tulips, and a 7-night plan.",
    category: "International",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "From Mauritius, you reach Kashmir by flying to India, usually to Mumbai or Delhi, and connecting to Srinagar, a total journey of about a day. Mauritian citizens need an Indian visa, which most visitors get online as an e-Visa; holders of an OCI card do not need a visa. The most popular trips are winter, for the snow Mauritius never sees, and spring for the tulips. Plan six to eight nights in Kashmir plus a night in Delhi or Mumbai if your connection is tight. This guide covers flights, visas, seasons and a sample plan.",
    sections: [
      {
        h: "Flights from Mauritius to Srinagar",
        p: [
          "There is no direct flight from Mauritius to Srinagar. Flights from Sir Seewoosagur Ramgoolam International Airport (MRU) reach India at Mumbai and other cities, nonstop or via a hub; routes change by season, so check with the airlines. From Mumbai or Delhi, connect to one of the daily flights to Srinagar.",
          "If your international flight lands late at night, stay a night in Mumbai or Delhi and take a morning flight to Srinagar; morning flights to Srinagar are less often delayed by weather. Keep at least three to four hours between flights on separate tickets, because you clear immigration and customs at your first Indian airport.",
        ],
      },
      {
        h: "Visa: e-Visa or OCI",
        list: [
          "Mauritian citizens need an Indian visa. The India e-Visa (tourist) is applied for online on the official Government of India e-Visa site.",
          "Apply well before travel and carry a printout of the approval.",
          "Holders of an Overseas Citizen of India (OCI) card do not need a visa; carry the OCI card and the passport linked to it.",
          "Foreign nationals do not need a special permit for Srinagar, Gulmarg, Pahalgam or Sonamarg. Some border areas such as parts of Gurez and Keran have extra rules.",
          "Hotels in India register foreign guests (Form C); carry your passport at all times.",
        ],
      },
      {
        h: "Best time to visit Kashmir from Mauritius",
        list: [
          "December to February: snow in Gulmarg and Pahalgam; very cold for travellers from a tropical island, so pack seriously warm clothes.",
          "Late March to April: tulips and spring blossom; mild days and cold nights.",
          "May to June: green meadows and pleasant weather; Indian school holidays make it busy.",
          "September to November: clear skies and autumn colours; a good time for photographs.",
          "Mauritius's own winter is June to August; Kashmir's summer at that time is mild, not cold.",
        ],
      },
      {
        h: "Clothes for a tropical traveller",
        p: [
          "If you travel in winter, you will need thermals, a down jacket, gloves, a woollen cap, thick socks and waterproof shoes. You can rent long coats and snow boots in Tangmarg on the way to Gulmarg. In spring and autumn, carry layers and a warm jacket for the evenings. Buy a good pheran, the Kashmiri woollen cloak, in Srinagar: it is warm and a lovely souvenir.",
        ],
      },
      {
        h: "Food in Kashmir for Mauritian travellers",
        p: [
          "Many Mauritians enjoy Indian food, and Kashmir's cuisine is rich and mildly spiced: rogan josh, yakhni, haak saag and rice. Vegetarian food is easy to find. Halal meat is standard. Kahwa, the saffron and almond green tea, is served everywhere.",
        ],
      },
      {
        h: "Money, SIM and practical tips",
        list: [
          "Use rupees in Kashmir; cards work in hotels and bigger shops, but carry cash for shikaras, ponies and small shops.",
          "Prepaid SIMs from outside J&K do not work in J&K; buy a postpaid connection or use roaming with care.",
          "Travel insurance covering winter activities is wise if you plan to ski.",
        ],
      },
      {
        h: "A 7-night Kashmir plan from Mauritius",
        days: [
          "Arrive in Mumbai or Delhi; rest overnight if your flight lands late.",
          "Fly to Srinagar. Shikara at sunset and a houseboat night.",
          "Srinagar: Mughal gardens, Hazratbal and the old city.",
          "Gulmarg: Gondola and snow or meadows. Night in Gulmarg.",
          "Back via Srinagar to Pahalgam.",
          "Pahalgam: Aru and Betaab valleys and Chandanwari.",
          "Sonamarg day trip from Srinagar (in winter only if the road is open).",
          "Fly from Srinagar to Mumbai or Delhi for your flight home.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a direct flight from Mauritius to Srinagar?", a: "No. Fly to Mumbai or Delhi and connect to a domestic flight to Srinagar." },
      { q: "Do Mauritian citizens need a visa for Kashmir?", a: "Yes, an Indian visa. Most visitors apply online for the India e-Visa. OCI card holders do not need a visa." },
      { q: "Do foreigners need a permit for Kashmir?", a: "No special permit is needed for Srinagar, Gulmarg, Pahalgam or Sonamarg. Some border areas have extra rules." },
      { q: "When is the best time to visit Kashmir from Mauritius?", a: "December to February for snow, late March to April for tulips, and September to November for autumn colours." },
      { q: "How many days are enough for Kashmir from Mauritius?", a: "Six to eight nights in Kashmir, plus a night in Mumbai or Delhi if your connection is tight." },
      { q: "What should Mauritians pack for Kashmir in winter?", a: "Thermals, a down jacket, gloves, a woollen cap, thick socks and waterproof shoes. Snow boots and coats can be rented near Gulmarg." },
      { q: "Can I use my Mauritian SIM in Kashmir?", a: "International roaming may work, but prepaid SIMs from outside J&K do not. A local postpaid connection is the reliable option." },
    ],
  },
];
