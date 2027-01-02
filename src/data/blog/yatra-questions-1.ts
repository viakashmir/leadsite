import type { BlogPost } from "./types";

// Yatra question guides, batch 1 (2027-01-02): at the temple and on the path.
// Facts read on 2 January 2027. Darshan hours are the ones widely reported for
// the 2026 season; the temple committee's own site showed the yatra as closed.
// Pony and palki rates change each season, so none are typed. No em dashes.

const DATE = "2027-01-02";
export const BKTC = { label: "Badrinath Kedarnath Temple Committee", url: "https://badrinath-kedarnath.gov.in/" };
export const PORTAL = { label: "Uttarakhand Tourist Care: yatra registration portal", url: "https://registrationandtouristcare.uk.gov.in/" };
export const RUDRAPRAYAG = { label: "Rudraprayag district administration: Kedarnath Yatra", url: "https://rudraprayag.gov.in/kedarnath-yatra-2/" };
export const ETV = {
  label: "ETV Bharat: phone ban and lockers at Kedarnath, 21 April",
  url: "https://www.etvbharat.com/en/bharat/char-dham-yatra-2026-begins-complete-ban-on-mobile-phones-in-kedarnath-smart-monitoring-and-tight-security-in-place-enn26042103861",
};
const QUINT = { label: "The Quint: affidavit rule for non-Hindu visitors, 18 March", url: "https://www.thequint.com/news/breaking-news/sara-ali-khan-kedarnath-temple-entry-affidavit-rule" };
export const CS_ADVICE = { label: "ANI: Chief Secretary on health screening for pilgrims, 23 May", url: "https://www.newkerala.com/news/a/uttarakhand-chief-secy-anand-bardhan-reviews-char-dham-598.htm" };
export const SUSPENDED = { label: "Garhwal Post: yatra suspended for two days, 28 July", url: "https://garhwalpost.in/char-dham-yatra-suspended-for-2-days-as-heavy-rain-triggers-landslides-across-ukhand/" };

