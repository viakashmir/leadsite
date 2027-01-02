// Origin-to-destination route pages: /{dest}-tourism/{city}/how-to-reach/{origin}-to-{city}.
//
// Road distance and drive time come from OpenStreetMap via OSRM
// (scripts/build-route-distances.ts writes route-distances.json); everything
// else is the destination's own transport facts below. Rules: fact-based, no
// fares or schedules (they change), no em dashes.

import { ORIGIN_CITIES } from "@/data/locations";
import { kashmirRouteNotes } from "@/data/kashmir-route-facts";
import distances from "@/data/route-distances.json";

export type Coord = { lat: number; lng: number };

export const ORIGIN_COORDS: Record<(typeof ORIGIN_CITIES)[number]["slug"], Coord & { airport: string }> = {
  delhi: { lat: 28.6139, lng: 77.209, airport: "Delhi (DEL)" },
  mumbai: { lat: 19.076, lng: 72.8777, airport: "Mumbai (BOM)" },
  bangalore: { lat: 12.9716, lng: 77.5946, airport: "Bengaluru (BLR)" },
  chennai: { lat: 13.0827, lng: 80.2707, airport: "Chennai (MAA)" },
  kolkata: { lat: 22.5726, lng: 88.3639, airport: "Kolkata (CCU)" },
  hyderabad: { lat: 17.385, lng: 78.4867, airport: "Hyderabad (HYD)" },
  pune: { lat: 18.5204, lng: 73.8567, airport: "Pune (PNQ)" },
  ahmedabad: { lat: 23.0225, lng: 72.5714, airport: "Ahmedabad (AMD)" },
  jaipur: { lat: 26.9124, lng: 75.7873, airport: "Jaipur (JAI)" },
  lucknow: { lat: 26.8467, lng: 80.9462, airport: "Lucknow (LKO)" },
  chandigarh: { lat: 30.7333, lng: 76.7794, airport: "Chandigarh (IXC)" },
  kochi: { lat: 9.9312, lng: 76.2673, airport: "Kochi (COK)" },
  gurgaon: { lat: 28.4595, lng: 77.0266, airport: "Delhi (DEL)" },
  amritsar: { lat: 31.634, lng: 74.8723, airport: "Amritsar (ATQ)" },
  jammu: { lat: 32.7266, lng: 74.857, airport: "Jammu (IXJ)" },
  shimla: { lat: 31.1048, lng: 77.1734, airport: "Chandigarh (IXC)" },
  dehradun: { lat: 30.3165, lng: 78.0322, airport: "Dehradun (DED)" },
  indore: { lat: 22.7196, lng: 75.8577, airport: "Indore (IDR)" },
  raipur: { lat: 21.2514, lng: 81.6296, airport: "Raipur (RPR)" },
  patna: { lat: 25.5941, lng: 85.1376, airport: "Patna (PAT)" },
  ranchi: { lat: 23.3441, lng: 85.3096, airport: "Ranchi (IXR)" },
  bhubaneswar: { lat: 20.2961, lng: 85.8245, airport: "Bhubaneswar (BBI)" },
  goa: { lat: 15.4909, lng: 73.8278, airport: "Goa (GOX or GOI)" },
  visakhapatnam: { lat: 17.6868, lng: 83.2185, airport: "Visakhapatnam (VTZ)" },
  puducherry: { lat: 11.9416, lng: 79.8083, airport: "Chennai (MAA)" },
  guwahati: { lat: 26.1445, lng: 91.7362, airport: "Guwahati (GAU)" },
  shillong: { lat: 25.5788, lng: 91.8933, airport: "Guwahati (GAU)" },
  gangtok: { lat: 27.3389, lng: 88.6065, airport: "Bagdogra (IXB) or Pakyong (PYG)" },
  itanagar: { lat: 27.0844, lng: 93.6053, airport: "Itanagar Hollongi (HGI)" },
  dimapur: { lat: 25.9091, lng: 93.7266, airport: "Dimapur (DMU)" },
  imphal: { lat: 24.817, lng: 93.9368, airport: "Imphal (IMF)" },
  aizawl: { lat: 23.7271, lng: 92.7176, airport: "Aizawl Lengpui (AJL)" },
  agartala: { lat: 23.8315, lng: 91.2868, airport: "Agartala (IXA)" },
  surat: { lat: 21.1702, lng: 72.8311, airport: "Surat (STV)" },
  vadodara: { lat: 22.3072, lng: 73.1812, airport: "Vadodara (BDQ)" },
  nagpur: { lat: 21.1458, lng: 79.0882, airport: "Nagpur (NAG)" },
  bhopal: { lat: 23.2599, lng: 77.4126, airport: "Bhopal (BHO)" },
  noida: { lat: 28.5355, lng: 77.391, airport: "Delhi (DEL)" },
  kanpur: { lat: 26.4499, lng: 80.3319, airport: "Lucknow (LKO) or Kanpur (KNU)" },
  varanasi: { lat: 25.3176, lng: 82.9739, airport: "Varanasi (VNS)" },
  agra: { lat: 27.1767, lng: 78.0081, airport: "Delhi (DEL) or Agra (AGR)" },
  ludhiana: { lat: 30.901, lng: 75.8573, airport: "Chandigarh (IXC) or Amritsar (ATQ)" },
  jalandhar: { lat: 31.326, lng: 75.5762, airport: "Amritsar (ATQ) or Adampur (AIP)" },
  nashik: { lat: 19.9975, lng: 73.7898, airport: "Mumbai (BOM) or Nashik (ISK)" },
  coimbatore: { lat: 11.0168, lng: 76.9558, airport: "Coimbatore (CJB)" },
  madurai: { lat: 9.9252, lng: 78.1198, airport: "Madurai (IXM)" },
  thiruvananthapuram: { lat: 8.5241, lng: 76.9366, airport: "Thiruvananthapuram (TRV)" },
  mysuru: { lat: 12.2958, lng: 76.6394, airport: "Bengaluru (BLR)" },
  ghaziabad: { lat: 28.6692, lng: 77.4538, airport: "Delhi (DEL)" },
  faridabad: { lat: 28.4089, lng: 77.3178, airport: "Delhi (DEL)" },
  meerut: { lat: 28.9845, lng: 77.7064, airport: "Delhi (DEL)" },
  aligarh: { lat: 27.8974, lng: 78.088, airport: "Delhi (DEL)" },
  moradabad: { lat: 28.8386, lng: 78.7733, airport: "Delhi (DEL)" },
  bareilly: { lat: 28.367, lng: 79.4304, airport: "Delhi (DEL)" },
  gorakhpur: { lat: 26.7606, lng: 83.3732, airport: "Gorakhpur (GOP)" },
  prayagraj: { lat: 25.4358, lng: 81.8463, airport: "Prayagraj (IXD)" },
  ambala: { lat: 30.3782, lng: 76.7767, airport: "Chandigarh (IXC)" },
  karnal: { lat: 29.6857, lng: 76.9905, airport: "Chandigarh (IXC) or Delhi (DEL)" },
  panipat: { lat: 29.3909, lng: 76.9635, airport: "Delhi (DEL)" },
  rohtak: { lat: 28.8955, lng: 76.6066, airport: "Delhi (DEL)" },
  hisar: { lat: 29.1492, lng: 75.7217, airport: "Delhi (DEL)" },
  panchkula: { lat: 30.6942, lng: 76.8606, airport: "Chandigarh (IXC)" },
  mohali: { lat: 30.7046, lng: 76.7179, airport: "Chandigarh (IXC)" },
  patiala: { lat: 30.3398, lng: 76.3869, airport: "Chandigarh (IXC)" },
  bathinda: { lat: 30.211, lng: 74.9455, airport: "Amritsar (ATQ)" },
  haridwar: { lat: 29.9457, lng: 78.1642, airport: "Dehradun (DED)" },
  ajmer: { lat: 26.4499, lng: 74.6399, airport: "Jaipur (JAI)" },
  alwar: { lat: 27.553, lng: 76.6346, airport: "Delhi (DEL)" },
  jodhpur: { lat: 26.2389, lng: 73.0243, airport: "Jodhpur (JDH)" },
  bikaner: { lat: 28.0229, lng: 73.3119, airport: "Bikaner (BKB) or Jaipur (JAI)" },
  kota: { lat: 25.2138, lng: 75.8648, airport: "Jaipur (JAI)" },
  udaipur: { lat: 24.5854, lng: 73.7125, airport: "Udaipur (UDR)" },
  rajkot: { lat: 22.3039, lng: 70.8022, airport: "Rajkot (HSR)" },
  bhavnagar: { lat: 21.7645, lng: 72.1519, airport: "Ahmedabad (AMD)" },
  gandhinagar: { lat: 23.2156, lng: 72.6369, airport: "Ahmedabad (AMD)" },
  "navi-mumbai": { lat: 19.033, lng: 73.0297, airport: "Mumbai (BOM)" },
  thane: { lat: 19.2183, lng: 72.9781, airport: "Mumbai (BOM)" },
  aurangabad: { lat: 19.8762, lng: 75.3433, airport: "Aurangabad (IXU)" },
  kolhapur: { lat: 16.705, lng: 74.2433, airport: "Pune (PNQ) or Mumbai (BOM)" },
  solapur: { lat: 17.6599, lng: 75.9064, airport: "Pune (PNQ)" },
  gwalior: { lat: 26.2183, lng: 78.1828, airport: "Delhi (DEL)" },
  jabalpur: { lat: 23.1815, lng: 79.9864, airport: "Jabalpur (JLR)" },
  ujjain: { lat: 23.1765, lng: 75.7885, airport: "Indore (IDR)" },
  bilaspur: { lat: 22.0797, lng: 82.1409, airport: "Raipur (RPR)" },
  howrah: { lat: 22.5958, lng: 88.2636, airport: "Kolkata (CCU)" },
  durgapur: { lat: 23.5204, lng: 87.3119, airport: "Durgapur (RDP)" },
  siliguri: { lat: 26.7271, lng: 88.3953, airport: "Bagdogra (IXB)" },
  dhanbad: { lat: 23.7957, lng: 86.4304, airport: "Ranchi (IXR)" },
  jamshedpur: { lat: 22.8046, lng: 86.2029, airport: "Ranchi (IXR)" },
  gaya: { lat: 24.7914, lng: 85.0002, airport: "Gaya (GAY) or Patna (PAT)" },
  muzaffarpur: { lat: 26.1197, lng: 85.391, airport: "Patna (PAT)" },
  bhagalpur: { lat: 25.2425, lng: 86.9842, airport: "Patna (PAT)" },
  cuttack: { lat: 20.4625, lng: 85.883, airport: "Bhubaneswar (BBI)" },
  rourkela: { lat: 22.2604, lng: 84.8536, airport: "Jharsuguda (JRG) or Ranchi (IXR)" },
  dibrugarh: { lat: 27.4728, lng: 94.912, airport: "Dibrugarh (DIB)" },
  hubballi: { lat: 15.3647, lng: 75.124, airport: "Hubballi (HBX)" },
  mangaluru: { lat: 12.9141, lng: 74.856, airport: "Mangaluru (IXE)" },
  belagavi: { lat: 15.8497, lng: 74.4977, airport: "Belagavi (IXG)" },
  kozhikode: { lat: 11.2588, lng: 75.7804, airport: "Kozhikode (CCJ)" },
  kannur: { lat: 11.8745, lng: 75.3704, airport: "Kannur (CNN)" },
  thrissur: { lat: 10.5276, lng: 76.2144, airport: "Kochi (COK)" },
  salem: { lat: 11.6643, lng: 78.146, airport: "Bengaluru (BLR)" },
  tiruchirappalli: { lat: 10.7905, lng: 78.7047, airport: "Tiruchirappalli (TRZ)" },
  vijayawada: { lat: 16.5062, lng: 80.648, airport: "Vijayawada (VGA)" },
  tirupati: { lat: 13.6288, lng: 79.4192, airport: "Tirupati (TIR)" },
  warangal: { lat: 17.9689, lng: 79.5941, airport: "Hyderabad (HYD)" },
};

