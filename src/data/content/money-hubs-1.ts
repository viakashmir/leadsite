import type { GuideContent } from "@/lib/locations";

// Package-page copy for the highest-volume destination money pages that were
// thin (2026-12-11 keyword gap study against Kesari, Tripmore and others):
// Lakshadweep, Goa, Bali, Dubai, Bhutan and Ladakh. Facts only; fees, fares
// and timetables point to the official source; no em dashes.

export const MONEY_HUBS_1: Record<string, GuideContent> = {
  lakshadweep: {
    packages: {
      intro:
        "A Lakshadweep tour package takes you to India's coral islands in the Arabian Sea, about 200 to 440 km off the Kerala coast. Of its 36 islands, only a few are open to tourists, and every visitor, Indian or foreign, needs an entry permit issued by the Lakshadweep administration. Packages therefore bundle the parts you cannot arrange casually: the permit, a flight from Kochi to Agatti or a passenger ship from Kochi, island transfers, and stays on Agatti, Bangaram, Kadmat, Kavaratti, Thinnakara or Minicoy.\n\nMost Lakshadweep packages run 4 to 7 nights. Lagoons with clear, shallow water, snorkelling and scuba diving over coral, kayaking, glass-bottom boat rides and quiet white-sand beaches are the reason to go. It is not a nightlife destination: alcohol is not served on most islands, there are few shops, and mobile and internet coverage, though better since the undersea cable reached the islands in 2024, is limited.\n\nThe packages here come from verified travel agents. Share your dates, which islands interest you and how many people are travelling, and up to 3 agents send customised quotes with the permit, transport and stays spelled out.",
      blocks: [
        {
          heading: "Which Lakshadweep islands can tourists visit?",
          items: [
            "Agatti: the only airport, a long lagoon and the easiest island to stay on; most packages start here.",
            "Bangaram: an uninhabited island with a resort and some of the clearest lagoon water; reached by boat from Agatti.",
            "Thinnakara: a small island near Bangaram with tented stays.",
            "Kadmat: a long, narrow island with a dive centre and water sports on its lagoon side.",
            "Kavaratti: the capital, with mosques, a marine aquarium and a lagoon for kayaking and glass-bottom boats.",
            "Minicoy: the southernmost island, with its own language (Mahl), a tall lighthouse and tuna-fishing culture.",
            "Island access for foreign nationals is more limited than for Indians; agents confirm which islands are open on your passport.",
          ],
        },
        {
          heading: "How to reach Lakshadweep",
          body: "By air, flights run from Kochi to Agatti, taking about an hour and a half; boats or a short transfer then take you to your island. By sea, passenger ships of the Lakshadweep administration sail from Kochi and take roughly 14 to 20 hours depending on the route and the island. Ship tickets are released on the administration's official booking portal and sell out quickly in season; agents book them as part of a package. The SPORTS tourism society also runs cruise-style packages that sleep on board and visit islands by day.",
        },
        {
          heading: "The Lakshadweep entry permit",
          items: [
            "Every visitor who is not a resident needs an entry permit, including Indian citizens.",
            "Permits are issued by the Lakshadweep administration through its online permit system; your agent or the resort applies with your ID and booking.",
            "Indians need a government photo ID and, usually, a police clearance certificate; foreigners need a passport, an Indian visa and a restricted area permit.",
            "Apply well ahead of travel, and carry printed copies; they are checked at Kochi and on arrival.",
            "Check the current list of documents on the administration's official site before booking.",
          ],
        },
        {
          heading: "Best time to go to Lakshadweep",
          items: [
            "October to mid-May: calm seas, good visibility and regular ships and flights; the main season.",
            "December to February: the most comfortable weather, around 24 to 30°C, and the busiest weeks.",
            "March to May: warmer and very clear water; good for diving.",
            "Late May to September: the south-west monsoon makes the sea rough; ship services are reduced and water sports often stop.",
          ],
        },
        {
          heading: "What a Lakshadweep package usually includes",
          items: [
            "Entry permit processing.",
            "Kochi to Agatti flights or ship passage, and boat transfers between islands.",
            "Stays in resorts, cottages or tents, usually with all meals because there are few restaurants.",
            "Some water activities such as kayaking or a glass-bottom boat; scuba dives are usually priced separately.",
            "Not included as a rule: Kochi hotels before or after, and flights from your city to Kochi.",
          ],
        },
        {
          heading: "Things to do in Lakshadweep",
          items: [
            "Snorkelling over the coral in the lagoons of Agatti, Bangaram and Kadmat.",
            "Scuba diving with certified dive centres on Kadmat, Bangaram, Agatti and Kavaratti; beginners can take a try dive.",
            "Kayaking, paddle boarding and glass-bottom boat rides on the lagoons.",
            "Sunset at the sandbars and walks around the smaller islands.",
            "The marine aquarium at Kavaratti and the lighthouse at Minicoy.",
          ],
        },
        {
          heading: "Tips before you book",
          items: [
            "Book early for December and January: rooms on each island are few.",
            "Keep a buffer day in Kochi: ships and flights can change with the weather.",
            "Carry cash: ATMs are few and card machines are not everywhere.",
            "Respect local rules: the islands are conservative, dress modestly away from resort beaches, and do not touch or take coral or shells.",
            "Use reef-safe sunscreen and a refillable bottle; plastic is restricted.",
          ],
        },
      ],
      itineraries: [
        {
          title: "5-day Lakshadweep itinerary (Agatti and Bangaram)",
          days: [
            "Fly Kochi to Agatti; check in and walk the lagoon at sunset.",
            "Agatti: snorkelling and a glass-bottom boat ride; a try dive for beginners.",
            "Boat to Bangaram: lagoon swim, kayaking and the beach.",
            "Bangaram and Thinnakara: a day trip to the sandbars and snorkelling.",
            "Return to Agatti and fly back to Kochi.",
          ],
        },
        {
          title: "7-day Lakshadweep itinerary (Agatti, Kadmat and Kavaratti)",
          days: [
            "Fly to Agatti; settle in.",
            "Agatti lagoon: snorkelling and kayaking.",
            "Transfer to Kadmat; afternoon on the beach.",
            "Kadmat: scuba diving or a snorkelling trip to the reef.",
            "Transfer to Kavaratti; visit the marine aquarium and the town.",
            "Kavaratti lagoon: glass-bottom boat and paddle boarding.",
            "Return via Agatti to Kochi.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a permit for Lakshadweep?", a: "Yes. Every visitor who is not a resident, including Indian citizens, needs an entry permit from the Lakshadweep administration. Agents and resorts apply for it with your ID and booking." },
        { q: "How do I reach Lakshadweep?", a: "Fly from Kochi to Agatti, about an hour and a half, or take a passenger ship from Kochi, about 14 to 20 hours. Ship tickets are sold on the administration's official portal." },
        { q: "How many days are enough for Lakshadweep?", a: "Four to five nights covers Agatti and Bangaram. Six or seven nights lets you add Kadmat or Kavaratti." },
        { q: "What is the best time to visit Lakshadweep?", a: "October to mid-May, when the sea is calm. December to February has the most comfortable weather; the monsoon months make the sea rough." },
        { q: "Can I do scuba diving in Lakshadweep without experience?", a: "Yes. Certified dive centres offer try dives for beginners in shallow water with an instructor. A medical form is required." },
        { q: "Is alcohol available in Lakshadweep?", a: "Alcohol is not served on most islands. Ask your agent about the rules at your resort before you travel." },
        { q: "Can foreigners visit Lakshadweep?", a: "Yes, but only some islands are open to foreign nationals, and they need a restricted area permit in addition to an Indian visa." },
        { q: "Do mobile phones work in Lakshadweep?", a: "Coverage is limited to some networks on the inhabited islands. Internet improved after the undersea cable arrived in 2024 but can still be slow." },
        { q: "Which is better, Lakshadweep or Andaman?", a: "Lakshadweep is smaller and quieter, with lagoons and very clear water but fewer stays. Andaman has more islands, history and options for every budget." },
        { q: "Is Lakshadweep good for a honeymoon?", a: "Yes, for couples who want quiet beaches and water sports rather than nightlife. Bangaram and Agatti are the usual choices." },
        { q: "Is food included in Lakshadweep packages?", a: "Usually all meals are included, because restaurants are few. Food is mostly seafood, coconut-based island cooking and simple vegetarian dishes." },
        { q: "How do I book a Lakshadweep package here?", a: "Share your dates and preferences through the form. Up to 3 verified agents send customised quotes covering the permit, transport and stays, and you book with the one you choose." },
      ],
    },
  },

  goa: {
    packages: {
      intro:
        "A Goa tour package usually covers 3 to 5 nights split between the busy beaches of North Goa and the quieter coast of South Goa, with airport transfers, a hotel or resort, breakfast, and sightseeing such as the Old Goa churches, Fort Aguada, Fontainhas in Panaji and a Mandovi river cruise. Goa has two airports, Dabolim in the south and Manohar International at Mopa in the north, and main railway stations at Madgaon, Thivim and Karmali, so the right base depends on how you arrive.\n\nNovember to February is the main season: dry, sunny and lively, with the busiest weeks around Christmas and New Year. The monsoon, June to September, turns Goa green and quiet, with lower prices, but many beach shacks close and the sea is unsafe for swimming. Families tend to prefer South Goa or Candolim; groups of friends usually stay near Baga, Calangute or Anjuna; couples often choose Morjim, Ashwem or Palolem.\n\nThe packages here come from verified travel agents. Share your dates, group and budget, and up to 3 agents send customised quotes that you can compare and change.",
      blocks: [
        {
          heading: "North Goa or South Goa: which is right for you?",
          items: [
            "North Goa (Baga, Calangute, Candolim, Anjuna, Vagator): busy beaches, water sports, markets, cafes and nightlife.",
            "Further north (Morjim, Ashwem, Mandrem, Arambol): calmer beaches, beach huts and yoga.",
            "South Goa (Colva, Benaulim, Varca, Cavelossim, Palolem, Agonda): cleaner, quieter beaches and larger resorts; better for families and couples.",
            "Panaji and Old Goa: heritage, churches, Fontainhas and river cruises; easy from either side.",
            "Many packages split the stay: two nights north, two nights south.",
          ],
        },
        {
          heading: "Top things to do in Goa",
          items: [
            "Old Goa: the Basilica of Bom Jesus and Se Cathedral, part of a UNESCO World Heritage site.",
            "Fort Aguada, Chapora Fort and Reis Magos Fort for sea views.",
            "Fontainhas, Panaji's Latin quarter of coloured houses, and the Immaculate Conception church.",
            "Water sports at Baga and Calangute: parasailing, jet ski and banana rides.",
            "Dolphin trips from Sinquerim or Palolem, and a Mandovi sunset cruise.",
            "Spice plantations around Ponda, and Dudhsagar falls outside the monsoon.",
            "Anjuna flea market on Wednesdays in season, and Arpora's Saturday night market.",
            "Divar and Chorao islands by ferry; the Salim Ali bird sanctuary on Chorao.",
          ],
        },
        {
          heading: "Renting a bike or scooter in Goa",
          body: "Two-wheelers are the most popular way to get around Goa. Rent only from operators whose bikes carry yellow-on-black commercial number plates: renting out privately registered (white plate) vehicles is not allowed, and the police check. Carry your driving licence, wear a helmet (it is compulsory for rider and pillion), inspect and photograph the bike for scratches before you ride, and agree the deposit, fuel and return time in writing. Avoid riding after drinking: checks are frequent, especially in North Goa.",
        },
        {
          heading: "Best time to visit Goa",
          items: [
            "November to February: dry and sunny, 20 to 32°C; the peak season, with Christmas and New Year the busiest.",
            "March to May: hot and humid but quieter and better value; the sea is still calm.",
            "June to September: monsoon; green, quiet and cheap, but the sea is rough and many shacks close.",
            "October: post-monsoon, green and shoulder-season prices.",
            "Goa Carnival, usually in February, and Shigmo in March are colourful festivals to plan around.",
          ],
        },
        {
          heading: "What a Goa package usually includes",
          items: [
            "Hotel or resort stay with breakfast; some include dinner.",
            "Airport or station transfers by private car.",
            "One North Goa and one South Goa sightseeing day by car.",
            "Optional add-ons: a river cruise, water sports, a dolphin trip, a spice plantation tour.",
            "Usually not included: flights or trains, water sport tickets, entry fees and scooter rental.",
          ],
        },
        {
          heading: "Goa for families, couples and friends",
          items: [
            "Families: a South Goa resort with a pool, calm beaches such as Benaulim or Cavelossim, and a day in Old Goa.",
            "Couples: Morjim, Ashwem or Palolem huts, a sunset cruise, and a candlelight dinner on the beach.",
            "Friends: Baga, Calangute or Anjuna for water sports, markets and nightlife; rent scooters.",
            "Senior travellers: a central base such as Candolim or Panaji, and car sightseeing instead of scooters.",
          ],
        },
      ],
      itineraries: [
        {
          title: "4-day Goa itinerary",
          days: [
            "Arrive; check in at North Goa and spend the evening at Baga or Calangute.",
            "North Goa: Fort Aguada, Candolim, Anjuna and Vagator, with sunset at Chapora Fort.",
            "Old Goa churches, Fontainhas in Panaji and a Mandovi sunset cruise.",
            "South Goa beaches such as Colva or Palolem, then depart.",
          ],
        },
        {
          title: "6-day Goa itinerary (north and south)",
          days: [
            "Arrive in North Goa; beach evening.",
            "Water sports at Baga, then Anjuna and Vagator.",
            "Spice plantation in Ponda and Dudhsagar falls (outside the monsoon).",
            "Move to South Goa via Old Goa and Panaji.",
            "South Goa: Palolem, Agonda and Cabo de Rama fort.",
            "Morning dolphin trip and departure.",
          ],
        },
      ],
      faqs: [
        { q: "How many days are enough for Goa?", a: "Three to four nights covers North Goa, Old Goa and one South Goa beach. Five or six nights lets you stay on both sides at a relaxed pace." },
        { q: "Which is better for a first trip, North or South Goa?", a: "North Goa for activity and nightlife, South Goa for quieter beaches and resorts. Many first-time visitors split the stay between the two." },
        { q: "Which airport should I fly into for Goa?", a: "Mopa (Manohar International) is closer to North Goa; Dabolim is closer to South Goa and Panaji. Book the hotel and airport together." },
        { q: "Is it legal to rent a scooter in Goa?", a: "Yes, from operators with yellow-on-black commercial plates. Carry your licence and wear a helmet; renting private white-plate vehicles is not allowed." },
        { q: "What is the best month to visit Goa?", a: "November to February for the best weather. December is the busiest and costliest; November and February are better value." },
        { q: "Is Goa good in the monsoon?", a: "It is green, quiet and cheaper, but the sea is rough and unsafe for swimming, and many beach shacks close. It suits travellers who want resorts, food and nature." },
        { q: "Is Goa good for a family trip?", a: "Yes. South Goa resorts with pools, calm beaches, Old Goa and dolphin trips suit families well." },
        { q: "What should I not miss in Goa?", a: "Old Goa's churches, Fontainhas in Panaji, a North Goa fort at sunset, a South Goa beach such as Palolem, and Goan food such as fish curry rice and bebinca." },
        { q: "Are water sports included in Goa packages?", a: "Usually not. They are paid at the beach; agree the price and check life jackets before you start." },
        { q: "Is Goa safe for solo women travellers?", a: "Goa is popular with solo women. Stay in well-reviewed places, avoid isolated beaches at night, and use registered taxis or app cabs." },
        { q: "How do I book a Goa package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Goa quotes, and you book directly with the one you choose." },
      ],
    },
  },

  bali: {
    packages: {
      intro:
        "A Bali tour package usually covers 5 to 7 nights split between the beach areas of the south (Kuta, Seminyak, Nusa Dua, Jimbaran or Uluwatu) and Ubud in the hills, with airport transfers, hotels or villas with breakfast, and guided days such as the Kintamani volcano view, the Tegallalang rice terraces, Tanah Lot and Uluwatu temples, and an island trip to Nusa Penida.\n\nIndian passport holders can get a visa on arrival or an e-visa on arrival for Indonesia, and every foreign visitor to Bali also pays a tourist levy online through the official Love Bali system; check current rules and amounts on the official sites before you travel. The dry season, April to October, is the best time; November to March is wetter but greener and cheaper. Nyepi, the Balinese day of silence in March, closes the island and the airport for a full day.\n\nThe packages here come from verified travel agents. Share your dates and preferences, such as a private pool villa or a family hotel, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Where to stay in Bali",
          items: [
            "Seminyak and Canggu: beach clubs, cafes and shopping; popular with couples and friends.",
            "Kuta and Legian: busy, close to the airport and good value.",
            "Nusa Dua: large resorts on calm beaches; the best choice for families.",
            "Jimbaran and Uluwatu: seafood dinners on the beach, cliffs and surf.",
            "Ubud: rice terraces, jungle villas, temples and art; the cultural heart of Bali.",
            "A split stay of 3 nights in the south and 2 or 3 in Ubud works for most trips.",
          ],
        },
        {
          heading: "Top things to do in Bali",
          items: [
            "Uluwatu temple on its cliff, with the Kecak fire dance at sunset.",
            "Tanah Lot sea temple at sunset.",
            "Tegallalang rice terraces and the Ubud Monkey Forest.",
            "Kintamani view of Mount Batur and its lake, or a pre-dawn trek up Batur for sunrise.",
            "A day trip to Nusa Penida for Kelingking beach and Crystal Bay.",
            "Water sports at Tanjung Benoa, and white-water rafting on the Ayung river.",
            "Tirta Empul's holy spring and the Handara gate in the north.",
          ],
        },
        {
          heading: "Visa and entry for Indians",
          items: [
            "Indian passport holders can take a visa on arrival or apply for an e-visa on arrival online before travelling.",
            "Passports need at least six months' validity.",
            "Every foreign visitor to Bali pays a tourist levy, payable online through the official Love Bali site or on arrival.",
            "Indonesia uses an electronic customs declaration; fill it in before landing.",
            "Rules and amounts change: confirm on the official Indonesian immigration site before booking.",
          ],
        },
        {
          heading: "Best time to visit Bali",
          items: [
            "April to October: dry season; the best weather for beaches and treks, busiest in July and August.",
            "November to March: wet season, with short heavy showers; greener, quieter and better value.",
            "Nyepi, the Day of Silence in March: the whole island, including the airport, shuts down for 24 hours.",
            "Galungan and Kuningan festivals: temples and streets decorated with tall bamboo penjor.",
          ],
        },
        {
          heading: "Bali for honeymooners and families",
          items: [
            "Honeymoon: a private pool villa in Ubud or Seminyak, a floating breakfast, a couples' spa and a Jimbaran beach dinner.",
            "Families: a Nusa Dua or Sanur resort, water sports at Tanjung Benoa, the Bali Safari park and gentle rafting.",
            "Vegetarian travellers: Indian and vegetarian food is easy to find in Kuta, Seminyak and Ubud.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Bali itinerary",
          days: [
            "Arrive in Bali; check in at Kuta or Seminyak.",
            "Tanjung Benoa water sports and Uluwatu temple with the Kecak dance at sunset.",
            "Day trip to Nusa Penida: Kelingking beach and Crystal Bay.",
            "Tanah Lot sea temple, then on to Ubud; evening in Ubud town.",
            "Tegallalang terraces, Tirta Empul, the Kintamani view of Mount Batur and the Ubud Monkey Forest.",
            "Transfer to the airport.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a visa for Bali?", a: "Indian passport holders can get a visa on arrival or an e-visa on arrival for Indonesia. Check current rules on the official Indonesian immigration site." },
        { q: "What is the Bali tourist levy?", a: "A levy charged to every foreign visitor to Bali, payable online through the official Love Bali system or on arrival." },
        { q: "How many days are enough for Bali?", a: "Five to six nights covers the south and Ubud. Add a night for Nusa Penida or the Gili islands." },
        { q: "What is the best month to visit Bali?", a: "April to October, the dry season. May, June and September have good weather with fewer crowds than July and August." },
        { q: "Is Bali good for a honeymoon?", a: "Yes. Private pool villas, sunsets at Uluwatu and Tanah Lot, and Ubud's rice terraces make it one of the most popular honeymoon destinations for Indians." },
        { q: "Is Bali good for families with children?", a: "Yes. Nusa Dua and Sanur have calm beaches and family resorts; water sports, the safari park and rafting suit children." },
        { q: "Is vegetarian food available in Bali?", a: "Yes. Vegetarian and Indian restaurants are common in Kuta, Seminyak and Ubud." },
        { q: "What happens on Nyepi in Bali?", a: "On the Day of Silence in March, the island shuts down for 24 hours, including the airport. Visitors stay in their hotels." },
        { q: "Is Nusa Penida worth a day trip?", a: "Yes, for Kelingking beach and the snorkelling at Crystal Bay. The boat ride can be rough; avoid it if you get seasick." },
        { q: "How do I book a Bali package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Bali quotes, and you book with the one you choose." },
      ],
    },
  },

  dubai: {
    packages: {
      intro:
        "A Dubai tour package usually covers 4 to 6 nights with a hotel, the UAE tourist visa, airport transfers and the city's headline experiences: the Burj Khalifa observation deck, a desert safari with a barbecue dinner, a dhow cruise at Dubai Marina or the Creek, the Dubai Mall and its aquarium, the Dubai Frame and Miracle Garden, and a day trip to Abu Dhabi for the Sheikh Zayed Grand Mosque and the Yas Island theme parks.\n\nNovember to March is the best time, when days are around 20 to 30°C and outdoor attractions such as Global Village and the Miracle Garden are open. Summer, June to September, is very hot, but hotels are much cheaper and indoor attractions and theme parks run all year. Indian passport holders apply for a tourist visa in advance; some, such as holders of valid US visas or UK or EU residence, can get a visa on arrival. Check the current rules with the official UAE immigration portals.\n\nThe packages here come from verified travel agents. Tell them who is travelling and what you want, theme parks for children, shopping, or a desert night, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Top things to do in Dubai",
          items: [
            "Burj Khalifa: the At the Top observation decks on levels 124 to 125 and 148.",
            "Dubai Mall, its aquarium and the Dubai Fountain show in the evening.",
            "Desert safari: dune drive, camel ride, sandboarding and a camp dinner with shows.",
            "Dhow cruise with dinner at Dubai Marina or on Dubai Creek.",
            "Dubai Frame, the Museum of the Future and old Dubai: Al Fahidi, the souks and an abra ride across the Creek.",
            "Palm Jumeirah, Atlantis and Aquaventure waterpark.",
            "Seasonal: Global Village and the Miracle Garden, roughly from October or November to spring.",
          ],
        },
        {
          heading: "Theme parks in Dubai and Abu Dhabi",
          items: [
            "Dubai Parks and Resorts: Motiongate and Legoland Dubai with its water park.",
            "IMG Worlds of Adventure: a large indoor theme park, good in summer.",
            "Ski Dubai at the Mall of the Emirates: indoor snow, penguins and slopes.",
            "Yas Island, Abu Dhabi: Ferrari World, Warner Bros. World, Yas Waterworld and SeaWorld.",
            "Ask for combination passes in your package; they are usually cheaper than single tickets.",
          ],
        },
        {
          heading: "UAE visa for Indians",
          items: [
            "Most Indian passport holders apply for a tourist visa in advance, usually through the airline, a hotel or a travel agent.",
            "Indians with a valid US visa or green card, or a UK or EU residence permit, may be eligible for a visa on arrival.",
            "Passports need at least six months' validity.",
            "Rules change: check the official UAE immigration portals before booking.",
          ],
        },
        {
          heading: "Best time to visit Dubai",
          items: [
            "November to March: pleasant weather, all outdoor attractions open; the peak season.",
            "Dubai Shopping Festival, usually December to January: sales, concerts and fireworks.",
            "April and October: warm, shoulder-season prices.",
            "June to September: very hot, often above 40°C; cheapest hotels, indoor attractions only.",
            "Ramadan: attractions stay open, with shorter hours in some places; eating in public during daytime is discouraged.",
          ],
        },
        {
          heading: "Dubai for families, couples and groups",
          items: [
            "Families: theme parks, the aquarium, Ski Dubai and a hotel near Dubai Marina or Downtown with a pool.",
            "Couples: a dhow dinner cruise, the Burj Khalifa at sunset, a desert dinner, and a beach day at JBR or Palm Jumeirah.",
            "Groups: shopping at Deira's gold and spice souks, the desert safari, and a day in Abu Dhabi.",
            "Vegetarian travellers: Indian and vegetarian restaurants are everywhere, especially in Bur Dubai and Karama.",
          ],
        },
      ],
      itineraries: [
        {
          title: "5-day Dubai itinerary",
          days: [
            "Arrive; evening dhow cruise with dinner at the Marina.",
            "City tour: Jumeirah Mosque view, Dubai Frame, old Dubai and the souks; evening at the Burj Khalifa and the Fountain.",
            "Morning free or Miracle Garden; afternoon desert safari with camp dinner.",
            "Abu Dhabi: Sheikh Zayed Grand Mosque and a Yas Island theme park.",
            "Shopping at the Dubai Mall and departure.",
          ],
        },
      ],
      faqs: [
        { q: "How many days are enough for Dubai?", a: "Four to five nights covers the city, a desert safari and a day in Abu Dhabi. Add a day or two for theme parks." },
        { q: "What is the best month to visit Dubai?", a: "November to March, when it is cool enough for the desert and outdoor attractions. December and January are the busiest." },
        { q: "Do Indians need a visa for Dubai?", a: "Most Indians apply for a UAE tourist visa in advance. Holders of valid US visas or UK or EU residence may be eligible for a visa on arrival." },
        { q: "Is a Dubai trip good for families?", a: "Yes. Theme parks, the aquarium, Ski Dubai, beaches and the desert suit all ages, and the city is safe and easy to get around." },
        { q: "Is vegetarian food easy to find in Dubai?", a: "Yes. Indian vegetarian restaurants are common, especially in Bur Dubai and Karama, and hotels offer vegetarian options." },
        { q: "Is Abu Dhabi worth a day trip from Dubai?", a: "Yes, for the Sheikh Zayed Grand Mosque and Yas Island. It is about 1.5 hours by road." },
        { q: "Is the Dubai desert safari safe?", a: "With licensed operators, yes. Dune driving is bumpy, so it is not advised for pregnant travellers, people with back problems or very young children." },
        { q: "What should I wear in Dubai?", a: "Casual summer clothes are fine in malls and beaches. Cover shoulders and knees at mosques and heritage sites; the Grand Mosque provides robes if needed." },
        { q: "Is Global Village open all year?", a: "No. It runs in the cooler months, usually from October to spring. Check its official site for the season dates." },
        { q: "How do I book a Dubai package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Dubai quotes, and you book with the one you choose." },
      ],
    },
  },

  bhutan: {
    packages: {
      intro:
        "A Bhutan tour package usually covers 5 to 8 nights across Paro, Thimphu and Punakha, with the hike to Paro Taktsang (the Tiger's Nest monastery), the Dochula pass with its 108 chortens, Punakha Dzong at the meeting of two rivers, and Thimphu's giant Buddha Dordenma. Longer trips add the Phobjikha valley or Bumthang.\n\nBhutan charges a Sustainable Development Fee per night of stay. Indian nationals pay a much lower fee, set in rupees, than other foreign visitors, and children get concessions; check the current amounts on the official Department of Tourism site. Indians do not need a visa: they get an entry permit at the border at Phuentsholing or on arrival at Paro airport with a valid passport or voter ID. Many Indian travellers enter by road from Bagdogra or Hasimara through Phuentsholing; others fly to Paro.\n\nThe packages here come from verified travel agents. Share your dates and how you plan to enter, by road or air, and up to 3 agents send customised quotes with the permit, fee and guide included.",
      blocks: [
        {
          heading: "Entry rules for Indian travellers",
          items: [
            "No visa needed: an entry permit is issued at Phuentsholing or Paro airport.",
            "Carry a valid Indian passport or voter ID card; children can use a passport or birth certificate. Aadhaar is not accepted for entry.",
            "The Sustainable Development Fee is charged per night; Indians pay a lower fee in rupees.",
            "The permit lists the districts on your route; agents apply for it with your itinerary and hotel bookings.",
            "Check current rules on the official Department of Tourism site before booking.",
          ],
        },
        {
          heading: "Top places on a Bhutan tour",
          items: [
            "Paro Taktsang (Tiger's Nest): a monastery on a cliff, reached by a 2 to 3 hour uphill hike.",
            "Paro: the Rinpung Dzong and the National Museum.",
            "Thimphu: Buddha Dordenma, the Memorial Chorten, the Tashichho Dzong and the weekend market.",
            "Dochula pass: 108 chortens and, on clear days, Himalayan views.",
            "Punakha: the Punakha Dzong and the suspension bridge.",
            "Phobjikha valley: black-necked cranes in winter.",
            "Chele La pass: the highest motorable pass near Paro, with prayer flags and views.",
          ],
        },
        {
          heading: "Best time to visit Bhutan",
          items: [
            "March to May: spring, rhododendrons and clear days; the Paro festival is usually in spring.",
            "September to November: clear skies and the Thimphu festival; the best mountain views.",
            "December to February: cold, clear and quiet; black-necked cranes in Phobjikha.",
            "June to August: monsoon; green, quieter, with some road delays.",
          ],
        },
        {
          heading: "What a Bhutan package usually includes",
          items: [
            "Entry permit and route permit processing.",
            "Hotels with meals, often all three in smaller towns.",
            "A private car with driver and a licensed Bhutanese guide.",
            "Sustainable Development Fee, if the agent includes it; ask whether it is in the quote.",
            "Not usually included: flights or trains to Bagdogra or Hasimara, and monument entry tickets.",
          ],
        },
        {
          heading: "Tips for travelling in Bhutan",
          items: [
            "Dress modestly for dzongs and temples: long sleeves and long trousers or skirts.",
            "Walk clockwise around chortens and temples.",
            "Tobacco is heavily restricted; carry only a small personal amount with the duty receipt.",
            "Indian rupees are accepted widely, but carry small notes; check current rules on higher-value notes.",
            "Altitude is moderate (Paro about 2,200 m), but take the Tiger's Nest hike slowly.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Bhutan itinerary (from Phuentsholing)",
          days: [
            "Arrive at Phuentsholing from Bagdogra or Hasimara; entry permit formalities.",
            "Drive to Thimphu; evening at the Memorial Chorten.",
            "Thimphu: Buddha Dordenma, Tashichho Dzong and the Folk Heritage Museum.",
            "Punakha via Dochula pass; Punakha Dzong and the suspension bridge.",
            "Paro: Rinpung Dzong, museum and the town.",
            "Tiger's Nest hike; return towards Phuentsholing the next morning.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a visa for Bhutan?", a: "No. Indians get an entry permit at Phuentsholing or Paro airport with a valid passport or voter ID." },
        { q: "Is Aadhaar valid for entering Bhutan?", a: "No. Indians must carry a valid passport or voter ID card." },
        { q: "What is the Sustainable Development Fee in Bhutan?", a: "A per-night fee for visitors. Indians pay a lower fee in rupees than other nationalities, and children get concessions; check current amounts on the official site." },
        { q: "How many days are enough for Bhutan?", a: "Five to six nights covers Paro, Thimphu and Punakha. Add two or three nights for Phobjikha or Bumthang." },
        { q: "How hard is the Tiger's Nest hike?", a: "It is a steady uphill walk of 2 to 3 hours each way. Ponies go part of the way; take it slowly and carry water." },
        { q: "What is the best time to visit Bhutan?", a: "March to May and September to November for clear weather and festivals. Winter is cold but clear." },
        { q: "Can I enter Bhutan by road from India?", a: "Yes, through Phuentsholing, about 3 to 4 hours from Bagdogra airport or nearer from Hasimara railway station." },
        { q: "Is Bhutan good for a family trip?", a: "Yes. It is safe, clean and calm. Keep hikes short for small children and older parents, and plan rest days." },
        { q: "How do I book a Bhutan package here?", a: "Share your dates and entry point. Up to 3 verified agents send customised Bhutan quotes, and you book with the one you choose." },
      ],
    },
  },

  ladakh: {
    packages: {
      intro:
        "A Leh Ladakh tour package usually covers 6 to 8 nights: two nights in Leh to acclimatise, then the Nubra valley over Khardung La, Pangong Tso, and the monasteries of Hemis, Thiksey and Diskit, with a private SUV, hotels or camps, and the area permits arranged by the agent. Longer packages add Tso Moriri, Hanle's dark-sky reserve, Turtuk or Zanskar.\n\nThe main season is June to September, when both roads into Ladakh, from Srinagar over Zoji La and from Manali over Baralacha La, are usually open. Flights to Leh run all year, so winter trips are possible for frozen Pangong, snow leopard tours and the Chadar trek, with temperatures far below freezing. Leh is at about 3,500 m: every itinerary must start with rest, and travellers with heart or lung conditions should check with a doctor.\n\nThe packages here come from verified travel agents. Share your dates, whether you want to fly in or drive, and your group, and up to 3 agents send customised quotes.",
      itineraries: [
        {
          title: "7-day Leh Ladakh itinerary (fly in)",
          days: [
            "Fly to Leh; rest all day to acclimatise.",
            "Leh: Shanti Stupa, Leh Palace and the market; short walks only.",
            "Sham valley: Hall of Fame, Magnetic Hill, Gurudwara Pathar Sahib and the Indus and Zanskar confluence.",
            "Drive to Nubra via Khardung La; Diskit monastery and Hunder dunes.",
            "Nubra to Pangong Tso via the Shyok route; night by the lake.",
            "Back to Leh via Chang La; Thiksey and Hemis monasteries on the way.",
            "Fly out of Leh.",
          ],
        },
      ],
    },
  },
};
