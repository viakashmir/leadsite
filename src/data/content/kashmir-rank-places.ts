import type { GuideContent } from "@/lib/locations";

// Kashmir ranking pass (2026-12-11): "places to visit in Kashmir" and
// "places to visit in Srinagar" were the largest informational searches where
// a competitor page (Panda Tours) was much longer. Region-by-region detail,
// seasons, distances and FAQs. Baisaran is closed and never suggested.

export const KASHMIR_RANK_PLACES_DESTINATIONS: Record<string, GuideContent> = {
  kashmir: {
    sections: {
      "places-to-visit": {
        blocks: [
          {
            heading: "Srinagar: lakes, Mughal gardens and the old city",
            items: [
              "Dal Lake: houseboats, shikara rides, Char Chinar island and the floating vegetable market.",
              "Nigeen Lake: the quieter lake north of Dal, with houseboats facing the Zabarwan hills.",
              "Nishat Bagh, Shalimar Bagh, Chashme Shahi and Pari Mahal: the Mughal gardens above the lake.",
              "Indira Gandhi Memorial Tulip Garden: Asia's largest tulip garden, open for a few weeks from late March or April.",
              "Hazratbal shrine, the Jamia Masjid and the Khanqah of Shah Hamadan.",
              "Shankaracharya temple on its hill, and Hari Parbat fort.",
              "The old city along the Jhelum: wooden bridges, papier-mache, copper and carpet workshops.",
            ],
          },
          {
            heading: "Gulmarg: the meadow of flowers",
            items: [
              "Gulmarg Gondola: Phase 1 to Kongdoori and Phase 2 towards Apharwat peak.",
              "Skiing and snowboarding from about December to March, with beginner slopes and instructors.",
              "Alpather lake: a summer walk or pony ride from Kongdoori; frozen into early summer.",
              "St Mary's Church, the golf course and the Maharaja's palace.",
              "Drung waterfall near Tangmarg, which freezes in deep winter.",
              "Distance: about 50 km from Srinagar, 1.5 to 2 hours.",
            ],
          },
          {
            heading: "Pahalgam: the valley of shepherds",
            items: [
              "Aru valley: a meadow village 12 km up the Lidder, start of treks to Lidderwat and Tarsar.",
              "Betaab valley: green meadows along the river, reached by union taxi.",
              "Chandanwari: the start of the Amarnath Yatra route, with snow bridges in early summer.",
              "The Lidder river for riverside walks, and rafting in summer with registered operators.",
              "Mamleshwar temple in Pahalgam town.",
              "Baisaran meadow has been closed to visitors since April 2025.",
              "Distance: about 90 km from Srinagar, 2.5 to 3 hours.",
            ],
          },
          {
            heading: "Sonamarg: the meadow of gold",
            items: [
              "Thajiwas glacier: a 3 km walk or pony ride from the meadow.",
              "The Sindh river: riverside camps and rafting in summer.",
              "Zero Point beyond Zoji La, on the road to Ladakh, by local taxi when open.",
              "Starting point of the Kashmir Great Lakes trek.",
              "Distance: about 80 km from Srinagar, about 2.5 hours. The road beyond Gagangir often closes after winter snow.",
            ],
          },
          {
            heading: "Day trips from Srinagar",
            items: [
              "Doodhpathri (about 42 km): a meadow with the frothing Shaliganga river.",
              "Yusmarg (about 47 km): pine forest, Nilnag lake and the Doodh Ganga river.",
              "Manasbal lake (about 30 km): lotus blooms in summer and a Mughal garden on the shore.",
              "Pampore (about 15 km): saffron fields in flower from late October to early November.",
              "Dachigam National Park (about 22 km): home of the hangul, by permit.",
            ],
          },
          {
            heading: "South Kashmir: springs, temples and forests",
            items: [
              "Martand Sun Temple ruins near Anantnag, from the 8th century.",
              "Awantipora's temple ruins on the way to Pahalgam.",
              "Achabal, Kokernag and Verinag: spring gardens of the Mughal era; Verinag is the traditional source of the Jhelum.",
              "Aharbal waterfall on the Veshaw river.",
              "Daksum forest and Sinthan Top pass, open roughly May to October.",
            ],
          },
          {
            heading: "North Kashmir: lakes and remote valleys",
            items: [
              "Wular lake: one of Asia's largest freshwater lakes, with viewpoints near Bandipora.",
              "Gurez valley: Dawar, the Kishanganga river and Habba Khatoon peak, open about late May to October.",
              "Lolab valley: orchards, forests and the Kalaroos caves.",
              "Bangus valley: high grassland for camping in summer.",
              "Tosamaidan: a vast high meadow in Budgam district.",
            ],
          },
          {
            heading: "Which places suit which season",
            items: [
              "Spring (March to May): tulip garden, almond blossom, Gulmarg snow at the top.",
              "Summer (June to August): every valley open, including Gurez, Sinthan Top, Bangus and the Great Lakes treks.",
              "Autumn (September to November): chinars in the Mughal gardens and Naseem Bagh, saffron at Pampore, apple orchards.",
              "Winter (December to February): Gulmarg skiing, Pahalgam snow, Srinagar's frozen edges of Dal Lake; Sonamarg and the high valleys mostly closed.",
            ],
          },
          {
            heading: "How many days for which places",
            items: [
              "3 nights: Srinagar with a Gulmarg day trip.",
              "5 nights: Srinagar, Gulmarg and Pahalgam, with Sonamarg as a day trip.",
              "7 nights: add Doodhpathri or Yusmarg, and a night in Gulmarg or Sonamarg.",
              "10 nights: add Gurez or south Kashmir's springs and Daksum.",
            ],
          },
        ],
        faqs: [
          { q: "Which are the top 10 places to visit in Kashmir?", a: "Dal Lake, the Mughal gardens, Gulmarg, Pahalgam's Aru and Betaab valleys, Sonamarg's Thajiwas glacier, the Tulip Garden in season, Doodhpathri, Yusmarg, Gurez and the old city of Srinagar." },
          { q: "Which places in Kashmir are open in winter?", a: "Srinagar, Gulmarg and Pahalgam are open and snowy. Sonamarg beyond Gagangir, Gurez, Sinthan Top and Bangus are usually closed by snow." },
          { q: "Which places in Kashmir are best for families?", a: "Dal Lake shikaras, the Mughal gardens, the Gulmarg Gondola Phase 1, Pahalgam's Betaab valley, Doodhpathri and Sonamarg's meadow." },
          { q: "Which places in Kashmir are best for honeymooners?", a: "A Nigeen Lake houseboat, Gulmarg for snow or meadows, Pahalgam by the Lidder river, and Pari Mahal at sunset." },
          { q: "What are the offbeat places in Kashmir?", a: "Gurez, Lolab, Bangus, Warwan, Daksum, Sinthan Top, Tosamaidan, Aharbal and Wular lake." },
          { q: "Is Baisaran open to tourists?", a: "No. Baisaran meadow above Pahalgam has been closed to visitors since April 2025." },
        ],
      },
    },
  },
};

