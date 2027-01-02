import type { BlogPost } from "./types";

// Cab guides for Kashmir routes that had no page of their own (2027-01-02).
// Distances are OpenStreetMap road distances, rounded; drive times are planning
// times and longer than map times. Road status from the traffic advisory for
// 2 January 2027. No typed fares, no em dashes. Each guide has its own stops
// and plan: do not turn these into one template with the names swapped.

const CHECKED = "2027-01-02";
const OSM = { label: "OpenStreetMap: road distances", url: "https://www.openstreetmap.org/" };
const ADVISORY = {
  label: "Jammu Srinagar highway traffic advisory for 2 January 2027",
  url: "https://jkadworld.com/jk-news-today/jammu-srinagar-highway-traffic-advisory-2nd-jan-2027-nh-44-ssg-road-travel-guidelines/",
};
const HIGHWAY_SHUT = {
  label: "Kashmir Life: snowfall shuts the Jammu Srinagar highway and other roads",
  url: "https://kashmirlife.net/snowfall-shuts-jammu-srinagar-highway-three-other-major-roads-467084/",
};
const ZOJILA = { label: "Kargil Ladakh: Srinagar to Leh road status", url: "https://kargilladakh.in/road-status" };

const base = { category: "Planning", destination: "kashmir", date: CHECKED, checked: CHECKED } as const;

