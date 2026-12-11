import type { BlogPost } from "./types";

// Keyword-gap guides (2026-12-11 study of Kesari, Tripmore, Panda Tours, Pure
// Wave and Dream Valley): the highest-volume searches we had no page for.
// Eligibility, fees and dates point to the official source; no em dashes.

const DATE = "2026-12-11";

export const KEYWORD_GAPS_1: BlogPost[] = [
  {
    slug: "kailash-mansarovar-yatra-guide",
    title: "Kailash Mansarovar Yatra: Routes, Eligibility, Season and How to Apply",
    description: "Kailash Mansarovar Yatra explained: the MEA route via Lipulekh or Nathu La, private tours via Nepal, eligibility, fitness, season, parikrama and what to pack.",
    category: "Pilgrimage",
    destination: "nepal",
    date: DATE,
    intro:
      "The Kailash Mansarovar Yatra is a pilgrimage to Mount Kailash (about 6,638 m) and Lake Mansarovar (about 4,590 m) in the Tibet Autonomous Region of China, sacred to Hindus, Buddhists, Jains and followers of Bon. Indians can go in two ways: the yatra organised by the Ministry of External Affairs (MEA) through the Lipulekh pass in Uttarakhand or the Nathu La pass in Sikkim, with places allotted by a computerised draw; or a private tour through Nepal run by authorised operators. The season is roughly June to September, the trip takes about two to three weeks, and fitness at high altitude matters more than anything else.",
    sections: [
      {
        h: "What is the Kailash Mansarovar Yatra?",
        p: [
          "For Hindus, Mount Kailash is the abode of Lord Shiva, and Lake Mansarovar is believed to have been created in the mind of Lord Brahma. Buddhists revere Kailash as the home of Demchok, Jains as the place where the first Tirthankara, Rishabhadeva, attained liberation, and followers of Bon as the seat of their founder. The yatra has two parts: the parikrama (circuit) of Mount Kailash, called the kora, and a visit to Lake Mansarovar, where pilgrims pray, bathe where permitted and collect holy water.",
          "Nobody climbs Kailash; the mountain is never summited for religious reasons. The parikrama goes around it on foot, crossing the Dolma La pass at about 5,630 m.",
        ],
      },
      {
        h: "Route 1: the MEA yatra via Lipulekh or Nathu La",
        p: [
          "The Ministry of External Affairs organises the yatra in batches each summer, in coordination with the Chinese side. Indian citizens apply online on the official KMY website during the application window, usually in spring. Places are limited and allotted by a computerised draw, with separate batches for the Lipulekh route (through Uttarakhand's Kumaon region) and the Nathu La route (through Sikkim). Selected yatris report to Delhi for medical tests at hospitals designated by the ministry, followed by further checks by the ITBP; only those declared fit continue.",
          "The Lipulekh route involves more walking and takes a little longer; the Nathu La route is motorable for most of its length and is considered easier for older pilgrims. Both take roughly three weeks from Delhi and back, including acclimatisation stops. The yatra was suspended from 2020 and resumed in 2025; check the current year's notification on the official site.",
        ],
      },
      {
        h: "Route 2: private tours via Nepal",
        p: [
          "Private tours start in Kathmandu and cross into Tibet either overland through the Kerung (Kyirong) border or by helicopter from Nepalgunj and Simikot to Hilsa, then drive to Lake Mansarovar and Darchen, the base for the parikrama. Some tours fly from Kathmandu to Lhasa first. Independent travel in Tibet is not allowed: every group needs a Tibet travel permit and group visa arranged by an authorised operator. Rules for Indian passport holders on this route have changed several times; confirm the current position with your operator and the Chinese embassy before paying.",
          "Private tours usually take 10 to 14 days from Kathmandu. They are shorter than the MEA route because of vehicles and helicopters, but the altitude risk is the same, and a fast ascent leaves less time to acclimatise.",
        ],
      },
      {
        h: "Who is eligible for the MEA yatra?",
        list: [
          "Indian citizens holding a valid Indian passport with at least six months' validity.",
          "Within the age limits set in that year's notification (in recent years, 18 to 70).",
          "Meeting the body mass index and medical fitness criteria set by the ministry.",
          "Passing the medical tests in Delhi and the ITBP checks before departure.",
          "OCI cardholders and foreign nationals are not eligible for the MEA yatra.",
          "Always read the current year's notification on the official KMY site: criteria can change.",
        ],
      },
      {
        h: "When does the yatra take place?",
        p: [
          "The MEA batches run from about June to August. Private tours via Nepal run from about May to September, with the full moon of Guru Purnima and the Saga Dawa festival (usually May or June) among the busiest dates at Kailash. Winter closes the region: passes are snowbound and temperatures at the lake fall far below freezing.",
        ],
      },
      {
        h: "The Kailash parikrama (kora)",
        days: [
          "Darchen (about 4,600 m) to Dirapuk: about 20 km along the Lha Chu valley, with views of the north face of Kailash at Dirapuk.",
          "Dirapuk over the Dolma La pass (about 5,630 m) to Zutulpuk: the hardest day, about 22 km, with a steep climb and a long descent past Gauri Kund.",
          "Zutulpuk back to Darchen: about 10 to 12 km of easy walking.",
        ],
      },
      {
        h: "Lake Mansarovar",
        p: [
          "Lake Mansarovar sits at about 4,590 m, with Kailash rising to its north and Rakshas Tal, a salt lake associated with Ravana, just to its west. The circuit of the lake is about 90 km and is usually done by vehicle, with stops at monasteries such as Chiu Gompa. Pilgrims perform puja on the shore and many collect water to take home. Nights by the lake are very cold even in summer.",
        ],
      },
      {
        h: "Fitness and altitude: the most important part",
        list: [
          "Most of the yatra is above 4,500 m. Train for at least two to three months: brisk walking, stairs, and walks with a loaded backpack.",
          "Get a medical check before applying, including heart, lungs and blood pressure.",
          "Acclimatise: follow the itinerary's rest days, ascend slowly and drink plenty of water.",
          "Know the signs of altitude sickness: headache, nausea, breathlessness at rest, confusion. Descend if symptoms worsen.",
          "Ponies and porters can be hired for the parikrama; they do not remove the altitude risk.",
          "Travel insurance that covers high-altitude evacuation is strongly advised on private tours.",
        ],
      },
      {
        h: "What to pack",
        list: [
          "Down jacket, thermals, fleece, windproof and waterproof outer layers.",
          "Warm gloves, woollen cap, sun hat, UV sunglasses and high-SPF sunscreen.",
          "Broken-in trekking shoes, warm socks and gaiters.",
          "Personal medicines, plus any altitude medicine your doctor prescribes.",
          "Water bottle, dry fruits, energy bars, a headlamp and a small first-aid kit.",
          "Copies of your passport and permits; carry the originals safely.",
        ],
      },
      {
        h: "How to plan your yatra",
        p: [
          "If you prefer the government route, watch the official KMY site in spring and apply within the window. If you are not selected, or are outside the age limits, a private tour via Nepal is the alternative. On Tavel Package, you can share your dates and group details and ask verified agents for Nepal itineraries, including the Kathmandu stay, Pashupatinath darshan before departure, and Muktinath as an add-on.",
        ],
      },
    ],
    faqs: [
      { q: "How do I apply for the Kailash Mansarovar Yatra?", a: "For the MEA yatra, apply online on the official KMY website when the ministry opens applications, usually in spring. Places are allotted by computerised draw. Private tours via Nepal are booked through authorised operators." },
      { q: "What is the age limit for the Kailash Mansarovar Yatra?", a: "The MEA notification sets it each year; in recent years it has been 18 to 70. Private operators set their own limits and medical requirements." },
      { q: "How many days does the Kailash Mansarovar Yatra take?", a: "About three weeks on the MEA routes from Delhi, and about 10 to 14 days on private tours from Kathmandu." },
      { q: "Which is easier, Lipulekh or Nathu La?", a: "The Nathu La route via Sikkim is motorable for most of the way and is usually considered easier. The Lipulekh route via Uttarakhand involves more walking." },
      { q: "When is the best time for the Kailash Mansarovar Yatra?", a: "June to September. The MEA batches run from about June to August." },
      { q: "How long is the Kailash parikrama?", a: "About 52 km over three days, crossing the Dolma La pass at about 5,630 m." },
      { q: "Can OCI cardholders do the Kailash Mansarovar Yatra?", a: "Not the MEA yatra, which is for Indian passport holders. Private tours via Nepal accept other nationalities under Tibet permit rules." },
      { q: "Is the Kailash Mansarovar Yatra safe for senior citizens?", a: "It is demanding because of the altitude. Seniors within the age limit should get a thorough medical check, prefer routes with more vehicle travel, and follow acclimatisation days strictly." },
      { q: "Can I do the parikrama on a pony?", a: "Yes. Ponies and porters can be hired at Darchen for the parikrama, though some steep sections must be walked." },
    ],
  },

  {
    slug: "tadoba-tiger-reserve-safari-guide",
    title: "Tadoba Tiger Reserve: Safari Zones, Booking, Best Time and How to Reach",
    description: "Tadoba-Andhari Tiger Reserve guide: core and buffer safari zones, how to book a safari, best months for tigers, how to reach from Nagpur, and where to stay.",
    category: "Adventure",
    destination: "maharashtra",
    date: DATE,
    intro:
      "Tadoba-Andhari Tiger Reserve, in Chandrapur district of Maharashtra, is one of the best places in India to see a wild tiger. It is about 140 to 150 km from Nagpur, roughly three hours by road, and is Maharashtra's oldest and largest national park. Safaris run in open gypsies from gates such as Moharli, Kolara, Navegaon and Khutwanda into the core zone, and from many buffer-zone gates around it. Core zones close during the monsoon, from about July to September; the best tiger sightings are in the hot months of March to May, when animals gather at waterholes.",
    sections: [
      {
        h: "About Tadoba-Andhari",
        p: [
          "The reserve combines Tadoba National Park, declared in 1955, and the Andhari Wildlife Sanctuary, and became a tiger reserve in 1993. It takes its name from Taru, a local deity worshipped by the Gond people, and the Andhari river. The landscape is dry deciduous forest of teak and bamboo, with Tadoba lake and the Erai reservoir nearby, and grassland meadows where tigers, leopards, sloth bears, gaur, wild dogs, sambar and spotted deer are seen.",
        ],
      },
      {
        h: "Core and buffer zones",
        list: [
          "Core zone gates: Moharli, Kolara, Navegaon, Khutwanda, Pangdi, Zari and others; core safaris enter the heart of the reserve.",
          "Buffer zone gates: Agarzari, Devada-Adegaon, Junona, Kolara buffer, Alizanza and others; many have excellent sightings too.",
          "Moharli is the most popular gate, with the most hotels nearby; Kolara and Navegaon are quieter.",
          "Core zones close during the monsoon; some buffer zones stay open.",
          "Core zones also have a weekly closure day; check the current schedule on the official booking site.",
        ],
      },
      {
        h: "How to book a Tadoba safari",
        p: [
          "Safaris are booked on the Maharashtra Forest Department's official Tadoba booking portal, which opens dates in advance and sells out quickly for core zones in peak months. Each booking is for a gypsy with up to six visitors, in a morning or afternoon slot, with ID details of every visitor. A guide is assigned at the gate. Book only on the official portal or through your hotel or agent; be wary of unofficial sites that charge more for the same permit.",
        ],
      },
      {
        h: "Best time to visit Tadoba",
        list: [
          "October to February: pleasant weather, green forest and birds; tigers are seen but cover is thicker.",
          "March to May: very hot, but the best tiger sightings as animals come to waterholes.",
          "July to September: core zones closed for the monsoon; some buffer safaris continue.",
          "Morning safaris start early and are cool; afternoon safaris end at sunset.",
        ],
      },
      {
        h: "How to reach Tadoba",
        list: [
          "By air: Nagpur airport, about 140 to 150 km, roughly three hours by road to Moharli.",
          "By train: Chandrapur railway station, about 45 km from Moharli; Nagpur has more trains.",
          "By road: good roads from Nagpur and Chandrapur; hotels arrange pickups.",
        ],
      },
      {
        h: "Where to stay",
        p: [
          "Resorts and lodges cluster near the Moharli, Kolara and Navegaon gates, from simple homestays to luxury jungle lodges. The forest department also runs rooms inside or near the reserve. Stay close to the gate you have booked, because morning safaris start before sunrise.",
        ],
      },
      {
        h: "A 3-day Tadoba plan",
        days: [
          "Drive from Nagpur to Moharli; afternoon buffer-zone safari.",
          "Morning core safari from Moharli; afternoon core safari from Kolara or Navegaon.",
          "Morning safari, then drive back to Nagpur.",
        ],
      },
      {
        h: "Safari rules and tips",
        list: [
          "Carry the original ID used for booking; it is checked at the gate.",
          "Wear earth-coloured clothes, and keep silent near animals.",
          "Never get out of the gypsy or feed animals.",
          "Carry water, sunscreen, a cap and binoculars; in winter mornings, a warm jacket.",
          "Book three to four safaris for a good chance of a tiger sighting.",
        ],
      },
      {
        h: "Beyond tigers: what else to see in Tadoba",
        list: [
          "Tadoba lake, with mugger crocodiles and birds such as the grey-headed fish eagle.",
          "Leopards, sloth bears, wild dogs (dhole), gaur, nilgai, sambar and spotted deer.",
          "Over 250 recorded bird species, including the crested serpent eagle and paradise flycatcher.",
          "Butterflies after the monsoon, and the Erai reservoir at sunset.",
          "Gond culture in the villages around the reserve; some lodges arrange village walks.",
        ],
      },
      {
        h: "Combining Tadoba with other parks near Nagpur",
        p: [
          "Nagpur is sometimes called the tiger capital of India because several reserves are within a few hours. Umred-Karhandla is close to Nagpur and good for a short trip; Pench, on the Maharashtra and Madhya Pradesh border, inspired The Jungle Book; Nagzira and Navegaon form another reserve to the east. A five-day trip can combine Tadoba with Pench or Umred-Karhandla, flying in and out of Nagpur. Plan the drives so that each morning safari starts near your hotel.",
        ],
      },
      {
        h: "Safari timings and what a safari is like",
        p: [
          "Morning safaris start around sunrise and last about four hours; afternoon safaris start in the early afternoon and end at sunset. Exact timings shift with the season and are printed on the permit. You sit in an open gypsy with up to six people, a driver and a forest guide who reads pugmarks and alarm calls. Sightings are never guaranteed, which is why most visitors book three or four safaris across different zones.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Tadoba from Nagpur?", a: "About 140 to 150 km, roughly three hours by road to the Moharli gate." },
      { q: "What is the best time to see tigers in Tadoba?", a: "March to May, when it is hot and tigers visit waterholes. October to February is more pleasant, with good sightings too." },
      { q: "When is Tadoba closed?", a: "Core zones close for the monsoon, from about July to September, and have a weekly closure day. Some buffer zones stay open." },
      { q: "How do I book a Tadoba safari?", a: "On the Maharashtra Forest Department's official Tadoba booking portal, or through your hotel or agent. Core zone slots sell out early in peak months." },
      { q: "Which gate is best in Tadoba?", a: "Moharli is the most popular, with many hotels. Kolara and Navegaon are quieter, and buffer zones such as Agarzari often have good sightings." },
      { q: "How many people can go in one Tadoba gypsy?", a: "Up to six visitors, plus the driver and the forest guide." },
      { q: "Is Tadoba good for children?", a: "Yes, for children who can sit quietly through a three to four hour safari. Some zones set minimum ages; check when booking." },
    ],
  },

  {
    slug: "dachigam-national-park-guide",
    title: "Dachigam National Park: Hangul, Permits, Best Time and How to Visit",
    description: "Dachigam National Park near Srinagar: home of the hangul, how to get a permit, best season, what you can see, lower and upper Dachigam, and travel tips.",
    category: "Adventure",
    destination: "kashmir",
    date: DATE,
    intro:
      "Dachigam National Park lies about 22 km from Srinagar, behind the Zabarwan hills and the Harwan area, and is the last stronghold of the hangul, the Kashmir stag. It covers about 141 sq km of forest, meadows and high pasture, rising from about 1,700 m in lower Dachigam to over 4,000 m around Marsar lake in upper Dachigam. Visitors need a permit from the Jammu and Kashmir Wildlife Protection Department, and the lower park is the part most people see, on foot or by vehicle with a guide. Autumn, September to November, when the hangul rut and the forest turns gold, is the best time.",
    sections: [
      {
        h: "Why Dachigam matters",
        p: [
          "Dachigam was a royal game reserve of the Maharajas of Kashmir and was declared a national park in 1981. The name is often explained as 'ten villages', after the villages relocated to create the protected area. It also protects the catchment of the Dal Lake water supply. The hangul (Cervus hanglu hanglu), Jammu and Kashmir's state animal, survives here in a small population that the wildlife department monitors closely; the park is the focus of efforts to bring the species back from the edge.",
        ],
      },
      {
        h: "Wildlife you may see",
        list: [
          "Hangul: most visible in autumn and winter, when they come down to lower Dachigam.",
          "Asiatic black bear: often seen in spring and autumn, feeding on fruit and acorns.",
          "Himalayan brown bear and snow leopard: in upper Dachigam, rarely seen.",
          "Leopard, langur, long-tailed marmot and Himalayan serow.",
          "Birds: Himalayan monal, koklass pheasant, golden oriole, Kashmir flycatcher and many more.",
        ],
      },
      {
        h: "Lower and upper Dachigam",
        p: [
          "Lower Dachigam, near the Harwan gate, has forest roads and trails along the Dagwan stream and is open to permit holders with a guide. Upper Dachigam is high meadow and rock, around Marsar lake, the source of the Dagwan, and is reached only on multi-day treks with special permission. Most visitors spend half a day in lower Dachigam.",
        ],
      },
      {
        h: "How to get a permit",
        p: [
          "Entry permits are issued by the Wildlife Warden's office of the Jammu and Kashmir Wildlife Protection Department in Srinagar, and at times at the park gate. Carry a photo ID for every visitor. Rules, timings and fees change, and the park can close for wildlife reasons, so confirm with the wildlife department or your agent a day before. Photography of wildlife is allowed, but drones are not.",
        ],
      },
      {
        h: "Best time to visit",
        list: [
          "September to November: the hangul rut, bugling calls and autumn colours; the best season.",
          "April to June: spring flowers, bears and birds; green and pleasant.",
          "December to February: cold, with snow in places; hangul come lower.",
          "July and August: thick vegetation makes sightings harder.",
        ],
      },
      {
        h: "How to reach Dachigam",
        p: [
          "From Srinagar, drive along the Dal Lake shore past Nishat and Shalimar to Harwan, then to the park gate, about 45 minutes. Combine it with Shalimar Bagh and the Harwan garden on the same day.",
        ],
      },
      {
        h: "Tips for visiting",
        list: [
          "Go early in the morning; animals are most active at dawn.",
          "Wear walking shoes and earth-coloured clothes, and keep quiet.",
          "Carry binoculars, water and snacks; there are no shops inside.",
          "Stay with your guide; bears are present and can be dangerous.",
          "Do not feed animals or leave litter.",
        ],
      },
      {
        h: "Saving the hangul",
        p: [
          "The hangul once ranged widely across the Kashmir valley. Hunting, grazing and habitat loss reduced it to a few hundred animals, most of them in and around Dachigam. The wildlife department runs regular census counts, protects the corridors linking Dachigam with nearby forests such as Tral and Overa, and has set up a conservation breeding centre at Shikargah in Tral. Visitors help by keeping noise down, staying on trails and never disturbing animals.",
        ],
      },
      {
        h: "A half-day plan with Dachigam",
        days: [
          "Early morning: drive from Srinagar to Harwan and enter lower Dachigam with your guide.",
          "Mid-morning: walk along the Dagwan stream, looking for hangul, bears and birds.",
          "Late morning: return to Harwan; visit Shalimar Bagh and Nishat Bagh on the way back.",
          "Afternoon: shikara ride on Dal Lake or the old city.",
        ],
      },
      {
        h: "Photography tips",
        list: [
          "A telephoto lens of 300 mm or more helps; animals keep their distance.",
          "Morning light along the Dagwan stream is the best.",
          "Autumn gives gold and red backgrounds from the chinars and poplars.",
          "Never use flash on wildlife, and do not use drones.",
        ],
      },
    ],
    faqs: [
      { q: "How far is Dachigam National Park from Srinagar?", a: "About 22 km, roughly 45 minutes by road via Nishat, Shalimar and Harwan." },
      { q: "Do I need a permit for Dachigam?", a: "Yes. Permits are issued by the J&K Wildlife Protection Department's Wildlife Warden office in Srinagar. Carry ID for every visitor." },
      { q: "What is the hangul?", a: "The Kashmir stag, Jammu and Kashmir's state animal. Dachigam protects its last main population." },
      { q: "What is the best time to visit Dachigam?", a: "September to November, for the hangul rut and autumn colours. April to June is good for bears and birds." },
      { q: "Can I trek to Marsar lake in upper Dachigam?", a: "Only with special permission and a guide, on a multi-day trek. Most visitors see lower Dachigam." },
      { q: "What animals live in Dachigam?", a: "Hangul, Asiatic black bear, leopard, langur, Himalayan serow and long-tailed marmot, with brown bear and snow leopard in the upper park. Over 150 bird species are recorded." },
      { q: "Can I visit Dachigam in winter?", a: "Yes, when the department allows entry. Hangul come down to lower Dachigam in winter, but trails can be snowy and cold; carry warm layers." },
      { q: "Are drones allowed in Dachigam?", a: "No. Drones disturb wildlife and are not permitted in the park." },
      { q: "Is Dachigam good for families?", a: "Yes, for a short guided walk or drive in lower Dachigam. Keep children close to the guide because bears live in the park." },
    ],
  },
];