export const KASHMIR_RANK_PLACES_CITIES: Record<string, GuideContent> = {
  srinagar: {
    sections: {
      "places-to-visit": {
        intro:
          "Srinagar's main sights sit around Dal Lake and along the Jhelum river. The essentials are a shikara ride on Dal Lake, the four Mughal gardens on the lake's eastern slopes (Nishat, Shalimar, Chashme Shahi and Pari Mahal), the Hazratbal shrine, the Shankaracharya temple and the old city's wooden mosques and craft workshops. In spring the Tulip Garden adds a few spectacular weeks, and in autumn the chinars of Naseem Bagh and the gardens turn red.\n\nTwo full days cover the highlights comfortably: one for the lake and gardens, one for the old city and viewpoints. Srinagar is also the base for day trips to Gulmarg, Sonamarg, Doodhpathri and Yusmarg, so most visitors spend two or three nights here, one of them on a houseboat.",
        blocks: [
          {
            heading: "Dal Lake and Nigeen Lake",
            items: [
              "Shikara rides from the Boulevard ghats; agree the route and time at the official rate board.",
              "Char Chinar island, the floating gardens and lotus beds (in bloom in July and August).",
              "The early-morning floating vegetable market near the Dal interior.",
              "Nigeen Lake for a calmer ride and quieter houseboats.",
            ],
          },
          {
            heading: "The Mughal gardens",
            items: [
              "Nishat Bagh: twelve terraces down to the lake, laid out in the 1630s.",
              "Shalimar Bagh: built by Jahangir, with a black marble pavilion and water channels.",
              "Chashme Shahi: a garden around a spring, built under Shah Jahan.",
              "Pari Mahal: a terraced garden and ruin above the lake with the best sunset view.",
              "Naseem Bagh: Akbar-era chinar grove near Hazratbal, at its best in autumn.",
            ],
          },
          {
            heading: "Shrines, temples and the old city",
            items: [
              "Hazratbal: the white marble shrine on the western shore of Dal.",
              "Jamia Masjid: a large mosque with 378 wooden pillars.",
              "Khanqah of Shah Hamadan: a carved wooden shrine on the Jhelum.",
              "Shankaracharya temple: a hilltop Shiva temple with views over the city.",
              "Hari Parbat: the fort hill with the Makhdoom Sahib shrine, a gurdwara and a temple.",
              "Zaina Kadal and Maharaj Gunj: craft workshops and old markets.",
            ],
          },
          {
            heading: "Seasonal highlights",
            items: [
              "Tulip Garden: late March or April for a few weeks.",
              "Almond blossom at Badamwari: March.",
              "Lotus on Dal Lake: July and August.",
              "Chinars: late October to mid-November.",
              "Snow on the lake and gardens: late December to February in most years.",
            ],
          },
          {
            heading: "Museums and markets",
            items: [
              "Sri Pratap Singh (SPS) Museum: archaeology, arms and textiles of Kashmir.",
              "Lal Chowk and Polo View market: shopping streets in the city centre.",
              "Government Central Market and Kashmir Government Arts Emporium for crafts with fixed prices.",
              "Residency Road and the Boulevard for pashmina, saffron and dry fruits.",
            ],
          },
        ],
        faqs: [
          { q: "What are the top places to visit in Srinagar?", a: "Dal Lake, Nishat, Shalimar, Chashme Shahi and Pari Mahal gardens, Hazratbal, the Shankaracharya temple, Jamia Masjid, the Khanqah of Shah Hamadan and the Tulip Garden in season." },
          { q: "How many days are enough for Srinagar sightseeing?", a: "Two full days: one for the lake and gardens, one for the old city and viewpoints." },
          { q: "What is the best time for Srinagar sightseeing?", a: "April to October. Spring brings tulips, summer is green, and autumn brings chinar colours." },
          { q: "What are the timings of the Mughal gardens in Srinagar?", a: "They open in the morning and close around sunset, with small entry tickets. Timings change by season; check at the gate." },
          { q: "What can I see in Srinagar in winter?", a: "Snow on Dal Lake and the gardens in most years, a winter shikara ride, Hazratbal and the old city, with Gulmarg as a snowy day trip." },
        ],
      },
    },
  },
};
