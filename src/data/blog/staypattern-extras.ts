import type { BlogPost } from "./types";

// FAQ top-ups for posts that had good depth but fewer answers than the paired
// staypattern.com page (2026-12-23). Each question is asked on one page only.

export const STAYPATTERN_FAQ_TOPUPS: Record<string, Partial<Pick<BlogPost, "sections" | "faqs">>> = {
  "atv-ride-in-gulmarg": {
    faqs: [{ q: "Is an ATV or a snowmobile better in Gulmarg?", a: "A snowmobile on deep snow, an ATV on packed snow or dry ground. Both run with a driver or guide, and both stop when visibility is poor." }],
  },
  "camping-in-kashmir": {
    faqs: [
      { q: "Can I rent a tent in Kashmir?", a: "Yes, from trekking operators in Srinagar, Sonamarg and Pahalgam. Check the zips, poles and sleeping bag rating before you leave the shop." },
      { q: "Are campfires allowed in Kashmir?", a: "Not in forests or on meadows. Use a stove for cooking and ask the campsite whether it has a fixed fire pit." },
    ],
  },
  "paragliding-in-kashmir": {
    faqs: [{ q: "What happens if my paragliding flight in Kashmir is cancelled for wind?", a: "Operators should offer another slot or a refund. Agree on this before you pay, and book for the first half of your trip so that you have a spare day." }],
  },
  "achabal-garden-kashmir-guide": {
    faqs: [
      { q: "Can I visit Achabal, Kokernag and Verinag in one day?", a: "Yes, from Srinagar or Pahalgam with an early start. Do Achabal first, Kokernag for lunch and Verinag last, about 45 minutes to an hour at each." },
      { q: "Is Achabal garden good for children?", a: "Yes. It is flat, shaded by chinars and has running water, so keep small children away from the edges of the channels." },
      { q: "Where can I eat near Achabal garden?", a: "Small stalls and tea shops stand by the gate. Kokernag, about 15 km further, is a better lunch stop and is known for trout." },
      { q: "Is Achabal worth visiting in winter?", a: "Only if you are passing. The fountains and lawns are at their best from May to October, and in winter the trees are bare." },
    ],
  },
  "bangus-valley-kashmir-guide": {
    faqs: [
      { q: "Can I visit Bangus Valley in a day from Srinagar?", a: "It is possible but long, with most of the day in the car. A night in Handwara, or in a tent or hut near the valley, makes it enjoyable." },
      { q: "Do mobile phones work in Bangus Valley?", a: "Do not count on it. Download maps, tell your hotel your return time and carry cash." },
      { q: "Which car is needed for Bangus Valley?", a: "An SUV with good clearance. The last stretch is rough and turns muddy after rain." },
      { q: "Is Bangus Valley safe for families?", a: "In summer with a local driver, yes. It is close to the Line of Control, so carry ID, follow the checkpoints and confirm that entry is open that week." },
    ],
  },
  "sinthan-top-travel-guide": {
    faqs: [
      { q: "Is Sinthan Top open in December?", a: "No in most years. Movement on the Kishtwar to Anantnag road over Sinthan was suspended by order from 4 December 2026. It usually reopens in spring after snow clearance." },
      { q: "Can I reach Sinthan Top in a hatchback?", a: "In dry summer weather many do. After rain or late snow take a vehicle with more clearance and good tyres." },
      { q: "Is there fuel or food at Sinthan Top?", a: "No fuel and very little food. Fill the tank in Anantnag or Kokernag and carry water and snacks." },
      { q: "Can I go from Srinagar to Kishtwar over Sinthan Top?", a: "Yes when the pass is open, usually from about May to November. Check the traffic police plan, as it changes with the weather." },
    ],
  },
  "kashmir-tour-packages-from-ajmer": {
    faqs: [
      { q: "How do families from Ajmer plan a snow trip to Kashmir?", a: "Go in January or early February, fly from Jaipur through Delhi, and stay two nights in Gulmarg. Buy thermals at home and rent boots at Tangmarg." },
      { q: "Can Ajmer travellers visit Hazratbal in Srinagar?", a: "Yes. The shrine on the west bank of Dal Lake is open to visitors who dress modestly. Friday afternoons are the most crowded." },
      { q: "What honeymoon route works from Ajmer?", a: "Six nights: Srinagar two with a houseboat, Gulmarg two and Pahalgam two. April and February are the favourite months." },
      { q: "What affects the price of a Kashmir trip from Ajmer?", a: "The Jaipur to Srinagar connection, Diwali and June demand, and the number of people sharing the cab." },
      { q: "Is the train via Jammu practical from Ajmer?", a: "Yes, if you have eight days or more. Travel to Jammu Tawi, rest a night, and take the Vande Bharat to Srinagar in under five hours." },
    ],
  },
  "kashmir-tour-packages-from-aurangabad": {
    faqs: [
      { q: "Which airport is best for Kashmir from Aurangabad?", a: "Aurangabad via Delhi if the timings connect. Otherwise go to Mumbai, which has nonstop flights to Srinagar." },
      { q: "How many days should an Aurangabad family plan for Kashmir?", a: "Seven, with six nights in the valley. If you travel through Mumbai by road or train, add one more day." },
      { q: "What honeymoon plan suits couples from Aurangabad?", a: "Two nights each in Srinagar, Gulmarg and Pahalgam. February gives snow with fewer crowds than December." },
      { q: "What changes the cost of a Kashmir trip from Aurangabad?", a: "Flights in May and Diwali week, the Gulmarg hotel and the size of the car. A land-only quote makes comparison easier." },
      { q: "What will surprise travellers from Aurangabad in Kashmir?", a: "The water. After dry Marathwada, the springs, streams and lakes stand out: see Verinag, the Lidder at Pahalgam and Dal Lake at dawn." },
    ],
  },
  "kashmir-tour-packages-from-moradabad": {
    faqs: [
      { q: "Is there a train from Moradabad towards Kashmir?", a: "Yes. Moradabad is on the main line, with trains to Jammu Tawi. From there the Vande Bharat reaches Srinagar in under five hours." },
      { q: "Should Moradabad travellers fly from Delhi to Srinagar?", a: "Yes if time is short. Allow about five hours to reach Delhi airport by road, and more in winter fog." },
      { q: "What will brassware traders from Moradabad like in Srinagar?", a: "The copper market at Zaina Kadal, where samovars, trays and bowls are engraved by hand. It is an easy stop on an old city walk." },
      { q: "What is a good Kashmir honeymoon plan from Moradabad?", a: "Five or six nights with two in Gulmarg. Avoid flights early in the morning in December and January because of fog." },
    ],
  },
};
