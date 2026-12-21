// FAQ top-ups (2026-12-21) for pages that already beat their
// tdiholidayventures.com pages on words but had fewer FAQs (scoreboard
// docs/competitors/tdi-scoreboard-2026-12-21.csv). Every question is new to
// the site. No typed fares, no em dashes.

import type { PageDepthEntry } from "./index";

const q = (question: string, a: string) => ({ q: question, a });

export const FAQ_TOPUPS: Record<string, PageDepthEntry> = {
  "/tour-packages/kashmir/3-nights-4-days": {
    sections: [],
    faqs: [
      q("Can a 3 nights Kashmir trip start and end on the Vande Bharat?", "Yes. Arrive at Srinagar station from Katra by midday on day 1, and take the afternoon train back on day 4. Book train seats early, because they fill in peak weeks."),
      q("Which night of a 3 nights Kashmir trip should be on a houseboat?", "The first night is the usual choice: you land, cross to the boat by shikara and rest. If your flight out is early, keep the last night in a hotel closer to the airport road."),
      q("Is a 3 nights Kashmir trip possible in January snow?", "Yes, and it is a popular snow break. Keep Gulmarg as the main day, book a car with chains, and allow for one day being moved by snowfall."),
      q("How many hotel changes are there on a 3 nights 4 days Kashmir trip?", "Usually none or one: all three nights in Srinagar (one on a houseboat), or two in Srinagar and one in Gulmarg in winter."),
      q("Can I add Sonamarg to a 3 nights Kashmir trip?", "Only by giving it a full day in place of Gulmarg or the Srinagar day. The drive is about 2.5 hours each way."),
      q("Is a 3 nights Kashmir package good for solo travellers?", "Yes. Srinagar with a Gulmarg day suits a short solo trip, and a houseboat night is a safe, sociable stay. Shared cabs to Tangmarg keep costs down."),
    ],
  },
  "/tour-packages/kashmir/4-nights-5-days": {
    sections: [],
    faqs: [
      q("What is the usual night split on a 4 nights 5 days Kashmir trip?", "Two nights in Srinagar (one on a houseboat), one in Gulmarg or Pahalgam, and one more in Srinagar or Pahalgam, with Sonamarg or Gulmarg as day trips."),
      q("Can I start a 4 nights Kashmir trip in Pahalgam?", "Yes, if you arrive by train at Srinagar station on the south side of the city, which is closer to the Pahalgam road. End in Srinagar so the airport is close."),
      q("Is a 4 nights Kashmir trip enough with small children?", "Yes, at an easy pace with three nights in Srinagar and Gulmarg, Sonamarg or Pahalgam as single excursions. Avoid changing hotels every night."),
      q("Can a 4 nights 5 days Kashmir trip include Doodhpathri?", "Yes, by swapping Sonamarg for Doodhpathri, about 2 hours from Srinagar and quieter, with green meadows and a stream."),
      q("Which flight times suit a 4 nights 5 days Kashmir trip?", "A morning arrival and an afternoon departure give you the most usable time. With late arrivals, keep the first day to a shikara ride only."),
      q("Is a 4 nights trip enough for Kashmir in winter?", "Yes, with Gulmarg as the main snow day and a night there if you want to ski. Keep a day flexible for snowfall closing Sonamarg or the Gondola."),
      q("Can I visit the old city of Srinagar on a 4 nights trip?", "Yes. Give a half day to Hazratbal, Jamia Masjid, Khanqah-e-Moula and the markets of Zaina Kadal, usually on the first or last day."),
    ],
  },
  "/tour-packages/kashmir/5-nights-6-days": {
    sections: [],
    faqs: [
      q("Is a 5 nights Kashmir trip enough for first-time visitors?", "Yes. It is the most common first trip: Srinagar, Gulmarg, Sonamarg and two nights in Pahalgam at an unhurried pace."),
      q("Can I add Yusmarg to a 5 nights 6 days Kashmir trip?", "Yes, as a half-day trip from Srinagar about 2 hours away, usually in place of a second Srinagar sightseeing day."),
      q("Which order is best for a 5 nights Kashmir trip by flight?", "Srinagar first, with Sonamarg and Gulmarg as day trips, then two nights in Pahalgam, and back to Srinagar for the flight."),
      q("Is a 5 nights 6 days Kashmir trip comfortable for elderly parents?", "Yes, with fewer hotel changes, a comfortable car such as an Innova Crysta, ground-floor rooms and short walks. Skip Apharwat on the Gondola if anyone has heart or breathing problems."),
      q("Can I do a 5 nights Kashmir trip in July?", "Yes. The valley is green and warm. The Amarnath Yatra crowds the Pahalgam and Sonamarg roads, so leave early on those days."),
      q("Do 5 nights Kashmir packages include a shikara ride?", "Most include one shikara ride on Dal Lake. Ask how long it is and whether it is shared or private."),
    ],
  },
  "/kashmir-tourism/places-to-visit": {
    sections: [],
    faqs: [
      q("Which places in Kashmir need a permit?", "Most tourist places need only ID. Gurez, Keran, Machil and other border areas need registration or a permit, arranged through your agent or at check posts, and are generally closed to foreign nationals."),
      q("Which Kashmir places can be visited as day trips from Srinagar?", "Gulmarg, Sonamarg, Doodhpathri, Yusmarg and Pahalgam (a long day) are all done as day trips from Srinagar. Gurez and Bangus need overnight stays."),
      q("Which places in Kashmir have snow in summer?", "Thajiwas glacier above Sonamarg, Zero Point on Zoji La, Apharwat on the Gulmarg Gondola and Sinthan Top keep snow into early summer."),
      q("Which places in Kashmir are best for photography?", "Dal Lake at dawn, Pari Mahal at sunset, Betaab and Aru valleys, Gulmarg's meadow, Sonamarg along the Sindh, and the chinar gardens in late autumn."),
      q("Which places in Kashmir are close to Srinagar airport?", "Srinagar's Mughal gardens and Dal Lake are 30 to 45 minutes away. Gulmarg is about 2 hours, Sonamarg about 2.5 and Pahalgam about 3."),
      q("Which places in Kashmir have religious significance?", "Hazratbal shrine, Jamia Masjid and Khanqah-e-Moula in Srinagar, Shankaracharya temple, Kheer Bhawani at Tulmulla, Charar-e-Sharif, Martand Sun Temple and the Amarnath cave."),
      q("Which Kashmir places are good for trekking?", "Sonamarg (Kashmir Great Lakes), Aru and Lidderwat near Pahalgam, Tarsar Marsar, Gulmarg's Alpather lake and the meadows of Doodhpathri."),
      q("Which places in Kashmir are quiet and uncrowded?", "Gurez, Bangus, Yusmarg, Doodhpathri, Lolab valley, Daksum and Aharbal are much quieter than Gulmarg and Pahalgam."),
      q("What are the best places to see in Kashmir in two days?", "Srinagar's Dal Lake, Mughal gardens and old city on day one, and Gulmarg with the Gondola on day two."),
      q("Which places in south Kashmir are worth a visit?", "Pahalgam and its valleys, Kokernag and Achabal gardens, Aharbal waterfall, Daksum and Sinthan Top, and the Martand Sun Temple ruins."),
      q("Which places in north Kashmir are worth a visit?", "Gulmarg, Gurez, Bangus, Lolab valley and Wular Lake near Bandipora, one of the largest freshwater lakes in Asia."),
      q("Which places in Kashmir are wheelchair friendly?", "Parts of Nishat and Shalimar Bagh, the Boulevard along Dal Lake and some hotel areas are manageable. Meadows, Gondola stations and glaciers are hard going; ask your agent for help."),
    ],
  },
  "/kashmir-tourism/srinagar/places-to-visit/mughal-gardens": {
    sections: [
      {
        h: "Getting between the Mughal gardens",
        p: [
          "The gardens lie along the eastern shore of Dal Lake and the slopes of the Zabarwan hills. Chashme Shahi and Pari Mahal are closest to the city, Nishat Bagh is a few kilometres further along the Boulevard, and Shalimar Bagh is beyond it. A cab or auto-rickshaw moves between them in 10 to 15 minutes each. The Indira Gandhi Memorial Tulip Garden sits beside Chashme Shahi, so in spring it fits into the same loop.",
        ],
      },
    ],
    faqs: [
      q("Which Mughal garden should I see if I have only one hour?", "Nishat Bagh, the largest, with terraces down to Dal Lake. It is on the Boulevard and easy to reach."),
      q("How long should I spend at each Mughal garden?", "About an hour at Nishat and Shalimar, 30 to 45 minutes at Chashme Shahi, and 30 minutes at Pari Mahal for the view."),
      q("Can I visit the Mughal gardens by shikara?", "Nishat Bagh can be reached by shikara across Dal Lake to the ghat below the garden, though most visitors go by road."),
      q("Are the Mughal gardens good for children?", "Yes. The lawns, water channels and fountains give children space to run. Keep an eye near the channels and the terrace steps."),
      q("Is photography allowed in the Mughal gardens?", "Yes, for personal use. Drones need special permission, and pre-wedding shoots may need permission from the floriculture department."),
      q("Are there food stalls at the Mughal gardens?", "Small stalls near the gates sell snacks, tea and kahwa. Picnics on the lawns are a Srinagar tradition, but keep the gardens clean."),
      q("Which order is best for the Mughal gardens loop?", "Start at Shalimar Bagh, then Nishat Bagh, then Chashme Shahi and finish at Pari Mahal for sunset over the lake."),
      q("Do the Mughal gardens have parking?", "Yes, each garden has parking near the gate. In peak weeks it fills up around midday."),
      q("Is Pari Mahal a Mughal garden?", "Yes. Pari Mahal is a terraced garden built by Dara Shikoh in the 17th century, on the hill above Chashme Shahi."),
      q("What is the history of Shalimar Bagh?", "Shalimar Bagh was laid out by Emperor Jahangir for Empress Nur Jahan in the early 17th century, and later extended."),
      q("Are the Mughal gardens worth visiting in winter?", "Yes, for quiet and snow on the terraces after a snowfall, though the fountains are off and the trees are bare."),
    ],
  },
};
