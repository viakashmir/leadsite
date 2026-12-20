import type { BlogPost } from "./types";

// "Snowfall in Kashmir" is the largest Kashmir informational cluster in the
// five-competitor exports (snow in kashmir 12.1k, snowfall in kashmir 9.9k,
// kashmir snowfall 6.6k, kashmir snow 2.9k). Its page already existed but was
// one of the shorter winter guides; these sections answer the place-by-place,
// date and access questions searchers ask. No fares or forecasts quoted:
// readers are sent to IMD Srinagar and the traffic police for the day's status.

export const KASHMIR_SNOW_PILLAR_ADDITIONS: Record<string, Partial<Pick<BlogPost, "sections" | "faqs">>> = {
  "kashmir-in-winter-snow-trip-guide": {
    sections: [
      {
        h: "Where to see snow in Kashmir, place by place",
        list: [
          "Gulmarg (about 2,650 m, 50 km from Srinagar): the surest snow from about December to March, with Gondola Phase 2 at Apharwat keeping snow into April and sometimes May.",
          "Sonamarg (about 2,730 m, 80 km): deep snow in winter, but the road beyond Gagangir is often closed after heavy falls; in May and June snow remains at Thajiwas glacier and Zero Point on the Zojila road.",
          "Pahalgam (about 2,200 m, 90 km): heavy snow from about December to February; Aru and Betaab valleys turn white, and local union taxis decide what is reachable.",
          "Srinagar (about 1,585 m): snow is most likely from late December to February and often melts within days; snow on Dal Lake and the Mughal gardens is the classic winter view.",
          "Doodhpathri and Yusmarg: snow in winter, but roads and facilities often close, so they are spring and summer trips for most visitors.",
          "Gurez, Bangus, Warwan and Sinthan Top: closed by snow for much of winter; Sinthan Top's snow walls are a May and June sight once the road opens.",
          "Patnitop and Nathatop (Jammu region): the nearest snow for travellers coming by road from Jammu, usually December to February.",
        ],
      },
      {
        h: "When does the first snowfall come to Kashmir?",
        p: [
          "The higher places get the first snow earliest. Gulmarg, Sonamarg and the passes often see a first dusting in November, sometimes late October, and settled snow from mid-December. In Srinagar, the first snowfall of the winter has come anywhere from November to January in recent years, with Chillai Kalan (21 December to 31 January) the most likely time. Because dates shift every year, plan the trip around Gulmarg, where snow is reliable, and treat snow in Srinagar as a bonus.",
        ],
      },
      {
        h: "Snowfall in Kashmir in December, January and February",
        list: [
          "December: the snow season begins; Gulmarg usually has a base by the second half of the month, and Christmas and New Year weeks are the busiest and most expensive of the winter.",
          "January: the coldest and snowiest month, at the heart of Chillai Kalan; the best chance of snow in Srinagar and of deep snow in Gulmarg and Pahalgam, but also the most road and flight disruption.",
          "February: snow is still deep in Gulmarg and the ski season is at its best; days are a little longer and milder, which suits families.",
        ],
      },
      {
        h: "How long does the snow stay?",
        p: [
          "In Gulmarg the snow cover usually lasts from about December to March, and higher up at Apharwat well into spring. Pahalgam and Sonamarg keep snow through February in most years. In Srinagar, a fresh fall can melt within a few days unless a cold spell follows, which is why photos of a white Dal Lake are prized. By April snow is found only at the higher points, and by June mainly at Thajiwas, Zero Point, Sinthan Top and the Gondola top station.",
        ],
      },
      {
        h: "Reaching the snow: roads, chains and 4x4s",
        list: [
          "The road from Tangmarg up to Gulmarg can need snow chains or a 4x4 after fresh snow; drivers fit chains at Tangmarg and the traffic police may restrict non-4x4 cars.",
          "Sonamarg beyond Gagangir and the Zojila road are often closed in winter; check the day's status before setting out.",
          "Start snow day trips early and be off mountain roads before dark, when melted snow freezes.",
        ],
      },
      {
        h: "How many days for a snow trip to Kashmir?",
        list: [
          "3 nights: Srinagar with a Gulmarg day trip; snow is almost certain in Gulmarg in season.",
          "4 nights: add a night in Gulmarg for a quiet evening in the snow and an early Gondola slot.",
          "5 to 6 nights: Srinagar, two nights in Gulmarg and a day in Pahalgam, plus a buffer day for delays.",
          "Skiers: 5 to 7 nights in Gulmarg for lessons or a full ski week.",
        ],
      },
      {
        h: "Snow trip budget: what changes the price",
        list: [
          "Dates: Christmas to New Year and long weekends are the most expensive weeks; mid-January to February outside holidays is better value.",
          "Heating: hotels and houseboats with central heating or reliable heaters cost more and are worth it.",
          "Gulmarg nights: staying in Gulmarg itself costs more than day trips from Srinagar.",
          "Local costs paid separately: Gondola tickets, snow boots and jackets on rent, sledges, ski lessons and any 4x4 or chain charges.",
          "Group size: four or more sharing one car brings the per-person cost down sharply.",
        ],
      },
    ],
    faqs: [
      { q: "Which is the best place to see snow in Kashmir?", a: "Gulmarg. It has the most reliable snow cover, from about December to March, and the Gondola takes you higher to Apharwat. Pahalgam and Sonamarg also get heavy snow." },
      { q: "When is the first snowfall in Kashmir?", a: "The high places often get a first dusting in November. In Srinagar the first snow has come anywhere from November to January in recent years, most often in Chillai Kalan." },
      { q: "Is there snow in Kashmir in December?", a: "Yes, in Gulmarg and the higher places, usually with a good base by the second half of December. Snow in Srinagar is possible but not certain." },
      { q: "How do I check if it is snowing in Kashmir today?", a: "Check the India Meteorological Department's Srinagar forecasts, the Jammu and Kashmir traffic police road advisories, and ask your driver or hotel." },
      { q: "How many days are enough for a snow trip to Kashmir?", a: "Four to six nights: Srinagar, one or two nights in Gulmarg, and ideally Pahalgam, with a buffer day for snow delays." },
    ],
  },
};
