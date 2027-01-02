import type { GuideContent } from "@/lib/locations";

// Char Dham, Do Dham, Kedarnath and Badrinath (2027-01-01). Facts checked
// against the Uttarakhand Tourist Care registration portal, the Badrinath
// Kedarnath Temple Committee, the Rudraprayag, Chamoli and Uttarkashi district
// sites, and news reports of the April 2026 opening. Road distances are the
// usual operator figures. No 2027 opening date had been announced, so the copy
// gives the expected window and when each date is declared. Sources differ on
// the Kedarnath trek (16 or 17 km). No typed prices, caps or fares. No em dashes.

const REGISTRATION =
  "Registration is free and compulsory. Every pilgrim registers on the Uttarakhand Tourist Care portal (registrationandtouristcare.uk.gov.in) or its app before travelling, downloads the letter with its QR code and carries the same photo ID.";
const DATES_2027 =
  "No 2027 opening date had been declared when we last checked on 1 January 2027. Gangotri and Yamunotri traditionally open on Akshaya Tritiya, which falls on 9 May 2027. Badrinath's date is normally declared on Basant Panchami (11 February 2027) and Kedarnath's on Maha Shivratri (6 March 2027).";

export const YATRA_CIRCUITS: Record<string, GuideContent> = {
  "char-dham": {
    intro:
      "The Char Dham Yatra visits Uttarakhand's four Himalayan shrines in their traditional order, west to east: Yamunotri, Gangotri, Kedarnath and Badrinath. By road from Haridwar or Rishikesh it takes 10 to 12 days.",
    idealDuration: "10 to 12 days by road from Haridwar",
    bestMonths: "May to June, and September to October",
    gateway: "Haridwar or Rishikesh; Jolly Grant airport, Dehradun",
    packages: {
      intro:
        "A Char Dham Yatra package covers the drive, stays and planning for all four shrines: Yamunotri, Gangotri, Kedarnath and Badrinath. By road it takes 10 to 12 days from Haridwar or Rishikesh, and 12 to 13 from Delhi. Two shrines need a walk: about 6 km to Yamunotri from Janki Chatti, and 16 to 17 km to Kedarnath from Gaurikund. Gangotri and Badrinath are reached by road.\n\n" +
        DATES_2027 +
        " Last year the season opened earlier, with Yamunotri and Gangotri on 19 April, Kedarnath on 22 April and Badrinath on 23 April. Ask for flexible terms if you book before the dates are out.\n\nThe packages are planned to order by verified agents. Send your month, group size, the age of the oldest traveller and whether anyone needs a pony, palki or helicopter, and compare up to 3 free quotes.",
      itineraries: [
        {
          title: "11-day Char Dham Yatra itinerary from Haridwar",
          days: [
            "Haridwar to Barkot by way of Mussoorie, about 210 km. Rest and let the group adjust to the height.",
            "Barkot to Janki Chatti, 45 km, then the 6 km walk to Yamunotri. Darshan, walk down and return to Barkot.",
            "Barkot to Uttarkashi, about 100 km. Evening at the Kashi Vishwanath temple.",
            "Uttarkashi to Gangotri and back, about 100 km each way, with a stop at Harsil.",
            "Uttarkashi to Guptkashi, about 230 km. This is the longest drive, so leave early.",
            "Guptkashi to Sonprayag, 30 km, shuttle to Gaurikund, then the walk to Kedarnath. Night near the temple.",
            "Morning darshan at Kedarnath, walk down and return to Guptkashi.",
            "Guptkashi to Joshimath, about 160 km, by Chopta or Rudraprayag.",
            "Joshimath to Badrinath, 45 km. Tapt Kund, darshan and Mana village. Night in Badrinath.",
            "Badrinath to Rudraprayag or Srinagar (Garhwal), with a stop at Nandprayag and Karnaprayag.",
            "Drive to Haridwar or Rishikesh, by way of Devprayag.",
          ],
        },
        {
          title: "10-day Char Dham plan for fit groups",
          days: [
            "Haridwar or Rishikesh to Barkot.",
            "Yamunotri walk and darshan, night in Barkot.",
            "Barkot to Uttarkashi.",
            "Gangotri darshan, night in Uttarkashi.",
            "Uttarkashi to Guptkashi or Sitapur.",
            "Walk to Kedarnath, evening aarti, night near the temple.",
            "Walk down, night in Guptkashi.",
            "Guptkashi to Badrinath, a full day on the road.",
            "Early darshan, Mana village, then drive to Rudraprayag.",
            "Rudraprayag to Haridwar. This plan has no spare day, so it suits September and October better than the monsoon.",
          ],
        },
      ],
      blocks: [
        {
          heading: "What a Char Dham package usually includes",
          items: [
            "A car, tempo traveller or bus with a driver who knows the hill roads. Driver allowance, tolls and parking should be written into the quote.",
            "Hotels or camps in Barkot, Uttarkashi, Guptkashi, Kedarnath and Badrinath. Ask for names, since standards near the shrines are simple at every price.",
            "Breakfast and dinner on most plans. Food at and near the temples is vegetarian.",
            "Help with registration. The registration itself is free, so nobody should charge a government fee for it.",
          ],
        },
        {
          heading: "What is usually extra",
          items: [
            "Ponies, palkis and porters on the Yamunotri and Kedarnath paths, paid at the official counters.",
            "Kedarnath helicopter tickets, sold only on the IRCTC HeliYatra site.",
            "Special puja, lunches, room heaters and personal expenses.",
            "Extra nights if a road is blocked. Ask each agent in writing who pays for these.",
          ],
        },
        {
          heading: "What changes the price of a Char Dham Yatra",
          items: [
            "Vehicle sharing. The same car costs far less per person with five or six people than with two.",
            "Month. May and June are the dearest weeks, and September and October are usually easier.",
            "Where you sleep at Kedarnath. Rooms by the temple are few and cost more than camps lower down.",
            "Starting city. A Delhi start adds two days of vehicle and hotels compared with Haridwar.",
            "Helicopter legs, which are charged separately by weight and helipad.",
          ],
        },
        {
          heading: "Char Dham Yatra by helicopter",
          body: "Two different things are sold under this name. Shuttle flights carry pilgrims only to Kedarnath, from helipads around Phata, Sersi and Guptkashi, and are booked only on heliyatra.irctc.co.in. Full Char Dham charters fly from Dehradun and cover all four shrines in about 5 to 6 days. Both stop flying in poor weather, so keep a spare day and read the refund terms before you pay.",
        },
        {
          heading: "Char Dham with parents and senior citizens",
          body: "Plan 12 days instead of 10, so no day has both a long drive and a walk. Two nights at Barkot and two at Guptkashi help the body adjust. Book a palki or pony for Yamunotri, try for a Kedarnath shuttle flight, and keep the walk as a backup only if the doctor agrees. Anyone with heart, lung or blood pressure trouble should have a check-up before booking.",
        },
        {
          heading: "Registration and rules to know before you book",
          items: [
            REGISTRATION,
            "The registration is checked on the route and at the shrines, so keep a printed copy as well as the phone copy.",
            "Last season, phones were banned inside the Kedarnath temple premises and vehicles were stopped on hill roads from 10 pm to 4 am. Check the 2027 rules before you leave.",
            "Uttarakhand Tourism's toll-free helpline is 1364.",
          ],
        },
      ],
      faqs: [
        { q: "How many days are needed for the Char Dham Yatra?", a: "Plan 10 to 12 days by road from Haridwar or Rishikesh, and 12 to 13 days from Delhi. Helicopter charters from Dehradun take about 5 to 6 days." },
        { q: "When will Char Dham Yatra 2027 start?", a: "The dates were not declared as of 1 January 2027. Gangotri and Yamunotri traditionally open on Akshaya Tritiya, 9 May 2027. Kedarnath's date is normally declared on Maha Shivratri, 6 March 2027, and Badrinath's on Basant Panchami, 11 February 2027." },
        { q: "How much does a Char Dham Yatra package cost?", a: "It depends on the starting city, group size, vehicle, hotels, month and any helicopter leg. Groups of five or six sharing one vehicle pay the least per person. Share your dates and compare up to 3 written quotes for the same plan." },
        { q: "Is registration compulsory for the Char Dham Yatra?", a: "Yes. Every pilgrim must register on the Uttarakhand Tourist Care portal or app before travelling. It is free." },
        { q: "Which Char Dham should be visited first?", a: "Yamunotri, then Gangotri, Kedarnath and Badrinath. The order runs west to east and is also the easiest by road." },
        { q: "Which of the Char Dham need a trek?", a: "Yamunotri, about 6 km each way from Janki Chatti, and Kedarnath, 16 to 17 km each way from Gaurikund. Gangotri and Badrinath are reached by road." },
        { q: "Can senior citizens do the Char Dham Yatra?", a: "Many do, with a slower 12-day plan, a palki or pony at Yamunotri, and a helicopter or palki for Kedarnath. A medical check-up before booking is strongly advised." },
        { q: "Is it safe to do Char Dham in July and August?", a: "These are the riskiest months. Heavy rain brings landslides and road closures. Choose May, June, September or October if you can, and keep two spare days if you cannot." },
      ],
      fromOrigins: {
        delhi: {
          intro:
            "A Char Dham Yatra package from Delhi takes 12 to 13 days, a day or two more than a Haridwar start. Delhi to Haridwar is about 220 km, or 5 to 6 hours by road, and trains from Delhi reach Haridwar and Rishikesh in about the same time.\n\nYou can take one vehicle from Delhi all the way, or ride the train to Haridwar and start the hill drive from there. The train costs less and spares older travellers a long first day. One vehicle is simpler for families with luggage.",
          itineraries: [
            {
              title: "12-day Char Dham Yatra itinerary from Delhi",
              days: [
                "Delhi to Haridwar, about 220 km. Evening Ganga aarti at Har Ki Pauri.",
                "Haridwar to Barkot by way of Mussoorie, about 210 km.",
                "Janki Chatti, the 6 km walk to Yamunotri, and back to Barkot.",
                "Barkot to Uttarkashi, about 100 km.",
                "Gangotri darshan and back to Uttarkashi, with a stop at Harsil.",
                "Uttarkashi to Guptkashi, about 230 km.",
                "Sonprayag, shuttle to Gaurikund and the walk to Kedarnath.",
                "Morning darshan, walk down and night in Guptkashi.",
                "Guptkashi to Joshimath, about 160 km.",
                "Joshimath to Badrinath, Tapt Kund, darshan and Mana village.",
                "Badrinath to Rudraprayag or Srinagar (Garhwal).",
                "Drive to Haridwar or Rishikesh, then on to Delhi by evening train or road.",
              ],
            },
          ],
          faqs: [
            { q: "How far is the Char Dham route from Delhi?", a: "The road circuit from Delhi and back is roughly 1,800 to 2,000 km, depending on side trips and where you sleep." },
            { q: "Is it better to start from Delhi or Haridwar?", a: "Start from Haridwar if you can reach it by train: it saves vehicle days and a tiring first drive. Start from Delhi if you have a full group and a lot of luggage." },
            { q: "Can I fly for the Char Dham Yatra from Delhi?", a: "Yes. Fly to Jolly Grant airport near Dehradun, about an hour or less from Rishikesh by road, and meet your vehicle there." },
          ],
        },
      },
    },
  },

  "do-dham": {
    intro:
      "The Do Dham Yatra covers Kedarnath and Badrinath, the two most visited shrines of the Char Dham. By road it takes 6 to 7 days from Haridwar or Rishikesh, and 8 days from Delhi.",
    idealDuration: "6 to 7 days from Haridwar, 8 from Delhi",
    bestMonths: "May to June, and September to October",
    gateway: "Haridwar or Rishikesh; Jolly Grant airport, Dehradun",
    packages: {
      durations: {
        "6-nights-7-days": {
          intro:
            "Seven days is the standard length for a Do Dham Yatra from Haridwar or Rishikesh. It gives one day to reach Guptkashi, two for Kedarnath with a night near the temple, two for Joshimath and Badrinath, and two for the drive back.\n\nThe plan has no spare day. It works well in May, June, late September and October. In the monsoon, or with parents, take the 9-day version instead.",
          faqs: [{ q: "Can the 7-day Do Dham plan start from Delhi?", a: "Add one day, so 8 in all. Delhi to Haridwar takes 5 to 6 hours and is best done the day before the hill drive." }],
        },
        "8-nights-9-days": {
          intro:
            "A 9-day Do Dham Yatra suits families with parents or children. It splits the first hill drive, keeps a rest day after Kedarnath, and leaves room for a closed road or a cancelled helicopter.\n\nIf the weather is kind, use the spare day for Chopta and Tungnath, or for Auli above Joshimath.",
          faqs: [{ q: "Who should choose 9 days for Do Dham?", a: "Groups with senior citizens or children, anyone flying to Kedarnath by helicopter, and anyone travelling between July and mid-September." }],
        },
      },
      intro:
        "A Do Dham Yatra package covers Kedarnath and Badrinath in one trip. It takes 6 to 7 days from Haridwar or Rishikesh and about 8 days from Delhi. Kedarnath needs a walk of 16 to 17 km each way from Gaurikund, or a pony, palki or helicopter. Badrinath is reached by road.\n\n" +
        DATES_2027 +
        " Travel only after both temples are open, since they open on different days.\n\nChoose Do Dham if you have a week, want both a Shiva and a Vishnu shrine, or are travelling with parents who would find the full Char Dham too long. Send your dates and compare up to 3 free quotes from verified agents.",
      itineraries: [
        {
          title: "7-day Do Dham Yatra itinerary from Haridwar",
          days: [
            "Haridwar to Guptkashi by way of Devprayag and Rudraprayag, about 200 km. Early night.",
            "Guptkashi to Sonprayag, shuttle to Gaurikund, and the walk to Kedarnath. Evening aarti and night near the temple.",
            "Morning darshan at Kedarnath, walk down and return to Guptkashi.",
            "Guptkashi to Joshimath by Chopta, about 160 km. Fit travellers can add the Tungnath walk by leaving early.",
            "Joshimath to Badrinath, 45 km. Tapt Kund, darshan, evening aarti.",
            "Mana village in the morning, then drive to Rudraprayag or Srinagar (Garhwal).",
            "Return to Haridwar or Rishikesh.",
          ],
        },
        {
          title: "9-day relaxed Do Dham plan for families and seniors",
          days: [
            "Haridwar to Rudraprayag, with a stop at Devprayag.",
            "Rudraprayag to Guptkashi or Phata, a short drive, then rest.",
            "To Kedarnath by helicopter, palki or pony. Night near the temple.",
            "Darshan and return to Guptkashi.",
            "Rest day: Triyuginarayan or Ukhimath.",
            "Guptkashi to Joshimath.",
            "Joshimath to Badrinath and darshan.",
            "Mana village, then drive to Rudraprayag.",
            "Return to Haridwar.",
          ],
        },
      ],
      blocks: [
        {
          heading: "Do Dham or Char Dham: which to choose",
          items: [
            "Time: Do Dham takes 6 to 7 days from Haridwar, Char Dham 10 to 12.",
            "Walking: Do Dham has one long walk, to Kedarnath. Char Dham adds the 6 km Yamunotri path.",
            "Driving: Do Dham skips the long Uttarkashi to Guptkashi day.",
            "Tradition: pilgrims who want the complete yatra visit all four, starting at Yamunotri.",
          ],
        },
        {
          heading: "What to check in a Do Dham quote",
          items: [
            "The night at Kedarnath: room, dormitory or tent, and how far from the temple.",
            "Whether the vehicle is private or shared, and how many seats are filled.",
            "Meals included, by name of meal.",
            "What happens, and who pays, if rain closes the road.",
            "Pony, palki and helicopter costs, which are normally not included.",
          ],
        },
        {
          heading: "Adding Tungnath and Chopta",
          body: "Chopta lies on the road between Guptkashi and Badrinath. From there a paved path of about 3.5 km climbs to Tungnath, one of the Panch Kedar temples. It adds half a day, or a full day with a night in Chopta. Skip it if anyone is tired after Kedarnath.",
        },
        {
          heading: "Registration for Do Dham",
          items: [REGISTRATION, "Add both Kedarnath and Badrinath, with their dates, to the same registration.", "Register before you book a Kedarnath helicopter ticket."],
        },
      ],
      faqs: [
        { q: "How many days are required for Do Dham Yatra?", a: "Six to seven days from Haridwar or Rishikesh, and about eight from Delhi. Add a day or two for senior citizens or the monsoon months." },
        { q: "Which two dhams are in the Do Dham Yatra?", a: "Kedarnath, dedicated to Lord Shiva, and Badrinath, dedicated to Lord Vishnu. Both are in Uttarakhand." },
        { q: "Should I visit Kedarnath or Badrinath first?", a: "Kedarnath first. It is the order of the full yatra, and it puts the hard walk early and the easy road visit last." },
        { q: "What is the distance between Kedarnath and Badrinath?", a: "About 240 km by road from Gaurikund, through Guptkashi and Joshimath, after the walk down from Kedarnath. Allow a full day, or two easier ones." },
        { q: "What does a Do Dham package cost?", a: "It depends on group size, vehicle, month, hotels and whether you start in Delhi or Haridwar. Ask for written quotes on the same plan so you can compare them line by line." },
        { q: "Can Do Dham be done by helicopter?", a: "Shuttle flights serve Kedarnath and are booked only on the IRCTC HeliYatra site. Private charters from Dehradun can cover both shrines in a day or two, weather permitting." },
      ],
      fromOrigins: {
        delhi: {
          intro:
            "A Do Dham Yatra package from Delhi takes about 8 days: one day to reach Haridwar or Rishikesh, six for Kedarnath and Badrinath, and one to return. Delhi to Haridwar is about 220 km, or 5 to 6 hours by road or train.\n\nAn overnight train or bus to Haridwar saves a day, but the next day's mountain drive is long. Travellers with parents or children should sleep in Haridwar or Rishikesh first.",
          itineraries: [
            {
              title: "8-day Do Dham Yatra itinerary from Delhi",
              days: [
                "Delhi to Haridwar or Rishikesh. Ganga aarti in the evening.",
                "Drive to Guptkashi by way of Devprayag and Rudraprayag, about 200 km.",
                "Sonprayag, Gaurikund and the walk to Kedarnath.",
                "Morning darshan, walk down, night in Guptkashi.",
                "Guptkashi to Joshimath, about 160 km.",
                "Badrinath darshan, Tapt Kund and Mana village.",
                "Badrinath to Rudraprayag or Rishikesh.",
                "Return to Delhi.",
              ],
            },
          ],
          faqs: [
            { q: "How far are Kedarnath and Badrinath from Delhi?", a: "Gaurikund, where the Kedarnath walk begins, is about 450 km from Delhi by road. Badrinath is about 540 km." },
            { q: "Can I do Kedarnath and Badrinath from Delhi in 5 days?", a: "It leaves no rest and no room for a closed road, so we do not advise it. Visit one shrine in 5 days, or allow 8 for both." },
          ],
        },
      },
    },
  },
};