export type RouteTarget = {
  city: string; // city slug
  destination: string; // destination slug
  name: string;
  coord: Coord;
  air: string; // nearest airports and how to continue
  rail: string; // nearest railheads and how to continue
  road: string; // last leg by road, highways, seasonal notes
  hub: string; // the airport most travellers from far away fly into
  bus?: string; // regular bus links (HRTC, Volvo) from hubs
  busFrom?: string[]; // origin slugs with regular direct buses (default Delhi, Chandigarh)
  origins?: string[]; // origins with a page (default MAIN_ORIGINS)
  season?: string; // when the road route is open, if seasonal
};

export const MAIN_ORIGINS = ["delhi", "mumbai", "bangalore", "chennai", "kolkata", "hyderabad", "pune", "ahmedabad", "jaipur", "lucknow", "chandigarh", "kochi"];

export const ROUTE_TARGETS: RouteTarget[] = [
  {
    city: "srinagar",
    hub: "Srinagar (SXR)",
    destination: "kashmir",
    name: "Srinagar",
    coord: { lat: 34.0716, lng: 74.8105 },
    air: "Srinagar airport (SXR) is about 12 to 15 km from Dal Lake. Non-stop flights come from Delhi, Mumbai, Bengaluru, Kolkata, Chandigarh and Jammu.",
    rail: "Srinagar has its own station, reached by Vande Bharat from Jammu Tawi and Katra.",
    road: "The last leg is NH 44 from Jammu through Udhampur, the Chenani-Nashri tunnel, Ramban and the Banihal tunnel. Drive it by day: landslides and snow can hold traffic at Ramban.",
    origins: [...MAIN_ORIGINS, "amritsar", "patna"],
  },
  {
    city: "katra",
    hub: "Jammu (IXJ)",
    destination: "kashmir",
    name: "Katra (Vaishno Devi)",
    coord: { lat: 32.9915, lng: 74.9318 },
    air: "Jammu airport (IXJ) is the nearest to Katra, 40 to 50 km and about 1.5 hours by cab.",
    rail: "Shri Mata Vaishno Devi Katra (SVDK) is the station in town.",
    road: "Katra is 40 to 50 km past Jammu, off NH 44, on a good road that stays open through the year.",
    origins: [...MAIN_ORIGINS, "amritsar", "patna", "jammu"],
  },
  {
    city: "gulmarg",
    hub: "Srinagar (SXR)",
    destination: "kashmir",
    name: "Gulmarg",
    coord: { lat: 34.056, lng: 74.388 },
    air: "Srinagar airport (SXR) is the nearest to Gulmarg, about 57 km by road.",
    rail: "Srinagar and Baramulla are the nearest stations.",
    road: "The last leg is NH 44 from Jammu through Udhampur, the Chenani-Nashri tunnel, Ramban and the Banihal tunnel. Drive it by day: landslides and snow can hold traffic at Ramban. From Srinagar it is 50 km more through Magam and Tangmarg.",
    origins: ["delhi", "chandigarh", "amritsar", "jammu"],
  },
  {
    city: "pahalgam",
    hub: "Srinagar (SXR)",
    destination: "kashmir",
    name: "Pahalgam",
    coord: { lat: 34.013, lng: 75.318 },
    air: "Srinagar airport (SXR) is the nearest to Pahalgam, about 98 km by road.",
    rail: "Anantnag is the nearest station, about 40 km away.",
    road: "The last leg is NH 44 from Jammu through Udhampur, the Chenani-Nashri tunnel, Ramban and the Banihal tunnel. Drive it by day: landslides and snow can hold traffic at Ramban. For Pahalgam, leave it at Khanabal near Anantnag.",
    origins: ["delhi", "chandigarh", "amritsar", "jammu"],
  },
  {
    city: "north-goa",
    hub: "Goa: Mopa (GOX) or Dabolim (GOI)",
    destination: "goa",
    name: "Goa",
    coord: { lat: 15.4909, lng: 73.8278 },
    air: "Goa has two airports: Manohar International at Mopa (GOX) in North Goa and Dabolim (GOI) near Vasco in South Goa. Both have direct flights from most major Indian cities.",
    rail: "Goa is on the Konkan Railway. Madgaon (Margao) is the main station for South Goa, and Thivim and Karmali serve North Goa and Panaji.",
    road: "Goa is reached by NH 66 along the coast from Mumbai and Mangaluru, and by NH 748 from Belagavi.",
    busFrom: ["mumbai", "pune", "bangalore"],
    bus: "KTC (Goa), MSRTC, KSRTC and private sleeper buses run overnight to Panaji, Mapusa and Margao from Mumbai, Pune and Bengaluru.",
  },
  {
    city: "manali",
    hub: "Chandigarh (IXC) or Bhuntar (KUU)",
    destination: "himachal",
    name: "Manali",
    coord: { lat: 32.2432, lng: 77.1892 },
    air: "The nearest airport is Bhuntar (KUU) near Kullu, about 50 km from Manali, with limited flights from Delhi. Chandigarh (IXC), about 300 km away, has far more flights and is the usual choice, followed by a taxi or bus.",
    rail: "There is no railway to Manali. The nearest practical railheads are Chandigarh and Kalka, about 300 km away; continue by bus or taxi via Mandi and Kullu.",
    road: "The last leg runs via Kiratpur, Bilaspur, Mandi and Kullu on NH 205 and NH 3.",
    bus: "HRTC and private Volvo buses run overnight to Manali from Delhi (Kashmere Gate, Majnu ka Tilla) and Chandigarh.",
  },
  {
    city: "shimla",
    hub: "Chandigarh (IXC)",
    destination: "himachal",
    name: "Shimla",
    coord: { lat: 31.1048, lng: 77.1734 },
    air: "Shimla's Jubbarhatti airport (SLV) has limited flights. Chandigarh (IXC), about 115 km away, is the usual airport, followed by a 3 to 4 hour drive.",
    rail: "Take a broad-gauge train to Kalka, then the UNESCO-listed Kalka Shimla toy train (96 km), or a bus or taxi (about 85 km).",
    road: "The last leg runs via Parwanoo, Dharampur and Solan on NH 5.",
    bus: "HRTC and private buses run to Shimla from Delhi, Chandigarh and Kalka through the day and overnight.",
  },
  {
    city: "dharamshala",
    hub: "Gaggal, Dharamshala (DHM)",
    destination: "himachal",
    name: "Dharamshala",
    coord: { lat: 32.219, lng: 76.3234 },
    air: "Gaggal airport (DHM), about 15 km from Dharamshala, has flights from Delhi. Amritsar and Chandigarh airports are 5 to 6 hours away by road.",
    rail: "Pathankot, about 90 km away, is the nearest broad-gauge station. The Kangra Valley narrow-gauge line runs from Pathankot towards Kangra.",
    road: "The last leg runs via Una and Kangra, or via Pathankot and Shahpur.",
    bus: "HRTC and private Volvo buses run overnight to Dharamshala and McLeodganj from Delhi and Chandigarh.",
  },
  {
    city: "kasol",
    hub: "Chandigarh (IXC) or Bhuntar (KUU)",
    destination: "himachal",
    name: "Kasol",
    coord: { lat: 32.01, lng: 77.315 },
    air: "Bhuntar airport (KUU) is about 30 km from Kasol, with limited flights from Delhi. Chandigarh (IXC) is about 280 km away.",
    rail: "There is no railway nearby. Chandigarh and Kalka are the practical railheads; continue by bus to Bhuntar and on to Kasol.",
    road: "The last leg turns off the Manali highway at Bhuntar and follows the Parvati river for about 30 km.",
    bus: "Overnight Volvo buses run from Delhi to Bhuntar and Kasol; local buses run from Bhuntar.",
  },
  {
    city: "spiti-valley",
    hub: "Chandigarh (IXC)",
    destination: "himachal",
    name: "Spiti Valley",
    coord: { lat: 32.2276, lng: 78.071 },
    air: "There is no airport in Spiti. Fly to Chandigarh, Shimla or Bhuntar and continue by road; Kaza is two days from Chandigarh.",
    rail: "The nearest railheads are Shimla (toy train from Kalka) and Chandigarh or Kalka on the broad gauge.",
    road: "Kaza is reached via Shimla, Kinnaur and Nako (open most of the year), or via Manali and Kunzum La (about June to October).",
    bus: "HRTC buses run to Reckong Peo from Delhi and Shimla, with connections to Kaza; in summer a bus runs Manali to Kaza.",
    season: "The Manali side over Kunzum La is usually open only from about June to October.",
  },
  {
    city: "leh",
    hub: "Leh (IXL)",
    destination: "ladakh",
    name: "Leh",
    coord: { lat: 34.1526, lng: 77.5771 },
    air: "Leh airport (IXL) has year-round direct flights from Delhi and seasonal direct flights from some other cities; otherwise connect through Delhi.",
    rail: "There is no railway in Ladakh. The nearest major stations are Jammu Tawi and Chandigarh, followed by two days by road.",
    road: "Leh is reached via Srinagar, Zojila and Kargil, or via Manali, the Atal Tunnel and Baralacha La. Both take two days from the last big town.",
    bus: "HRTC runs a seasonal Delhi to Leh and Manali to Leh bus, and J&K buses run Srinagar to Leh, usually from June to September.",
    season: "Both highways into Ladakh are usually open from about May or June to October.",
  },
  {
    city: "dalhousie",
    hub: "Amritsar (ATQ) or Gaggal (DHM)",
    destination: "himachal",
    name: "Dalhousie",
    coord: { lat: 32.5387, lng: 75.971 },
    air: "The nearest airports are Pathankot (IXP, limited flights), Gaggal near Dharamshala (DHM) and Amritsar (ATQ), about 190 km away.",
    rail: "Pathankot, about 80 km away, is the nearest broad-gauge station.",
    road: "The last leg runs from Pathankot via Banikhet.",
    bus: "HRTC buses run to Dalhousie from Delhi and Pathankot.",
  },
  {
    city: "kasauli",
    hub: "Chandigarh (IXC)",
    destination: "himachal",
    name: "Kasauli",
    coord: { lat: 30.901, lng: 76.965 },
    air: "Chandigarh (IXC), about 65 km away, is the nearest airport.",
    rail: "Kalka, about 40 km away, is the nearest broad-gauge station; the toy train stops at Dharampur, about 12 km from Kasauli.",
    road: "The last leg turns off the Shimla highway at Dharampur or Parwanoo.",
    bus: "Buses run to Kasauli from Chandigarh, Kalka and Delhi.",
  },
  {
    city: "jibhi",
    hub: "Chandigarh (IXC) or Bhuntar (KUU)",
    destination: "himachal",
    name: "Jibhi",
    coord: { lat: 31.5878, lng: 77.3644 },
    air: "Bhuntar airport (KUU), about 60 km away, has limited flights from Delhi. Chandigarh (IXC) is about 250 km away.",
    rail: "Chandigarh and Kalka are the practical railheads; continue by bus to Aut and on to Jibhi.",
    road: "The last leg leaves the Manali highway at Aut, goes through the Aut tunnel to Banjar and up to Jibhi.",
    bus: "Overnight Volvo buses from Delhi stop at Aut; local buses and taxis run to Banjar and Jibhi.",
  },
  {
    city: "kinnaur",
    hub: "Chandigarh (IXC)",
    destination: "himachal",
    name: "Kinnaur",
    coord: { lat: 31.537, lng: 78.258 },
    air: "There is no airport in Kinnaur. Fly to Chandigarh or Shimla and continue about 230 km by road to Kalpa.",
    rail: "Shimla (toy train from Kalka) and Chandigarh are the nearest railheads.",
    road: "Kalpa and Sangla are reached from Shimla along the Hindustan-Tibet road (NH 5) via Narkanda and Rampur.",
    bus: "HRTC buses run to Reckong Peo, below Kalpa, from Delhi and Shimla.",
  },
];

type Distance = { km: number; hours: number };
const DIST = distances as Record<string, Distance>;

export const routeSlug = (origin: string, city: string) => `${origin}-to-${city}`;

export function getRoute(citySlug: string, slug: string) {
  const target = ROUTE_TARGETS.find((t) => t.city === citySlug);
  const origin = ORIGIN_CITIES.find((o) => slug === routeSlug(o.slug, citySlug));
  if (!target || !origin || origin.slug === citySlug) return null;
  const dist = DIST[routeSlug(origin.slug, citySlug)];
  if (!dist) return null;
  return { target, origin, originInfo: ORIGIN_COORDS[origin.slug], dist, notes: kashmirRouteNotes(citySlug, origin.slug, origin.name) };
}

export function routesTo(citySlug: string) {
  return ORIGIN_CITIES.filter((o) => DIST[routeSlug(o.slug, citySlug)]).map((o) => ({
    origin: o,
    slug: routeSlug(o.slug, citySlug),
    dist: DIST[routeSlug(o.slug, citySlug)],
  }));
}

export function allRoutes() {
  return ROUTE_TARGETS.flatMap((t) => routesTo(t.city).map((r) => ({ ...r, target: t })));
}
