import type { BlogPost } from "./types";

// Practical questions travellers and AI assistants ask before a Kashmir trip.
// Facts read on 2026-12-23 from the pages listed under each post's `sources`.
// No prices are typed; official fees are left to the official booking pages.
const D = "2026-12-23";

export const KASHMIR_ANSWERS_1: BlogPost[] = [
  {
    slug: "power-cuts-and-heating-in-kashmir",
    title: "Power Cuts and Room Heating in Kashmir: What to Expect in Winter",
    description:
      "How long power cuts last in Srinagar and rural Kashmir this winter, which hotel heating works without electricity, and what to ask before you book a room.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    checked: D,
    intro:
      "Yes, Kashmir has scheduled power cuts in winter. Under the plan in force since 17 October 2026, Srinagar city faces about half an hour to 3 hours a day, and rural areas with high losses face 6 to 8 hours. Good hotels run a generator or have central heating, so most guests barely notice. Small guest houses and houseboats vary a lot, so ask two questions before you book: what heats the room, and does it work when the power is out?",
    keyFacts: [
      { label: "Srinagar city", value: "About 0.5 to 3 hours of scheduled cuts a day" },
      { label: "Rural areas", value: "Up to 6 to 8 hours a day on unmetered or high-loss lines" },
      { label: "Hospitals", value: "Zero to half an hour" },
      { label: "Coldest weeks", value: "Chillai Kalan, 21 December to about 30 January" },
      { label: "Ask your hotel", value: "Heating type, generator hours and electric blankets" },
    ],
    sources: [
      { label: "Rising Kashmir: revised power-cut schedule, 18 October 2026", url: "https://risingkashmir.com/top-stories/revised-power-cut-schedule-for-kashmir-12686148" },
      { label: "Kashmir Convener: Fire and Emergency Services winter advisory, 11 November 2026", url: "https://kashmirconvener.com/bukharis-gas-heaters-can-turn-deadly-winter-advisory/" },
    ],
    sections: [
      {
        h: "How long are power cuts in Kashmir in winter?",
        p: [
          "The Kashmir power company, KPDCL, sets the hours line by line. The deciding factor is how much electricity is lost or unpaid for on that line, so two neighbourhoods a kilometre apart can have very different days. The plan published in October 2026 works like this.",
        ],
        list: [
          "Losses up to 15 per cent: about half an hour a day.",
          "Losses of 15 to 40.5 per cent: about 3 hours a day.",
          "Losses of 40.5 to 65 per cent: about 6 hours a day.",
          "Losses above 65 per cent: about 8 hours a day.",
          "Round-the-clock lines: 214 of the 1,335 lines in the valley.",
        ],
      },
      {
        h: "Do power cuts follow the timetable?",
        p: [
          "Not always. Residents report extra cuts on the coldest days, when everyone switches on heaters together, and heavy snow can bring down a line for longer. Plan as if a cut can come at any time: charge phones and power banks whenever there is supply, and do not leave a hot bath for the last ten minutes before you leave for the airport.",
        ],
      },
      {
        h: "Which room heating works during a power cut?",
        list: [
          "Central heating: runs on a diesel or gas boiler with a generator. The most reliable choice, found mostly in larger hotels.",
          "Bukhari: a wood or gas stove with a chimney pipe. It gives strong heat without mains power, but needs ventilation.",
          "Electric blanket: warms the bed cheaply while there is supply. Switch it on an hour before sleep.",
          "Electric or oil heater: stops with the power unless the generator covers room sockets. Ask, because many cover only lights.",
          "Air conditioner in heat mode: fine for mild cold, weak on a freezing night and off in a cut.",
          "Hamam: a stone floor heated from below by a wood fire, found in some homes and heritage stays.",
          "Kangri: a small clay pot of embers in a wicker basket that local people carry under the pheran. Lovely to try, not something to sleep with.",
        ],
      },
      {
        h: "What should you ask the hotel or houseboat?",
        p: ["Send these questions in writing before you pay, and ask for the answer in writing too. A clear reply tells you as much about the owner as about the room."],
        list: [
          "What heats the bedroom, and is it included or charged by the day?",
          "Does it run all night, or only for set hours such as 6 pm to 10 pm?",
          "During a cut, does the generator cover heating and hot water, or only lights?",
          "Is hot water from a boiler, a geyser or a bucket?",
          "Are electric blankets provided on every bed, including the extra bed?",
          "Is the bathroom heated or at least closed off from outside air?",
        ],
      },
      {
        h: "Are houseboats warm enough in winter?",
        p: [
          "They can be. The wooden cabins on Dal and Nigeen lakes lose heat faster than a concrete hotel, so the owner's heating matters more than the category. Most winter guests are given a bukhari in the sitting room, electric blankets and heavy quilts. One night on the lake and the rest in a heated hotel is the plan that suits most families with children or older parents.",
        ],
      },
      {
        h: "Is a bukhari or gas heater safe to sleep with?",
        p: [
          "Do not sleep with a gas heater or a bukhari burning in a closed room. The Fire and Emergency Services department warned on 10 November 2026 that heaters burning fuel in poorly ventilated rooms can cause carbon monoxide poisoning, a gas you cannot see or smell. Keep a window slightly open while it burns, have staff put it out before you sleep, and use quilts and an electric blanket for the night. Headache, dizziness and nausea are the warning signs: get everyone outside and call 112.",
        ],
      },
      {
        h: "Which towns are hardest to heat?",
        list: [
          "Srinagar: the widest choice of heated hotels and the shortest scheduled cuts.",
          "Gulmarg: very cold, but its bigger hotels are built for snow and run their own boilers.",
          "Pahalgam: good heated hotels, though many small guest houses shut or run half-empty in deep winter.",
          "Sonamarg: fewer rooms stay open. Most people visit for the day from Srinagar.",
          "Villages and homestays: warm welcome, long cuts. Go only if you are happy with a bukhari and thick quilts.",
        ],
      },
      {
        h: "What to pack for cold rooms",
        p: [
          "Bring thermal tops and bottoms to sleep in, wool socks, a cap, and a power bank of 10,000 mAh or more. A small torch or headlamp helps with a dark staircase. Camera and phone batteries drain quickly in the cold, so keep them in an inside pocket. If anyone in the group uses a medical device that needs power, tell the hotel before booking and get the generator hours confirmed.",
        ],
      },
    ],
    faqs: [
      { q: "Do hotels in Srinagar have power backup?", a: "Most mid-range and larger hotels do, but many generators cover only lights and sockets, not room heaters. Ask what runs during a cut." },
      { q: "Is central heating common in Kashmir hotels?", a: "It is common in larger and higher-category hotels and rare in guest houses, which use bukharis, heaters and electric blankets instead." },
      { q: "Will I get hot water in a Kashmir hotel in winter?", a: "Usually yes, often for set hours in the morning and evening. Ask whether it comes from a boiler, which keeps working in a power cut, or an electric geyser." },
      { q: "Are there power cuts in Kashmir in summer?", a: "They are much shorter. Demand peaks in winter with heating, while summer water flow gives the valley's hydropower stations more to generate." },
      { q: "What is a hamam in a Kashmiri house?", a: "A room with a stone floor warmed by a wood fire underneath. Families sit on it through winter, and some heritage stays have one." },
    ],
  },
  {
    slug: "alcohol-in-kashmir-rules",
    title: "Alcohol in Kashmir: Is It Allowed, Where to Buy and How Much You Can Carry",
    description:
      "Alcohol is legal in Kashmir but sold in few places. Rules for hotels, houseboats and flights, the J&K possession limit, and how to avoid giving offence.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    checked: D,
    intro:
      "Alcohol is legal in Kashmir, but it is not widely sold. You can buy it only from a small number of licensed shops and in the bars of some larger hotels, mostly in Srinagar and Gulmarg. Most restaurants, guest houses and houseboats do not serve it, and drinking in public is not accepted. You may carry sealed bottles for your own use within the J&K possession limit, which the excise department lists as 12 bottles of 750 ml of spirits per person.",
    keyFacts: [
      { label: "Is it legal?", value: "Yes. Jammu and Kashmir is not a dry region" },
      { label: "Where it is sold", value: "Licensed wine shops and some hotel bars" },
      { label: "Spirits you may hold", value: "Up to 9 litres, or 12 bottles of 750 ml, for personal use" },
      { label: "Beer you may hold", value: "Up to 12 bottles of 650 ml" },
      { label: "On a flight", value: "Checked bag, sealed retail bottles, up to 5 litres above 24 per cent strength" },
      { label: "In public", value: "Do not drink on shikaras, in gardens, near shrines or on the road" },
    ],
    sources: [
      { label: "J&K Excise Department: possession limit", url: "https://jkexcise.nic.in/possessionlimit.htm" },
      { label: "J&K Excise Department", url: "https://www.jkexcise.nic.in/" },
    ],
    sections: [
      {
        h: "Is alcohol banned in Kashmir?",
        p: [
          "No. Jammu and Kashmir licenses its sale under the J&K Excise Act, and the government sets a new policy each financial year. The current one runs from 1 April 2026 to 31 March 2027. A ban is debated often in local politics, so rules and shop numbers can change. What you will notice as a visitor is social rather than legal: Kashmir is a Muslim-majority valley, most families do not drink, and alcohol is kept out of sight.",
        ],
      },
      {
        h: "Where can tourists buy alcohol in Srinagar?",
        p: [
          "Licensed wine shops are few and stand mostly in and around the central hotel area. Your hotel reception or driver will know the nearest one open that day. Shops can shut early, and they close on dry days. Outside Srinagar the choice shrinks quickly: Gulmarg has a few hotel bars, while in Pahalgam, Sonamarg and Gurez you should assume you will find nothing.",
        ],
      },
      {
        h: "Which hotels and houseboats serve alcohol?",
        list: [
          "Large hotels in Srinagar and Gulmarg: some have a licensed bar. Confirm it is open in your month.",
          "Mid-range hotels: most have no licence. Some let guests drink quietly in the room, others do not.",
          "Houseboats: usually a family home as well as a business. Many owners do not allow it, so ask before you bring a bottle on board.",
          "Homestays: treat the answer as no unless your host raises it.",
          "Restaurants: very few are licensed. Kahwa and noon chai are what people drink with a meal.",
        ],
      },
      {
        h: "How much alcohol can you carry into Kashmir?",
        p: [
          "The excise department's possession table allows one person to hold up to 9 litres of spirits, which is 12 bottles of 750 ml, and up to 12 large bottles of beer, for personal use. That is a ceiling and not a suggestion. Carry one or two sealed bottles with the bill, and never carry for resale. If you drive in, each state on the way has its own limit, and Punjab, Haryana and Himachal rules differ.",
        ],
      },
      {
        h: "Can you take alcohol on a flight to Srinagar?",
        p: [
          "Yes, in your checked bag. Indian airlines follow the standard air safety rule: drinks above 24 per cent and up to 70 per cent strength are limited to 5 litres a person, in sealed retail packaging. Drinks of 24 per cent or less, such as beer and wine, are not restricted by that rule, though your baggage weight still applies. Bottles over 100 ml bought outside the airport cannot go in the cabin. Srinagar airport has more bag checks than most, so pack bottles where you can show them easily.",
        ],
      },
      {
        h: "What about trains and road trips?",
        p: [
          "Being drunk or causing a nuisance on a train is an offence under the Railways Act, and train staff can put you off. On the road, police stop cars often between Jammu and Srinagar. Keep bottles sealed and in the boot. Drink-driving is a criminal offence across India, and on a mountain road in snow it is also how people die.",
        ],
      },
      {
        h: "How to be respectful",
        list: [
          "Drink only in a licensed bar or in your room, with the owner's agreement.",
          "Never drink on a shikara, in a Mughal garden or beside a lake or river.",
          "Do not offer alcohol to your driver, guide or host.",
          "Skip it during Ramadan evenings outside your hotel.",
          "Take empty bottles back to the hotel. Broken glass in a meadow injures ponies and sheep.",
        ],
      },
      {
        h: "Local drinks worth trying instead",
        p: [
          "Kahwa is green tea with saffron, cardamom, cinnamon and crushed almonds, served from a brass samovar. Noon chai is a pink, salted milk tea taken with bread at breakfast and again in the afternoon. In summer look for babribyol, a cold milk drink with soaked basil seeds. None of them needs a licence, and all of them come with conversation.",
        ],
      },
      {
        h: "What if alcohol is central to your trip?",
        p: [
          "Then choose the hotel around it. Ask for a property with its own licensed bar, get the bar's opening dates confirmed for your month, and plan your social evenings there. A New Year party in Gulmarg or Srinagar may include drinks or charge for them separately, so have that written into the quote. If a lively bar scene matters more than mountains, Goa is the better holiday.",
        ],
      },
    ],
    faqs: [
      { q: "Can I drink alcohol in my hotel room in Kashmir?", a: "It depends on the hotel. Many allow it quietly and some do not, so ask when you book rather than at check-in." },
      { q: "Are there bars in Gulmarg?", a: "A few larger hotels have licensed bars, busiest in the ski season. Confirm with the hotel, because licences and opening change by season." },
      { q: "Is beer available in Pahalgam?", a: "Do not count on it. Licensed sale is concentrated in Srinagar, so assume Pahalgam has none." },
      { q: "Are there dry days in Kashmir?", a: "Yes. Licensed shops close on the dry days the excise department notifies, which usually include 26 January, 15 August and 2 October." },
      { q: "Can I drink on a houseboat on Dal Lake?", a: "Only if the owner agrees. Many houseboats are family homes and do not allow alcohol on board." },
    ],
  },
  {
    slug: "emergency-numbers-kashmir-tourists",
    title: "Emergency Numbers in Kashmir for Tourists: Police, Ambulance, Tourist Police",
    description:
      "Dial 112 for any emergency in Kashmir. Save the tourist police, traffic control and tourist helpline numbers, plus the main hospitals and what to do in snow.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    checked: D,
    intro:
      "In any emergency in Kashmir, dial 112. It reaches police, fire and medical help. For cheating, overcharging or harassment, call the Tourist Police at the Tourist Reception Centre in Srinagar on 0194-2477224. The national tourist helpline is 1363, free and open 24 hours. Save these before you land, because an out-of-state prepaid SIM does not work in Kashmir and hill roads have gaps in signal.",
    keyFacts: [
      { label: "Any emergency", value: "112" },
      { label: "Tourist Police, Srinagar", value: "0194-2477224 (Tourist Reception Centre, open 24 hours)" },
      { label: "Tourist helpline, India", value: "1363 or 1800-11-1363, 24 hours, several languages" },
      { label: "Road status, Srinagar", value: "Traffic Control Unit 0194-2450022" },
      { label: "Road status, Ramban", value: "Traffic Control Unit 9419993745" },
      { label: "Online or UPI fraud", value: "1930" },
      { label: "Women's helpline", value: "181" },
    ],
    sources: [
      { label: "J&K Police: safety tips for tourists", url: "https://www.jkpolice.gov.in/Safety-Tips-for-Tourists" },
      { label: "Bandipora district: helpline for tourists (Gurez and Wular)", url: "https://bandipore.nic.in/helpline-for-tourists-2/" },
    ],
    sections: [
      {
        h: "Which number should you call first?",
        list: [
          "Accident, fire, crime or a medical emergency: 112.",
          "Ambulance directly: 102 or 108.",
          "Cheated, overcharged or harassed by a trader, driver or tout: Tourist Police, 0194-2477224.",
          "Money lost in an online booking or UPI fraud: 1930 at once, then your bank.",
          "Road closed or unsure about a pass: the Traffic Control Unit for that stretch.",
          "Lost, or need information in your language: 1363.",
        ],
      },
      {
        h: "What does the Tourist Police do?",
        p: [
          "J&K Police posts a special tourist force at the main sights to stop visitors being cheated or harassed. It is headed by a police officer who also serves as Deputy Director Tourism (Enforcement) at the Tourist Reception Centre in Srinagar. Under the J&K Registration of Tourist Trade Act, some tourism officers can fine a registered business for cheating, overcharging, pestering or touting, so a complaint made while you are still in the valley can bring a result.",
        ],
      },
      {
        h: "How do you make a complaint that works?",
        list: [
          "Note the business name, the person's name, the vehicle or shop number and the time.",
          "Keep the bill, the payment screenshot and any messages. Ask for a written receipt if you have none.",
          "Say what you want: a refund, the agreed room or the correct fare.",
          "Complain the same day. It is far harder to act once you have flown home.",
        ],
      },
      {
        h: "Which hospitals do visitors use?",
        list: [
          "SKIMS, Soura, Srinagar: the main referral hospital for serious and complex cases.",
          "SMHS Hospital, Karan Nagar, Srinagar: the big general hospital in the city centre.",
          "Gulmarg, Pahalgam and Sonamarg: small local health centres for first aid. Serious cases are moved to Srinagar.",
          "Leaving the valley: carry prescriptions and discharge papers, since airlines may ask for a fitness note.",
        ],
      },
      {
        h: "What to do if your car is stuck in snow",
        p: [
          "Stay with the vehicle unless you can see shelter close by. Put on every warm layer before you feel cold. Clear snow from the exhaust pipe before running the engine for heat, because a blocked pipe pushes carbon monoxide into the cabin, and keep a window slightly open. Tell 112 the last village or checkpost you passed. Do not try to walk over a pass, and do not follow another car round a police barrier.",
        ],
      },
      {
        h: "What to do in an avalanche warning",
        p: [
          "The disaster management authority issues avalanche warnings by district and height after heavy snow, most often for Kupwara, Bandipora, Baramulla and Ganderbal. Take them literally. Stay inside the marked ski area at Gulmarg, keep off steep open slopes, and skip Sonamarg and Gurez for that day. The ski patrol closes the upper gondola area when the risk is high.",
        ],
      },
      {
        h: "What if you fall ill from height?",
        p: [
          "Srinagar is at about 1,585 m and Gulmarg at about 2,650 m, and few people feel anything there. The top gondola station is close to 4,000 m, where headache, nausea and breathlessness can start within an hour. Go down straight away if you feel unwell. People with heart or lung disease, and anyone in late pregnancy, should ask a doctor before going to the second phase.",
        ],
      },
      {
        h: "Before you travel: a five-minute safety list",
        list: [
          "Phone: carry a postpaid SIM, or buy a local prepaid one with your ID on arrival.",
          "Paper: write down the hotel address, your driver's number and one family contact.",
          "Medicine: bring the full course plus three spare days, with the prescription.",
          "Plan: share your day's route with the hotel before driving to Gurez or over any pass.",
          "Insurance: check that it covers winter sports and trip delay if you plan to ski.",
        ],
      },
      {
        h: "What if you lose your phone, wallet or passport?",
        list: [
          "Phone: block the SIM through your operator, then report the handset on the government's Sanchar Saathi portal.",
          "Bank cards: call your bank first, then file a police report for the claim.",
          "Aadhaar or licence: a digital copy in DigiLocker is accepted at airports and most hotels.",
          "Passport: file a police report, then contact your embassy in New Delhi. You will need the report and photos for an emergency travel document.",
          "Houseboat or cab: call the owner or driver before anything else. Most lost items are simply left on a seat.",
        ],
      },
      {
        h: "Travelling with children or older parents",
        p: [
          "Write your phone number on a card in each child's pocket, and agree on a meeting point at busy places such as the Gondola base and the Tulip Garden. Older travellers should carry a one-page note with their conditions, medicines and doctor's number. In snow, slips cause more injuries than anything else, so hire boots with grip and take a hand on slopes and shikara steps.",
        ],
      },
    ],
    faqs: [
      { q: "Does 112 work in Kashmir?", a: "Yes. 112 is the single emergency number across India, including Jammu and Kashmir, and works from any phone with a signal." },
      { q: "What is the tourist police number in Srinagar?", a: "0194-2477224, at the Tourist Reception Centre in Srinagar. J&K Police lists the tourist police station there as open 24 hours." },
      { q: "Who do I call if a taxi overcharges me in Kashmir?", a: "Call the Tourist Police on 0194-2477224 with the vehicle number and proof of payment. Complain the same day if you can." },
      { q: "Is there a hospital in Gulmarg?", a: "There is a small health centre for first aid and minor injuries. Serious cases go to Srinagar, about two hours away in good conditions." },
      { q: "Who can tell me if the road to Gurez is open?", a: "The Bandipora District Control Room on 01957-225322 handles queries for Gurez, Tulail and Wular. The road over Razdan closes after snow." },
    ],
  },
  {
    slug: "kashmir-tourist-scams",
    title: "Kashmir Tourist Scams: What Goes Wrong and How to Check an Agent",
    description:
      "The common Kashmir tourist scams, from fake Gondola tickets to swapped hotels, with official complaint figures and seven checks before you pay an advance.",
    category: "Planning",
    destination: "kashmir",
    date: D,
    checked: D,
    intro:
      "Most Kashmir trips go smoothly, and serious fraud is rare. J&K's tourism enforcement wing received 241 complaints between 1 January and 1 October 2026, against about 15.6 lakh visitors. The usual problems are a hotel or houseboat that is not the one you were shown, fake Gondola tickets, inflated fares for ponies and local cabs, and fake booking pages. You avoid nearly all of them by checking the agent's registration and paying only part of the money in advance.",
    keyFacts: [
      { label: "Complaints, Jan to 1 Oct 2026", value: "241 received, 140 settled, 101 pending" },
      { label: "Refunds arranged", value: "Rs 36.43 lakh returned to tourists" },
      { label: "Fines on businesses", value: "Rs 16.96 lakh" },
      { label: "Visitors in that period", value: "15,45,347 Indian and 16,020 foreign" },
      { label: "Where to complain", value: "Tourist Police, Srinagar: 0194-2477224" },
      { label: "Online fraud", value: "1930" },
    ],
    sources: [
      { label: "Kashmir Observer: 241 tourist complaints, 3 October 2026", url: "https://kashmirobserver.net/2026/10/03/jk-receives-241-tourist-complaints-%E2%82%B953-lakh-fines-refunds/" },
      { label: "J&K Police: safety tips for tourists", url: "https://www.jkpolice.gov.in/Safety-Tips-for-Tourists" },
    ],
    sections: [
      {
        h: "Which scams are most common in Kashmir?",
        list: [
          "Swapped stay: photos show one houseboat or hotel, and you are taken to a poorer one. Get the exact name in writing and phone the property yourself.",
          "The closed hotel story: someone at the airport says your hotel is shut or unsafe and offers another. Call your hotel before going anywhere.",
          "Fake Gondola tickets: edited PDFs or resold bookings that fail at the gate. Tickets are sold online by the J&K Cable Car Corporation only.",
          "Pony and sledge fares: a low price at the start and a higher one at the far end. Agree the full return fare and the stops first.",
          "Pashmina that is not pashmina: machine-made or blended shawls at pure prices. Buy with a bill that states the fibre.",
          "Cloned booking pages: a copy of a real brand taking payment to a personal account. Type the address yourself and check the account name.",
        ],
      },
      {
        h: "How do you check a Kashmir travel agent before paying?",
        p: ["Use these seven checks on every agent you compare. An honest one will answer all of them without fuss."],
        list: [
          "Registration: ask for the J&K Tourism registration number and a photo of the certificate, and match the name on it.",
          "Tax number: look up the GST number on the government GST portal and compare the legal name.",
          "Account name: pay a business account in the same name, never a personal UPI number.",
          "Written quote: it should name each hotel, the room type, the vehicle, meals and what is not included.",
          "Call the hotel: confirm that your dates are held under your name.",
          "Reviews: read the three-star ones. They describe what actually goes wrong.",
          "Video call: ask to see the office or the houseboat live.",
        ],
      },
      {
        h: "How much advance is reasonable?",
        p: [
          "A part payment to hold rooms is normal, because hotels ask agents for the same. Paying everything weeks ahead to someone you have not checked is not. Ask for a receipt that states the amount, the balance, when it is due and what comes back if you cancel. Peak dates such as Christmas, New Year and tulip season usually need a larger part, since many hotels will not refund those nights.",
        ],
      },
      {
        h: "Is a very cheap Kashmir package a scam?",
        p: [
          "Usually it is not a scam but a list of missing things. The common gaps are heating, dinner, the local union cab in Pahalgam, a chain-fitted vehicle for Gulmarg and the houseboat category. Ask for the same inclusions in writing from two or three agents and the low price often stops being low. Treat it as a warning only when the seller refuses to name the hotels.",
        ],
      },
      {
        h: "Union cabs are not a scam",
        p: [
          "Many visitors feel cheated when their Srinagar cab stops in Pahalgam and a local taxi has to be hired for Aru or Betaab Valley. This is a long-standing union rule, and no agent can get round it. The rates are displayed at the taxi stand. A good quote tells you about it before you travel. The same applies beyond Sonamarg town, and to ponies at Gulmarg and Pahalgam, where posted rates exist.",
        ],
      },
      {
        h: "How to shop without being cheated",
        list: [
          "Carpets: scan the QR label, then check that the size, knots and design on screen match the carpet. Forged labels have been found.",
          "Pashmina: look for the government GI label. Very thin and very cheap do not go together.",
          "Saffron: buy sealed packs with the GI mark. Loose threads that turn water red at once are dyed.",
          "Dry fruit: compare two shops and taste before weighing.",
          "Driver's favourite shop: you are free to say no. Commission is often built into the price there.",
        ],
      },
      {
        h: "What to do if you have been cheated",
        p: [
          "Stay calm and collect proof: names, vehicle or shop number, bill, screenshots. Ask once, politely, for the problem to be put right. If it is not, call the Tourist Police while you are still in Kashmir. For online fraud ring 1930 immediately, because banks can sometimes freeze the money in the first hours. The figures above show that complaints do bring refunds.",
        ],
      },
    ],
    faqs: [
      { q: "How can I book a Kashmir package online safely?", a: "Verify the agent's J&K Tourism registration, pay only a business account, and have every hotel named in writing before you send an advance." },
      { q: "How do I verify a J&K Tourism registration number?", a: "Ask for the certificate, match the business name, and confirm it with the Tourist Reception Centre in Srinagar if anything looks wrong." },
      { q: "Can I buy Gulmarg Gondola tickets from an agent?", a: "Tickets are issued online by the J&K Cable Car Corporation against your ID. An agent can help you book, but refuse any ticket that is not in your own name." },
      { q: "Are Kashmiri shopkeepers pushy?", a: "Some are persistent, especially on Dal Lake and in tourist markets. A friendly but firm no is understood, and you owe nobody a purchase for a cup of kahwa." },
      { q: "Do tourists in Kashmir get refunds after complaining?", a: "Some do. The enforcement wing reported arranging Rs 36.43 lakh in refunds between 1 January and 1 October 2026." },
    ],
  },
];