export const KASHMIR_CAB_ROUTES: BlogPost[] = [
  {
    ...base,
    slug: "gulmarg-to-pahalgam-taxi",
    title: "Gulmarg to Pahalgam Taxi: Distance, Time, Route and Stops",
    description:
      "Gulmarg to Pahalgam by taxi is about 148 km and 4 to 5 hours through the edge of Srinagar. See the route, good stops, winter timing and cab choice.",
    city: "pahalgam",
    sources: [OSM],
    intro:
      "Gulmarg to Pahalgam is about 148 km by road and takes 4 to 5 hours in a private taxi. There is no direct mountain road between the two. Every cab comes down to Tangmarg, passes the edge of Srinagar, follows the highway south to Anantnag and then climbs the Lidder valley. Leave by 9 am and you reach Pahalgam by mid-afternoon with time for lunch and one or two stops.",
    keyFacts: [
      { label: "Distance", value: "About 148 km" },
      { label: "Time by cab", value: "4 to 5 hours; longer after snow" },
      { label: "Route", value: "Tangmarg, Narbal, Srinagar bypass, Pampore, Awantipora, Anantnag" },
      { label: "Best start", value: "9 am from Gulmarg" },
      { label: "Direct bus or train", value: "None" },
    ],
    sections: [
      {
        h: "Which road does the taxi take from Gulmarg to Pahalgam?",
        p: [
          "The first 13 km are hairpin bends through pine forest down to Tangmarg. From there the road is flat and straight through Kunzer and Magam to Narbal, about an hour from Gulmarg. The driver then uses the Srinagar bypass, so you do not have to cross Lal Chowk or Dal Lake.",
          "After the bypass you join the highway towards Jammu and pass Pampore and Awantipora. At Khanabal, beside Anantnag, the Pahalgam road turns off to the left. The last 40 km follow the Lidder river past orchards, villages and walnut trees.",
        ],
      },
      {
        h: "How to break the drive: four stops that fit",
        list: [
          "Tangmarg: tea, fresh Kashmiri bread, and the place to return hired boots and coats.",
          "Pampore, about 15 km south of Srinagar: saffron and dry fruit shops. The fields flower only from late October to early November.",
          "Awantipora: the stone ruins of two 9th-century temples stand right beside the highway. Allow 30 to 40 minutes.",
          "Mattan, just past Anantnag: a spring-fed temple tank full of fish, and the turn for the Martand Sun Temple ruins above the village.",
        ],
      },
      {
        h: "A timetable that works",
        days: [
          "9.00 am: leave your Gulmarg hotel. In deep winter wait until the road crew has cleared the Tangmarg bends.",
          "10.30 am: pass the Srinagar bypass. If you need a cash machine, fuel or a pharmacy, this is the place.",
          "11.30 am: Awantipora ruins and tea.",
          "1.00 pm: lunch at Anantnag or Mattan.",
          "2.30 pm: reach Pahalgam, check in and walk along the Lidder before dark.",
        ],
      },
      {
        h: "Should you stop a night in Srinagar between the two?",
        p: [
          "If you have six days or more, yes. Gulmarg, one or two nights in Srinagar with a shikara ride, and then Pahalgam is a more relaxed order than one long transfer. With five days or less, the direct drive saves you one hotel change and about half a day.",
          "Travellers who fly home from Srinagar should place Pahalgam before Gulmarg, or keep the last night in Srinagar. Winter snow can hold traffic on either hill road, and a missed flight costs more than a hotel night.",
        ],
      },
      {
        h: "Your Gulmarg cab cannot do Pahalgam sightseeing",
        p: [
          "The taxi that brings you from Gulmarg drops you at your Pahalgam hotel. For Aru Valley and Betaab Valley you must hire a local car from the Pahalgam taxi stand, where the union's rates are displayed. This is a local rule and applies to every outside vehicle, including the one in your package.",
          "Ask your agent whether the Pahalgam union taxi is part of the quote. It is one of the items most often left out.",
        ],
      },
      {
        h: "Which car should you book?",
        list: [
          "Two or three people with small bags: a sedan is fine from April to November.",
          "Four to six people: an Innova or Crysta, since ski jackets and boots take up space.",
          "January and February: a 4x4, or a car with chains, for the first 13 km only. The rest of the road is normally clear.",
          "Groups of nine or more: a tempo traveller. After heavy snow it may have to wait at Tangmarg while smaller cars bring you down.",
        ],
      },
      {
        h: "What decides the taxi fare from Gulmarg to Pahalgam?",
        p: [
          "You pay for the whole car. The quote depends on the vehicle, whether the car is already with you for the full trip, and where the driver starts. A Srinagar driver who comes up empty to collect you will charge for that leg too. So a cab booked for the whole tour usually costs less for this day than a one-way car booked in Gulmarg.",
          "Before you agree, get these in writing: car model, pick-up point in Gulmarg, stops allowed, tolls, parking, and who pays if snow delays the start.",
        ],
      },
      {
        h: "Gulmarg or Pahalgam first?",
        p: [
          "If you come for snow, put Gulmarg first. A closed Gondola on day one can then be tried again on day two, before you leave. If you travel with parents or a baby, put Pahalgam first. It is about 500 m lower than Gulmarg, the air is milder, and the riverside needs no climbing.",
          "The order changes nothing about the distance between them. It does change your first and last days, because Pahalgam lies 98 km from the airport and Gulmarg 59 km.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance from Gulmarg to Pahalgam?", a: "About 148 km by road, through Tangmarg, the Srinagar bypass and Anantnag." },
      { q: "How long does a taxi take from Gulmarg to Pahalgam?", a: "Four to five hours with a short stop. Add up to an hour after fresh snow in Gulmarg." },
      { q: "Is there a shortcut from Gulmarg to Pahalgam that avoids Srinagar?", a: "No practical one for visitors. The two places lie on opposite sides of the valley, and the main road passes the edge of Srinagar." },
      { q: "Is there a bus from Gulmarg to Pahalgam?", a: "There is no regular direct bus. By public transport you change at Tangmarg, Srinagar and Anantnag, which takes most of a day." },
      { q: "Can I visit both Gulmarg and Pahalgam in one day?", a: "You can drive between them, but there is no time to enjoy both. Give each place at least one full day." },
      { q: "What is the Gulmarg to Pahalgam taxi fare?", a: "It is charged per car and not per person, and it changes with the vehicle, season and pick-up point. Ask for a written one-way price that includes tolls and the driver's return." },
    ],
  },
  {
    ...base,
    slug: "gulmarg-to-sonamarg-taxi",
    title: "Gulmarg to Sonamarg Taxi: Distance, Time and How to Plan the Day",
    description:
      "Gulmarg to Sonamarg is about 121 km, 3.5 to 4.5 hours by taxi. See the route by Ganderbal and Kangan, stops, road status and when to go.",
    city: "sonamarg",
    sources: [OSM, ADVISORY],
    intro:
      "Gulmarg to Sonamarg is about 121 km by road, and a taxi takes 3.5 to 4.5 hours. The car comes down through Tangmarg and Narbal, passes north of Srinagar, and then follows the Sindh river through Ganderbal, Kangan and Gund. It is a good transfer day from April to October. In early January 2027 tourists were barred from travelling to Sonamarg because of heavy snow, so check the road before you book.",
    keyFacts: [
      { label: "Distance", value: "About 121 km" },
      { label: "Time by cab", value: "3.5 to 4.5 hours" },
      { label: "Route", value: "Tangmarg, Narbal, Ganderbal, Kangan, Gund" },
      { label: "Best months", value: "April to October" },
      { label: "Status on 2 January 2027", value: "Tourists barred from Sonamarg by snow" },
    ],
    sections: [
      {
        h: "The route, section by section",
        list: [
          "Gulmarg to Tangmarg, 13 km: steep bends through forest, slow in snow.",
          "Tangmarg to Narbal, about 27 km: flat road through Magam with orchards and rice fields.",
          "Narbal to Ganderbal: around the northern side of Srinagar. Traffic is heaviest from 9 to 11 am.",
          "Ganderbal to Kangan: the valley closes in and the Sindh river appears beside the road.",
          "Kangan to Sonamarg, about 40 km: the scenic part, past Gund and through the Sonamarg tunnel near Gagangir.",
        ],
      },
      {
        h: "Is the Sonamarg road open now?",
        p: [
          "The Sonamarg tunnel opened in January two years ago and was built to keep the town connected in winter. Even so, the administration stops tourists when avalanche risk is high. That happened on 31 December, and the order stood when we checked on 2 January 2027. The road beyond Sonamarg, over Zojila, was shut as well.",
          "Ask for a same-week confirmation, and keep a second plan for that day. Staying one more night in Gulmarg, or sightseeing in Srinagar, are the easiest swaps.",
        ],
      },
      {
        h: "Where to stop on the way",
        list: [
          "Manasbal Lake: a detour of about 30 to 40 minutes from Ganderbal. Quiet water, a Mughal garden and lotus flowers in July and August.",
          "Kheer Bhawani temple at Tulmulla: a short turn off the Ganderbal road, with a sacred spring under old chinar trees.",
          "Kangan: the last large market. Buy water, snacks and medicines here.",
          "Gund and Gagangir: riverside tea stalls with the first close views of the high peaks.",
        ],
      },
      {
        h: "One long day or a night in Sonamarg?",
        p: [
          "If you leave Gulmarg at 8 am you reach Sonamarg around noon. That gives you four hours for the meadow and the walk or pony ride to Thajiwas glacier, before a 2.5 to 3 hour drive back to Srinagar. It is possible in June, when days are long, but tiring for children.",
          "Sleeping in Sonamarg is the better choice from May to September. You see the valley in early light, and the next day's drive to Srinagar is only about 81 km. Many hotels close in the coldest months.",
        ],
      },
      {
        h: "Local cars in Sonamarg",
        p: [
          "Your taxi stops at the main parking area or your hotel. For the Thajiwas side you walk, take a pony or hire a local vehicle. For Zero Point, beyond Zojila, only Sonamarg union cabs are used, and only when the pass is open.",
          "Agree the exact point, waiting time and total with the union counter before you get in. Zero Point and Thajiwas are separate trips with separate charges.",
        ],
      },
      {
        h: "Choosing the cab and reading the quote",
        p: [
          "The road is good enough for a sedan in summer. Families of five or more should take an Innova. In April and November ask for a car with good tyres and chains, as both ends of this route can get snow on the same day.",
          "This is usually a one-way drop, so the driver's return to Srinagar is part of the price. If the same car stays with you on the whole tour, there is no separate return charge. Ask which of the two your quote assumes, and whether the Manasbal detour is included.",
        ],
      },
      {
        h: "A better order for most trips",
        p: [
          "Gulmarg and Sonamarg are both close to Srinagar but in different directions. Most visitors do better with Srinagar as the base and each place as a day trip: about 53 km to Gulmarg and 81 km to Sonamarg. Choose the direct transfer only if you are sleeping in both hill stations, or continuing from Sonamarg to Kargil and Leh in summer.",
        ],
      },
      {
        h: "What to carry for this drive",
        p: [
          "Two hill stations in one day means two sets of weather. Keep a windproof jacket and a cap in the car even in June, along with water, sunscreen and motion sickness tablets for the Tangmarg bends. Carry cash for ponies and tea, as card machines fail when the network drops between Gund and Sonamarg.",
          "Download an offline map. Only postpaid Indian SIMs and local connections work in Kashmir, and signal comes and goes in the Sindh valley.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Sonamarg from Gulmarg?", a: "About 121 km by road, through Tangmarg, Narbal, Ganderbal and Kangan." },
      { q: "How many hours does it take from Gulmarg to Sonamarg?", a: "About 3.5 to 4.5 hours by car in normal weather. Start early to avoid traffic near Srinagar." },
      { q: "Can I go from Gulmarg to Sonamarg in winter?", a: "Only when the administration allows tourists on the Sonamarg road. It was shut to them on 2 January 2027 because of snow and avalanche risk." },
      { q: "Do I have to enter Srinagar city on this route?", a: "No. Drivers go around the northern side of the city, although you can ask for a lunch stop near Dal Lake." },
      { q: "Is Gulmarg or Sonamarg better for snow?", a: "Gulmarg from December to March, as it has more hotels and the Gondola. Sonamarg is better for late snow in April and early May, near Thajiwas." },
      { q: "What is the Gulmarg to Sonamarg taxi fare?", a: "It is charged per car and covers a one-way drop plus the driver's return. A sedan costs least, then an Innova, then a tempo traveller. Share your date and group size for a written quote, and ask for the Manasbal stop to be priced with it." },
    ],
  },
  {
    ...base,
    slug: "pahalgam-to-sonamarg-taxi",
    title: "Pahalgam to Sonamarg Taxi: Distance, Route and Whether to Do It in a Day",
    description:
      "Pahalgam to Sonamarg is about 173 km, 5 to 6 hours by taxi through Anantnag and Srinagar. See the route, a lunch plan and when to break the trip.",
    city: "sonamarg",
    sources: [OSM, ADVISORY],
    intro:
      "Pahalgam to Sonamarg is about 173 km by road, or 5 to 6 hours in a taxi with a lunch stop. On the map the two look close, because only a mountain range separates them, but no motor road crosses it. The car has to go down to Anantnag, north to Srinagar and up the Sindh valley. It is the longest transfer between Kashmir's main hill stations, so most people break it with a night in Srinagar.",
    keyFacts: [
      { label: "Distance", value: "About 173 km" },
      { label: "Time by cab", value: "5 to 6 hours with a stop" },
      { label: "Route", value: "Anantnag, Awantipora, Srinagar, Ganderbal, Kangan" },
      { label: "Halfway point", value: "Srinagar, about 95 km from Pahalgam" },
      { label: "Status on 2 January 2027", value: "Tourists barred from Sonamarg by snow" },
    ],
    sections: [
      {
        h: "Why is the road so long?",
        p: [
          "Pahalgam sits at the head of the Lidder valley and Sonamarg at the head of the Sindh valley. The ridge between them rises above 4,000 m and is crossed only by trekkers and herders in summer. The Amarnath cave lies in these mountains, which is why pilgrims start from either Pahalgam or Baltal, near Sonamarg.",
          "By car you drive down one valley, across the plain and up the other. That is why the trip takes longer than Srinagar to either place.",
        ],
      },
      {
        h: "Plan for a same-day transfer",
        days: [
          "7.30 am: leave Pahalgam after an early breakfast.",
          "9.00 am: join the highway at Khanabal and head north.",
          "10.30 to 11.00 am: reach the edge of Srinagar. Take the bypass unless you want a stop by Dal Lake.",
          "12.30 pm: lunch in Ganderbal or Kangan.",
          "2.30 pm: arrive in Sonamarg, with two to three hours of light for the meadow.",
        ],
      },
      {
        h: "When the direct trip makes sense",
        list: [
          "You are continuing from Sonamarg to Kargil and Leh the next morning, between about May and October.",
          "You have already seen Srinagar and want your nights in the mountains.",
          "You are finishing the Amarnath Yatra by the other route and need to reach your vehicle or group.",
        ],
      },
      {
        h: "When to stop in Srinagar instead",
        p: [
          "If this is your first visit, sleep in Srinagar. Drive from Pahalgam in the morning, take a shikara ride in the evening and visit Sonamarg as a day trip the next day. You spend the same number of hours in the car, but never more than three at a time. Families with small children and older travellers will notice the difference.",
        ],
      },
      {
        h: "Yatra season needs extra time",
        p: [
          "In July and August both ends of this route carry Amarnath Yatra traffic. Convoys leave early in the morning and the police hold other vehicles until they pass. Start after the convoy, or allow two more hours. Carry photo ID for each person, since there are checkpoints near Anantnag, Ganderbal and Gund.",
          "Hotels in Pahalgam and Sonamarg fill up in these weeks, so fix both bookings before you hire the car.",
        ],
      },
      {
        h: "The Sonamarg end in winter",
        p: [
          "Snow closes this route from the far end first. Ganderbal Police stopped tourists from going towards Sonamarg on 31 December, and the order was in force when we checked on 2 January 2027. Pahalgam town stays open for most of the winter. If you have Pahalgam booked in January or February, pair it with Gulmarg or Srinagar.",
        ],
      },
      {
        h: "Cab choice and quote",
        p: [
          "Comfort matters more than power on this drive. An Innova or Crysta with two people fewer than its full seating gives room for bags and a nap. A sedan suits a couple.",
          "Get a one-way price for the full 173 km, and make sure it covers the driver's return to Srinagar, tolls and one meal stop. Sightseeing in Aru, Betaab, Thajiwas and Zero Point is done in local union vehicles and is never part of this fare.",
        ],
      },
      {
        h: "Lunch and rest stops that work",
        p: [
          "Avoid eating in the middle of Srinagar on this drive, since parking near Dal Lake can cost you 40 minutes. Ganderbal and Kangan have simple restaurants along the road with rice, dal, rajma and mutton dishes. Vegetarians will find it easier to carry a packed breakfast from Pahalgam and eat a full meal at the next hotel.",
          "Clean toilets are the real limit. Ask the driver to stop at a hotel or a fuel station near Awantipora and again in Ganderbal.",
        ],
      },
      {
        h: "Three ways to fit both valleys into one trip",
        list: [
          "Five nights: two in Srinagar with Sonamarg as a day trip, two in Pahalgam, and one in Srinagar before the flight.",
          "Seven nights: add Gulmarg for two nights after Sonamarg, and keep Pahalgam for the end.",
          "Ladakh by road: Pahalgam, then Srinagar, then a night in Sonamarg, then Kargil and Leh. Here the night in Sonamarg has a purpose, because you can reach the Zojila checkpoint early.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance between Pahalgam and Sonamarg?", a: "About 173 km by road through Anantnag, Srinagar and Kangan." },
      { q: "Is there a direct road from Pahalgam to Sonamarg?", a: "No. High mountains separate the two valleys, and only trekking routes cross them. Cars go through Srinagar." },
      { q: "How much time does the taxi take?", a: "Five to six hours with a lunch stop. Allow seven or more during the Amarnath Yatra." },
      { q: "Can I see Sonamarg on the way from Pahalgam to Srinagar?", a: "No, Sonamarg is 81 km beyond Srinagar on the other side. Visit it as a separate day trip." },
      { q: "Which should I visit first, Pahalgam or Sonamarg?", a: "Either works. If you fly into Srinagar, do Sonamarg as a day trip first and keep Pahalgam for a two-night stay." },
      { q: "What is the Pahalgam to Sonamarg taxi fare?", a: "Expect to pay more than for Srinagar to either place, because the car covers about 173 km and returns empty. The total is for the vehicle, so four people sharing an Innova pay far less each than a couple. Ask for one figure that includes tolls." },
    ],
  },
  {
    ...base,
    slug: "jammu-to-pahalgam-taxi",
    title: "Jammu to Pahalgam Taxi: Distance, Time and the Khanabal Turn",
    description:
      "Jammu to Pahalgam by taxi is about 222 km and 6 to 8 hours on NH 44. You turn off before Srinagar. See the route, stops, tunnels and road checks.",
    city: "pahalgam",
    sources: [OSM, ADVISORY, HIGHWAY_SHUT],
    intro:
      "Jammu to Pahalgam is about 222 km by road and takes 6 to 8 hours by taxi. You do not need to go to Srinagar first. The car follows National Highway 44 through Udhampur, Ramban and the Banihal tunnel, then leaves it at Khanabal, next to Anantnag, for the last 40 km up the Lidder valley. Going straight to Pahalgam saves roughly 110 km compared with driving to Srinagar and coming back.",
    keyFacts: [
      { label: "Distance", value: "About 222 km" },
      { label: "Time by cab", value: "6 to 8 hours" },
      { label: "Route", value: "Udhampur, Ramban, Banihal, Qazigund, Khanabal" },
      { label: "Leave Jammu by", value: "6 to 7 am" },
      { label: "Check first", value: "Traffic police advisory for NH 44" },
    ],
    sections: [
      {
        h: "What the road is like",
        list: [
          "Jammu to Udhampur, about 65 km: wide highway with tunnels. The easiest part of the day.",
          "Udhampur to Ramban: the 9 km Chenani Nashri tunnel avoids the old climb over Patnitop.",
          "Ramban to Banihal: the slow part. The road runs above the Chenab and its side valleys, with widening work and falling stones after rain.",
          "Banihal to Qazigund: a long tunnel takes you under the Pir Panjal range and out into the Kashmir valley.",
          "Qazigund to Khanabal and Pahalgam: flat fields, then the river road through Mattan and Aishmuqam.",
        ],
      },
      {
        h: "Is the Jammu highway open today?",
        p: [
          "Check on the morning you leave. Snow shut the highway in both directions in the last week of December, and landslides closed it again a few days later. The traffic advisory for 2 January 2027 asked drivers not to stop between Ramban and Banihal because of falling stones.",
          "The traffic police publish the plan for the next day each evening. On some days only one direction is allowed for heavy vehicles, and cut-off times apply at Nagrota or Udhampur. Your driver should confirm this before you check out of your hotel.",
        ],
      },
      {
        h: "Where to eat and rest",
        list: [
          "Udhampur: full breakfast, clean toilets and the last big market before the hills.",
          "Peerah, near Ramban: known for rajma chawal with ghee, served at roadside dhabas.",
          "Banihal: tea before the tunnel, and a railway station if the road ahead is blocked.",
          "Qazigund: dry fruit shops and the first Kashmiri bakeries.",
        ],
      },
      {
        h: "Can you visit places on the way?",
        p: [
          "Verinag spring, the source of the Jhelum, is a short detour from the highway after the tunnel. Achabal garden fits too, close to Anantnag. Pick one, and only if you have crossed Ramban before noon. Patnitop is not on the direct road any more, because the tunnel goes below it. Visiting it adds about two hours, so stay a night there or leave it out.",
        ],
      },
      {
        h: "Train for part of the way",
        p: [
          "When the road looks uncertain, take the train. Trains run from Jammu and Katra across the Chenab bridge into the valley, and Anantnag is the station for Pahalgam, about 40 km away. A taxi from Anantnag then takes about 1 to 1.5 hours. Check on IRCTC which trains stop at Anantnag on your date.",
          "For many families the train one way and the road the other is the best mix. You see the Chenab bridge and still get the drive.",
        ],
      },
      {
        h: "What to put in the taxi booking",
        list: [
          "Pick-up point: Jammu airport, Jammu Tawi station or your hotel.",
          "Drop: Pahalgam hotel by name. Some hotels are beyond the main market, on the Aru or Betaab side.",
          "What happens if the highway closes midway: who pays for the night halt?",
          "Tolls and state taxes for cars registered outside Jammu and Kashmir.",
          "A driver who knows the hills. Ask how often they drive this route.",
        ],
      },
      {
        h: "Vehicle and fare",
        p: [
          "An Innova or a similar car is the sensible choice for four or more people. Sedans manage the road, but low cars scrape on broken sections near Ramban. The fare is for the vehicle and depends on the model, the season and whether you keep the same car in Kashmir. A one-way hire includes the driver's empty return, so a full-tour booking is often better value.",
        ],
      },
      {
        h: "Phone, cash and papers",
        p: [
          "Your prepaid SIM from another state stops working once you are in Jammu and Kashmir. Share your hotel's number and the driver's number with family before you leave Jammu. Keep photo ID for every passenger within reach, as the police check vehicles at the tunnels and near Anantnag.",
          "Draw cash in Jammu or Udhampur. Pahalgam has cash machines, but they run dry on long weekends.",
        ],
      },
      {
        h: "When is the best time for this drive?",
        p: [
          "April to June and September to early November give the steadiest road. In July and August rain loosens the slopes near Ramban, and Yatra convoys have priority. From December to February the gap between two spells of snow can be perfectly clear, so the forecast matters more than the month.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Pahalgam from Jammu by road?", a: "About 222 km. The car leaves the highway at Khanabal near Anantnag and does not enter Srinagar." },
      { q: "How many hours does it take from Jammu to Pahalgam?", a: "Six to eight hours in normal conditions. Rain, snow or a landslide near Ramban can add several hours." },
      { q: "Which is the nearest railway station to Pahalgam?", a: "Anantnag, about 40 km away." },
      { q: "Can we drive from Jammu to Pahalgam at night?", a: "Avoid it. The Ramban section is safer in daylight, and traffic restrictions often apply in the evening." },
      { q: "Is it better to go to Srinagar or Pahalgam first from Jammu?", a: "Pahalgam first. It is on the way, so you avoid driving the same road twice." },
      { q: "What is the Jammu to Pahalgam taxi fare?", a: "There is no single fixed price. It changes with the car, the season and road conditions, and you pay for the vehicle and not by seat. Compare two written quotes for the same model, and check that both include tolls, state tax and the driver's return." },
    ],
  },
  {
    ...base,
    slug: "jammu-to-gulmarg-taxi",
    title: "Jammu to Gulmarg Taxi: Distance, Time and Why to Break the Journey",
    description:
      "Jammu to Gulmarg is about 286 km, 8 to 10 hours by taxi. See the route, where to spend the night, winter chain rules and the train alternative.",
    city: "gulmarg",
    sources: [OSM, ADVISORY, HIGHWAY_SHUT],
    intro:
      "Jammu to Gulmarg is about 286 km by road, which means 8 to 10 hours in a taxi. It can be done in one day in summer with a 5 to 6 am start. In winter it should not be, because you would meet the snow section above Tangmarg after dark. The sensible plan is to sleep in Srinagar, about 50 km before Gulmarg, and drive up the next morning.",
    keyFacts: [
      { label: "Distance", value: "About 286 km" },
      { label: "Time by cab", value: "8 to 10 hours" },
      { label: "Route", value: "NH 44 to the Srinagar bypass, then Narbal and Tangmarg" },
      { label: "Night halt", value: "Srinagar" },
      { label: "Final climb", value: "13 km from Tangmarg; chains or 4x4 after snow" },
    ],
    sections: [
      {
        h: "The two very different halves of this drive",
        p: [
          "The first 235 km are the national highway from Jammu to Srinagar: tunnels, the Chenab gorge, Ramban, Banihal and then the open valley. The last 50 km are a country road across the valley floor and a steep forest climb.",
          "The highway decides your day. If you clear Ramban by 11 am, you will reach Gulmarg in daylight from April to September. If you are still there at 1 pm, tell the driver to stop in Srinagar.",
        ],
      },
      {
        h: "One-day plan for summer",
        days: [
          "5.30 am: leave Jammu with a packed breakfast.",
          "9.00 am: pass Ramban, before the heavy trucks build up.",
          "11.00 am: through the Banihal tunnel. Early lunch at Qazigund.",
          "1.30 pm: Srinagar bypass. Do not enter the city.",
          "2.30 pm: Tangmarg, then the 13 km climb.",
          "3.30 pm: arrive in Gulmarg and keep the Gondola for the next morning.",
        ],
      },
      {
        h: "Two-day plan for winter",
        days: [
          "Jammu to Srinagar, with the night near Dal Lake or Rajbagh. Hire snow boots the next day in Tangmarg and not in the city.",
          "Leave Srinagar at 8 am. Police check vehicles at Tangmarg after snowfall, and a local 4x4 may have to take you up if your car has no chains.",
        ],
      },
      {
        h: "Will a Jammu taxi go all the way up?",
        p: [
          "In summer, yes. After snowfall, many Jammu drivers do not carry chains and are not used to ice, so they stop at Tangmarg. Ask about this before you book. A clear quote says either that the car goes to your hotel, or that a local 4x4 from Tangmarg is included.",
          "Hotels in Gulmarg also help with transfers from Tangmarg if you call them the evening before.",
        ],
      },
      {
        h: "Faster option: train to Srinagar, taxi to Gulmarg",
        p: [
          "The train from Jammu or Katra brings you to Srinagar in a few hours and is less affected by landslides than the road. From Srinagar station the taxi to Gulmarg takes about two hours. Skiers with heavy bags often prefer this, because the day is shorter and more predictable.",
          "Flights from Jammu to Srinagar are also short, though winter fog and snow cancel some of them.",
        ],
      },
      {
        h: "Road status to check before leaving",
        list: [
          "Highway: snow and landslides closed it more than once in the last week of December. Read the traffic police plan the evening before.",
          "Tangmarg to Gulmarg: cleared every morning in season, but shut for hours during heavy snow.",
          "Avalanche alerts: these affect the slopes and the Gondola more than the hotel area, but they can change your plan.",
        ],
      },
      {
        h: "Fare and vehicle",
        p: [
          "This is a long one-way hire, so compare it with a car for the whole trip. If you spend five or six days in Kashmir, one vehicle from Jammu to Jammu or from Jammu to Srinagar airport usually works out simpler. Ask for the model name, the night halt charge, tolls, parking, and the cost of the Tangmarg 4x4 as separate lines.",
        ],
      },
      {
        h: "If you have only four days",
        p: [
          "Do not spend two of them on this road. Fly or take the train one way. A workable plan is the train to Srinagar on day one, Gulmarg on days two and three, and a flight from Srinagar on day four. You keep two full days in the snow, and the highway cannot ruin the trip.",
        ],
      },
      {
        h: "Other ways to split the distance",
        p: [
          "Srinagar is the usual halt, but not the only one. Patnitop, about 100 km from Jammu, suits families who leave after lunch. Qazigund and Anantnag have basic hotels if the highway has held you up until evening. In each case the second day is longer, so the Tangmarg climb moves to the afternoon. Between December and March that is a reason to push on to Srinagar.",
          "If you plan to see Pahalgam too, turn off at Khanabal on the way up and sleep there. Gulmarg then comes at the end, 59 km from the airport.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance from Jammu to Gulmarg?", a: "About 286 km by road through Banihal, the Srinagar bypass and Tangmarg." },
      { q: "Can I reach Gulmarg from Jammu in one day?", a: "In summer, yes, with a start before 6 am. In winter, stay a night in Srinagar." },
      { q: "Is there a train from Jammu to Gulmarg?", a: "Not to Gulmarg itself. Take a train to Srinagar and a taxi for the last 50 km or so." },
      { q: "Do I need snow chains between Jammu and Gulmarg?", a: "Only for the last 13 km above Tangmarg in most weather. Snow on the highway near Banihal normally closes the road until it is cleared." },
      { q: "Where should we stop for the night?", a: "Srinagar. It has the widest choice of hotels and leaves only 1.5 to 2 hours for the next morning." },
      { q: "What is the Jammu to Gulmarg taxi fare?", a: "The quote is for the whole car and depends on the model, the month and whether you halt in Srinagar. In winter, the local 4x4 from Tangmarg may be extra. Ask for the night halt and the 4x4 as separate lines, so that two quotes can be compared fairly." },
      { q: "Is Gulmarg possible on a three-day trip from Jammu?", a: "Only if you take the train or fly at least one way. By road you would spend two of the three days in the car." },
    ],
  },
  {
    ...base,
    slug: "jammu-to-katra-taxi",
    title: "Jammu to Katra Taxi: Airport, Station and Hotel Pick-up for Vaishno Devi",
    description:
      "Jammu to Katra by taxi is 41 to 50 km and 1 to 1.5 hours. Compare taxi, train and bus, see pick-up points and plan your Vaishno Devi start time.",
    city: "katra",
    category: "Pilgrimage",
    sources: [OSM],
    intro:
      "A taxi from Jammu to Katra covers 41 to 50 km, depending on where you start, and takes 1 to 1.5 hours. The road stays open all year. A cab makes the most sense from Jammu airport, late at night, or for families with elderly parents and luggage. If your train already continues to Shri Mata Vaishno Devi Katra station, stay on it, because that is the cheapest and easiest way to arrive.",
    keyFacts: [
      { label: "Distance", value: "41 km from the city; up to 50 km from some pick-up points" },
      { label: "Time by cab", value: "1 to 1.5 hours" },
      { label: "Road", value: "NH 44 to Domel, then the Katra road" },
      { label: "Other options", value: "Train, bus and shared cab through the day" },
      { label: "Open", value: "All year" },
    ],
    sections: [
      {
        h: "Taxi, train or bus: which one for you?",
        list: [
          "Landing at Jammu airport: take a taxi. The airport has no railway link, and the station is a separate trip across the city.",
          "Arriving by train at Jammu Tawi: check whether your train goes on to Katra. If not, compare the next local train with the buses outside the station.",
          "Travelling alone on a budget: a bus or shared cab from Jammu is enough.",
          "With grandparents or small children: take a private taxi, door to door, with no stairs or changes.",
        ],
      },
      {
        h: "Where the taxi can pick you up",
        list: [
          "Jammu airport: outside the arrival gate. Security rules can keep cars from waiting, so share the driver's number before you land.",
          "Jammu Tawi station: the prepaid counter and the taxi stand are outside the main exit.",
          "Jammu bus stand and city hotels: fix a landmark, as old city lanes are narrow.",
        ],
      },
      {
        h: "Reach Katra at the right hour",
        p: [
          "Think backwards from your walk. Every pilgrim needs a yatra registration card, free of charge, before passing Banganga. Most people also want to leave their bags in a hotel. So plan to be in Katra at least two hours before you start walking.",
          "For a night climb, leave Jammu by 4 to 5 pm. For an early morning start, sleep in Katra, as a 3 am taxi after a flight leaves you tired for a walk of 12 to 13 km each way.",
        ],
      },
      {
        h: "Places to see between Jammu and Katra",
        list: [
          "Kol Kandoli temple at Nagrota, which many families visit first as the traditional start of the pilgrimage.",
          "Raghunath Temple and Bahu Fort in Jammu city, before you leave.",
          "Deva Mai and Nau Deviyan near Katra, both close to the road.",
          "Shiv Khori cave is a separate day trip of about 80 km from Katra and does not fit into a transfer.",
        ],
      },
      {
        h: "What you should ask about the fare",
        p: [
          "The price is for the car and not for each person. It changes with the vehicle, the hour and the pick-up point, and airport parking is sometimes added. At the station and airport, use the official prepaid counter where there is one, and keep the slip until you reach.",
          "Avoid drivers who offer a very low price and then insist on a particular hotel or prasad shop. You can say no.",
        ],
      },
      {
        h: "Going back: Katra to Jammu",
        p: [
          "Leave a wide margin for the return. After the walk people are slow, lifts and ropeway queues take time, and roads near Katra are crowded on weekends, in Navratri and at New Year. For a flight, leave Katra at least four hours before departure. For a train from Jammu Tawi, three hours is comfortable.",
        ],
      },
      {
        h: "Adding Kashmir after Vaishno Devi",
        p: [
          "From Katra you can carry on to Srinagar by train in about three hours, or by road in 6 to 8 hours. You do not have to return to Jammu. If you are booking a package, ask for one that ends in Srinagar, with your flight home from there.",
        ],
      },
      {
        h: "Busy dates when you should book early",
        p: [
          "Both Navratris, in spring and autumn, bring the largest crowds. So do the New Year week, the summer school holidays and every long weekend. On these days taxis at Jammu Tawi are taken within minutes of a train arriving, and cars crawl for the last few kilometres into Katra.",
          "Book the car a few days ahead and ask the driver to drop you at the closest open point, as some streets in Katra become one-way or close to vehicles.",
        ],
      },
      {
        h: "What to carry from Jammu",
        p: [
          "Buy medicines, knee caps and rain covers in Jammu or at Katra's market before the walk. Leather belts, wallets and bags are not taken inside the shrine by many pilgrims, so leave them at the hotel. Carry the photo ID used for your registration.",
          "Katra is a holy town. Alcohol and meat are not sold, and your driver will not carry either. It gets cold at the Bhawan even in October, at more than 1,500 m, so pack a warm layer although Jammu is hot.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Katra from Jammu?", a: "About 41 km from central Jammu. From some pick-up points it is closer to 50 km." },
      { q: "How long does a taxi take from Jammu airport to Katra?", a: "About 1.5 hours, including city traffic. Allow longer on weekends and during Navratri." },
      { q: "Is there a train from Jammu to Katra?", a: "Yes. Several long-distance and local trains run from Jammu Tawi to Shri Mata Vaishno Devi Katra." },
      { q: "Are taxis available at night from Jammu to Katra?", a: "Yes, especially from Jammu Tawi station. Book in advance for a flight or train that arrives late." },
      { q: "Does the taxi go up to the Vaishno Devi temple?", a: "No. Cars stop in Katra. From there you walk or use the pony, palki, battery car or helicopter services run for pilgrims." },
      { q: "What is the Jammu to Katra taxi fare?", a: "It is a per-car price that changes with the vehicle, the hour and the pick-up point. The prepaid counter at the station shows its rates on a board, which is a good reference even if you book elsewhere." },
    ],
  },
  {
    ...base,
    slug: "jammu-to-patnitop-taxi",
    title: "Jammu to Patnitop Taxi: Distance, Time and a Day Trip Plan",
    description:
      "Jammu to Patnitop by taxi is about 100 to 110 km, 2.5 to 3 hours. See the old road turn at Chenani, snow months, sights and a full day plan.",
    city: "patnitop",
    sources: [OSM],
    intro:
      "Jammu to Patnitop is about 100 to 110 km by road and takes 2.5 to 3 hours by taxi. One detail matters when you book. The highway to Srinagar now runs through a tunnel below Patnitop, so the driver must leave it at Chenani and take the old road up through Kud. Say clearly that Patnitop is your destination or an agreed stop, or a through taxi will drive past underneath.",
    keyFacts: [
      { label: "Distance", value: "About 100 to 110 km" },
      { label: "Time by cab", value: "2.5 to 3 hours" },
      { label: "Turn-off", value: "Chenani, before the long tunnel" },
      { label: "Height", value: "About 2,000 m" },
      { label: "Snow", value: "Usually late December to February" },
    ],
    sections: [
      {
        h: "The drive from Jammu",
        p: [
          "The first 65 km to Udhampur are fast. After Udhampur the hills close in, and at Chenani you leave the highway for the old road. It climbs through deodar and pine, past Kud, to the ridge where Patnitop's hotels stand. This last part is about 20 to 25 km of bends, so anyone who gets carsick should sit in front and eat lightly.",
        ],
      },
      {
        h: "What to see in one day",
        list: [
          "The Patnitop meadow and forest walk, easy for all ages.",
          "The Skyview gondola at Sanget, a long ropeway across the valley. It can stop in wind, so check before you drive there.",
          "Nathatop, about 14 km away and higher, with open views and more snow in winter.",
          "Sanasar, about 20 km away: a bowl-shaped meadow with a small lake, best from April to October.",
          "Kud: stop for its soan papdi style sweet, patisa, made fresh in small shops.",
        ],
      },
      {
        h: "Day trip plan from Jammu",
        days: [
          "7.00 am: leave Jammu. Breakfast at Udhampur.",
          "10.00 am: reach Patnitop and walk in the meadow.",
          "11.30 am: ropeway or Nathatop.",
          "1.30 pm: lunch in Patnitop.",
          "2.30 pm: Sanasar in summer, or more time in the snow in winter.",
          "4.30 pm: start down with a stop at Kud. Back in Jammu by 8 pm.",
        ],
      },
      {
        h: "Is it worth staying a night?",
        p: [
          "Yes, if you are coming from the plains for the cool air. Evenings are quiet and the forest is at its best in the early morning. One night also lets you visit Sanasar without hurrying. Couples often choose Patnitop as a first stop between Vaishno Devi and Srinagar, and Katra is about 76 km away.",
        ],
      },
      {
        h: "Snow trips: what to know",
        p: [
          "Snow falls mostly between late December and February and may melt within days. Ask your hotel for a photo taken that morning before you travel only for snow. After a fresh fall the police may stop cars without chains at Kud, and the last part is done in a local vehicle. Carry gloves and waterproof shoes, because few shops hire them out.",
        ],
      },
      {
        h: "Using Patnitop to break the trip to Srinagar",
        p: [
          "From Patnitop you go down to Batote and join the highway again beyond the tunnel, so you do not need to go back to Chenani. Srinagar is then about 5 to 6 hours away. This works well from April to October. In winter, take the tunnel and cross the mountains while the highway is open.",
        ],
      },
      {
        h: "Booking the taxi",
        list: [
          "State whether you want a drop, a same-day return or an overnight hire.",
          "List Nathatop and Sanasar in the quote. They are extra kilometres and often charged separately.",
          "A sedan is fine in summer. Choose an Innova or similar for five or more people, and a car with chains in January.",
          "Ask about the driver's food and stay if you keep the car overnight.",
        ],
      },
      {
        h: "Patnitop with a Vaishno Devi trip",
        p: [
          "Many families have a free day after the Vaishno Devi walk and ask whether Patnitop fits. It does. From Katra it is about 76 km, and you need to walk very little once you are there. Leave Katra after breakfast, spend the night in Patnitop and return to Jammu for an evening train the next day.",
        ],
      },
      {
        h: "Food, signal and cash",
        p: [
          "Hotels serve North Indian food, and most can cook without onion and garlic if you ask before noon. Small dhabas at Kud and Batote are good for rajma chawal. Evenings are short here. Restaurants outside the hotels close early, so order dinner when you check in.",
          "Mobile data is patchy in the forest and on the Sanasar road. Cash machines are few, so draw money in Udhampur. Prepaid SIMs from other states do not work.",
        ],
      },
      {
        h: "Month by month",
        p: [
          "March and April: fresh green slopes and cool days. May and June: the busiest time, as families escape the heat of Jammu and Punjab. July and August: mist and rain, with slippery forest paths. September to November: clear views and quiet hotels. December to February: cold, with a chance of snow.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Patnitop from Jammu?", a: "About 100 to 110 km by road through Udhampur, Chenani and Kud." },
      { q: "Does the Jammu to Srinagar highway pass through Patnitop?", a: "Not any more. The main highway uses the Chenani Nashri tunnel below it. You take the old road from Chenani to reach Patnitop." },
      { q: "Can I visit Patnitop from Jammu in a day?", a: "Yes. Leave by 7 am and you will have about six hours there." },
      { q: "When does it snow in Patnitop?", a: "Usually between late December and February. Snow is not certain on any given date." },
      { q: "How far is Patnitop from Katra?", a: "About 76 km, or around 2 to 2.5 hours by taxi." },
      { q: "What is the Jammu to Patnitop taxi fare?", a: "The price is for the car. A same-day return costs more than a drop but much less than two separate drops. Nathatop and Sanasar add to it, so name them when you ask. Overnight hire includes the driver's stay." },
      { q: "Can I go to Patnitop by bus or train?", a: "Udhampur is the nearest main railway station, and buses run from there and from Jammu towards Batote. You will still need a local cab for the sights." },
    ],
  },
  {
    ...base,
    slug: "katra-to-pahalgam-taxi",
    title: "Katra to Pahalgam Taxi: From Vaishno Devi Straight to the Lidder Valley",
    description:
      "Katra to Pahalgam by taxi is about 200 km, 6 to 7 hours. See the route after Vaishno Devi, rest planning, the Anantnag train option and road checks.",
    city: "pahalgam",
    sources: [OSM, ADVISORY],
    intro:
      "Katra to Pahalgam is about 200 km by road and takes 6 to 7 hours by taxi. For pilgrims who want to see Kashmir after Vaishno Devi, it is the most direct way into the valley, with no need to reach Srinagar first. The one thing to plan well is rest. The walk to the Bhawan and back is about 25 km, so sleep a full night in Katra before you get into the car.",
    keyFacts: [
      { label: "Distance", value: "About 200 km" },
      { label: "Time by cab", value: "6 to 7 hours" },
      { label: "Route", value: "Udhampur, Ramban, Banihal, Qazigund, Anantnag" },
      { label: "Train option", value: "Katra to Anantnag, then 40 km by cab" },
      { label: "Best start", value: "7 am, the morning after your darshan" },
    ],
    sections: [
      {
        h: "A plan that leaves time to recover",
        days: [
          "Arrive in Katra, collect your yatra card and start the walk in the evening or early the next morning.",
          "Darshan and return to Katra. Hot meal, early night.",
          "7 am: taxi to Pahalgam. Arrive by 2 pm and rest by the river.",
          "Aru and Betaab valleys by local union taxi, with no long drive.",
        ],
      },
      {
        h: "How the route runs from Katra",
        p: [
          "You do not go back to Jammu. The Katra road joins National Highway 44 on the Udhampur side, which saves about 20 km. From Udhampur the car passes the Chenani Nashri tunnel, crosses the Chenab near Ramban, climbs to Banihal and comes out of the long tunnel at Qazigund. Anantnag is about half an hour further, and the Pahalgam road starts there.",
        ],
      },
      {
        h: "Taxi or train from Katra?",
        p: [
          "The train is the smoother choice when the group includes older people. It crosses the Chenab bridge and the mountain tunnels in about the time a car takes to reach Ramban. Get down at Anantnag if your train stops there, and take a cab for the last 40 km. If it does not, continue to Srinagar and drive back about 95 km to Pahalgam.",
          "The taxi wins when you are five or six people with bags, when train seats are sold out, or when you want to stop at Verinag on the way. Check stops and seats on IRCTC before you decide.",
        ],
      },
      {
        h: "Stops worth making",
        list: [
          "Udhampur: breakfast and medicines. Pain relief spray sells well here for a reason.",
          "Peerah near Ramban: rajma chawal at the dhabas.",
          "Verinag: a deep blue spring inside an octagonal Mughal tank, with a garden. About 15 to 20 minutes off the highway.",
          "Aishmuqam: a hillside shrine above the Pahalgam road, reached by a flight of steps. Skip it if your legs are tired.",
        ],
      },
      {
        h: "Road checks before you leave Katra",
        p: [
          "Ask your hotel or driver for the traffic police plan for that day. Snow and landslides closed the highway more than once in late December, and the advisory for 2 January 2027 warned of falling stones between Ramban and Banihal. In the rains, July to September, the same section causes most delays.",
          "If the road is shut, do not wait in a queue at Udhampur. Switch to the train, or add a day in Katra for Shiv Khori.",
        ],
      },
      {
        h: "Food and pilgrim customs",
        p: [
          "Katra is a vegetarian town, and most dhabas on the highway have vegetarian food. In Pahalgam several restaurants serve only vegetarian meals, including Punjabi and Gujarati thalis. Tell your hotel in advance if you need food without onion and garlic.",
        ],
      },
      {
        h: "Getting a fair quote",
        list: [
          "Ask for Katra to Pahalgam as a one-way drop, and separately for a car that stays for the whole tour. Compare the two.",
          "Check that the quote does not route you through Srinagar on the first day.",
          "Confirm the car model, luggage space on the roof, tolls and a Verinag stop.",
          "Local sightseeing in Pahalgam is always by union taxi and needs its own budget.",
        ],
      },
      {
        h: "How many days should you plan after Katra?",
        p: [
          "Three nights give you Pahalgam and a last night in Srinagar. Five nights add Gulmarg. Since you enter the valley from the south, the natural order is Pahalgam, Gulmarg, then Srinagar with a houseboat and your flight or train home. That order never repeats a road.",
        ],
      },
      {
        h: "Before you start: a short checklist",
        list: [
          "Return the yatra card and collect your bags the night before.",
          "Ask for a car with a reclining front seat for the most tired person in the group.",
          "Keep ID cards, medicines and a light blanket in the cabin.",
          "Tell the Pahalgam hotel your arrival time and ask for an early dinner.",
          "Inform family that prepaid SIMs from other states will not work on the way.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance from Katra to Pahalgam?", a: "About 200 km by road through Udhampur, Banihal and Anantnag." },
      { q: "Can I go to Pahalgam directly after Vaishno Devi?", a: "Yes. Rest one night in Katra, then take a taxi or a train to Anantnag. You do not need to visit Srinagar first." },
      { q: "Which station is nearest to Pahalgam from Katra?", a: "Anantnag, about 40 km from Pahalgam. Check that your train stops there." },
      { q: "How many days do I need for Vaishno Devi and Pahalgam?", a: "Five days: two for Katra and the walk, one travel day, and two in Pahalgam. Add two or three for Srinagar and Gulmarg." },
      { q: "Is the road suitable for elderly people?", a: "Yes in good weather, with stops every two hours. The train is more comfortable if seats are available." },
      { q: "What is the Katra to Pahalgam taxi fare?", a: "It is charged for the vehicle, one way, and includes the driver's empty run back. An Innova shared by six costs less per person than a sedan shared by two. Ask for tolls and the Verinag stop to be included in writing, and compare the total with the train plus a cab from Anantnag." },
      { q: "Can I leave for Pahalgam on the same day as my darshan?", a: "Only if you took the helicopter both ways and finished early. After walking, rest for a night first." },
    ],
  },
  {
    ...base,
    slug: "srinagar-airport-to-gulmarg-taxi",
    title: "Srinagar Airport to Gulmarg Taxi: Time, Route and When to Go Direct",
    description:
      "Srinagar airport to Gulmarg by taxi is about 59 km, 1.5 to 2.5 hours. See if your flight lands early enough, winter rules and what to book ahead.",
    city: "gulmarg",
    sources: [OSM],
    intro:
      "Srinagar airport to Gulmarg is about 59 km, and a taxi takes 1.5 to 2 hours in summer and up to 2.5 hours in snow. You do not pass through the city, so going straight from your flight is easy. The rule is simple: land before 2 pm in winter, or 4 pm in summer, and go direct. If you land later, sleep in Srinagar and drive up in the morning.",
    keyFacts: [
      { label: "Distance", value: "About 59 km" },
      { label: "Time by cab", value: "1.5 to 2 hours; up to 2.5 in snow" },
      { label: "Latest landing for a direct trip", value: "2 pm in winter, 4 pm in summer" },
      { label: "Route", value: "Hyderpora bypass, Narbal, Magam, Tangmarg" },
      { label: "Snow rule", value: "Chains or a 4x4 above Tangmarg" },
    ],
    sections: [
      {
        h: "From the arrivals gate to your hotel",
        p: [
          "Collecting bags takes 20 to 40 minutes. Private cars wait outside the security zone or in the parking area, so call the driver when you have your luggage. The road leaves the airport at Humhama, joins the bypass at Hyderpora and turns west at Narbal. You see the Pir Panjal range ahead for most of the way.",
          "At Tangmarg the climb begins. In the dry months you reach Gulmarg about 30 minutes later.",
        ],
      },
      {
        h: "Why landing time matters so much in winter",
        p: [
          "The 13 km above Tangmarg freeze soon after sunset, which comes at about 5.30 pm in late December and January. Police can stop cars without chains, and a slide on an icy bend blocks everyone. Flights in this season are also often late because of fog in Delhi or snow on the runway. An 11 am arrival on paper may become 2 pm in practice.",
          "So choose a morning flight if Gulmarg is your first night. Or plan the first night in Srinagar and keep a non-refundable Gulmarg room for the second.",
        ],
      },
      {
        h: "Things to do before you leave the plain",
        list: [
          "Activate a local SIM or eSIM. Prepaid SIMs from other states do not work in Kashmir, but postpaid ones do.",
          "Draw cash. Gulmarg has few machines, and they run out on busy days.",
          "Hire snow boots and a long coat at Tangmarg, where there is more choice than at the top.",
          "Carry the Gondola booking and the same ID. Book online before you fly.",
        ],
      },
      {
        h: "Skiers and large luggage",
        p: [
          "Tell the driver if you carry ski or snowboard bags. Two people with skis need an Innova with a roof carrier and not a sedan. Ask for the bags to be tied under a cover, since it may be raining on the plain while it snows above.",
        ],
      },
      {
        h: "What is included in a good airport transfer?",
        list: [
          "Flight tracking, so that the driver waits if you are late.",
          "Airport parking and entry charges.",
          "A named car model with working heating.",
          "Chains, or a pre-booked 4x4 change at Tangmarg, between December and March.",
          "Drop at your hotel door. Some Gulmarg hotels are reached only by sledge or a snow vehicle after heavy snow, so ask the hotel as well.",
        ],
      },
      {
        h: "Going back from Gulmarg to the airport",
        p: [
          "Leave five hours before a winter flight and four hours before a summer one. Srinagar airport has an outer security check where all bags are scanned and passengers walk through, and then the normal checks inside. The queue alone can take an hour in peak season. For a flight before noon, spend the last night in Srinagar.",
        ],
      },
      {
        h: "What affects the fare?",
        p: [
          "The fare is for the car. It rises with vehicle size, night arrival, snow days and the Christmas to New Year rush. A package with a car for all days includes this transfer. If you book only the transfer, get the 4x4 change at Tangmarg priced in advance, as that is where surprises happen.",
        ],
      },
      {
        h: "Direct to Gulmarg, or Srinagar first?",
        p: [
          "Going direct saves a hotel change and gives you two clear mornings for the Gondola, which matters because it can stop in wind. Starting in Srinagar is gentler. Gulmarg is at about 2,650 m, roughly 1,000 m above the airport, and small children sometimes sleep badly on the first night up there.",
          "A good middle path for a five-night trip is Srinagar for one night, Gulmarg for two, and Pahalgam or Srinagar for the rest.",
        ],
      },
      {
        h: "If your flight is cancelled or diverted",
        p: [
          "Tell your driver and your Gulmarg hotel at once. Hotels at the top often release unclaimed rooms late in the evening in peak weeks. If the airline sends you to Delhi or Jammu, do not pay for a night drive to make up time. Move the Gulmarg nights by a day, and ask your agent to change the car and the Gondola date together.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Gulmarg from Srinagar airport?", a: "About 59 km by road. The route uses the bypass and does not enter central Srinagar." },
      { q: "Can I go to Gulmarg directly from Srinagar airport?", a: "Yes, if you land by about 2 pm in winter or 4 pm in summer. After that, stay the night in Srinagar." },
      { q: "Is there a bus from Srinagar airport to Gulmarg?", a: "There is no regular direct service to count on. A pre-booked or prepaid taxi is the practical choice." },
      { q: "Will my taxi reach Gulmarg in heavy snow?", a: "It needs chains or four-wheel drive above Tangmarg. During a storm the road may close for some hours." },
      { q: "How early should I leave Gulmarg for a flight?", a: "Four hours before departure in summer and five in winter." },
      { q: "What is the Srinagar airport to Gulmarg taxi fare?", a: "The fare is per car and depends on the model, the hour and snow. The airport taxi counter can quote a drop, and a pre-booked car adds waiting time if your flight is late. In winter, confirm whether the 4x4 from Tangmarg is part of the price." },
    ],
  },
  {
    ...base,
    slug: "srinagar-airport-to-pahalgam-taxi",
    title: "Srinagar Airport to Pahalgam Taxi: Time, Stops and First-Day Plan",
    description:
      "Srinagar airport to Pahalgam by taxi is about 98 km, 2.5 to 3 hours. Plan your first day, pick stops on the way and know the union taxi rule.",
    city: "pahalgam",
    sources: [OSM],
    intro:
      "Srinagar airport to Pahalgam is about 98 km and takes 2.5 to 3 hours by taxi. The airport lies south of the city, so you join the Anantnag highway without touching Srinagar's traffic. That makes Pahalgam a very good first stop for anyone landing before 3 pm. You start the holiday beside a river and leave Dal Lake for the end, close to your flight home.",
    keyFacts: [
      { label: "Distance", value: "About 98 km" },
      { label: "Time by cab", value: "2.5 to 3 hours" },
      { label: "Route", value: "Pampore, Awantipora, Khanabal, Mattan" },
      { label: "Land before", value: "3 pm for a daylight arrival" },
      { label: "Road type", value: "Four-lane highway, then a river road for 40 km" },
    ],
    sections: [
      {
        h: "Why start with Pahalgam and not Srinagar?",
        list: [
          "You save a hotel change. Pahalgam first, Srinagar last, with no return to the city in between.",
          "Your last night is 10 to 15 km from the airport, which protects your flight from road delays.",
          "The first afternoon is calm: a riverside walk in place of city sightseeing after an early flight.",
        ],
      },
      {
        h: "Stops that suit a travel day",
        list: [
          "Pampore, 20 minutes from the airport: kahwa and saffron. Buy from a shop that shows a GI tag, and treat very cheap saffron with suspicion.",
          "Awantipora: 9th-century temple ruins beside the highway, half an hour.",
          "Sangam: roadside shops that sell cricket bats made from Kashmir willow. Workshops let you watch them being shaped.",
          "Mattan: a temple spring and a shaded garden, good for children who need a break.",
        ],
      },
      {
        h: "Sample first day",
        days: [
          "11.30 am: land, collect bags and meet the driver.",
          "12.30 pm: kahwa in Pampore.",
          "1.15 pm: lunch on the highway and a short look at the Awantipora ruins.",
          "3.30 pm: reach Pahalgam. Check in and rest.",
          "5.00 pm: walk to the Lidder river and the market. Arrange tomorrow's union taxi at the stand.",
        ],
      },
      {
        h: "What the airport taxi will not do",
        p: [
          "It will not take you to Aru or Betaab. Inside Pahalgam, sightseeing is run by the local taxi union, whose rates are on a board at the stand. Book for the next day in the evening, before the morning rush. Chandanwari was on the official closed list last year, and we found no reopening notice, so do not pay for it without checking.",
        ],
      },
      {
        h: "Late flights and winter evenings",
        p: [
          "The highway is lit near the towns and busy until about 8 pm, but the last 40 km from Khanabal are dark and narrow. If you land after 4 pm in winter or 5.30 pm in summer, stay near the airport, in Rajbagh or by Dal Lake. In January and February snow reaches Pahalgam town as well. The road is normally cleared, and a car with good tyres is enough on most days.",
        ],
      },
      {
        h: "Amarnath Yatra weeks",
        p: [
          "In July and August, convoys use this road early in the morning and security checks are frequent. Afternoon arrivals usually move well. Keep your ID in your hand bag and not in the boot. If you are a yatri with an RFID card, follow the convoy rules in force and not a private plan.",
        ],
      },
      {
        h: "Vehicle and price",
        p: [
          "A sedan is comfortable for three people on this good road. Four or more should book an Innova, as airport luggage fills the boot. The fare covers the vehicle one way, including the driver's return. Ask whether the stops above are allowed without a waiting charge, and whether the same car will stay with you. If it will, the whole tour should be one price.",
        ],
      },
      {
        h: "How many nights in Pahalgam?",
        p: [
          "Two nights is the right number for most people. You arrive in the afternoon, have one complete day for Aru and Betaab, and leave after breakfast on the third day. One night means the long road twice for a single morning. Three nights suit walkers, anglers and anyone who came to rest. Aru in particular rewards a slow day with a packed lunch.",
        ],
      },
      {
        h: "Small things that make the drive easier",
        list: [
          "Eat something before landing or soon after, because proper restaurants are thin between Awantipora and Mattan.",
          "Keep jackets out of the suitcase. Pahalgam evenings are cool even in June.",
          "Use the toilets at the airport, and then at a fuel station or hotel near Awantipora.",
          "Buy fruit at Anantnag: cherries in June, apples and pears from September.",
          "Keep cash for the union taxi, ponies and entry tickets, since network failures are common.",
          "Send the hotel your live arrival time. Lanes near the river are narrow, and staff can meet the car at the main road.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Pahalgam from Srinagar airport?", a: "About 98 km by road, or 2.5 to 3 hours by car." },
      { q: "Can we go straight to Pahalgam from the airport?", a: "Yes, and it is a good plan if you land before 3 pm. The road does not pass through central Srinagar." },
      { q: "Is there a prepaid taxi from Srinagar airport to Pahalgam?", a: "The airport has a taxi counter for outstation drops. Confirm the vehicle and the total before you pay, or book in advance." },
      { q: "Is there a train from the airport side to Pahalgam?", a: "You could take a train from Srinagar station to Anantnag and a cab for the last 40 km, but with bags a direct taxi is easier." },
      { q: "When should I leave Pahalgam for a flight?", a: "At least six hours before departure: three for the road, and the rest for delays and two rounds of airport security." },
      { q: "What is the Srinagar airport to Pahalgam taxi fare?", a: "You pay for the car and not per head. The vehicle, the season and the number of stops decide the amount. If you need a cab on later days as well, ask for one price for the whole tour, since a single airport drop carries the cost of the driver's empty return." },
    ],
  },
  {
    ...base,
    slug: "srinagar-airport-to-sonamarg-taxi",
    title: "Srinagar Airport to Sonamarg Taxi: Distance, Time and Season Guide",
    description:
      "Srinagar airport to Sonamarg by taxi is about 97 km, 3 to 3.5 hours across the city. See road status, months to go and whether to stay the night.",
    city: "sonamarg",
    sources: [OSM, ADVISORY],
    intro:
      "Srinagar airport to Sonamarg is about 97 km, and a taxi needs 3 to 3.5 hours. The airport is on the south side of Srinagar and Sonamarg is to the north-east, so unlike Gulmarg or Pahalgam you have to get past the city first. Go direct only between May and October with a morning flight. On 2 January 2027 tourists were not being allowed towards Sonamarg because of snow.",
    keyFacts: [
      { label: "Distance", value: "About 97 km" },
      { label: "Time by cab", value: "3 to 3.5 hours" },
      { label: "Route", value: "City bypass, Ganderbal, Kangan, Gund" },
      { label: "Best months", value: "May to October" },
      { label: "Status on 2 January 2027", value: "Closed to tourists by snow" },
    ],
    sections: [
      {
        h: "Should you go direct from the airport?",
        list: [
          "Yes: you land before noon, have a hotel booked in Sonamarg, and travel between May and October.",
          "Yes: you are heading to Kargil and Leh by road the next morning.",
          "No: you have only four or five days. Sonamarg is easier as a day trip from a Srinagar hotel.",
          "No: you land after 2 pm, or travel between December and March.",
        ],
      },
      {
        h: "What you pass on the way",
        p: [
          "City traffic takes up the first 45 minutes to an hour. After Ganderbal the road improves and follows the Sindh river. Kangan is the main market, and the turn to Naranag is close by. Beyond Gund the valley becomes a gorge, and the Sonamarg tunnel replaces the stretch that used to be hit by avalanches. You come out with the meadow and the glacier peaks in front of you.",
        ],
      },
      {
        h: "If you fly directly into the mountains, take it slowly",
        p: [
          "Sonamarg is at about 2,700 m, roughly 1,100 m higher than Srinagar. Most people feel nothing more than a little breathlessness. Drink water, eat lightly and keep the glacier walk for the next morning. If you plan to continue to Leh, this night also helps your body adjust.",
        ],
      },
      {
        h: "First day plan from a morning flight",
        days: [
          "10.30 am: land and meet the driver.",
          "12.30 pm: lunch in Ganderbal or Kangan.",
          "2.00 pm: reach Sonamarg and check in.",
          "3.00 pm: easy walk by the river. Ask at the pony and taxi counters about rates for the morning.",
          "Next day: Thajiwas by 8 am, before the day-trippers arrive from Srinagar.",
        ],
      },
      {
        h: "Winter: why the road closes although there is a tunnel",
        p: [
          "The tunnel protects one dangerous section. It does not stop snow from sliding onto the road on either side, and the town itself lies in avalanche country. So the police close the road to visitors during and after heavy snow. Orders are given at short notice and last from a day to several weeks.",
          "Do not book a non-refundable winter room in Sonamarg. If snow is the aim of your trip, base yourself in Gulmarg.",
        ],
      },
      {
        h: "Return to the airport",
        p: [
          "Allow three and a half hours for the road and two and a half for security and check-in. For any flight before 2 pm, sleep in Srinagar the night before. In July and August, Yatra convoys to Baltal slow the same road, mostly in the mornings.",
        ],
      },
      {
        h: "Cab, quote and local vehicles",
        p: [
          "A sedan works in summer. Choose an Innova for four or more people with luggage. Ask for one price that includes airport parking, the tunnel road, waiting for your lunch stop and the driver's return.",
          "Trips to Zero Point, Baltal and the Thajiwas side are run by local operators in Sonamarg. They are extra whichever taxi brings you, and Zero Point is possible only when Zojila is open.",
        ],
      },
      {
        h: "A better first night for most travellers",
        p: [
          "If you have five or more nights, try this order. Spend the first night in Srinagar, near Dal Gate or Nigeen. Visit Sonamarg on day two with a 7 am start, which puts you ahead of most cars. Return by evening, and move to Gulmarg or Pahalgam on day three. The drive on day two is about 81 km each way, and your bags stay in the hotel.",
        ],
      },
      {
        h: "Month by month on this road",
        list: [
          "April: the road is usually open to the town, with deep snow around it and few hotels working.",
          "May and June: snow near Thajiwas, green meadows lower down, and the heaviest traffic.",
          "July and August: wild flowers, short showers, and Yatra camps at Baltal.",
          "September and October: clear skies and the calmest drives.",
          "November: cold nights, and hotels start to close.",
          "December to March: plan for closures, and check each morning.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance from Srinagar airport to Sonamarg?", a: "About 97 km by road, past the city and through Ganderbal and Kangan." },
      { q: "How long is the drive from the airport to Sonamarg?", a: "Three to three and a half hours, including city traffic." },
      { q: "Is Sonamarg open in January 2027?", a: "Tourists were barred from going there when we checked on 2 January 2027. Ask again in the week you travel, as such orders change with the weather." },
      { q: "Can I do a day trip to Sonamarg on my arrival day?", a: "It is not a good idea. You would spend about six hours in the car and have little time there. Keep it for a full day." },
      { q: "Which is closer to the airport, Gulmarg or Sonamarg?", a: "Gulmarg, at about 59 km. Sonamarg is about 97 km." },
      { q: "What is the Srinagar airport to Sonamarg taxi fare?", a: "It is a per-vehicle price, higher than for Gulmarg because the road is longer and crosses the city. Ask for a total that includes airport parking and the return of the empty car. In a doubtful week, agree in writing what you pay if the police turn the car back." },
      { q: "Is Sonamarg higher than Srinagar?", a: "Yes. Sonamarg is at about 2,700 m and Srinagar at about 1,600 m, so nights are much colder, even in summer." },
    ],
  },
  {
    ...base,
    slug: "srinagar-to-kargil-taxi",
    title: "Srinagar to Kargil Taxi: Distance, Zojila Status and Stops at Drass",
    description:
      "Srinagar to Kargil by taxi is about 201 km, 7 to 8 hours over Zojila. See when the pass opens, the Drass memorial stop and how to book the cab.",
    destination: "ladakh",
    city: "kargil",
    sources: [OSM, ZOJILA, ADVISORY],
    intro:
      "Srinagar to Kargil is about 201 km and takes 7 to 8 hours by taxi, including a stop at the Kargil War Memorial in Drass. The road crosses Zojila, a pass of about 3,500 m that snow shuts for part of every winter. It was closed when we checked on 2 January 2027. Plan this drive for late spring to October, and treat any earlier or later date as uncertain.",
    keyFacts: [
      { label: "Distance", value: "About 201 km" },
      { label: "Time by cab", value: "7 to 8 hours with stops" },
      { label: "Highest point", value: "Zojila, about 3,500 m" },
      { label: "Season", value: "Usually from spring to late autumn" },
      { label: "Status on 2 January 2027", value: "Closed by snow at Zojila" },
    ],
    sections: [
      {
        h: "The road in four parts",
        list: [
          "Srinagar to Sonamarg, 81 km: good road along the Sindh river, about 2.5 hours.",
          "Sonamarg to Zojila: the climb above Baltal. Narrow, unpaved in places and slow behind trucks.",
          "Zojila to Drass: a sudden change from green forest to bare, wide slopes. Drass is about 64 km from Sonamarg.",
          "Drass to Kargil, about 58 km: smooth road beside the Drass river.",
        ],
      },
      {
        h: "When does Zojila open and close?",
        p: [
          "There is no fixed date. The Border Roads Organisation clears the snow and announces the opening, in recent years between late February and April. Small cars are often allowed a little later than heavy vehicles. The pass stays open until big snowfalls, normally in December. Last winter it remained usable for much longer than usual, and this winter it shut in December.",
          "A tunnel under Zojila is being built. News reports have mentioned the middle of 2027, but do not plan a trip around that until an official opening is announced.",
        ],
      },
      {
        h: "Traffic rules on the pass",
        p: [
          "On many days the police let vehicles cross in one direction at a time. Light vehicles from Sonamarg usually get a morning slot with a cut-off hour. Miss it and you wait until the next day. This is why drivers leave Srinagar at 5 or 6 am, or why careful travellers sleep in Sonamarg.",
          "Read the traffic advisory the evening before. It names the direction, the hours and any closure.",
        ],
      },
      {
        h: "What to see between Srinagar and Kargil",
        list: [
          "The Zojila viewpoint and Zero Point, where snow often lasts into June.",
          "Machoi glacier, seen from the road after the pass.",
          "The Kargil War Memorial at Drass: entry with photo ID. Allow an hour, and stay for the soldiers' briefing if one is being given.",
          "Drass town: tea and hot food. It is among the coldest inhabited places in India in winter.",
        ],
      },
      {
        h: "A comfortable one-day plan",
        days: [
          "5.30 am: leave Srinagar with breakfast packed.",
          "8.00 am: Sonamarg, tea and toilet stop.",
          "8.30 to 11.00 am: cross Zojila in the allowed slot.",
          "12.30 pm: lunch in Drass and the War Memorial.",
          "3.30 pm: reach Kargil. Visit the riverside or the old bazaar and sleep early.",
        ],
      },
      {
        h: "Which taxi can go, and how far?",
        p: [
          "A Kashmir taxi can take you to Kargil and on to Leh. For sightseeing around Leh, such as Nubra and Pangong, you change to a Ladakh-registered cab, because local unions do not accept outside commercial vehicles. So book the Srinagar car as a one-way drop to Kargil or Leh.",
          "Take an SUV or an Innova. Low sedans struggle on the broken part of the pass. Ask whether the driver has done Zojila this season, and check the spare tyre yourself.",
        ],
      },
      {
        h: "What the quote should say",
        list: [
          "One-way drop, with the driver's return and night stay included.",
          "What happens if Zojila closes after you have left: a refund, or a wait at Sonamarg, and at whose cost.",
          "Stops at Drass and Zero Point. At Zero Point, union vehicles may be required for visitors who are not crossing.",
          "For trips to Leh: Kargil hotel, and a total for both days.",
        ],
      },
      {
        h: "Health and packing",
        p: [
          "You gain about 1,900 m from Srinagar to the top of the pass and then come down again, so most people feel well. Carry water, a warm jacket even in July, sunglasses, cash and a downloaded map. Prepaid SIMs from other states do not work here. Kargil town, at about 2,700 m, is a good place to adjust before Leh.",
        ],
      },
      {
        h: "One day to Kargil, or a night in Sonamarg first?",
        p: [
          "A night in Sonamarg is the better plan for most people. You leave Srinagar after lunch, sleep about 15 km from the Zojila checkpoint and join the queue at first light. You also rest at about 2,700 m before the pass. The one-day plan suits travellers with fixed dates and a driver who knows the cut-off hours.",
          "On the way back from Ladakh the same rule works in reverse. Sleep in Kargil or Drass, and cross towards Srinagar in the slot given for that direction.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Kargil from Srinagar?", a: "About 201 km by road through Sonamarg, Zojila and Drass." },
      { q: "Is the Srinagar to Kargil road open now?", a: "No. It was closed by snow at Zojila when we checked on 2 January 2027. The reopening is announced by the Border Roads Organisation." },
      { q: "Can we do Srinagar to Kargil and back in one day?", a: "No. It would take 15 hours or more, and traffic on the pass may be one-way. Stay at least one night." },
      { q: "Is the road over Zojila dangerous?", a: "It is narrow with steep drops, and needs an experienced driver and dry weather. Thousands of vehicles cross it each season. Avoid it in rain, snow or darkness." },
      { q: "Do Indians need a permit for Kargil?", a: "No permit is needed for Kargil town or the main highway. Some border villages have their own rules, so carry photo ID and ask locally." },
      { q: "What is the Srinagar to Kargil taxi fare?", a: "It is quoted per car for a one-way drop, with the driver's return over the pass included. SUVs cost more than sedans and are the safer choice here." },
    ],
  },
  {
    ...base,
    slug: "srinagar-to-verinag-kokernag-achabal-taxi",
    title: "Srinagar to Verinag, Kokernag and Achabal by Taxi: One-Day Garden Loop",
    description:
      "Srinagar to Achabal, Kokernag and Verinag by taxi is a loop of about 210 km. See distances, the best order, timings, food stops and cab tips.",
    sources: [OSM],
    intro:
      "Achabal, Kokernag and Verinag are three spring gardens in south Kashmir that fit into one taxi day from Srinagar. Achabal is about 65 km away, and Kokernag and Verinag about 84 km each. The full loop comes to roughly 210 km and 9 to 10 hours with stops. None of the three was on the official list of closed tourist places we checked, which makes this a useful plan while several meadows remain shut.",
    keyFacts: [
      { label: "Srinagar to Achabal", value: "About 65 km" },
      { label: "Srinagar to Kokernag", value: "About 84 km" },
      { label: "Srinagar to Verinag", value: "About 84 km" },
      { label: "Whole loop", value: "About 210 km, 9 to 10 hours" },
      { label: "Best months", value: "April to October" },
    ],
    sections: [
      {
        h: "What makes each garden different",
        list: [
          "Achabal: a Mughal garden linked with Jahan Ara, Shah Jahan's daughter. A strong spring feeds a cascade and long water channels under chinars.",
          "Kokernag: springs spread over a wooded hillside, a botanical garden with roses, and a trout farm next door.",
          "Verinag: a deep, still, blue-green pool inside an eight-sided stone tank built under Jahangir. It is regarded as the source of the Jhelum.",
        ],
      },
      {
        h: "The best order for the day",
        days: [
          "8.00 am: leave Srinagar by the highway.",
          "9.15 am: short stop at the Awantipora ruins.",
          "10.30 am: Achabal, while the garden is quiet.",
          "12.15 pm: Kokernag. Walk the springs and have lunch. Trout is the local dish.",
          "3.00 pm: Verinag, for the spring and the garden.",
          "4.30 pm: start back by Qazigund and the highway.",
          "7.00 pm: Srinagar.",
        ],
      },
      {
        h: "Fewer hours: pick two",
        p: [
          "With small children, choose Achabal and Kokernag and turn back after lunch. If you are driving in from Jammu, visit Verinag only. It lies close to the highway just after the Banihal tunnel and makes a pleasant first stop in the valley. If you are on your way to Pahalgam, add Achabal, about 45 km from Pahalgam, and leave the other two.",
        ],
      },
      {
        h: "What about Daksum, Sinthan Top and Aharbal?",
        p: [
          "Older plans add Daksum and Sinthan Top beyond Kokernag, or Aharbal waterfall on the way back. All three were on the closed list last year. We found no reopening notice at the start of January 2027, and Sinthan Top is under snow as well. Do not pay for a cab that promises them unless the district office confirms that they are open.",
        ],
      },
      {
        h: "When to go",
        list: [
          "April and May: blossom, mustard fields and full springs.",
          "June to August: cool shade when Srinagar is warm. Fridays and Sundays are crowded with local families.",
          "Mid-October to early November: red chinars at Achabal and Verinag, and saffron flowers at Pampore on the way.",
          "December to February: open but bare. Fountains may be off, and snow can slow the side roads.",
        ],
      },
      {
        h: "Taxi tips for this loop",
        p: [
          "Any car will do, since the roads are paved and mostly flat. What matters is how the hire is described. Ask for a full-day south Kashmir trip with the three names written down. A quote for Kokernag alone often means a straight return, and the driver will then ask for more at Verinag.",
          "Garden entry tickets, parking and lunch are normally extra. There are public toilets at the gardens, but carry tissues and water.",
        ],
      },
      {
        h: "Can you do it by train or bus?",
        p: [
          "Partly. Trains run from Srinagar to Anantnag and Qazigund, and shared cabs go on to Achabal, Kokernag and Verinag. That is cheap and friendly, but you will manage one or two gardens, not three. From Jammu or Banihal by train, Qazigund is the stop nearest to Verinag.",
        ],
      },
      {
        h: "Add one more stop: temples and saffron",
        p: [
          "The highway south of Srinagar has more than gardens. The Awantipora ruins need only 30 minutes. The Martand Sun Temple, on a plateau above Mattan, is a 15-minute detour from Anantnag and is best in late afternoon light. In the first days of November you can also see saffron being picked at Pampore, early in the morning.",
          "Choose only one of these with the three gardens. With two, you will see the last garden in the dark.",
        ],
      },
      {
        h: "Who will enjoy this day?",
        p: [
          "It suits families with grandparents, since the walking is flat and there are benches in the shade. It also suits second-time visitors who have already been to Gulmarg and Pahalgam, and photographers in autumn. If you have only three days in Kashmir, or are hoping for snow, skip it and keep the day for Gulmarg.",
          "Pack a picnic sheet. Local families bring samovars of tea and stay for hours, and sitting down for a while is the best way to enjoy these gardens.",
        ],
      },
    ],
    faqs: [
      { q: "What is the distance from Srinagar to Verinag?", a: "About 84 km by road, or around 2 to 2.5 hours by taxi." },
      { q: "Can Achabal, Kokernag and Verinag be covered in one day?", a: "Yes. Leave Srinagar by 8 am and you will be back at about 7 pm." },
      { q: "Is Kokernag open to tourists?", a: "It was not on the official closed list we checked. Places beyond it, such as Daksum and Sinthan Top, were." },
      { q: "Which is the best of the three gardens?", a: "Verinag for its spring and history, Achabal for chinars and fountains, and Kokernag for walking and trout." },
      { q: "Can I visit these gardens on the way to Pahalgam?", a: "Yes. Achabal is the easiest to add. All three would make the transfer too long." },
      { q: "What is the taxi fare for the Verinag, Kokernag and Achabal trip?", a: "It is a full-day price for the car. Give the driver all three names, because a quote for one garden will not cover the other two. Parking, garden tickets and food are separate." },
      { q: "Is trout available at Kokernag?", a: "Yes. The trout farm is next to the garden, and nearby restaurants cook it fresh. Order as soon as you arrive, as it can take 40 minutes." },
    ],
  },
  {
    ...base,
    slug: "srinagar-local-sightseeing-taxi",
    title: "Srinagar Local Sightseeing Taxi: Half-Day and Full-Day Routes",
    description:
      "Srinagar local sightseeing by taxi: half-day Mughal gardens, full-day city plan, hours needed at each stop, garden holidays and how hire is priced.",
    city: "srinagar",
    sources: [OSM],
    intro:
      "A Srinagar local sightseeing taxi is hired for a half day of about 4 to 5 hours or a full day of about 8 to 9. The half day covers Shankaracharya temple and the Mughal gardens on the east side of Dal Lake. The full day adds Hazratbal, the old city and Pari Mahal. Distances are short, mostly under 20 km from Dal Gate, so traffic, stairs and closing days decide your plan, and not kilometres.",
    keyFacts: [
      { label: "Half day", value: "4 to 5 hours: temple and three gardens" },
      { label: "Full day", value: "8 to 9 hours: gardens, Hazratbal and old city" },
      { label: "Farthest usual stop", value: "Harwan, about 20 km from Dal Gate" },
      { label: "Priced", value: "Per vehicle, by the half or full day" },
      { label: "Avoid", value: "Old city on Friday around midday" },
    ],
    sections: [
      {
        h: "Half-day route: the east side of the lake",
        days: [
          "8.30 am: Shankaracharya temple. Cars stop at a parking point and about 240 steps remain. Security keeps phones and cameras outside on most days.",
          "10.00 am: Chashme Shahi, the smallest garden, known for its spring water.",
          "10.45 am: Pari Mahal, a terraced ruin with the widest view over Dal Lake.",
          "11.45 am: Nishat Bagh, twelve terraces that face the lake.",
          "12.45 pm: Shalimar Bagh, then lunch on the Boulevard.",
        ],
      },
      {
        h: "Full-day route: add faith and the old city",
        days: [
          "Morning: the half-day route above, with an early start.",
          "2.00 pm: Hazratbal shrine on the west shore. Dress modestly and cover your head.",
          "3.00 pm: Jamia Masjid, with its 378 wooden pillars, and the lanes around it.",
          "4.00 pm: Khanqah-e-Moula on the Jhelum, for its painted papier mache interior. Visitors who are not Muslim view it from the entrance.",
          "5.00 pm: back at Dal Gate for a sunset shikara ride.",
        ],
      },
      {
        h: "Which places need a taxi, and which do not?",
        list: [
          "Taxi: Shankaracharya, Pari Mahal, Shalimar, Hazratbal and Harwan.",
          "On foot: the Boulevard, Dal Gate, Residency Road and Polo View market.",
          "By shikara: Char Chinar, the floating vegetable market and the houseboats.",
          "By auto: Lal Chowk to the old city, where large cars are slow.",
        ],
      },
      {
        h: "Seasonal stops to add",
        list: [
          "Tulip garden: open only for about three to four weeks, usually from late March to mid-April. Go at opening time.",
          "Badamwari in the old city: almond blossom in March.",
          "Naseem Bagh, near Hazratbal: chinar colours from late October to mid-November.",
          "Winter: gardens are open but bare. Indoor stops such as the SPS Museum and craft workshops suit cold days.",
        ],
      },
      {
        h: "Closing days and crowd patterns",
        p: [
          "Gardens are normally open every day from morning to dusk, but one may close for repairs, and timings change with the season. Museums usually close on Mondays. Friday midday prayers fill the roads around Hazratbal and Jamia Masjid, so visit those on another day, or in the late afternoon. On Sundays families from the city fill Nishat and Shalimar from 11 am.",
        ],
      },
      {
        h: "How local taxi hire works",
        p: [
          "You hire the car and driver for a block of time or a named list of sights. Both are fine, but mixing them causes disputes. Write down the stops and the end time. Going outside the city, to Dachigam, Manasbal or Gulmarg, is a different hire.",
          "Shopping stops are your choice. Some drivers earn commission from showrooms. If you would rather have another half hour at Nishat, just say so at the start.",
        ],
      },
      {
        h: "With children, seniors or a wheelchair",
        p: [
          "Nishat and Shalimar have level lower terraces, and ramps help at some points. Shankaracharya is not suitable for anyone who cannot climb stairs. Pari Mahal can be enjoyed from its first terrace. Ask the driver to drop you at each gate and collect you there, since parking can be 200 to 300 m away in season.",
        ],
      },
      {
        h: "Is local sightseeing part of a Kashmir package?",
        p: [
          "Nearly always. One full Srinagar day with the same car is a standard part of a Kashmir tour. Garden tickets, shikara rides and guides are normally paid on the spot. If you booked only hotels, hire a taxi through your hotel or a registered operator, and compare it with the cost of a car for all your days.",
        ],
      },
      {
        h: "Morning or evening for the gardens?",
        p: [
          "Nishat faces west across the lake and glows in late afternoon. Shalimar is better in the morning, when the fountains start and the lawns are empty. If you have two half days, split them: Shankaracharya, Chashme Shahi and Shalimar on one morning, and Pari Mahal, Nishat and a shikara on the other evening. You pay for two short hires, but you see each place at its best.",
        ],
      },
    ],
    faqs: [
      { q: "How many hours are needed for Srinagar local sightseeing?", a: "Four to five hours for the gardens and Shankaracharya. Eight to nine hours if you add Hazratbal and the old city." },
      { q: "Which places are covered in a Srinagar local sightseeing taxi?", a: "Usually Shankaracharya temple, Chashme Shahi, Pari Mahal, Nishat, Shalimar and Hazratbal. Ask for the old city by name if you want it." },
      { q: "Is one day enough for Srinagar?", a: "One full day covers the main sights. Keep a second for a shikara ride, the floating market and shopping." },
      { q: "Can I use app cabs in Srinagar?", a: "App-based and local services exist, but coverage changes and is thin early and late in the day. For a full day, a pre-booked taxi is more reliable." },
      { q: "Can I visit Gulmarg on the same day?", a: "No. Gulmarg needs its own day, about 50 km each way and five to six hours there." },
      { q: "What is the Srinagar local sightseeing taxi fare?", a: "Drivers quote for a half day or a full day per car. The price rises with the vehicle size and in tulip season. Ask what one extra hour costs before you start, and check whether Harwan and the old city are included." },
      { q: "Do I need to book garden tickets in advance?", a: "No. Most are bought at the gate. In tulip season, check whether online tickets are offered, as the queue can be long." },
    ],
  },
];
