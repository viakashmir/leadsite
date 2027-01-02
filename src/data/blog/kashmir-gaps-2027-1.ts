import type { BlogPost } from "./types";

// Kashmir gap guides, batch 1 (2027-01-02): lakes, valleys and treks we only
// mentioned in passing. Trek access read on 2 January 2027: no reopening order
// found for the Great Lakes circuit, and reports on Gangbal disagree, so the
// copy says so and sends people to the Ganderbal administration. No fares, no
// em dashes, no other travel company's name.

const DATE = "2027-01-02";
const NARANAG_OPEN = { label: "Naranag reopened, 20 June last year (PTI, Kashmir Observer)", url: "https://kashmirobserver.net/2026/06/20/naranag-tourist-spot-in-ganderbal-reopened-after-14-months/" };
const LAKES_SHUT = { label: "Call to reopen the Great Lakes routes (Kashmir Life)", url: "https://kashmirlife.net/reopen-great-lakes-routes-trekking-community-raises-livelihood-concerns-438790/" };

export const KASHMIR_GAPS_2027_1: BlogPost[] = [
  {
    slug: "naranag-temple-kashmir-guide",
    title: "Naranag, Kashmir: Temple Ruins, How to Reach and What Is Open",
    description: "Naranag guide: 8th-century Shiva temples about 50 km from Srinagar. Route, road, time needed, best months, what is open now and a one-day plan.",
    category: "Planning",
    destination: "kashmir",
    date: DATE,
    checked: DATE,
    intro:
      "Naranag is a village about 50 km from Srinagar in Ganderbal district, known for a group of ruined stone temples to Lord Shiva from around the 8th century. It reopened to visitors on 20 June last year after almost 14 months of closure. Go for half a day between April and October: the ruins, the spring and the pine forest need about two hours, and the drive takes around two hours each way.",
    keyFacts: [
      { label: "Distance from Srinagar", value: "About 50 km, around 2 hours by Ganderbal, Kangan and Wangath" },
      { label: "Status", value: "Reopened on 20 June last year. Snow can block the road from December to March" },
      { label: "Time needed", value: "2 hours at the site, half a day with the drive" },
      { label: "Best months", value: "April to October" },
      { label: "Height", value: "About 2,100 m" },
    ],
    sources: [NARANAG_OPEN],
    sections: [
      { h: "What is Naranag known for?", p: [
        "Two things. First, the temples: two clusters of grey stone shrines beside a spring, built when the Karkota kings ruled Kashmir and linked by historians with Lalitaditya, who also built Martand. Second, the trail: Naranag is the gate to the forest path that climbs towards Gangbal Lake under Mount Harmukh, and the usual finish of the Great Lakes trek.",
        "For most visitors the temples and the valley are the trip. You do not need to be a trekker to enjoy it.",
      ] },
      { h: "What will you see at the temples?", list: [
        "The western group, with the main shrine to Shiva as Bhutesvara. Thick walls stand several metres high, though the roofs are gone.",
        "The eastern group a short walk away, smaller and quieter, with carved doorways and broken columns.",
        "A rectangular stone tank fed by a cold spring, still clear and full.",
        "Loose carved blocks in the grass. Please do not climb on them or move them.",
        "The Wangath stream below the village, loud with snowmelt in May and June.",
      ] },
      { h: "How do you reach Naranag from Srinagar?", p: [
        "Drive north through Ganderbal to Kangan on the Sonamarg highway, then turn left into the Wangath valley for the last stretch. The side road is narrow and broken in places, and any car can use it in dry weather. There is no railway nearby and shared taxis are irregular beyond Kangan, so a hired cab for the day is the simple choice.",
        "Ask your driver to wait. Phone signal is weak in the village, and finding a cab back is difficult after 4 pm.",
      ] },
      { h: "When is the best time to visit?", list: [
        "April and May: green slopes, strong streams and few people.",
        "June to August: pleasant days around 20 to 25 degrees, with short showers.",
        "September and October: clear air and golden trees, the best light for photographs.",
        "November: cold, quiet and often dry.",
        "December to March: snow. The road can close without notice, so skip it unless a local driver confirms it is clear.",
      ] },
      { h: "Can you trek from Naranag to Gangbal now?", p: [
        "Do not assume so. The temple site is open, but the high trek is a separate matter. Reports from last year disagree: one said the Gangbal route was ordered open at the end of August, while later reports said permission was still being refused and the Great Lakes area remained restricted. We found no clear public order as of 2 January 2027.",
        "Ask the Deputy Commissioner's office in Ganderbal, or the police post on the way, and get the answer in writing before you pay an operator. Our Gangbal Lake guide explains the route for when it opens.",
      ] },
      { h: "A one-day Naranag plan from Srinagar", days: [
        "8.30 am: leave Srinagar with water, snacks and a light jacket. Stop at Kheer Bhawani temple in Tulmulla, which is close to the route.",
        "11 am: reach Naranag. See the western group first, then the spring and the eastern group.",
        "12.30 pm: an easy walk beside the stream, then a picnic or a simple lunch of rice and dal at a village stall.",
        "2 pm: drive back. Add Manasbal Lake for a quiet shikara ride if everyone has energy.",
        "5.30 pm: back in Srinagar before the evening traffic.",
      ] },
      { h: "Practical tips", list: [
        "Carry original photo ID. There are checks on the Ganderbal road.",
        "Wear shoes with grip, because the stones are wet near the spring.",
        "There is no proper restaurant and few toilets. Use the ones in Kangan.",
        "Carry your rubbish back. The village has no regular collection.",
        "Dress modestly. Hindu pilgrims still pray here, and the village around it is Muslim and welcoming to both.",
        "Ask before photographing people.",
      ] },
      { h: "Is it worth it on a short trip?", p: [
        "If you have five days or fewer, Gulmarg, Pahalgam and Srinagar come first. Choose Naranag if you love old stone, want a place without pony crowds, or have seen the main sights already. Travellers interested in temples can join it with Martand and Awantipora on another day, though those lie in the south of the valley.",
      ] },
    ],
    faqs: [
      { q: "Is Naranag open for tourists in 2027?", a: "The temple site reopened on 20 June last year and we found no later closure as of 2 January 2027. Snow can block the road in winter, so check with your driver on the day." },
      { q: "How old are the Naranag temples?", a: "Most historians date the main shrines to around the 8th century, with later repairs under other kings." },
      { q: "Is there an entry fee at Naranag?", a: "Visitors have not normally been charged for the ruins. Carry some cash in case a parking or village fee is collected." },
      { q: "Can we stay overnight at Naranag?", a: "There are a few basic guest houses and homestays in season. Most people stay in Srinagar or Sonamarg and visit by day." },
      { q: "Can elders visit Naranag without trekking?", a: "Yes. The car stops close to the ruins and the ground between the two groups is mostly gentle, with some uneven stones." },
      { q: "Can we combine Naranag with Sonamarg in a day?", a: "It is possible in summer with a 7 am start, since both use the same highway to Kangan. It makes a long day, and Sonamarg must be open to visitors." },
    ],
  },
  {
    slug: "gangbal-lake-trek-guide",
    title: "Gangbal Lake Trek: Route, Difficulty and Permission Status",
    description: "Gangbal Lake trek from Naranag: route, days, difficulty, best months and packing, plus what was known about permission on 2 January 2027.",
    category: "Adventure",
    destination: "kashmir",
    date: DATE,
    checked: DATE,
    intro:
      "Gangbal is an alpine lake at about 3,570 m below Mount Harmukh, reached by a steep two to three-day trek from Naranag. Before anything else, check permission: most high treks in Kashmir were shut after April 2025, reports on Gangbal last year disagree, and we found no clear public order reopening it as of 2 January 2027. In a normal year the season is July to September.",
    keyFacts: [
      { label: "Permission", value: "Not confirmed on 2 January 2027. Ask the Ganderbal administration first" },
      { label: "Start and finish", value: "Naranag, about 50 km from Srinagar" },
      { label: "Length", value: "About 15 km each way, 2 to 3 days" },
      { label: "Highest point", value: "About 3,570 m at the lake" },
      { label: "Difficulty", value: "Moderate to hard, with a very steep first day" },
      { label: "Season", value: "July to mid-September, once the snow has melted" },
    ],
    sources: [NARANAG_OPEN, LAKES_SHUT],
    sections: [
      { h: "Is the Gangbal Lake trek open?", p: [
        "Treat it as not confirmed. After the attack at Baisaran in April 2025, dozens of tourist sites and nearly all high routes in Kashmir were closed for a security review. Naranag village reopened in June last year. For the lake itself, one newspaper reported an order at the end of August last year, while other reports in the following weeks described permission being refused and the Great Lakes area still restricted.",
        "A company taking bookings is not proof that the trail is open. Ask for a copy of the written permission with the dates on it, and read the refund terms before you pay.",
      ] },
      { h: "Who gives permission?", list: [
        "The Deputy Commissioner's office in Ganderbal is the first place to ask.",
        "The police and the army are consulted for high routes, so approval can take days.",
        "The Forest Department covers camping inside the forest.",
        "A registered trekking company normally files the papers with your ID and contact details.",
        "Foreign nationals should allow more time and carry passport and visa copies.",
      ] },
      { h: "The route, stage by stage", p: [
        "The path leaves the temples at Naranag and climbs hard through pine and fir for three to four hours. This is the toughest part of the trek, with a gain of about 1,000 m before the trees thin out. Shepherd huts at Buthsheri are a common rest stop.",
        "From Trunkhol the ground opens into rolling meadow with Harmukh ahead. The last section undulates to Nundkol, the smaller lake right under the glacier, and then to Gangbal, which is longer and deeper.",
      ] },
      { h: "A 3-day plan for a normal season", days: [
        "Srinagar to Naranag by car, two hours. Climb to Trunkhol, five to seven hours, and camp on the meadow.",
        "Walk to Nundkol and Gangbal, two to three hours. Spend the day by the lakes and sleep at Trunkhol or Nundkol, wherever your permission allows.",
        "Descend to Naranag in four to five hours and drive to Srinagar. Keep the next day free before any flight.",
      ] },
      { h: "How hard is it?", p: [
        "It suits people who can walk uphill for five hours with a day bag. You do not need ropes or climbing skill. The steep first day, the height and sudden rain are the difficulties. If you have never trekked, train with stairs and long walks for six weeks, or choose a day walk near Pahalgam first.",
        "Going from Srinagar at 1,585 m to camp above 3,300 m in one day is quick. Walk slowly, drink often, and go down if anyone has a bad headache, vomiting or unsteady steps.",
      ] },
      { h: "What to pack", list: [
        "Broken-in ankle boots and two pairs of wool socks.",
        "Rain jacket and a waterproof cover for your bag.",
        "Warm jacket, cap and gloves. Nights fall near freezing even in August.",
        "Sleeping bag rated to zero degrees, if the company does not supply one.",
        "Water bottle with purification tablets, and high-energy snacks.",
        "Torch, sun cream, basic medicines and a power bank.",
        "Original ID and printed copies of the permission.",
      ] },
      { h: "Gangbal or the full Great Lakes trek?", p: [
        "Gangbal shows you two of the lakes in three days. The Great Lakes trek takes seven to eight days from the Sonamarg side, crosses three high passes and ends by descending past these same lakes to Naranag. Choose Gangbal if time or fitness is limited. The permission question applies to both.",
      ] },
      { h: "The Harmukh Gangbal yatra", p: [
        "Gangbal is sacred to Kashmiri Pandits, who have long come here to remember their dead. An organised yatra goes from Naranag around Ganga Ashtami, with security arranged by the administration. It is a pilgrimage for registered participants. It does not mean that tourists can trek the route on other days.",
      ] },
      { h: "Choosing a trek company", p: ["Once the route is officially open, the company matters more than the price. Ask who the trek leader is, how many people each guide looks after, and whether oxygen, a first-aid kit and a stretcher plan are carried. Ask to see the registration with the tourism department.", "Check what the quote covers: tents, sleeping bags, meals, ponies for luggage, the cab from Srinagar and permission papers. A group of six to ten moves well on this path. Ponies can carry tents to Trunkhol, which makes the steep first day far easier for everyone."] },
    ],
    faqs: [
      { q: "How many days does the Gangbal trek take from Srinagar?", a: "Three days is comfortable, including the drive. Very fit walkers do it in two, which leaves little time at the lake." },
      { q: "Can beginners trek to Gangbal Lake?", a: "Fit beginners can, with a guide and a slow pace. The first day climbs about 1,000 m, so train before you come." },
      { q: "Is fishing allowed at Gangbal?", a: "Trout live in these lakes, but fishing needs a permit from the Fisheries Department and is allowed only in season." },
      { q: "Is there any phone signal at Gangbal Lake?", a: "No reliable signal. Tell your hotel and family your plan, and agree when they should raise an alarm." },
      { q: "What can I do if the Gangbal trek is closed?", a: "Visit the Naranag temples for the day, walk in the Aru or Lidder valley where it is open, or plan day hikes around Gulmarg in summer with a local guide." },
      { q: "When does the snow melt at Gangbal?", a: "Usually by early July. Patches stay on the shaded side and the lake can hold ice into June." },
    ],
  },
  {
    slug: "wular-lake-kashmir-guide",
    title: "Wular Lake, Kashmir: Best Viewpoint, Boating and Birds",
    description: "Wular Lake guide: how to reach from Srinagar, the Watlab viewpoint, boating safety, bird months, and whether it is worth a day on your Kashmir trip.",
    category: "Planning",
    destination: "kashmir",
    date: DATE,
    checked: DATE,
    intro:
      "Wular is the largest freshwater lake in Kashmir and one of the largest in Asia, spread across Bandipora and Baramulla districts about 60 to 75 km from Srinagar. See it from the hill shrine at Watlab, not from the shore, because the edge is marsh in most places. It reopened to tourists early last year after nearly ten months. Come in spring or autumn, and allow a full day.",
    keyFacts: [
      { label: "Distance from Srinagar", value: "60 to 75 km, about 2 hours, depending on the side" },
      { label: "Best viewpoint", value: "Baba Shukurdin shrine hill at Watlab" },
      { label: "Best months", value: "April to June and September to November. December to February for birds" },
      { label: "Recognition", value: "Ramsar wetland of international importance since 1990" },
      { label: "Time needed", value: "A full day, or a stop on the way to Gurez in summer" },
    ],
    sources: [
      { label: "Wular reopens to tourists after ten months (Kashmir Life)", url: "https://kashmirlife.net/tourism-resumes-at-wular-lake-locals-eye-economic-recovery-425719/" },
      { label: "Watlab, an introduction (Kashmir Life)", url: "https://kashmirlife.net/watlab-an-introduction-vol-16-issue-36-374452/" },
      { label: "Wular Lake (Incredible India)", url: "https://www.incredibleindia.gov.in/en/jammu-and-kashmir/srinagar/wular-lake" },
    ],
    sections: [
      { h: "What makes Wular different from Dal Lake?", p: [
        "Dal is a lake you live on: houseboats, floating markets and a city around it. Wular is open country. The Jhelum river runs in at one end and out at the other, fishing villages sit on the edge, and the Harmukh range closes the view. There are no houseboat stays and few tourist stalls.",
        "Its size changes a lot. In spring, when snowmelt fills the Jhelum, the water spreads across the fields. By late autumn it shrinks and leaves mudflats, which is when birds are easiest to see.",
      ] },
      { h: "Where is the best view of Wular Lake?", list: [
        "Watlab: climb to the shrine of Baba Shukurdin on the hill above the water. The whole lake opens in front of you. Cover your head and remove your shoes inside.",
        "The Sopore to Bandipora road: several bends look over the western shore.",
        "Bandipora side: a jetty and park area with boats when the weather is calm.",
        "The climb towards Razdan Pass: the widest view of all, on the summer road to Gurez.",
      ] },
      { h: "How to reach Wular from Srinagar", p: [
        "There are two sensible routes. The western one goes by Pattan and Sopore to Watlab, and suits the viewpoint. The eastern one goes by Sumbal and Safapora past Manasbal Lake to Bandipora, and suits boating. Go out by one and return by the other to make a loop of about 150 km.",
        "A taxi for the day is the practical option. Buses run to Sopore and Bandipora, but the last stretch needs a local cab. Trains stop at Sopore, from where Watlab is about 17 km.",
      ] },
      { h: "Is boating safe on Wular Lake?", p: [
        "Only in calm weather and with a local boatman. Strong winds rise over the open water, mostly in the afternoon, and the lake has a history of serious accidents. Go in the morning, insist on life jackets, stay near the shore, and turn back when the boatman says so. In winter and in windy spells, enjoy the view from land.",
      ] },
      { h: "Birds and lotus by season", list: [
        "November to February: ducks, geese and coots arrive from Central Asia. Carry binoculars.",
        "March and April: birds leave, and orchards around Sopore bloom.",
        "July and August: water chestnut and lotus beds are in leaf. Lotus has been reported returning in recent seasons after silt was cleared.",
        "September and October: villagers harvest water chestnut, called singhara, and the air is clear.",
      ] },
      { h: "A full-day Wular plan", days: [
        "8 am: leave Srinagar by Pattan and Sopore. In September and October, watch apples being packed at Sopore, one of Asia's largest fruit markets.",
        "10.30 am: Watlab shrine and viewpoint, with tea at a village stall.",
        "12 noon: drive along the shore road to Bandipora for lunch.",
        "2 pm: return by Safapora with a stop at Manasbal Lake for a calm shikara ride.",
        "5 pm: back in Srinagar.",
      ] },
      { h: "Should you add Wular to a first Kashmir trip?", p: [
        "For a first visit of five or six days, no: Gulmarg, Pahalgam and Dal Lake give more for the time. Wular suits second-time visitors, birdwatchers, photographers and anyone driving to Gurez in summer, when it is on the way and costs no extra day.",
      ] },
      { h: "Before you go", list: [
        "Carry photo ID for checks in Sopore and Bandipora.",
        "Ask your hotel about the day's situation before visiting north Kashmir, and return before dark.",
        "Carry cash, water and a wind jacket.",
        "Do not fly a drone without written permission.",
        "Wild birds and their nests are protected. Keep your distance and keep quiet.",
      ] },
      { h: "Why Wular matters to Kashmir", p: ["Wular works like a sponge. It takes in floodwater from the Jhelum in spring and lets it out slowly in the dry months, which protects towns downstream. Thousands of families live from its fish, water chestnut, lotus stem and fodder.", "Silt and willow plantations shrank the lake over many decades. Dredging has opened up parts of it again, and the return of lotus is the sign local people talk about most. When you buy fish, nadru or singhara at a roadside stall here, the money goes straight to these families."] },
    ],
    faqs: [
      { q: "Is Wular Lake open to tourists now?", a: "Yes, it reopened early last year after being closed for nearly ten months, and we found no later closure as of 2 January 2027. Boats may not run in winter." },
      { q: "Is Wular the largest freshwater lake in Asia?", a: "It is often called one of the largest in Asia, and it is the largest in Kashmir. Its area changes widely between spring floods and late autumn." },
      { q: "Are there houseboats on Wular Lake?", a: "No tourist houseboats like those on Dal and Nigeen. Stay in Srinagar, or in a simple guest house in Bandipora." },
      { q: "How far is Wular Lake from Srinagar airport?", a: "About 65 to 80 km depending on the side you visit, or two to two and a half hours by road." },
      { q: "Can we see Wular Lake on the way to Gurez?", a: "Yes. In summer the road climbs from Bandipora towards Razdan Pass with the best view of the lake below." },
      { q: "What is the local food around Wular?", a: "Fresh fish from the lake, lotus stem called nadru, and roasted water chestnut in autumn and winter." },
    ],
  },
  {
    slug: "tulail-valley-gurez-guide",
    title: "Tulail Valley, Gurez: Villages, Road, Stays and Best Time",
    description: "Tulail Valley guide: the last valley beyond Dawar in Gurez. Road and drive time, villages to see, homestays, permits, best months and a 4-day plan.",
    category: "Adventure",
    destination: "kashmir",
    city: "gurez",
    date: DATE,
    checked: DATE,
    intro:
      "Tulail is the upper part of Gurez, a wide farming valley along the Kishanganga river beyond Dawar. The road from Dawar takes about two hours to the main villages, and the best months are mid-June to September. In winter it is cut off by snow: Gurez was declared out of bounds to tourists on 10 November, so plan this for summer 2027.",
    keyFacts: [
      { label: "Where", value: "Beyond Dawar in Gurez, Bandipora district" },
      { label: "Drive", value: "About 2 hours from Dawar, and 5 to 6 hours from Srinagar to Dawar" },
      { label: "Best months", value: "Mid-June to September" },
      { label: "Stays", value: "A few homestays and summer camps, booked ahead" },
      { label: "Network and cash", value: "Very weak signal and no ATM" },
      { label: "Status", value: "Shut by snow and out of bounds since 10 November" },
    ],
    sources: [
      { label: "Gurez out of bounds, Bandipora advisory (Rising Kashmir)", url: "https://risingkashmir.com/jammu-and-kashmir-news/kashmir/district-admin-bandipora-issues-weather-advisory-12799257" },
    ],
    sections: [
      { h: "Why go beyond Dawar?", p: [
        "Most people who reach Gurez see Habba Khatoon peak, walk by the river at Dawar and turn back. Tulail is where the valley opens out. Fields of potato, peas and buckwheat run up to bare slopes, log houses stand close together against the winter, and whole afternoons pass without another visitor.",
        "The people are mostly Dard Shin and speak Shina, a language closer to that of Gilgit than to Kashmiri. Many men work as porters or in the army's supply line, and women run the fields in the short summer.",
      ] },
      { h: "Which villages should you see in Tulail?", list: [
        "Barnai and Kashpat: the first villages after Dawar, with wooden houses above the river.",
        "Badugam: the main settlement, with small shops and the best chance of a homestay.",
        "Sheikhpora and Buduab: open meadows and walking paths along side streams.",
        "Chakwali: near the end of the road towards Kaobal Gali. Whether you may go this far depends on the army's rules that day.",
      ] },
      { h: "How do you reach Tulail from Srinagar?", p: [
        "Drive by Bandipora over Razdan Pass to Dawar, about 125 km and five to six hours. Sleep in Dawar. Next morning follow the river road east into Tulail. It is partly paved, narrow and dusty, with water crossings after rain. A car with good ground clearance and a driver who knows the road are worth paying for.",
        "Carry fuel from Bandipora or Dawar. Leave by 9 am and start back by 3 pm if you are not staying the night.",
      ] },
      { h: "Do you need a permit for Tulail?", p: [
        "Indian visitors show original ID and are registered at check posts on the way, because the Line of Control is close. Rules for Gurez and for individual villages change, so ask the Gurez administration or your homestay the week before. Foreign nationals are generally not allowed in Gurez without special permission.",
        "Do not photograph army posts, bridges or convoys. Follow instructions at every barrier without argument.",
      ] },
      { h: "Where can you stay?", p: [
        "Tulail has a handful of family homestays and seasonal tents. Expect a clean floor bed or simple cot, shared washroom, solar or limited power, and home food such as rajma, potatoes, trout when available and maize bread. If you need an attached bathroom, sleep in Dawar and visit Tulail for the day.",
      ] },
      { h: "A 4-day Gurez and Tulail plan", days: [
        "Srinagar to Dawar over Razdan Pass, with tea at the top and a view of Wular Lake behind you.",
        "Dawar to Tulail. Stop at Barnai, have lunch at Badugam and walk by the river. Sleep in Tulail or return to Dawar.",
        "Morning in a side valley with a local guide, then back to Dawar for Habba Khatoon peak at sunset.",
        "Dawar to Srinagar. Keep the following day free before a flight, since the pass can close after rain or early snow.",
      ] },
      { h: "Month by month", list: [
        "May and early June: the pass may have just opened. Cold nights, snow banks and few stays ready.",
        "Mid-June to July: green fields and wildflowers, and the longest days.",
        "August: warmest, with some rain and a little more company.",
        "September: harvest, clear skies and the first gold on the willows.",
        "October: beautiful but risky, because one snowfall can shut the road.",
        "November to April: closed by snow. Villages store food for months.",
      ] },
      { h: "What should you carry?", list: [
        "Original ID for every person and several photocopies.",
        "Cash for the whole stay.",
        "Warm jacket and cap even in July.",
        "Medicines, because the nearest hospital is small and far.",
        "Torch and power bank.",
        "Small gifts for a school, such as notebooks, in place of sweets or money to children.",
      ] },
      { h: "Who will enjoy Tulail, and who will not", p: ["Go if you like empty places, simple rooms and conversations over salt tea. Photographers, walkers and people on a second or third visit to Kashmir usually call it the best part of the trip.", "Skip it if you have less than three nights for Gurez, travel with a baby, need a doctor close by or get badly carsick. Families can have a softer version: stay two nights in Dawar with a proper bathroom and take one slow day trip up the valley with a picnic."] },
    ],
    faqs: [
      { q: "How long is the drive from Dawar to the Tulail villages?", a: "The main villages are roughly 30 to 50 km beyond Dawar, which takes about two hours because the road is slow." },
      { q: "Is Tulail safe for tourists?", a: "In the open season visitors are welcomed and crime is rare. The risks are the mountain road, sudden weather and distance from a hospital. Follow army and police instructions." },
      { q: "Can Tulail be done as a day trip from Dawar?", a: "Yes. Leave by 9 am, turn back by 3 pm. An overnight stay is better if you enjoy village life." },
      { q: "Does any phone network work in Tulail?", a: "Coverage is patchy, with one or two networks in the larger villages. Assume you will be offline." },
      { q: "Is Tulail better than the Gurez main valley?", a: "Dawar has the famous peak, better hotels and shops. Tulail is wilder and quieter. With three nights you can have both." },
      { q: "When will the Gurez road open in 2027?", a: "No date has been announced. In most years Razdan Pass is cleared between April and June, and the district administration announces it." },
    ],
  },
];
