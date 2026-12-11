import type { BlogSection } from "./types";

// Depth layer for the Pure Wave gap guides (2026-12-11), part 2: film
// shoots, weddings and the five origin guides. No fares or timetables; train
// and flight details point to IRCTC and the airlines; no em dashes.

type Extra = { sections?: BlogSection[]; faqs?: { q: string; a: string }[] };

const VAISHNO_DEVI: BlogSection = {
  h: "Adding Vaishno Devi on the way",
  p: [
    "Katra is the railhead for both Vaishno Devi and the Vande Bharat to Srinagar, so the two fit together naturally. Arrive in Katra, register for the yatra on the Shri Mata Vaishno Devi Shrine Board's official site, and walk the roughly 12 to 13 km track to the Bhawan, or take a pony, palki, or the helicopter to Sanjichhat, which leaves a shorter walk. Most pilgrims climb in the evening or at night and return the next morning. Rest that day in Katra, then take the train to Srinagar.",
    "Book helicopter tickets only on the official shrine board portal; unofficial sellers are a common fraud. Battery cars run on part of the track for those who need them, and a ropeway links the Bhawan with the Bhairon temple.",
  ],
};

const DOCS: BlogSection = {
  h: "Documents and practical tips",
  list: [
    "Carry a government photo ID for every adult: Aadhaar, passport, voter ID or driving licence. Hotels, houseboats and checkposts ask for it.",
    "Children should carry a school ID or Aadhaar.",
    "Prepaid SIM cards from outside Jammu and Kashmir do not work there; postpaid connections from all major networks do.",
    "Carry some cash for shikaras, ponies and small shops; ATMs are common in Srinagar but fewer in the resorts.",
    "Download offline maps; mobile data can be slow in Gulmarg, Pahalgam and Sonamarg.",
  ],
};

const WHAT_IT_COSTS: BlogSection = {
  h: "What decides the price of your Kashmir package",
  list: [
    "Travel month: Christmas to New Year, May to June and the tulip weeks cost the most; November, early December and March are better value.",
    "Hotel category for each night, and whether one night is on a houseboat.",
    "Car type: a sedan for two or three, an Innova for families, a tempo traveller for groups.",
    "Number of nights, and whether Gulmarg and Pahalgam are overnight stays or day trips.",
    "Group size: per-person costs fall when a car and rooms are shared.",
    "Getting to Srinagar: flights or trains are usually booked separately and are the biggest variable.",
  ],
};

