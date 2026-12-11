import type { BlogSection } from "./types";

// Depth layer 3 for the Pure Wave gap guides (2026-12-11): enough genuine
// detail that every page is longer and more useful than the Pure Wave page
// it answers. No fares or timetables; no em dashes.

type Extra = { sections?: BlogSection[]; faqs?: { q: string; a: string }[] };

// What each stop on the classic circuit is like; shared by the origin guides.
const STOPS: BlogSection = {
  h: "What you will see at each stop",
  p: [
    "Srinagar is the base: Dal Lake with its houseboats, shikaras and floating gardens; the Mughal gardens of Nishat, Shalimar, Chashme Shahi and Pari Mahal on the slopes above the lake; the Hazratbal shrine; and the old city along the Jhelum with its wooden mosques, bridges and craft workshops. Most visitors spend two or three nights here, one of them on a houseboat.",
    "Gulmarg, about 50 km away at around 2,650 m, is a wide meadow ringed by forest. In summer it is green with wildflowers; in winter it is India's best-known ski resort. The Gulmarg Gondola climbs in two phases, to Kongdoori and then towards Apharwat. Pahalgam, about 90 km from Srinagar, sits where the Lidder river leaves its valleys; union taxis take you to Aru, Betaab valley and Chandanwari. Sonamarg, about 80 km away on the Sindh river, is the gateway to the Thajiwas glacier and the road to Ladakh.",
  ],
};

const MONTHS: BlogSection = {
  h: "Kashmir month by month at a glance",
  list: [
    "January and February: deep winter; snow in Gulmarg and Pahalgam, Srinagar below freezing at night.",
    "March: snow melts in Srinagar, still deep in Gulmarg; almond blossom late in the month.",
    "April: tulips, blossom and green gardens; mild days, cold nights.",
    "May and June: warm days around 25°C in Srinagar, all roads open; the busiest months.",
    "July and August: lush and green, some rain; the Amarnath Yatra season around Pahalgam and Sonamarg.",
    "September: clear and pleasant; fewer crowds; apple harvest begins.",
    "October and November: autumn colours, chinars red by early November; cold nights.",
    "December: first heavy snow usually arrives; Christmas to New Year is the peak winter week.",
  ],
};

