// How to reach Kashmir from each city: facts for the "{origin} to {place}"
// route pages. Flight status, train links and hours match the "Kashmir tour
// packages from {city}" copy. No fares and no timings, which change often.

export type RouteNotes = { air: string; rail: string; bus: string; best: string; bestLabel: string };

// Cities with a non-stop flight to Srinagar (checked December 2026).
const NONSTOP: Record<string, string> = {
  delhi: "about 1.5 hours, with several flights a day",
  mumbai: "about 2.5 to 3 hours",
  bangalore: "about 3.5 to 4 hours",
  kolkata: "on some days, with one-stop flights through Delhi on the rest",
  chandigarh: "a short hop over the Pir Panjal",
  jammu: "less than an hour in the air",
};

const RAIL: Record<string, string> = {
  delhi: "Trains from New Delhi reach Katra in about 8 hours on the Vande Bharat, and overnight trains run to Jammu Tawi and Katra.",
  mumbai: "Long-distance trains from Mumbai take roughly 30 to 36 hours to Jammu Tawi or Katra.",
  bangalore: "The train from Bengaluru to Jammu takes two days or more, so most people fly at least one way.",
  chennai: "The Andaman Express links Chennai with Katra on some days. Plan for two days or more on board.",
  kolkata: "The Kolkata to Jammu Tawi Express and other trains take roughly a day and a half or more.",
  hyderabad: "Trains to Jammu Tawi or Katra take roughly a day and a half to two days, often with a change.",
  pune: "The Jhelum Express runs from Pune to Jammu Tawi and takes roughly a day and a half or more.",
  ahmedabad: "Trains to Jammu Tawi or Katra take roughly a day and a half.",
  jaipur: "Trains from Jaipur to Jammu Tawi take roughly 14 to 18 hours.",
  lucknow: "The Begampura Express and other trains take roughly 18 to 22 hours to Jammu Tawi.",
  chandigarh: "Trains run from Chandigarh and Ambala towards Jammu Tawi and Katra. Ambala has more choice.",
  kochi: "The rail journey from Kochi is one of the longest in India, so most travellers fly at least one way.",
  amritsar: "Trains from Amritsar reach Jammu Tawi or Katra, usually through Pathankot.",
  patna: "Trains run from Patna to Jammu Tawi and take a full day or more.",
  jammu: "",
};

// The last leg from Srinagar, for places beyond it.
const BEYOND: Record<string, string> = {
  gulmarg: "Gulmarg is about 50 km from Srinagar, 1.5 to 2 hours by cab. After snow you need chains or a 4x4 above Tangmarg.",
  pahalgam: "Pahalgam is about 95 km from Srinagar, 2.5 to 3 hours by cab. Coming by road from Jammu, turn off at Khanabal near Anantnag and save the drive into Srinagar.",
};

const VB = "From Katra or Jammu Tawi, change to the Vande Bharat over the Chenab Bridge. Katra to Srinagar takes about 3 hours.";
const BUS_CITIES = ["delhi", "chandigarh", "amritsar"];

export function kashmirRouteNotes(city: string, origin: string, originName: string): RouteNotes | null {
  if (!["srinagar", "gulmarg", "pahalgam", "katra"].includes(city) || !(origin in RAIL)) return null;
  const nonstop = NONSTOP[origin];
  const last = BEYOND[city] ? ` ${BEYOND[city]}` : "";

  if (city === "katra") {
    const near = origin === "jammu";
    return {
      air: near
        ? "There is no airport at Katra, and none is needed: Jammu to Katra is a short drive."
        : `Katra has no airport. The nearest is Jammu (IXJ), 40 to 50 km away and about 1.5 hours by cab. ${origin === "delhi" ? "Delhi has direct flights to Jammu." : `From ${originName}, most flights to Jammu connect through Delhi.`}`,
      rail: near
        ? "Local and long-distance trains connect Jammu Tawi with Shri Mata Vaishno Devi Katra. The walk to the shrine starts in Katra town, close to the station."
        : `${RAIL[origin]} If your train ends at Jammu Tawi, continue to Katra by local train, bus or cab, 40 to 50 km. The station for the shrine is Shri Mata Vaishno Devi Katra (SVDK).`,
      bus: near
        ? "Buses and shared cabs leave Jammu for Katra through the day, from the bus stand and outside the railway station."
        : BUS_CITIES.includes(origin)
          ? `Buses run from ${originName} to Katra and Jammu. The train is steadier in fog and rain.`
          : `There is no practical direct bus from ${originName}. Take a train or fly to Jammu, then a bus or cab to Katra.`,
      best: near
        ? "By cab, bus or local train. All take around 1.5 hours or less."
        : ["delhi", "chandigarh", "amritsar", "jaipur", "lucknow"].includes(origin)
          ? "By train to Katra or Jammu Tawi. It drops you closest to the start of the Vaishno Devi walk."
          : "Fly to Jammu through Delhi if time is short, or take the long-distance train if you have two spare days.",
      bestLabel: near ? "Cab or train" : ["delhi", "chandigarh", "amritsar", "jaipur", "lucknow"].includes(origin) ? "Train" : "Flight to Jammu",
    };
  }

  const near = origin === "jammu";
  return {
    air: `${nonstop ? `${originName} has non-stop flights to Srinagar (SXR): ${nonstop}.` : `There is no regular non-stop flight from ${originName} to Srinagar (SXR). Fly with one stop, usually through Delhi, and keep a safe gap between flights in winter fog.`} Morning flights are safer in winter, when afternoon snow or low cloud can delay landings.${last}`,
    rail: near
      ? `The Vande Bharat runs from Jammu Tawi to Srinagar in under five hours.${last}`
      : `${RAIL[origin]} ${VB} No train runs direct from ${originName} to Srinagar.${last}`,
    bus: near
      ? "Buses and shared cabs run on the Jammu to Srinagar highway by day. The train is faster and is not held up by landslides at Ramban."
      : BUS_CITIES.includes(origin)
        ? `Buses run from ${originName} to Jammu and Katra. From there the train to Srinagar beats the highway in bad weather.`
        : `There is no practical direct bus from ${originName} to Kashmir. Fly, or take a train to Jammu or Katra first.`,
    best: near
      ? "By Vande Bharat to Srinagar, or by cab if you want to stop at Patnitop on the way."
      : nonstop
        ? "By non-stop flight to Srinagar. Take the train through Katra if you want Vaishno Devi in the same trip."
        : origin === "amritsar"
          ? "By road with a night in Jammu, or by train to Katra and the Vande Bharat to Srinagar."
          : "By one-stop flight through Delhi. Take the train through Katra if you want Vaishno Devi in the same trip.",
    bestLabel: near ? "Vande Bharat" : origin === "amritsar" ? "Road or train" : nonstop ? "Non-stop flight" : "One-stop flight",
  };
}
