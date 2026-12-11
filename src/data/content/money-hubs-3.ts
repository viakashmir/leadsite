import type { GuideContent } from "@/lib/locations";

// Kashmir package page: transactional searches from the 2026-12-11 keyword
// study that the live page answered only in passing ("cheapest Kashmir
// package", "kashmir houseboat price", "kashmir with vaishno devi package",
// "car rent srinagar"). Added on top of the live copy; no prices quoted.

export const MONEY_HUBS_3: Record<string, GuideContent> = {
  kashmir: {
    packages: {
      blocks: [
        {
          heading: "Cheapest Kashmir tour packages: how to pay less",
          items: [
            "Travel in the value months: November, early December (before Christmas), March and the second half of September.",
            "Base yourself in Srinagar and do Gulmarg, Sonamarg and Doodhpathri as day trips instead of paying for resort hotels.",
            "Choose a standard houseboat or a 3-star hotel; the view matters more than the category.",
            "Travel as four or more: one car and shared rooms cut the per-person cost sharply.",
            "Book flights early, or take the train to Katra and the Vande Bharat to Srinagar.",
            "Skip extras you do not need, such as Gondola Phase 2 on a cloudy day.",
            "Compare up to 3 quotes for the same itinerary and hotel category; the cheapest listed packages on this page are sorted first.",
          ],
        },
        {
          heading: "Kashmir houseboat rates: what decides the price",
          items: [
            "Category: deluxe and super deluxe boats with carved walnut interiors cost more than A, B and C category boats.",
            "Lake: Dal Lake front-row boats and quiet Nigeen Lake boats are usually priced above boats deeper in the rows.",
            "Season: Christmas to New Year, the tulip weeks and May to June are the most expensive.",
            "Meal plan: most houseboats include breakfast and dinner; check before comparing rates.",
            "Room and heating: larger rooms, attached bathrooms and central heating raise the rate.",
            "Tariffs for each category are published by the houseboat owners' association and the tourism department; ask your agent which category is quoted.",
          ],
        },
        {
          heading: "Kashmir with Vaishno Devi packages",
          body: "Vaishno Devi and Kashmir fit together because Katra is both the base for the shrine and the station for the Vande Bharat train to Srinagar. A typical plan is two nights in Katra for the darshan, the train to Srinagar, and five or six nights in Kashmir covering Srinagar, Gulmarg and Pahalgam. Register for the yatra on the Shrine Board's official site, and book helicopter tickets only there. Agents can include Katra hotels, the train and transfers in one quote.",
        },
        {
          heading: "Car rental in Srinagar for your package",
          items: [
            "Most packages include a private car with driver: a sedan for two or three, an Innova for families, a tempo traveller for groups.",
            "Self-drive cars are available in Srinagar from licensed operators; carry your licence and check insurance.",
            "In Pahalgam and Sonamarg, local sightseeing such as Aru, Betaab and Thajiwas is done by union taxis, not your package car.",
            "In winter, Gulmarg may need snow chains or a 4x4 after fresh snow.",
          ],
        },
      ],
      itineraries: [
        {
          title: "8-day Kashmir with Vaishno Devi itinerary",
          days: [
            "Arrive in Katra; register for the yatra and rest.",
            "Vaishno Devi darshan: walk, pony or helicopter to Sanjichhat.",
            "Vande Bharat train from Katra to Srinagar; evening shikara.",
            "Srinagar: Mughal gardens and a houseboat night.",
            "Gulmarg: Gondola and meadow.",
            "Drive to Pahalgam via Pampore and Awantipora.",
            "Pahalgam: Aru and Betaab valleys by union taxi.",
            "Return to Srinagar and depart.",
          ],
        },
      ],
      faqs: [
        { q: "Which is the cheapest month for a Kashmir tour package?", a: "November, early December before Christmas, and March are usually the best value. The second half of September is also good." },
        { q: "How can I get the cheapest Kashmir package?", a: "Travel in a value month, base yourself in Srinagar with day trips, choose a standard houseboat or 3-star hotel, travel as a group of four or more, and compare up to 3 quotes." },
        { q: "What is the price of a houseboat in Kashmir?", a: "It depends on the category, the lake, the season and the meal plan. Deluxe boats on Dal and Nigeen cost the most; ask your agent which category is quoted." },
        { q: "How many days do I need for Kashmir with Vaishno Devi?", a: "Seven to eight nights: two in Katra and five or six in Kashmir, using the Vande Bharat train from Katra to Srinagar." },
        { q: "Can I rent a car in Srinagar?", a: "Yes. Packages include a car with driver, and licensed operators rent self-drive cars. Union taxis are still needed for local sightseeing in Pahalgam and Sonamarg." },
      ],
    },
  },
};
