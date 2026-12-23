import type { PageDepthEntry } from "./index";

// Package hubs and place pages that trailed staypattern.com or
// kashmirtravels.in on words or answers (study 2026-12-23).
// No typed fares, no em dashes, each question asked on one page only.

export const LAYER_7: Record<string, PageDepthEntry> = {
  "/tour-packages/jammu": {
    sections: [
      { h: "How many days do you need for a Jammu tour?", p: ["Four nights suit most people: one in Jammu, two in Katra and one in Patnitop. Two nights are enough for Vaishno Devi alone. Add two more for Bhaderwah, or five for the Kashmir valley by train."] },
      { h: "Jammu, Katra and Patnitop: 5 day route in detail", days: [
        "Reach Jammu by noon. Raghunath Temple, then Bahu Fort and Bagh-e-Bahu at sunset.",
        "Drive to Katra, about 50 km. Collect the yatra card, rest, and prepare for an early start.",
        "Vaishno Devi darshan, about 13 km each way on foot, with helicopter, pony and battery car as alternatives. Night in Katra.",
        "Drive to Patnitop, about 80 to 100 km depending on the road. Walk in the deodar forest, and visit Nathatop if it is clear.",
        "Sanasar meadow in the morning, then return to Jammu for an evening train or flight.",
      ] },
      { h: "Which Jammu package fits which traveller?", list: [
        "Pilgrims: Jammu, Katra and Shiv Khori in three nights.",
        "Families escaping summer: Katra and two nights in Patnitop.",
        "Snow in January without the valley: Patnitop and Nathatop, though snow is less certain than in Gulmarg.",
        "Heritage: Mubarak Mandi, Amar Mahal, Akhnoor and Mansar Lake in two days.",
        "Offbeat: Bhaderwah and Jai valley in four nights, May to October.",
        "Kashmir travellers: one night in Jammu, then the morning Vande Bharat to Srinagar.",
      ] },
      { h: "What should a Jammu package include?", p: ["Look for a private cab from arrival to departure, hotels with breakfast and dinner, and a hotel in Katra close to the main market or the Banganga road. Vaishno Devi registration is free. Helicopter, battery car and pony charges are separate, and the first two are booked only on the shrine board's official site. Be careful with anyone who sells guaranteed helicopter seats."] },
      { h: "Best months for a Jammu tour", list: [
        "October to March: best for Jammu city, with cool dry days.",
        "April to June: hot in Jammu, pleasant in Patnitop and Bhaderwah.",
        "July and August: monsoon. Landslides can stop the yatra and the highway for some hours.",
        "Navratri, spring and autumn: the busiest time in Katra. Book rooms well ahead.",
        "December and January: fog may delay trains, and Patnitop may get snow.",
      ] },
      { h: "Food to try in Jammu", p: ["Dogra food is simple and mostly vegetarian: rajma with rice, ambal made with pumpkin and tamarind, khatta meat for those who eat it, and kalari, a stretchy local cheese fried on a griddle and served in a bun. Jammu's basmati from RS Pura and chocolate barfi are the usual things to carry home."] },
    ],
    faqs: [
      { q: "How many days are enough for a Jammu tour package?", a: "Four nights for Jammu, Katra and Patnitop. Three nights if you want only Vaishno Devi with a day in the city." },
      { q: "What is the best Jammu package for Vaishno Devi with parents?", a: "Two nights in Katra, helicopter or battery car booked in advance on the shrine board's site, and a hotel with a lift. Keep the day after the darshan free." },
      { q: "Can I add Kashmir to a Jammu tour by train?", a: "Yes. Three Vande Bharat trains run from Jammu Tawi to Srinagar on most days, in under five hours. Five more nights cover Srinagar, Gulmarg and Pahalgam." },
      { q: "Is Jammu worth a stop or only a transit point?", a: "It is worth a day. Raghunath Temple, Bahu Fort, Amar Mahal and Dogra food fill it well, best between October and March." },
      { q: "Is Bhaderwah included in Jammu tour packages?", a: "Rarely by default. It is about 200 km from Jammu, so ask for it as a separate two or three night extension between May and October." },
      { q: "Does a Jammu package include helicopter tickets for Vaishno Devi?", a: "Usually not. They are sold in your name on the shrine board's official site, and seats go quickly in season." },
      { q: "Which is better from Jammu, Patnitop or Sanasar?", a: "Patnitop has more hotels and easier access. Sanasar, about 20 km beyond, is a quieter meadow. Stay in Patnitop and visit Sanasar for half a day." },
      { q: "Is Jammu safe for a family trip?", a: "The usual circuit of Jammu, Katra and Patnitop is busy with families all year. Check the travel advice of the day, carry ID for security checks and avoid night driving in the hills." },
    ],
  },
  "/tour-packages/patnitop": {
    sections: [
      { h: "What does a Patnitop package cover?", p: ["Most plans give one or two nights in Patnitop with visits to Nathatop, Sanasar and the 600-year-old wooden Naag Temple. Because the resort area is small, the drive and the hotel matter more than the sightseeing list. Ask for a valley-facing room, heating between November and March, and a car that stays with you."] },
      { h: "2 night Patnitop plan", days: [
        "Drive from Jammu, about 110 km and 3 hours. Forest walk and sunset over the valley.",
        "Nathatop in the morning for the widest view, then Sanasar meadow and lake.",
        "Naag Temple after breakfast, then down to Jammu or on to Srinagar.",
      ] },
    ],
    faqs: [
      { q: "Is one night in Patnitop enough?", a: "Yes as a break between Jammu and Srinagar. Stay two nights if you want Sanasar and Nathatop without rushing." },
      { q: "Do Patnitop packages guarantee snow?", a: "No. Snow falls in spells between late December and February and can melt in days. For dependable snow choose Gulmarg." },
      { q: "Can I go to Patnitop from Katra after the yatra?", a: "Yes, it is a drive of about three hours. It is a good place to rest your legs after the climb." },
      { q: "Are there adventure activities in Patnitop packages?", a: "A ropeway runs at Sanget near Patnitop, and paragliding at Sanasar operates in season when wind allows. Both are paid on the spot and depend on weather." },
    ],
  },
  "/tour-packages/katra": {
    sections: [],
    faqs: [
      { q: "How many nights in Katra are needed for Vaishno Devi?", a: "Two. One before the climb and one after, since you may come down late at night." },
      { q: "Is yatra registration included in a Katra package?", a: "Registration is free and done in the pilgrim's own name, online or at counters in Katra. An agent can only help you fill it in." },
      { q: "Can a Katra package include Shiv Khori and Patnitop?", a: "Yes. Add one day for Shiv Khori, about 80 km away, and one night for Patnitop. The full plan takes five nights." },
      { q: "Which hotels in Katra are best for elderly pilgrims?", a: "Those close to the main bus stand or the Banganga road, with a lift, hot water at all hours and early breakfast. Ask how the hotel handles a return after midnight." },
      { q: "What time do Vande Bharat trains leave Katra for Srinagar?", a: "8.05 am, 12.10 pm and 2.50 pm in the December 2026 timetable. The first is off on Tuesday, the other two on Wednesday. Check IRCTC for your date." },
      { q: "Is meat or alcohol available in Katra?", a: "No. Katra is a vegetarian town and alcohol is not sold there." },
    ],
  },
  "/tour-packages/pahalgam": {
    sections: [],
    faqs: [
      { q: "How many nights should a Pahalgam package have?", a: "Two. One night covers only the town and a hurried valley trip, while two give you a full day for Aru, Betaab Valley and Chandanwari." },
      { q: "Is a local taxi for Aru and Betaab part of a Pahalgam package?", a: "Often not. Cars from outside cannot do these valleys, so you hire a local union taxi. Ask for the quote to say whether it is included." },
      { q: "Which Pahalgam hotel location is best for families?", a: "Near the main market if you want to walk to shops and restaurants. Laripora and the Aru road are quieter, with better river and forest views." },
      { q: "Can I do Pahalgam as a day trip in a Kashmir package?", a: "Yes, but it means five to six hours in the car for a few hours there. An overnight stay is much better value." },
      { q: "Is Pahalgam good in winter packages?", a: "Yes for quiet snow walks from late December to February. Gulmarg has deeper snow and more activities, so most winter plans give it the extra night." },
      { q: "Are pony rides included in Pahalgam packages?", a: "No. You pay on the spot. Look for the rate board, fix the route and the time before you mount, and pay at the end." },
    ],
  },
  "/tour-packages/srinagar": {
    sections: [],
    faqs: [
      { q: "Should a Srinagar package have a hotel or a houseboat?", a: "One night on a houseboat and the rest in a hotel works for most people. You get the experience without giving up easy car access and stronger heating." },
      { q: "Which area of Srinagar should my package hotel be in?", a: "The Boulevard for lake views and shikaras, Rajbagh for cafes and quieter streets, and Nigeen for calm water away from traffic." },
      { q: "Does a Srinagar package include station or airport pick-up?", a: "It should. Give your flight or train number. The railway station at Nowgam and the airport are both on the southern side of the city." },
      { q: "Can I use Srinagar as a base for all of Kashmir?", a: "Yes, with day trips to Gulmarg, Sonamarg and Doodhpathri. Pahalgam is far enough to deserve a night of its own." },
    ],
  },
  "/tour-packages/sonamarg": {
    sections: [
      { h: "Day trip or overnight in a Sonamarg package?", p: ["A day trip from Srinagar, about 80 km each way, is enough for Thajiwas and a riverside lunch. Stay a night if you want Zero Point without a dawn start, if you are walking towards the alpine lakes, or if you are driving on to Kargil. The valley empties after 4 pm, and that quiet evening is the best reason to stay."] },
      { h: "What a Sonamarg day includes", days: [
        "Leave Srinagar by 8 am and follow the Sindh river through Kangan and Gund.",
        "Pass the Z-Morh tunnel and reach Sonamarg by about 10.30 am.",
        "Thajiwas by pony, on foot or by local vehicle, two to three hours in all.",
        "Lunch in the market, then a stop by the river on the way back.",
        "Reach Srinagar by 6 pm.",
      ] },
      { h: "Costs to settle before you go to Sonamarg", list: [
        "Whether the package cab goes only to the Sonamarg stand or further.",
        "The local union vehicle for Zero Point or Baltal, which is separate.",
        "Ponies for Thajiwas, paid on the spot at the posted rate.",
        "Snow boots and coats, rented by the piece.",
      ] },
      { h: "Sonamarg in winter packages", p: ["Since the Z-Morh tunnel opened in January 2025, the road to Sonamarg can stay open for much of the winter. It still closes for avalanche risk after heavy snow, and only some hotels work through the season. Treat it as a day trip that you confirm on the morning, not as a fixed night, between December and March."] },
    ],
    faqs: [],
  },
  "/friends-packages/kashmir": {
    sections: [
      { h: "What makes a good Kashmir trip with friends?", p: ["Fewer hotel changes and more shared time. For six to ten people, one large houseboat in Srinagar, a pair of huts in Gulmarg or Pahalgam and one tempo traveller work better than scattered rooms. Agree on three things before you ask for quotes: the budget level, how many adventure activities, and who will drive the decisions."] },
      { h: "6 day Kashmir plan for a friends group", days: [
        "Arrive in Srinagar, evening shikaras together, houseboat night.",
        "Early floating market, old city food walk, then sunset from Pari Mahal.",
        "Gulmarg: Gondola and snow or ATV ride by season, night in Gulmarg.",
        "Drive to Pahalgam. Rafting on the Lidder from May to September.",
        "Walk from Aru or a pony trail, bonfire at the hotel.",
        "Return to Srinagar and fly home.",
      ] },
      { h: "Activities by season for groups", list: [
        "December to March: skiing, snowboarding, sledging and snow walks at Gulmarg.",
        "April: tulips, orchard walks and cycling around Dal Lake.",
        "May to September: rafting, camping, day hikes and paragliding when the operator is flying.",
        "October and November: photography, chinars, saffron fields and quiet roads.",
      ] },
      { h: "Splitting costs without arguments", p: ["Ask for one written price per person for the shared items: hotels, cab and dinners. Keep a common fund for lunches and tips. Let each person pay for Gondola tickets, skis and rafting, since not everyone will do the same things. Choose twin or triple rooms in advance, because a late change to single rooms raises the bill for everyone."] },
    ],
    faqs: [
      { q: "How many days do friends need for a Kashmir trip?", a: "Five nights cover Srinagar, Gulmarg and Pahalgam. Add two for a trek or a side trip to Gurez in summer." },
      { q: "What vehicle is best for a group of friends in Kashmir?", a: "A sedan for three, an SUV for up to six and a tempo traveller for nine or more. In snow, plan smaller chained cars for the Gulmarg road." },
      { q: "Can a group of friends share one houseboat?", a: "Yes. Many houseboats have three to five bedrooms with a common sitting room, so a group can take the whole boat." },
      { q: "Is there nightlife in Kashmir for friends?", a: "Not in the usual sense. Evenings are for lakeside cafes, bonfires and music at the hotel. A few hotel bars operate in Srinagar and Gulmarg." },
      { q: "Is Kashmir suitable for an all-women friends trip?", a: "Yes, many groups do it. Choose well-reviewed hotels in Srinagar's main areas, a driver assigned by a registered agent, and plan long drives in daylight." },
      { q: "What is the best month for a friends trip to Kashmir?", a: "January or February for skiing, and June or September for rafting, camping and hikes." },
      { q: "Can college groups get cheaper Kashmir packages?", a: "Usually, by travelling midweek outside June, taking the train to Jammu and the Vande Bharat to Srinagar, and sharing triple rooms." },
      { q: "Can we play music and have a bonfire at Kashmir hotels?", a: "Bonfires are common on request in Gulmarg and Pahalgam. Keep music low after 10 pm, and never light fires in forest or meadow areas." },
    ],
  },
  "/luxury-tour-packages/kashmir": {
    sections: [
      { h: "How to tell a luxury package from an expensive one", p: ["Look at four lines in the quote. The room category should be named, not only the hotel. The car model and its age should be written. Transfers should include someone who meets you at the airport and handles bags. And there should be a plan for a closed road or cancelled flight, with a person to call at any hour. If these are missing, you are paying for the hotel's name and nothing more."] },
      { h: "Luxury in Gulmarg in winter: what to confirm", list: [
        "Distance from the hotel door to the Gondola or ski slope, on snow.",
        "Central heating in the bathroom as well as the bedroom.",
        "A 4x4 or chained car from Tangmarg, arranged by the hotel.",
        "Private ski instructor and equipment fitting inside the hotel, if you ski.",
        "Minimum stay rules, which are common for Christmas and New Year.",
      ] },
      { h: "Luxury for a small celebration", p: ["Anniversaries and milestone birthdays work well in Srinagar, where a private shikara, a sit-down wazwan for eight to ten people and live santoor can be arranged in one evening. Give at least three weeks' notice. In Gulmarg, the smaller number of hotels makes it harder, so fix the dinner when you fix the rooms."] },
      { h: "Slow luxury: fewer stops, longer stays", p: ["Three nights in one good hotel beat one night in each of three. A strong seven night plan has three nights by the lake, three in Gulmarg or Pahalgam, and a last night near the airport. You unpack twice, and there is space for a spa morning, a private craft visit or simply bad weather."] },
      { h: "Questions to ask before paying a luxury deposit", list: [
        "Is the room category guaranteed or on request?",
        "Which meals are fixed menus and which are à la carte?",
        "Is the car with us all day, or only for transfers?",
        "What are the refund terms if the airport or the Gulmarg road is closed?",
        "Which experiences are private, and which are shared with other guests?",
      ] },
    ],
    faqs: [],
  },
  "/kashmir-tourism": {
    sections: [],
    faqs: [
      { q: "Which places should first-time visitors see in Kashmir?", a: "Srinagar, Gulmarg and Pahalgam, with Sonamarg as a day trip. Five or six nights cover them without rushing." },
      { q: "Is a permit needed for the main tourist places in Kashmir?", a: "No. Srinagar, Gulmarg, Pahalgam and Sonamarg are open to Indian travellers with photo ID. Areas near the Line of Control have checkpoints and their own rules." },
      { q: "Which language is spoken in Kashmir?", a: "Kashmiri at home, with Urdu and Hindi understood almost everywhere. English is common in hotels and with guides." },
      { q: "Is cash needed in Kashmir?", a: "Yes for ponies, shikaras, small shops and side valleys. UPI and cards work in most hotels and city shops, and ATMs are easy to find in Srinagar but few in Gulmarg and Sonamarg." },
    ],
  },
  "/kashmir-tourism/patnitop": {
    sections: [],
    faqs: [{ q: "What is Nathatop and how far is it from Patnitop?", a: "A higher ridge about 14 km from Patnitop, at around 2,700 m, with wide views and more snow in winter. Go in the morning, before cloud builds." }],
  },
  "/kashmir-tourism/sonamarg/places-to-visit/zojila-pass": {
    sections: [],
    faqs: [
      { q: "Is Zojila Pass open in winter?", a: "Only at times. The road is cleared when weather allows and may be one-way for light vehicles with chains. Check the J&K and Ladakh traffic police plan on the day." },
      { q: "How long does it take to cross Zojila?", a: "About one to two hours between Baltal and Gumri on a clear day. Convoys and road clearance can make it much longer." },
      { q: "Can a normal car cross Zojila Pass?", a: "Yes in dry summer months with a careful driver. Good ground clearance helps, as parts of the road are broken and wet." },
      { q: "Do people feel altitude sickness at Zojila?", a: "Few do, as the pass is about 3,528 m and you cross it quickly. Drink water, and do not run about when you get out at the top." },
    ],
  },
  "/kashmir-tourism/srinagar/best-time-to-visit": {
    sections: [
      { h: "Srinagar by what you want to see", list: [
        "Tulip Garden: about four weeks from late March, depending on the bloom.",
        "Almond blossom at Badamwari: mid-March to early April.",
        "Lotus on Dal and Nigeen: July and August.",
        "Chinar colour at Nishat, Shalimar and Kashmir University: mid-October to early November.",
        "Saffron at Pampore: about two to three weeks from late October.",
        "Snow in the city: most likely in January, never certain.",
      ] },
      { h: "Best time of day in each season", p: ["In summer, start at 6 am for the floating market and gardens, rest from 1 to 4 pm, and go out again until sunset at about 7.30 pm. In winter the day is short. Fog often sits until late morning, so plan sights between 11 am and 4.30 pm and keep evenings for food and shopping."] },
      { h: "When is Srinagar quietest?", p: ["Early March, September and November. Hotels are easier to find, shikara owners have time to talk, and the gardens are calm. You give up something each time: leaves are not out in March, meadows are drying in September, and November evenings are cold."] },
      { h: "How far ahead to book for each season", list: [
        "Tulip weeks: two to three months, and keep one flexible day for the opening date.",
        "May and June: two months.",
        "Puja, Dussehra and Diwali weeks: two to three months.",
        "Christmas and New Year: three months if you also want Gulmarg.",
        "September, November and early March: two to three weeks is often enough.",
      ] },
      { h: "What if your dates are fixed?", p: ["Every month works with the right plan. In the hottest weeks of July, add two nights in Gulmarg or Pahalgam. In December fog, choose flights that land around midday and stay close to the lake. In rainy spells of March and April, keep museums, the old city and craft workshops for wet mornings."] },
    ],
    faqs: [],
  },
};