export const PUREWAVE_EXTRAS_3: Record<string, Extra> = {
  "kashmir-10-day-itinerary": {
    sections: [
      {
        h: "What to see in Srinagar over three days",
        list: [
          "Dal Lake: a shikara to the Char Chinar island, the floating gardens and the lotus beds (lotus blooms in July and August).",
          "Nishat Bagh: the largest Mughal garden, with twelve terraces down to the lake, laid out in the 1630s.",
          "Shalimar Bagh: built by Jahangir, with a black marble pavilion and water channels.",
          "Chashme Shahi and Pari Mahal: a spring garden and a terraced ruin above the lake with the best view at sunset.",
          "Hazratbal: the white marble shrine on the western shore, with lake views and pigeons in the courtyard.",
          "Old city: Jamia Masjid, the Khanqah of Shah Hamadan, the Jhelum bridges and the copper and papier-mache workshops.",
          "Hari Parbat: the fort hill with the Makhdoom Sahib shrine, a gurdwara and a temple on its slopes.",
          "Shankaracharya temple: a hilltop temple with views over the whole city; a climb of about 240 steps.",
        ],
      },
      {
        h: "What to do in Gulmarg over two days",
        list: [
          "Gondola Phase 1 to Kongdoori, with snow most of the year at the top.",
          "Gondola Phase 2 towards Apharwat, when it runs, for views of the Pir Panjal and, on clear days, Nanga Parbat.",
          "Walk or ride to Alpather lake in summer, which stays partly frozen into June.",
          "Skiing and snowboarding from December to March, with lessons for beginners at the nursery slopes.",
          "St Mary's Church, the old golf course and the Maharaja's palace.",
          "Drung waterfall, a short drive from Tangmarg, frozen in deep winter.",
        ],
      },
      {
        h: "What to do in Pahalgam over three days",
        list: [
          "Aru valley: a village and meadow about 12 km up the Lidder, start of treks to Lidderwat and Tarsar.",
          "Betaab valley: a green valley with the river running through it, named after the 1983 film.",
          "Chandanwari: about 16 km away, the start of the Amarnath Yatra route, with snow bridges in early summer.",
          "Lidder riverside walks, trout fishing with a permit, and quiet mornings by the water.",
          "Mamleshwar temple, a small ancient Shiva temple in Pahalgam town.",
          "Baisaran meadow has been closed to visitors since April 2025 and is not part of current sightseeing.",
        ],
      },
      {
        h: "What to do in Sonamarg",
        list: [
          "Thajiwas glacier: a walk or pony ride of about 3 km from the meadow.",
          "The Sindh river: riverside picnics and, in summer, rafting with registered operators.",
          "Zero Point beyond Zoji La: a snow point on the Ladakh road, reached by local taxis when open.",
          "Krishnasar and Vishansar lakes: on the Great Lakes trek, for fit walkers with a guide.",
        ],
      },
      {
        h: "Doodhpathri and Yusmarg as day trips",
        p: [
          "Doodhpathri, in Budgam district about 42 km from Srinagar, is a bowl-shaped meadow with the Shaliganga river frothing over stones; the name means valley of milk. Yusmarg, about 47 km from Srinagar, is a meadow among pine forests with walks to Nilnag lake and the Doodh Ganga river. Both are quieter than Gulmarg and Pahalgam and make good day trips on a ten-day plan, ideally on the way between Gulmarg and Pahalgam.",
        ],
      },
      {
        h: "Food to try over ten days",
        list: [
          "Wazwan dishes: rogan josh, rista, yakhni and gushtaba.",
          "Haak saag (collard greens), nadru (lotus stem) and dum aloo for vegetarians.",
          "Kahwa, the saffron and almond green tea, and noon chai, the salted pink tea.",
          "Breads from the local kandur bakeries: girda, lavasa, tsochvoru and bakarkhani.",
          "Harissa, a slow-cooked mutton dish, sold in the old city in winter mornings.",
          "Trout from the Kokernag and Pahalgam farms.",
        ],
      },
      {
        h: "Shopping: what and where",
        list: [
          "Pashmina and shahtoosh-free wool shawls: buy from government emporiums or established shops.",
          "Saffron from Pampore, ideally after the October to November harvest.",
          "Walnuts, almonds and dried apricots from the dry fruit markets.",
          "Papier-mache boxes, walnut-wood carving and copperware from the old city.",
          "Kashmiri carpets and crewel embroidery; ask for a certificate for silk carpets.",
        ],
      },
      MONTHS,
    ],
    faqs: [
      { q: "What should I eat in Kashmir?", a: "Wazwan dishes like rogan josh and gushtaba, haak and nadru for vegetarians, kahwa, noon chai and the local breads." },
      { q: "What should I buy in Kashmir?", a: "Pashmina from trusted shops, Pampore saffron, dry fruits, papier-mache, walnut wood and copperware." },
      { q: "How far is Doodhpathri from Srinagar?", a: "About 42 km, roughly 1.5 to 2 hours by car." },
    ],
  },

  "kashmir-tour-package-what-to-expect": {
    sections: [
      {
        h: "A typical day on a Kashmir package",
        p: [
          "Breakfast is usually served from about 8 am. Your driver arrives at the agreed time, often 9 am, and drives you to the day's sights or the next resort. Lunch is on your own, at a roadside dhaba or a resort restaurant. You return to the hotel by early evening for dinner. On transfer days, check out after breakfast; on houseboats, the shikara takes you and your bags back to the Boulevard.",
        ],
      },
      {
        h: "What changes in winter packages",
        list: [
          "Heating: ask whether rooms have central heating, electric blankets or bukharis (wood stoves).",
          "Snow chains or 4x4 vehicles for Gulmarg after snowfall, sometimes at extra cost.",
          "Sonamarg beyond Gagangir may be closed; the plan should have an alternative.",
          "Shorter days: sightseeing ends by about 5 pm.",
        ],
      },
    ],
    faqs: [
      { q: "Is lunch included in Kashmir packages?", a: "Usually not. Breakfast and dinner are included; lunch is on your own while sightseeing." },
    ],
  },

  "camping-in-kashmir": {
    sections: [
      {
        h: "Camping costs: what drives the price",
        list: [
          "Fixed camp category: standard tents, deluxe tents or glamping tents with attached bathrooms.",
          "Meals included or not; most camps include breakfast and dinner.",
          "Trek length, group size and whether ponies or porters carry your bags.",
          "Season: July and August weekends are the busiest.",
        ],
      },
    ],
  },

  "naseem-bagh-srinagar": {
    sections: [
      {
        h: "The Mughal gardens of Srinagar in order of age",
        list: [
          "Naseem Bagh: Akbar's time, late 16th century; a chinar grove.",
          "Shalimar Bagh: built by Jahangir for Nur Jahan in the early 17th century; three terraces and a black marble pavilion.",
          "Achabal and Verinag (south Kashmir): spring gardens from Jahangir's time.",
          "Nishat Bagh: laid out in the 1630s by Asaf Khan, Nur Jahan's brother; twelve terraces down to the lake.",
          "Chashme Shahi: built in the 1630s around a spring, under Shah Jahan.",
          "Pari Mahal: a terraced garden and school of astronomy built by Dara Shikoh in the mid-17th century.",
        ],
      },
      {
        h: "Hazratbal shrine next door",
        p: [
          "Hazratbal, beside Naseem Bagh, is a white marble shrine on the western shore of Dal Lake. It houses a relic revered by Muslims as a hair of the Prophet Muhammad, which is displayed to the public on certain religious occasions. The present building with its dome was completed in the 1960s. Visitors of all faiths can visit the grounds; dress modestly, women cover their heads, and remove shoes where indicated. Friday prayers and festival days draw large crowds.",
        ],
      },
      {
        h: "Nigeen Lake: the quieter neighbour",
        p: [
          "Nigeen Lake, joined to Dal Lake by a narrow channel, is the closest lake to Naseem Bagh. It is calmer, with fewer shikaras and a row of houseboats facing the Zabarwan hills. In summer, people swim from the shore and take out kayaks; in autumn, the willows and chinars around it turn gold. A Nigeen houseboat night is a good choice for travellers who find Dal Lake too busy.",
        ],
      },
      {
        h: "Autumn in Srinagar: what else is happening",
        list: [
          "Saffron blooms in Pampore from late October to early November; the purple fields are a short drive south.",
          "Apple harvest is finishing, with orchards along the roads to Sopore and Shopian.",
          "Gardens are quieter after the summer crowds; mornings are crisp.",
          "Houseboat and hotel rates are lower than in summer.",
          "First snow may fall in Gulmarg in late November.",
        ],
      },
      {
        h: "Travel tips for an autumn visit",
        list: [
          "Pack a warm jacket: nights drop close to freezing by November.",
          "Book a room with heating from mid-November.",
          "Plan outdoor visits between 10 am and 4 pm, when it is warmest.",
          "Leave room in your bags for saffron and walnuts, fresh from the harvest.",
        ],
      },
    ],
    faqs: [
      { q: "Which is the oldest Mughal garden in Kashmir?", a: "Naseem Bagh, from Akbar's time in the late 16th century." },
      { q: "What is near Naseem Bagh?", a: "The Hazratbal shrine next door and Nigeen Lake a few minutes away." },
    ],
  },

  "hidden-places-in-jammu-and-kashmir": {
    sections: [
      {
        h: "Wular Lake",
        p: [
          "Wular, in Bandipora district, is one of the largest freshwater lakes in Asia, fed by the Jhelum. It is a wide, open lake with fishing villages and views of the Harmukh range, very different from the houseboat scene of Dal. Watali viewpoint above the lake and the drive to Bandipora on the way to Gurez are the easiest ways to see it.",
        ],
      },
      {
        h: "Manasbal Lake",
        p: [
          "Manasbal, about 30 km from Srinagar on the road to Bandipora, is a deep, clear lake with lotus blooms in July and August and a Mughal garden, Jharokha Bagh, on its shore. It is quiet and good for birdwatching, and an easy half day from Srinagar.",
        ],
      },
      {
        h: "Verinag",
        p: [
          "Verinag, in Anantnag district, is the spring that is traditionally considered the source of the Jhelum. Jahangir built an octagonal stone tank and arcade around it in the early 17th century; it was one of his favourite places. It fits easily on a south Kashmir day with Kokernag and Achabal.",
        ],
      },
      {
        h: "Tosamaidan",
        p: [
          "Tosamaidan, in Budgam district beyond Khag, is a vast high meadow used for many years as an artillery range and later opened to visitors. It has grazing herds, forest edges and very few tourists. The road is rough; go with a local driver in summer.",
        ],
      },
      {
        h: "Mansar and Surinsar lakes",
        p: [
          "Near Jammu, Mansar lake, about 60 km away, is a forest-ringed lake with a temple and a walking path around it; Surinsar, nearby, is smaller and quieter. Both make a good day trip from Jammu or a stop on the way to Katra.",
        ],
      },
      {
        h: "Shiv Khori",
        p: [
          "Shiv Khori, in Reasi district, is a cave shrine with a natural lingam, reached by a walk of a few kilometres from Ransoo. It draws pilgrims especially around Mahashivratri. It combines well with Vaishno Devi from Katra.",
        ],
      },
      {
        h: "Best season for each offbeat place",
        list: [
          "All year: Mansar, Surinsar, Shiv Khori, Manasbal, Wular viewpoints, Verinag, Kokernag, Achabal.",
          "April to October: Doodhpathri, Yusmarg, Lolab, Aharbal, Daksum, Sanasar, Patnitop.",
          "Late May to October: Gurez, Tulail, Bangus, Tosamaidan, Sinthan Top, Bhaderwah high meadows.",
          "June to September only: Warwan, Paddar and the high camping valleys.",
          "Winter: Patnitop and Sanasar for snow near Jammu; most high valleys are closed.",
        ],
      },
      {
        h: "Offbeat places by type of traveller",
        list: [
          "Families: Doodhpathri, Yusmarg, Manasbal, Sanasar, Patnitop.",
          "Couples: Gurez, Daksum, Lolab, Nigeen Lake houseboats.",
          "Photographers: Gurez, Bangus, Wular, Tosamaidan, Warwan.",
          "Pilgrims: Shiv Khori, Machail, Verinag spring, Mansar.",
          "Trekkers: Warwan, Tulail, Bangus, Sinthan and the Great Lakes route.",
        ],
      },
      {
        h: "Combining offbeat places with the classic circuit",
        p: [
          "You do not have to choose between famous and offbeat. On a seven-night trip, replace one Gulmarg night with Doodhpathri or Yusmarg as a day trip, and replace one Pahalgam day with south Kashmir: Achabal, Kokernag, Verinag and Daksum. On a ten-night trip in summer, add two nights in Gurez. From Jammu, Sanasar or Mansar fits on the way to or from Katra.",
        ],
      },
      {
        h: "Road conditions and vehicles",
        p: [
          "Main roads to Gurez, Lolab, Daksum, Bhaderwah and Sanasar are paved but narrow in places, with landslides possible after rain. Bangus, Tosamaidan and Warwan have rough stretches where a high-clearance vehicle or 4x4 helps. Drive only in daylight on mountain roads, and let your driver decide when a road is not safe.",
        ],
      },
      {
        h: "Food and supplies",
        p: [
          "In remote valleys, meals are simple: rice, rajma, vegetables, eggs and local bread, with mutton in homestays when ordered in advance. Carry snacks, a refillable bottle and basic medicines. Fuel stations are few beyond district towns, so fill up before leaving the main highway.",
        ],
      },
    ],
    faqs: [
      { q: "Which is the largest lake in Kashmir?", a: "Wular Lake in Bandipora, one of the largest freshwater lakes in Asia." },
      { q: "Where is the source of the Jhelum?", a: "The Verinag spring in Anantnag is traditionally considered the source of the Jhelum." },
      { q: "What offbeat places are near Katra?", a: "Shiv Khori cave shrine and Mansar lake are both within easy reach of Katra and Jammu." },
    ],
  },

  "film-shooting-in-kashmir": {
    sections: [
      {
        h: "Documents to keep ready for permission",
        list: [
          "A synopsis or script of the scenes to be shot in Jammu and Kashmir.",
          "A location list with dates and timings.",
          "Crew list with ID proof for every member; passport and visa copies for foreign crew.",
          "Equipment list, including drones with their registration details.",
          "Production company registration and an authorised signatory letter.",
          "Contact details of the local coordinator and accommodation.",
        ],
      },
      {
        h: "Location notes for the main spots",
        list: [
          "Dal Lake and the Boulevard: busy by day; sunrise and early morning are best.",
          "Mughal gardens: managed by the Floriculture Department; tourist hours limit shooting windows.",
          "Gulmarg meadow and slopes: wide open, with weather changing fast; coordinate with the Gulmarg Development Authority.",
          "Betaab and Aru valleys: reached by union taxi from Pahalgam; plan vehicle access for equipment.",
          "Sonamarg and Thajiwas: glacier views; the road beyond Gagangir can close in winter.",
          "Old city of Srinagar: narrow lanes and dense crowds; small crews and local liaison work best.",
          "Doodhpathri and Gurez: untouched looks, long drives, limited power; carry generators.",
        ],
      },
      {
        h: "Power, internet and practical logistics",
        p: [
          "Power cuts are common in winter in Kashmir, so carry generators for indoor scenes and charging. Mobile data works in towns but is weak in remote valleys; plan file transfers from Srinagar. Prepaid SIMs from outside Jammu and Kashmir do not work, so get postpaid connections for the crew coordinator. Hotels can arrange heated rooms for equipment that is sensitive to cold.",
        ],
      },
    ],
    faqs: [
      { q: "What documents do I need for film permission in Kashmir?", a: "A synopsis, location list with dates, crew IDs, equipment and drone details, company registration and a local contact." },
      { q: "Is there reliable power for film shoots in Kashmir?", a: "Power cuts are common in winter; carry generators for indoor scenes and charging." },
    ],
  },

  "destination-wedding-in-kashmir": {
    sections: [
      {
        h: "Kashmiri wedding traditions you can include",
        list: [
          "Maenziraat, the henna night, with women singing traditional wanvun songs.",
          "Kahwa and Kashmiri sweets at the welcome.",
          "The groom's arrival with music; on Dal Lake this can be by decorated shikara.",
          "Wazwan served on tramis, shared among four guests.",
          "Gifts of dry fruits, saffron or pashmina for close family.",
        ],
      },
      {
        h: "Venue types compared",
        list: [
          "Heritage palace hotel in Srinagar: grand setting, lawns, large capacity; book a year ahead.",
          "Large lakeside hotel: banquet halls and lawns with Dal Lake views; good for 100 to several hundred guests.",
          "Houseboat cluster: intimate, unique, best for 20 to 60 guests and smaller functions.",
          "Mountain resort in Gulmarg or Pahalgam: views and seclusion; limited rooms.",
          "Private villa or orchard estate: personal and quiet; check facilities and permissions.",
        ],
      },
      {
        h: "What guests should pack",
        list: [
          "April to June: light layers and a warm shawl or jacket for evenings.",
          "September and October: warm layers; evenings are cold.",
          "Winter: heavy woollens, thermals and boots.",
          "Comfortable shoes for garden lawns and shikara steps.",
          "Modest clothes for shrine visits on free days.",
        ],
      },
    ],
    faqs: [
      { q: "What is Maenziraat?", a: "The henna night of a Kashmiri wedding, when women sing traditional wanvun songs." },
    ],
  },

  "kashmir-tour-packages-from-aurangabad": {
    sections: [STOPS],
  },

  "kashmir-tour-packages-from-moradabad": {
    sections: [STOPS, MONTHS],
  },

  "kashmir-tour-packages-from-ajmer": {
    sections: [STOPS, MONTHS],
  },

  "kashmir-tour-packages-from-rishikesh": {
    sections: [STOPS, MONTHS],
  },

  "kashmir-tour-packages-from-mauritius": {
    sections: [
      STOPS,
      MONTHS,
      {
        h: "Honeymoon from Mauritius: a 6-night plan",
        days: [
          "Fly to Srinagar via Mumbai or Delhi. Evening shikara and a houseboat night on Nigeen Lake.",
          "Srinagar: Nishat and Shalimar gardens, Pari Mahal at sunset.",
          "Gulmarg: two nights in a room facing the meadow; Gondola on the first day.",
          "Gulmarg: snow play in winter or a walk towards Alpather in summer.",
          "Pahalgam: two nights by the Lidder river; Betaab and Aru valleys.",
          "Pahalgam: a slow day by the river.",
          "Back to Srinagar and fly to your connection.",
        ],
      },
    ],
  },
};
