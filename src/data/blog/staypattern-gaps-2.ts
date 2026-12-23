import type { BlogPost } from "./types";

// Competitor gap work, batch 2 (2026-12-23): two trips kashmirtravels.in sells
// on their own pages and we only mentioned in passing, plus additions to posts
// that were shorter or had fewer answers than the paired staypattern.com page.
// Train times: December 2026 timetable. No typed fares, no em dashes.

const DATE = "2026-12-23";

export const STAYPATTERN_GAPS_2: BlogPost[] = [
  {
    slug: "kashmir-vande-bharat-tour-from-jammu",
    title: "Kashmir Tour by Vande Bharat from Jammu: 5 to 7 Day Plan",
    description: "Plan a Kashmir tour by Vande Bharat from Jammu Tawi: which train to take, 5, 6 and 7 day itineraries, what a rail package should include and what costs extra.",
    category: "Itineraries",
    destination: "kashmir",
    city: "jammu",
    date: DATE,
    intro:
      "A Kashmir tour by Vande Bharat starts at Jammu Tawi, reaches Srinagar in under five hours, and continues by private cab to Gulmarg and Pahalgam. Six days is the best length: one for the train up, four in the valley and one for the train back. Three trains run each way on most days. The 10.30 am train from Jammu suits people arriving on overnight trains, and the 2 pm or 4 pm train from Srinagar suits the return. Book the train first and the hotels second, because seats sell out before rooms do.",
    sections: [
      {
        h: "Which Vande Bharat should you take from Jammu?",
        list: [
          "26401 at 6.20 am, arrives 11.10 am: best if you slept in Jammu. Gives a full afternoon in Srinagar. Not on Tuesday.",
          "26407 at 10.30 am, arrives 3.10 pm: best after an overnight train. Time for a sunset shikara in summer. Not on Wednesday.",
          "26403 at 1.20 pm, arrives 6.05 pm: best after a morning flight to Jammu. You arrive after dark in winter. Not on Wednesday.",
        ],
        p: ["If your travel day is a Wednesday, only the 6.20 am train runs from Jammu. Timings are from the December 2026 timetable, so confirm them on IRCTC or NTES."],
      },
      {
        h: "5 day Kashmir plan by train",
        days: [
          "Jammu Tawi to Srinagar by Vande Bharat. Shikara ride, night in a houseboat or lake hotel.",
          "Srinagar to Gulmarg, about 50 km. Gondola and meadow walk. Night in Gulmarg.",
          "Gulmarg to Pahalgam, about 140 km, 4 to 5 hours. Evening by the Lidder river.",
          "Aru and Betaab Valley by local taxi, then drive to Srinagar by evening.",
          "Mughal gardens in the morning, then the 2 pm or 4 pm train to Jammu Tawi.",
        ],
      },
      {
        h: "6 day Kashmir plan by train",
        days: [
          "Jammu Tawi to Srinagar by train. Rest and a short walk on the Boulevard.",
          "Srinagar: Shankaracharya temple, Nishat and Shalimar gardens, old city and a shikara ride.",
          "Drive to Gulmarg. Gondola Phase 1, night in Gulmarg.",
          "Drive to Pahalgam with a stop for saffron and dry fruit at Pampore.",
          "Aru, Betaab Valley and Chandanwari by union taxi. Return to Srinagar for the night.",
          "Train to Jammu Tawi and your onward journey.",
        ],
      },
      {
        h: "7 day plan with Vaishno Devi",
        days: [
          "Reach Katra, collect the yatra registration card and rest.",
          "Vaishno Devi darshan. Night in Katra.",
          "Board at Katra for Srinagar, about 3 hours. Shikara in the evening.",
          "Day in Gulmarg, night there or in Srinagar.",
          "Drive to Pahalgam and stay the night.",
          "Pahalgam valleys, then back to Srinagar.",
          "Train from Srinagar to Katra or Jammu Tawi.",
        ],
      },
      {
        h: "What should a rail package to Kashmir include?",
        list: [
          "Pick-up at Srinagar station by a named driver with the train number.",
          "Hotels with breakfast and dinner, and heating in winter.",
          "One private vehicle for the whole valley section.",
          "Drop at Srinagar station an hour before departure.",
          "A written plan for a cancelled or missed train.",
          "Clear wording on who books the train tickets and on whose IRCTC account.",
        ],
      },
      {
        h: "What is usually not included",
        list: [
          "Train tickets, unless the quote says so.",
          "The train to Jammu from your own city.",
          "Lunches, Gondola tickets and garden entries.",
          "Union taxis for Aru, Betaab and Chandanwari in Pahalgam.",
          "Pony rides, sledges, ski hire and snow chains.",
        ],
      },
      {
        h: "What will you see from the train?",
        p: [
          "After Katra the line crosses the Anji Khad bridge, India's first cable-stayed railway bridge, then the Chenab bridge, the highest railway arch bridge in the world at 359 m above the river. Each lasts about a minute. Most of the next stretch to Banihal is in tunnels, so do not expect a window view all the way. Past Banihal you come out into the wide Kashmir valley, with orchards, poplars and snow on the Pir Panjal behind you.",
        ],
      },
      {
        h: "Train or flight for a short Kashmir trip?",
        p: [
          "Choose the train if you live within one night of Jammu, for example in Delhi, Punjab, Haryana, Himachal, Uttar Pradesh or Rajasthan, or if you are adding Vaishno Devi. Choose a flight if you live in the south, west or east, or have fewer than five days. In winter the train up and flight down is a good mix, as long as the flight is not on your last free day.",
        ],
      },
      {
        h: "Booking the train without mistakes",
        list: [
          "Book the Vande Bharat as soon as it opens for your date. Seats from Jammu for the first six running days of 26407 were gone within 12 hours.",
          "Choose New Srinagar or SINA as the destination, not Banihal or Baramulla.",
          "Leave at least three hours after a long-distance train at Jammu, and more in the fog months.",
          "Carry the original photo ID used for the ticket.",
          "Avoid Tuesday and Wednesday travel if you need a choice of trains.",
        ],
      },
    ],
    faqs: [
      { q: "How many days are needed for a Kashmir tour by Vande Bharat?", a: "Six days from Jammu is comfortable. Five works if you skip a full day in Srinagar, and seven lets you add Vaishno Devi." },
      { q: "Does a Vande Bharat Kashmir package include train tickets?", a: "Only if the quote says so. Many agents sell the hotels and cab, and ask you to book seats on IRCTC in your own name." },
      { q: "Can I board the Kashmir Vande Bharat at Katra?", a: "Yes. All three trains stop at Katra, and the ride to Srinagar takes about 3 hours." },
      { q: "Is the Vande Bharat to Srinagar running in winter?", a: "Yes. The trains are built for cold conditions with heated coaches, and most of the mountain section is in tunnels. Heavy snow can still cause delays." },
      { q: "What if my train to Jammu is late and I miss the Vande Bharat?", a: "On separate tickets the railway does not move you to the next train. Take a later Vande Bharat if seats are left, or stay the night in Jammu. This is why a three hour gap matters." },
      { q: "Can we use the Vande Bharat for a honeymoon trip to Kashmir?", a: "Yes. It is comfortable and scenic near the Chenab bridge. Take the 6.20 am or 10.30 am train so that the first evening is free on Dal Lake." },
      { q: "Is the train good for senior citizens going to Kashmir?", a: "Yes. It avoids 6 to 8 hours on the highway. Ask for porter help at Jammu Tawi and a car waiting at Srinagar station." },
      { q: "Which classes does the Kashmir Vande Bharat have?", a: "AC Chair Car and Executive Chair Car. There are no sleeper berths, as the full run is under five hours." },
      { q: "Can a group of 20 travel to Kashmir by Vande Bharat?", a: "Yes, but plan early, because one ticket covers a limited number of passengers and seats together go first. Two tempo travellers or a mini bus can meet the group at Srinagar." },
      { q: "Can I return from Srinagar to Delhi the same night by train?", a: "You can reach Jammu Tawi by 6.50 pm on the 2 pm train and take an overnight train to Delhi. The 4 pm train arrives at 8.40 pm, which leaves less room for delay." },
      { q: "Is Pahalgam closer to Anantnag station than Srinagar station?", a: "Yes, but the Vande Bharat does not stop at Anantnag. Get down at Srinagar and drive about 90 km, or change to a local train if you travel light." },
    ],
  },
  {
    slug: "amritsar-vaishno-devi-kashmir-tour",
    title: "Amritsar, Vaishno Devi and Kashmir Tour: 8 to 10 Day Plan",
    description: "Combine the Golden Temple, Vaishno Devi and Kashmir in 8 to 10 days: day-by-day route, trains between Amritsar, Katra and Srinagar, and what to book first.",
    category: "Pilgrimage",
    destination: "kashmir",
    city: "katra",
    date: DATE,
    intro:
      "Amritsar, Vaishno Devi and Kashmir fit into one trip of nine days: one night in Amritsar, two in Katra and five in the valley. Travel north in that order and fly home from Srinagar, so you never repeat a road. Amritsar to Katra or Jammu takes about 5 to 6 hours by train, and Katra to Srinagar about 3 hours by Vande Bharat. Do the yatra before Kashmir, because the climb is the hardest day and the valley is the place to rest after it.",
    sections: [
      {
        h: "9 day Golden Temple, Vaishno Devi and Kashmir tour itinerary",
        days: [
          "Arrive in Amritsar. Golden Temple in the evening, when the palki ceremony takes place. Night in Amritsar.",
          "Jallianwala Bagh in the morning, then train or cab to Katra. Collect the yatra card and sleep early.",
          "Vaishno Devi darshan. Start before sunrise in summer and after breakfast in winter. Night in Katra.",
          "Vande Bharat from Katra to Srinagar. Evening shikara ride and a houseboat night.",
          "Srinagar: Shankaracharya temple, Mughal gardens and the old city.",
          "Drive to Gulmarg for the Gondola. Night in Gulmarg.",
          "Drive to Pahalgam through Pampore and Awantipora.",
          "Aru, Betaab Valley and Chandanwari. Return to Srinagar, with Kheer Bhawani on another free morning if you wish.",
          "Fly home from Srinagar.",
        ],
      },
      {
        h: "How to shorten it to 8 days or stretch it to 10",
        list: [
          "8 days: visit Gulmarg as a day trip from Srinagar and drop one hotel change.",
          "10 days: add Sonamarg as a day trip, or the border ceremony at Attari on the Amritsar day.",
          "Do not cut the second Katra night. If queues are long, you may come down after midnight.",
        ],
      },
      {
        h: "Getting between the three places",
        list: [
          "Amritsar to Jammu Tawi: 5 to 6 hours by train. Katra is about 50 km further.",
          "Amritsar to Katra by road: about 220 km, 5 hours through Pathankot.",
          "Katra to Srinagar by Vande Bharat: about 3 hours, three trains on most days.",
          "Katra to Srinagar by road: 6 to 8 hours, more if Ramban is slow.",
          "Srinagar to your city: fly nonstop or through Delhi.",
        ],
      },
      {
        h: "What to book first",
        days: [
          "The Vaishno Devi helicopter or battery car, if you need one, on the shrine board's official site only.",
          "The Katra to Srinagar train seats on IRCTC.",
          "The flight home from Srinagar.",
          "Hotels in Katra and Kashmir, with a clause for a delayed darshan.",
          "The Kashmir cab. Ask for a pick-up at Srinagar station.",
        ],
      },
      {
        h: "Best time for this circuit",
        list: [
          "March and April: pleasant in all three places, with tulips in Srinagar. Navratri brings long queues at Katra.",
          "May and June: hot in Amritsar and Jammu, ideal in Kashmir. Climb at night or early morning.",
          "July and August: rain can stop the yatra and the highway for hours. Keep a spare day.",
          "September to November: the most balanced time, except during autumn Navratri and Diwali.",
          "December to February: snow in Kashmir and cold at the Bhawan. Fog delays trains around Amritsar.",
        ],
      },
      {
        h: "Travelling with parents and grandparents",
        p: [
          "Use the helicopter to Sanjichhat or the battery car on the new track for part of the climb, and keep the next day light. A pony or palki is available from Banganga. In Kashmir, choose hotels with a lift, skip Gondola Phase 2 and stay two nights at a stop where you can.",
        ],
      },
      {
        h: "Food on the route",
        p: [
          "Katra is vegetarian throughout, and alcohol is not sold there. Amritsar has kulcha, chole and the langar at the Golden Temple. Srinagar has pure vegetarian restaurants near Dalgate and the Boulevard. Tell every hotel about Jain or no onion, no garlic meals when you book, not on arrival.",
        ],
      },
      {
        h: "What a combined package should state clearly",
        list: [
          "One vehicle throughout, or separate cars in Punjab, Jammu and Kashmir.",
          "Who buys the train tickets and what happens if they are waitlisted.",
          "That Vaishno Devi registration is free, and that helicopter tickets are extra.",
          "Names of the hotels in Katra and how far they are from the Banganga gate.",
          "The cost of an extra night if the yatra or the highway is stopped.",
        ],
      },
      {
        h: "Etiquette at the shrines",
        list: [
          "Golden Temple: cover your head, remove shoes and wash your feet at the entrance. Scarves are free at the gate.",
          "Vaishno Devi: phones, belts and leather items go into the locker before the Bhawan.",
          "Hazratbal and Kheer Bhawani in Srinagar: dress modestly and ask before taking photographs.",
        ],
      },
    ],
    faqs: [
      { q: "How many days are needed for Amritsar, Vaishno Devi and Kashmir?", a: "Nine days is comfortable. Eight is possible with Gulmarg as a day trip, and ten lets you add Sonamarg." },
      { q: "Which comes first on this route, Vaishno Devi or Kashmir?", a: "Vaishno Devi. The climb is tiring and its timing is uncertain, so put it early and rest in Kashmir afterwards." },
      { q: "Is there a direct train from Amritsar to Srinagar?", a: "No. Take a train to Jammu Tawi or Katra, then the Vande Bharat to Srinagar." },
      { q: "Can I do the whole circuit by car from Amritsar?", a: "Yes, but the Katra to Srinagar stretch can lose hours at Ramban. Many families send the car back from Katra, take the train and hire a cab in Srinagar." },
      { q: "Can we see the Attari border ceremony on this trip?", a: "Yes, with an extra half day in Amritsar. It takes place in the late afternoon. Check timings and entry rules that week, as they change with security." },
      { q: "Is Vaishno Devi registration needed in advance?", a: "Yes. Every pilgrim needs the free yatra registration card. Register online on the shrine board's site or at the counters in Katra." },
      { q: "Is this circuit suitable for a honeymoon?", a: "Yes for couples who want blessings first. Give Kashmir at least five of the nine days, with two nights in Gulmarg." },
      { q: "Where should I end the trip?", a: "Srinagar, with a flight home. If fog or snow cancels it, the Vande Bharat to Jammu is the backup." },
      { q: "Can children do the Vaishno Devi walk?", a: "Many do. It is about 13 km each way on a paved path. For children under eight, plan a pony, a pram on the new track or the helicopter." },
      { q: "Can we add Shiv Khori to the plan?", a: "Yes. It is about 80 km from Katra and takes most of a day, so add one more night in Katra." },
      { q: "What should we pack for all three places?", a: "Light clothes for Amritsar and Katra from April to October, walking shoes with grip, a head cover, and a jacket for Gulmarg in any month. From November to March add thermals." },
    ],
  },
];

