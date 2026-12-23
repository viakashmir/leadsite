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
    description:
      "Visiting Kashmir from abroad: Indian visa, government travel advisories, flights via Delhi, Form C hotel registration, money, SIM cards, dress and etiquette.",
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
      "Yes, Kashmir is open. Srinagar, Gulmarg, Pahalgam and Sonamarg welcome visitors. See the official closed list, winter road status and train and flight news.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    updated: "2026-12-23",
    checked: "2026-12-23",
    intro:
      "Yes, Kashmir is open for tourists. As of 23 December 2026, Srinagar, Gulmarg, Pahalgam town, Betaab Valley, Aru Valley and Sonamarg town are open, and flights are running. Some places are closed by official order: Baisaran, Chandanwari, Aharbal, Bangus, Daksum, Sinthan Top and Tosamaidan are on the list dated 7 July 2026. Doodhpathri and Yusmarg have been shut since 4 September 2026. The roads to Gurez, Ladakh over Zojila and the Mughal Road are closed by snow.",
    keyFacts: [
      { label: "Open", value: "Srinagar, Gulmarg, Pahalgam town, Betaab Valley, Aru Valley, Sonamarg town" },
      { label: "Closed by order", value: "Baisaran, Chandanwari, Tulian Lake, Aharbal, Kausarnag, Bangus, Daksum, Sinthan Top, Margan Top, Tosamaidan" },
      { label: "Shut since 4 September 2026", value: "Doodhpathri and Yusmarg" },
      { label: "Closed by snow", value: "Razdan Pass (Gurez), Zojila, Mughal Road, Sadhna Top, Sinthan road" },
      { label: "Snow rule", value: "Chains or a 4x4 above Tangmarg; chains on every vehicle to Sonamarg, 10 am to 4 pm" },
      { label: "Next weather", value: "Rain and snow forecast from 25 to 27 December 2026" },
    ],
    sources: [
      { label: "Anantnag district: closed tourist destinations as on 7 July 2026", url: "https://anantnag.nic.in/notice/details-of-closed-tourist-destinations-in-district-anantnag-as-on-07-07-2026/" },
      { label: "Budgam district: closed tourist destinations", url: "https://budgam.nic.in/details-of-closed-tourist-destinations-as-on-07-07-2026/" },
      { label: "Kulgam district: closed tourist destinations", url: "https://kulgam.nic.in/closed-tourist-destinations/" },
      { label: "Only Kashmir: call to reopen Doodhpathri, Yusmarg and Tosamaidan, 4 December 2026", url: "https://onlykashmir.in/35021/hakeem-yaseen-seeks-reopening-of-closed-tourist-destinations/" },
      { label: "Kashmir Reader: snowfall, roads and trains, 23 December 2026", url: "https://kashmirreader.com/2026/12/23/heavy-snowfall-in-higher-reaches-of-kashmir-roads-trains-affected/" },
      { label: "Rising Kashmir: Sonamarg travel curbs, 22 December 2026", url: "https://risingkashmir.com/jammu-and-kashmir-news/kashmir/snowfall-prompts-strict-travel-curbs-in-sonamarg-12934534" },
    ],
    sections: [
      {
        h: "Which places in Kashmir are open now?",
        list: [
          "Srinagar: open. Dal Lake, shikaras, houseboats, Mughal gardens and the old city all run in winter.",
          "Gulmarg: open, with fresh snow. The Gondola runs when wind and snow allow. Tickets are sold online only.",
          "Pahalgam town: open, with Betaab and Aru valleys by local union cab when the side roads are clear.",
          "Sonamarg town: open through the Z-Morh tunnel, with strict vehicle rules on snow days.",
          "Kokernag, Verinag and Achabal: these south Kashmir gardens are not on the closed list.",
          "Tulip Garden: shut for the season. It opened on 16 March in 2026, and the 2027 date is not out yet.",
        ],
      },
      {
        h: "Which tourist places in Kashmir are closed?",
        p: [
          "Districts published one shared list of 30 closed destinations dated 7 July 2026. The Anantnag notice gives an end date of 31 December 2026. That is when the order runs out or is renewed, not a promise that these places open on 1 January 2027.",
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
          "No. Both reopened in February 2026 after ten months shut. Doodhpathri closed again in late July because of rain and landslides, and reopened on 21 August. On 4 September visitors were asked to stay away from the area until further orders during a security operation in the Budgam forests. On 4 December 2026 a former minister was still asking the government to reopen Doodhpathri, Yusmarg and Tosamaidan. We have found no reopening order since. Choose Gulmarg for snow and Pahalgam for meadows instead.",
        ],
      },
      {
        h: "Is Baisaran open again?",
        p: [
          "No. Baisaran, the meadow above Pahalgam, has been closed since the attack of 22 April 2025, and it is on the current official list. Do not pay for a package or a pony ride that promises it. Pahalgam town, the Lidder riverside, Betaab and Aru are all open.",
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
          "Jammu to Srinagar highway: open both ways on 22 December, weather permitting. Police advise against driving it at night.",
        ],
      },
      {
        h: "What are the vehicle rules for Gulmarg and Sonamarg?",
        p: [
          "For Gulmarg, traffic police allow only 4x4s or vehicles with chains above Tangmarg after snow, and hold cars back when the parking is full. For Sonamarg, Ganderbal police made chains compulsory on every vehicle on 21 December 2026 and allow movement only from 10 am to 4 pm until further orders. Cars are checked at Manigam and at Chinner in Kangan. Leave Srinagar early so you reach the check as it opens, and start back by mid-afternoon.",
        ],
      },
      {
        h: "Are flights and trains running?",
        list: [
          "Flights: Srinagar airport worked normally on 22 December. Fog and snow still cancel flights on some days, so keep a buffer day.",
          "Trains from Jammu Tawi and Katra: three Vande Bharat pairs run to Srinagar. The third, 26407 and 26408, began regular service on 19 December 2026.",
          "Local trains: on 22 December one Banihal to Baramulla pair was cut short at Budgam because of snow.",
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
      { q: "Is Kashmir open for tourists now?", a: "Yes. As of 23 December 2026, Srinagar, Gulmarg, Pahalgam town, Betaab, Aru and Sonamarg town are open. Baisaran and some smaller sites are closed by order." },
      { q: "Is Baisaran open to visitors right now?", a: "No. It has been closed since April 2025 and is on the official list dated 7 July 2026. No reopening order had been published by 23 December 2026." },
      { q: "Is Doodhpathri open?", a: "No. It has been shut since 4 September 2026 and was still reported closed on 4 December 2026. Check for a reopening order before you plan it." },
      { q: "Is the Gulmarg Gondola open?", a: "Yes, it runs through winter when wind and snow allow. Tickets are sold online only by the J&K Cable Car Corporation." },
      { q: "Which roads close in winter in Kashmir?", a: "Zojila, the Mughal Road, Razdan Pass, Sadhna Top and the Sinthan road close after snow. Sonamarg stays reachable through the Z-Morh tunnel on most days." },
      { q: "Will closed places in Kashmir reopen on 1 January 2027?", a: "Not necessarily. The Anantnag order runs to 31 December 2026 and can be renewed. Wait for a published reopening notice." },
      { q: "Is Chandanwari open for tourists?", a: "No. Chandanwari is on the official closed list to 31 December 2026. Betaab and Aru valleys near Pahalgam are open instead." },
    ],
  },
];
