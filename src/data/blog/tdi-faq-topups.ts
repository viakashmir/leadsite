import type { BlogPost } from "./types";

// FAQ top-ups (2026-12-21) for blog posts that already beat their
// tdiholidayventures.com pages on words but had fewer FAQs (scoreboard
// docs/competitors/tdi-scoreboard-2026-12-21.csv). Every question is new to
// the site. No typed fares, no em dashes.

type Faqs = Partial<Pick<BlogPost, "sections" | "faqs">>;
const q = (question: string, a: string) => ({ q: question, a });

export const TDI_FAQ_TOPUPS: Record<string, Faqs> = {
  "srinagar-houseboat-guide": {
    faqs: [
      q("What is the difference between a houseboat and a boathouse in Srinagar?", "Nothing: both words describe the same moored wooden boats on Dal Lake, Nigeen Lake and the Jhelum. 'Houseboat' is the usual term; 'boathouse' is how many travellers search for them."),
      q("How do I get my luggage onto a Dal Lake houseboat?", "The houseboat's shikara collects you and your bags at the ghat on the Boulevard and carries everything across. Keep a small bag for the first night handy, because large suitcases go into the boat's storage."),
      q("Can I leave the houseboat late at night?", "Yes, but you need the houseboat's shikara to reach the shore, so tell the staff your plans in advance. On Nigeen and the Jhelum some boats connect to land by a walkway, which is easier late in the evening."),
      q("Are houseboats in Srinagar graded or classified?", "Yes. Houseboats are registered with the J&K tourism department and graded into categories such as deluxe and A class. Ask for the boat's name and category before you pay, and check that the photos match."),
      q("Does every bedroom on a Srinagar houseboat have its own bathroom?", "Most deluxe and higher category boats have an attached bathroom for each bedroom, with hot water. Simpler boats may have fewer bathrooms or limited hot water hours, so ask before booking."),
      q("Is a Jhelum river houseboat a good choice?", "River houseboats on the Jhelum are simpler and usually cheaper than Dal Lake boats, with land access and a quieter setting near the old city. They suit travellers who want the experience without the lake bustle."),
      q("Can I book a houseboat for one night only?", "Yes. One night is the most common stay, often the first night of a Kashmir trip. Some owners prefer two nights in peak weeks, so ask when you book."),
    ],
  },
  "srinagar-to-gulmarg-taxi": {
    faqs: [
      q("Does the Srinagar to Gulmarg taxi wait while I ride the Gondola?", "Yes, on a day-trip booking the driver parks in Gulmarg and waits until you are ready to return. Agree the waiting hours in advance, especially if you plan to ski or ride both Gondola phases."),
      q("Is there a checkpoint between Tangmarg and Gulmarg?", "Yes. Police check vehicles at Tangmarg, and after fresh snow they allow only 4x4s or cars with chains on the last stretch. Your driver handles it; keep your ID handy."),
      q("Can I combine Gulmarg with Srinagar sightseeing on the same day?", "Only lightly. After a full Gulmarg day you are back in Srinagar by late afternoon, which leaves time for a sunset shikara but not for the Mughal gardens loop."),
      q("Which side of the car gives the best views on the Gulmarg road?", "The last 13 km from Tangmarg climbs through pine forest with hairpin bends; views open on both sides near the top. The approach from Srinagar is flat farmland, so seats matter little until Tangmarg."),
      q("Can I hire a Gulmarg taxi from Srinagar airport directly?", "Yes. Many visitors land in the morning and drive straight to Gulmarg, about 2 hours, if they plan a night there. Ask your cab to meet you at arrivals."),
      q("Is a Thar or Scorpio better than an Innova for Gulmarg?", "In deep snow a 4x4 like a Scorpio or Thar handles the last stretch more reliably. An Innova with chains is usually fine and more comfortable for families. In summer any car is fine."),
      q("Do Srinagar taxis carry snow chains in winter?", "Many do from December to February, but not all. Ask when you book, because without chains you may have to switch to a local 4x4 at Tangmarg after snowfall."),
      q("Is the Srinagar to Gulmarg road safe at night?", "It is a well-used road, but after dark in winter the hairpin bends freeze and police may stop traffic. Plan to be below Tangmarg before sunset from December to March."),
    ],
  },
  "srinagar-to-pahalgam-taxi": {
    faqs: [
      q("Where is the Pahalgam taxi union stand?", "In the centre of Pahalgam town near the main market, where the union's rate board for Aru, Betaab and Chandanwari is displayed. Your hotel can also call a union cab to the door."),
      q("Can I keep my Srinagar taxi in Pahalgam for two nights?", "Yes. The driver stays in Pahalgam and drives you back to Srinagar or the airport at the end. Agree the driver's night charges in advance; local sightseeing still uses union cabs."),
      q("Which stops on the Pahalgam road are best for children?", "The cricket bat workshops at Sangam and Bijbehara, the saffron fields at Pampore in late autumn, and a riverside tea stop on the Lidder are the favourites. Keep the Awantipora ruins short for small children."),
      q("Is the Srinagar to Pahalgam road open in winter?", "Usually yes, as far as Pahalgam town. Snow can slow the last stretch, and Chandanwari beyond the town often closes after heavy snowfall."),
      q("Can I book a Srinagar to Pahalgam one-way drop?", "Yes. One-way drops are common for travellers who continue from Pahalgam to the airport later. Agree whether the price includes the driver's return trip."),
      q("How do I go from Pahalgam to Srinagar airport?", "By your Srinagar cab or a pre-booked taxi, about 3 hours plus the airport security queue. Leave Pahalgam by early morning for afternoon flights."),
      q("Is there a taxi from Jammu to Pahalgam?", "Yes, Jammu to Pahalgam is about 7 to 8 hours via the Jawahar Tunnel and Anantnag. Many travellers break the journey or fly to Srinagar instead."),
      q("Do union taxis in Pahalgam take cards?", "Rarely. Carry cash for union taxis, ponies and tea stalls in Pahalgam."),
      q("What vehicle do Pahalgam union taxis use?", "Mostly Tavera, Sumo, Innova and similar SUVs suited to the valley roads. Larger groups can hire two vehicles."),
      q("Can I stop at Martand and Mattan on the way to Pahalgam?", "Yes, it is a short detour from Anantnag. Martand Sun Temple ruins and Mattan's springs add about an hour."),
      q("Is a sedan fine for the Srinagar to Pahalgam drive?", "Yes, the road is paved all the way. A larger car helps with luggage and comfort on the longer drive."),
    ],
  },
  "srinagar-to-sonamarg-taxi": {
    faqs: [
      q("Where do Sonamarg union taxis leave from?", "From the stand in Sonamarg near the market and parking area. Rates for Zero Point and Fish Point are shown on the union's board."),
      q("Can I go from Sonamarg to Kargil in my Srinagar taxi?", "Yes, Srinagar taxis can continue over Zoji La to Kargil and Leh when the road is open, usually from April or May to November. Agree this when you book."),
      q("Is the Sonamarg road safe for elderly travellers?", "Yes. The road along the Sindh is paved and gentle. The glacier walk and Zero Point trip are the harder parts; ponies or union cabs make them easier."),
      q("Can I visit Naranag on the way to Sonamarg?", "Yes. Naranag temple ruins lie about 10 km off the road at Kangan, a scenic detour of an hour or two."),
      q("How early should I leave Srinagar for Sonamarg?", "By 8 am, so you reach by about 10.30 and have time for Thajiwas and a relaxed lunch before heading back."),
      q("Do I need a 4x4 for Sonamarg in winter?", "Often, after fresh snow. The road is cleared to Sonamarg, but chains or a 4x4 make the last stretch safer."),
      q("Is Sonamarg worth it if Zero Point is closed?", "Yes. Thajiwas glacier, the meadows and the Sindh river make a full day even without Zero Point."),
      q("Can I see the Amarnath base camp from Sonamarg?", "Baltal, the base camp for the northern Amarnath route, lies about 15 km beyond Sonamarg. Access depends on the Yatra season and security."),
    ],
  },
};
