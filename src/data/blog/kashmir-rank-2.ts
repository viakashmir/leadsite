import type { BlogPost } from "./types";

// Kashmir ranking pass 2 (2026-12-20). The site study showed the remaining
// Kashmir keywords were already mostly answered; these sections fill the
// specific gaps searchers ask about: Jammu to Srinagar distance, Gulmarg and
// Pahalgam temperatures by month, how gondola fares are set, and the kinds of
// shikara. Temperatures are typical ranges; fares are never quoted.

type Additions = Record<string, Partial<Pick<BlogPost, "sections" | "faqs">>>;

export const KASHMIR_RANK_2_ADDITIONS: Additions = {
  "jammu-to-srinagar-taxi": {
    sections: [
      {
        h: "Jammu to Srinagar distance by road and rail",
        list: [
          "By road on NH 44: roughly 250 km since the Chenani-Nashri and Qazigund-Banihal tunnels shortened the highway, usually 6 to 8 hours by car, longer with convoys, roadworks or snow.",
          "Jammu to Katra by road: about 50 km, a little over an hour; Jammu Tawi to Katra by train is a short run on the same line.",
          "Katra to Srinagar by train: the Vande Bharat on the Udhampur-Srinagar-Baramulla line takes about 3 hours, crossing the Chenab and Anji bridges.",
          "Jammu to Patnitop: about 110 km, the usual break on the way.",
          "Jammu to Pahalgam: roughly 250 km via Anantnag, without going into Srinagar.",
          "Jammu to Gulmarg: roughly 300 km via Srinagar.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance from Jammu to Srinagar?", a: "Roughly 250 km by road on NH 44, usually 6 to 8 hours by car. By rail, travellers go to Katra and take the Vande Bharat to Srinagar, about 3 hours from Katra." },
      { q: "What is the distance from Srinagar to Jammu by road?", a: "The same roughly 250 km on NH 44. Allow 6 to 8 hours, and more in winter or when convoys run." },
    ],
  },

  "best-time-to-visit-kashmir": {
    sections: [
      {
        h: "Gulmarg weather and temperature by month",
        list: [
          "December to February: days around minus 2 to 4°C, nights often minus 8 to minus 12°C; deep snow and the ski season.",
          "March: days around 2 to 8°C; snow still on the ground and fresh falls possible.",
          "April: days around 6 to 12°C; snow melting in the meadow, still snow at Apharwat.",
          "May: days around 12 to 16°C, nights around 2 to 5°C; green meadow, snow only up high.",
          "June: days around 16 to 20°C, nights around 6 to 9°C; the most comfortable summer month.",
          "July and August: days around 18 to 22°C with afternoon rain; flowers on the meadow.",
          "September and October: days around 12 to 18°C, nights near freezing by late October; clear skies.",
          "November: days around 5 to 10°C; first snow is possible late in the month.",
        ],
      },
      {
        h: "Pahalgam and Sonamarg temperatures by season",
        list: [
          "Pahalgam in winter: days around 0 to 6°C, nights well below freezing, with heavy snow.",
          "Pahalgam in April and May: days around 12 to 20°C; nights stay cool.",
          "Pahalgam in June to August: days around 20 to 25°C; the Lidder runs high with snowmelt.",
          "Sonamarg in May and June: days around 10 to 18°C, with snow at Thajiwas and Zero Point.",
          "Sonamarg from July to September: days around 15 to 22°C; cold nights.",
          "Sonamarg in winter: very cold, and the road beyond Gagangir is often closed.",
          "These are typical ranges; check the India Meteorological Department's Srinagar forecast for your dates.",
        ],
      },
    ],
    faqs: [
      { q: "What is the temperature in Gulmarg in May?", a: "Typically around 12 to 16°C in the day and 2 to 5°C at night. Snow remains only at the higher Gondola station." },
      { q: "What is the weather in Gulmarg in June?", a: "Pleasant: days around 16 to 20°C and nights around 6 to 9°C, with a green meadow and occasional showers." },
      { q: "What is the temperature in Pahalgam in May?", a: "Days are typically around 12 to 20°C, with cool nights. Carry a jacket for the evenings." },
    ],
  },

  "gulmarg-gondola-guide": {
    sections: [
      {
        h: "Gulmarg Gondola ticket price: how fares are set",
        p: [
          "Gondola fares are set by the Jammu and Kashmir Cable Car Corporation and published on its official booking site. There are separate fares for Phase 1 (Gulmarg to Kongdoori) and Phase 2 (Kongdoori to Apharwat), and a combined ticket covers both. Fares are revised from time to time, children below a set age travel at a lower fare or free, and skiers can buy different passes. Buy only on the official site or at the official counters, keep the ID you booked with, and treat any agent who sells gondola tickets at a premium with caution. Your package quote usually lists the gondola as a cost paid locally.",
        ],
      },
    ],
    faqs: [
      { q: "What is the Gulmarg Gondola ticket price?", a: "Fares are set by the Jammu and Kashmir Cable Car Corporation, differ for Phase 1, Phase 2 and the combined ticket, and are revised from time to time. Check the current fare on the official booking site before you travel." },
      { q: "Is the Phase 2 gondola ticket sold separately?", a: "Yes. Phase 2 has its own fare, and a combined ticket covers both phases. Phase 2 tickets depend on the upper cable running, which stops in high wind or heavy snow." },
    ],
  },

  "shikara-ride-dal-lake-guide": {
    sections: [
      {
        h: "Types of shikara boats on the lake",
        list: [
          "Passenger shikaras: canopied boats with cushioned seats for four to six, the ones you hire at the Boulevard ghats.",
          "Taxi shikaras: plainer boats that ferry houseboat guests and residents between the ghats and the boats.",
          "Vendor shikaras: floating shops selling flowers, saffron, kahwa, jewellery and papier-mache.",
          "Vegetable boats: the small working boats of the floating market, loaded with produce from the floating gardens.",
          "Photo shikaras: boats where you can dress in Kashmiri costume for a picture on the water.",
        ],
      },
      {
        h: "How a shikara is built",
        p: [
          "A shikara is a flat-bottomed wooden boat, traditionally of deodar or cedar, long and narrow with a pointed bow and stern. Passenger boats have a carved wooden canopy, curtains and a padded seat, and are paddled from the back with a heart-shaped oar. Boatmen's families often build and repaint their own boats, and the bright names and colours you see on the lake are each family's mark.",
        ],
      },
    ],
    faqs: [
      { q: "What is a shikara boat?", a: "A long, flat-bottomed wooden boat used on Dal Lake and the other lakes of Srinagar, paddled by hand. Passenger shikaras have a canopy and cushioned seats for four to six people." },
    ],
  },
};
