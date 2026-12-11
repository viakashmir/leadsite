import type { BlogSection } from "./types";

// Depth layer 4 for the Pure Wave gap guides (2026-12-11): the pages that
// were still shorter than the Pure Wave page they answer. No fares or
// timetables; no em dashes.

type Extra = { sections?: BlogSection[]; faqs?: { q: string; a: string }[] };

export const PUREWAVE_EXTRAS_4: Record<string, Extra> = {
  "hidden-places-in-jammu-and-kashmir": {
    sections: [
      {
        h: "A 3-day Gurez plan",
        days: [
          "Leave Srinagar early for Bandipora and the Razdan Pass, with stops at Wular lake viewpoints. Reach Dawar by afternoon; walk by the Kishanganga in the evening.",
          "Gurez valley: Habba Khatoon peak and spring, the wooden villages of Badwan and Wanpora, and the river at Achoora. Optional drive towards Tulail if time and rules allow.",
          "Morning by the river, then drive back to Srinagar over the Razdan Pass.",
        ],
      },
      {
        h: "A 3-day south Kashmir plan",
        days: [
          "Srinagar to Achabal's Mughal spring garden, Kokernag's spring and trout farm, and on to Daksum for the night.",
          "Daksum forest walk in the morning, then the drive up to Sinthan Top for the snow and the views; back to Daksum or Kokernag.",
          "Verinag spring, the source of the Jhelum, then Aharbal waterfall via Kulgam, and back to Srinagar.",
        ],
      },
      {
        h: "A 3-day north Kashmir plan",
        days: [
          "Srinagar to Manasbal lake and Wular viewpoints, then on to Lolab valley; night in a guesthouse or tourist bungalow.",
          "Lolab: Kalaroos caves, orchards and village walks; or a rough drive to Bangus with a local operator.",
          "Back to Srinagar via Sopore's apple orchards.",
        ],
      },
      {
        h: "More about Gurez",
        p: [
          "Gurez was once a stage on the old route from Kashmir to Gilgit, and its people, the Dards, have their own language and culture. The valley is about 2,400 m high, ringed by mountains, with the Kishanganga running through it. Houses are built of logs, and the villages are spread along the river. The Habba Khatoon peak is named after the 16th-century Kashmiri poet-queen, and the spring at its foot is part of local legend.",
          "Electricity can be limited and mobile signal patchy, so most visitors enjoy a digital break. Trout fishing is possible with permits, and short walks into side valleys show how isolated life is in winter, when the pass closes and the valley is cut off for months.",
        ],
      },
      {
        h: "More about Lolab and Bangus",
        p: [
          "Lolab is an oval valley about 25 km long, with walnut, apple and rice fields, and villages tucked into forest edges. The Kalaroos caves and the springs are the local sights, but the real draw is rural Kashmir without the tourist trade. Bangus, higher up in the mountains above Kupwara, is a grassland of streams and herds, where Gujjar and Bakarwal families camp in summer. It has little infrastructure, so it suits a camping trip with an operator.",
        ],
      },
      {
        h: "More about Daksum and Sinthan Top",
        p: [
          "Daksum, at around 2,400 m in the Bringi valley, is a forest of pine and fir with a stream running through it and a tourist bungalow among the trees. It is a peaceful place to stay a night and walk. Sinthan Top, further up at around 3,700 m, is the pass on the road to Kishtwar; it keeps snow into early summer and gives wide views of the Pir Panjal. The road is usually open from about May to October and can close suddenly after snow.",
        ],
      },
      {
        h: "More about Bhaderwah",
        p: [
          "Bhaderwah, in Doda district, sits in a green valley at around 1,600 m with meadows and forests rising around it. Guptganga temple, the Vasuki Nag temple, and the meadows on the way to the Padri pass are the main sights. The Kailash Yatra to Kailash Kund in summer and the local Mela Patt festival show the valley's culture. It is cooler than Jammu in summer and has snow in winter.",
        ],
      },
      {
        h: "More about Sanasar and Patnitop",
        p: [
          "Patnitop, at about 2,000 m, has pine forests, viewpoints and hotels, and is a common stop on the old Jammu to Srinagar road. Since the Chenani to Nashri tunnel opened, the main traffic bypasses it, which has made it quieter. Sanasar, about 20 km away, is a cup-shaped meadow with a small lake, popular for paragliding and short walks. In winter, both get snow, making them the easiest snow trip from Jammu.",
        ],
      },
      {
        h: "Rules for foreign nationals in offbeat areas",
        p: [
          "Foreign nationals can visit most of Jammu and Kashmir, including Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri and the south Kashmir valleys, with their Indian visa. Areas close to the Line of Control, such as parts of Gurez, Keran, Teetwal and some valleys in Kupwara and Kishtwar, may need prior permission or be closed to foreigners. Rules change, so check with the J&K Tourism department or a registered agent before planning these areas.",
        ],
      },
    ],
    faqs: [
      { q: "How many days do I need for Gurez?", a: "At least three days from Srinagar: a day to drive in, a full day in the valley and a day to drive back." },
      { q: "Can foreigners visit Gurez?", a: "Parts of Gurez near the Line of Control may need prior permission or be closed to foreigners. Check current rules first." },
      { q: "What is Sinthan Top?", a: "A high pass at around 3,700 m on the road from Daksum to Kishtwar, open roughly from May to October." },
    ],
  },

  "kashmir-10-day-itinerary": {
    sections: [
      {
        h: "Where to stay on a 10-day plan",
        list: [
          "Srinagar: a houseboat on Dal or Nigeen for one or two nights, and a hotel on the Boulevard, Rajbagh or near Nishat for the rest.",
          "Gulmarg: hotels around the main meadow and near the Gondola base; book early for winter.",
          "Pahalgam: riverside hotels on the Lidder for the sound of the water; quieter options towards Aru road.",
          "Sonamarg: hotels and camps along the Sindh river; simpler than Gulmarg or Pahalgam.",
        ],
      },
      {
        h: "Is a 10-day trip worth it over 7 days?",
        p: [
          "Seven days covers the famous places with some day trips. Ten days adds overnight stays in the mountains, one quieter valley and a spare day for weather. If you have the leave, the extra three days change the trip from a tour into a holiday, especially in winter, when roads can close for a day after snow.",
        ],
      },
    ],
  },

  "naseem-bagh-srinagar": {
    sections: [
      {
        h: "A full Srinagar garden day with Naseem Bagh",
        days: [
          "Start at Naseem Bagh and Hazratbal in the morning light.",
          "Drive along the northern shore to Shalimar Bagh.",
          "Nishat Bagh, ten minutes away, for its twelve terraces.",
          "Lunch near the Boulevard.",
          "Chashme Shahi and Pari Mahal in the afternoon, staying for sunset over the lake.",
        ],
      },
      {
        h: "Getting around Srinagar's gardens",
        p: [
          "The gardens are spread around Dal Lake, so a car or cab for the day is the easiest way to see them. Auto-rickshaws are available for short hops. A shikara can take you to some lakeside points, but not to Naseem Bagh or the hillside gardens. Allow about 30 to 45 minutes in each formal garden, and longer in Naseem Bagh if you are photographing the chinars.",
        ],
      },
    ],
  },

  "destination-wedding-in-kashmir": {
    sections: [
      {
        h: "Choosing a planner for a Kashmir wedding",
        list: [
          "Experience with weddings in Kashmir specifically, with references.",
          "Relationships with venues, wazas and local decorators.",
          "A clear contract with inclusions, payment schedule and cancellation terms.",
          "A plan for weather, power backup and guest movement.",
          "Someone on the ground in Srinagar for the whole event.",
        ],
      },
    ],
  },

  "kashmir-tour-packages-from-moradabad": {
    sections: [
      {
        h: "Family trips from Moradabad: what works best",
        p: [
          "Families from Moradabad usually travel in the summer holidays or around Dussehra. For a family with children and grandparents, choose three nights in Srinagar with day trips to Gulmarg and Sonamarg, then two nights in Pahalgam, so the family changes hotels only twice. Ask for an Innova for six people, and add pony rides in Pahalgam and the Gondola Phase 1 in Gulmarg, which children and elders both enjoy.",
        ],
      },
    ],
  },

  "kashmir-tour-packages-from-rishikesh": {
    sections: [
      {
        h: "Group and solo travel from Rishikesh",
        p: [
          "Rishikesh draws many solo travellers and backpackers. For a solo trip to Kashmir, a houseboat in Srinagar is a sociable base, and shared taxis run from Srinagar to Gulmarg, Pahalgam and Sonamarg for budget travellers. Groups of friends from Rishikesh often combine Kashmir with rafting on the Sindh in Sonamarg or the Lidder in Pahalgam in summer, with registered operators.",
        ],
      },
    ],
  },

  "kashmir-tour-packages-from-mauritius": {
    sections: [
      {
        h: "Planning a family trip from Mauritius",
        p: [
          "Families from Mauritius often travel during the school holidays. For Kashmir, the Mauritian end-of-year holidays fall in the Kashmir winter, which is the time to see snow; the mid-year holidays fall in the Kashmir summer, when meadows are green and every road is open. With children, choose fewer hotel changes, ask for heated rooms in winter, and keep the first day light after the long journey.",
        ],
      },
    ],
  },

  "film-shooting-in-kashmir": {
    sections: [
      {
        h: "Best light by location",
        list: [
          "Dal Lake: sunrise from the Boulevard and sunset from Pari Mahal.",
          "Gulmarg: mid-morning for snow scenes, before afternoon clouds.",
          "Pahalgam valleys: early morning light through the pines.",
          "Old city: late afternoon when the lanes catch warm side light.",
        ],
      },
    ],
  },

  "kashmir-tour-packages-from-ajmer": {
    sections: [
      {
        h: "Family trips from Ajmer",
        p: [
          "Families from Ajmer usually travel in May and June. Ask for a family room or two connecting rooms, and an Innova for comfort on long drives. Children enjoy the shikara, the Gondola and pony rides; grandparents do best with Phase 1 of the Gondola and a slower pace in Pahalgam.",
        ],
      },
    ],
  },
};