export const YATRA_CITIES: Record<string, GuideContent> = {
  kedarnath: {
    intro:
      "Kedarnath is one of the twelve Jyotirlingas of Lord Shiva and the third stop of the Char Dham Yatra, at about 3,586 m in Rudraprayag district, Uttarakhand. The road ends at Gaurikund, and the last 16 to 17 km are covered on foot, by pony, by palki or by helicopter.\n\nThe stone temple stands at the head of the Mandakini valley below snow peaks. It is open for about six months a year, from April or May until Bhai Dooj after Diwali. In winter the deity is worshipped at the Omkareshwar temple in Ukhimath.",
    highlights: [
      "Darshan at one of the twelve Jyotirlingas",
      "Evening aarti below the Kedarnath peaks",
      "Bhairavnath temple, a short climb with a view over the valley",
      "The samadhi of Adi Shankaracharya behind the temple",
      "Triyuginarayan temple near Sonprayag, linked to the wedding of Shiva and Parvati",
    ],
    idealDuration: "5 days from Haridwar, with one night at Kedarnath",
    bestMonths: "May to June, and September to October",
    gateway: "Haridwar or Rishikesh by rail; Jolly Grant airport, Dehradun",
    facts: [
      { label: "Altitude", value: "About 3,586 m (Rudraprayag district)" },
      { label: "Walk", value: "16 to 17 km each way from Gaurikund" },
      { label: "Registration", value: "Free and compulsory, on the Uttarakhand Tourist Care portal" },
      { label: "Helicopter", value: "Booked only on heliyatra.irctc.co.in" },
      { label: "Temple season", value: "April or May to Bhai Dooj; 2027 date normally declared on Maha Shivratri, 6 March 2027" },
      { label: "Pilgrim helpline", value: "+91 85340 01008 (temple committee)" },
    ],
    bestTimeToVisit:
      "The best time to visit Kedarnath is May to June, or mid-September to October. May and June have the longest days and the biggest crowds. Mid-September and October bring clear views and shorter queues, with nights near or below freezing.\n\nJuly and August are the monsoon. Rain causes landslides on the road and slippery stretches on the path, and helicopters often cannot fly. The temple is closed from about November to April.",
    seasons: [
      { name: "Opening weeks", months: "Late April to June", note: "Cold nights, snow beside the path early on, and the longest queues." },
      { name: "Monsoon", months: "July to mid-September", note: "Landslides and cancelled flights. Keep two spare days if you must travel." },
      { name: "Autumn", months: "Mid-September to early November", note: "Clear skies, fewer people and freezing nights. The temple closes on Bhai Dooj." },
      { name: "Winter", months: "Mid-November to April", note: "Temple closed under snow. Worship moves to Ukhimath." },
    ],
    howToReach: {
      air: "Jolly Grant airport near Dehradun is the nearest airport. The district administration puts it about 250 km from Kedarnath. Hire a car there, or go to Rishikesh first.",
      rail: "Rishikesh and Haridwar are the practical railheads. Rishikesh is about 210 km from Gaurikund by road.",
      road: "The usual route is Haridwar, Rishikesh, Devprayag, Srinagar (Garhwal), Rudraprayag, Guptkashi and Sonprayag. Private vehicles stop at Sonprayag. A shuttle covers the last 5 km to Gaurikund, where the walk begins.",
      local: "From Gaurikund you walk or hire a pony, palki or porter at the official counters. Shuttle helicopters fly from helipads around Phata, Sersi and Guptkashi.",
    },
    thingsToKnow: [
      REGISTRATION,
      "Start the walk early in the morning. Entry at Gaurikund is stopped for the day once it gets late, and the cut-off can change with the weather.",
      "Last year, phones were banned inside the temple premises, with lockers nearby. Check the current rule before you queue.",
      "Carry a warm jacket, gloves, a rain poncho, shoes with grip, your own medicines and some cash.",
      "Spend a night around Guptkashi or Sonprayag before you climb. If you have a severe headache, vomiting or trouble breathing, stop and go down.",
      "Never pay for a helicopter ticket by phone, WhatsApp or any site other than heliyatra.irctc.co.in.",
    ],
    faqs: [
      { q: "What is the height of Kedarnath temple?", a: "About 3,586 m above sea level, according to the Rudraprayag district administration." },
      { q: "How long is the Kedarnath trek?", a: "16 to 17 km each way from Gaurikund. Most fit walkers take 6 to 8 hours up and 4 to 6 hours down." },
      { q: "When does Kedarnath open in 2027?", a: "The date had not been declared as of 1 January 2027. It is normally declared on Maha Shivratri, 6 March 2027. Last year the temple opened on 22 April." },
      { q: "Can I go to Kedarnath by car?", a: "Only as far as Sonprayag. A shuttle takes you to Gaurikund, and the rest is on foot, by pony, by palki or by helicopter." },
      { q: "Is Kedarnath one of the Char Dham?", a: "Yes. It is the third shrine of Uttarakhand's Char Dham, after Yamunotri and Gangotri and before Badrinath." },
      { q: "Where is Kedarnath worshipped in winter?", a: "At the Omkareshwar temple in Ukhimath, Rudraprayag district." },
    ],
    guideDescription:
      "Kedarnath guide: 16 to 17 km trek from Gaurikund, best months, route from Haridwar, free registration, helicopter booking and how the 2027 opening date is set.",
    packages: {
      durations: {
        "4-nights-5-days": {
          intro:
            "Five days from Haridwar or Rishikesh is the usual length for Kedarnath. You drive to Guptkashi on day one, walk up on day two, sleep near the temple, come down on day three, and have two easy days to return.\n\nThe fourth day is also your buffer. If fog stops the helicopter or rain closes the path, you can move the climb by a day without losing your darshan.",
          faqs: [{ q: "Can Kedarnath be done in 4 days from Haridwar?", a: "Yes, by driving straight back from Guptkashi on the fourth day. You lose the spare day, so avoid this in the monsoon." }],
        },
        "5-nights-6-days": {
          intro:
            "Six days lets you add Chopta and Tungnath after Kedarnath, or start from Delhi without rushing. Tungnath is one of the Panch Kedar temples and needs a walk of about 3.5 km from Chopta.\n\nFrom Delhi, the extra day goes to reaching Haridwar or Rishikesh, and Chopta is left out.",
          faqs: [{ q: "Is Tungnath hard after the Kedarnath trek?", a: "It is short but steady uphill. Rest for an afternoon in Chopta first, and skip it if anyone has sore knees." }],
        },
      },
      intro:
        "A Kedarnath Yatra package takes 4 to 5 days from Haridwar or Rishikesh and 5 to 6 from Delhi. It covers the drive to Guptkashi or Sonprayag, hotels before and after the climb, and a night near the temple. The last 16 to 17 km from Gaurikund are on foot, by pony, by palki or by helicopter.\n\nThe 2027 opening date had not been declared as of 1 January 2027. It is normally declared on Maha Shivratri, 6 March 2027, and the temple opened on 22 April last year. Rooms near the temple for the first weeks go quickly once the date is out.\n\nTell us your month, group size and how each person plans to go up. Up to 3 verified agents send written quotes you can compare.",
      itineraries: [
        {
          title: "5-day Kedarnath Yatra itinerary from Haridwar",
          days: [
            "Haridwar to Guptkashi by way of Devprayag and Rudraprayag, about 200 km.",
            "Guptkashi to Sonprayag, shuttle to Gaurikund, then the walk to Kedarnath. Evening aarti and night near the temple.",
            "Morning darshan and Bhairavnath temple, then walk down and sleep in Guptkashi.",
            "Triyuginarayan or Ukhimath, then drive to Rudraprayag. This is also your spare day for weather.",
            "Return to Haridwar or Rishikesh.",
          ],
        },
        {
          title: "6-day Kedarnath with Tungnath and Chopta",
          days: [
            "Haridwar to Guptkashi.",
            "Walk to Kedarnath and night near the temple.",
            "Darshan, walk down and night in Guptkashi.",
            "Guptkashi to Chopta by way of Ukhimath. Rest in the afternoon.",
            "Walk about 3.5 km to Tungnath, and on to Chandrashila if the weather is clear. Drive to Rudraprayag.",
            "Return to Haridwar.",
          ],
        },
      ],
      blocks: [
        {
          heading: "On foot, by pony, by palki or by helicopter",
          items: [
            "On foot: 6 to 8 hours up for a fit walker. Free, and the path has tea stalls, toilets and medical posts.",
            "Pony: 4 to 6 hours. Hire only at the official counter and keep the slip.",
            "Palki: carried by four people, for those who cannot walk or ride.",
            "Helicopter: a few minutes in the air, but seats are limited and fog or rain cancels flights.",
          ],
        },
        {
          heading: "How to book a Kedarnath helicopter",
          items: [
            "Complete the yatra registration first, for every passenger.",
            "Book only on heliyatra.irctc.co.in. The temple committee and the state portal both name it as the only site.",
            "Seats are released in phases, so check the portal once the temple date is declared.",
            "Carry the same photo ID used for the booking. Extra charges can apply by body weight.",
            "Agents cannot hold guaranteed seats. Be careful with anyone who promises one.",
          ],
        },
        {
          heading: "Where you sleep on a Kedarnath package",
          body: "Guptkashi has the widest choice of hotels. Phata, Sitapur and Sonprayag are closer to the start of the walk. At Kedarnath there are simple rooms, dormitories and tents, with heating and hot water limited. Ask the agent which place is booked and how far it is from the temple.",
        },
        {
          heading: "Registration and temple rules",
          items: [REGISTRATION, "Keep the QR letter and ID ready at Sonprayag and at the temple.", "Phones were not allowed inside the temple premises last year, so leave them in a locker."],
        },
      ],
      faqs: [
        { q: "How many days are enough for Kedarnath?", a: "Four to five days from Haridwar or Rishikesh, and five to six from Delhi, with one night near the temple." },
        { q: "How much does a Kedarnath Yatra package cost?", a: "It depends on the starting city, group size, month, hotel and how you go up. Pony, palki and helicopter costs are normally separate. Compare written quotes for the same plan." },
        { q: "Is a helicopter included in Kedarnath packages?", a: "Usually not. Shuttle tickets are sold only on the IRCTC HeliYatra site, in each passenger's name." },
        { q: "Is the Kedarnath trek difficult for beginners?", a: "It is a long, steady climb at altitude. Healthy beginners manage it with a few weeks of daily walking, an early start and a slow pace." },
        { q: "Can I return from Kedarnath the same day?", a: "It is possible by helicopter. On foot it means over 32 km in a day at altitude, so a night at the top is the safer plan." },
      ],
      fromOrigins: {
        delhi: {
          intro:
            "A Kedarnath Yatra package from Delhi takes 5 to 6 days. Gaurikund, where the walk begins, is about 450 km from Delhi. Most groups sleep in Haridwar or Rishikesh on the first night and in Guptkashi on the second.\n\nA train from Delhi to Haridwar or Rishikesh, then a cab, is the easiest way for small groups. Flying to Jolly Grant airport near Dehradun saves half a day.",
          itineraries: [
            {
              title: "6-day Kedarnath itinerary from Delhi",
              days: [
                "Delhi to Haridwar or Rishikesh, about 220 to 240 km. Evening Ganga aarti.",
                "Drive to Guptkashi or Sonprayag, about 200 km of hill road.",
                "Shuttle to Gaurikund and the walk to Kedarnath. Night near the temple.",
                "Morning darshan, walk down and night in Guptkashi.",
                "Drive to Rishikesh.",
                "Return to Delhi, or use this as the spare day for weather.",
              ],
            },
          ],
          faqs: [
            { q: "How far is Kedarnath from Delhi?", a: "About 450 km by road to Gaurikund, then 16 to 17 km on foot." },
            { q: "Is there a direct train from Delhi to Kedarnath?", a: "No. Trains run to Haridwar and Rishikesh, and the rest is by road and on foot." },
          ],
        },
      },
    },
  },

  badrinath: {
    intro:
      "Badrinath is the temple of Lord Vishnu on the Alaknanda river in Chamoli district, Uttarakhand, and the last stop of the Char Dham Yatra. It stands at about 3,300 m between the Nar and Narayan ranges and is reached by road, about 45 km beyond Joshimath.\n\nPilgrims bathe at the hot spring of Tapt Kund before darshan. Mana village is 3 km further on. The temple is open from April or May to November, and in winter worship moves to the Joshimath area.",
    highlights: [
      "Darshan at the Badrinath temple, with its painted front facing the river",
      "A bath at the Tapt Kund hot spring",
      "Mana village, Vyas Gufa and Bhim Pul",
      "The walk to Vasudhara Falls",
      "Sunrise on Neelkanth peak on a clear day",
    ],
    idealDuration: "4 days from Haridwar or Rishikesh",
    bestMonths: "May to June, and September to October",
    gateway: "Rishikesh or Haridwar by rail; Jolly Grant airport, Dehradun",
    facts: [
      { label: "Altitude", value: "About 3,300 m" },
      { label: "Access", value: "By road, 45 km from Joshimath. No trek." },
      { label: "Distance", value: "About 320 km from Haridwar" },
      { label: "Registration", value: "Free and compulsory, on the Uttarakhand Tourist Care portal" },
      { label: "Temple season", value: "April or May to November; 2027 date normally declared on Basant Panchami, 11 February 2027" },
      { label: "Pilgrim helpline", value: "+91 89790 01008 (temple committee)" },
    ],
    bestTimeToVisit:
      "May, June, September and October are the best months for Badrinath. May and June are busiest. September and October are clearer and quieter, with cold nights.\n\nJuly and August bring heavy rain and landslides on the Joshimath road. The temple closes in November and the town empties for winter.",
    seasons: [
      { name: "Summer", months: "May to June", note: "Cool days, cold nights and the longest queues." },
      { name: "Monsoon", months: "July to mid-September", note: "Landslides can close the highway for hours or days." },
      { name: "Autumn", months: "Mid-September to early November", note: "Clear mountain views and shorter queues." },
      { name: "Winter", months: "Mid-November to April", note: "Temple closed." },
    ],
    howToReach: {
      air: "Jolly Grant airport near Dehradun is the nearest practical airport.",
      rail: "Rishikesh and Haridwar are the usual railheads. Continue by car or bus.",
      road: "From Haridwar it is about 320 km by way of Rishikesh, Devprayag, Rudraprayag, Karnaprayag and Joshimath. Break the drive at Pipalkoti or Joshimath.",
      local: "The temple is a short walk from the parking area. Shared cabs run to Mana village.",
    },
    thingsToKnow: [
      REGISTRATION,
      "Bathe at Tapt Kund before darshan if you wish. Test the water first, as it is hot.",
      "Carry warm clothes even in June.",
      "Do not plan to drive at night. Hill roads were closed to vehicles from 10 pm to 4 am last season.",
      "Phones and cameras are restricted around the temple. Read the notice at the gate.",
      "Keep one spare day in July, August and early September.",
    ],
    faqs: [
      { q: "Is there a trek to Badrinath?", a: "No. The road goes up to the town, and the temple is a short walk from the parking area." },
      { q: "When will Badrinath open in 2027?", a: "The date had not been declared as of 1 January 2027. It is normally declared on Basant Panchami, 11 February 2027. Last year it opened on 23 April." },
      { q: "How far is Badrinath from Haridwar?", a: "About 320 km. Allow 10 to 12 hours of driving, best split over two days." },
      { q: "What is Mana village known for?", a: "It is the last village before the border on this road, 3 km from Badrinath, with Vyas Gufa, Ganesh Gufa and Bhim Pul on the Saraswati river." },
      { q: "Is Badrinath suitable for senior citizens?", a: "It is the easiest of the four dhams along with Gangotri, since there is no climb. Break the drive and rest on arrival, as the town is above 3,000 m." },
    ],
    guideDescription:
      "Badrinath guide: reached by road, no trek. Best months, route from Haridwar by Joshimath, Tapt Kund, Mana village, registration and how the 2027 date is set.",
    packages: {
      durations: {
        "3-nights-4-days": {
          intro:
            "Four days from Haridwar covers Badrinath at a steady pace: one long day to Joshimath or Pipalkoti, a short drive to the temple, one night there, and two days for Mana village and the way back.\n\nThere is no climb, so this plan suits parents and young children. Ask for the first night in Pipalkoti or Joshimath, which are lower and warmer than Badrinath.",
          faqs: [{ q: "Is one night at Badrinath enough?", a: "Yes. You can attend the evening aarti, have morning darshan, and visit Mana village before you leave." }],
        },
        "5-nights-6-days": {
          intro:
            "Six days adds Auli to a Badrinath trip. Auli is a high meadow above Joshimath with wide views of Nanda Devi on a clear day. The extra time also breaks the drive from Haridwar into two shorter days.\n\nIt is a good choice for families who want both a pilgrimage and a hill holiday.",
          faqs: [{ q: "Should Auli come before or after Badrinath?", a: "Before. A night around Joshimath and Auli helps the body adjust to the height before you sleep at Badrinath." }],
        },
      },
      intro:
        "A Badrinath Yatra package takes about 4 days from Haridwar or Rishikesh. The road goes all the way, so it is the simplest of the four dhams for parents and young children. Most plans stop at Joshimath or Pipalkoti on the way up, stay one night in Badrinath, and include Mana village.\n\nThe 2027 opening date had not been declared as of 1 January 2027. It is normally declared on Basant Panchami, 11 February 2027, and the temple opened on 23 April last year.\n\nAdd Kedarnath for a 7-day Do Dham trip, or Auli or the Valley of Flowers if you have more time. Share your dates to compare up to 3 free quotes.",
      itineraries: [
        {
          title: "4-day Badrinath Yatra itinerary from Haridwar",
          days: [
            "Haridwar to Joshimath or Pipalkoti by way of Devprayag and Rudraprayag.",
            "Drive to Badrinath, 45 km from Joshimath. Tapt Kund, darshan and evening aarti.",
            "Mana village and Bhim Pul, then drive down to Rudraprayag or Srinagar (Garhwal).",
            "Return to Haridwar or Rishikesh.",
          ],
        },
        {
          title: "6-day Badrinath with Auli",
          days: [
            "Haridwar to Rudraprayag.",
            "Rudraprayag to Joshimath, with a stop at Karnaprayag.",
            "Day in Auli for the mountain views.",
            "Joshimath to Badrinath and darshan.",
            "Mana village, then drive to Rudraprayag.",
            "Return to Haridwar.",
          ],
        },
      ],
      blocks: [
        {
          heading: "What to ask before you book",
          items: [
            "Is the hotel in Badrinath, or down in Joshimath or Pipalkoti? Both work, but the plan changes.",
            "How far is the room from the temple, and is there hot water and a heater?",
            "Is the vehicle private for your group?",
            "What happens if the Joshimath road is closed?",
          ],
        },
        {
          heading: "Temples and stops on the way",
          items: [
            "Devprayag, where the Bhagirathi and Alaknanda meet to form the Ganga.",
            "Rudraprayag, Karnaprayag, Nandprayag and Vishnuprayag, the other four river meetings.",
            "Narsingh temple in Joshimath.",
            "Pandukeshwar, home of Yogadhyan Badri.",
          ],
        },
        { heading: "Registration for Badrinath", items: [REGISTRATION] },
      ],
      faqs: [
        { q: "How many days are needed for Badrinath?", a: "About 4 days from Haridwar or Rishikesh, and 5 to 6 from Delhi." },
        { q: "Can I visit Badrinath without Kedarnath?", a: "Yes. Many families visit Badrinath alone because it needs no climb." },
        { q: "What does a Badrinath package include?", a: "Usually a vehicle with driver, hotels, breakfast and dinner. Puja, lunches and side trips are extra unless the quote says so." },
      ],
    },
  },
};

