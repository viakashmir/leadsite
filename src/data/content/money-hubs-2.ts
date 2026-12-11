import type { GuideContent } from "@/lib/locations";

// Package-page copy, part 2 of the 2026-12-11 money-hub pass: Kerala,
// Andaman, Japan, Singapore, Thailand, Meghalaya, Nepal and Mauritius.
// Facts only; fees, fares and timetables point to the official source.

export const MONEY_HUBS_2: Record<string, GuideContent> = {
  kerala: {
    packages: {
      intro:
        "A Kerala tour package usually covers 5 to 7 nights along a classic loop: Kochi, the tea hills of Munnar, the spice country and Periyar lake at Thekkady, a night on a houseboat in Alleppey (Alappuzha) or Kumarakom, and a beach at Kovalam, Varkala or Marari. Packages include a private car with driver, hotels with breakfast, and the houseboat with all meals on board.\n\nOctober to March is the best time, with dry, pleasant weather on the coast and cool nights in Munnar. The monsoon, June to September, is beautiful and green and is the traditional season for Ayurveda treatments, with lower prices, though beaches are rough and some activities stop. Kochi and Thiruvananthapuram are the main airports, and Ernakulam and Thiruvananthapuram are the main railway stations.\n\nThe packages here come from verified travel agents. Share your dates, group and the kind of stays you like, from homestays to houseboats with air-conditioned rooms, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "The classic Kerala circuit",
          items: [
            "Kochi: Fort Kochi, the Chinese fishing nets, Mattancherry Palace, the Jewish quarter and a Kathakali show.",
            "Munnar (about 4 hours from Kochi): tea gardens, Eravikulam National Park with its Nilgiri tahr, Mattupetty dam and Top Station.",
            "Thekkady (about 3 hours from Munnar): Periyar lake boat ride, spice plantations, a bamboo-rafting or nature walk.",
            "Alleppey or Kumarakom: an overnight houseboat cruise through the backwaters.",
            "Beaches: Kovalam and Varkala in the south, Marari near Alleppey.",
          ],
        },
        {
          heading: "Kerala houseboats: what to know",
          items: [
            "Houseboats (kettuvallam) cruise from about noon to evening, moor for the night, and return the next morning.",
            "Meals are cooked on board: Kerala fish curry, karimeen, vegetables and appam; vegetarian menus on request.",
            "Choose by bedrooms (one to several) and air conditioning, which usually runs only at night.",
            "Alleppey is busiest; Kumarakom and the quieter canals give a calmer cruise.",
            "Book licensed boats through your agent; check life jackets on board.",
          ],
        },
        {
          heading: "Best time to visit Kerala",
          items: [
            "October to March: the best weather, 23 to 32°C on the coast, cooler in Munnar; peak season around Christmas and New Year.",
            "April and May: hot and humid on the coast; Munnar is pleasant.",
            "June to September: monsoon; lush, quiet and cheaper; the classic season for Ayurveda.",
            "Onam, usually in August or September: Kerala's harvest festival, with boat races and feasts.",
            "Eravikulam National Park usually closes for a few weeks around February and March for the tahr calving season.",
          ],
        },
        {
          heading: "Kerala for honeymooners, families and seniors",
          items: [
            "Honeymoon: a private houseboat with a decorated bedroom, a tea-estate resort in Munnar and a cliff-top stay in Varkala.",
            "Families: Munnar, Thekkady's boat ride and elephant-free nature walks, and a beach resort with a pool.",
            "Senior travellers: fewer hotel changes, shorter drives, and the backwaters and Kochi rather than long hill walks.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Kerala itinerary",
          days: [
            "Arrive in Kochi; Fort Kochi, Chinese fishing nets and a Kathakali show.",
            "Drive to Munnar; waterfalls on the way; tea gardens in the evening.",
            "Munnar: Eravikulam National Park, the tea museum and Mattupetty.",
            "Drive to Thekkady; Periyar boat ride and a spice plantation.",
            "Drive to Alleppey; board the houseboat for a night on the backwaters.",
            "Disembark and drive back to Kochi for departure.",
          ],
        },
      ],
      faqs: [
        { q: "How many days are enough for Kerala?", a: "Five to six nights covers Kochi, Munnar, Thekkady and a houseboat. Add one or two nights for a beach such as Kovalam or Varkala." },
        { q: "What is the best time to visit Kerala?", a: "October to March for the best weather. The monsoon months are green, quiet and the traditional season for Ayurveda." },
        { q: "Is a houseboat night worth it in Kerala?", a: "Yes. A night on the backwaters, with meals cooked on board, is the highlight of most Kerala trips." },
        { q: "Alleppey or Kumarakom for a houseboat?", a: "Alleppey has more boats and routes; Kumarakom is quieter, with resorts on Vembanad lake." },
        { q: "Is Kerala good for a honeymoon?", a: "Yes. Munnar's tea hills, a private houseboat and a beach stay make it one of India's most popular honeymoon destinations." },
        { q: "Which airport is best for a Kerala tour?", a: "Kochi for most circuits; Thiruvananthapuram if you start or end at Kovalam or Varkala." },
        { q: "Can I visit Kerala in the monsoon?", a: "Yes. It is green and quiet with lower prices. Beaches are rough and some trekking stops, but houseboats and Ayurveda continue." },
        { q: "How do I book a Kerala package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Kerala quotes, and you book with the one you choose." },
      ],
    },
  },

  andaman: {
    packages: {
      intro:
        "An Andaman tour package usually covers 5 to 7 nights across Sri Vijaya Puram (formerly Port Blair), Swaraj Dweep (Havelock) and Shaheed Dweep (Neil), with airport transfers, hotels with breakfast, ferry tickets between the islands, and sightseeing such as the Cellular Jail and its sound and light show, Radhanagar beach, Elephant beach and the Bharatpur and Laxmanpur beaches on Neil. Longer trips add Baratang's limestone caves, Ross Island or Diglipur.\n\nOctober to May is the best time, with calm seas for ferries, snorkelling and scuba diving; December to February is the most comfortable and the busiest. The monsoon, June to September, brings rough seas and cancelled ferries. Indian travellers need no permit for the main tourist islands; foreign nationals get a permit on arrival for designated areas.\n\nThe packages here come from verified travel agents. Share your dates and preferences, such as beach resorts on Havelock or a scuba course, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "The main islands on an Andaman trip",
          items: [
            "Sri Vijaya Puram (Port Blair): the Cellular Jail, Corbyn's Cove, Ross Island (Netaji Subhas Chandra Bose Dweep) and North Bay for coral.",
            "Swaraj Dweep (Havelock): Radhanagar beach, Elephant beach for snorkelling, and most dive centres.",
            "Shaheed Dweep (Neil): quiet beaches, the natural rock bridge and cycling.",
            "Baratang: limestone caves and mangrove creeks, a long day trip by road and boat.",
            "Diglipur and Ross and Smith islands: in the far north, for travellers with extra days.",
          ],
        },
        {
          heading: "Ferries between the islands",
          items: [
            "Government ferries and private catamarans connect Sri Vijaya Puram, Havelock and Neil.",
            "Private catamarans are faster and need advance booking in the busy months; agents book them in the package.",
            "Ferries can be cancelled in bad weather; keep a buffer day before your flight home.",
            "Carry ID; it is checked at the jetty.",
          ],
        },
        {
          heading: "Best time to visit Andaman",
          items: [
            "October to May: calm seas and good visibility for snorkelling and diving.",
            "December to February: pleasant 22 to 30°C; the busiest weeks, so book early.",
            "March to May: warmer, very clear water; good for diving.",
            "June to September: monsoon; rough seas and frequent ferry cancellations.",
          ],
        },
        {
          heading: "Water activities in Andaman",
          items: [
            "Scuba diving at Havelock, Neil and North Bay; beginners can take a try dive with an instructor.",
            "Snorkelling at Elephant beach, North Bay and Neil.",
            "Sea walking and glass-bottom boat rides at North Bay and Elephant beach.",
            "Kayaking through mangroves at Havelock, including night kayaking for bioluminescence on some dates.",
            "Choose certified dive centres and check the equipment and safety briefing.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Andaman itinerary",
          days: [
            "Arrive in Sri Vijaya Puram; Cellular Jail and the sound and light show.",
            "Ferry to Havelock; sunset at Radhanagar beach.",
            "Elephant beach for snorkelling, or a scuba try dive.",
            "Ferry to Neil; Laxmanpur beach and the natural rock bridge.",
            "Ferry back; Ross Island and North Bay.",
            "Departure.",
          ],
        },
      ],
      faqs: [
        { q: "How many days are enough for Andaman?", a: "Five to six nights covers Sri Vijaya Puram, Havelock and Neil. Add a night or two for Baratang or Diglipur." },
        { q: "Do Indians need a permit for Andaman?", a: "No permit is needed for the main tourist islands. Some tribal reserves and restricted areas are closed to all visitors." },
        { q: "What is the new name of Port Blair?", a: "Port Blair was renamed Sri Vijaya Puram in 2024. Havelock is Swaraj Dweep and Neil is Shaheed Dweep." },
        { q: "What is the best time to visit Andaman?", a: "October to May, when the sea is calm. December to February has the most pleasant weather." },
        { q: "Can I do scuba diving in Andaman without knowing swimming?", a: "Try dives are offered to non-swimmers in shallow water with an instructor, after a medical form. Ask the dive centre." },
        { q: "Is Andaman good for a honeymoon?", a: "Yes. Beach resorts on Havelock, Radhanagar sunsets and quiet Neil make it a popular honeymoon choice." },
        { q: "How do I book an Andaman package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Andaman quotes, and you book with the one you choose." },
      ],
    },
  },

  japan: {
    packages: {
      intro:
        "A Japan tour package usually covers 7 to 10 nights along the 'golden route': Tokyo, the Mount Fuji area at Kawaguchiko or Hakone, Kyoto, Nara and Osaka, travelling between cities by shinkansen (bullet train). Packages include hotels with breakfast, rail passes or tickets, airport transfers and guided days such as Asakusa and Shibuya in Tokyo, the Fushimi Inari gates and Kinkaku-ji in Kyoto, and the deer park in Nara. Families often add Tokyo Disneyland or Universal Studios Japan in Osaka; longer trips add Hiroshima and Miyajima.\n\nIndian passport holders need a visa for Japan. Applications go through the authorised visa application centres in India, and an online e-visa is available to many Indian applicants; check the current process with the Embassy of Japan in India. Spring, late March to early April, is cherry-blossom season and the busiest; autumn, October to November, brings red maples; winter is the season for Hokkaido snow and the Sapporo Snow Festival.\n\nThe packages here come from verified travel agents. Share your dates, group and interests, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "The golden route: Tokyo to Osaka",
          items: [
            "Tokyo: Asakusa's Senso-ji temple, Shibuya crossing, Shinjuku, teamLab digital art and the Tokyo Skytree.",
            "Mount Fuji: Lake Kawaguchiko or Hakone, with views of Fuji on clear days and a ropeway or lake cruise.",
            "Kyoto: Fushimi Inari's thousands of torii gates, Kinkaku-ji (the Golden Pavilion), Arashiyama bamboo grove and Gion.",
            "Nara: the Great Buddha at Todai-ji and the deer park.",
            "Osaka: Osaka Castle, Dotonbori's food streets and Universal Studios Japan.",
            "Hiroshima and Miyajima: the Peace Memorial and the floating torii gate, as a day trip from Osaka.",
          ],
        },
        {
          heading: "Best time to visit Japan",
          items: [
            "Late March to early April: cherry blossom; the most popular and expensive time.",
            "May: green, pleasant weather; avoid Golden Week (late April to early May), when Japanese travel too.",
            "June to August: rainy season then hot and humid summer, with festivals and fireworks.",
            "October to November: autumn colours and comfortable weather.",
            "December to February: cold, clear winter; skiing and snow festivals in Hokkaido.",
          ],
        },
        {
          heading: "Japan travel tips for Indians",
          items: [
            "Apply for the visa well ahead; check documents with the Embassy of Japan in India.",
            "Vegetarian food takes planning: many dishes use fish stock; use vegetarian restaurant apps and Indian restaurants in big cities.",
            "Carry some cash; many small shops and temples still prefer it.",
            "Use an IC card such as Suica or ICOCA for local trains and buses.",
            "Send big suitcases ahead with luggage forwarding (takkyubin) between hotels.",
          ],
        },
      ],
      itineraries: [
        {
          title: "8-day Japan itinerary",
          days: [
            "Arrive in Tokyo; evening at Shinjuku.",
            "Tokyo: Asakusa, Senso-ji, Skytree and Shibuya.",
            "Day at teamLab and Odaiba, or Tokyo Disneyland.",
            "Mount Fuji area: Lake Kawaguchiko and the Chureito pagoda view.",
            "Shinkansen to Kyoto; Gion in the evening.",
            "Kyoto: Fushimi Inari, Kinkaku-ji and Arashiyama.",
            "Nara deer park and Todai-ji; on to Osaka's Dotonbori.",
            "Osaka Castle or Universal Studios Japan; depart from Kansai airport.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a visa for Japan?", a: "Yes. Apply through the authorised visa centres in India or online where the e-visa applies. Check current requirements with the Embassy of Japan in India." },
        { q: "How many days are enough for Japan?", a: "Seven to eight nights covers Tokyo, Mount Fuji, Kyoto, Nara and Osaka. Ten nights adds Hiroshima or more rest days." },
        { q: "When is cherry blossom season in Japan?", a: "Usually late March to early April in Tokyo and Kyoto, later in the north. Dates vary each year with the weather." },
        { q: "Is vegetarian food available in Japan?", a: "Yes, with planning. Many dishes use fish stock, so look for vegetarian or Indian restaurants, especially outside big cities." },
        { q: "Is Japan good for a family trip?", a: "Yes. It is safe and clean, and Tokyo Disneyland, Universal Studios Japan and the Nara deer park suit children." },
        { q: "Is the Japan Rail Pass worth it?", a: "It depends on your route. For a simple Tokyo to Osaka trip, separate tickets are often cheaper; agents compare both." },
        { q: "How do I book a Japan package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Japan quotes, and you book with the one you choose." },
      ],
    },
  },

  singapore: {
    packages: {
      intro:
        "A Singapore tour package usually covers 4 to 5 nights with a hotel, airport transfers and the city's main attractions: Gardens by the Bay with its Flower Dome and Cloud Forest, Marina Bay Sands, Sentosa Island (Universal Studios Singapore, the S.E.A. Aquarium, the cable car and Wings of Time show), the Singapore Zoo and Night Safari, and a city tour of Merlion Park, Chinatown and Little India. Many Indian travellers combine Singapore with Malaysia (Kuala Lumpur and Genting) or with a cruise.\n\nIndian passport holders need a visa for Singapore, applied for in advance through authorised agents; every traveller also submits the SG Arrival Card online before arrival. Singapore is warm and humid all year, with more rain from November to January; February to April is drier. It is one of the easiest destinations for families and first-time international travellers.\n\nThe packages here come from verified travel agents. Share your dates and group, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Top things to do in Singapore",
          items: [
            "Gardens by the Bay: the Flower Dome, Cloud Forest and the Supertree light show in the evening.",
            "Marina Bay Sands SkyPark and the Spectra light show over the bay.",
            "Sentosa: Universal Studios Singapore, S.E.A. Aquarium, the cable car, beaches and Wings of Time.",
            "Singapore Zoo, Night Safari, River Wonders and Bird Paradise in Mandai.",
            "Merlion Park, Chinatown, Little India and Clarke Quay.",
            "Jewel at Changi Airport: the Rain Vortex waterfall.",
          ],
        },
        {
          heading: "Singapore visa and entry for Indians",
          items: [
            "Indians need a Singapore visa, applied for in advance through authorised visa agents or the airline.",
            "Fill in the SG Arrival Card online before arrival.",
            "Passports need at least six months' validity.",
            "Check current rules on the official Immigration and Checkpoints Authority site.",
          ],
        },
        {
          heading: "Singapore with Malaysia or a cruise",
          items: [
            "Singapore and Malaysia: add Kuala Lumpur (Petronas Towers, Batu Caves) and Genting Highlands; 7 nights in total works well.",
            "Cruise: some packages add 2 to 4 nights on a cruise ship from Singapore to Malaysian ports; check the itinerary and visa needs for each port.",
            "Malaysia's visa rules for Indians differ from Singapore's; check both before booking.",
          ],
        },
      ],
      itineraries: [
        {
          title: "5-day Singapore itinerary",
          days: [
            "Arrive; evening Night Safari.",
            "City tour: Merlion, Chinatown, Little India; Gardens by the Bay light show.",
            "Sentosa: Universal Studios Singapore; Wings of Time in the evening.",
            "S.E.A. Aquarium and cable car, or Bird Paradise and River Wonders.",
            "Jewel Changi and departure.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a visa for Singapore?", a: "Yes. Indians apply for a Singapore visa in advance through authorised agents or the airline, and fill in the SG Arrival Card before arrival." },
        { q: "How many days are enough for Singapore?", a: "Four nights covers the city, Sentosa and the wildlife parks. Add three nights for Malaysia." },
        { q: "Is Singapore good for a family trip?", a: "Yes. Universal Studios, the zoo, the Night Safari, the aquarium and Gardens by the Bay suit all ages, and the city is very safe." },
        { q: "What is the best time to visit Singapore?", a: "It is warm all year. February to April is drier; November to January has more rain." },
        { q: "Is vegetarian food easy in Singapore?", a: "Yes. Little India and food courts across the city have plenty of vegetarian and Indian food." },
        { q: "How do I book a Singapore package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Singapore quotes, and you book with the one you choose." },
      ],
    },
  },

  thailand: {
    packages: {
      intro:
        "A Thailand tour package usually covers 5 to 7 nights across Bangkok and Pattaya, or Phuket and Krabi, with hotels and breakfast, transfers and tours: the Grand Palace and Wat Pho in Bangkok, Safari World, Coral Island and the Alcazar show in Pattaya, and island trips to Phi Phi and the Krabi four islands. Longer trips add Chiang Mai in the north for temples, night markets and ethical elephant sanctuaries.\n\nIndian passport holders can currently enter Thailand visa-free for a limited stay for tourism, and every foreign visitor must fill in the online Thailand Digital Arrival Card before arrival; confirm current rules with the Royal Thai Embassy before travelling. November to February is the cool, dry season and the best time; the west coast (Phuket, Krabi) gets heavy rain from about May to October.\n\nThe packages here come from verified travel agents. Share your dates and the kind of trip you want, beaches, shopping or a honeymoon, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Choosing your Thailand route",
          items: [
            "Bangkok and Pattaya (4 to 5 nights): city sights, shopping, Coral Island and shows; the most popular first trip.",
            "Phuket and Krabi (5 to 6 nights): beaches, Phi Phi islands, James Bond island and island hopping.",
            "Bangkok, Phuket and Krabi (7 nights): the best of both.",
            "Chiang Mai (add 2 to 3 nights): temples, Doi Suthep, night bazaars and the cooler north.",
            "Koh Samui (Gulf side): best from about January to August, when the west coast is wetter.",
          ],
        },
        {
          heading: "Visa and entry for Indians",
          items: [
            "Indians can currently enter visa-free for a limited tourist stay; check the allowed days before booking.",
            "Fill in the Thailand Digital Arrival Card online before arrival.",
            "Passports need at least six months' validity; carry a return ticket and hotel booking.",
            "Rules change often: confirm with the Royal Thai Embassy or official Thai immigration site.",
          ],
        },
        {
          heading: "Best time to visit Thailand",
          items: [
            "November to February: cool and dry; the best and busiest season.",
            "March to May: hot; Songkran water festival in mid-April.",
            "June to October: rainy season on the west coast; the Gulf side is drier from June to August.",
            "Loy Krathong in November: lanterns and floating offerings, with Yi Peng sky lanterns in Chiang Mai.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Thailand itinerary (Bangkok and Pattaya)",
          days: [
            "Arrive in Bangkok; transfer to Pattaya; evening Alcazar show.",
            "Coral Island by speedboat; water sports.",
            "Nong Nooch garden or a theme park; transfer to Bangkok.",
            "Bangkok: Grand Palace, Wat Pho and a Chao Phraya river cruise.",
            "Safari World and shopping at Pratunam or MBK.",
            "Departure.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a visa for Thailand?", a: "Indians can currently enter visa-free for a limited tourist stay and must fill in the Thailand Digital Arrival Card online. Check current rules before travelling." },
        { q: "How many days are enough for Thailand?", a: "Five nights for Bangkok and Pattaya; seven nights to add Phuket or Krabi." },
        { q: "What is the best time to visit Thailand?", a: "November to February. The west coast is rainy from about May to October." },
        { q: "Is Thailand good for a honeymoon?", a: "Yes. Phuket, Krabi and Koh Samui have beach resorts, island trips and sunset cruises." },
        { q: "Is vegetarian food available in Thailand?", a: "Yes. Indian restaurants are common in Bangkok, Pattaya and Phuket, and Thai vegetarian (jay) food is widely available." },
        { q: "How do I book a Thailand package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Thailand quotes, and you book with the one you choose." },
      ],
    },
  },

  meghalaya: {
    packages: {
      intro:
        "A Meghalaya tour package usually covers 5 to 6 nights across Shillong, Sohra (Cherrapunji) and Dawki, often combined with Kaziranga or Guwahati in Assam. It includes airport or station transfers from Guwahati, a private car, hotels with breakfast, and sightseeing such as Umiam lake, Elephant Falls, the Nohkalikai and Seven Sisters falls, the Mawsmai caves, the living root bridges, Mawlynnong village and the clear Umngot river at Dawki.\n\nOctober to April is the best time: the rivers run clear at Dawki from about November, and the views open up. The monsoon, June to September, brings some of the heaviest rain on earth to Sohra and spectacular waterfalls, but also landslides and mist. Guwahati is the gateway airport and railway station, about 3 hours by road from Shillong.\n\nThe packages here come from verified travel agents. Share your dates, group and fitness level (the double-decker root bridge needs a long walk of steps), and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Top places in Meghalaya",
          items: [
            "Shillong: Ward's Lake, Don Bosco Museum, Laitlum canyons and the Police Bazaar.",
            "Umiam lake on the way from Guwahati.",
            "Sohra (Cherrapunji): Nohkalikai falls, Seven Sisters falls, Mawsmai cave and Arwah cave.",
            "Nongriat: the double-decker living root bridge, a steep walk of about 3,000 steps each way.",
            "Mawlynnong: a tidy Khasi village, with a single root bridge at Riwai nearby.",
            "Dawki and Shnongpdeng: boating on the clear Umngot river near the Bangladesh border.",
            "Krang Suri falls and the Jaintia hills.",
          ],
        },
        {
          heading: "Best time to visit Meghalaya",
          items: [
            "October to April: clear weather and views; Dawki's river is clearest from about November to March.",
            "December and January: cold nights in Shillong; Christmas is festive.",
            "June to September: heavy monsoon; waterfalls at their fullest but landslides and mist are common.",
          ],
        },
      ],
      itineraries: [
        {
          title: "5-day Meghalaya itinerary",
          days: [
            "Guwahati to Shillong via Umiam lake.",
            "Sohra: Nohkalikai, Seven Sisters falls and Mawsmai cave.",
            "Double-decker root bridge at Nongriat (for fit walkers) or Arwah cave and Wakaba falls.",
            "Mawlynnong, Riwai root bridge and Dawki's Umngot river.",
            "Shillong sights and drive to Guwahati.",
          ],
        },
      ],
      faqs: [
        { q: "How many days are enough for Meghalaya?", a: "Four to five nights covers Shillong, Sohra and Dawki. Add two nights for Kaziranga in Assam." },
        { q: "What is the best time to visit Meghalaya?", a: "October to April. Dawki's river is clearest from about November to March." },
        { q: "How hard is the double-decker root bridge trek?", a: "It is about 3,000 steps down and back up. Most fit adults manage it in 4 to 5 hours return; it is not suitable for small children or older travellers with knee problems." },
        { q: "How do I reach Meghalaya?", a: "Fly or take a train to Guwahati; Shillong is about 3 hours by road." },
        { q: "Is Meghalaya good for a family trip?", a: "Yes. Choose viewpoints, caves, the lake and Dawki boating, and skip the long root-bridge trek with small children." },
        { q: "How do I book a Meghalaya package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised quotes, and you book with the one you choose." },
      ],
    },
  },

  nepal: {
    packages: {
      intro:
        "A Nepal tour package usually covers 5 to 7 nights across Kathmandu, Pokhara and sometimes Chitwan or Nagarkot, with hotels and breakfast, a private car or tourist bus, and sightseeing such as Pashupatinath, Boudhanath, Swayambhunath and the Durbar squares of Kathmandu, Bhaktapur and Patan, Phewa lake and the Sarangkot sunrise in Pokhara, and a jungle safari in Chitwan National Park. Pilgrims often add Muktinath or Lumbini.\n\nIndians do not need a visa for Nepal: carry a valid passport or voter ID card (Aadhaar is not accepted for entry). Many travellers fly to Kathmandu; others cross by road at Sunauli, Raxaul or Kakarbhitta. October to November and March to April are the best seasons for mountain views; winter is clear but cold, and the June to September monsoon hides the peaks.\n\nThe packages here come from verified travel agents. Share your dates and interests, from pilgrimage to adventure, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Top places in Nepal",
          items: [
            "Kathmandu: Pashupatinath temple, Boudhanath stupa, Swayambhunath and Kathmandu Durbar Square.",
            "Bhaktapur and Patan: medieval squares, temples and crafts.",
            "Nagarkot: sunrise over the Himalaya on clear mornings.",
            "Pokhara: Phewa lake, Sarangkot sunrise, the World Peace Pagoda, Davis falls and paragliding.",
            "Chitwan National Park: one-horned rhino, jeep and canoe safaris.",
            "Lumbini: the birthplace of the Buddha.",
            "Muktinath: a sacred temple for Hindus and Buddhists, reached via Jomsom.",
          ],
        },
        {
          heading: "Entry rules for Indians",
          items: [
            "No visa needed; carry a valid passport or voter ID. Aadhaar is not accepted as entry ID.",
            "Children can travel with a passport or, for younger children, a birth certificate or school ID; check current rules.",
            "Driving your own Indian vehicle needs a customs permit at the border.",
            "Check the current rules on Indian currency notes before you travel.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Nepal itinerary",
          days: [
            "Arrive in Kathmandu; evening at Boudhanath.",
            "Kathmandu: Pashupatinath, Swayambhunath and Durbar Square; Bhaktapur in the afternoon.",
            "Drive or fly to Pokhara; boating on Phewa lake.",
            "Sarangkot sunrise, World Peace Pagoda, Davis falls; optional paragliding.",
            "Drive to Chitwan; evening Tharu cultural show.",
            "Morning jungle safari and return.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a passport for Nepal?", a: "No visa is needed. Carry a valid passport or voter ID card; Aadhaar is not accepted for entry." },
        { q: "How many days are enough for Nepal?", a: "Five to six nights covers Kathmandu and Pokhara. Add two nights for Chitwan or Lumbini." },
        { q: "What is the best time to visit Nepal?", a: "October to November and March to April for clear mountain views. Winter is clear but cold; the monsoon hides the peaks." },
        { q: "Can I go to Nepal by road from India?", a: "Yes, through border crossings such as Sunauli, Raxaul and Kakarbhitta." },
        { q: "Is Nepal good for a family trip?", a: "Yes. Pokhara's lake, Chitwan's safaris and Kathmandu's temples suit families; keep long drives short with children." },
        { q: "How do I book a Nepal package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Nepal quotes, and you book with the one you choose." },
      ],
    },
  },

  mauritius: {
    packages: {
      intro:
        "A Mauritius tour package usually covers 5 to 7 nights at a beach resort, with airport transfers and day tours: the north (Port Louis, the Caudan waterfront, the Pamplemousses botanical garden), the south (Chamarel's seven-coloured earth and waterfall, the Black River Gorges, Grand Bassin's sacred lake), and a catamaran or speedboat trip to Ile aux Cerfs. Many packages offer half board, with breakfast and dinner at the resort.\n\nIndian passport holders get a visa on arrival for tourism with a return ticket and hotel booking; check the current rules with the Mauritius Passport and Immigration Office. Mauritius is in the southern hemisphere: its summer, November to April, is hot and humid, with a cyclone risk mostly from January to March; its winter, May to October, is cooler and drier. Many Indians speak to locals easily, because Hindi and Bhojpuri are widely understood and Hindu festivals such as Maha Shivaratri are major events.\n\nThe packages here come from verified travel agents. Share your dates and the kind of resort you want, and up to 3 agents send customised quotes.",
      blocks: [
        {
          heading: "Top things to do in Mauritius",
          items: [
            "Ile aux Cerfs: beaches and water sports by catamaran or speedboat.",
            "Chamarel: the seven-coloured earth and Chamarel waterfall.",
            "Grand Bassin (Ganga Talao): a sacred crater lake with a tall Shiva statue nearby.",
            "Black River Gorges National Park: viewpoints and forest walks.",
            "Casela Nature Parks: safaris, zip lines and walks with animals.",
            "Underwater sea walk, parasailing and glass-bottom boats on the north and east coasts.",
            "Le Morne beach and the Le Morne Brabant mountain, a UNESCO World Heritage site.",
          ],
        },
        {
          heading: "Best time to visit Mauritius",
          items: [
            "May to October: cooler, drier winter; good for sightseeing and value.",
            "September to November: warm, dry and calm; often the best balance.",
            "December to April: hot summer, best for the sea, with a cyclone risk mostly from January to March.",
            "Maha Shivaratri (February or March): pilgrims walk to Grand Bassin.",
          ],
        },
      ],
      itineraries: [
        {
          title: "6-day Mauritius itinerary",
          days: [
            "Arrive; transfer to your beach resort.",
            "North tour: Port Louis, Caudan waterfront, Pamplemousses garden.",
            "Ile aux Cerfs by catamaran or speedboat.",
            "South tour: Grand Bassin, Black River Gorges, Chamarel.",
            "Free day at the resort, or Casela Nature Parks.",
            "Departure.",
          ],
        },
      ],
      faqs: [
        { q: "Do Indians need a visa for Mauritius?", a: "Indians get a visa on arrival for tourism with a return ticket, hotel booking and enough funds. Check current rules before travelling." },
        { q: "How many days are enough for Mauritius?", a: "Five to six nights covers the north and south tours, Ile aux Cerfs and a resort day." },
        { q: "What is the best time to visit Mauritius?", a: "September to November for warm, dry weather. December to April is hottest, with a cyclone risk mostly from January to March." },
        { q: "Is Mauritius good for a honeymoon?", a: "Yes. Beach resorts, catamaran cruises and quiet beaches make it a popular honeymoon destination for Indians." },
        { q: "Is vegetarian food easy to find in Mauritius?", a: "Yes. Indian-origin cooking is part of Mauritian food, and resorts offer vegetarian menus." },
        { q: "How do I book a Mauritius package here?", a: "Share your dates and preferences. Up to 3 verified agents send customised Mauritius quotes, and you book with the one you choose." },
      ],
    },
  },
};
