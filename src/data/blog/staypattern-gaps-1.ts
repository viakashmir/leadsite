import type { BlogPost } from "./types";

// StayPattern gap guides, batch 1 (2026-12-23): six winter searches that
// staypattern.com has a page for and we did not. Facts checked 2026-12-23:
// - Trains: two Vande Bharat pairs through from Jammu Tawi since May 2026 and
//   a third pair (26407/26408) from 19 December 2026.
// - Highway: J&K Traffic Police plans for 20 to 23 December 2026.
// - Chains: SDM Gulmarg orders of December 2023, 30 December 2025 and
//   16 January 2026.
// - Ski fees and age limits: iismgulmarg.in admission page.
// - Flights: AAI figures for 1 December 2026, airport advisory of 17 December.
// Anything that changes daily points to the official source. No taxi fares,
// no em dashes.

const DATE = "2026-12-23";

export const STAYPATTERN_GAPS_1: BlogPost[] = [
  {
    slug: "chillai-kalan-kashmir",
    title: "Chillai Kalan in Kashmir: Dates, Weather and Trip Plan",
    description: "Chillai Kalan runs from 21 December to the end of January. What the 40 coldest days in Kashmir feel like, what freezes, what stays open and how to plan.",
    category: "Planning",
    destination: "kashmir",
    date: DATE,
    intro:
      "Chillai Kalan is the coldest 40 days of the Kashmir winter. It begins on 21 December every year and ends around 30 January. Nights in Srinagar usually fall below zero, taps and the edges of Dal Lake can freeze, and this is when snow is most likely to settle in the valley and not only in Gulmarg. It is a good time to visit if you want snow and quiet streets, and a poor time if you need fixed flight timings or warm evenings outdoors.",
    sections: [
      {
        h: "Chillai Kalan start and end dates, and the three phases",
        p: [
          "Kashmir divides its hard winter into three parts, 70 days in all. The names are Persian: chilla means a period of forty, kalan means big, khurd means small and bachha means child. Newspapers differ by a day on when each phase ends, because the count is traditional and not set by the weather office.",
        ],
        list: [
          "Chillai Kalan: 40 days, 21 December to about 30 January. The coldest phase.",
          "Chillai Khurd: 20 days, about 31 January to 19 February. Still freezing at night, with slightly milder days.",
          "Chillai Bachha: 10 days, about 20 February to 1 March. Cold spells with thaws between them.",
        ],
      },
      {
        h: "How cold does Chillai Kalan get?",
        p: [
          "On a typical Chillai Kalan night Srinagar is a few degrees below zero. The hard nights go much lower: the city touched minus 8.5°C in December 2024. Days usually climb a few degrees above zero when the sun is out and stay near freezing under cloud or fog.",
          "Gulmarg and Pahalgam are colder than Srinagar at night. Clear skies make the coldest nights, and cloud before snowfall makes milder ones, so a sudden warm evening is often a sign that snow is on the way.",
        ],
      },
      {
        h: "Does it always snow during Chillai Kalan?",
        p: [
          "No. Cold is guaranteed, snowfall is not. Snow arrives with western disturbances, the weather systems that cross from the west every week or two, and some years have long dry gaps in December and January. Gulmarg, at about 2,650 m, holds snow through most of the period. Srinagar, at about 1,585 m, may get several falls in one year and very little in another.",
          "If snow is the reason for your trip, spend at least two nights in Gulmarg and check the forecast from the Meteorological Centre Srinagar three days before you fly. Do not plan around snow on a fixed date in Srinagar.",
        ],
      },
      {
        h: "Does Dal Lake freeze in Chillai Kalan?",
        p: [
          "Parts of it do. After several clear, very cold nights a thin sheet forms near the banks and in the still channels between houseboats, and shikara men break it with their oars in the morning. A lake frozen from bank to bank is rare. Never step on the ice: police and disaster teams warn against it every winter because it is thin and uneven.",
          "Shikara rides carry on through the season. Go between noon and 3 pm, when any ice has softened and the light is best.",
        ],
      },
      {
        h: "What is open and what is closed",
        list: [
          "Gulmarg: open, and at its busiest. The Gondola runs subject to wind and snow, and Phase 2 closes more often than Phase 1.",
          "Pahalgam: open. Aru and Betaab Valley depend on road clearance after snow. Chandanwari is closed by order.",
          "Sonamarg: reachable more often since the Z-Morh tunnel opened in January 2025, but check the road on the day.",
          "Gurez, Sinthan Top and the Mughal Road: normally closed or restricted by snow.",
          "Srinagar: Mughal gardens open but bare, and the old city, shrines, museum and markets open as usual.",
          "Tulip Garden: closed until spring.",
        ],
      },
      {
        h: "A 5-day Chillai Kalan plan",
        days: [
          "Arrive in Srinagar on a flight that lands around midday, when fog has usually lifted. Check in, rest and drink kahwa. Keep the evening free in case the flight is late.",
          "Srinagar on foot: Jamia Masjid, Khanqah-e-Moula and a harissa breakfast in the old city, then a shikara ride in the early afternoon.",
          "Drive to Gulmarg by mid-morning in a car that carries snow chains. Sledge or walk in the meadow, and stay the night.",
          "Gondola in the morning, ski lesson or snow walk after lunch. Second night in Gulmarg.",
          "Drive back to Srinagar and stay the last night in the city, so that a snowed-in road does not cost you your flight the next day.",
        ],
      },
      {
        h: "What Kashmiris eat, wear and do in Chillai Kalan",
        list: [
          "Harissa: mutton and rice pounded and cooked overnight, sold only in winter and only in the early morning.",
          "Hokh syun: vegetables such as brinjal, tomato, bottle gourd and turnip, sun-dried in summer for the months when roads closed.",
          "Noon chai: salted pink tea, drunk through the day with bread from the kandur, the neighbourhood baker.",
          "Pheran: the long, loose wool cloak worn by everyone from children to office staff.",
          "Kangri: a clay pot of hot charcoal in a wicker basket, held under the pheran.",
          "Hamam: a stone-floored room heated from below by a wood fire, found in old homes, mosques and some hotels.",
        ],
      },
      {
        h: "What to check with your hotel before you book",
        list: [
          "Heating type and hours: central heating, a bukhari stove, or an electric blanket only.",
          "Power backup that runs the heating and not only the lights. Winter power cuts are common.",
          "Hot water hours, and what happens if the pipes freeze.",
          "Where the car stops when the lane is under snow, and who carries the bags.",
          "The policy if a flight or road is closed on your check-in day.",
        ],
      },
      {
        h: "Safety with kangris, bukharis and gas heaters",
        p: [
          "Every winter in Kashmir there are carbon monoxide deaths from burning charcoal or gas in closed rooms. Never sleep with a kangri, bukhari or gas heater burning in a shut room. Use the hotel's electric or central heating at night, keep a window slightly open if any flame is lit, and leave the room at once if anyone feels dizzy or has a sudden headache.",
        ],
      },
    ],
    faqs: [
      { q: "What does Chillai Kalan mean?", a: "Chillai Kalan is the harshest 40-day stretch of the Kashmir winter. It starts on 21 December and ends around 30 January. The name is Persian and means the big forty." },
      { q: "When does Chillai Kalan 2026-27 end?", a: "It began on 21 December 2026 and ends around 30 January 2027. Some calendars count to 31 January. Chillai Khurd, the 20-day phase, follows it." },
      { q: "What is the difference between Chillai Kalan, Chillai Khurd and Chillai Bachha?", a: "Chillai Kalan is the first 40 days and the coldest. Chillai Khurd is the next 20 days, a little milder. Chillai Bachha is the last 10 days, ending around 1 March." },
      { q: "Is it safe to travel to Kashmir during Chillai Kalan?", a: "The cold itself is manageable with proper layers and a heated hotel. The practical risks are icy roads, flight delays and unsafe room heaters. Use a car with chains, keep a spare day and do not sleep with a kangri or gas heater burning." },
      { q: "Is Chillai Kalan a good time for a honeymoon?", a: "Yes for couples who want snow and quiet. Book two nights in Gulmarg and a centrally heated room, and take the shikara ride in the early afternoon." },
      { q: "Can small children and grandparents travel in Chillai Kalan?", a: "They can, with a slower plan. Choose a centrally heated hotel in Srinagar as the base, visit Gulmarg on a clear day, and keep outdoor time to one or two hours at a stretch. Anyone with a heart or lung condition should ask a doctor first." },
      { q: "Do water pipes really freeze in Srinagar?", a: "Yes, on the coldest nights taps and outdoor pipes freeze in many homes. Good hotels insulate their lines or store water inside, so ask about hot water hours before you book." },
      { q: "Are shops and restaurants open during Chillai Kalan?", a: "Yes. Lal Chowk, the Boulevard and the old city markets work normally. Shops close earlier than in summer because it is dark by about 5.30 pm." },
      { q: "Do houseboats operate in Chillai Kalan?", a: "Yes, many stay open all winter with bukharis and electric blankets. They are colder than hotels at night, so one night is enough for most people." },
      { q: "Why do Kashmiris welcome snow in Chillai Kalan?", a: "Snow that falls in the coldest weeks packs hard and melts slowly. It feeds the springs, rivers, orchards and rice fields through summer, so a dry Chillai Kalan means worry about water." },
      { q: "What is Chillai Kalan Day?", a: "People in Kashmir mark 21 December informally as the first day of Chillai Kalan. Many also celebrate it as Pheran Day and wear the traditional cloak in public." },
    ],
  },
  {
    slug: "snow-chain-cars-in-kashmir",
    title: "Snow Chain Cars in Kashmir: Rules for the Gulmarg Road",
    description: "When snow chains are compulsory on the Tangmarg to Gulmarg road, who fits them, chains or 4x4, what to ask your driver and what to do if you are turned back.",
    category: "Planning",
    destination: "kashmir",
    city: "gulmarg",
    date: DATE,
    intro:
      "A chained car in Kashmir is a normal taxi with anti-skid chains fitted on its driving wheels so it can grip snow and ice. You need one mainly for the last 13 km from Tangmarg to Gulmarg. When it snows, the Sub-Divisional Magistrate of Gulmarg orders chains for all vehicles on that road, and police at Tangmarg turn back cars without them. Orders of this kind were issued on 30 December 2025 and 16 January 2026. Srinagar city and the road up to Tangmarg rarely need chains except during heavy snowfall.",
    sections: [
      {
        h: "When are anti-skid snow chains compulsory for Gulmarg?",
        p: [
          "There is no fixed date. The order comes when snow is forecast or the road is icy, and it stays in force until conditions improve. On a clear week in January you may drive up without chains, and after one night of snow the same road can be chains-only by morning.",
          "The rules have changed from year to year. The December 2023 order allowed only 4x4 vehicles and cars with chains, and limited the road to light vehicles with up to 10 seats. The December 2025 order also stopped heavy vehicles. If you are travelling in a tempo traveller, plan for the chance that it will have to wait at Tangmarg while your group goes up in smaller cars.",
        ],
      },
      {
        h: "Which roads in Kashmir need chains?",
        list: [
          "Tangmarg to Gulmarg: the most common place, from December to March. Steep, shaded and icy in the morning.",
          "Gagangir to Sonamarg: possible after fresh snow, even with the tunnel open.",
          "Sonamarg to Kargil over Zojila: traffic police advise chains whenever the pass is open in winter.",
          "Pahalgam to Aru and Chandanwari: local taxis fit them after snowfall.",
          "Srinagar to Tangmarg, and Srinagar to Pahalgam town: normally cleared early, so chains are needed only during active snowfall.",
          "Jammu to Srinagar highway: cleared by machines. Around Banihal, carry chains if snow is forecast.",
        ],
      },
      {
        h: "Chains, snow tyres or 4x4: what works on ice?",
        list: [
          "Chains: the best grip on packed snow and ice at low speed. They must come off on dry road, where they damage the tyre and the tarmac.",
          "Winter tyres: better than normal tyres in the cold and on light snow. They are not a substitute when the order says chains.",
          "4x4 or AWD: helps a car start and climb. It does not shorten braking on ice, so good drivers still fit chains to a 4x4 for the way down.",
          "Normal tyres: fine on cleared roads, unsafe on the Gulmarg climb after snow.",
        ],
      },
      {
        h: "Who fits the chains and where?",
        p: [
          "Most Srinagar drivers who do winter Gulmarg trips carry their own set and fit it at Tangmarg in 10 to 15 minutes. If yours does not, registered vendors rent and fit chains in the marked parking areas at Tangmarg. The administration has notified a fixed rate per pair in past orders, so ask to see the current rate before you agree.",
          "Settle this before the trip. A package or taxi quote should say in writing whether chains are included, or whether you change to a local vehicle at Tangmarg and who pays for it.",
        ],
      },
      {
        h: "Five questions to ask before you book a winter taxi",
        list: [
          "Does the car carry its own chains, and are they the right size for its tyres?",
          "Has the driver driven to Gulmarg in snow this season?",
          "If police stop the car at Tangmarg, who arranges and pays for the vehicle that takes us up?",
          "How old are the tyres, and does the heater work?",
          "If the road closes while we are in Gulmarg, what is the charge for the extra day?",
        ],
      },
      {
        h: "What happens if you are turned back at Tangmarg?",
        days: [
          "Ask the police officer whether the road is closed to everyone or only to cars without chains. The answer decides everything else.",
          "If it is chains-only, fit a set at the vendor parking or change to a local 4x4 from the Tangmarg taxi stand.",
          "If the road is closed for snow clearance, wait. Machines usually work from early morning, and the road often opens by late morning.",
          "If heavy snow continues, spend the time at Tangmarg or Drung, or return to Srinagar before dark. Call your Gulmarg hotel, as many will move a night when the road is officially closed.",
        ],
      },
      {
        h: "How to travel the Gulmarg road safely in snow",
        list: [
          "Leave Srinagar by 8 or 9 am, so you climb after the first clearance and come down before 4 pm, when melted snow freezes again.",
          "Wear the seat belt in the back seat too. Most slides here are slow, and belts prevent the injuries.",
          "Do not ask the driver to stop on the bends for photographs. Tangmarg and the Gulmarg car park are the places to stop.",
          "Keep water, snacks, a power bank and warm layers inside the car, not in the boot.",
          "Expect about 30 km/h with chains on. The 13 km can take 45 minutes to over an hour.",
        ],
      },
      {
        h: "Can you self-drive to Gulmarg in winter?",
        p: [
          "Only if you have driven on snow before. Rental cars seldom come with chains, and rental agreements often exclude damage on snow. Two safer choices are to park at Tangmarg and take a local taxi up, or to hire a car with a driver for the Gulmarg days only.",
        ],
      },
    ],
    faqs: [
      { q: "What is a chained car in Kashmir?", a: "It is a taxi or private car with metal anti-skid chains fitted on the driving wheels. The links bite into snow and ice where rubber slips. Local drivers use the phrase for any car ready for the Gulmarg road." },
      { q: "Do I need a chained car for Srinagar sightseeing?", a: "Usually not. City roads and the Boulevard are cleared first. Chains matter in Srinagar only during heavy snowfall and for a few hours after it." },
      { q: "Is a 4x4 allowed to Gulmarg without chains?", a: "It depends on the order in force. The December 2023 order accepted either a 4x4 or chains. The January 2026 order asked for chains on all vehicles. Carry chains even in a 4x4." },
      { q: "Can a tempo traveller go to Gulmarg in snow?", a: "Often not. Past winter orders limited the road to light vehicles with up to 10 seats or stopped heavy vehicles. Groups usually leave the tempo at Tangmarg and go up in smaller chained cars." },
      { q: "Does my Kashmir package include snow chains?", a: "Not always. Ask for a line in the quote that says chains or a local transfer from Tangmarg are included. If it is missing, treat it as an extra you may have to pay on the day." },
      { q: "How long does it take to fit snow chains?", a: "About 10 to 15 minutes for a pair when the driver has done it before. Removing them is quicker." },
      { q: "Are chains needed for Pahalgam in winter?", a: "Not for Pahalgam town on most days, as the road is cleared. You may need them for the side valleys of Aru and Chandanwari after snow, where local union taxis are the usual choice." },
      { q: "Can I put snow chains on a rental car?", a: "Ask the rental company first. Wrong-sized chains can damage the wheel arch and brake lines, and many agreements make the driver liable for it." },
      { q: "Who announces that the Gulmarg road is closed?", a: "The Sub-Divisional Magistrate of Gulmarg issues the orders and the traffic police enforce them at Tangmarg. Your hotel in Gulmarg and local drivers usually know the status by 7 am." },
      { q: "In which months should I arrange a chained car?", a: "From mid-December to mid-March for Gulmarg. Late November and late March can also bring a day or two of snow, so ask the driver a day before." },
    ],
  },
  {
    slug: "jammu-srinagar-highway-guide",
    title: "Jammu Srinagar Highway: How to Check NH-44 Status Today",
    description: "How to check NH-44 status before you leave, where the Jammu Srinagar highway gets blocked, winter rules, safe timings and what to do if the road closes.",
    category: "Planning",
    destination: "kashmir",
    date: DATE,
    intro:
      "Check the Jammu to Srinagar highway (NH-44) the evening before you travel and again on the morning itself. J&K Traffic Police publish a plan every evening for the next day on their X and Facebook pages, and the traffic helpline is 103. The plan for 23 December 2026 allowed cars in both directions, subject to weather. The stretch that causes most delays is Ramban to Banihal. Police advise travelling it in daylight only, because of falling stones, landslides and construction. If you cannot risk a delay, the Vande Bharat train now runs from Jammu Tawi to Srinagar in under five hours.",
    sections: [
      {
        h: "How to check NH-44 status in five minutes",
        days: [
          "The evening before, open the J&K Traffic Police page on X or Facebook and find the plan with tomorrow's date. Ignore undated forwards on WhatsApp.",
          "Read the line for LMVs, which means cars and taxis. It says whether they may go from both sides, from one side only, or not at all.",
          "Note any cut-off time. Cars that reach Nagrota, Udhampur or Qazigund after the cut-off are held until the next day.",
          "In the morning, call 103 or ask your driver to confirm with the traffic control unit at Jammu, Ramban or Srinagar.",
          "Look at the forecast for Banihal and Ramban, not only for Jammu and Srinagar. Rain there is what brings the slopes down.",
        ],
      },
      {
        h: "What the words in a traffic advisory mean",
        list: [
          "LMV: light motor vehicle. Cars, taxis and small vans.",
          "HMV: heavy motor vehicle. Trucks, which often run on a separate timing.",
          "HPV: heavy passenger vehicle. Buses.",
          "TCU: traffic control unit. Jammu, Ramban and Srinagar each have one.",
          "Both sides or up and down: traffic runs in both directions.",
          "Subject to fair weather: the plan can be cancelled in the morning.",
          "SSG road: Srinagar to Sonamarg to Gumri, the road towards Kargil and Leh.",
        ],
      },
      {
        h: "Where does the Jammu Srinagar highway get blocked?",
        p: [
          "The road is about 250 km long, and the trouble is concentrated in one part of it. From Jammu to Udhampur it is a four-lane road. After the Chenani to Nashri tunnel, which is about 9 km long, it drops to the Chenab at Ramban and climbs to Banihal through steep, loose slopes. This is where landslides and shooting stones stop traffic.",
          "In December 2026 police reported slow movement at a single-lane stretch with construction between Marog and Kishtwari Pather, in the Ramban sector. Past Banihal, the 8.5 km tunnel to Qazigund avoids the old Jawahar Tunnel climb, and the valley side is usually clear.",
        ],
      },
      {
        h: "How long does Jammu to Srinagar take by road?",
        list: [
          "Clear day: 6 to 8 hours with a lunch stop.",
          "Busy day with trucks and roadworks: 9 to 10 hours.",
          "After rain or snow: unpredictable. Keep the next day free.",
          "Jammu to Udhampur: about 65 km, 1.5 hours.",
          "Udhampur to Ramban: about 80 km, 2 hours through the Chenani to Nashri tunnel.",
          "Ramban to Banihal: about 35 km, 1 to 2 hours, and the part most likely to be slow.",
          "Banihal to Srinagar: about 80 km, 2 hours.",
        ],
      },
      {
        h: "Best time of day to cross",
        p: [
          "Leave Jammu by 5 or 6 am. That puts you through Ramban before noon and into the valley before dark. From Srinagar, leave by 7 am to clear Ramban by midday. Traffic police ask people not to travel at night between Ramban and Banihal, and not to stop there even for a photograph. If you land in Jammu after noon, sleep in Jammu, Udhampur or Patnitop and start early.",
        ],
      },
      {
        h: "What to do if NH-44 is closed",
        list: [
          "Take the train: three Vande Bharat trains run each way between Jammu Tawi and Srinagar on most days, and they do not depend on the Ramban slopes.",
          "Fly from Jammu to Srinagar: about 40 minutes in the air, though winter fog can affect both airports.",
          "Wait in a town with hotels: Udhampur, Patnitop or Katra on the Jammu side, Qazigund or Anantnag on the valley side.",
          "Mughal Road via Shopian and Poonch: a summer alternative. Snow and frost at Peer Ki Gali close it or restrict it in winter.",
          "Sinthan Top via Kishtwar: closed in winter. Movement was suspended by order from 4 December 2026.",
        ],
      },
      {
        h: "What to carry in the car in winter",
        list: [
          "Water, dry food and any medicine for a full extra day.",
          "Blankets or sleeping bags, and a torch.",
          "At least half a tank of fuel when you leave Udhampur or Qazigund.",
          "Snow chains if snow is forecast at Banihal.",
          "A postpaid SIM, or one bought in J&K. Prepaid SIMs from other states do not work there.",
          "Vehicle papers, a valid pollution certificate and photo ID for every passenger.",
        ],
      },
      {
        h: "If you get stuck between Ramban and Banihal",
        p: [
          "Stay in line. Overtaking into the opposite lane is the main reason a short block becomes a long one. Stop only where police tell you to, away from the cut slope, and keep the engine off when you are not moving. Never run the engine for heat with the exhaust buried in snow. Call 103 for the traffic police or 112 for an emergency, and tell your hotel in Srinagar early, because many will shift a booking when the highway is officially closed.",
        ],
      },
    ],
    faqs: [
      { q: "Is the Jammu Srinagar national highway open or closed today?", a: "Check the plan with today's date on the J&K Traffic Police pages on X or Facebook, or call 103. On 23 December 2026 the plan allowed cars from both sides, subject to fair weather. This page cannot show live status." },
      { q: "What is the helpline number for NH-44 status?", a: "The J&K traffic police helpline is 103. For any emergency on the road, dial 112." },
      { q: "Is NH-44 open at night?", a: "It may be open, but traffic police advise against night travel between Ramban and Banihal because of falling stones, landslides and construction. Plan to cross that part in daylight." },
      { q: "Which is the most dangerous part of the Jammu Srinagar highway?", a: "Ramban to Banihal, about 35 km. The slopes above the road are loose, and rain sends stones and mud down." },
      { q: "How many tunnels are there between Jammu and Srinagar?", a: "Two long ones matter to travellers: Chenani to Nashri, about 9 km, and Banihal to Qazigund, about 8.5 km. There are several shorter tunnels near Udhampur, Ramban and Banihal as well." },
      { q: "Can I drive from Jammu to Srinagar in one day in winter?", a: "Yes on a clear day if you start by 6 am. Keep a spare night, because one landslide or snowfall can hold traffic until the next morning." },
      { q: "Is the train better than the highway in winter?", a: "For most travellers, yes. The Vande Bharat covers Jammu Tawi to Srinagar in under five hours with no landslide risk on the Ramban slopes. The road makes sense if you want your own car in Kashmir or a stop at Patnitop." },
      { q: "What does LMV mean in the highway advisory?", a: "Light motor vehicle. If the plan allows LMVs from your side, cars and tourist taxis can travel." },
      { q: "Is the Mughal Road open in December?", a: "It is not dependable. Snow and frost at Peer Ki Gali close it for most of the winter, and police decide day by day until it shuts." },
      { q: "Will my hotel refund me if the highway is closed?", a: "It depends on the hotel's policy, so ask before you book. Many shift the date without charge when the closure is official. Keep a screenshot of the traffic police notice." },
      { q: "Is there food on the Jammu Srinagar highway?", a: "Yes. Dhabas at Kud, Peerah, Ramban, Banihal and Qazigund serve rajma rice, tea and simple meals. Peerah is known for its rajma. Eat before Ramban, because stopping beyond it is discouraged." },
    ],
  },
  {
    slug: "srinagar-railway-station-guide",
    title: "Srinagar Railway Station: Trains, Timings and Taxis",
    description: "Srinagar railway station (SINA) at Nowgam: all three Vande Bharat trains from Jammu Tawi, days off, valley stations, taxi times and which stop to use.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "Srinagar railway station (code SINA) is at Nowgam, on the southern side of the city, 20 to 30 minutes by taxi from Dal Lake. Three Vande Bharat trains now run each way between Jammu Tawi and Srinagar. They take about 4 hours 40 minutes to 4 hours 50 minutes, and all of them stop at Katra. The third train, 26407/26408, began regular service on 19 December 2026. There is no direct train from Delhi or any other city outside Jammu and Kashmir, so you change at Jammu Tawi or Katra.",
    sections: [
      {
        h: "Jammu to Srinagar Vande Bharat timings",
        p: [
          "This is the timetable as published in December 2026. Railways change timings, so confirm on IRCTC or the NTES app before you book.",
        ],
        list: [
          "26401: leaves Jammu Tawi 6.20 am, Katra 8.05 am, Banihal 9.56 am, reaches Srinagar 11.10 am. No train on Tuesday.",
          "26407: leaves Jammu Tawi 10.30 am, Katra 12.10 pm, reaches Srinagar 3.10 pm. No train on Wednesday.",
          "26403: leaves Jammu Tawi 1.20 pm, Katra 2.50 pm, Banihal 4.40 pm, reaches Srinagar 6.05 pm. No train on Wednesday.",
        ],
      },
      {
        h: "Srinagar to Jammu Vande Bharat timings",
        list: [
          "26404: leaves Srinagar 8.00 am, Banihal 9.00 am, Katra 11.05 am, reaches Jammu Tawi 12.45 pm. No train on Wednesday.",
          "26402: leaves Srinagar 2.00 pm, Banihal 2.58 pm, Katra 4.55 pm, reaches Jammu Tawi 6.50 pm. No train on Tuesday.",
          "26408: leaves Srinagar 4.00 pm, Katra 6.55 pm, reaches Jammu Tawi 8.40 pm. No train on Wednesday.",
        ],
        p: [
          "On Wednesday only 26401 and 26402 run, and on Tuesday the other two pairs run. The 4 pm train is useful after a cancelled afternoon flight, because it reaches Jammu Tawi in time for many overnight trains to Delhi.",
        ],
      },
      {
        h: "Which train should you book?",
        list: [
          "Coming off an overnight train at Jammu Tawi: 26407 at 10.30 am leaves room for a late arrival. The 6.20 am train is too tight for most connections.",
          "Coming from Vaishno Devi: board at Katra, about 3 hours from Srinagar.",
          "Want daylight over the Chenab bridge in winter: 26401 or 26407 going up, 26404 coming down.",
          "Pahalgam as the first stop: get down at Srinagar. The Vande Bharat does not stop at Anantnag.",
          "Leaving Kashmir with a flight from Jammu: take 26404 at 8 am and book an evening flight.",
        ],
      },
      {
        h: "Can you go from Delhi to Srinagar by train?",
        p: [
          "Yes, with one change. Take an overnight train or a Vande Bharat from Delhi to Jammu Tawi or Katra, then a Vande Bharat to Srinagar. Book the two legs separately and leave at least three hours between them, because a late first train does not protect your second ticket when the two are on different PNRs. If the first train reaches after noon, spend the night in Katra or Jammu.",
        ],
      },
      {
        h: "Srinagar railway station to Dal Lake and your hotel",
        list: [
          "Dal Lake and the Boulevard: about 12 to 15 km, 30 minutes, up to 45 in evening traffic.",
          "Lal Chowk and Rajbagh: about 10 km, 20 to 25 minutes.",
          "Srinagar airport: about 10 km, 20 to 25 minutes.",
          "Gulmarg: about 55 km, 1.5 to 2 hours, longer in snow.",
          "Pahalgam: about 90 km, 2.5 hours.",
        ],
        p: [
          "Taxis and autos wait outside the main gate when a Vande Bharat arrives. Do not count on an app cab being free, so for the 6.05 pm arrival in winter, when it is already dark, ask your hotel or agent to send a car and share the train number.",
        ],
      },
      {
        h: "Other railway stations in the Kashmir valley",
        p: [
          "Local trains run on the line between Banihal and Baramulla through the day. They are cheap, unreserved and used mainly by residents.",
        ],
        list: [
          "Banihal: the first station after the Pir Panjal range, used when the highway is blocked at the valley end.",
          "Qazigund: the southern gate of the valley.",
          "Anantnag: the closest station to Pahalgam, about 45 km away. Local trains only.",
          "Awantipora: near the Avantiswami temple ruins.",
          "Pampore: saffron country, best in late October and early November.",
          "Budgam: the next station after Srinagar towards the north.",
          "Sopore and Baramulla: the northern end of the line, for Wular Lake and Uri.",
        ],
      },
      {
        h: "Security, luggage and food at the station",
        list: [
          "Reach the station 45 minutes to an hour early. Bags are screened and IDs are checked.",
          "Carry the same photo ID you used for the booking.",
          "Porters are limited, so pack one bag each that you can lift.",
          "Vande Bharat trains have onboard catering, and you choose it while booking. Carry your own snacks if you need Jain or infant food.",
          "Keep a jacket within reach. The coach is heated but the platform at Nowgam is not.",
        ],
      },
      {
        h: "Is the train reliable in winter?",
        p: [
          "It is the steadiest of the three ways into Kashmir. The hardest part of the route runs through tunnels, so the landslides that block NH-44 at Ramban do not stop it. Heavy snow can still slow trains in the valley, and seats fill quickly when flights are cancelled. If your return date matters, book a refundable or low-cost train seat as a backup to a winter flight.",
        ],
      },
    ],
    faqs: [
      { q: "What is the railway station code for Srinagar?", a: "SINA. Do not confuse it with SXR, which is the code for Srinagar airport." },
      { q: "Where is Srinagar railway station located?", a: "At Nowgam on the southern edge of the city, about 10 km from Lal Chowk and 12 to 15 km from Dal Lake." },
      { q: "How many Vande Bharat trains go to Srinagar?", a: "Three pairs since 19 December 2026: 26401/26402, 26403/26404 and 26407/26408. Each runs six days a week between Jammu Tawi and Srinagar." },
      { q: "On which day does the Srinagar Vande Bharat not run?", a: "26401 and 26402 do not run on Tuesday. 26403, 26404, 26407 and 26408 do not run on Wednesday. At least one train runs each way every day." },
      { q: "Has a direct Delhi to Srinagar train started?", a: "No, as of December 2026. Change at Jammu Tawi or Shri Mata Vaishno Devi Katra." },
      { q: "Does the Vande Bharat to Srinagar stop at Katra?", a: "Yes, all three do. From Katra to Srinagar takes about 3 hours. Only 26401 to 26404 also stop at Banihal." },
      { q: "Which station is nearest to Gulmarg?", a: "Srinagar is the practical choice, about 55 km and 1.5 to 2 hours by road, with the most trains and taxis." },
      { q: "Which station is nearest to Pahalgam?", a: "Anantnag, about 45 km away, but only local trains stop there. Travellers from Jammu or Katra should get down at Srinagar and drive about 90 km." },
      { q: "Which side of the train should I sit on for the Chenab bridge?", a: "Either side gives a view, since the bridge stands in an open gorge. It passes in about a minute, soon after Reasi if you are travelling towards Srinagar, so be ready." },
      { q: "How early should I book a Srinagar train?", a: "As soon as your dates are fixed. The first six days of the third train sold out from Jammu within 12 hours, and May, June and Christmas week are always tight." },
      { q: "Can foreigners travel by train to Srinagar?", a: "Yes. Carry your passport and visa for the ID check, and book with the same name and passport number." },
      { q: "Are there taxis at Srinagar railway station at night?", a: "Some wait for the last Vande Bharat arrival at 6.05 pm. After that they thin out, so arrange a pickup in advance." },
    ],
  },
  {
    slug: "gulmarg-ski-course-guide",
    title: "Gulmarg Ski Course: IISM Fees, Dates and Private Lessons",
    description: "Gulmarg ski courses compared: the 14-day IISM course with fees, age limits and 2026-27 batches, short private lessons, and how to pick the right one.",
    category: "Adventure",
    destination: "kashmir",
    city: "gulmarg",
    date: DATE,
    intro:
      "There are two real ways to learn skiing in Gulmarg. The Indian Institute of Skiing and Mountaineering (IISM), run under the Ministry of Tourism, teaches a 14-day course for ages 10 to 40. Its published fee is ₹10,000 up to age 25 and ₹20,000 above that, including stay, food, training and ski equipment. If you have less time or are over 40, take private lessons of one to five days with a certified instructor. A beginner needs about three days to ski the easy slopes with control.",
    sections: [
      {
        h: "IISM Gulmarg ski course: key facts",
        list: [
          "Length: 14 days, residential.",
          "Age: 10 to 40 years, counted on the course date.",
          "Fee: ₹10,000 up to age 25, ₹20,000 above 25. Check the current figure on iismgulmarg.in.",
          "Included: boarding, lodging, training and ski equipment.",
          "Not included: travel to Gulmarg, personal clothing, insurance.",
          "Seats: first come, first served, booked and paid online.",
          "Refund: the fee is not refundable or transferable once paid.",
          "Stay: shared hostel rooms, separate for men and women.",
        ],
      },
      {
        h: "IISM Gulmarg batches for winter 2026-27",
        p: [
          "These are the dates published before the season, when bookings opened on 12 November 2026. Many batches fill within days, so check for open seats or cancellations with the institute before you book any travel.",
        ],
        list: [
          "Batch 1: 20 December 2026 to 2 January 2027.",
          "Batch 2: 3 to 16 January 2027.",
          "Batch 3: 17 to 30 January 2027.",
          "Batch 4: 31 January to 13 February 2027. The only batch with snowboarding seats.",
          "Batch 5: 14 to 27 February 2027. Includes the instructor course.",
          "Batch 6: 28 February to 13 March 2027.",
        ],
      },
      {
        h: "Basic, intermediate and advanced: who can join which?",
        list: [
          "Basic: for first-timers. Balance, snow plough, stopping, linked turns.",
          "Intermediate: you must have passed the basic course with an A grade.",
          "Advanced: you must have passed the intermediate course with an A grade.",
          "Method of Instruction (MOI): for skiers who want to teach. Very few seats.",
        ],
        p: ["Read the eligibility and document list on the admission page before you pay, because the fee is not returned if you turn out not to qualify."],
      },
      {
        h: "Private ski lessons in Gulmarg",
        p: [
          "Private instructors teach on the gentle slopes near the Gulmarg meadow and the small lifts, then move up as you improve. Lessons are sold by the hour or day, and equipment is hired separately from the ski shops. They suit families, couples and anyone on a normal holiday.",
          "Ask for the instructor's certificate or registration before you start. Gulmarg has excellent local teachers, and it also has touts who hand over skis and call themselves guides. An IISM or J&K Tourism qualification is a good sign.",
        ],
      },
      {
        h: "IISM or private lessons: which should you choose?",
        list: [
          "Student or young adult with two free weeks: IISM. No private option comes close on value.",
          "Working professional with a 5-day holiday: private lessons on three mornings.",
          "Family with children under 10: private lessons of an hour or two.",
          "Over 40: private lessons, because IISM does not take you.",
          "Foreign visitor: private lessons are simpler. The low IISM fee is meant for Indian citizens, so ask the institute about terms for others.",
          "Already skiing linked turns: a local guide for Phase 1 runs, not a course.",
        ],
      },
      {
        h: "What can a beginner expect in three days?",
        days: [
          "Morning on the flat: boots on, walking, sliding, falling and getting up. By the end you can glide a short distance and stop with a snow plough.",
          "Gentle slope with a drag lift or a walk up. You learn to turn by shifting weight. Legs will ache, so stop after three or four hours.",
          "Linked turns down the beginner slope without help. Good learners may try an easy run from Kongdoori with the instructor in clear weather.",
        ],
      },
      {
        h: "Free ski courses for J&K students",
        p: [
          "The Department of Youth Services and Sports and the Tourism Department run ski training for local students at Gulmarg and other sites most winters. In January 2026 a 14-day programme was launched at Gulmarg, Sonamarg and Doodhpathri for 500 to 600 students aged 12 to 18. Selection goes through schools and district offices, and it is not open to tourists.",
        ],
      },
      {
        h: "When is the best time to learn skiing in Gulmarg?",
        p: [
          "Mid-January to the end of February. The base is deep enough on the beginner slopes and the lifts are running. December can be thin in a dry year. March has softer snow and sunnier days, which beginners often find easier in the morning and heavy after lunch.",
        ],
      },
      {
        h: "What to pack for a ski course",
        list: [
          "Waterproof jacket and trousers. Jeans soak through in an hour.",
          "Two sets of thermals and a fleece, so that one set can dry.",
          "Waterproof gloves and a thin liner pair.",
          "Two or three pairs of long wool socks. Never wear two pairs inside a ski boot.",
          "Goggles, sunscreen and lip balm. Snow glare burns even under cloud.",
          "Any knee support you normally use, and a basic pain relief gel.",
        ],
      },
      {
        h: "Safety on Gulmarg's slopes",
        p: [
          "Stay on the beginner slopes and marked runs. The bowls below Apharwat are avalanche terrain, and people have died there, including experienced skiers. Go off-piste only with a qualified guide, avalanche gear and that day's bulletin. Check that your travel insurance covers skiing, because many basic policies leave it out.",
        ],
      },
    ],
    faqs: [
      { q: "What is the fee for the IISM Gulmarg ski course?", a: "₹10,000 for participants up to age 25 and ₹20,000 above 25, as published on the institute's site. It covers stay, food, training and equipment. Travel is extra." },
      { q: "How do I apply for the IISM Gulmarg course?", a: "Apply and pay online at iismgulmarg.in when bookings open, usually in November. Seats go to the first to pay, and the fee is not refunded if you cancel." },
      { q: "Can I join the IISM course if I am over 40?", a: "No. The age limit is 10 to 40 for the ski courses. Private lessons have no upper age limit, though you should be fit enough to stand and fall safely." },
      { q: "How many days does it take to learn skiing in Gulmarg?", a: "About three days to turn and stop on easy slopes. The 14-day course takes most beginners to confident linked turns on longer runs." },
      { q: "Can I learn skiing in one day in Gulmarg?", a: "You can learn to glide, stop and fall safely in one day, which makes a good first taste. You will not be ready to come down from the Gondola stations." },
      { q: "Does IISM Gulmarg teach snowboarding?", a: "Yes, on a small scale. For 2026-27 the snowboarding seats were placed in the batch of 31 January to 13 February 2027." },
      { q: "Is ski equipment included in private lessons?", a: "Usually not. Skis, boots and poles are rented by the day from ski shops in Gulmarg. Check boot size and bindings before you walk away from the shop." },
      { q: "Can children learn to ski in Gulmarg?", a: "Yes. IISM takes participants from age 10. Younger children can take short private lessons, best kept to an hour or two in the late morning." },
      { q: "Do I get a certificate after a ski course?", a: "IISM gives a certificate with a grade, and an A grade is needed for the next level. Private lessons normally do not come with a recognised certificate." },
      { q: "Is Gulmarg good for beginners or only for experts?", a: "Both. The meadow slopes suit first-timers, while Phase 2 of the Gondola opens expert, avalanche-prone terrain. Beginners should not ski from Phase 2." },
      { q: "Where should I stay during private ski lessons?", a: "In Gulmarg itself, close to the beginner slopes. Staying in Tangmarg or Srinagar costs you the early hours, when the snow is best, and depends on the road being open." },
    ],
  },
  {
    slug: "srinagar-flight-cancelled-fog-snow",
    title: "Srinagar Flight Cancelled by Fog or Snow: What to Do",
    description: "Srinagar flight cancelled or delayed by fog or snow? Your refund choices, the train to Jammu the same day, and how to book winter flights that rarely fail.",
    category: "Planning",
    destination: "kashmir",
    city: "srinagar",
    date: DATE,
    intro:
      "If your Srinagar flight is cancelled for fog or snow, do three things in this order. Take the airline's free rebooking or full refund in its app before you join the counter queue. Book a seat on the Vande Bharat to Jammu for the same day as a backup. Then extend your hotel by a night. When the airline cancels, you can choose between a refund and another flight, but cash compensation is generally not paid for weather. Disruption is normal in winter: on 1 December 2026, 22 of about 60 flights were cancelled at Srinagar for low visibility.",
    sections: [
      {
        h: "What to do in the first hour",
        days: [
          "Open the airline app and look for the change or refund option. It is usually live before the counter staff can help you.",
          "Pick the next day's midday flight if you can wait. Morning flights are the first to be hit by fog, and the last flight of the day has nothing behind it.",
          "Check IRCTC for SINA to JAT. Trains leave Srinagar at 8 am, 2 pm and 4 pm on most days and take under five hours.",
          "Call your hotel or houseboat and hold tonight's room before others from the same flight do.",
          "Save the cancellation message as a screenshot. Insurers, hotels and onward airlines will ask for it.",
        ],
      },
      {
        h: "Refund, free rebooking or compensation?",
        list: [
          "Airline cancels the flight: you can choose a full refund or an alternate flight.",
          "Long delay: airlines owe refreshments, and in some cases a hotel, depending on the length and timing. Ask at the counter and keep the bills.",
          "Cash compensation: generally not payable when the reason is weather, air traffic control or security.",
          "You cancel because you fear bad weather: normal fare rules apply, so wait for the airline to act first if you can.",
          "Booked through a travel site: the airline approves the refund and the agent passes it on, so raise it with both.",
          "Two separate tickets: the second airline owes you nothing if the first flight is late. This is the most expensive mistake on winter trips.",
        ],
        p: ["The rules are set by the DGCA and were revised for refunds in 2026. Read the current passenger charter on the DGCA site or your airline's site before you argue a claim."],
      },
      {
        h: "Leaving Kashmir without a flight",
        p: [
          "The train is the best backup. Vande Bharat trains leave Srinagar at 8.00 am, 2.00 pm and 4.00 pm and reach Jammu Tawi at about 12.45 pm, 6.50 pm and 8.40 pm. The 2 pm train does not run on Tuesday, and the other two do not run on Wednesday. From Jammu you can fly or take an overnight train to Delhi.",
          "The road to Jammu takes 6 to 8 hours on a clear day. The weather that grounds flights with snow also tends to close the highway at Ramban or Banihal, so use the road only after checking the traffic police plan.",
        ],
      },
      {
        h: "Why Srinagar flights get cancelled in winter",
        list: [
          "Fog and smoke haze: cold air sits in the valley on still nights. Visibility is lowest from dawn to about 11 am and is worst from late November to January.",
          "Snow on the runway: the airport closes for an hour or more while it is cleared. On 17 December 2026 nine flights were cancelled this way, though the runway reopened at 8 am.",
          "Fog in Delhi: your aircraft may be stuck there while Srinagar is in sunshine.",
          "Daylight limits: most flights operate in daytime, so a long morning delay leaves less room to recover.",
        ],
      },
      {
        h: "How to book a winter flight that is less likely to fail",
        list: [
          "Choose a nonstop flight landing between 11 am and 2 pm.",
          "Avoid the first flight in and the last flight out from late November to early February.",
          "Put the whole journey on one ticket, so the airline must rebook the missed leg.",
          "Do not book an international flight on the same day as your return from Srinagar. Leave one night in Delhi or Mumbai.",
          "Spend the last night in Srinagar, not in Gulmarg or Pahalgam.",
          "Buy travel insurance that names trip delay and missed connection, and read the hours it needs before it pays.",
        ],
      },
      {
        h: "Checking your flight on the day",
        p: [
          "Look up the flight number on the airline's own page, then see where the incoming aircraft is. If it has not left Delhi or Mumbai, yours will not leave on time. Leave for the airport about three hours before departure unless the airline has already confirmed a cancellation, because the security gate outside the terminal is slow and a delayed flight can be brought forward again.",
        ],
      },
      {
        h: "What happens to your hotel, cab and package?",
        list: [
          "Hotels: many Srinagar hotels extend at the same rate when flights are cancelled. Ask before you leave the room.",
          "First night missed: send the airline's message to your agent at once, so the hotel is told before check-in time.",
          "Cab: an extra day is normally charged. Ask for the day rate in advance.",
          "Package: ask for a written line on who pays for an extra night when the airline or road is at fault. Good agents put it in the quote.",
        ],
      },
    ],
    faqs: [
      { q: "Will I get a refund if my Srinagar flight is cancelled due to fog?", a: "Yes. When the airline cancels, you can take a full refund or an alternate flight, whatever the reason. The refund goes to the original payment method." },
      { q: "Do airlines pay compensation for weather cancellations?", a: "Generally no. Cash compensation does not usually apply to weather, air traffic control or security. Your right to a refund or another flight stays." },
      { q: "At what time is fog worst at Srinagar airport?", a: "From dawn to about 11 am, mostly between late November and January. Flights that land between 11 am and 2 pm are the safer choice." },
      { q: "Is there a train from Srinagar if my flight is cancelled?", a: "Yes. Vande Bharat trains leave for Jammu Tawi at 8 am, 2 pm and 4 pm on most days. The 2 pm train is off on Tuesday, and the 8 am and 4 pm trains are off on Wednesday." },
      { q: "How often are Srinagar flights cancelled in winter?", a: "Most winter days run close to normal. Bad spells come in clusters of a few days: 22 flights were cancelled on 1 December 2026 and nine on 17 December 2026." },
      { q: "Should I go to the airport if my flight is delayed?", a: "Yes, unless the airline has confirmed a cancellation or a new time in writing. Delayed flights can be moved up when the weather clears." },
      { q: "Can I reach Delhi the same day without flying from Srinagar?", a: "Usually not until the next morning. Take the 8 am or 2 pm train to Jammu Tawi, then an overnight train or an evening flight from Jammu." },
      { q: "Does snow in Srinagar always cancel flights?", a: "No. Light snow causes short delays while the runway is cleared. Continuous snowfall with low visibility is what leads to cancellations." },
      { q: "Is it safer to book a morning or afternoon flight to Srinagar in winter?", a: "Late morning or early afternoon. The first flights meet the fog, and the last ones have no later flight to move you to." },
      { q: "Does travel insurance cover a flight cancelled for fog?", a: "Many policies cover delay or missed connection after a set number of hours, not the inconvenience itself. Check the hours and the documents needed before you buy." },
    ],
  },
];