export const PUREWAVE_EXTRAS_2: Record<string, Extra> = {
  "film-shooting-in-kashmir": {
    sections: [
      {
        h: "Kashmir in Indian cinema",
        p: [
          "Kashmir was one of Hindi cinema's favourite locations in the 1960s and 1970s, when films used its lakes, gardens and snow for song sequences. Shooting slowed for many years and has picked up again since the late 2010s, with feature films, web series, regional cinema and advertisements returning. The J&K Film Policy, launched in 2021, aims to bring productions back with single-window facilitation and incentives for shooting in the Union Territory; check the current policy for what applies to your project.",
        ],
      },
      {
        h: "A sample 6-day shoot schedule",
        days: [
          "Crew arrives in Srinagar. Recce of Dal Lake, the Boulevard and houseboats; permission documents checked with the local coordinator.",
          "Srinagar: houseboat interiors, shikara scenes at sunrise, and the old city lanes in the afternoon.",
          "Mughal gardens early morning before the gates open to the public (if permitted), then Pari Mahal for wide lake shots.",
          "Move to Gulmarg. Meadow or snow scenes; Gondola sequences coordinated with JKCCC.",
          "Pahalgam: Betaab valley and the Lidder river in morning light.",
          "Back to Srinagar; pick-up shots and departure.",
        ],
      },
      {
        h: "Budget items to plan for",
        list: [
          "Location fees for gardens, monuments and private properties.",
          "Local coordinator and line producer fees.",
          "Crew stay and meals, which rise sharply in peak tourist season.",
          "Vehicles: crew cars, equipment trucks and union taxis where required.",
          "Equipment hire locally or freight from Delhi or Mumbai.",
          "Payments to local extras, shikara owners and pony owners.",
          "Insurance for crew and equipment, and buffer days for weather.",
        ],
      },
      {
        h: "Shooting at religious and sensitive places",
        p: [
          "Shrines such as Hazratbal, Jamia Masjid and temples need explicit permission from their managements, and filming during prayers is not appropriate. Military areas, bridges, airports and checkposts cannot be filmed. Near the Line of Control, including parts of Gurez and Keran, shooting needs additional clearance. Plan these locations with your coordinator early.",
        ],
      },
      {
        h: "Hiring local crew and coordinators",
        p: [
          "Srinagar has local line producers, fixers, drivers, light and grip crew and photographers who have worked on national productions. A good local coordinator saves days by knowing which department controls each location, how long permissions take, and how to work with local communities. Ask for references from recent shoots.",
        ],
      },
    ],
    faqs: [
      { q: "Does J&K offer incentives for film shooting?", a: "The J&K Film Policy, launched in 2021, offers facilitation and incentives for productions; check the current policy for eligibility." },
      { q: "Can I film at Hazratbal or Jamia Masjid?", a: "Only with explicit permission from their managements, and never during prayers." },
      { q: "Can I shoot near the Line of Control?", a: "Areas like parts of Gurez and Keran need additional clearance; plan them early with a coordinator." },
    ],
  },

  "destination-wedding-in-kashmir": {
    sections: [
      {
        h: "Planning timeline",
        list: [
          "12 months before: choose the season and city, shortlist venues, fix the date.",
          "9 months before: book the venue and block hotel rooms; hire a planner with Kashmir experience.",
          "6 months before: book wazwan cooks or caterers, decorators and photographers; send save-the-dates.",
          "3 months before: guest flights blocked or booked; ground transport and sightseeing finalised.",
          "1 month before: final guest list, room list and function schedule; permissions confirmed.",
          "1 week before: weather check; backup indoor plans for outdoor functions.",
        ],
      },
      {
        h: "Wazwan: the heart of a Kashmiri wedding",
        p: [
          "Wazwan is a multi-course feast cooked by hereditary cooks called wazas, often overnight in large copper pots over wood fires. Guests traditionally sit in groups of four and share a large copper plate called a trami. Signature dishes include rista (meatballs in red gravy), rogan josh, tabak maaz (fried ribs), yakhni (in a yoghurt gravy) and gushtaba (meatballs in a white yoghurt gravy), which traditionally ends the meal. A full wazwan can have many courses; for mixed groups, ask for a vegetarian spread alongside, with dishes like dum aloo, nadru yakhni (lotus stem) and haak.",
        ],
      },
      {
        h: "Decor, flowers and dress",
        p: [
          "Local flowers vary by season: tulips and roses in spring, marigolds and roses in summer and autumn. Walnut-wood furniture, papier-mache, crewel embroidery and Kashmiri carpets make beautiful, local decor. Many couples wear Kashmiri-inspired outfits for one function: the pheran for the women and men, and the tilla (gold thread) embroidery Kashmir is famous for.",
        ],
      },
      {
        h: "Weather backup plans",
        p: [
          "Even in the best months, Kashmir can have rain or a cold evening. Every outdoor function needs an indoor or covered backup, and heaters for evening functions in spring and autumn. In winter, plan everything indoors except photographs. Keep a buffer day for guest flights, which can be delayed by weather at Srinagar.",
        ],
      },
      {
        h: "Guest activities between functions",
        list: [
          "A group shikara ride on Dal Lake.",
          "A day trip to Gulmarg for the Gondola.",
          "A guided walk through Srinagar's old city and its craft workshops.",
          "Shopping for pashmina, saffron, dry fruits and walnut wood.",
          "A visit to the Pampore saffron fields in late October and early November.",
        ],
      },
      {
        h: "Intimate weddings and elopements",
        p: [
          "For weddings of 10 to 30 people, Kashmir offers simpler and very special options: a houseboat cluster on Nigeen Lake, a small resort in Gulmarg or Pahalgam, or a ceremony at a hotel lawn with mountain views. Legal registration still needs to happen under the law that applies to the couple; many couples register at home and hold the ceremony in Kashmir.",
        ],
      },
    ],
    faqs: [
      { q: "What is a trami?", a: "A large copper plate from which four guests share the wazwan feast at a Kashmiri wedding." },
      { q: "Can a Kashmir wedding have vegetarian food?", a: "Yes. Ask the caterer for a vegetarian spread with dishes like dum aloo, nadru yakhni and haak alongside wazwan." },
      { q: "Can we have a small wedding on a houseboat in Kashmir?", a: "Yes, small functions and intimate ceremonies are possible on houseboat clusters, especially on Nigeen Lake." },
    ],
  },

  "kashmir-tour-packages-from-aurangabad": {
    sections: [
      {
        h: "Pairing Kashmir with your Marathwada travel habits",
        p: [
          "Travellers from Aurangabad are used to heritage: Ellora and Ajanta, Daulatabad and Bibi ka Maqbara. Kashmir has its own: the Mughal gardens laid out by the same dynasty that built Bibi ka Maqbara, the 8th-century Martand Sun Temple ruins near Anantnag, and the wooden mosques and shrines of old Srinagar. Ask your agent to add Martand and Awantipora on the drive to Pahalgam; it costs little extra time.",
        ],
      },
      VAISHNO_DEVI,
      WHAT_IT_COSTS,
      DOCS,
      {
        h: "Group trips from Aurangabad",
        p: [
          "Many travellers from Aurangabad go in family groups or with colleagues. For eight to twelve people, a tempo traveller is cheaper per head than several cars, though in Pahalgam and Sonamarg union taxis still do the local sightseeing. Ask for group rates on houseboats; a whole boat for a group is often good value and makes the Srinagar night memorable.",
        ],
      },
    ],
    faqs: [
      { q: "Can I see Martand Sun Temple on a Kashmir trip?", a: "Yes. The ruins are near Anantnag and fit on the drive from Srinagar to Pahalgam." },
      { q: "Is a tempo traveller good for groups from Aurangabad?", a: "Yes, for eight to twelve people. Union taxis are still needed for local sightseeing in Pahalgam and Sonamarg." },
    ],
  },

  "kashmir-tour-packages-from-moradabad": {
    sections: [
      {
        h: "Train or flight: how to decide",
        list: [
          "Choose the train if you are adding Vaishno Devi, travelling with elders who prefer trains, or keeping costs down.",
          "Choose the Delhi flight if you have five or six days only, or are travelling in winter when train delays are more common in fog.",
          "Mix them: train to Katra, Vaishno Devi, Vande Bharat to Srinagar, and fly home from Srinagar to Delhi.",
        ],
      },
      {
        h: "Winter fog and travel from western Uttar Pradesh",
        p: [
          "From late December to January, dense fog across the plains can delay trains by many hours and sometimes affect flights from Delhi. If you travel then, keep a buffer day before your Kashmir hotel bookings, book morning flights where possible, and check train running status on the day. Inside Kashmir, snow rather than fog is the issue, and a good agent will adjust the plan around it.",
        ],
      },
      WHAT_IT_COSTS,
      DOCS,
      {
        h: "Food for travellers from Moradabad",
        p: [
          "Moradabad's food culture is mostly North Indian and Mughlai, which makes Kashmir an easy fit: meat dishes are central to Kashmiri food, and vegetarian North Indian meals are easy to find too. Try the wazwan dishes, kahwa, and the bakery breads like girda and lavasa at breakfast.",
        ],
      },
      {
        h: "Shopping tip for a city of brass",
        p: [
          "Moradabad is famous for brassware; Srinagar is famous for its copperware, papier-mache and walnut-wood carving. The old city around Zaina Kadal has copper workshops where you can see engraving by hand. Buy from government emporiums or established shops if you want a guarantee of authenticity, especially for pashmina and carpets.",
        ],
      },
    ],
    faqs: [
      { q: "Does fog affect travel from Moradabad to Kashmir?", a: "In late December and January, fog can delay trains and some flights. Keep a buffer day and prefer morning flights." },
      { q: "Where can I see copper craft in Srinagar?", a: "In the old city around Zaina Kadal, where copper workshops engrave by hand." },
    ],
  },

  "kashmir-tour-packages-from-ajmer": {
    sections: [
      {
        h: "Ajmer Sharif and Hazratbal: two shrines, one journey",
        p: [
          "Many travellers from Ajmer, and pilgrims who visit Ajmer Sharif, also wish to visit Hazratbal in Srinagar. The white marble shrine on the western shore of Dal Lake houses a relic revered by Muslims and is the most important shrine in Kashmir. Visitors of all faiths can visit the grounds; dress modestly, remove shoes where required, and women cover their heads. Friday prayers draw large crowds, so visit on another day if you want a quiet visit.",
          "Kashmir's Sufi heritage is also visible at the Khanqah of Shah Hamadan and the shrine of Makhdoom Sahib on Hari Parbat.",
        ],
      },
      {
        h: "Pushkar, Ajmer and Kashmir: very different landscapes",
        p: [
          "Travellers from Ajmer and Pushkar know lakes and pilgrim towns, but Kashmir's lakes sit in a green, mountain-ringed valley at about 1,600 m, with houseboats rather than ghats. The cool air, chinar trees and snow-capped peaks are a complete change from the Aravallis. Plan for cold evenings even in summer.",
        ],
      },
      VAISHNO_DEVI,
      WHAT_IT_COSTS,
      DOCS,
      {
        h: "Driving your own car from Ajmer",
        p: [
          "Some families drive from Ajmer in their own car. This works if you plan two days each way and are comfortable with mountain roads. In Kashmir you can drive between Srinagar, Gulmarg and Pahalgam, but some local sightseeing in Pahalgam and Sonamarg must be done in union taxis. Parking in Srinagar's old city is difficult; use a local driver for that day. In winter, snow chains or a 4x4 may be required for Gulmarg.",
        ],
      },
    ],
    faqs: [
      { q: "Can I visit Hazratbal shrine on a Kashmir tour?", a: "Yes. It is on Dal Lake's western shore; dress modestly and women cover their heads. Fridays are crowded." },
      { q: "Can I drive my own car from Ajmer to Kashmir?", a: "Yes, over two days each way. Union taxis are still needed for some sightseeing in Pahalgam and Sonamarg." },
    ],
  },

  "kashmir-tour-packages-from-rishikesh": {
    sections: [
      {
        h: "From the Ganga to the Jhelum: what is different",
        p: [
          "Rishikesh sits where the Ganga leaves the hills at about 370 m. Srinagar is in a wide valley at about 1,600 m, and Gulmarg and Sonamarg are higher still. The air is cooler and drier, and nights are cold for most of the year. Where Rishikesh is about ashrams, yoga and the river, Kashmir is about lakes, gardens, meadows and snow. Many travellers like to pair the two: a few days of calm by the Ganga, then the mountains of Kashmir.",
        ],
      },
      {
        h: "Foreign travellers starting from Rishikesh",
        list: [
          "Your Indian tourist visa or e-Visa is valid for Jammu and Kashmir; no separate permit is needed for Srinagar, Gulmarg, Pahalgam or Sonamarg.",
          "Hotels and houseboats file Form C for foreign guests; carry your passport.",
          "Some border areas, including parts of Gurez and Keran, have extra rules for foreigners.",
          "Plan with a registered agent; avoid booking houseboats through touts at the airport or on the Boulevard.",
        ],
      },
      VAISHNO_DEVI,
      WHAT_IT_COSTS,
      DOCS,
      {
        h: "Yoga and wellness in Kashmir",
        p: [
          "If you come from a yoga retreat in Rishikesh, Kashmir is a good place to keep a slow rhythm: early mornings on a houseboat deck, walks in the Mughal gardens before they get busy, and quiet days in Pahalgam by the Lidder river. Some hotels in Srinagar and Pahalgam offer yoga sessions or spa treatments; ask your agent to include a quieter hotel away from the busy markets.",
        ],
      },
    ],
    faqs: [
      { q: "Do foreigners need a permit for Kashmir from Rishikesh?", a: "No special permit is needed for the main valley. Hotels file Form C; some border areas have extra rules." },
      { q: "Can I continue a yoga retreat in Kashmir?", a: "Some hotels in Srinagar and Pahalgam offer yoga or spa sessions; ask for a quiet hotel away from the markets." },
    ],
  },

  "kashmir-tour-packages-from-mauritius": {
    sections: [
      {
        h: "Why Kashmir appeals to Mauritian travellers",
        p: [
          "For travellers from a tropical island, Kashmir offers what home cannot: snow, high mountains, cold nights, chinar forests and lakes ringed by peaks. Many Mauritian families of Indian origin also combine Kashmir with visits to relatives or pilgrim places in North India. Honeymooners from Mauritius come for snow in Gulmarg and the romance of a houseboat night.",
        ],
      },
      {
        h: "Combining Kashmir with other Indian destinations",
        list: [
          "Delhi, Agra and Jaipur (the Golden Triangle) before or after Kashmir.",
          "Vaishno Devi by train from Delhi to Katra, then the Vande Bharat to Srinagar.",
          "Amritsar and the Golden Temple, an easy addition before Jammu.",
          "Ladakh in summer, by road from Srinagar over Zoji La or by flight to Leh.",
        ],
      },
      {
        h: "Altitude and health",
        p: [
          "Srinagar is at about 1,600 m and Gulmarg at about 2,650 m, with Gondola Phase 2 reaching around 3,950 m. Most visitors feel fine, but take it slowly on the first day at altitude, drink water, and avoid alcohol on arrival. Travellers with heart or lung conditions should ask their doctor before going to Phase 2. Carry your regular medicines; pharmacies are good in Srinagar but limited in the resorts.",
        ],
      },
      WHAT_IT_COSTS,
      {
        h: "Time difference and jet lag",
        p: [
          "India is one and a half hours ahead of Mauritius, so jet lag is mild. The long part is the journey itself, with a connection in India. Plan a rest night in Mumbai or Delhi if your flight lands late, and make your first Kashmir day an easy one: the shikara and the gardens.",
        ],
      },
    ],
    faqs: [
      { q: "What is the time difference between Mauritius and India?", a: "India is one and a half hours ahead of Mauritius." },
      { q: "Can Mauritian travellers combine Kashmir with the Golden Triangle?", a: "Yes. Delhi, Agra and Jaipur fit before or after Kashmir, with flights from Delhi to Srinagar." },
    ],
  },
};
