// Written copy for the trip-type index pages (/beach-tour-packages and so on):
// a direct answer, places compared in a table, how to choose, and questions.
// General travel facts only: no fares, no ratings. Seasons and park closures
// are the usual ones; the pages tell readers to confirm park dates.
export type ThemeHub = {
  answer: string;
  /** slug: a destination or town with a tour packages page. */
  picks: { name: string; slug: string; best: string; months: string; days: string }[];
  choose: string[];
  faqs: { q: string; a: string }[];
};

const p = (name: string, slug: string, best: string, months: string, days: string) => ({ name, slug, best, months, days });

export const THEME_HUBS: Record<string, ThemeHub> = {
  "honeymoon-packages": {
    answer: "The best honeymoon places for Indian couples are Kashmir, Kerala, Andaman and Himachal at home, and the Maldives, Bali, Mauritius and Switzerland abroad. Allow 5 to 7 days, and pick the place by your wedding month.",
    picks: [
      p("Kashmir", "kashmir", "Houseboat night, gardens and snow", "April to June, December to February", "5 to 7"),
      p("Kerala", "kerala", "Tea hills and a backwater houseboat", "September to March", "5 to 7"),
      p("Andaman", "andaman", "Quiet beaches and diving", "October to May", "5 to 7"),
      p("Maldives", "maldives", "A water villa with no sightseeing rush", "December to April", "4 to 6"),
      p("Bali", "bali", "Private pool villas, temples and cafes", "April to October", "5 to 7"),
      p("Mauritius", "mauritius", "Lagoons and easy island drives", "May to December", "6 to 8"),
    ],
    choose: [
      "Wedding between November and February: Kerala, Andaman, Goa or the Maldives for warmth, and Kashmir or Himachal for snow.",
      "Wedding between April and June: Kashmir, Himachal, Bali or Europe.",
      "Wedding in the monsoon: Ladakh or Bali stay mostly dry, while Kerala is green and quiet.",
      "Leave one full day after the wedding before you fly, and avoid changing hotels more than twice.",
    ],
    faqs: [
      { q: "Which honeymoon place in India suits a five-day leave?", a: "Kashmir, Kerala or Goa. Each has an airport close to the first hotel, so two travel days still leave three full days together." },
      { q: "What should a honeymoon package state in writing?", a: "Hotel names and room type, the meal plan, whether the cab is private, and exactly what the honeymoon extras are, such as a candlelight dinner or flower decoration." },
    ],
  },
  "family-packages": {
    answer: "The best family holidays keep drives short and rooms large. Kashmir, Kerala, Goa, Himachal and Rajasthan work well in India, and Dubai, Singapore and Thailand abroad. Allow 5 to 7 days with no more than three hotels.",
    picks: [
      p("Kashmir", "kashmir", "Shikara rides, gondola and gardens", "April to June, September to October", "6 to 7"),
      p("Kerala", "kerala", "Houseboat, tea gardens and gentle beaches", "September to March", "6 to 7"),
      p("Goa", "goa", "Beach time and easy flights", "November to February", "4 to 5"),
      p("Rajasthan", "rajasthan", "Forts, camels and palace hotels", "October to March", "6 to 8"),
      p("Dubai", "dubai", "Theme parks and a desert evening", "November to March", "4 to 6"),
      p("Singapore", "singapore", "Zoo, Sentosa and simple transport", "February to April", "4 to 5"),
    ],
    choose: [
      "Toddlers: one base, such as Goa, and no drive above three hours.",
      "Grandparents: lower places with lifts and ground-floor rooms. Leave Ladakh for a younger group.",
      "School holidays fill early. Book May and June about three months ahead.",
      "Ask for connecting rooms or a family suite by name, as an extra mattress is not the same thing.",
    ],
    faqs: [
      { q: "How many hotels should a one-week family trip have?", a: "Two or three. Every change costs about half a day in packing, checking out and driving." },
      { q: "What should we tell the agent about our children?", a: "Their exact ages on the travel dates, food limits, and whether they need a bed. Airlines, hotels and parks all price children by age." },
    ],
  },
  "friends-packages": {
    answer: "The best trips with friends mix one shared activity with free evenings. Goa, Manali, Rishikesh, Kashmir and Ladakh are the popular picks in India, and Thailand, Vietnam and Bali abroad. Plan 4 to 7 days and fix the budget first.",
    picks: [
      p("Goa", "goa", "Beaches and nightlife", "November to February", "3 to 5"),
      p("Manali", "manali", "Snow, rafting and cafes", "October to June", "4 to 5"),
      p("Rishikesh", "rishikesh", "River rafting and camping", "October to June", "2 to 3"),
      p("Ladakh", "ladakh", "High passes and a road trip", "June to September", "7 to 9"),
      p("Thailand", "thailand", "Islands and night markets", "November to March", "5 to 7"),
      p("Vietnam", "vietnam", "Food, bays and old towns", "February to April", "6 to 8"),
    ],
    choose: [
      "Agree on the per-person budget before the place, or the plan will keep changing.",
      "Six to twelve people fit in one tempo traveller, which is cheaper than two cars.",
      "Check hotel rules on group bookings, room sharing and late entry.",
      "Name one person to collect money and speak to the agent.",
    ],
    faqs: [
      { q: "How do we split the cost of a friends trip fairly?", a: "Ask for a per-person price on twin and on triple sharing, then let each friend choose. Keep flights separate if people start from different cities." },
      { q: "Is rafting in Rishikesh open all year?", a: "No. It normally stops in the monsoon, from about July to mid-September, when the Ganga is high. Check the current dates before booking." },
    ],
  },
  "budget-tour-packages": {
    answer: "A budget tour package keeps costs down with trains, shared cabs and simple hotels near the sights. Rishikesh, Jaipur, Himachal, Goa outside peak weeks and Varanasi give good value in India, and Nepal, Vietnam and Thailand abroad.",
    picks: [
      p("Rishikesh", "rishikesh", "Ashram stays and free riverside sights", "October to April", "2 to 3"),
      p("Jaipur", "jaipur", "Combined monument tickets, direct trains", "October to March", "2 to 3"),
      p("Varanasi", "varanasi", "Ghats and temples on foot", "October to March", "2 to 3"),
      p("Himachal Pradesh", "himachal", "Overnight buses and homestays", "March to June", "4 to 6"),
      p("Nepal", "nepal", "No visa needed for Indian citizens", "October to April", "5 to 6"),
      p("Vietnam", "vietnam", "Cheap food and local transport", "February to April", "6 to 8"),
    ],
    choose: [
      "Travel just before or after the peak weeks. The same hotel often costs much less.",
      "Cut nights before you cut safety. A shorter trip with a good driver is better than a long one with a bad car.",
      "Compare quotes on the same hotel names, meals and cab type. A low price often leaves something out.",
      "Book trains when the window opens and keep one meal a day flexible.",
    ],
    faqs: [
      { q: "What is usually left out of a cheap tour package?", a: "Entry tickets, parking and tolls, lunches, heater charges, local union cabs and travel from your city. Ask for a written list of exclusions." },
      { q: "Do Indians need a passport for Nepal?", a: "By air, carry a valid passport or a Voter ID card. Indian citizens do not need a visa. Check current rules with your airline before you fly." },
    ],
  },
  "luxury-tour-packages": {
    answer: "A luxury tour package pays for space, privacy and time: fine hotels, a private car, and fewer stops. Udaipur, Kerala, Kashmir and Ranthambore lead in India, and the Maldives, Switzerland and Dubai abroad.",
    picks: [
      p("Udaipur", "udaipur", "Lake-facing palace hotels", "October to March", "2 to 3"),
      p("Kerala", "kerala", "Private houseboats and wellness resorts", "September to March", "6 to 8"),
      p("Kashmir", "kashmir", "Heritage houseboats and mountain resorts", "April to June, December to February", "6 to 7"),
      p("Ranthambore", "ranthambore", "Tented camps and tiger safaris", "October to June", "2 to 3"),
      p("Maldives", "maldives", "One-island resorts with sea villas", "December to April", "4 to 6"),
      p("Switzerland", "switzerland", "Scenic trains and alpine hotels", "May to September", "7 to 9"),
    ],
    choose: [
      "Ask for the exact room category and view, not only the hotel name.",
      "Three nights in one good hotel feels more luxurious than three hotels in three nights.",
      "Check the car model, and ask if the same driver stays for the whole trip.",
      "Star ratings differ from country to country. Look at room size and recent renovation instead.",
    ],
    faqs: [
      { q: "How early should I book a luxury trip in peak season?", a: "Three to six months ahead. The best room categories are few and go first, above all for Christmas, New Year and Diwali." },
      { q: "Can a luxury plan include private guides?", a: "Yes. Ask for a licensed guide by language and for each city, with the hours stated in the quote." },
    ],
  },
  "group-tour-packages": {
    answer: "A group tour package suits about 8 to 40 people who share one coach, one plan and one set of hotels. Kashmir, Kerala, Rajasthan, Gujarat and Char Dham are popular in India, and Dubai, Thailand and Singapore abroad.",
    picks: [
      p("Kashmir", "kashmir", "Family and office groups", "April to June, September to October", "6 to 7"),
      p("Rajasthan", "rajasthan", "Large hotels and wide roads for coaches", "October to March", "6 to 8"),
      p("Kerala", "kerala", "Several houseboats docked together", "September to March", "5 to 7"),
      p("Gujarat", "gujarat", "Somnath, Dwarka and the Statue of Unity", "October to March", "6 to 8"),
      p("Char Dham", "char-dham", "Pilgrim groups with one tour manager", "May to June, September to October", "10 to 12"),
      p("Dubai", "dubai", "Short flights and big hotels", "November to March", "4 to 6"),
    ],
    choose: [
      "Send a name list with ages, and say who shares a room with whom.",
      "On hill roads two tempo travellers are better than one large coach.",
      "Ask what happens to the price if three or four people drop out.",
      "For schools and offices, ask for a tour manager and an emergency contact in writing.",
    ],
    faqs: [
      { q: "How many people make a group for a tour booking?", a: "Hotels and airlines often treat 10 or more as a group, though each sets its own number. Smaller parties can still get a private plan." },
      { q: "Can a group have different departure cities?", a: "Yes. Ask for a land-only price that starts at the destination airport, and let each family book its own flights." },
    ],
  },
  "adventure-tour-packages": {
    answer: "India's best adventure trips are Ladakh for high roads, Rishikesh for rafting, Bir Billing for paragliding, Gulmarg for skiing and the Andamans for diving. Choose by month, as most of these sports have a fixed season.",
    picks: [
      p("Ladakh", "ladakh", "Passes, biking and high lakes", "June to September", "7 to 9"),
      p("Rishikesh", "rishikesh", "White-water rafting", "October to June", "2 to 3"),
      p("Bir Billing", "bir-billing", "Tandem paragliding", "October to June", "2 to 3"),
      p("Gulmarg", "gulmarg", "Skiing and snowboarding", "December to March", "3 to 5"),
      p("Havelock Island", "havelock-island", "Scuba diving and snorkelling", "October to May", "3 to 4"),
      p("Queenstown", "queenstown", "Bungee, jet boats and hikes", "December to February", "3 to 4"),
    ],
    choose: [
      "Ask for the operator's licence, the guide's certificate and the age and weight limits.",
      "Read your travel insurance. Many basic policies exclude diving, skiing and trekking above a set height.",
      "Keep a spare day, because wind, rain and snow cancel activities often.",
      "Do not fly within 18 to 24 hours of a dive.",
    ],
    faqs: [
      { q: "Which adventure trip suits a beginner?", a: "Rafting on an easy stretch at Rishikesh or a try-dive at Havelock. Both need no experience and are done with a trained guide." },
      { q: "Do I need to be able to swim to try scuba diving?", a: "For a guided try-dive, operators often accept non-swimmers, since an instructor holds you throughout. Full certification courses ask for basic swimming." },
    ],
  },
  "pilgrimage-tour-packages": {
    answer: "The main pilgrimage trips in India are Char Dham and Do Dham in Uttarakhand, Vaishno Devi in Jammu, Kashi, Ayodhya and Prayagraj in Uttar Pradesh, Dwarka and Somnath in Gujarat, and Tirupati and Rameswaram in the south.",
    picks: [
      p("Char Dham", "char-dham", "All four Himalayan shrines", "May to June, September to October", "10 to 12"),
      p("Do Dham", "do-dham", "Kedarnath and Badrinath", "May to June, September to October", "6 to 7"),
      p("Katra", "katra", "Vaishno Devi yatra", "March to October", "2 to 3"),
      p("Varanasi", "varanasi", "Kashi Vishwanath and the Ganga aarti", "October to March", "2 to 3"),
      p("Dwarka", "dwarka", "Dwarkadhish, Nageshwar and Bet Dwarka", "October to March", "2"),
      p("Rameswaram", "rameswaram", "Ramanathaswamy temple and its 22 wells", "October to March", "2"),
    ],
    choose: [
      "Check the temple calendar first. The Himalayan shrines close for about six months each winter.",
      "Book darshan, poojas and registration only on the temple's or government's own site.",
      "With older parents, ask for hotels near the temple and a wheelchair where the temple offers one.",
      "Big festival days mean long queues. Travel on ordinary weekdays if you can.",
    ],
    faqs: [
      { q: "Which pilgrimage is easiest with elderly parents?", a: "Dwarka and Somnath, or Varanasi and Ayodhya. All have road access close to the temples, flat ground and hotels nearby." },
      { q: "Can an agent guarantee VIP darshan?", a: "No. Any special darshan ticket is sold by the temple itself under its own rules. Be careful with anyone who promises one for cash." },
    ],
  },
  "wildlife-tour-packages": {
    answer: "For tigers choose Ranthambore, Bandhavgarh, Kanha, Tadoba or Jim Corbett. For rhinos go to Kaziranga, and for Asiatic lions to Gir. Most parks open from October to June, and April to June gives the best tiger sightings.",
    picks: [
      p("Ranthambore", "ranthambore", "Tigers near old ruins", "October to June", "2 to 3"),
      p("Jim Corbett", "jim-corbett", "Forest stays and elephants", "November to June", "2 to 3"),
      p("Bandhavgarh", "bandhavgarh", "High density of tigers", "October to June", "2 to 3"),
      p("Tadoba", "tadoba", "Tigers, close to Nagpur", "October to June", "2 to 3"),
      p("Kaziranga", "kaziranga", "One-horned rhinos", "November to April", "2 to 3"),
      p("Gir", "gir", "The only wild Asiatic lions", "December to April", "2"),
    ],
    choose: [
      "Book safaris first and the hotel second. Permits are limited and sold in named zones.",
      "Take at least three safaris, as no park can promise a sighting.",
      "Carry the same photo ID you used for the permit.",
      "Many parks close the core area in the monsoon and for one day or afternoon a week. Confirm on the forest department site.",
    ],
    faqs: [
      { q: "Is a jeep or a canter better for a tiger safari?", a: "A jeep seats about six, is quieter and can turn on narrow tracks. A canter seats about 20 and costs less, which suits families on a budget." },
      { q: "Can small children go on a jungle safari?", a: "Often yes, but rules differ between parks, and some set a minimum age. Check before you book the permit, and prefer the shorter afternoon drive." },
    ],
  },
  "beach-tour-packages": {
    answer: "The best beach holidays in India are Goa for company, Andaman for clear water, and Varkala or Kovalam in Kerala for a slow stay. Abroad, choose the Maldives, Bali, Phuket or Mauritius. November to March suits most Indian beaches.",
    picks: [
      p("Goa", "goa", "Cafes, water sports and nightlife", "November to February", "3 to 5"),
      p("Andaman", "andaman", "Clear water, coral and quiet sand", "October to May", "5 to 7"),
      p("Varkala", "varkala", "Red cliffs above the sea", "October to March", "2 to 3"),
      p("Maldives", "maldives", "Private islands and lagoons", "December to April", "4 to 6"),
      p("Phuket", "phuket", "Island hopping by boat", "November to April", "4 to 5"),
      p("Mauritius", "mauritius", "Calm lagoons for families", "May to December", "6 to 8"),
    ],
    choose: [
      "South Goa is calmer than North Goa. Say which one you want in your enquiry.",
      "From June to September the sea is rough on India's west coast, and swimming is often banned.",
      "Ask how far the room is from the sand in metres, since 'beach resort' is used loosely.",
      "Swim only where a lifeguard is on duty and between the flags.",
    ],
    faqs: [
      { q: "Which Indian beach has the clearest water?", a: "The Andaman and Lakshadweep islands. Radhanagar and Elephant beaches on Havelock are the easiest to reach. Lakshadweep needs an entry permit." },
      { q: "Is a beach holiday in the monsoon a bad idea?", a: "For swimming, yes, on the west coast. For green views, spa stays and low rates, Goa and Kerala are still pleasant from July to September." },
    ],
  },
  "trekking-tour-packages": {
    answer: "Good first treks in India are Triund in Himachal, and Chopta to Tungnath and the Valley of Flowers in Uttarakhand. Most Himalayan routes are best in May and June and from September to October. Nepal has the widest choice of lodge treks.",
    picks: [
      p("Dharamshala", "dharamshala", "Triund, a one-night first trek", "March to June, September to November", "2 to 3"),
      p("Chopta", "chopta", "Tungnath and Chandrashila", "April to June, September to November", "2 to 3"),
      p("Valley of Flowers", "valley-of-flowers", "Alpine flowers and Hemkund Sahib", "July to early September", "5 to 6"),
      p("Ladakh", "ladakh", "High desert walks between villages", "June to September", "7 to 10"),
      p("Nepal", "nepal", "Lodge treks in the Annapurna area", "October to November, March to April", "7 to 14"),
      p("Sikkim", "sikkim", "Kanchenjunga views", "April to May, October to November", "6 to 9"),
    ],
    choose: [
      "Judge a trek by its highest camp and the daily climb, not by its distance.",
      "Train for four to six weeks with stairs and long walks.",
      "Above 3,000 m, climb slowly and come down at once if headache and vomiting get worse.",
      "Ask if the price includes the permit, tent, guide, meals and insurance.",
    ],
    faqs: [
      { q: "Can a beginner trek in the Himalayas?", a: "Yes, on a short marked route with a local guide. Triund or Tungnath in clear weather is a sensible start." },
      { q: "Which shoes do I need for a three-day trek?", a: "Ankle-high shoes with deep grip, worn in for at least two weeks. Most blisters come from new shoes and cotton socks." },
    ],
  },
  "solo-tour-packages": {
    answer: "The easiest solo trips in India are Rishikesh, Jaipur, Udaipur, Kochi and Munnar, and Goa, with Singapore, Vietnam and Bali abroad. A private solo plan costs more per head, because one person pays for the room and the cab.",
    picks: [
      p("Rishikesh", "rishikesh", "Yoga, cafes and day activities", "October to April", "3 to 4"),
      p("Udaipur", "udaipur", "A walkable old city by the lakes", "October to March", "2 to 3"),
      p("Kochi", "kochi", "Homestays, art and ferries", "October to March", "2 to 3"),
      p("Goa", "goa", "Hostels and scooters", "November to February", "3 to 5"),
      p("Singapore", "singapore", "Simple public transport", "February to April", "4 to 5"),
      p("Vietnam", "vietnam", "Hostels and easy trains", "February to April", "7 to 9"),
    ],
    choose: [
      "Join a fixed group if you want company and a lower price.",
      "Arrive in daylight on the first day, with the first night booked.",
      "Share your plan and live location with someone at home.",
      "Ask for the single supplement as a separate line in the quote.",
    ],
    faqs: [
      { q: "Why does a solo trip cost more per person?", a: "Room and cab prices are fixed, so they are not shared. A homestay, a train and group day tours bring the gap down." },
      { q: "What should women check before a solo trip?", a: "Recent reviews from other women, 24-hour reception, a hotel on a busy road and arrival before dark. In India, save 112 for emergencies." },
    ],
  },
  "winter-tour-packages": {
    answer: "For snow in India go to Gulmarg, Pahalgam, Auli or Manali between late December and February. For winter sun choose Goa, Kerala, Rajasthan or Andaman. Snow depends on the weather, so no month can promise it.",
    picks: [
      p("Gulmarg", "gulmarg", "Deep snow and skiing", "December to March", "2 to 4"),
      p("Auli", "auli", "Ski slopes with Nanda Devi views", "January to February", "2 to 3"),
      p("Manali", "manali", "Snow points near a big town", "December to February", "3 to 4"),
      p("Rajasthan", "rajasthan", "Cool days for forts and desert", "October to March", "6 to 8"),
      p("Andaman", "andaman", "Warm sea in winter", "October to May", "5 to 7"),
      p("Switzerland", "switzerland", "Ski towns and snow trains", "December to March", "6 to 8"),
    ],
    choose: [
      "For snow, aim for mid-January to mid-February and keep one spare day.",
      "Confirm heating in the room and whether it costs extra.",
      "Check that the cab has snow chains or can be changed for a 4x4 at the last town.",
      "Flights to hill airports are often late in fog and snow. Avoid tight connections.",
    ],
    faqs: [
      { q: "Where can I see snow in India in December?", a: "Gulmarg is the safest choice, usually from the second half of December. Manali's higher points and Auli often have snow by the end of the month." },
      { q: "What should I pack for a snow holiday?", a: "Thermals, a fleece, a windproof jacket, waterproof shoes, two pairs of gloves, a cap and sunglasses. Boots and overcoats can be hired in Gulmarg and Manali." },
    ],
  },
};
