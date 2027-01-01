import type { BlogPost } from "./types";

// Kashmir competitor-gap batch 4 (2026-11-08): international travellers and a
// dated travel-updates page.
// Facts checked 2026-11-08:
// - US State Department: Level 4 "Do Not Travel" for Jammu and Kashmir except
//   eastern Ladakh and Leh (reported August 2026, review mentioned, no change
//   found). UK FCDO advises against all travel to J&K with narrow exceptions
//   (secondary source); readers are told to check their own government.
// - February 2026: J&K reopened 14 spots closed after April 2025, including
//   Yusmarg, Doodhpathri, the Tulip Garden, Thajiwas glacier, Wular Lake;
//   Gurez, Bangus and Ramkund pending snow clearance and checks at the time.
//   Baisaran still closed as of April 2026.
// - Tulip Garden opened 16 March 2026. Katra to Srinagar Vande Bharat since
//   June 2025; no direct Delhi to Srinagar train as of November 2026. Z-Morh
//   tunnel open since January 2025. Gondola tickets online only (JKCCL).
// Rules: no fares, no em dashes; this page carries a visible "as of" date.

const D = "2026-11-08";

export const KASHMIR_BATCH_4: BlogPost[] = [
  {
    slug: "kashmir-for-international-travellers",
    title: "Kashmir for International Travellers: Visa, Advisories, Flights, Form C and Tips",
    description: "Yes, with a normal Indian visa and no special permit for the main towns. See the travel advisories, Form C, SIM cards, flights and where you cannot go.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    intro:
      "International travellers can visit Kashmir's main tourist circuit, Srinagar, Gulmarg, Pahalgam and Sonamarg, with a valid passport and Indian visa; no special permit is needed for these areas. Most fly into Delhi and take a 1.5 hour domestic flight to Srinagar. Hotels and houseboats register foreign guests through the Form C process. Before you book, read your own government's travel advice: the US currently rates Jammu and Kashmir at its highest level, 'Do Not Travel' (except eastern Ladakh and Leh), and the UK advises against all travel to most of the region. That advice can affect your travel insurance, so check both carefully.",
    sections: [
      { h: "Visa and entry", list: ["You need a valid passport and an Indian visa; many nationalities can apply for an Indian e-Visa online before travel.", "Enter India at an international airport (most commonly Delhi or Mumbai), then fly domestically to Srinagar (SXR).", "No separate permit is required for Srinagar, Gulmarg, Pahalgam or Sonamarg.", "Some border areas, such as Gurez, Keran and Bangus, have extra rules; foreigners should confirm in advance whether access is allowed."] },
      { h: "Government travel advice and insurance", p: ["Several governments advise their citizens against travel to Jammu and Kashmir. As of late 2026, the US State Department lists the region (except eastern Ladakh and Leh) at Level 4, 'Do Not Travel', and the UK advises against all travel to most of it, with narrow exceptions. These advisories can change, and many travel insurance policies do not cover regions your government advises against.", "Read the current advice on your government's website before booking, check your insurance wording, and keep both in mind when you decide. Many foreign visitors do travel to Srinagar and the resorts each year, but the decision and the risk are yours."] },
      { h: "Flights to Srinagar", p: ["Srinagar International Airport (SXR) has frequent domestic flights from Delhi, Mumbai, Bengaluru, Kolkata, Chandigarh, Jammu and other cities; Delhi is the main connecting hub, about 1.5 hours away. There are very few or no regular international flights directly to Srinagar, so plan to connect in India. Allow a buffer between your international arrival and the Srinagar flight, as winter fog in Delhi and snow in Srinagar can cause delays."] },
      { h: "Form C registration", p: ["By Indian law, hotels, guesthouses and houseboats must register foreign guests with the authorities through Form C within a set time of arrival. In practice your host does this using your passport and visa details at check-in. Keep your passport with you, as checkpoints and hotels may ask for it."] },
      { h: "Money and payments", list: ["Carry some Indian rupees in cash for small shops, shikaras, ponies and taxis.", "Larger hotels and shops accept international cards; smaller places may not.", "ATMs are available in Srinagar and the bigger towns, fewer in the resorts.", "UPI is widely used in India; check whether an inbound-traveller UPI option is available for your country before relying on it."] },
      { h: "Phones and internet", p: ["Prepaid SIM cards issued outside Jammu and Kashmir do not work in J&K, and buying a SIM as a foreigner involves passport and visa verification. Check whether your home SIM's international roaming works in J&K before you travel, and rely on hotel Wi-Fi where needed. Download offline maps and keep bookings saved on your phone."] },
      { h: "Dress, culture and etiquette", list: ["Kashmir is a conservative, largely Muslim region: dress modestly, covering shoulders and knees.", "Remove shoes and cover your head where required at shrines and mosques.", "Ask before photographing people, especially women; never photograph security installations.", "Alcohol is not widely available; do not drink in public places.", "Hospitality is generous: accepting kahwa or a meal when offered is polite."] },
      { h: "A first trip plan for international visitors", days: ["Arrive in Delhi; rest overnight near the airport.", "Fly to Srinagar; afternoon shikara ride; houseboat night.", "Mughal gardens and old city.", "Gulmarg day trip with the Gondola.", "Pahalgam via Pampore and Awantipora; overnight.", "Back to Srinagar; fly to Delhi for your international connection."] },
      { h: "Booking through a local agent", p: ["Many international visitors book through a registered local agent who arranges airport pickup, hotels that handle Form C, a private cab with an experienced driver and up-to-date advice on which areas are open. On Tavel Package you can describe your trip and receive customised plans from up to 3 verified agents who operate in Kashmir."] },
    ],
    faqs: [
      { q: "Can foreigners visit Kashmir?", a: "Yes. Foreign nationals with a valid passport and Indian visa can visit Srinagar, Gulmarg, Pahalgam and Sonamarg without a special permit. Check your government's travel advice first." },
      { q: "Do foreigners need a permit for Kashmir?", a: "Not for the main circuit. Some border areas have extra rules; confirm before planning Gurez, Keran or Bangus." },
      { q: "What is Form C in Kashmir?", a: "A registration of foreign guests that hotels, guesthouses and houseboats must file with the authorities. Your host does it at check-in using your passport and visa." },
      { q: "Are there international flights to Srinagar?", a: "Very few or none on a regular basis. Most travellers connect through Delhi, about 1.5 hours away." },
      { q: "What do US and UK travel advisories say about Kashmir?", a: "As of late 2026 the US lists Jammu and Kashmir (except eastern Ladakh and Leh) as 'Do Not Travel', and the UK advises against all travel to most of it. Check the current advice before booking." },
      {"q": "Is Kashmir safe for foreign tourists?", "a": "The main circuit is busy and heavily guarded, and many foreign visitors travel there each year. Several governments still advise against travel, so read your government's advice and check your insurance before deciding."},
      {"q": "What should foreign women wear in Kashmir?", "a": "Loose clothing covering shoulders and knees, with a scarf for shrines and mosques. A pheran, the local long woollen gown, is practical in winter."},
      { q: "Will my phone work in Kashmir?", a: "Prepaid SIMs from outside J&K do not work. Check your home SIM's roaming and rely on hotel Wi-Fi where needed." },
    ],
  },
  {
    slug: "kashmir-travel-updates",
    title: "Is Kashmir Open for Tourists Now? What Is Open and Closed",
    description:
      "Kashmir is open, but snow has shut Sonamarg and Gurez to tourists. See the avalanche alert, the official closed list, and road, train and flight status.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    updated: "2027-01-01",
    checked: "2027-01-01",
    intro:
      "Kashmir is open for tourists, but heavy snow has shut some places this week. As of 1 January 2027, we found no closure order for Srinagar or Pahalgam town, and Gulmarg resort is open under an avalanche alert with the Gondola shut that day. Tourists are barred from Sonamarg until further notice, and Gurez is out of bounds. Some places stay closed by official order, including Baisaran, Chandanwari, Aharbal, Bangus, Daksum, Sinthan Top and Tosamaidan. Doodhpathri and Yusmarg have been shut since 4 September 2026. If you travel this week, confirm your flight, road and hotel first.",
    keyFacts: [
      { label: "Open", value: "Srinagar and Pahalgam town. Gulmarg resort, with an avalanche alert on the slopes" },
      { label: "Shut by snow", value: "Sonamarg, until further notice from 31 December 2026. Gurez, out of bounds since 10 November 2026" },
      { label: "Closed by order", value: "Baisaran, Chandanwari, Tulian Lake, Aharbal, Kausarnag, Bangus, Daksum, Sinthan Top, Margan Top, Tosamaidan" },
      { label: "Shut since 4 September 2026", value: "Doodhpathri and Yusmarg" },
      { label: "Roads shut by snow", value: "Razdan Pass (Gurez), Zojila, Mughal Road, Sadhna Top, Sinthan road" },
      { label: "Gulmarg", value: "Gondola shut on 1 January 2027. Movement above 2,200 m restricted to 5 pm on 2 January" },
      { label: "Next weather", value: "More snow forecast from 2 January 2027" },
    ],
    sources: [
      { label: "Anantnag district: closed tourist destinations as on 7 July 2026", url: "https://anantnag.nic.in/notice/details-of-closed-tourist-destinations-in-district-anantnag-as-on-07-07-2026/" },
      { label: "Budgam district: closed tourist destinations", url: "https://budgam.nic.in/details-of-closed-tourist-destinations-as-on-07-07-2026/" },
      { label: "Kulgam district: closed tourist destinations", url: "https://kulgam.nic.in/closed-tourist-destinations/" },
      { label: "Only Kashmir: call to reopen Doodhpathri, Yusmarg and Tosamaidan, 4 December 2026", url: "https://onlykashmir.in/35021/hakeem-yaseen-seeks-reopening-of-closed-tourist-destinations/" },
      { label: "Kashmir Life: police bar tourists from Sonamarg, 31 December 2026", url: "https://kashmirlife.net/police-impose-restrictions-on-tourist-movement-towards-sonamarg-468040/" },
      { label: "Kashmir Life: Baramulla avalanche order, in force to 2 January 2027", url: "https://kashmirlife.net/avalanche-red-alert-baramulla-admin-orders-evacuation-restricts-movement-above-2200-metres-468146/" },
      { label: "Kashmir Images: Gulmarg Gondola shut on 1 January 2027", url: "https://thekashmirimages.com/2027/01/01/gulmarg-gondola-shut-today-over-avalanche-alert/" },
      { label: "Rising Kashmir: Gurez declared out of bounds, 10 November 2026", url: "https://risingkashmir.com/jammu-and-kashmir-news/kashmir/district-admin-bandipora-issues-weather-advisory-12799257" },
      { label: "Deccan Herald: flights and highway after the snow, 29 December 2026", url: "https://www.deccanherald.com/india/jammu-and-kashmir/after-snowfall-kashmir-battles-freezing-nights-highway-disruptions-and-flight-curbs-4271052" },
    ],
    sections: [
      {
        h: "Which places in Kashmir are open now?",
        list: [
          "Srinagar: open. Dal Lake, shikaras, houseboats, Mughal gardens and the old city all run in winter.",
          "Gulmarg: the resort is open, but the Gondola was shut on 1 January 2027 over avalanche risk, and tickets for that day are refunded in full. Do not go past any point closed by police.",
          "Pahalgam town: open. Aru Valley was still cut off by snow on 1 January 2027, so ask the union taxi stand which side roads are clear.",
          "Sonamarg: not open to tourists for now. Police stopped tourist vehicles on 31 December 2026 until further notice.",
          "Kokernag, Verinag and Achabal: these south Kashmir gardens are not on the closed list.",
          "Tulip Garden: shut for the season. It opened on 16 March in 2026, and the 2027 date is not out yet.",
        ],
      },
      {
        h: "Which tourist places in Kashmir are closed?",
        p: [
          "Districts published one shared list of 30 closed destinations dated 7 July 2026. The Anantnag notice gives an end date of 31 December 2026. When we checked on 1 January 2027, we found no renewal and no reopening notice. Treat these places as closed until a district publishes one.",
        ],
        list: [
          "Anantnag: Baisaran, Chandanwari, Tulian Lake, Daksum, Sinthan Top, Margan Top, Apple Valley at Srigufwara and Chatabal Shangus.",
          "Kulgam: Aharbal waterfall and Kausarnag lake.",
          "Budgam: Tosamaidan.",
          "Kupwara: Bangus Valley.",
          "Pulwama: Sangerwani and Namblan.",
          "Srinagar: Burzahom, the Harwan Buddhist site, the Dachigam area and the Mahadev hill routes.",
          "Baramulla: Baba Reshi, Gogaldara, Ringawali and Baderkote near Tangmarg, Habba Khatoon Point at Kawnar, and several waterfalls and hill spots.",
        ],
      },
      {
        h: "Are Doodhpathri and Yusmarg open?",
        p: [
          "No. Both reopened in February 2026 after ten months shut. Doodhpathri closed again in late July because of rain and landslides, and reopened on 21 August. On 4 September visitors were asked to stay away from the area until further orders during a security operation in the Budgam forests. As late as December 2026 a former minister was still asking the government to reopen Doodhpathri, Yusmarg and Tosamaidan. We have found no reopening order since. Choose Gulmarg for snow and Pahalgam for meadows instead.",
        ],
      },
      {
        h: "Is Baisaran open again?",
        p: [
          "No. Baisaran, the meadow above Pahalgam, has been closed since the attack of 22 April 2025, and it is on the current official list. Do not pay for a package or a pony ride that promises it. Pahalgam town and the Lidder riverside are open, and Betaab and Aru are not on the closed list.",
        ],
      },
      {
        h: "Which roads are closed by snow?",
        list: [
          "Bandipora to Gurez over Razdan Pass: closed.",
          "Sonamarg to Drass and Leh over Zojila: closed.",
          "Mughal Road over Peer Ki Gali: closed.",
          "Anantnag to Kishtwar over Sinthan Top: suspended by an order of 4 December 2026.",
          "Kupwara to Tangdhar over Sadhna Top: closed.",
          "Jammu to Srinagar highway: partly reopened on 29 December 2026 after closing in the snow. Cars may use it both ways when the weather is fair, with slow single-lane stretches near Ramban. Travel by day only.",
        ],
      },
      {
        h: "What are the vehicle rules for Gulmarg and Sonamarg?",
        p: [
          "Sonamarg is shut to tourist vehicles until further notice. For Gulmarg, traffic police allow only 4x4s or vehicles with chains above Tangmarg after snow, and hold cars back when the parking is full. When Sonamarg reopens, expect the rules that applied before the closure: chains on every vehicle and daytime movement only. Start any mountain drive early and be back by mid-afternoon, before the road ices over.",
        ],
      },
      {
        h: "Are flights and trains running?",
        list: [
          "Flights: Srinagar airport reopened on 28 December 2026 after three days shut by snow. On 29 December flights ran in daylight only. Check your flight status before you leave, and keep a buffer day.",
          "Trains from Jammu Tawi and Katra: three Vande Bharat pairs run to Srinagar. The third, 26407 and 26408, began regular service on 19 December 2026.",
          "When roads and flights stop: trains kept moving between Jammu and Srinagar during the December snow, with extra services to Katra. Check the railway first if you are stranded.",
          "Delhi to Srinagar: there is no direct train. Change at Jammu Tawi or Katra.",
        ],
      },
      {
        h: "What is coming up in early 2027?",
        list: [
          "Chillai Kalan: the coldest 40 days, from 21 December 2026 to about 30 January 2027.",
          "Snow and ski season: best from January to early March in Gulmarg.",
          "Ramadan: expected from about 9 February to 9 March 2027.",
          "Tulip Garden: usually opens in the second half of March. The date is announced shortly before.",
          "Mughal Road, Razdan Pass and Zojila: reopen in turn during spring, after snow clearance.",
          "Amarnath Yatra: the Shrine Board announces the 2027 dates and registration in spring.",
        ],
      },
      {
        h: "What do foreign governments advise?",
        p: [
          "As of late 2026, the US State Department lists Jammu and Kashmir, except eastern Ladakh and Leh, at Level 4, 'Do Not Travel', and the UK advises against all travel to most of the region. This can affect your travel insurance. Foreign visitors should read their own government's current page before booking.",
        ],
      },
      {
        h: "How to check before each day out",
        p: [
          "Ask your hotel or driver the evening before, when the traffic police publish the next day's plan. For the highway, call the Traffic Control Unit in Srinagar on 0194-2450022. For any place on the closed list, trust a district notice and not an old video or a seller. We update this page when an order or a road changes, and the date under the key facts shows when it was last checked.",
        ],
      },
    ],
    faqs: [
      { q: "Is Kashmir open for tourists now?", a: "Yes, with snow curbs. As of 1 January 2027, Srinagar and Pahalgam town are open, and Gulmarg resort is open under an avalanche alert. Sonamarg and Gurez are shut to tourists." },
      { q: "Is Baisaran open to visitors right now?", a: "No. It has been closed since April 2025 and is on the official list dated 7 July 2026. We found no reopening order on 1 January 2027." },
      { q: "Is Doodhpathri open?", a: "No. It has been shut since 4 September 2026 and was still reported closed at the end of December 2026. Check for a reopening order before you plan it." },
      { q: "Is the Gulmarg Gondola open?", a: "It was shut on 1 January 2027 because of a red avalanche alert, with full refunds for that day. It normally runs through winter when wind and snow allow. Check with the J&K Cable Car Corporation, which sells tickets online only." },
      { q: "Which roads close in winter in Kashmir?", a: "Zojila, the Mughal Road, Razdan Pass, Sadhna Top and the Sinthan road close after snow. Sonamarg is usually reachable through the Z-Morh tunnel, but police can stop tourists after heavy snow, as they did on 31 December 2026." },
      { q: "Did closed places in Kashmir reopen on 1 January 2027?", a: "No reopening notice had been found on 1 January 2027, although the Anantnag order ran to 31 December 2026. Wait for a published notice." },
      { q: "Is Sonamarg open for tourists now?", a: "No. On 31 December 2026 Ganderbal Police barred tourists from going towards Sonamarg until further notice, because of heavy snow and snow clearance." },
      { q: "Is Chandanwari open for tourists?", a: "Treat it as closed. Chandanwari is on the official list whose order ran to 31 December 2026, and we found no reopening notice on 1 January 2027." },
    ],
  },
];