export const YATRA_QUESTIONS_1: BlogPost[] = [
  {
    slug: "kedarnath-darshan-timings-aarti-pooja-booking",
    title: "Kedarnath Darshan Timings, Aarti and Pooja Booking",
    description: "Kedarnath darshan timings as reported last season, when the temple closes in the afternoon, the evening aarti, and how to book a pooja on the official site.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    city: "kedarnath",
    date: DATE,
    checked: DATE,
    sources: [BKTC, ETV],
    intro:
      "Last season, general darshan at Kedarnath was widely reported from about 6 or 7 am to 3 pm, and again from 5 pm until the temple closed at about 9 pm. The evening aarti is held soon after sunset. Booked poojas take place before the general line opens, in the early hours. The temple committee can change these hours on any day, so confirm them at the temple when you arrive.",
    keyFacts: [
      { label: "Morning darshan", value: "From about 6 or 7 am to 3 pm (last season)" },
      { label: "Afternoon break", value: "About 3 pm to 5 pm" },
      { label: "Evening darshan", value: "About 5 pm to 9 pm" },
      { label: "Pooja booking", value: "badrinath-kedarnath.gov.in, or the counter at the temple" },
      { label: "Kedarnath helpline", value: "+91 85340 01008" },
      { label: "Phones", value: "Not allowed inside the temple premises last year" },
    ],
    sections: [
      { h: "What are the darshan timings at Kedarnath?", list: [
        "About 4 am to 6 am: abhishek and booked poojas in the sanctum.",
        "About 6 or 7 am: the general line starts to move. Reports from last season differ by an hour.",
        "3 pm: the temple closes for cleaning and the bhog offering.",
        "5 pm: it opens again. The deity is dressed for the evening, and you see the temple from the hall.",
        "After sunset: the evening aarti.",
        "About 8.30 to 9 pm: the last aarti, and the doors close.",
      ], p: ["On very crowded days in May and June the committee has kept the temple open longer. On bad weather days the line may stop. Treat the times above as a guide for planning your walk, and not as a promise."] },
      { h: "How does the token and queue system work?", p: [
        "Carry your registration letter with the QR code. During the season, pilgrims have been asked to collect a darshan token, which gives a time to join the line. Get the token as soon as you reach Kedarnath, and only then look for your room.",
        "The line runs along the main path in front of the temple. It is open to the wind, so wear your warm jacket and a cap. Elderly pilgrims should ask the staff for the separate line, which has been offered in past seasons.",
      ] },
      { h: "When is the queue shortest?", p: [
        "Most people arrive between noon and 5 pm after the walk, and want to see the temple at once. Two times are usually easier: after 7.30 pm, when many have gone to eat, and just before the general line opens in the morning. People who sleep at Kedarnath can use both. Those who return the same day cannot.",
        "By month, mid-September to October has much shorter lines than May and June. Weekends, Mondays and the weeks around Shravan are busier.",
      ] },
      { h: "How do you book a pooja at Kedarnath?", list: [
        "Open badrinath-kedarnath.gov.in and choose Kedarnath, then online pooja.",
        "Register with an Indian mobile number. The site says registration is needed before any booking.",
        "Choose the pooja and the date. Booking for a season opens only after the committee announces it.",
        "Enter the devotee's name and gotra exactly as you want them spoken.",
        "Pay on the site and print the receipt.",
        "Reach the counter well before your time, with the receipt and the same photo ID.",
      ], p: ["A few poojas can also be booked at the temple counter, usually for the next morning. On 2 January 2027 the site still showed the yatra as closed and no poojas for sale."] },
      { h: "Which poojas can you choose?", p: [
        "The early morning choices are the Maha Abhishek, Rudrabhishek and Laghu Rudrabhishek, where a priest leads you through the ritual near the lingam. Evening choices include the aarti and recitations such as the Shiv Mahimna Stotra. Families who cannot travel can book a pooja in their name, and the priest performs it for them.",
        "The committee prints the fee for each one on its site. Check it there, and ask for a receipt. Do not pay cash to a person who offers a faster pooja or a back door.",
      ] },
      { h: "What is the evening aarti like?", p: [
        "Bells start, lamps are lit in front of the decorated lingam, and hundreds of people sing in the cold air outside. Most visitors watch from the courtyard. Arrive 45 minutes early and stand on the raised stone near the steps, where you can see the door. The temperature drops fast after sunset, even in June, so carry gloves.",
        "The aarti lasts about half an hour. Combine it with a short evening darshan, have dinner, and sleep early.",
      ] },
      { h: "Can you touch the lingam?", p: [
        "Sometimes. Touching the lingam, called sparsh darshan, has been allowed for short periods in the morning and stopped when crowds were heavy. People with a booked abhishek normally get closer than those in the general line. Last season many pilgrims saw the deity from the hall, outside the inner sanctum. Do not plan your whole trip around it.",
      ] },
      { h: "A darshan plan that works", days: [
        "Leave Gaurikund by 6 am. Reach Kedarnath by early afternoon, collect the token and rest.",
        "Join the evening line at about 7.30 pm or watch the aarti from the courtyard.",
        "Next morning, go for your booked pooja or the first general darshan, see the Shankaracharya samadhi and Bhairavnath, and start down by 10 am.",
      ] },
    ],
    faqs: [
      { q: "What time does Kedarnath temple open in the morning?", a: "Booked poojas start at about 4 am. General darshan was reported from 6 or 7 am last season." },
      { q: "Is Kedarnath temple closed in the afternoon?", a: "Usually yes, from about 3 pm to 5 pm." },
      { q: "Is there VIP darshan at Kedarnath?", a: "Booked poojas give early access. Beware of anyone selling a VIP pass in the street or on WhatsApp, and book only on the committee's site or counter." },
      { q: "How long does darshan at Kedarnath take?", a: "From under an hour in late September to several hours on a busy day in May or June. Your turn in front of the deity lasts only a few seconds." },
      { q: "Can I watch Kedarnath aarti online?", a: "The temple committee has shared live and recorded darshan in past seasons. Look for the link on its official site, and ignore pages that ask for a donation first." },
      { q: "Is prasad available at Kedarnath?", a: "Yes, at the temple and shops nearby. The committee's site also offers an online prasad service." },
    ],
  },
  {
    slug: "kedarnath-badrinath-temple-rules-phones-dress",
    title: "Kedarnath and Badrinath Temple Rules: Phones, Photos, Dress and Entry",
    description: "Are phones allowed at Kedarnath and Badrinath? Last year's phone ban, lockers, where photos are allowed, what to wear, and the new rule for non-Hindu visitors.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: DATE,
    checked: DATE,
    sources: [ETV, QUINT, BKTC],
    intro:
      "Mobile phones were not allowed inside the Kedarnath temple premises last season, and photos, videos and reels were banned there. Lockers were provided nearby, and photos were allowed only from a marked point about 80 metres away. Badrinath had a similar rule from the Singhdwar gate. Wear modest, warm clothes that cover shoulders and knees. Rules for 2027 had not been published on 2 January 2027.",
    keyFacts: [
      { label: "Phones at Kedarnath", value: "Banned inside the premises last year. Use the lockers" },
      { label: "Photos", value: "Only from the marked point, about 80 m away" },
      { label: "Badrinath", value: "No phones beyond the Singhdwar gate last year" },
      { label: "Clothes", value: "Shoulders and knees covered. No leather inside" },
      { label: "Non-Hindu visitors", value: "An affidavit rule was announced in March last year. Ask the committee first" },
      { label: "Committee office", value: "0135-2741600" },
    ],
    sections: [
      { h: "Are mobile phones allowed in Kedarnath temple?", p: [
        "No, they were not allowed last season. Before the temple opened on 22 April last year, a member of the temple committee said that nobody would be allowed to enter the premises with a phone, and that making photos, videos or reels inside was completely prohibited. He also warned of legal action.",
        "You can carry a phone on the walk and around the town. Only the temple area is restricted. A locker service for phones and wallets was set up near the temple.",
      ] },
      { h: "Where can you take photographs?", p: [
        "At Kedarnath a point about 80 metres from the temple was marked for photos and videos. From there you get the full temple with the peaks behind it, which is the picture most people want. The path from the base camp and the climb to Bhairavnath also have fine views.",
        "At Badrinath, take your pictures from the bridge or across the river, where the coloured front of the temple is in full view.",
      ] },
      { h: "What should you wear at Kedarnath and Badrinath?", list: [
        "Men: full trousers, dhoti or kurta pyjama, with a shirt or sweater. No shorts or vests.",
        "Women: salwar kameez, sari, long skirt or trousers with a long top. A shawl is useful.",
        "Everyone: clean socks, as you remove shoes and the stone floor is very cold.",
        "For a booked abhishek, men may be asked to wear a dhoti. Carry one and check at the counter.",
        "Leave leather belts, wallets and bags in the room or locker.",
        "Warm layers matter more than style. Thermals under traditional clothes work well.",
      ], p: ["We found no printed dress code with a list of banned clothes on the committee's home page. Priests and staff can still refuse clothes they find disrespectful, so dress as you would for a family pooja."] },
      { h: "Can non-Hindus enter Kedarnath and Badrinath?", p: [
        "Check before you travel. In March last year the temple committee decided that visitors who are not Sanatani must give a signed affidavit of faith before entering, and that this applies to all 47 temples it manages. News reports said the proposal was with the state government for review. How it was applied at the gate was not clear.",
        "If this concerns anyone in your group, call 0135-2741600 before you book, and ask for the form and the current practice. The towns, the walk and the views are open to everybody.",
      ] },
      { h: "Rules on the road and the path", list: [
        "Registration with a QR code is compulsory, and is checked on the way.",
        "Last year vehicles were stopped on hill roads from 10 pm to 4 am.",
        "Private cars stop at Sonprayag for Kedarnath.",
        "The Gaurikund gate closes to walkers later in the day. The time depends on the weather.",
        "Plastic bottles and wrappers must come back with you or go in a bin.",
        "Alcohol, meat and smoking are not accepted in the shrine towns.",
        "Do not fly a drone without written permission.",
      ] },
      { h: "How should you behave inside the temple?", list: [
        "Keep moving when the volunteers ask you to. The line behind you may be two hours long.",
        "Speak softly, and let elders and people with children go ahead.",
        "Offer flowers, bel leaves or dry prasad. Do not throw coins or water.",
        "Give donations in the box or at the counter, and take a receipt.",
        "Bathe at Tapt Kund in Badrinath before darshan if you wish, in the separate section for men or women.",
      ] },
      { h: "What to do with your phone, shoes and bag", p: [
        "Travel in pairs if you can. One person holds the phones, shoes and bags while the other goes in, and then you change places. If you are alone, use the official locker and keep the key or token on a string around your neck.",
        "Write down two phone numbers on paper, because you will not have your phone if the group gets separated. Fix a meeting point, such as the steps in front of the temple at Kedarnath or the bridge at Badrinath.",
      ] },
      { h: "Will the rules be the same in 2027?", p: [
        "Nobody can say yet. The committee normally announces its rules between Maha Shivratri, which is on 6 March 2027, and the opening. We will update this page then. Plan for a phone ban, and treat anything looser as a bonus.",
      ] },
    ],
    faqs: [
      { q: "Is there a locker for phones at Kedarnath?", a: "Yes, a locker facility was arranged near the temple last season for phones, wallets and other items." },
      { q: "Can I make reels at Kedarnath?", a: "Not inside the temple premises. Last year filming was allowed only from a marked point about 80 metres away." },
      { q: "Is there a dress code at Badrinath temple?", a: "Modest clothes that cover the shoulders and knees are expected. Avoid shorts, sleeveless tops and leather." },
      { q: "Can women visit Kedarnath during periods?", a: "We found no printed rule on the committee's home page. Many women follow their own family custom. The walk, the town and the views are open to all." },
      { q: "Are jeans allowed in Kedarnath temple?", a: "Full-length jeans are commonly worn in the general line. For a booked pooja near the sanctum, traditional clothes are the safer choice." },
      { q: "Can foreigners visit Badrinath and Kedarnath?", a: "A foreign passport is not itself a bar. Last year's affidavit rule concerns faith, so non-Hindu visitors should ask the committee before travelling." },
    ],
  },
  {
    slug: "kedarnath-pony-palki-booking-guide",
    title: "Kedarnath Pony, Palki and Pitthu: How to Book and Avoid Overpaying",
    description: "How to book a pony, palki or pitthu for Kedarnath at the official counter, who each one suits, what the slip must show, and how to avoid overcharging.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    city: "kedarnath",
    date: DATE,
    checked: DATE,
    sources: [RUDRAPRAYAG, PORTAL],
    intro:
      "Book a pony, palki or pitthu for Kedarnath in person, at the government-run prepaid counter at Gaurikund or Sonprayag. There is no official online booking that we could find. The rate board at the counter is the only price to trust, because rates are fixed for each season and figures on the internet disagree widely. Pay at the counter, take the printed slip, and match the number on it with your handler.",
    keyFacts: [
      { label: "Where to book", value: "Prepaid counter at Gaurikund, and at Sonprayag for some services" },
      { label: "Online booking", value: "No official site found. Be careful of advance payment offers" },
      { label: "Needed", value: "Yatra registration, photo ID and cash" },
      { label: "Pony time", value: "4 to 6 hours up" },
      { label: "Best for elders", value: "Palki, carried by four people" },
      { label: "Rates for 2027", value: "Not announced on 2 January 2027" },
    ],
    sections: [
      { h: "Pony, palki, dandi or pitthu: what is the difference?", list: [
        "Pony or mule: you ride with a handler walking beside you. It is the fastest and the most common choice.",
        "Palki or dandi: a seat carried by four men. It is slow, steady and the costliest.",
        "Kandi or pitthu: a strong porter carries a child or a light adult in a basket on his back, or carries your luggage.",
        "Part-way pony: you ride only some of the way, such as the steep part after Bheembali, if the counter offers it.",
      ] },
      { h: "Which one suits whom?", p: [
        "Choose a pony if you have balance, no back trouble and some patience for bumps. Choose a palki for parents over 65, for anyone after knee, hip or spine surgery, and for people who are afraid of riding. A pitthu suits children under about 20 kg, but the child must be awake, warm and comfortable with a stranger.",
        "Pregnant women and people with heart disease should not ride or walk up. Ask a doctor about the helicopter, or visit Badrinath by road.",
      ] },
      { h: "How do you book at the official counter?", days: [
        "Sleep at Sonprayag, Sitapur or Guptkashi, and take the first shuttle to Gaurikund, by 5 am in May and June.",
        "Go to the prepaid counter with your registration letter, ID and cash. Read the rate board and photograph it.",
        "Say where you want to get off, whether you want one way or both, and how many bags you have.",
        "Pay there and take the slip. It should show the amount, the date, and the number of the animal or the team.",
        "Match that number with the handler's card before you get on. Keep the slip until the end.",
      ] },
      { h: "Why do prices online not match?", p: [
        "We compared several pages and found pony rates that differed by more than double for the same walk. Some mix one way with return, some use old seasons and some add an agent's fee. The distance is also given as 14, 16 or 17 km. The last fare notice reported on the district website was from April 2024.",
        "For that reason we do not print a rate. Keep a generous amount of cash, and check the board on the day.",
      ] },
      { h: "How do people get overcharged?", list: [
        "A man at the parking area says the counter is closed. Walk to it and see.",
        "Payment is taken by phone for a booking that does not exist.",
        "The ride stops early, at Lincholi or the base camp, although you paid to the last stand.",
        "Extra money is asked for a bag, a tea break or bad weather.",
        "The return price is raised when you are tired. Use the counter at the top too.",
      ], p: ["If it happens, show the slip to the police or the yatra staff on the path. Uttarakhand Tourism's toll-free number is 1364."] },
      { h: "How do you ride safely?", list: [
        "Sit straight, lean forward going up and back going down, and hold the saddle, not the rope.",
        "Keep your feet only a little way into the stirrups so that they come free.",
        "Get off and walk at icy or broken stretches if the handler says so.",
        "Wear a helmet if one is offered, and padded trousers.",
        "Dress more warmly than walkers do. You sit still in the wind for hours.",
        "Keep medicines, water, ID and the slip on your body and not in the saddlebag.",
      ] },
      { h: "How can you tell if an animal is fit?", p: [
        "Look before you mount. A healthy animal stands evenly on four legs, has clear eyes and no open wounds under the saddle. Refuse one that limps, breathes hard at rest or looks starved, and ask the counter for another. Let it drink and rest at the halfway points. Report cruelty to the staff on the path: animals have to pass a health check to work on the route.",
      ] },
      { h: "Is it better to walk down?", p: [
        "For many people, yes. Riding down is harder on the back and feels less secure than riding up. If your knees are sound, ride up and walk down with a stick in four to six hours. If your knees hurt, a palki down is safer than a pony.",
      ] },
    ],
    faqs: [
      { q: "Can I book a pony for Kedarnath online?", a: "We found no official online booking. Ponies and palkis are hired at the prepaid counter at Gaurikund on the day." },
      { q: "What is the official Kedarnath pony rate for 2027?", a: "It had not been announced on 2 January 2027. The rate is displayed at the counter each season, so use that and not a figure from a website." },
      { q: "How long does a pony take to reach Kedarnath?", a: "About four to six hours from Gaurikund, depending on the crowd and breaks." },
      { q: "Does the pony go up to the temple?", a: "No. Ponies stop at a stand before the temple area, and you walk the last stretch. Ask at the counter exactly where the ride ends." },
      { q: "Is there a weight limit for a palki at Kedarnath?", a: "Heavier passengers may need more carriers and a higher rate. Tell the counter the weight honestly before you pay." },
      { q: "Should I tip the pony handler at Kedarnath?", a: "It is not compulsory. Many people give a modest tip at the end for good care, after the ride is complete." },
    ],
  },
  {
    slug: "where-to-stay-near-kedarnath",
    title: "Where to Stay for Kedarnath: Temple, Base Camp, Sonprayag or Guptkashi",
    description: "Where to stay for the Kedarnath yatra: rooms and tents near the temple, Lincholi, Gaurikund, Sonprayag, Sitapur, Phata and Guptkashi compared, with tips.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    city: "kedarnath",
    date: DATE,
    checked: DATE,
    sources: [RUDRAPRAYAG, BKTC],
    intro:
      "Sleep two nights in the valley and one at the top. Guptkashi and Phata have the best hotels, Sitapur and Sonprayag are the closest places with normal rooms before the walk, and at Kedarnath you get basic rooms or shared tents. Book the Kedarnath night first, because it sells out months ahead for May and June. Keep your main luggage at the lower hotel.",
    keyFacts: [
      { label: "Most comfortable", value: "Guptkashi, about 30 km before Sonprayag" },
      { label: "Closest by road", value: "Sonprayag and Sitapur" },
      { label: "At the top", value: "Guest houses, dharamshalas and tents. Simple and cold" },
      { label: "State-run stays", value: "GMVN, the Garhwal tourism corporation" },
      { label: "Book ahead", value: "2 to 3 months for May and June" },
    ],
    sections: [
      { h: "Which place suits you best?", list: [
        "Guptkashi: widest choice of hotels, mild nights, doctors, ATMs and food. Choose it with parents and children.",
        "Phata and Sersi: close to several helipads. Choose it if you hold a helicopter ticket.",
        "Sitapur: two km before Sonprayag, with many mid-range hotels and parking. The best base for walkers.",
        "Sonprayag: next to the shuttle. Busy and noisy, but you save half an hour in the morning.",
        "Gaurikund: small lodges at the start of the path. Crowded, damp and only useful for a very early start.",
        "Lincholi and the base camp: tents for people who cannot reach the temple before dark.",
        "Kedarnath: the only way to see both the evening aarti and the early darshan.",
      ] },
      { h: "What are the rooms at Kedarnath like?", p: [
        "Expect a bed, heavy quilts, a small toilet and a bucket of hot water when there is power. Walls are thin and heaters are rare. Rooms in the lanes behind the temple cost more than those ten minutes away. Priests' houses and dharamshalas also take guests, often from the same community or state year after year, so ask your family priest.",
        "Nobody should expect a hill-station hotel at 3,586 m. Everything comes up by mule or helicopter.",
      ] },
      { h: "Are the tents good enough?", p: [
        "For one night, yes. Tents are usually shared by six to ten people on ground bedding, with common toilets outside. They are warm enough if you sleep in thermals, socks and a cap. Ask for a women-only or family tent when you book. Carry a thin sleeping bag liner if clean bedding matters to you.",
        "Rain is the weak point. In July and August choose a solid room, even a small one.",
      ] },
      { h: "How do you book a GMVN stay?", list: [
        "Use the official website of Garhwal Mandal Vikas Nigam, or phone its office in Rishikesh or Dehradun.",
        "Bookings for the season normally open once temple dates are known. Kedarnath's date is normally declared on Maha Shivratri, 6 March 2027.",
        "Book in the name on your ID, and print the voucher.",
        "Check what the price covers: bed or whole room, blankets, and dinner.",
        "Many private websites sell the same tents with a service charge. Compare before paying.",
      ] },
      { h: "How many nights and where: two sample plans", days: [
        "Walkers: night 1 at Sitapur, night 2 at Kedarnath, night 3 at Guptkashi on the way out.",
        "Families and seniors: nights 1 and 2 at Guptkashi or Phata to rest and adjust, night 3 at Kedarnath if the doctor agrees, night 4 at Guptkashi.",
        "Helicopter travellers: night 1 and a spare night 2 at Phata, in case fog stops the flight. Return the same day, or stay one night at the top.",
      ] },
      { h: "What should you ask before you pay?", list: [
        "How many minutes on foot to the temple, and is the path level?",
        "Is the toilet attached, and is hot water by bucket or tap?",
        "How many people share the room or tent?",
        "Is dinner served late, for guests who arrive after dark?",
        "Is there a place to charge phones, and at what cost?",
        "Can I move the date if rain closes the path?",
      ] },
      { h: "Where do you leave your luggage?", p: [
        "Leave suitcases at the hotel where you slept before the walk, and return there after it. Most hotels at Sitapur and Guptkashi keep bags for guests. The car can also hold them if your driver waits at Sonprayag. Take only a bag under 5 kg up: one change of clothes, rain poncho, warm layers, medicines, ID, cash and a torch.",
      ] },
      { h: "What if you arrive without a booking?", p: [
        "In late September and October you can usually find something. In May and June do not risk it: people have spent nights in the open. If you are stuck, go to the yatra control desk or the police post, and ask for a place in a shelter or dharamshala. Do not walk down in the dark to save money.",
      ] },
      { h: "Staying with elderly parents", p: ["Choose a ground-floor room at Guptkashi with a western toilet, and keep it for two nights. If they go up by helicopter, ask the hotel at the top how many steps there are from the helipad side. Someone should sleep in the same room, as height can disturb sleep and breathing on the first night. Keep medicines, water and a torch beside the bed."] },
    ],
    faqs: [
      { q: "Is it possible to stay overnight at Kedarnath?", a: "Yes, during the season. There are guest houses, dharamshalas and tents near the temple and at the base camp." },
      { q: "Which is better for stay, Sonprayag or Guptkashi?", a: "Guptkashi for comfort, food and milder nights. Sonprayag or nearby Sitapur if you want to start walking at dawn." },
      { q: "Are there hotels with heaters in Kedarnath?", a: "Very few, and power can fail. Plan on quilts, thermals and a hot-water bottle." },
      { q: "Can we stay inside the Kedarnath temple complex?", a: "No. The nearest rooms are in the lanes around the temple, a few minutes away." },
      { q: "Is food available at Kedarnath at night?", a: "Yes. Small dhabas and community kitchens serve simple vegetarian meals until about 9 pm in the season." },
      { q: "Do tents at Kedarnath have attached toilets?", a: "Mostly not. Shared toilet blocks are normal. Ask before booking if this matters for elderly people." },
    ],
  },
  {
    slug: "char-dham-mobile-network-guide",
    title: "Mobile Network on the Char Dham Yatra: Which SIM Works Where",
    description: "Which SIM works at Kedarnath, Badrinath, Gangotri and Yamunotri? Where signal drops, why BSNL is a useful backup, and how to stay reachable without it.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: DATE,
    checked: DATE,
    sources: [
      { label: "The Tribune: Jio service on the Kedarnath trek route", url: "https://www.tribuneindia.com/news/business/reliance-jio-starts-mobile-telephony-service-on-kedarnath-trek-route-in-uttarakhand-399516/amp" },
      PORTAL,
    ],
    intro:
      "Jio and Airtel work well in the main towns of the Char Dham route, and get weak or slow near the shrines. BSNL is the most useful backup for calls at the high temples. No single SIM covers the whole trip, so a family should carry two different networks. Badrinath has better signal than Kedarnath, and Yamunotri is the weakest. Download maps, tickets and letters before you leave Rishikesh.",
    keyFacts: [
      { label: "Towns", value: "Good: Rishikesh, Uttarkashi, Srinagar (Garhwal), Rudraprayag, Guptkashi, Joshimath" },
      { label: "Kedarnath", value: "Calls usually possible, data slow or absent at busy hours" },
      { label: "Badrinath", value: "Fair signal in the town" },
      { label: "Yamunotri path", value: "Long stretches with nothing" },
      { label: "Best pair", value: "BSNL with Jio or Airtel" },
      { label: "Emergency", value: "112, and 108 for an ambulance" },
    ],
    sections: [
      { h: "Which SIM works best on the Char Dham route?", p: [
        "Jio and Airtel have expanded in the hills and both have announced service for the Kedarnath side. In towns they give normal 4G. Higher up, thousands of pilgrims share a few towers, so a phone can show full bars and still not load a page. BSNL has older, wider coverage in remote Garhwal, and many regular visitors carry it for calls.",
        "We have not run a signal test ourselves. The advice here combines company announcements with pilgrims' reports from recent seasons, and conditions change each year.",
      ] },
      { h: "Signal by place", list: [
        "Haridwar, Rishikesh and Dehradun: full coverage.",
        "Barkot: good in town. It fades after Hanuman Chatti.",
        "Janki Chatti to Yamunotri: patchy, and none in the narrow valley.",
        "Uttarkashi: good. Harsil and Gangotri: weak, mostly calls.",
        "Srinagar, Rudraprayag and Guptkashi: good.",
        "Sonprayag and Gaurikund: usable, but slow on crowded mornings.",
        "Gaurikund to Kedarnath: on and off. Better near Bheembali, Lincholi and the base camp than between them.",
        "Joshimath: good. Badrinath town: fair. Mana village: weak.",
      ] },
      { h: "Will a prepaid SIM from another state work?", p: [
        "Yes. Unlike Jammu and Kashmir, Uttarakhand has no bar on prepaid SIMs from other states. Recharge for the whole trip before you leave, as plans that expire on the mountain are hard to renew without data. Foreign visitors should buy an Indian SIM at the airport, because activation can take a day.",
      ] },
      { h: "What should you download before Rishikesh?", list: [
        "The registration letter with QR code for every person, as an image and on paper.",
        "Offline maps of Uttarakhand.",
        "Hotel vouchers, helicopter tickets and the driver's number.",
        "Copies of ID cards and medical prescriptions.",
        "A list of phone numbers on paper, because phones go into lockers at the temple.",
        "Songs or films for the children. The drives are long.",
      ] },
      { h: "How do you stay in touch without signal?", list: [
        "Tell family at home when you will call, and that silence for a day is normal.",
        "Send SMS in place of chat messages. A text often goes through when data does not.",
        "Fix meeting points at Gaurikund, Bheembali, the base camp and the temple steps.",
        "Agree that nobody in the group goes ahead alone without telling two others.",
        "Use the public announcement desk at Sonprayag or Kedarnath if someone is missing.",
      ] },
      { h: "Can you work online during the yatra?", p: [
        "Plan as if you cannot. Video calls may work from a hotel in Guptkashi, Uttarkashi or Joshimath in the early morning. They will not work reliably at the shrines. Hotel Wi-Fi uses the same weak link. If you must send something, do it before 8 am, when fewer people are online.",
      ] },
      { h: "Keeping the phone alive", p: [
        "Cold drains batteries. Keep the phone and a power bank inside your jacket, use flight mode on the walk and lower the screen brightness. Charging points at Kedarnath are limited and may cost money. Airlines and helicopters allow power banks in the cabin only, and a 10,000 mAh one is enough for two days.",
      ] },
      { h: "Payments when the network is down", p: [
        "UPI works in towns and often fails at the top. Carry cash for pony, food, lockers and offerings. The last dependable ATMs are in Guptkashi for Kedarnath, Joshimath for Badrinath, Uttarkashi for Gangotri and Barkot for Yamunotri. They can be empty on long weekends, so withdraw in Rishikesh.",
      ] },
      { h: "Setting up a family of four", p: ["Give two people Jio or Airtel and two people BSNL, and save every number in each phone. Keep one phone switched off in the bag as a reserve. Choose one person to send the daily message home, so the others can save their batteries.", "Older parents often carry a simple keypad phone. That is a good idea here: the battery lasts for days, it is easy to use with cold fingers, and calls connect on weak signal. Write the driver's and hotel's numbers on a card in its cover. If you use a smart watch or a hearing device that depends on a phone, carry its charger and a spare cable, because you will not find one above Guptkashi."] },
    ],
    faqs: [
      { q: "Does Jio work in Kedarnath?", a: "It has been reported to work in parts of the route and town, with slow data when crowds are large. Keep a second network as backup." },
      { q: "Is there internet in Badrinath?", a: "Usually yes, at modest speed in the town. It slows in the evening when most pilgrims are in their rooms." },
      { q: "Is there free Wi-Fi at the Char Dham temples?", a: "Public Wi-Fi has been announced at times, but do not rely on it. We could not confirm any service for 2027." },
      { q: "Which network works in Yamunotri?", a: "None works well along the whole walk. Calls may connect at Janki Chatti and, at times, near the temple. BSNL is the usual backup." },
      { q: "Can I call for help on the Kedarnath trek without signal?", a: "Go to the nearest police, medical or rescue post. They are placed along the path and have their own radios." },
      { q: "Does a 5G phone help on the Char Dham Yatra?", a: "Only in the larger towns. On the mountain your phone will fall back to 4G or lower." },
    ],
  },
  {
    slug: "char-dham-weather-month-by-month",
    title: "Char Dham Weather Month by Month, and What to Wear",
    description: "Char Dham weather from April to November for Kedarnath, Badrinath, Gangotri and Yamunotri: cold, rain, snow and crowds by month, and what to wear.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: DATE,
    checked: DATE,
    sources: [SUSPENDED, { label: "India Meteorological Department, Dehradun", url: "https://mausam.imd.gov.in/dehradun/" }],
    intro:
      "May, June, late September and October are the best weather months for the Char Dham Yatra. May and June are mild by day and crowded. July and August bring heavy rain and landslides. Late September and October are clear, cold at night and quieter. It can be cold at the shrines in any month: air cools by roughly 6 degrees for every 1,000 m, so Kedarnath may be 20 degrees colder than Haridwar on the same afternoon.",
    keyFacts: [
      { label: "Best weather", value: "Mid-May to mid-June, and mid-September to mid-October" },
      { label: "Avoid", value: "July and August, because of landslides" },
      { label: "Coldest in season", value: "Opening week, and from late October" },
      { label: "Coldest shrine", value: "Kedarnath, at about 3,586 m" },
      { label: "Forecast", value: "India Meteorological Department, Dehradun centre" },
    ],
    sections: [
      { h: "How cold are the four shrines?", list: [
        "Kedarnath, about 3,586 m: the coldest. Nights are near or below freezing for much of the season.",
        "Yamunotri, about 3,290 m: cold mornings, damp air and shade in the narrow valley.",
        "Badrinath, about 3,130 m: windy and open. Sunny days feel pleasant, and evenings do not.",
        "Gangotri, about 3,050 m: clear and dry for long periods, and cold after sunset.",
        "Base towns such as Barkot, Uttarkashi, Guptkashi and Joshimath: much milder, at 1,100 to 2,000 m.",
      ] },
      { h: "April and May", p: [
        "The temples open in late April or May. In the first two weeks there may be old snow beside the path at Kedarnath and Badrinath, and water freezes at night. By mid-May the days are mild in sunshine. Afternoon cloud and short showers are common. Crowds are at their highest from the opening until mid-June.",
        "Wear thermals, a fleece and a proper down or padded jacket, with gloves and a wool cap for mornings. Wear cotton for the drive from Haridwar, where it may be above 38 degrees.",
      ] },
      { h: "June", p: [
        "The first half is the easiest weather of the year: long days, little wind and green slopes. Showers increase after about 20 June, when the monsoon normally reaches Garhwal. Travel early in the month if you can.",
        "Carry a light sweater for the day, a warm jacket for night, and a poncho in the day bag from now on.",
      ] },
      { h: "July and August", p: [
        "Expect rain on most days, mist over the peaks, and stones falling on the roads. The yatra is stopped at times for safety. Last year it was suspended for two days on 28 and 29 July. Helicopters are often grounded.",
        "If you must go, wear quick-drying clothes and sandals that grip, pack everything in plastic, and keep two or three spare days.",
      ] },
      { h: "September", p: [
        "The first half is still wet. From the third week the sky usually clears, waterfalls are full and the hills are at their greenest. Queues are short. Late rain can still surprise you: yatra was reported halted for a day around 26 September last year.",
        "Take both rain gear and winter layers.",
      ] },
      { h: "October and November", p: [
        "October has the clearest mountain views. Days are sunny and crisp, and nights at Kedarnath and Badrinath fall below freezing. Light snow is possible from the middle of the month. Gangotri closes around Diwali, Kedarnath and Yamunotri on Bhai Dooj, and Badrinath last, usually in November.",
        "Dress as for a north Indian winter and add one more layer. Two pairs of socks, a balaclava and hand warmers are worth the space.",
      ] },
      { h: "What to wear on the Kedarnath walk", list: [
        "Start with a quick-drying T-shirt and a thin fleece. You will be hot within 20 minutes.",
        "Keep the down jacket and a dry T-shirt at the top of the bag for the last hour.",
        "Use a poncho that covers the bag too. An umbrella is no use in wind.",
        "Wear shoes with deep grip. Sports shoes with worn soles slip on wet stone.",
        "Avoid jeans. They are heavy and cold when wet.",
        "Put on sunglasses and sun cream, even on cloudy days. The sun is strong at this height.",
      ] },
      { h: "How do you use the forecast?", p: [
        "Look at the Dehradun centre of the India Meteorological Department for your districts: Uttarkashi, Rudraprayag and Chamoli. Yellow means be aware, orange means be ready to change plans, and red means do not travel. Check every evening. Mornings are nearly always better than afternoons, so finish walks and mountain drives by 2 pm.",
      ] },
      { h: "Planning by your own needs", p: ["Parents and children do best in the first ten days of June, when nights are mildest. Photographers should come in October for clear peaks and golden light. Walkers will enjoy late September, when the paths are washed clean and the streams are still full. People who dislike crowds should avoid the opening fortnight and every long weekend.", "If your dates are fixed by school holidays, go in early June and not in late June. A difference of ten days can decide whether you see the mountains or only the clouds."] },
    ],
    faqs: [
      { q: "Is there snow in Kedarnath in May?", a: "Often, in patches beside the path and on the slopes in the first half of May. The path itself is cleared." },
      { q: "How cold is Kedarnath in June at night?", a: "Close to freezing on many nights. Carry a padded jacket, cap and gloves, even in the warmest month." },
      { q: "Which month has the least rain for Char Dham?", a: "October, followed by early May. November is also dry, but the temples close during it." },
      { q: "Is September a good month for Char Dham?", a: "The second half is one of the best times, with clear air and short queues. The first half can still be rainy." },
      { q: "Is Badrinath colder than Kedarnath?", a: "No. Kedarnath is about 450 m higher and usually colder, though wind makes Badrinath feel sharp in the evening." },
      { q: "Do I need woollens for Char Dham in summer?", a: "Yes. Haridwar may be very hot on the day you leave, and you will need a winter jacket two days later." },
    ],
  },
  {
    slug: "char-dham-yatra-in-monsoon-is-it-safe",
    title: "Is Char Dham Yatra Safe in the Monsoon? July and August Explained",
    description: "Is Char Dham safe in July and August? What happened last year, which roads close, who should not go, and how to plan spare days if you must travel in the rain.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: DATE,
    checked: DATE,
    sources: [SUSPENDED, PORTAL, { label: "India Meteorological Department, Dehradun", url: "https://mausam.imd.gov.in/dehradun/" }],
    intro:
      "July and August are the least safe months for the Char Dham Yatra, and we advise against them if you can choose. Heavy rain brings landslides, blocked highways and grounded helicopters, and the government stops the yatra when the risk is high. It did so for two days from 28 July last year. If you have to go in these months, add two or three spare days, drive only in daylight and follow every official halt.",
    keyFacts: [
      { label: "Monsoon", value: "About 20 June to mid-September" },
      { label: "Last year", value: "Yatra suspended on 28 and 29 July after landslides" },
      { label: "Spare days", value: "2 to 3 at least" },
      { label: "Safer choice", value: "Mid-September to October" },
      { label: "State helpline", value: "1364 for pilgrims, 112 for emergencies" },
    ],
    sections: [
      { h: "What goes wrong in the rain?", list: [
        "Landslides: loose slopes fall on the highway, sometimes several times in a day.",
        "Flooded streams: small crossings become dangerous within minutes.",
        "Slippery paths: the walks to Kedarnath and Yamunotri are stone, mud and mule dung.",
        "Falling rocks: most dangerous during rain and for some hours after it.",
        "No flights: clouds keep the Kedarnath shuttles on the ground for days.",
        "Power and phone failures: you may not be able to reach your hotel or family.",
      ] },
      { h: "What happened last season?", p: [
        "On 28 July last year the Garhwal Commissioner suspended the yatra for two days because of heavy rain, widespread landslides and poor roads. Parts of the Kedarnath, Badrinath and Yamunotri highways were blocked. It was reported to have resumed on 30 July. Another short halt was reported around 26 September.",
        "Halts like these are now a normal part of the season. They protect you, and they can also leave you two or three days behind.",
      ] },
      { h: "Who should not go in these months?", list: [
        "Families with babies or small children.",
        "People over 60, or with heart, lung or joint trouble.",
        "Anyone with a fixed train, flight or office date at the end.",
        "First-time mountain drivers in their own car.",
        "Groups that plan to rely on the helicopter.",
      ], p: ["In May last year the state's Chief Secretary said that elderly pilgrims above 60, families with very young children and people who are ill should be advised to avoid the yatra. Rain makes that advice stronger."] },
      { h: "Which shrine is safest in the rain?", p: [
        "None is free of risk. Gangotri and Badrinath need no long walk, but their roads pass well-known slide zones. Yamunotri and Kedarnath add a wet climb. If you want one darshan in August, choose one shrine, keep your base in a town such as Uttarkashi or Joshimath, and go up on the first clear morning.",
      ] },
      { h: "How do you plan if you must go?", days: [
        "Reach Rishikesh a day early and ask the yatra office about roads.",
        "Drive only between 6 am and 3 pm, and never after heavy night rain until the road has been checked.",
        "Sleep in larger towns with more than one way out, and avoid riverside hotels.",
        "Keep one spare day after the first shrine and one after the second.",
        "Turn back without regret if an orange or red warning covers your district for two days.",
      ] },
      { h: "What should you carry?", list: [
        "Two days of dry food, water and medicines in the car.",
        "Poncho, quick-drying clothes, two pairs of shoes and plastic bags.",
        "Torch, power bank and a paper list of phone numbers.",
        "Cash for three extra nights.",
        "Anti-leech salt or spray for forest walks.",
        "Travel insurance that covers delay and evacuation. Read what it excludes.",
      ] },
      { h: "What should you do if the road is blocked?", p: [
        "Stop well back from the slide and never walk across fresh debris. Stones keep falling after the first one. Turn the car to face the way you came, and ask the police for the nearest shelter. Crews usually clear small slides in a few hours. Large ones take days. Call 1364 for the official position, and do not follow forwarded videos.",
      ] },
      { h: "Who pays when the yatra is stopped?", p: [
        "Settle it before you leave. Ask the agent in writing what happens to unused hotel nights, whether extra nights are charged at cost, and if the vehicle has a daily rate. A fair plan lets you move the dates without losing the full amount. Helicopter refunds follow the rules on the official booking site.",
        "Monsoon hotel rates are lower, and that is the one real benefit. It does not make up for a lost trip.",
      ] },
      { h: "A better plan for the same leave", p: ["If your leave falls in July or August, think about a drier place for this year. Ladakh and Spiti lie behind the main Himalaya and get much less rain, though their approach roads can still close. You could also visit Haridwar and Rishikesh for two days, and keep the four shrines for late September."] },
    ],
    faqs: [
      { q: "Is the Char Dham Yatra closed in July and August?", a: "No. The temples stay open, but the yatra is stopped for a day or more when rain makes the roads dangerous." },
      { q: "Is Kedarnath safe in August?", a: "It is one of the riskiest months for the road and the walk. Wait until late September if you can." },
      { q: "When does the monsoon end in Uttarakhand?", a: "Usually around the third or fourth week of September. Short spells of rain can come later." },
      { q: "Do helicopters fly to Kedarnath in the monsoon?", a: "Services are cut back and many flights are cancelled for poor visibility. Never depend on one in July or August." },
      { q: "How do I know if the yatra has been suspended?", a: "Call the pilgrim helpline 1364, or check notices from the district administration and police in Uttarkashi, Rudraprayag or Chamoli." },
      { q: "Are there fewer crowds at Char Dham in the monsoon?", a: "Yes, far fewer than in May and June. The same is true in late September, with much better weather." },
    ],
  },
  {
    slug: "char-dham-yatra-packing-list",
    title: "Char Dham Yatra Packing List: What to Carry and What to Leave",
    description: "Char Dham packing list for 10 to 12 days: clothes in layers, trek bag, medicines, documents and temple items, with changes for rain, autumn and elders.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: DATE,
    checked: DATE,
    sources: [PORTAL, BKTC],
    intro:
      "Pack one main bag of 8 to 10 kg for the car and one day bag under 5 kg for the walks. The items people miss most are a padded jacket, a full rain poncho, shoes with grip, printed registration letters and enough medicines. You will wash clothes on the way, so five sets are enough for 12 days. Leave hard suitcases, heels, jewellery and most gadgets at home.",
    keyFacts: [
      { label: "Main bag", value: "8 to 10 kg, soft-sided" },
      { label: "Trek bag", value: "Under 5 kg" },
      { label: "Must not forget", value: "Registration QR letter, photo ID, warm jacket, poncho, medicines" },
      { label: "Helicopter", value: "Very small baggage limit. Check the official site" },
      { label: "Clothes", value: "5 sets for 12 days" },
    ],
    sections: [
      { h: "Clothes for 10 to 12 days", list: [
        "2 sets of thermals.",
        "3 quick-drying T-shirts or kurtas and 2 trousers.",
        "1 set of traditional clothes for darshan, and a dhoti for men with a booked pooja.",
        "1 fleece or sweater and 1 padded jacket.",
        "Wool cap, gloves and a scarf or buff.",
        "5 pairs of socks, 2 of them wool.",
        "Poncho or a rain jacket with trousers.",
        "Light cotton clothes for Haridwar and the drive.",
        "Small towel, slippers and nightwear.",
      ] },
      { h: "The day bag for Kedarnath and Yamunotri", list: [
        "Poncho, padded jacket, cap and gloves.",
        "One dry T-shirt and one pair of socks in a plastic bag.",
        "1 litre of water, ORS, dry fruit and glucose biscuits.",
        "Torch or headlamp, and a power bank.",
        "Medicines, plasters and a crepe bandage.",
        "Registration letter, ID and cash in a zip pouch.",
        "Toilet paper, soap strips and a bag for your rubbish.",
        "Toothbrush and one set of night clothes if you are staying.",
      ] },
      { h: "Which shoes should you take?", p: [
        "Trekking shoes with deep grip are the best investment of the trip. Wear them for at least two weeks before you travel, as new shoes cause blisters. Buy them half a size bigger for thick socks. Running shoes will do for Badrinath and Gangotri, but slip on wet stone at Kedarnath. Carry a folding stick, or hire a bamboo one at Gaurikund.",
      ] },
      { h: "Medicines to carry", list: [
        "Your regular tablets for the whole trip plus five days, in two bags.",
        "Paracetamol, and tablets for loose motion, vomiting and acidity.",
        "Antiseptic cream, plasters, pain spray and a knee support.",
        "Something for motion sickness. The roads have hundreds of bends.",
        "An inhaler or nebuliser, if anyone has asthma.",
        "Medicine for altitude only if your doctor prescribes it. Do not copy a friend's dose.",
      ], p: ["Carry the prescription too. Chemists in small towns stock only common medicines."] },
      { h: "Documents and money", list: [
        "Registration letter for each person, two printed copies.",
        "The photo ID used for registration. Everyone, children too.",
        "Hotel and helicopter bookings on paper.",
        "Doctor's certificate for elders or anyone with an illness.",
        "Emergency contacts and blood group on a card.",
        "Cash in small notes, divided between two people.",
      ] },
      { h: "Items for the temple", p: [
        "A small puja thali, incense, a cloth for prasad and an empty bottle for Ganga water from Gangotri are enough. Flowers, bel leaves and offerings are sold near each temple. Leave leather and valuables in the room. Last year phones were not allowed inside the Kedarnath premises, so a cloth pouch for the locker is handy.",
      ] },
      { h: "What changes by season?", list: [
        "May to mid-June: sun cream, a wide cap and one extra cotton set.",
        "Mid-June to mid-September: second pair of shoes, more socks, plastic covers, leech spray.",
        "Late September to November: heavier jacket, balaclava, lip balm, hot-water bottle.",
        "With children: blanket they know, snacks, diapers and two full spare sets in the day bag.",
        "With elders: walking stick, folding stool, blood pressure monitor and adult diapers for the long drives.",
      ] },
      { h: "What should you leave at home?", list: [
        "Hard suitcases. They do not fit well on a carrier.",
        "More than two pairs of shoes.",
        "Gold jewellery and expensive watches.",
        "Laptops, unless work truly needs one.",
        "Umbrellas for the trek, because of the wind and the ponies.",
        "Single-use plastic bottles. Bring one you can refill.",
      ] },
      { h: "Packing tips that save time", p: ["Put each day's clothes in a separate cloth or zip bag, so that you do not unpack everything in a cold room. Keep one set of warm clothes in the car at all times, even on sunny drives. Label bags with a name and phone number.", "Do a trial at home: pack the trek bag, wear the shoes and climb stairs for 30 minutes. Whatever feels heavy or rubs will feel much worse at 3,000 m. Take it out or change it. Finally, photograph the contents of each bag, which helps if anything is lost."] },
    ],
    faqs: [
      { q: "How many clothes should I carry for Char Dham?", a: "Five sets are enough for 10 to 12 days, with two sets of thermals and one padded jacket. Hotels in the base towns can wash clothes." },
      { q: "Can I hire jackets and shoes on the way?", a: "Jackets, ponchos and sticks are sold or hired at Sonprayag, Gaurikund and Badrinath. Bring your own shoes." },
      { q: "Should I take an oxygen can to Kedarnath?", a: "A small can gives only a few minutes of help. It does not replace going down. People with lung trouble should follow a doctor's plan." },
      { q: "How much luggage is allowed in the Kedarnath helicopter?", a: "Only a very small, soft bag per person. The exact limit is printed on the official booking site and the ticket, and is checked on a scale." },
      { q: "Is camphor useful for altitude at Kedarnath?", a: "Many pilgrims sniff camphor, but there is no good proof that it prevents altitude sickness. Walk slowly, drink water and go down if you feel ill." },
      { q: "Can I carry home food on the Char Dham Yatra?", a: "Yes. Dry snacks such as thepla, khakhra, chana and ladoo travel well and help on long drives. Vegetarian meals are easy to find on the route." },
    ],
  },
];