// Second pass for the three main package pages (2 January 2027): questions the
// pages did not answer. Added to the live rows by scripts/sync-yatra-hubs.ts.
export const YATRA_HUB_MORE: { "char-dham": GuideContent; "do-dham": GuideContent; kedarnath: GuideContent } = {
  "char-dham": {
    packages: {
      blocks: [
        {
          heading: "The four shrines at a glance",
          items: [
            "Yamunotri, about 3,290 m: source of the Yamuna. A 6 km walk from Janki Chatti, hot springs, and rice cooked in Surya Kund as prasad.",
            "Gangotri, about 3,050 m: where the Ganga came to earth in the story of King Bhagirath. The road reaches the town, and pilgrims fill bottles with Ganga water here.",
            "Kedarnath, about 3,586 m: a Jyotirlinga of Lord Shiva, 16 to 17 km on foot from Gaurikund.",
            "Badrinath, about 3,130 m: the seat of Lord Vishnu beside the Alaknanda, with the Tapt Kund hot spring and Mana village 3 km further.",
          ],
        },
        {
          heading: "Best month for your Char Dham Yatra",
          items: [
            "Mid-May to mid-June: mild days and every service open, with the longest queues and the highest hotel rates.",
            "Mid-June to mid-September: monsoon. Landslides close roads, and the yatra is halted on the worst days.",
            "Late September and October: clear views, short queues and cold nights. Our first choice for most adults.",
            "The last week before closing: quiet and very cold, and some hotels have already shut.",
          ],
        },
        {
          heading: "Budget, standard or premium: what really differs",
          items: [
            "Budget: shared coach or tempo traveller, triple rooms or dharamshalas, and a tent at Kedarnath.",
            "Standard: private car or a small group, clean hotels with attached bathrooms in the base towns, and a simple room at Kedarnath.",
            "Premium: an Innova-type car for four people, the best available hotels, slower days, and help with a helicopter for Kedarnath.",
          ],
          body: "No plan can offer luxury at the shrines themselves. Extra money buys space in the car, better nights in Uttarkashi, Guptkashi and Joshimath, and spare days.",
        },
        {
          heading: "Who should think twice about the full yatra",
          body: "Officials in Uttarakhand have asked that pilgrims above 60, families with very young children and people who are ill be advised to avoid the yatra. Many older people still go and return happy, but only with a doctor's clearance and a slower plan. If you have doubts, choose Badrinath by road. Pregnant women, and anyone with recent heart, lung or joint surgery, should wait for another year.",
        },
        {
          heading: "Booking timeline for Char Dham 2027",
          items: [
            "January and February: fix the month, compare quotes and ask for terms that let you move the date.",
            "11 February and 6 March: the days on which the Badrinath and Kedarnath dates are normally declared.",
            "March: confirm the plan, register every traveller and pay the advance.",
            "April: book the Kedarnath helicopter when the official window opens, start walking daily, and see a doctor.",
            "One week before: print the registration letters, check road news and reconfirm the Kedarnath room.",
          ],
        },
        {
          heading: "Food, toilets and hotels on the route",
          body: "All food near the temples is vegetarian: dal, rice, roti, rajma, aloo paratha and tea. Jain meals are possible in larger towns if you ask a day ahead. Public toilets have improved but are basic, so carry paper and soap. Hotels give hot water by the bucket in many places, often only in the morning. Power cuts are common, and heaters are usually charged extra.",
        },
      ],
      faqs: [
        { q: "What should I ask before paying the advance for Char Dham?", a: "Ask for hotel names, the vehicle type, the Kedarnath stay, meals, who pays if a road closes, and the refund for each date. Get all of it in writing with the company's GST number." },
        { q: "Can we visit Hemkund Sahib or the Valley of Flowers with Char Dham?", a: "Yes, from Govindghat on the Badrinath road. Add three days, and travel from July to early September for the flowers, when rain is a risk." },
      ],
    },
  },
  "do-dham": {
    packages: {
      blocks: [
        {
          heading: "Kedarnath and Badrinath compared",
          items: [
            "Deity: Kedarnath is a Jyotirlinga of Lord Shiva. Badrinath is one of the holiest temples of Lord Vishnu.",
            "Height: Kedarnath about 3,586 m, Badrinath about 3,130 m.",
            "Access: 16 to 17 km on foot, pony, palki or by helicopter for Kedarnath. Road to the town for Badrinath.",
            "Stay: simple rooms and tents at Kedarnath. Proper hotels at Badrinath.",
            "Time: two days for Kedarnath, one for Badrinath, and a day on the road between them.",
          ],
        },
        {
          heading: "The road between the two shrines",
          body: "After the walk down you drive back through Sonprayag to Guptkashi. From there two roads lead to Badrinath. The higher one goes by Ukhimath and Chopta to Chamoli, with forest and snow views, and is best in dry weather. The lower one goes by Rudraprayag and Karnaprayag and is wider and safer in rain. Both meet before Joshimath. Leave by 7 am, as the last part to Badrinath is controlled and closes in the evening.",
        },
        {
          heading: "Best time for Do Dham",
          items: [
            "Mid-May to mid-June: reliable weather, heavy crowds and the earliest sell-out of Kedarnath rooms.",
            "July and August: the riskiest weeks. Both roads cross slide zones.",
            "Mid-September to October: our first choice. Clear peaks, short queues and freezing nights.",
            "November: Kedarnath closes on Bhai Dooj and Badrinath a little later, so check both dates.",
          ],
        },
        {
          heading: "Do Dham with parents or children",
          body: "Take nine days and not seven. Put a rest day after Kedarnath and avoid a climb and a long drive on the same date. Officials advise very young children, people above 60 and anyone who is ill against the yatra, so ask your doctor first. If one parent cannot go up to Kedarnath, they can rest at Guptkashi with a companion and join the family for Badrinath.",
        },
        {
          heading: "What to see on the way",
          items: [
            "Devprayag: the meeting of the Alaknanda and the Bhagirathi, where the river takes the name Ganga.",
            "Dhari Devi temple near Srinagar (Garhwal), on a platform above the river.",
            "Triyuginarayan: where Shiva and Parvati are said to have married.",
            "Ukhimath: the winter seat of Kedarnath.",
            "Joshimath: the Narsingh temple and the monastery founded by Shankaracharya.",
            "Mana: Vyas Cave, Bhim Pul and the start of the Vasudhara Falls walk.",
          ],
        },
      ],
      faqs: [
        { q: "Is Do Dham enough, or should I do all four?", a: "Do Dham is complete in itself for many families. Choose all four if you have 10 to 12 days and want the traditional order from Yamunotri to Badrinath." },
        { q: "How hard is Do Dham for a beginner?", a: "The only hard part is Kedarnath. Walk daily for a month before you go, or take a pony or palki. Badrinath needs just a short walk from the car park." },
      ],
    },
  },
  kedarnath: {
    packages: {
      blocks: [
        {
          heading: "Which Kedarnath package suits you",
          items: [
            "Walkers: five days from Haridwar, with a night at Sitapur and a night near the temple.",
            "Families with elders: six days, with a palki or helicopter and two nights at Guptkashi.",
            "Short of time: four days from Haridwar in dry months only, with no spare day.",
            "With Badrinath: take the seven-day Do Dham plan. Two separate trips cost far more.",
            "With Chopta and Tungnath: six days, for people who enjoy walking.",
          ],
        },
        {
          heading: "Weather and crowds through the season",
          items: [
            "Opening to mid-June: the busiest weeks. Queues can take hours, and nights are near freezing.",
            "July and August: rain, landslides and cancelled flights.",
            "Mid-September to October: short queues, clear peaks and hard frost at night.",
            "Around Bhai Dooj: the closing ceremony draws crowds for two or three days.",
          ],
        },
        {
          heading: "What you need to arrange yourself",
          items: [
            "A medical check-up, and four weeks of daily walking.",
            "Pony, palki or porter, hired at the official counter on the day.",
            "Poojas, booked on the temple committee's own site.",
            "Cash, since UPI often fails above Gaurikund.",
            "Shoes with grip, a padded jacket and a full rain poncho.",
          ],
        },
      ],
      faqs: [
        { q: "What is included in a Kedarnath package from Haridwar?", a: "Usually the vehicle, hotels, one night at Kedarnath, breakfast and dinner, and help with registration. Ponies, helicopter tickets, poojas and lunches are normally extra." },
        { q: "Can elderly parents join a Kedarnath package?", a: "With a doctor's clearance, and by helicopter or palki. Officials advise people above 60 to think carefully before the yatra, so plan an extra rest day or choose Badrinath." },
      ],
    },
  },
};
