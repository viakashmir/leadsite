import type { BlogPost } from "./types";

// Char Dham, Do Dham and Kedarnath cluster (2027-01-01). Sources are listed on
// each post. Nothing official had been announced for 2027, so dates are given
// as expected, with the day each one is declared. No typed prices or quotas,
// no em dashes.

const CHECKED = "2027-01-01";
const PORTAL = { label: "Uttarakhand Tourist Care: yatra registration portal", url: "https://registrationandtouristcare.uk.gov.in/" };
const BKTC = { label: "Badrinath Kedarnath Temple Committee", url: "https://badrinath-kedarnath.gov.in/" };
const RUDRAPRAYAG = { label: "Rudraprayag district administration: Kedarnath Yatra", url: "https://rudraprayag.gov.in/kedarnath-yatra-2/" };
const ETV = {
  label: "ETV Bharat: Char Dham Yatra begins, phone ban at Kedarnath, 21 April",
  url: "https://www.etvbharat.com/en/bharat/char-dham-yatra-2026-begins-complete-ban-on-mobile-phones-in-kedarnath-smart-monitoring-and-tight-security-in-place-enn26042103861",
};
const OUTLOOK = {
  label: "Outlook Traveller: Char Dham Yatra rules, registration and safety, 21 April",
  url: "https://www.outlooktraveller.com/News/char-dham-yatra-2026-new-rules-registration-and-safety-guidelines-explained",
};

