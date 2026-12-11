import type { BlogSection } from "./types";

// Depth layer 5 for the Pure Wave gap guides (2026-12-11): final top-ups so
// every page is longer than the Pure Wave page it answers. No em dashes.

type Extra = { sections?: BlogSection[]; faqs?: { q: string; a: string }[] };

export const PUREWAVE_EXTRAS_5: Record<string, Extra> = {
  "kashmir-10-day-itinerary": {
    sections: [
      {
        h: "Packing list for ten days",
        list: [
          "Layers you can add and remove: Kashmir mornings and evenings are much colder than midday in every season.",
          "A waterproof jacket for spring and the July to August showers.",
          "Comfortable walking shoes, plus waterproof boots in winter (or rent them at Tangmarg).",
          "Sunglasses, sunscreen and lip balm: the sun is strong at Gulmarg and Sonamarg.",
          "A small day bag for Gondola and valley days.",
          "Power bank: long drive days and cold weather drain phone batteries.",
          "ID for every traveller, and printed hotel vouchers in case mobile data is slow.",
        ],
      },
    ],
    faqs: [
      { q: "What should I pack for 10 days in Kashmir?", a: "Layers, a waterproof jacket, comfortable shoes, sun protection, a day bag, a power bank and ID for every traveller; heavy woollens in winter." },
    ],
  },
  "hidden-places-in-jammu-and-kashmir": {
    sections: [
      {
        h: "How to book an offbeat trip",
        p: [
          "Offbeat valleys need more planning than the classic circuit: fewer rooms, rougher roads and sometimes registration. Book through a local agent who has run trips there recently, and ask them to confirm the road status and stay a few days before you leave. Combine one or two offbeat places with familiar stops like Srinagar and Gulmarg, so the trip has both comfort and discovery. On Tavel Package, you can ask up to three local agents for a plan that includes Gurez, Lolab, Daksum or Bhaderwah and compare their quotes.",
        ],
      },
    ],
  },
  "naseem-bagh-srinagar": {
    faqs: [
      { q: "Can I take a shikara to Naseem Bagh?", a: "Not directly. A shikara can reach Hazratbal's lakeside, but Naseem Bagh is inside the campus, so most visitors come by car." },
      { q: "How much time do I need at Naseem Bagh?", a: "About 30 to 60 minutes, longer in autumn if you are photographing the chinars." },
    ],
  },
  "destination-wedding-in-kashmir": {
    faqs: [
      { q: "Can we combine a wedding and honeymoon in Kashmir?", a: "Yes. Many couples stay on after the guests leave for two nights in Gulmarg and two in Pahalgam." },
    ],
  },
  "kashmir-tour-packages-from-moradabad": {
    faqs: [
      { q: "Is Kashmir safe for families from Moradabad?", a: "The main tourist circuit of Srinagar, Gulmarg, Pahalgam and Sonamarg is visited by large numbers of families every year. Follow local advice and travel with a registered agent." },
    ],
  },
  "kashmir-tour-packages-from-mauritius": {
    sections: [
      {
        h: "Booking from Mauritius: what to ask the agent",
        list: [
          "Will someone meet us at Srinagar airport, and what happens if our connecting flight is delayed?",
          "Are the hotels heated in winter, and is breakfast and dinner included?",
          "Do you help with Gondola tickets and snow gear rental?",
          "Can you accept payment by international card or bank transfer, and in which currency?",
          "Who is our contact in Kashmir, on WhatsApp, during the trip?",
        ],
      },
    ],
  },
};