export const STAYPATTERN_ADDITIONS: Record<string, Partial<Pick<BlogPost, "sections" | "faqs">>> = {
  "kashmir-by-train-from-delhi": {
    sections: [
      { h: "Which connection to choose from Delhi", list: [
        "Overnight train to Jammu Tawi, then 26407 at 10.30 am: you reach Srinagar at 3.10 pm the day after you leave Delhi. Not on Wednesday.",
        "Morning Vande Bharat from New Delhi to Katra, night in Katra, then the 8.05 am or 12.10 pm departure: the calmest plan, and it allows a Vaishno Devi stop.",
        "Overnight train to Katra, then 26403 at 2.50 pm: a wide safety margin after a late train. Arrives 6.05 pm.",
        "Return by 26402 at 2 pm, then an overnight train from Jammu Tawi: you are in Delhi the next morning.",
      ], p: ["Avoid any plan with under three hours between the two trains. In December and January, when fog slows trains across the northern plains, five hours is safer."] },
      { h: "What happens if the first train is late?", p: ["If the two legs are separate tickets, the railway owes you nothing for the missed Vande Bharat. Check the live position of your train on NTES when you wake up. If you are clearly going to miss the connection, look at once for seats on the next departure of the day and cancel the old ticket before its chart is prepared, so that you get back whatever the rules allow."] },
    ],
    faqs: [
      { q: "Should I change trains at Jammu Tawi or Katra for Srinagar?", a: "Jammu Tawi if your long-distance train ends there, since all three Vande Bharats start from it. Katra if you want to visit Vaishno Devi." },
    ],
  },
  "jammu-to-srinagar-taxi": {
    sections: [
      { h: "Taxi and train together: a mixed plan", p: ["Many families now split the route. They take the train up, when everyone is tired from the first journey, and a taxi down with a night in Patnitop. You see the highway once, in daylight, and lose only half a day. If you do this, book the taxi one way from Srinagar and ask about the driver's return charge before you agree, because it is usually built into the price."] },
    ],
  },
  "drung-waterfall-kashmir-guide": {
    sections: [
      { h: "How to tell if Drung is frozen this week", p: ["Look at the night temperature in Tangmarg or Gulmarg for the last seven days. After five or six nights well below zero, icicles thicken into columns. Two sunny days above zero are enough to thin them. Ask your driver for a photograph taken that day, as pictures online are often from another year."] },
      { h: "A half-day plan for Drung", days: [
        "Leave Srinagar at 8.30 am and reach Tangmarg by about 10 am.",
        "Rent boots at Tangmarg and turn off for Drung, a few kilometres from the main road.",
        "Spend 45 minutes to an hour at the fall while the light is on the ice.",
        "Have tea or lunch at Tangmarg, then go up to Gulmarg or return to the city.",
      ] },
      { h: "Drung with children and older parents", p: ["The last part is a short walk that turns to ice in January. Children manage with boots and a hand to hold. Older parents can enjoy the view from the near side without going down to the stream. Do not let anyone stand under the icicles, since pieces break off without warning when the sun reaches them, and do not walk on the frozen stream."] },
      { h: "Photography at the frozen fall", list: [
        "Best light: 10 am to noon, when the sun reaches the ice.",
        "Set exposure a little brighter than the camera suggests, or the ice turns grey.",
        "Carry the phone in an inside pocket, because cold drains the battery.",
        "Stand to the side of the fall to show its height with a person in the frame.",
      ] },
      { h: "Drung or Gulmarg if you have only one day?", p: ["Gulmarg. It has the meadow, the Gondola and dependable snow. Drung is worth the extra hour in January and early February, when it is frozen, or when the Gulmarg road is closed and you are waiting at Tangmarg."] },
    ],
    faqs: [
      { q: "Do I need snow chains to reach Drung?", a: "Usually not, as it is below the steep Gulmarg road. After fresh snow the side road can be slippery, so ask your driver that morning." },
      { q: "Can I climb the frozen Drung waterfall?", a: "Not without ice climbing gear and a trained guide. The ice is uneven and breaks as it warms." },
      { q: "How much time is enough at Drung waterfall?", a: "About an hour, plus the short detour from Tangmarg." },
      { q: "Is there food near Drung waterfall?", a: "Small stalls sell tea, Maggi and kahwa in season. For a proper meal stop at Tangmarg." },
    ],
  },
  "kashmir-for-international-travellers": {
    sections: [
      { h: "Where foreigners can and cannot go", list: [
        "Open without a special permit: Srinagar, Gulmarg, Pahalgam, Sonamarg and the usual day trips.",
        "Ask before you plan: Gurez, Keran, Teetwal and other areas close to the Line of Control. Rules for foreign nationals are stricter than for Indians and change with security.",
        "Leh and Kargil are in Ladakh, a separate territory, where foreigners need a permit for places such as Pangong and Nubra.",
        "Trekking routes: go with a registered local operator who informs the authorities.",
      ] },
      { h: "Phones: roaming, SIMs and satellite devices", p: ["International roaming and prepaid Indian SIMs bought in other states often do not work in Jammu and Kashmir. The practical answer is hotel Wi-Fi, a postpaid connection, or a local SIM bought in Srinagar with your passport. Satellite phones and satellite messengers are illegal in India without a licence, and travellers have been detained at airports for carrying them. Leave them at home, including those built into some trekking devices."] },
      { h: "Drones, cameras and checkpoints", p: ["Do not fly a drone without written permission. Do not photograph soldiers, bunkers, bridges, tunnels or the airport. Checkpoints are normal: show your passport, answer briefly and move on. Srinagar airport has extra baggage screening on departure, so arrive about three hours early."] },
      { h: "Health and altitude", p: ["Srinagar at 1,585 m and Pahalgam at about 2,200 m cause little trouble. Gulmarg is at about 2,650 m, and Gondola Phase 2 goes close to 4,000 m, where headaches are common. Drink bottled or filtered water, carry prescriptions in their boxes and note that the main hospitals are in Srinagar. Check that your insurance covers skiing or trekking if you plan either."] },
      { h: "Months to choose by interest", list: [
        "Powder skiing: mid-January to the end of February.",
        "Tulips and blossom: late March to mid-April.",
        "Trekking to the alpine lakes: July to mid-September.",
        "Autumn colour and saffron: mid-October to early November.",
        "Fewer visitors: September, early March and November.",
      ] },
      { h: "Tipping, bargaining and buying carpets", p: ["Tip drivers and guides at the end of the trip, not each day. Bargaining is expected for shikaras, ponies and in tourist markets, and not in fixed-price shops. For carpets and pashmina, ask for the GI label or certificate, a bill with the seller's address and a card payment. Be careful with offers to ship goods later against full advance payment."] },
    ],
    faqs: [
      { q: "Can I use a satellite phone in Kashmir?", a: "No. Satellite phones and messengers are illegal in India without a licence. Do not carry one into the country." },
      { q: "Is an Indian e-Visa valid for Srinagar?", a: "Yes. You enter India through a designated airport such as Delhi or Mumbai and take a domestic flight to Srinagar. Check your nationality's rules on the official e-Visa site." },
      { q: "Which currency should foreigners carry in Kashmir?", a: "Indian rupees. Exchange or withdraw money in Delhi or Srinagar. Cards work in larger hotels and shops, and cash is needed for ponies, shikaras and small towns." },
      { q: "Can foreigners ski in Gulmarg without a guide?", a: "On the marked lower runs, yes. For the bowls off Phase 2, hire a qualified local guide, carry avalanche gear and read the daily bulletin." },
    ],
  },
  "kashmir-vs-shimla-manali": {
    sections: [
      { h: "Kashmir vs Shimla and Manali by month", list: [
        "January: Gulmarg has the deepest snow. Shimla gets short spells, and Manali sees snow at Solang.",
        "March and April: Kashmir has tulips and blossom. Himachal is pleasant, with apple blossom in April.",
        "May and June: all three are busy. Kashmir has more room, and Shimla has the worst traffic.",
        "July and August: Kashmir is the drier choice. Himachal roads suffer landslides.",
        "October: chinars in Kashmir, clear skies and the Kullu Dussehra in Himachal.",
        "December: Gulmarg by the last week, Shimla and Manali busy for New Year.",
      ] },
      { h: "Self-drive and road trips", p: ["Himachal wins for a road trip. You can drive your own car from Delhi or Chandigarh to Shimla in a day and Manali in a long day. Reaching Kashmir by car takes two days, and local taxi unions run the side trips in Pahalgam and Sonamarg. With the train to Srinagar and a hired cab you avoid both problems."] },
      { h: "Which has better hotels?", list: [
        "Shimla: heritage hotels from the British period and views from the ridge.",
        "Manali: the widest choice of cottages, hostels and riverside resorts.",
        "Srinagar: houseboats and lake hotels, which neither of the others can offer.",
        "Gulmarg: a small number of ski hotels that sell out early in winter.",
      ] },
      { h: "Snow play for first-timers", p: ["In Gulmarg you can sleep beside the snow and walk out to it, from late December to early March in most years. In Manali you usually drive to Solang, or through the Atal Tunnel to Sissu, and share the road with day visitors. In Shimla, snow days are few and hard to predict, so Kufri and Narkanda are the backup."] },
      { h: "Network, work and connectivity", p: ["Shimla and Manali are easier for remote work, since any Indian SIM works there. In Kashmir you need a postpaid or local SIM, and Srinagar is the only place to count on fast hotel internet."] },
      { h: "Three quick decisions", list: [
        "Three or four days from Delhi: Shimla or Manali by road, or Kashmir only by flight.",
        "Five to seven days: Kashmir gives the most variety.",
        "First snow with parents: Gulmarg with a night's stay, because it needs the least walking.",
      ] },
    ],
    faqs: [
      { q: "Is Kashmir or Shimla better for a family trip in June?", a: "Kashmir, if you have five days and book early. Shimla is easier for a long weekend but suffers from traffic and water shortages in peak June." },
      { q: "Do prepaid SIM cards work in Manali and Kashmir?", a: "Yes in Manali. In Jammu and Kashmir, prepaid SIMs from other states do not work, so carry a postpaid one." },
      { q: "Is Manali or Gulmarg better to learn skiing?", a: "Gulmarg, for longer seasons, easier beginner slopes and the IISM school. Solang near Manali is fine for a first try." },
      { q: "Which is quieter, Kashmir, Shimla or Manali?", a: "Kashmir outside May, June and Christmas week. Pahalgam's side valleys and Yusmarg stay calm even in season." },
    ],
  },
  "kashmir-in-summer": {
    faqs: [
      { q: "How do I avoid summer crowds in Kashmir?", a: "May and June are the busiest months. Visit Gulmarg on a weekday, take the first Gondola slot and book hotels two months ahead." },
      { q: "Does it rain in Kashmir in July and August?", a: "Some, mostly short showers. The Pir Panjal blocks much of the monsoon, but the Jammu highway can close after heavy rain." },
      { q: "What clothes should I carry for Kashmir in June?", a: "Light cottons for the day, a fleece or jacket for evenings, a rain layer and walking shoes. Gulmarg and Sonamarg need one more warm layer." },
      { q: "Do hotels in Srinagar have air conditioning in summer?", a: "Many mid-range and higher hotels do, and some budget hotels and houseboats have only fans. Ask if you travel in July, the warmest month." },
    ],
  },
  "srinagar-airport-taxi": {
    sections: [
      { h: "If your flight is cancelled after you reach the airport", p: ["Keep the taxi until the airline confirms the cancellation, because cars are scarce at the outer gate when several flights go at once. If you decide on the train, Srinagar station at Nowgam is about 20 to 25 minutes from the airport, and Vande Bharat trains leave for Jammu at 8 am, 2 pm and 4 pm on most days."] },
      { h: "Airport to Srinagar railway station", p: ["The two are about 10 km apart on the southern side of the city, so you do not need to go through Lal Chowk. It is a useful link if you fly in and leave by train. Allow an hour in all, since bags are screened before you enter the station."] },
      { h: "Taxis for groups and skiers", list: [
        "Up to four people with cabin bags: a sedan.",
        "Four to six with suitcases: an SUV such as an Innova.",
        "Nine or more: a tempo traveller arranged in advance, not at the counter.",
        "Skis or snowboards: tell the driver the bag length, and ask for a roof carrier.",
        "Straight to Gulmarg in snow: ask whether the car has chains before you leave the airport.",
      ] },
    ],
    faqs: [
      { q: "How far is Srinagar airport from the railway station?", a: "About 10 km, 20 to 25 minutes by taxi, as both are on the southern side of the city." },
      { q: "Can I book a Srinagar airport taxi for an early morning flight?", a: "Yes. Fix it the evening before with your hotel, and leave about three hours before departure to clear the outer security gate." },
    ],
  },
  "hidden-places-in-jammu-and-kashmir": {
    sections: [
      { h: "Chatpal", p: ["Chatpal is a small meadow and forest village in the Shangus area of Anantnag district, about 90 km from Srinagar. A stream runs through it, pine forest closes it in on three sides, and there is little to do except walk, read and sit by the water. That is the reason to go. Tourism huts and a few simple stays open from about May to October, and they should be booked before you leave. It pairs well with Achabal garden and Martand Sun Temple on the way, and with Pahalgam the next day."] },
    ],
    faqs: [
      { q: "Where is Chatpal in Kashmir?", a: "In the Shangus area of Anantnag district, about 90 km from Srinagar and beyond Achabal. Visit between May and October." },
    ],
  },
  "kashmir-trip-cost-guide": {
    sections: [
      { h: "What does the Vande Bharat change in the budget?", p: ["For travellers from north India, the train from Jammu Tawi to Srinagar has made the rail plan realistic. It replaces a full-day taxi over the highway with a seat of under five hours. The saving is largest for one or two people, who would otherwise pay for a whole car. For five or six people a shared taxi can still work out close, so compare the total for the group and not the price of one ticket."] },
      { h: "A cost checklist to fill before you book", list: [
        "Travel to Srinagar and back for each person, with baggage.",
        "Hotel nights by town, with the meal plan.",
        "Cab for the full trip, and whether fuel, tolls and driver stay are included.",
        "Union taxis in Pahalgam and Sonamarg.",
        "Gondola Phase 1 and Phase 2 tickets from the official site.",
        "Winter items: chains, boots, coat hire and heating charges if any.",
        "Lunches, tips and shopping.",
        "One spare night, in case a flight or road closes.",
      ], p: ["Fill this in for two agents side by side. The cheaper quote is often the one with more lines left blank."] },
      { h: "Where not to save money", p: ["Three cuts usually cost more later. A Gulmarg hotel without proper heating spoils the best two days of a winter trip. A car with worn tyres is a risk on every mountain road. A return flight booked for the same day as an international departure can lose you a far more expensive ticket if fog closes Srinagar."] },
      { h: "Cost by type of traveller", list: [
        "Solo: the cab is the problem, so join a group departure or use shared taxis.",
        "Couple: the cab is split only two ways, so fewer hotel changes and shorter drives help.",
        "Family of four: the best value for a private car.",
        "Group of eight to twelve: a tempo traveller in summer, two cars in snow.",
        "Seniors: pay for better hotels and fewer stops, not for more sights.",
      ] },
    ],
  },
};
