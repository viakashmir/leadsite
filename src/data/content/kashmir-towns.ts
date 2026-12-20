import type { GuideContent } from "@/lib/locations";

// Kashmir small-town pages (2026-12-20). The site study found the guide and
// package pages of Yusmarg, Patnitop, Doodhpathri, Jammu, Katra and Gurez at
// 480 to 700 words, because their places-to-visit and how-to-reach sections
// had no copy of their own and four towns had only a one-line intro.
// Distances and altitudes are approximate; fees, fares and timetables are not
// quoted (readers are sent to the official source). No em dashes.

export const KASHMIR_TOWNS_CITIES: Record<string, GuideContent> = {
  yusmarg: {
    routes: [
      { from: "Srinagar", to: "Yusmarg", distanceKm: "about 47 km by road", time: "1.5 to 2 hours", how: "Via Budgam and Charar-e-Sharief; hire a taxi for the day with waiting time." },
      { from: "Srinagar airport", to: "Yusmarg", distanceKm: "about 50 km", time: "about 2 hours", how: "Drive via Budgam; most visitors check in to Srinagar first and visit the next day." },
      { from: "Doodhpathri", to: "Yusmarg", distanceKm: "about 40 km", time: "1.5 to 2 hours", how: "Back down through Budgam district; possible on one long day with an early start." },
      { from: "Gulmarg", to: "Yusmarg", distanceKm: "about 90 km", time: "3 to 3.5 hours", how: "Via Magam and Budgam; better done from Srinagar on separate days." },
      { from: "Pahalgam", to: "Yusmarg", distanceKm: "roughly 110 to 120 km", time: "about 3.5 hours", how: "Via Anantnag and Pulwama towards Charar-e-Sharief." },
    ],
    intro:
      "Yusmarg is a high meadow in Budgam district, about 47 km south-west of Srinagar, at roughly 2,400 m on the slopes of the Pir Panjal. Pine and fir forest rings an open grassland, the Doodh Ganga river runs below it, and short walks lead to Nilnag lake and the forest beyond. Local tradition links the name to Yus, a form of Jesus, so it is often called the meadow of Jesus.\n\nYusmarg is quieter than Gulmarg or Pahalgam and is usually seen as a day trip from Srinagar, about 1.5 to 2 hours each way via the shrine town of Charar-e-Sharief. April to October is the season; in winter the meadow is under snow and most facilities close.",
    bestMonths: "April to October",
    idealDuration: "1 day",
    gateway: "Srinagar airport (SXR), about 50 km",
    facts: [
      { label: "District", value: "Budgam" },
      { label: "Altitude", value: "About 2,400 m" },
      { label: "From Srinagar", value: "About 47 km, 1.5 to 2 hours" },
      { label: "Best months", value: "April to October" },
      { label: "Stay", value: "Government tourist huts and a few guesthouses" },
    ],
    highlights: [
      "A quiet meadow without Gulmarg's crowds",
      "Pony ride or walk to Nilnag lake",
      "The Doodh Ganga river and pine forest",
      "Charar-e-Sharief shrine on the way",
    ],
    blocks: [
      {
        heading: "Why visit Yusmarg?",
        body: "Yusmarg suits travellers who want an open meadow and forest walks without the queues of the better-known resorts. Families picnic on the grass, children ride ponies, and walkers head into the forest towards Nilnag lake. With few shops and hotels, it feels much as Gulmarg and Pahalgam did decades ago.",
      },
      {
        heading: "Yusmarg in a day from Srinagar",
        items: [
          "Leave Srinagar by 8 am and stop at Charar-e-Sharief, the shrine of Sheikh Noor-ud-din Noorani, Kashmir's patron saint.",
          "Reach Yusmarg by mid-morning and walk or ride to Nilnag lake.",
          "Lunch at the tourist cafeteria or a dhaba near the meadow.",
          "Walk down to the Doodh Ganga river in the afternoon.",
          "Leave by 4 pm to reach Srinagar before dark.",
        ],
      },
      {
        heading: "Yusmarg by season",
        items: [
          "April and May: snow melts off the meadow, wildflowers start, cool days.",
          "June to August: green and pleasant, the busiest months, occasional rain.",
          "September and October: clear skies, golden grass and the best light for photos.",
          "November to March: snow; the road may close and facilities shut.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Yusmarg from Srinagar?", a: "About 47 km, 1.5 to 2 hours by road via Budgam and Charar-e-Sharief." },
      { q: "Is Yusmarg worth visiting?", a: "Yes, for a quiet meadow, forest walks and Nilnag lake without the crowds of Gulmarg or Pahalgam. It is best as a day trip from Srinagar." },
      { q: "Can I stay overnight in Yusmarg?", a: "Yes. There are government tourist huts and a few simple guesthouses. Book ahead in summer through an agent who can confirm what is open." },
      { q: "Is Yusmarg open in winter?", a: "The meadow is under snow in winter and facilities usually close. Visit between April and October." },
    ],
    packages: {
      intro:
        "Yusmarg fits into most Kashmir packages as a day trip from Srinagar rather than a stay. Agents usually add it to a 5 or 6 night plan alongside Gulmarg, Pahalgam and Sonamarg, or pair it with Doodhpathri for travellers who want quieter meadows. Ask for Yusmarg by name when you request quotes, and say whether you want the pony ride to Nilnag included or paid locally.",
      blocks: [
        {
          heading: "How Yusmarg fits into a Kashmir package",
          items: [
            "Day trip from Srinagar, usually on a day without other long drives.",
            "Paired with Doodhpathri on a 7 night trip for two quiet meadows.",
            "Charar-e-Sharief shrine on the way for travellers who want to visit.",
            "Pony rides, guides and the cafeteria are paid locally.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Kashmir itinerary with Yusmarg",
          days: [
            "Arrive in Srinagar; shikara ride on Dal Lake.",
            "Srinagar: Mughal gardens and the old city.",
            "Day trip to Yusmarg and Nilnag lake via Charar-e-Sharief.",
            "Day trip to Gulmarg and the Gondola.",
            "Drive to Pahalgam; Betaab and Aru valleys.",
            "Return to Srinagar and depart.",
          ],
        },
      ],
      faqs: [
        { q: "Do Kashmir packages include Yusmarg?", a: "Not usually by default. Ask for it when you request quotes; agents add it as a day trip from Srinagar." },
        { q: "How many days do I need for Yusmarg?", a: "One day. It is a day trip from Srinagar, about 1.5 to 2 hours each way." },
      ],
    },
    sections: {
      "places-to-visit": {
        intro:
          "Yusmarg's sights are the meadow itself, the lake and the river, all within walking or pony distance of the main grassland. A visit takes most of a day: allow two to three hours for the walk or ride to Nilnag and back, and an hour by the Doodh Ganga. On the way from Srinagar, the shrine at Charar-e-Sharief is the main stop.",
        blocks: [
          {
            heading: "Places to see in and around Yusmarg",
            items: [
              "Yusmarg meadow: the open grassland ringed by pine and fir, for picnics, short walks and pony rides.",
              "Nilnag lake: a small forest lake about 4 km from the meadow, reached on foot or by pony.",
              "Doodh Ganga river: the white, fast stream below the meadow, named for its milky froth.",
              "Charar-e-Sharief: the shrine of Sheikh Noor-ud-din Noorani, on the way, about 30 km from Srinagar.",
              "Sang-e-Safed valley and the forest trails beyond Nilnag, for longer walks with a local guide.",
              "Tosamaidan: a vast high meadow reached by a separate road via Khag, often combined on a longer day.",
            ],
          },
          {
            heading: "Tips for sightseeing in Yusmarg",
            items: [
              "Pony rates are fixed by the local authority; agree the route and price before starting.",
              "Wear walking shoes: the path to Nilnag is muddy after rain.",
              "Carry a jacket even in summer; the meadow is cool in the afternoon.",
              "Start back to Srinagar by 4 pm.",
            ],
          },
        ],
        faqs: [
          { q: "How far is Nilnag lake from Yusmarg?", a: "About 4 km from the meadow, on foot or by pony through the forest." },
          { q: "What is the Doodh Ganga?", a: "The river that flows below Yusmarg meadow; its name means milk river, from its white, frothing water." },
        ],
      },
      "how-to-reach": {
        intro:
          "Yusmarg is reached by road from Srinagar, about 47 km and 1.5 to 2 hours, through Budgam district and the shrine town of Charar-e-Sharief. There is no direct public transport that suits a day trip, so most visitors hire a taxi from Srinagar for the day. The nearest airport is Srinagar (SXR) and the nearest major railway station is Srinagar on the line from Katra.",
        blocks: [
          {
            heading: "Ways to reach Yusmarg",
            items: [
              "By air: fly to Srinagar airport, about 50 km away, then drive.",
              "By train: the Vande Bharat from Katra to Srinagar, then a taxi of about 1.5 to 2 hours.",
              "By taxi from Srinagar: the usual way, as a day trip; agree a return fare with waiting time.",
              "By road from Jammu: via Srinagar, or via Pulwama and Charar-e-Sharief, a full day's drive.",
            ],
          },
        ],
        faqs: [
          { q: "What is the best way to reach Yusmarg?", a: "A taxi from Srinagar for the day. The drive is about 47 km and takes 1.5 to 2 hours each way." },
          { q: "Is the Yusmarg road open in winter?", a: "Snow can close the road and most facilities between about December and March. Check before travelling." },
        ],
      },
    },
  },

  patnitop: {
    routes: [
      { from: "Jammu", to: "Patnitop", distanceKm: "about 110 km by road", time: "3 to 3.5 hours", how: "NH 44 via Udhampur; leave the highway at Chenani for the old road via Kud." },
      { from: "Katra", to: "Patnitop", distanceKm: "about 90 to 100 km", time: "about 3 hours", how: "Via Udhampur and Chenani; often done after the Vaishno Devi darshan." },
      { from: "Srinagar", to: "Patnitop", distanceKm: "roughly 160 to 170 km", time: "about 5 hours", how: "South on NH 44 through the Banihal tunnels and Ramban; turn off for the old road before the Chenani-Nashri tunnel." },
      { from: "Udhampur", to: "Patnitop", distanceKm: "about 50 to 55 km", time: "1.5 hours", how: "The nearest railway station; taxis and buses run up via Chenani and Kud." },
      { from: "Patnitop", to: "Sanasar", distanceKm: "about 20 km", time: "under an hour", how: "A narrow hill road through forest to the meadow." },
      { from: "Delhi", to: "Patnitop", distanceKm: "roughly 700 km", time: "13 to 15 hours by road", how: "Most travellers fly or take a train to Jammu and drive the last 110 km." },
    ],
    intro:
      "Patnitop is a hill station at about 2,000 m in Udhampur district of the Jammu region, about 110 km from Jammu on the old Jammu to Srinagar road. Deodar forests and open slopes give views over the Chenab valley, and in winter it is the nearest snow for travellers coming from Jammu. Nathatop and Sanasar nearby add snow slopes, meadows and paragliding.\n\nSince the Chenani-Nashri tunnel opened in 2017, the highway bypasses Patnitop, so the town is quieter and reached by the old road via Kud. It suits families and couples for a night or two, or as a break on the drive between Jammu and Srinagar.",
    bestMonths: "March to June; December to February for snow",
    idealDuration: "2 to 3 days",
    gateway: "Jammu airport (IXJ) or Jammu Tawi station, about 110 km",
    facts: [
      { label: "District", value: "Udhampur, Jammu region" },
      { label: "Altitude", value: "About 2,000 m" },
      { label: "From Jammu", value: "About 110 km, 3 to 3.5 hours" },
      { label: "Snow", value: "Usually December to February" },
      { label: "Nearby", value: "Nathatop, Sanasar, Kud" },
    ],
    highlights: [
      "The nearest snow from Jammu",
      "Paragliding at Sanasar and Nathatop",
      "Deodar forest walks and Chenab valley views",
      "An easy break on the Jammu to Srinagar drive",
    ],
    blocks: [
      {
        heading: "Why visit Patnitop?",
        body: "Patnitop is a pine-scented, unhurried hill station close to Jammu, good for a weekend or a halt on the way to Kashmir. In winter families come for snow at Nathatop; in summer it is a cool escape from the Jammu plains, with meadows at Sanasar and forest walks around the town.",
      },
      {
        heading: "Patnitop by season",
        items: [
          "December to February: snow at Patnitop and Nathatop; roads can need chains after fresh falls.",
          "March to June: pleasant days and the main season for families escaping the heat.",
          "July and August: monsoon rain, green forests and occasional landslides on the road.",
          "September to November: clear, cool and quiet.",
        ],
      },
      {
        heading: "A 2-day Patnitop plan",
        items: [
          "Day 1: drive from Jammu via Kud; forest walk and the Nag temple; sunset viewpoint.",
          "Day 2: Nathatop for snow or views and Sanasar for the meadow and paragliding; return to Jammu or continue to Srinagar.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Patnitop from Jammu?", a: "About 110 km, usually 3 to 3.5 hours by road via Udhampur and Kud." },
      { q: "Does it snow in Patnitop?", a: "Yes, usually from December to February. Nathatop, a little higher, often has more snow." },
      { q: "Is Patnitop on the way to Srinagar?", a: "It is near the highway, but the Chenani-Nashri tunnel now bypasses it. Take the old road via Kud for a stop." },
      { q: "How many days are enough for Patnitop?", a: "Two days covers Patnitop, Nathatop and Sanasar comfortably." },
    ],
    packages: {
      intro:
        "Patnitop packages are short trips from Jammu or breaks on the way to Kashmir: two or three nights covering Patnitop, Nathatop and Sanasar, often added to a Vaishno Devi visit from Katra. In winter they focus on snow at Nathatop; in summer on meadows, forest walks and paragliding at Sanasar.",
      blocks: [
        {
          heading: "What a Patnitop package usually includes",
          items: [
            "Pickup from Jammu airport, Jammu Tawi or Katra station.",
            "Two or three nights in a Patnitop hotel or cottage.",
            "Sightseeing to Nathatop, Sanasar and Kud by private cab.",
            "Paragliding, snow activities and ponies are paid locally.",
          ],
        },
      ],
      itineraries: [
        {
          title: "4-day Katra and Patnitop itinerary",
          days: [
            "Arrive in Katra; register for the yatra.",
            "Vaishno Devi darshan.",
            "Drive to Patnitop via Kud; evening walk.",
            "Nathatop and Sanasar; return to Jammu for departure.",
          ],
        },
      ],
      faqs: [
        { q: "Can I combine Patnitop with Vaishno Devi?", a: "Yes. Katra to Patnitop is a few hours by road, so a 4 day trip covers both comfortably." },
        { q: "When is the best time for a Patnitop package?", a: "March to June for pleasant weather, or December to February for snow." },
      ],
    },
    sections: {
      "places-to-visit": {
        intro:
          "Patnitop's sights are spread along the ridge and the roads around it: forest viewpoints and the Nag temple in town, snow slopes and views at Nathatop, the meadow of Sanasar, and Kud below on the old highway. A private cab makes it easy to see them in a day or two.",
        blocks: [
          {
            heading: "Places to see around Patnitop",
            items: [
              "Nag temple: an old temple in Patnitop dedicated to the serpent deity, a short walk from the main area.",
              "Nathatop: a higher ridge a short drive away, with snow in winter and wide Himalayan views.",
              "Sanasar: a cup-shaped meadow with a small lake, about 20 km away, known for paragliding.",
              "Kud: the small town below Patnitop on the old road, famous for its patisa sweet.",
              "Madhatop: open slopes near Patnitop, popular for snow play in winter.",
              "Shiv Garh: a hill above the area with views over the valleys.",
              "Chenani-Nashri tunnel: the 9 km road tunnel that bypasses Patnitop, seen on the way in.",
            ],
          },
          {
            heading: "Activities around Patnitop",
            items: [
              "Paragliding at Sanasar and Nathatop with registered operators in season.",
              "Snow play and sledging in winter.",
              "Forest walks and nature trails.",
              "Camping in Sanasar meadow in summer.",
            ],
          },
        ],
        faqs: [
          { q: "How far is Sanasar from Patnitop?", a: "About 20 km, under an hour by road." },
          { q: "What is Kud famous for?", a: "Kud, on the old road below Patnitop, is known for its patisa, a flaky sweet." },
        ],
      },
      "how-to-reach": {
        intro:
          "Patnitop is about 110 km from Jammu, roughly 3 to 3.5 hours by road via Udhampur, Chenani and Kud. The nearest airport is Jammu (IXJ) and the nearest major station is Jammu Tawi, with Udhampur closer on the same line. From Srinagar it is roughly 160 to 170 km, about 5 hours. Because the Chenani-Nashri tunnel bypasses the town, take the old road via Kud to reach Patnitop itself.",
        blocks: [
          {
            heading: "Ways to reach Patnitop",
            items: [
              "By air: Jammu airport, about 110 km, then a taxi.",
              "By train: Jammu Tawi or Udhampur station, then a taxi or bus.",
              "By road from Jammu: taxis and buses run via Udhampur; leave the highway at Chenani for the old road.",
              "From Katra: a few hours by road via Udhampur.",
              "From Srinagar: south on NH 44 through the Banihal tunnels; turn off for the old road before the Chenani-Nashri tunnel.",
            ],
          },
        ],
        faqs: [
          { q: "What is the nearest railway station to Patnitop?", a: "Udhampur is the nearest; Jammu Tawi has more trains. Both connect to Patnitop by road." },
          { q: "Is the road to Patnitop open in winter?", a: "Usually, but fresh snow can need chains or close the road for a short time. Check before driving." },
        ],
      },
    },
  },

  doodhpathri: {
    routes: [
      { from: "Srinagar", to: "Doodhpathri", distanceKm: "about 42 km by road", time: "1.5 to 2 hours", how: "Via Budgam and Khansahib; hire a taxi for the day." },
      { from: "Srinagar airport", to: "Doodhpathri", distanceKm: "about 35 to 40 km", time: "about 1.5 hours", how: "The airport is on the Budgam side of Srinagar, so it is a short drive." },
      { from: "Gulmarg", to: "Doodhpathri", distanceKm: "about 75 km", time: "2.5 to 3 hours", how: "Via Magam and Budgam; possible but long for one day." },
      { from: "Doodhpathri", to: "Yusmarg", distanceKm: "about 40 km", time: "1.5 to 2 hours", how: "Through Budgam district; combine only with an early start." },
    ],
    intro:
      "Doodhpathri is a high meadow in Budgam district, about 42 km from Srinagar, at roughly 2,700 m. The Shaliganga river froths white across the grassland, which is why it is called the valley of milk, and pine forest climbs the slopes around it. Local tradition credits the name to Sheikh Noor-ud-din Noorani, who is said to have struck the ground here and drawn milk.\n\nDoodhpathri is an easy day trip from Srinagar, about 1.5 to 2 hours each way via Budgam and Khansahib. It is open from about April to November, at its greenest in summer and golden in autumn.",
    bestMonths: "April to October",
    idealDuration: "1 day",
    gateway: "Srinagar airport (SXR), about 40 km",
    facts: [
      { label: "District", value: "Budgam" },
      { label: "Altitude", value: "About 2,700 m" },
      { label: "From Srinagar", value: "About 42 km, 1.5 to 2 hours" },
      { label: "Best months", value: "April to October" },
      { label: "River", value: "Shaliganga" },
    ],
    highlights: [
      "The white, frothing Shaliganga river",
      "Wide meadows for walks and picnics",
      "A short drive from Srinagar",
      "Fewer visitors than Gulmarg or Pahalgam",
    ],
    blocks: [
      {
        heading: "Why visit Doodhpathri?",
        body: "Doodhpathri gives the classic Kashmir meadow in a short drive from Srinagar: open grass, a lively river and forest, with far fewer people than the big resorts. It suits families with small children and older travellers because most of it is reached on foot or by pony from the parking area.",
      },
      {
        heading: "Doodhpathri by season",
        items: [
          "April and May: snow patches melting and early flowers.",
          "June to August: lush green meadows; the main season.",
          "September and October: clear skies and golden grass.",
          "November to March: snow; the road and facilities often close.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Doodhpathri from Srinagar?", a: "About 42 km, 1.5 to 2 hours by road via Budgam and Khansahib." },
      { q: "Why is it called Doodhpathri?", a: "It means valley of milk, after the white, frothing Shaliganga river and a local legend linked to Sheikh Noor-ud-din Noorani." },
      { q: "Is Doodhpathri open in winter?", a: "Snow often closes the road and facilities between about December and March." },
    ],
    packages: {
      intro:
        "Doodhpathri is usually added to a Kashmir package as a day trip from Srinagar, often on a 6 or 7 night plan that also covers Gulmarg, Pahalgam and Sonamarg. Travellers who want quieter meadows pair it with Yusmarg. Ask for Doodhpathri by name when you request quotes.",
      faqs: [
        { q: "Is Doodhpathri included in Kashmir packages?", a: "Not always. Ask for it by name; agents add it as a day trip from Srinagar." },
        { q: "How many days should I keep for Doodhpathri?", a: "One day, as a day trip from Srinagar." },
      ],
    },
    sections: {
      "places-to-visit": {
        intro:
          "Doodhpathri's sights are close together: the meadows beside the parking area, the Shaliganga river that runs across them, and the forest and viewpoints on the far bank, reached on foot or by pony. Allow three to four hours to see it without hurrying.",
        blocks: [
          {
            heading: "Places to see in Doodhpathri",
            items: [
              "Doodhpathri meadows: the main grassland, good for walks and picnics.",
              "Shaliganga river: the white, frothing stream that gives the valley its name; stay off the slippery rocks.",
              "The far meadows and viewpoints across the river, usually reached by pony.",
              "Pine forest edges for shade and photographs.",
              "Herders' summer camps on the higher slopes; ask before taking photos.",
            ],
          },
          {
            heading: "Tips for visiting",
            items: [
              "Pony rates are fixed and displayed; agree the route before you start.",
              "Carry snacks and water: food options are limited.",
              "Go early on weekends to avoid local crowds.",
              "Combine with Yusmarg on a longer day if you start early.",
            ],
          },
        ],
        faqs: [
          { q: "What are the main places to see in Doodhpathri?", a: "The meadows, the Shaliganga river, and the viewpoints across the river reached by pony." },
          { q: "Can I visit Doodhpathri and Yusmarg on the same day?", a: "Yes with an early start, though each is better with its own relaxed day." },
        ],
      },
      "how-to-reach": {
        intro:
          "Doodhpathri is about 42 km from Srinagar by road, roughly 1.5 to 2 hours via Budgam and Khansahib. Most visitors hire a taxi from Srinagar for the day. The nearest airport is Srinagar (SXR), about 35 to 40 km away, and the nearest railway station is Budgam on the Kashmir valley line.",
        blocks: [
          {
            heading: "Ways to reach Doodhpathri",
            items: [
              "By taxi from Srinagar: the easiest way, as a day trip with waiting time.",
              "By air: Srinagar airport, then about 1.5 hours by road.",
              "By train: Budgam station on the Kashmir line, then a taxi.",
              "From Gulmarg: about 75 km via Magam; possible but long for one day.",
            ],
          },
        ],
        faqs: [
          { q: "What is the best way to reach Doodhpathri?", a: "A taxi from Srinagar for the day, about 1.5 to 2 hours each way." },
          { q: "Is there parking at Doodhpathri?", a: "Yes, at the entry point; parking and entry charges are collected there." },
        ],
      },
    },
  },

  jammu: {
    routes: [
      { from: "Delhi", to: "Jammu", distanceKm: "roughly 600 km by road", time: "10 to 12 hours", how: "NH 44 via Ambala, Jalandhar and Pathankot; also about 1 hour 20 minutes by air and overnight or day trains to Jammu Tawi." },
      { from: "Jammu", to: "Katra", distanceKm: "about 50 km", time: "1 to 1.5 hours", how: "Taxis and buses from the bus stand and Jammu Tawi station, or trains on the Katra line." },
      { from: "Jammu", to: "Srinagar", distanceKm: "roughly 250 km by road", time: "6 to 8 hours", how: "NH 44 through the Chenani-Nashri and Banihal tunnels, or go to Katra and take the Vande Bharat." },
      { from: "Jammu", to: "Patnitop", distanceKm: "about 110 km", time: "3 to 3.5 hours", how: "NH 44 via Udhampur, then the old road via Kud." },
      { from: "Amritsar", to: "Jammu", distanceKm: "roughly 210 km", time: "4 to 5 hours", how: "Via Pathankot on NH 44." },
      { from: "Jammu", to: "Mansar lake", distanceKm: "about 60 km", time: "1.5 to 2 hours", how: "Via Samba; often combined with Surinsar." },
    ],
    intro:
      "Jammu is the largest city of the Jammu region and the main gateway to Kashmir and Vaishno Devi, on the Tawi river at about 330 m. Known as the city of temples, it has the Raghunath and Ranbireshwar temples, the Bahu Fort above the river, the Mubarak Mandi and Amar Mahal palaces of the Dogra rulers, and lakes such as Mansar and Surinsar within a short drive.\n\nMost travellers pass through Jammu by air, rail or road on the way to Katra or Srinagar. It is worth a day for its temples, palaces and Dogra food, best from October to March, as summers are hot.",
    bestMonths: "October to March",
    idealDuration: "1 to 2 days",
    gateway: "Jammu airport (IXJ) and Jammu Tawi station (JAT)",
    facts: [
      { label: "River", value: "Tawi" },
      { label: "Altitude", value: "About 330 m" },
      { label: "To Katra", value: "About 50 km" },
      { label: "To Srinagar", value: "Roughly 250 km by road" },
      { label: "Best months", value: "October to March" },
    ],
    highlights: [
      "Raghunath temple and the city of temples",
      "Bahu Fort and the Bawe Wali Mata temple",
      "Dogra palaces: Mubarak Mandi and Amar Mahal",
      "Gateway to Vaishno Devi, Patnitop and Kashmir",
    ],
    blocks: [
      {
        heading: "Why stop in Jammu?",
        body: "Jammu is more than a transit point. A day here covers the Raghunath temple complex, the Bahu Fort, the Amar Mahal palace museum and an evening on the Tawi riverfront, with Dogra dishes such as rajma-chawal and kalari cheese. It also breaks the long journey to Srinagar or sets you up for an early start to Katra.",
      },
      {
        heading: "Jammu by season",
        items: [
          "October to March: pleasant days and cool nights; the best time to visit.",
          "April to June: hot, often above 40°C in May and June.",
          "July to September: monsoon rain and humid days.",
        ],
      },
    ],
    faqs: [
      { q: "Is Jammu worth visiting?", a: "Yes, for a day: its temples, the Bahu Fort, the Dogra palaces and local food, before going on to Katra or Srinagar." },
      { q: "How far is Katra from Jammu?", a: "About 50 km, a little over an hour by road, with trains on the same line." },
      { q: "What is the best time to visit Jammu?", a: "October to March. Summers are very hot." },
    ],
    packages: {
      intro:
        "Jammu packages usually combine the city with Vaishno Devi at Katra and Patnitop, or start a Kashmir trip by road or by the train to Srinagar. A typical plan is a night in Jammu, two in Katra for the darshan and one or two in Patnitop, or Jammu and Katra followed by five nights in Kashmir.",
      blocks: [
        {
          heading: "Common Jammu package plans",
          items: [
            "Jammu, Katra and Patnitop in 4 to 5 days.",
            "Jammu and Vaishno Devi in 3 days.",
            "Jammu and Katra, then the Vande Bharat to Srinagar for a Kashmir tour.",
            "Shiv Khori cave added as a day trip from Katra.",
          ],
        },
      ],
      itineraries: [
        {
          title: "5-day Jammu, Katra and Patnitop itinerary",
          days: [
            "Arrive in Jammu; Raghunath temple and Bahu Fort.",
            "Drive to Katra; yatra registration.",
            "Vaishno Devi darshan.",
            "Drive to Patnitop; Nathatop and Sanasar.",
            "Return to Jammu and depart.",
          ],
        },
      ],
      faqs: [
        { q: "What do Jammu tour packages include?", a: "Usually Jammu sightseeing, Katra for Vaishno Devi and Patnitop, with hotels and a private cab. Helicopter tickets and pony rides on the yatra are booked or paid separately." },
        { q: "Can I start a Kashmir trip from Jammu?", a: "Yes. Drive about 250 km on NH 44, or go to Katra and take the Vande Bharat to Srinagar." },
      ],
    },
    sections: {
      "places-to-visit": {
        intro:
          "Jammu's sights are a mix of temples, Dogra palaces and nearby lakes. The Raghunath temple, Mubarak Mandi and the Amar Mahal palace are in or near the old city; the Bahu Fort sits across the Tawi; Mansar and Surinsar lakes are day trips. A full day covers the city; add a second for the lakes.",
        blocks: [
          {
            heading: "Places to visit in Jammu city",
            items: [
              "Raghunath temple: a large 19th-century complex of shrines built by the Dogra rulers, at the heart of the old city.",
              "Ranbireshwar temple: a Shiva temple with crystal lingams, near the Raghunath temple.",
              "Bahu Fort: an old fort on the left bank of the Tawi with the Bawe Wali Mata temple and the terraced Bagh-e-Bahu garden.",
              "Mubarak Mandi palace: the former seat of the Dogra kings, a complex of palaces in different styles.",
              "Amar Mahal palace museum: a red sandstone palace with paintings and a golden throne.",
              "Peer Kho cave temple: a cave shrine to Shiva on the Tawi bank.",
              "Tawi riverfront: an evening walk by the river.",
            ],
          },
          {
            heading: "Day trips from Jammu",
            items: [
              "Mansar lake: about 60 km, a forest-ringed lake with temples and boating.",
              "Surinsar lake: about 40 km, a quieter lake often paired with Mansar.",
              "Katra and Vaishno Devi: about 50 km.",
              "Patnitop: about 110 km, for a night in the hills.",
              "Akhnoor: on the Chenab, about 30 km.",
            ],
          },
        ],
        faqs: [
          { q: "What are the top places to visit in Jammu?", a: "The Raghunath temple, Bahu Fort, Mubarak Mandi palace, Amar Mahal museum, and Mansar and Surinsar lakes as day trips." },
          { q: "How far is Mansar lake from Jammu?", a: "About 60 km, roughly 1.5 to 2 hours by road." },
        ],
      },
      "how-to-reach": {
        intro:
          "Jammu is the main entry point to the Jammu and Kashmir region. Jammu airport (IXJ) has flights from Delhi and other cities, Jammu Tawi (JAT) is a major station on the line to Katra and Srinagar, and NH 44 links Jammu with Punjab and with Srinagar. From Jammu, Katra is about 50 km and Srinagar roughly 250 km.",
        blocks: [
          {
            heading: "Ways to reach Jammu",
            items: [
              "By air: Jammu airport, about 7 km from the city centre, with flights from Delhi, Mumbai, Srinagar and other cities.",
              "By train: Jammu Tawi, with trains from Delhi and most of north India; check current trains on the Indian Railways site.",
              "By road from Delhi: roughly 600 km via Ambala, Jalandhar and Pathankot on NH 44, about 10 to 12 hours.",
              "From Amritsar: roughly 210 km by road.",
              "Onward to Katra: taxis and buses, about 1 to 1.5 hours, or train.",
              "Onward to Srinagar: about 250 km by road, or via Katra and the Vande Bharat.",
            ],
          },
        ],
        faqs: [
          { q: "How far is Jammu airport from the city?", a: "About 7 km from the city centre." },
          { q: "What is the distance from Delhi to Jammu?", a: "Roughly 600 km by road on NH 44, about 10 to 12 hours. Flights take about 1 hour 20 minutes." },
        ],
      },
    },
  },

  katra: {
    routes: [
      { from: "Jammu", to: "Katra", distanceKm: "about 50 km", time: "1 to 1.5 hours", how: "By taxi or bus, or by train to Shri Mata Vaishno Devi Katra station." },
      { from: "Jammu airport", to: "Katra", distanceKm: "about 50 km", time: "1 to 1.5 hours", how: "Prepaid and app taxis from the airport." },
      { from: "Srinagar", to: "Katra", distanceKm: "roughly 240 km by road", time: "about 3 hours by train, 6 to 7 hours by road", how: "The Vande Bharat on the Kashmir line is the quickest way; by road, NH 44 via Banihal and Udhampur." },
      { from: "Delhi", to: "Katra", distanceKm: "roughly 650 km by road", time: "about 8 hours by Vande Bharat, 11 to 13 hours by road", how: "Direct trains including Vande Bharat to Katra station; check current trains on the Indian Railways site." },
      { from: "Katra", to: "Vaishno Devi Bhawan", distanceKm: "about 12 to 13 km on foot", time: "5 to 7 hours up", how: "Via Banganga and Ardhkuwari, or by pony, palki, battery car on the new track, or helicopter to Sanjichhat." },
      { from: "Katra", to: "Shiv Khori", distanceKm: "about 80 km", time: "about 3 hours", how: "Via Reasi and Ransoo, then a walk to the cave." },
    ],
    sections: {
      "places-to-visit": {
        intro:
          "Katra is the base for the Mata Vaishno Devi yatra, and its main sights lie on the track to the shrine: Banganga at the start, Ardhkuwari halfway, the Bhawan at the top and the Bhairon temple above it. Around Katra, Shiv Khori cave, Baba Dhansar and the Chenab rail bridge make good day trips for pilgrims with an extra day.",
        blocks: [
          {
            heading: "Places on the Vaishno Devi track",
            items: [
              "Banganga: the start of the walk, about 1 to 2 km from Katra bazaar, with a stream and the first checkpoint.",
              "Charan Paduka: a small temple with the goddess's footprints, early on the track.",
              "Ardhkuwari: the halfway point with the Garbh Joon cave, where pilgrims queue for a short crawl through the rock.",
              "Himkoti and the new track: a gentler alternative route between Ardhkuwari and the Bhawan.",
              "Bhawan: the holy cave shrine of Mata Vaishno Devi, about 12 to 13 km from Katra.",
              "Bhairon temple: about 1.5 to 2 km above the Bhawan, reached on foot or by ropeway; pilgrims traditionally visit after darshan.",
            ],
          },
          {
            heading: "Day trips from Katra",
            items: [
              "Shiv Khori: a cave temple to Shiva in Reasi district, about 80 km away, with a walk from the road head.",
              "Baba Dhansar: a spring and waterfall shrine about 17 km from Katra.",
              "Chenab rail bridge: one of the world's highest railway bridges, near Reasi.",
              "Jhajjar Kotli: a riverside picnic spot on the Jammu road.",
              "Patnitop: a hill station a few hours away by road.",
            ],
          },
        ],
        faqs: [
          { q: "How far is the Vaishno Devi Bhawan from Katra?", a: "About 12 to 13 km on foot from Katra via Banganga and Ardhkuwari." },
          { q: "How far is Shiv Khori from Katra?", a: "About 80 km by road, then a walk from the road head to the cave." },
        ],
      },
      "how-to-reach": {
        intro:
          "Katra is reached by train at Shri Mata Vaishno Devi Katra station, by road from Jammu (about 50 km), or by air via Jammu airport. Vande Bharat trains link Katra with Delhi, and with Srinagar on the Kashmir line, so Katra is now the natural place to change between a Vaishno Devi visit and a Kashmir tour.",
        blocks: [
          {
            heading: "Ways to reach Katra",
            items: [
              "By train: Shri Mata Vaishno Devi Katra station (SVDK), with trains from Delhi and other cities, including Vande Bharat services; check the Indian Railways site for current trains.",
              "By air: Jammu airport, about 50 km away, then a taxi of about 1 to 1.5 hours.",
              "By road from Jammu: taxis and buses from Jammu bus stand and Jammu Tawi station.",
              "From Srinagar: the Vande Bharat to Katra takes about 3 hours.",
              "To the shrine: on foot, by pony or palki, by battery car on the new track, or by helicopter from Katra to Sanjichhat, booked only on the Shrine Board's official site.",
            ],
          },
        ],
        faqs: [
          { q: "What is the nearest airport to Katra?", a: "Jammu airport, about 50 km away, roughly 1 to 1.5 hours by road." },
          { q: "Is there a direct train from Srinagar to Katra?", a: "Yes. The Vande Bharat runs between Srinagar and Katra in about 3 hours." },
        ],
      },
    },
  },

  gurez: {
    routes: [
      { from: "Srinagar", to: "Gurez (Dawar)", distanceKm: "about 125 to 130 km", time: "6 to 7 hours", how: "Via Bandipora and the Razdan Pass; open about late May to November." },
      { from: "Bandipora", to: "Gurez (Dawar)", distanceKm: "about 70 km", time: "4 to 5 hours", how: "Over the Razdan Pass; shared vehicles run in season." },
      { from: "Dawar", to: "Tulail", distanceKm: "about 35 km", time: "1.5 to 2 hours", how: "Further up the Kishanganga valley, where access is allowed." },
      { from: "Srinagar airport", to: "Gurez", distanceKm: "about 135 km", time: "about 7 hours", how: "Most travellers spend a night in Srinagar first and leave early." },
    ],
    packages: {
      intro:
        "Gurez packages run from late May to October, when the Razdan Pass is open: usually three or four nights with two in Gurez and one or two in Srinagar, or added to a Kashmir tour for travellers who want a remote valley. Stays in Gurez are guesthouses, homestays and camps, and the road needs a full day each way from Srinagar.",
      blocks: [
        {
          heading: "What a Gurez package usually includes",
          items: [
            "A private cab from Srinagar via Bandipora and the Razdan Pass.",
            "Two nights in Dawar in a guesthouse, homestay or camp.",
            "Sightseeing to Habba Khatoon spring, the Kishanganga and nearby villages, and Tulail where access is allowed.",
            "Registration help at checkpoints; carry original ID.",
          ],
        },
      ],
      itineraries: [
        {
          title: "4-day Gurez valley itinerary",
          days: [
            "Srinagar to Gurez via Bandipora and Razdan Pass; overnight in Dawar.",
            "Habba Khatoon spring, Kishanganga river and the villages around Dawar.",
            "Tulail valley where permitted, or a relaxed day in Dawar.",
            "Return to Srinagar.",
          ],
        },
      ],
      faqs: [
        { q: "When can I book a Gurez package?", a: "For travel between late May and October, when the Razdan Pass road is open." },
        { q: "How many days do I need for Gurez?", a: "Three to four days, with two nights in Gurez." },
      ],
    },
    sections: {
      "places-to-visit": {
        intro:
          "Gurez's sights stretch along the Kishanganga river from Dawar, the main village, east towards Tulail. The pyramid-shaped Habba Khatoon peak rises above Dawar, log-house villages line the river, and the drive in over the Razdan Pass is a sight in itself. Two days in the valley covers the main places.",
        blocks: [
          {
            heading: "Places to see in Gurez",
            items: [
              "Dawar: the main village, with the market, the river and traditional log houses.",
              "Habba Khatoon peak and spring: named after the 16th-century poet-queen of Kashmir.",
              "Kishanganga river: riverside walks, trout and camps along its banks.",
              "Razdan Pass: the high pass on the way in, with wide views back over the Wular basin.",
              "Tulail valley: further east and higher, open to visitors depending on current rules.",
              "Wanpora, Badwan and Chorwan: villages of wooden houses along the valley.",
              "Kanzalwan and the meadows around it.",
              "Wular lake viewpoints near Bandipora on the way.",
            ],
          },
        ],
        faqs: [
          { q: "What are the main places to see in Gurez?", a: "Dawar, Habba Khatoon peak and spring, the Kishanganga river, Tulail valley where allowed, and the Razdan Pass on the way." },
          { q: "Can tourists visit Tulail?", a: "Access depends on current rules near the Line of Control. Confirm with a local agent before planning." },
        ],
      },
      "how-to-reach": {
        intro:
          "Gurez is reached only by road from Srinagar, about 125 to 130 km and six to seven hours via Bandipora and the Razdan Pass. The road usually opens in late May or June once snow is cleared and closes with heavy snow, often in November. There is no airport or railway nearby; Srinagar airport is the gateway.",
        blocks: [
          {
            heading: "Ways to reach Gurez",
            items: [
              "Private cab from Srinagar: the usual way; leave early to cross the Razdan Pass in daylight.",
              "Shared vehicles from Bandipora: run in season and are slower and less predictable.",
              "Srinagar to Bandipora: about 60 km; Bandipora to Dawar: about 70 km over the pass.",
              "Carry original ID and register at checkpoints; foreign nationals usually need prior permission.",
            ],
          },
        ],
        faqs: [
          { q: "How do I reach Gurez from Srinagar?", a: "By road via Bandipora and the Razdan Pass, about 125 to 130 km and six to seven hours." },
          { q: "When is the Gurez road open?", a: "Usually from late May or June until heavy snow closes the Razdan Pass, often in November." },
        ],
      },
    },
  },
};