export const YATRA_2027: BlogPost[] = [
  {
    slug: "char-dham-yatra-2027-opening-dates",
    title: "Char Dham Yatra 2027 Opening Dates: What Is Known and When Each Temple Is Announced",
    description:
      "Char Dham 2027 opening dates are not declared yet. See the expected window, the day each temple's date is announced, closing dates and when to book.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: CHECKED,
    checked: CHECKED,
    sources: [BKTC, PORTAL, ETV, OUTLOOK],
    intro:
      "No official Char Dham opening date for 2027 had been announced as of 1 January 2027. Gangotri and Yamunotri traditionally open on Akshaya Tritiya, which falls on 9 May 2027. Badrinath's date is normally declared on Basant Panchami, 11 February 2027, and Kedarnath's on Maha Shivratri, 6 March 2027. Expect all four temples to be open by about mid-May, which is later than last year.",
    keyFacts: [
      { label: "Yamunotri and Gangotri", value: "Expected 9 May 2027 (Akshaya Tritiya)" },
      { label: "Kedarnath", value: "Date normally declared on 6 March 2027 (Maha Shivratri)" },
      { label: "Badrinath", value: "Date normally declared on 11 February 2027 (Basant Panchami)" },
      { label: "Last year's openings", value: "19 April, 22 April and 23 April" },
      { label: "Closing", value: "Around Diwali and Bhai Dooj; Badrinath a few days later" },
    ],
    sections: [
      {
        h: "Why the 2027 season is likely to start later than last year",
        p: [
          "The temples follow the Hindu lunar calendar, so the opening moves by up to about three weeks each year. Last year Akshaya Tritiya fell on 19 April, and Yamunotri and Gangotri opened that day. In 2027 it falls on 9 May.",
          "That matters for your leave. A family that travelled in the last week of April last year would find the temples closed in the same week of 2027. If your school holidays start in mid-May, the 2027 calendar suits you well.",
        ],
      },
      {
        h: "How each temple's opening date is decided",
        list: [
          "Yamunotri and Gangotri: opened on Akshaya Tritiya by custom. The temple committees confirm the exact time a few weeks before.",
          "Kedarnath: the date is fixed by priests at the Omkareshwar temple in Ukhimath, the winter seat, on Maha Shivratri.",
          "Badrinath: the date is declared at the Tehri royal palace in Narendranagar on Basant Panchami.",
          "Kedarnath and Badrinath usually open within a few days of Gangotri, one after the other and not on the same day.",
        ],
      },
      {
        h: "What happened last year",
        p: [
          "Yamunotri and Gangotri opened on 19 April last year. Kedarnath followed on 22 April at 8 am, and Badrinath on 23 April at 6.15 am. More than 19,000 people visited the first two shrines in the first two days, which shows how busy the opening week gets.",
          "The temple committee's website now marks both Kedarnath and Badrinath as closed for the winter.",
        ],
      },
      {
        h: "When the temples close in 2027",
        p: [
          "Gangotri closes around Annakut, the day after Diwali. Kedarnath and Yamunotri close on Bhai Dooj. Badrinath stays open longest, usually until the middle of November. Its closing date is declared on Vijayadashami.",
          "Diwali 2027 falls on 29 October, so plan to finish Kedarnath by the end of October. Do not leave the yatra for the last few days: nights are well below freezing and many hotels shut early.",
        ],
      },
      {
        h: "When to book for 2027",
        list: [
          "January and February: choose your month, your group and your starting city. Compare quotes, but keep dates flexible.",
          "After 11 February: Badrinath's date should be known.",
          "After 6 March: Kedarnath's date should be known. This is the time to fix hotels near the temple, which are few.",
          "Once registration opens: register every traveller. Last year it was reported to have opened in early March.",
          "Before you pay any advance: ask what happens if the opening date moves or the road closes.",
        ],
      },
      {
        h: "Best weeks to choose",
        p: [
          "The first two weeks have a special feel, with the temple decorated and the army band playing at Kedarnath, but queues are long and rooms are scarce. From late May to mid-June the days are warm and the crowd is still heavy.",
          "Mid-September to mid-October is the better choice for most families. The rain has eased, the views are clear and hotels are easier to find. Carry heavier clothing for the nights. School groups and office groups often choose this window too, because vehicles are easier to find.",
          "Avoid July and August if you can. Landslides close the roads, often without warning.",
        ],
      },
      {
        h: "Beware of pages that state 2027 dates as final",
        p: [
          "Several travel pages already print exact Kedarnath and Badrinath opening dates for 2027. They are estimates. One even describes the temples as having opened, months before it could happen. Trust the temple committee, the Tourist Care portal or a news report that quotes them.",
          "We will update this page after Basant Panchami and Maha Shivratri. Until then, treat every exact date you see, on any website or in any package leaflet, as a guess. If an agent asks for full payment against a fixed April or May date, ask them to write down what they will do if the temple opens later.",
        ],
      },
      {
        h: "Plan the yatra around the dates",
        p: [
          "Allow 10 to 12 days for all four shrines from Haridwar, 6 to 7 days for Kedarnath and Badrinath together, and 4 to 5 days for Kedarnath alone. If you travel in the opening week, check that every shrine on your list is already open on the day you reach it.",
          "Share your month and group size on Tavel Package. Up to 3 verified agents will send a plan, and you can fix the exact day once the temple date is declared.",
        ],
      },
    ],
    faqs: [
      { q: "What is the opening date of Kedarnath in 2027?", a: "It had not been announced as of 1 January 2027. The date is normally declared on Maha Shivratri, which is 6 March 2027." },
      { q: "What is the opening date of Badrinath in 2027?", a: "It is normally declared on Basant Panchami, 11 February 2027. Last year the temple opened on 23 April." },
      { q: "When is Akshaya Tritiya in 2027?", a: "On 9 May 2027. Yamunotri and Gangotri traditionally open on this day." },
      { q: "Can I do the Char Dham Yatra in April 2027?", a: "It is unlikely. With Akshaya Tritiya on 9 May, all four temples are expected to be closed in April." },
      { q: "When does the Char Dham Yatra end in 2027?", a: "Around Diwali and Bhai Dooj at the end of October for Gangotri, Yamunotri and Kedarnath. Badrinath usually closes around mid-November." },
    ],
  },
  {
    slug: "char-dham-yatra-registration-guide",
    title: "Char Dham Yatra Registration: How to Register Online, Documents and Checks",
    description:
      "Char Dham registration is free and compulsory. Steps on the official portal and app, documents to carry, offline counters, group entries and common mistakes.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: CHECKED,
    checked: CHECKED,
    sources: [PORTAL, BKTC, OUTLOOK],
    intro:
      "Registration is compulsory for every Char Dham pilgrim and it is free. You register on the Uttarakhand Tourist Care portal, registrationandtouristcare.uk.gov.in, or on the Tourist Care Uttarakhand app. Create a tour with your dates and shrines, add each traveller's details, and download the registration letter with its QR code. Carry it with the same photo ID, because it is checked on the route and at each dham.",
    keyFacts: [
      { label: "Official site", value: "registrationandtouristcare.uk.gov.in" },
      { label: "App", value: "Tourist Care Uttarakhand, on Android and iPhone" },
      { label: "Fee", value: "None" },
      { label: "Who needs it", value: "Every pilgrim, and your vehicle" },
      { label: "Toll-free helpline", value: "1364" },
      { label: "Other numbers", value: "0135-2559898 and 0135-2552627" },
    ],
    sections: [
      {
        h: "How to register online, step by step",
        list: [
          "Open the official portal or app and create an account with your mobile number.",
          "Create a tour: choose your dates, the number of travellers and the dhams you will visit.",
          "Add each pilgrim's name, age, contact details and photo ID exactly as printed on the ID.",
          "Add your vehicle and driver details if you are going by your own or a hired car. An agent can give you these.",
          "Check the date against each shrine. Kedarnath and Badrinath need their own dates.",
          "Submit, then download the Yatra Registration Letter with the QR code for every traveller.",
        ],
      },
      {
        h: "Documents to keep ready",
        list: [
          "One government photo ID for each traveller. Aadhaar is the most common choice, and the name must match.",
          "A working mobile number for the one-time password and for alerts.",
          "An emergency contact who is not travelling with you.",
          "Vehicle number and driver's details, where you have them.",
          "A note of any serious medical condition and the medicines each person takes.",
        ],
      },
      {
        h: "When registration opens for 2027",
        p: [
          "No opening day for 2027 registration had been published when we checked on 1 January 2027. Last year it was reported to have opened in early March, about six weeks before the first temples. In 2027 the temples are expected to open later, so watch the portal from the start of March.",
          "Register as soon as your dates are firm. Pilgrim numbers are managed each day, and popular days in May and June are the first to fill.",
        ],
      },
      {
        h: "Offline registration counters",
        p: [
          "If you cannot register online, counters work during the season in Haridwar and Rishikesh, and at other points on the route. The official site names places such as Rahi Hotel in Haridwar, the Transit Camp in Rishikesh, and Vikasnagar on the Yamunotri side.",
          "Use the counters as a backup only. Queues are long in May and June, and the date you want may not be free. Families who arrive without registration sometimes lose a day or two waiting in Rishikesh.",
        ],
      },
      {
        h: "Where the registration is checked",
        p: [
          "Checks take place along the road and at the shrines. Points named on the official site include Barkot, Hina, Sonprayag, Pandukeshwar, Janki Chatti, and the temples at Gangotri, Kedarnath and Badrinath.",
          "Keep a printed copy in the car and a screenshot on your phone. Mobile signal is weak in many valleys, so do not rely on opening the app at the barrier. At some shrines you also collect a darshan token, which gives you a time to join the queue.",
        ],
      },
      {
        h: "Registration and helicopter tickets are separate",
        p: [
          "A helicopter ticket does not replace registration. For Kedarnath shuttle flights, complete the yatra registration first, then book on heliyatra.irctc.co.in. The temple committee states that shuttle tickets are sold only there.",
          "Use the same names, ages and ID in both places. A mismatch can stop a passenger at the helipad.",
        ],
      },
      {
        h: "Mistakes that cause trouble on the route",
        list: [
          "Registering one person and assuming the family is covered. Each traveller needs an entry.",
          "Using a nickname that does not match the ID.",
          "Choosing the same date for two shrines that are a day's drive apart.",
          "Paying an agent a government registration fee. There is none. An agent may charge for their own service, and should say so.",
          "Using a lookalike website. Type the address yourself and check that it ends in uk.gov.in.",
          "Forgetting to change the registration after the travel dates move.",
        ],
      },
      {
        h: "If your plans change",
        p: [
          "Log in and edit the tour before you travel. If the new date is not available, try a day earlier or later, or change the order of the shrines after speaking to your driver. Cancel the entry if you are not going, so someone else can use the day.",
          "If the road is closed by rain and you miss your date, go to the nearest counter or call 1364. Staff deal with this often in the monsoon months.",
        ],
      },
      {
        h: "Let your travel agent help, but keep the letter yourself",
        p: [
          "Most agents will register your group if you send the IDs. Ask for the QR letter for each person before the journey starts, and check the names and dates. Share your Char Dham plan on Tavel Package, and up to 3 verified agents will quote with registration help included.",
        ],
      },
    ],
    faqs: [
      { q: "Is Char Dham registration free?", a: "Yes. The official registration has no fee. Only an agent's own service can cost money." },
      { q: "Is registration needed for children?", a: "Yes. Add every traveller, including children, with their age and ID details." },
      { q: "Is Aadhaar compulsory for Char Dham registration?", a: "The portal asks for a valid photo ID, and Aadhaar is the one most people use. Check the accepted list on the portal, especially if you are travelling on a foreign passport." },
      { q: "Can I register for Kedarnath only?", a: "Yes. Create a tour with only Kedarnath and its date. You do not have to visit all four shrines." },
      { q: "What happens if I go without registration?", a: "You can be stopped at a check point and sent to a counter. You continue only after you have registered for an available date." },
    ],
  },
  {
    slug: "do-dham-yatra-itinerary",
    title: "Do Dham Yatra Itinerary: Kedarnath and Badrinath in 7 Days from Haridwar",
    description:
      "A day-by-day Do Dham Yatra plan for Kedarnath and Badrinath from Haridwar or Delhi, with road distances, the best order, night stops and spare days.",
    category: "Itineraries",
    destination: "uttarakhand",
    date: CHECKED,
    checked: CHECKED,
    sources: [RUDRAPRAYAG, PORTAL, BKTC],
    intro:
      "The Do Dham Yatra to Kedarnath and Badrinath takes 7 days from Haridwar or Rishikesh, and 8 from Delhi. Visit Kedarnath first, sleep one night near the temple, then drive through Chopta and Joshimath to Badrinath. The plan below keeps every driving day to about 200 km or less, and it can stretch to 9 days for parents or children.",
    keyFacts: [
      { label: "Days from Haridwar", value: "7, or 9 at an easy pace" },
      { label: "Days from Delhi", value: "8" },
      { label: "Longest walk", value: "16 to 17 km each way to Kedarnath" },
      { label: "Order", value: "Kedarnath, then Badrinath" },
      { label: "Best months", value: "May, June, September and October" },
    ],
    sections: [
      {
        h: "7-day Do Dham itinerary from Haridwar",
        days: [
          "Haridwar to Guptkashi, about 200 km. Stop at Devprayag to see the two rivers meet. Sleep early.",
          "Leave before sunrise for Sonprayag, 30 km. Take the shuttle to Gaurikund and start walking by 7 am. Reach Kedarnath in the afternoon, rest, and join the evening aarti.",
          "Morning darshan, then the short climb to Bhairavnath. Walk down by mid-afternoon and drive to Guptkashi.",
          "Guptkashi to Joshimath through Ukhimath and Chopta, about 160 km. This is a forest road with wide mountain views.",
          "Joshimath to Badrinath, 45 km. Bathe at Tapt Kund, have darshan, and stay the night.",
          "Visit Mana village early, then drive down to Rudraprayag or Srinagar (Garhwal).",
          "Return to Haridwar or Rishikesh by afternoon.",
        ],
      },
      {
        h: "8-day plan from Delhi",
        p: [
          "Add one day at the start. Take a morning train or cab to Haridwar or Rishikesh, about 220 to 240 km from Delhi, and watch the Ganga aarti. Then follow the same plan. On the last day, leave Rudraprayag early, reach Haridwar by lunch, and take an evening train home.",
          "If you fly, land at Jolly Grant airport near Dehradun before noon and sleep in Rishikesh, which is closer than Haridwar to the start of the hill road.",
          "An overnight bus to Rishikesh followed by a full day to Guptkashi saves a day, but the group will be tired before the walk. We do not suggest it for anyone over 50 or for families with children.",
        ],
      },
      {
        h: "Road distances on the Do Dham route",
        list: [
          "Delhi to Haridwar: about 220 km",
          "Haridwar to Guptkashi: about 200 km",
          "Guptkashi to Sonprayag: 30 km",
          "Sonprayag to Gaurikund: 5 km, by shuttle only",
          "Gaurikund to Kedarnath: 16 to 17 km on foot",
          "Guptkashi to Joshimath: about 160 km",
          "Joshimath to Badrinath: 45 km",
          "Badrinath to Haridwar: about 320 km",
        ],
      },
      {
        h: "Why Kedarnath comes first",
        p: [
          "It is the order of the full Char Dham Yatra, which moves from west to east. It is also practical. The Kedarnath walk is the hardest part, so do it while everyone is fresh. Badrinath has no climb, and its hot spring is a welcome stop for sore legs.",
          "If Kedarnath is shut by weather on your day, a good driver can swap the order. Tell your agent early so the hotels can be changed, and remember that the registration dates need to be edited too.",
        ],
      },
      {
        h: "Where to stay each night",
        list: [
          "Guptkashi, Phata or Sitapur before and after the walk. Guptkashi has the most hotels.",
          "Kedarnath for one night. Rooms, dormitories and tents are simple, so carry warm layers.",
          "Joshimath or Pipalkoti on the way to Badrinath.",
          "Badrinath for one night, within walking distance of the temple.",
          "Rudraprayag or Srinagar (Garhwal) on the way back.",
        ],
      },
      {
        h: "A slower 9-day version for parents",
        p: [
          "Break the first drive at Rudraprayag, so day two is short. Use a helicopter, palki or pony for Kedarnath. Keep a rest day at Guptkashi after the temple, with a short visit to Triyuginarayan or Ukhimath. Then take two days to reach Badrinath.",
          "This version also has room for a closed road. If nothing goes wrong, spend the extra day at Chopta or Auli.",
        ],
      },
      {
        h: "What to add if you have more time",
        list: [
          "Tungnath: a walk of about 3.5 km from Chopta. Add a night in Chopta.",
          "Auli: the meadow and ropeway town above Joshimath. Add a day.",
          "Triyuginarayan: near Sonprayag, linked to the wedding of Shiva and Parvati. Half a day.",
          "Valley of Flowers and Hemkund Sahib: from Govindghat, on the Badrinath road. Add three to four days, in July to September.",
        ],
      },
      {
        h: "Before you go",
        list: [
          "Register every traveller for both shrines on the official portal. It is free.",
          "Book the Kedarnath night first. It is the hardest room to find.",
          "Keep one spare day from July to mid-September.",
          "Do not plan any night driving. Last year, vehicles were stopped on hill roads from 10 pm to 4 am.",
          "Carry cash, as card machines and ATMs are unreliable beyond Guptkashi and Joshimath.",
        ],
      },
      {
        h: "Get this plan priced for your group",
        p: [
          "Send your dates, group size and the ages of the oldest and youngest travellers on Tavel Package. Up to 3 verified agents will price this same plan, so you can compare the vehicle, the hotels and the Kedarnath night side by side.",
        ],
      },
    ],
    faqs: [
      { q: "How many days are needed for Kedarnath and Badrinath together?", a: "Seven days from Haridwar or Rishikesh, and eight from Delhi. Nine days is more comfortable with parents." },
      { q: "How far is Badrinath from Kedarnath?", a: "After walking down to Gaurikund, it is about 240 km by road through Guptkashi and Joshimath." },
      { q: "Can I do Do Dham in 5 days from Haridwar?", a: "Only with a helicopter to Kedarnath, clear weather and very long drives. Most families find it too rushed." },
      { q: "Is there a direct road from Kedarnath to Badrinath?", a: "No. Kedarnath has no road. You return to Gaurikund on foot and drive around through Ukhimath and Chopta, or through Rudraprayag." },
      { q: "What is the best month for Do Dham Yatra?", a: "Late September to mid-October for clear weather and smaller crowds, or May and June if you need the school holidays." },
    ],
  },
  {
    slug: "do-dham-or-char-dham-yatra",
    title: "Do Dham or Char Dham Yatra: Which One Should You Choose?",
    description:
      "Do Dham covers Kedarnath and Badrinath in 7 days. Char Dham adds Yamunotri and Gangotri in 10 to 12. Compare days, walking, driving and who each suits.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: CHECKED,
    checked: CHECKED,
    sources: [PORTAL, RUDRAPRAYAG, BKTC],
    intro:
      "Choose the Do Dham Yatra if you have about a week: it covers Kedarnath and Badrinath in 6 to 7 days from Haridwar. Choose the Char Dham Yatra if you have 10 to 12 days and want the complete pilgrimage, which adds Yamunotri and Gangotri. Do Dham has one long walk. Char Dham has two, and about 600 km more driving.",
    keyFacts: [
      { label: "Do Dham", value: "Kedarnath and Badrinath, 6 to 7 days from Haridwar" },
      { label: "Char Dham", value: "Yamunotri, Gangotri, Kedarnath and Badrinath, 10 to 12 days" },
      { label: "Walks in Do Dham", value: "Kedarnath, 16 to 17 km each way" },
      { label: "Walks in Char Dham", value: "Kedarnath, and Yamunotri at about 6 km each way" },
      { label: "Registration", value: "Compulsory and free for both" },
    ],
    sections: [
      {
        h: "What each yatra covers",
        p: [
          "The Char Dham of Uttarakhand are four shrines visited from west to east. Yamunotri honours the goddess Yamuna, Gangotri the goddess Ganga, Kedarnath Lord Shiva, and Badrinath Lord Vishnu. The Do Dham Yatra is the second half of the same route.",
          "Do not confuse these with the all-India Char Dham of Badrinath, Dwarka, Puri and Rameswaram. The Himalayan circuit is sometimes called the Chota Char Dham for this reason.",
        ],
      },
      {
        h: "Days and driving compared",
        list: [
          "Do Dham from Haridwar: about 800 km by road and five to six days with driving.",
          "Char Dham from Haridwar: about 1,400 km by road and nine to ten days with driving.",
          "The hardest extra day in the Char Dham is Uttarkashi to Guptkashi, about 230 km of hill road.",
          "From Delhi, add a day at the start of either plan, and allow an evening to return.",
        ],
      },
      {
        h: "Walking and fitness",
        p: [
          "Both include Kedarnath, the longest walk, at 16 to 17 km each way from Gaurikund. Ponies, palkis and helicopters are alternatives. The Char Dham adds the Yamunotri path, which is about 6 km each way from Janki Chatti and steep in places.",
          "Gangotri and Badrinath need almost no walking. If your parents cannot manage either climb, a trip to those two, or to Badrinath alone, may suit them better than a Do Dham plan.",
        ],
      },
      {
        h: "Cost: what makes the difference",
        p: [
          "The Char Dham costs more mainly because you hire the vehicle and hotels for four or five extra days. The gap per person is smallest when five or six people share a vehicle. Pony, palki and helicopter charges for Kedarnath are the same on both trips.",
          "When you ask for quotes, ask for both plans on the same dates and with the same hotels. That shows you the real difference for your group.",
        ],
      },
      {
        h: "Choose Do Dham if",
        list: [
          "You have 7 to 9 days including travel to Haridwar.",
          "You are going with parents or children and want fewer long drives.",
          "You have already visited Gangotri or Yamunotri.",
          "You want time for Chopta, Tungnath or Auli on the way.",
          "You are travelling in the monsoon and want fewer days on risky roads.",
        ],
      },
      {
        h: "Choose Char Dham if",
        list: [
          "You want to complete the traditional yatra in its full order.",
          "You have at least 12 days including the journey from home.",
          "Your group is comfortable with early starts and changing hotels most nights.",
          "You are travelling in May, June, September or October.",
          "You may not be able to come back to the Himalaya for some years.",
        ],
      },
      {
        h: "A third choice: one dham at a time",
        p: [
          "Ek Dham trips are common and not a lesser pilgrimage. Kedarnath alone takes 4 to 5 days from Haridwar, and Badrinath alone about 4. Gangotri and Yamunotri together take about 6.",
          "Ek Dham is also the best way to find out how your family copes with hill roads and height. A short first trip to Badrinath tells you whether a longer yatra will be a joy or a strain, and it needs only one set of leave.",
          "Many families visit Kedarnath and Badrinath one year and the other two later. It costs more in total, but each trip is easier on older travellers.",
        ],
      },
      {
        h: "Seasons and dates are the same",
        p: [
          "All four temples open around April or May and close around Diwali, with Badrinath a few days later. For 2027, Gangotri and Yamunotri are expected to open on 9 May. Kedarnath and Badrinath are normally announced on 6 March and 11 February. Check that both your shrines are open before you fix a date in the first week.",
        ],
      },
      {
        h: "Still not sure?",
        p: [
          "Start with the oldest person in the group. If they can walk 5 km on flat ground without trouble, and sit in a car for eight hours, either trip is possible with enough days. If not, choose the shorter trip and use a helicopter or palki.",
          "Next, count the days honestly. Take away the time you need to reach Haridwar and get home, and keep one day spare. If ten or more days are left, the Char Dham is open to you. With six to nine, choose the Do Dham and enjoy it at a fair pace.",
          "Tell us who is travelling, and up to 3 verified agents will suggest the plan that fits and send written quotes.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between Do Dham and Char Dham?", a: "Do Dham covers Kedarnath and Badrinath. Char Dham covers those two plus Yamunotri and Gangotri." },
      { q: "Is Do Dham easier than Char Dham?", a: "Yes, overall. It is four to five days shorter and has one climb instead of two. The Kedarnath walk is the same in both." },
      { q: "Is it compulsory to visit all four dhams?", a: "No. You can register for and visit any one, two or all four." },
      { q: "Which is better for senior citizens?", a: "Do Dham over 8 or 9 days, with a helicopter or palki for Kedarnath. Badrinath alone is the easiest option." },
      { q: "Can I change from Do Dham to Char Dham later?", a: "Only before you travel. You need registration for the extra shrines, more hotel nights and a longer vehicle booking, and the order would start at Yamunotri." },
    ],
  },
  {
    slug: "kedarnath-helicopter-booking-guide",
    title: "Kedarnath Helicopter Booking: Official Site, Helipads, Rules and Fraud Warnings",
    description:
      "Kedarnath helicopter tickets are sold only on heliyatra.irctc.co.in. How booking works, helipads, ID and weight rules, weather cancellations and scams.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    city: "kedarnath",
    date: CHECKED,
    checked: CHECKED,
    sources: [
      BKTC,
      PORTAL,
      { label: "IRCTC HeliYatra: official booking site", url: "https://heliyatra.irctc.co.in/" },
      RUDRAPRAYAG,
    ],
    intro:
      "Kedarnath helicopter shuttle tickets are sold only on heliyatra.irctc.co.in. The temple committee and the Uttarakhand registration portal both say so. Complete your free yatra registration first, then book when a phase of seats is released. Flights leave from helipads around Phata, Sersi and Guptkashi, take a few minutes, and stop whenever the weather is poor. Nobody else can sell you a genuine shuttle ticket.",
    keyFacts: [
      { label: "Only booking site", value: "heliyatra.irctc.co.in" },
      { label: "Helipads", value: "Around Phata, Sersi and Guptkashi" },
      { label: "Needed first", value: "Char Dham registration for every passenger" },
      { label: "2027 booking dates", value: "Not announced as of 1 January 2027" },
      { label: "Kedarnath heli helpline", value: "+91 98709 63731 (Rudraprayag district)" },
    ],
    sections: [
      {
        h: "How to book a Kedarnath helicopter ticket",
        list: [
          "Register every passenger on the Uttarakhand Tourist Care portal and choose Kedarnath with a date.",
          "Create an account on heliyatra.irctc.co.in before the seats are released.",
          "Choose the helipad, date, time slot and return slot.",
          "Enter names, ages and ID exactly as on the registration.",
          "Pay online and download the ticket. Carry a print, the registration letter and the original ID.",
          "Reach the helipad well before your slot for weighing and checks.",
        ],
      },
      {
        h: "When seats open for 2027",
        p: [
          "No 2027 booking date had been published on 1 January 2027. In earlier seasons, seats were released in phases: one for the opening weeks and the early summer, and another for the autumn. Popular dates were taken within minutes.",
          "Kedarnath's opening date is normally declared on 6 March 2027. Check the HeliYatra site often after that. Keep your registration done and your group's IDs saved, so you can book as soon as a phase opens.",
        ],
      },
      {
        h: "Phata, Sersi or Guptkashi: choosing a helipad",
        p: [
          "All three areas lie on the road between Guptkashi and Sonprayag. Sersi and Phata are closer to Kedarnath, so the flight is shorter. Guptkashi has more hotels and saves you an early drive.",
          "Fares differ by helipad and are fixed for the season, so compare them on the official site. Then book a hotel near the helipad for the night before. An early slot is better, since cloud often builds up after midday.",
        ],
      },
      {
        h: "Rules on ID, seats and weight",
        list: [
          "The name and ID on the ticket must match the person who flies. Tickets cannot be passed to someone else.",
          "Last year, guides reported a limit of two tickets for each account, with up to six passengers on each. Check the current limit when you book.",
          "Every passenger is weighed. Heavier passengers may pay extra, and the pilot decides how people are seated.",
          "Carry only a small bag. Large luggage stays at your hotel.",
          "Tell the staff about pregnancy, recent surgery, or heart and lung conditions, and ask your doctor before you book.",
        ],
      },
      {
        h: "What happens if the weather is bad",
        p: [
          "Flights stop for fog, rain, low cloud or wind, sometimes for the whole day. A ticket is not a promise that you will fly. Operators may move you to a later slot if there is room, or cancel.",
          "Refunds for cancelled flights follow the terms shown on the HeliYatra site, and some charges may not come back. Get your ticket marked as not flown before you leave the helipad. Keep one spare day in your plan, and decide in advance who would walk, ride or wait if the flight does not go.",
        ],
      },
      {
        h: "How to avoid helicopter ticket fraud",
        list: [
          "Type heliyatra.irctc.co.in yourself. Do not open links from ads, messages or social media.",
          "Do not pay to a personal UPI ID or bank account for a helicopter ticket.",
          "Nobody can sell confirmed shuttle seats before the official release.",
          "Travel agents can plan the rest of your trip around a flight, but the shuttle ticket is booked in your name on the official site.",
          "If you have been cheated, call the national cybercrime helpline, 1930, at once.",
        ],
      },
      {
        h: "Shuttle flight or Char Dham helicopter package",
        p: [
          "The shuttle carries you only between a helipad near Guptkashi and Kedarnath. A Char Dham helicopter package is a private charter from Dehradun that visits all four shrines in about 5 to 6 days, or Kedarnath and Badrinath in one or two. Charters are sold by licensed operators and their agents, and not through the HeliYatra shuttle site.",
          "For a charter, ask for the operator's name, its licence, the luggage limit, what happens if one shrine cannot be reached, and the refund terms in writing.",
        ],
      },
      {
        h: "After you land at Kedarnath",
        p: [
          "You land at about 3,586 m within minutes, without the slow climb that helps the body adjust. Walk slowly, drink water and sit down if you feel dizzy. People who flew up sometimes feel the height more than those who walked.",
          "The temple is a short walk from the helipad. If your return slot is the same day, keep enough time for the queue. Phones were banned inside the temple premises last year, so use the lockers.",
        ],
      },
      {
        h: "If you cannot get a seat",
        list: [
          "Look again early in the morning and late at night, when cancelled seats may return.",
          "Try a weekday, or dates after mid-September.",
          "Use a pony or palki from Gaurikund, booked at the official counter.",
          "Walk up with one night near the temple, if everyone is fit.",
          "Visit Badrinath instead, which has no climb.",
        ],
      },
    ],
    faqs: [
      { q: "What is the official website for Kedarnath helicopter booking?", a: "heliyatra.irctc.co.in. The temple committee states that shuttle tickets can be booked only there." },
      { q: "When will Kedarnath helicopter booking start for 2027?", a: "No date had been announced as of 1 January 2027. Watch the official site after the temple's opening date is declared, normally on 6 March 2027." },
      { q: "How long is the Kedarnath helicopter ride?", a: "Under ten minutes from the helipads around Phata and Sersi, and slightly longer from Guptkashi." },
      { q: "Do I need registration if I go by helicopter?", a: "Yes. Every pilgrim needs the free Uttarakhand registration, including those who fly." },
      { q: "Can a travel agent book my Kedarnath helicopter?", a: "Shuttle tickets are issued on the IRCTC site in the passenger's name. Be careful with anyone who offers guaranteed seats or asks for payment outside it." },
    ],
  },
  {
    slug: "kedarnath-trek-distance-difficulty",
    title: "Kedarnath Trek: Distance, Time, Difficulty and How to Prepare",
    description:
      "The Kedarnath trek is 16 to 17 km each way from Gaurikund and takes 6 to 8 hours up. How hard it is, when to start, pony and palki options, and training.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    city: "kedarnath",
    date: CHECKED,
    checked: CHECKED,
    sources: [RUDRAPRAYAG, BKTC, PORTAL, ETV],
    intro:
      "The Kedarnath trek is 16 to 17 km each way from Gaurikund, and most fit walkers take 6 to 8 hours up and 4 to 6 hours down. It climbs from about 2,000 m to 3,586 m on a paved, well-used path. It is moderate to hard: the path is clear, but it is long, steady and high. Healthy beginners manage it with a few weeks of walking practice and a night at the top.",
    keyFacts: [
      { label: "Start", value: "Gaurikund, where the road ends" },
      { label: "Distance", value: "16 to 17 km each way" },
      { label: "Time up", value: "6 to 8 hours on foot" },
      { label: "Time down", value: "4 to 6 hours" },
      { label: "Temple altitude", value: "About 3,586 m" },
      { label: "Height gained", value: "About 1,600 m" },
    ],
    sections: [
      {
        h: "Why some pages say 14, 16, 17 or 18 km",
        p: [
          "The old path was about 14 km. The flood of June 2013 washed away the stretch around Rambara, and a new path was built on the other side of the river. The Rudraprayag district administration gives 17 km from Gaurikund, and most operators say 16. Some add the walk from Sonprayag or from the parking area.",
          "For planning, count on 17 km each way and be pleased if it feels shorter.",
        ],
      },
      {
        h: "The route, stage by stage",
        list: [
          "Sonprayag to Gaurikund: 5 km by shuttle. Private vehicles are not allowed beyond Sonprayag.",
          "Gaurikund to Jungle Chatti: a steady climb through forest. Warm up slowly here.",
          "Jungle Chatti to Bheembali: tea stalls, toilets and a medical post.",
          "Bheembali to Lincholi: the path crosses the river and turns steep. This is the hardest part.",
          "Lincholi to the base camp: higher, colder and more open.",
          "Base camp to the temple: the last stretch is fairly gentle, with the peaks in front of you.",
        ],
      },
      {
        h: "How difficult is the Kedarnath trek?",
        p: [
          "You do not need climbing skill or special equipment. The difficulty is the mix of distance, height and crowd. Above about 3,000 m the air holds less oxygen, so a pace that feels easy at home will leave you short of breath.",
          "Rain makes the stones slippery, and ponies share the path. Keep to the hill side when they pass. The walk down is hard on the knees, so a stick helps more then than on the way up.",
        ],
      },
      {
        h: "When to start and when to stop",
        p: [
          "Start from Gaurikund between 5 and 7 am. Staff stop new walkers once it is too late to arrive in daylight, and the cut-off can come earlier in bad weather. An early start also gets you past the steep part before the afternoon cloud and rain.",
          "If you are only at Bheembali by early afternoon, do not push on tired. Turn back, or take a pony from an official counter.",
        ],
      },
      {
        h: "A four-week plan to prepare",
        list: [
          "Week 1: walk 4 to 5 km on five days. Wear the shoes you will use on the trek.",
          "Week 2: walk 6 to 7 km, and climb stairs for 15 minutes on three days.",
          "Week 3: do one long walk of 10 km, and climb stairs with a small bag.",
          "Week 4: do one walk of 12 to 14 km early in the week, then rest for the last three days before you travel.",
          "See a doctor before week 1 if you are over 50, or have asthma, diabetes, high blood pressure or a heart condition.",
        ],
      },
      {
        h: "Altitude: what to watch for",
        p: [
          "Sleep one night around Guptkashi or Sonprayag before you climb. Walk slowly, drink water often, eat light meals and avoid alcohol and tobacco. A mild headache and poor sleep are common.",
          "A severe headache, vomiting, confusion, or breathlessness while resting are warning signs. Do not wait for morning. Go to the nearest medical post and start going down. Call 108 for an ambulance on the road.",
        ],
      },
      {
        h: "Pony, palki, porter or helicopter",
        list: [
          "Pony: 4 to 6 hours up. It saves your legs, but it is bumpy and cold.",
          "Palki or dandi: four people carry you. Best for elderly pilgrims who cannot ride.",
          "Porter with a basket: for small children and light adults, or for bags.",
          "Helicopter: from helipads near Phata, Sersi and Guptkashi, booked only on heliyatra.irctc.co.in.",
          "Hire only at the official counter, where the rate is displayed, and keep the slip until you are paid up and down.",
        ],
      },
      {
        h: "What to carry on the walk",
        list: [
          "A bag under 5 kg. Leave the rest at your hotel in Guptkashi or Sonprayag.",
          "Broken-in shoes with good grip, and two pairs of dry socks.",
          "Warm jacket, cap and gloves, even in June, and a full rain poncho.",
          "Water bottle, dry fruit, glucose or ORS, and your medicines.",
          "Registration letter, photo ID, cash, a torch and a power bank.",
        ],
      },
      {
        h: "Stay a night or return the same day?",
        p: [
          "Stay. Going up and down in one day means over 32 km at altitude, usually in the dark at one end. With a night at Kedarnath you see the evening aarti, have a shorter morning queue, and walk down rested.",
          "Rooms and tents near the temple are limited, so book before you leave home. Share your dates on Tavel Package, and up to 3 verified agents will quote with the Kedarnath night included.",
        ],
      },
    ],
    faqs: [
      { q: "How many hours does it take to climb Kedarnath?", a: "Six to eight hours for a fit walker. Slower walkers and families may need nine or ten, so start before 7 am." },
      { q: "Can a beginner do the Kedarnath trek?", a: "Yes, if healthy. Practise walking for about four weeks, go slowly and spend one night near the temple." },
      { q: "Is the Kedarnath trek safe in the rain?", a: "Light rain is manageable with a poncho and good shoes. In heavy rain the path can be closed for landslides, so follow the staff and wait." },
      { q: "Is there food and water on the Kedarnath trek?", a: "Yes. There are tea stalls, simple meals, water points and toilets through the season. Carry some snacks for the higher part." },
      { q: "How far is Gaurikund from Sonprayag?", a: "About 5 km. Private vehicles stop at Sonprayag and a shuttle covers this stretch." },
    ],
  },
  {
    slug: "char-dham-yatra-for-senior-citizens",
    title: "Char Dham Yatra for Senior Citizens: Pace, Palki, Helicopter and Health",
    description:
      "How to plan Char Dham with parents or senior citizens: 12 to 14 days, which shrines need a climb, palki and helicopter options, health checks and hotels.",
    category: "Pilgrimage",
    destination: "uttarakhand",
    date: CHECKED,
    checked: CHECKED,
    sources: [BKTC, PORTAL, RUDRAPRAYAG],
    intro:
      "Senior citizens can do the Char Dham Yatra with enough days and the right help on the two climbs. Plan 12 to 14 days instead of 10, take a palki or pony for the 6 km Yamunotri path, and use a helicopter or palki for Kedarnath. Gangotri and Badrinath are reached by road. See a doctor before booking, because all four shrines are at or above about 3,000 m.",
    keyFacts: [
      { label: "Days to allow", value: "12 to 14 from Haridwar" },
      { label: "No climb", value: "Gangotri and Badrinath" },
      { label: "Short climb", value: "Yamunotri, about 6 km each way" },
      { label: "Long climb", value: "Kedarnath, 16 to 17 km each way" },
      { label: "Ambulance", value: "108" },
      { label: "Easiest choice", value: "Badrinath alone, or Badrinath and Gangotri" },
    ],
    sections: [
      {
        h: "Start with a doctor, not a travel plan",
        p: [
          "In May last year Uttarakhand's Chief Secretary said that pilgrims above 60, and people who are ill, should be advised to avoid the yatra. Take that seriously before you decide. The temple committee also warns that pilgrims can face extreme cold, low humidity, strong sunlight, and reduced air and oxygen pressure. These affect older people more. Book a check-up four to six weeks ahead, and ask directly whether your parent should sleep above 3,000 m.",
          "Ask about heart disease, high blood pressure, asthma, diabetes, kidney trouble, recent surgery and blood thinners. If the doctor advises against Kedarnath, accept it and plan Badrinath or Haridwar. They are real pilgrimages too.",
        ],
      },
      {
        h: "13-day Char Dham plan for senior citizens",
        days: [
          "Haridwar, rest and Ganga aarti.",
          "Haridwar to Barkot, about 210 km, with long breaks.",
          "Rest day in Barkot to adjust to the height.",
          "Janki Chatti, then Yamunotri by palki or pony, and back to Barkot.",
          "Barkot to Uttarkashi, about 100 km.",
          "Gangotri by road, with a night in Harsil or Uttarkashi.",
          "Uttarkashi to Srinagar (Garhwal) or Rudraprayag, to break the long drive.",
          "Short drive to Guptkashi or Phata.",
          "Kedarnath by helicopter or palki.",
          "Spare day at Guptkashi for weather or rest.",
          "Guptkashi to Joshimath, about 160 km.",
          "Badrinath, 45 km. Darshan and night stay.",
          "Mana village by car, then start the return, with one night on the way to Haridwar.",
        ],
      },
      {
        h: "Getting to Yamunotri and Kedarnath without walking",
        list: [
          "Palki: carried by four people, and the steadiest choice for someone who cannot ride.",
          "Pony: faster, but it needs balance and a strong back. Not advised after hip, knee or spine surgery.",
          "Helicopter: to Kedarnath only, from helipads near Guptkashi. Tickets are sold only on heliyatra.irctc.co.in and depend on the weather.",
          "Wheelchair: useful at Badrinath and in hotels, but not on the climbs.",
          "Hire palkis and ponies at the official counter. Have a family member walk or ride close by.",
        ],
      },
      {
        h: "Choosing hotels for older travellers",
        list: [
          "Ask for a ground-floor room or a working lift. Many hill hotels have only stairs.",
          "Check for a western toilet, hot water and a heater, and ask if the heater costs extra.",
          "Stay in Barkot, Uttarkashi, Guptkashi and Joshimath, which are lower and warmer than the shrines.",
          "At Badrinath, choose a hotel near the temple on the flat side of the town.",
          "Keep the Kedarnath night only if the doctor agrees. With a helicopter you may be able to return the same day.",
        ],
      },
      {
        h: "The vehicle matters more than the hotel",
        p: [
          "Older travellers spend five to eight hours a day in the car. Ask for a vehicle with front-facing seats, a high step and space to stretch. An Innova-type car is easier for four people than a small sedan. Large groups should ask for a tempo traveller with pushback seats, and keep the front rows for seniors.",
          "Plan a stop every two hours. Leave by 7 am, so you arrive before dark.",
        ],
      },
      {
        h: "Medicines and things to carry",
        list: [
          "Regular medicines for the whole trip plus five extra days, split between two bags.",
          "Prescriptions, a recent ECG or reports, and the doctor's phone number.",
          "A blood pressure monitor or oximeter if your doctor suggests one.",
          "Thermals, a wool cap, gloves, warm socks and a hot-water bottle.",
          "A walking stick, non-slip shoes and a light folding stool for queues.",
          "ID cards and printed registration letters in a pouch around the neck.",
        ],
      },
      {
        h: "Warning signs to act on",
        p: [
          "Stop if a parent has chest pain, breathlessness while resting, a severe headache, vomiting, confusion or blue lips. Go to the nearest medical post and travel down at once. Call 108 for an ambulance. Do not wait to finish the darshan.",
          "Tiredness, a light headache and poor sleep are common on the first night. Rest, drink water, and do not go higher until they pass.",
        ],
      },
      {
        h: "Best months for seniors",
        p: [
          "Late May to mid-June has the mildest nights, but long queues. Mid-September to early October has shorter queues and cooler nights, and suits most seniors who can handle the cold. Avoid the opening week, the monsoon months of July and August, and the last ten days before the temples close.",
        ],
      },
      {
        h: "A shorter yatra may be the better one",
        list: [
          "Badrinath alone: about 4 to 5 days from Haridwar, with no climb.",
          "Badrinath and Gangotri: about 8 days, all by road.",
          "Do Dham with a helicopter to Kedarnath: 8 to 9 days.",
          "Char Dham by helicopter charter from Dehradun: about 5 to 6 days, for families who can meet the cost.",
        ],
        p: [
          "Tell us your parents' ages and any health limits on Tavel Package. Up to 3 verified agents will suggest a pace, a vehicle and hotels that suit them.",
        ],
      },
    ],
    faqs: [
      { q: "Is there an age limit for the Char Dham Yatra?", a: "We found no upper age limit on the official registration portal. Fitness matters more than age, so get a medical check-up first." },
      { q: "Which dham is easiest for senior citizens?", a: "Badrinath. The road reaches the town and the temple is a short walk away. Gangotri is also reached by road." },
      { q: "Can a 70-year-old go to Kedarnath?", a: "Many do, by helicopter or palki and with a doctor's clearance. Walking 16 to 17 km uphill is not advisable for most people of that age." },
      { q: "How many days should seniors keep for Char Dham?", a: "Twelve to fourteen days from Haridwar, with at least one rest day and one spare day for weather." },
      { q: "Are there doctors on the Char Dham route?", a: "Medical posts work along the route and on the Kedarnath path in the season, and 108 is the ambulance number. Serious cases are taken down to larger towns, so do not wait." },
    ],
  },
  {
    slug: "char-dham-yatra-route-distance",
    title: "Char Dham Yatra Route and Distances: Haridwar to All Four Shrines",
    description:
      "Char Dham route with distances: Haridwar to Yamunotri, Gangotri, Kedarnath and Badrinath, drive times, night stops, road ends and where landslides hit.",
    category: "Planning",
    destination: "uttarakhand",
    date: CHECKED,
    checked: CHECKED,
    sources: [RUDRAPRAYAG, PORTAL, OUTLOOK],
    intro:
      "The Char Dham route runs west to east: Haridwar, Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, Kedarnath, Joshimath, Badrinath and back to Haridwar. The full circuit is about 1,400 km by road, plus about 12 km of walking at Yamunotri and 32 to 34 km at Kedarnath. The longest day is Uttarkashi to Guptkashi, about 230 km. Allow 10 to 12 days.",
    keyFacts: [
      { label: "Full circuit from Haridwar", value: "About 1,400 km by road" },
      { label: "Order", value: "Yamunotri, Gangotri, Kedarnath, Badrinath" },
      { label: "Road ends at", value: "Janki Chatti for Yamunotri, Gaurikund for Kedarnath" },
      { label: "Road reaches", value: "Gangotri and Badrinath" },
      { label: "Average hill speed", value: "20 to 30 km an hour" },
    ],
    sections: [
      {
        h: "Distance chart for the whole route",
        list: [
          "Haridwar to Barkot: about 210 km, 7 to 8 hours",
          "Barkot to Janki Chatti: 45 km, about 2 hours",
          "Janki Chatti to Yamunotri: about 6 km on foot",
          "Barkot to Uttarkashi: about 100 km, 4 hours",
          "Uttarkashi to Gangotri: about 100 km, 4 hours",
          "Uttarkashi to Guptkashi: about 230 km, 9 to 10 hours",
          "Guptkashi to Sonprayag: 30 km, 1 hour or more in traffic",
          "Sonprayag to Gaurikund: 5 km by shuttle",
          "Gaurikund to Kedarnath: 16 to 17 km on foot",
          "Guptkashi to Joshimath: about 160 km, 6 to 7 hours",
          "Joshimath to Badrinath: 45 km, about 2 hours",
          "Badrinath to Haridwar: about 320 km, 10 to 12 hours over one or two days",
        ],
      },
      {
        h: "Stage 1: Haridwar to Yamunotri",
        p: [
          "The usual road climbs through Dehradun and Mussoorie, passes Kempty and follows the Yamuna valley to Barkot. In heavy traffic, drivers use the lower road through Vikasnagar. Barkot is the best night stop, with more hotels than Janki Chatti.",
          "Leave Barkot by 5 or 6 am. The 45 km to Janki Chatti is narrow near the top, and buses block it later in the day. The walk to the temple is about 6 km each way.",
        ],
      },
      {
        h: "Stage 2: Yamunotri to Gangotri",
        p: [
          "From Barkot the road crosses to the Bhagirathi valley and reaches Uttarkashi, the largest town on this side. Fill fuel, withdraw cash and buy medicines here.",
          "Gangotri is about 100 km further. The last part, through Harsil, has deodar forest and apple orchards. You can visit and return to Uttarkashi the same day, though a night in Harsil is more restful.",
        ],
      },
      {
        h: "Stage 3: Gangotri to Kedarnath",
        p: [
          "This is the hardest driving day. The road from Uttarkashi to Guptkashi is about 230 km, going past Tehri or through Chamba, then along the Mandakini valley. Start by 6 am. With parents or children, break it at Srinagar (Garhwal) or Rudraprayag.",
          "Private vehicles stop at Sonprayag. A shuttle takes you to Gaurikund, and the walk begins there. Leave large bags in your hotel.",
        ],
      },
      {
        h: "Stage 4: Kedarnath to Badrinath",
        p: [
          "There are two roads. The one through Ukhimath and Chopta is shorter and prettier, with narrow bends. The one through Rudraprayag and Karnaprayag is wider and is the usual choice in rain.",
          "Both meet at Chamoli and continue to Joshimath. From there Badrinath is 45 km, past Govindghat, the turning for Hemkund Sahib and the Valley of Flowers.",
        ],
      },
      {
        h: "Stage 5: Badrinath to Haridwar",
        p: [
          "The return follows the Alaknanda through the five river meetings: Vishnuprayag, Nandprayag, Karnaprayag, Rudraprayag and Devprayag. It is about 320 km. A full-day drive is possible, but a night at Rudraprayag or Srinagar (Garhwal) is safer and gives you time to stop.",
        ],
      },
      {
        h: "Why hill distances take so long",
        p: [
          "A map may show 200 km, but hill traffic moves at 20 to 30 km an hour. Add tea stops, road work, convoys and police checks. Last year, vehicles were stopped on the yatra roads from 10 pm to 4 am, so a late start can leave you short of your hotel.",
          "As a rule, plan no more than 200 km a day, and arrive by 5 pm.",
        ],
      },
      {
        h: "Places where the road often closes",
        list: [
          "The Joshimath to Badrinath road, near Pandukeshwar and the last climb.",
          "The Rudraprayag to Gaurikund road, in heavy rain.",
          "The Uttarkashi to Gangotri road, where the valley is narrow.",
          "The Barkot to Janki Chatti road, near the top.",
        ],
        p: [
          "Most closures last a few hours. In July and August they can last days. Ask the district control room before you start: Rudraprayag 01364-297878, Chamoli 01372-251437 and Uttarkashi 01374-222126.",
        ],
      },
      {
        h: "Can you drive your own car?",
        p: [
          "Yes, if you are used to hill roads. Use a car with good brakes, tyres and ground clearance. Register the vehicle along with the travellers, and check whether your vehicle needs a trip card or green card. Park at Sonprayag for Kedarnath, and at Janki Chatti for Yamunotri.",
          "If nobody in the group has driven in the mountains, hire a local driver. It is the best money you will spend on this trip.",
        ],
      },
      {
        h: "Get the route planned for you",
        p: [
          "Send your starting city and number of days on Tavel Package. Up to 3 verified agents will reply with night stops, driving hours and a written price for the same route.",
        ],
      },
    ],
    faqs: [
      { q: "What is the total distance of the Char Dham Yatra?", a: "About 1,400 km by road from Haridwar and back. From Delhi the round trip is about 1,850 km." },
      { q: "What is the correct route order for Char Dham?", a: "Yamunotri, Gangotri, Kedarnath and then Badrinath, from west to east." },
      { q: "How far is Kedarnath from Haridwar?", a: "About 235 km to Gaurikund by road, then 16 to 17 km on foot." },
      { q: "Which Char Dham is nearest to Haridwar?", a: "By road, Kedarnath's road head at Gaurikund and Yamunotri's at Janki Chatti are both roughly 235 to 255 km away. Both then need a walk." },
      { q: "Is there a train to the Char Dham?", a: "Not to the shrines. Trains reach Haridwar, Rishikesh and Dehradun. A new line from Rishikesh to Karnaprayag is being built, and we found no opening date for it." },
    ],
  },
];
