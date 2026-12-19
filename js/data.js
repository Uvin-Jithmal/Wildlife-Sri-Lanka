/* =========================================================
   SITE DATA — edit this file to update content.
   Anything in [ brackets ] is a placeholder to fill in later.
   ========================================================= */

const SITE = {
  name: "Rakwana Wild",            // [ working name — change to final business name ]
  tagline: "Guided by naturalists. Rooted in Rakwana.",
  phone: "[ phone ]",
  whatsapp: "",                    // e.g. "94771234567" (no + or spaces) — leave blank until ready
  email: "[ email ]",
  address: "[ address ], Rakwana, Sri Lanka",
  registration: "[ SLTDA registration no. ]",
  social: { facebook: "", instagram: "", youtube: "", tripadvisor: "" }
};

/* ---------- Experience categories ---------- */
const CATEGORIES = [
  { id: "wildlife",  name: "Wildlife Experiences",      icon: "frog",     blurb: "Night herping, endemic birds, bats, elephants and the small wonders of the forest floor." },
  { id: "hiking",    name: "Hiking & Trekking",         icon: "mountain", blurb: "From gentle rainforest walks to hard summit days and permit-only expeditions." },
  { id: "waterfall", name: "Waterfall Hunting",         icon: "water",    blurb: "Hidden falls fed by the Rakwana Hills, many unknown to tourist maps." },
  { id: "rainforest",name: "Rainforest Explorer",       icon: "leaf",     blurb: "Every gateway into Sinharaja, and what each one is best for." },
  { id: "mountain",  name: "Mountains & Viewpoints",    icon: "sun",      blurb: "Gongala, Bulutota Pass and misty tea-ridge sunrises." },
  { id: "cave",      name: "Caves & Adventure",         icon: "cave",     blurb: "A river cave full of bats, stream walks and wild corners." },
  { id: "photo",     name: "Photography & Macro",       icon: "camera",   blurb: "Night macro, misty landscapes and bird photography with a naturalist." },
  { id: "village",   name: "Village & Tea Life",        icon: "cup",      blurb: "Tea-estate walks, home-cooked food and local folklore." },
  { id: "diving",    name: "Diving & Marine",           icon: "wave",     blurb: "All-island diving with our marine specialist, following the calm coast." },
  { id: "education", name: "Education & Conservation",  icon: "book",     blurb: "Field trips, research support and citizen science." }
];

/* ---------- Activities (filterable) ----------
   difficulty: Easy | Moderate | Hard | Expedition
   time: Day | Night
   focus: birds | herps | mammals | insects | marine | landscape | culture
*/
const ACTIVITIES = [
  { title: "Morningside Night Herping Walk", cat: "wildlife", place: "Morningside", difficulty: "Moderate", time: "Night", duration: "3–4 hrs", focus: ["herps","insects"], permit: true, family: false, months: [5,6,7,8,9,10,11], desc: "Search the cloud forest for endemic shrub frogs, horned lizards and pit vipers. Look, photograph, never handle." },
  { title: "Sooriyakanda Herping & Forest Trail", cat: "wildlife", place: "Sooriyakanda", difficulty: "Moderate", time: "Night", duration: "3 hrs", focus: ["herps"], permit: false, family: false, months: [5,6,7,8,9,10,11,12], desc: "A small forest patch inside the tea country, known to scientists for its reptiles and amphibians." },
  { title: "Dawn Endemic Birding — Morningside", cat: "wildlife", place: "Morningside", difficulty: "Easy", time: "Day", duration: "4 hrs", focus: ["birds"], permit: true, family: true, months: [1,2,3,4,11,12], desc: "Part of the Morningside & Handapan Ella Plains Important Bird Area. Best at first light." },
  { title: "Butterflies of Kurulugala", cat: "wildlife", place: "Kurulugala", difficulty: "Easy", time: "Day", duration: "3 hrs", focus: ["insects","birds"], permit: true, family: true, months: [1,2,3,4,10,11,12], desc: "One of the best Sinharaja entrances for butterflies and mixed bird flocks." },
  { title: "Waulpane Bat Cave Expedition", cat: "cave", place: "Waulpane", difficulty: "Hard", time: "Day", duration: "Half day", focus: ["mammals"], permit: false, family: false, months: [1,2,3,4,6,7,8,9], desc: "Wade an underground river through a limestone cave home to a huge bat colony." },
  { title: "Udawalawe Safari + Elephant Transit Home", cat: "wildlife", place: "Udawalawe", difficulty: "Easy", time: "Day", duration: "Half day", focus: ["mammals","birds"], permit: false, family: true, months: [1,2,3,4,5,6,7,8,9,10,11,12], desc: "Wild elephant herds in the park, then orphaned calves at feeding time." },
  { title: "Pitadeniya Rainforest Walk", cat: "hiking", place: "Pitadeniya", difficulty: "Easy", time: "Day", duration: "3–4 hrs", focus: ["landscape","birds"], permit: true, family: true, months: [1,2,3,4,12], desc: "Hanging bridge, Kekuna Ella and Pathan Oya falls on a gentle rainforest trail." },
  { title: "Mulawella Peak Trail", cat: "hiking", place: "Kudawa", difficulty: "Moderate", time: "Day", duration: "Half day", focus: ["landscape","birds"], permit: true, family: false, months: [1,2,3,4,12], desc: "Climb from logged forest into forest that was never cut, to a windy rock summit." },
  { title: "Sinhagala Full-Day Trek", cat: "hiking", place: "Kudawa", difficulty: "Hard", time: "Day", duration: "Full day", focus: ["landscape","birds"], permit: true, family: false, months: [1,2,3,4,12], desc: "The long walk deep into Sinharaja to Lion Rock." },
  { title: "Gongala Summit Hike", cat: "mountain", place: "Gongala", difficulty: "Hard", time: "Day", duration: "5–6 hrs", focus: ["landscape","birds"], permit: true, family: false, months: [1,2,3,4,12], desc: "The 15th highest peak in Sri Lanka. Summit zone needs permission — we arrange it." },
  { title: "Handapan Ella Plains Expedition", cat: "hiking", place: "Handapan Ella", difficulty: "Expedition", time: "Day", duration: "Full day", focus: ["landscape","herps","birds"], permit: true, family: false, months: [1,2,3,4], desc: "Permit-only high plains trek with Forest Department approval." },
  { title: "Rakwana Waterfall Circuit", cat: "waterfall", place: "Rakwana", difficulty: "Moderate", time: "Day", duration: "Full day", focus: ["landscape"], permit: false, family: true, months: [5,6,7,8,9,10,11,12], desc: "Handapan Ella, Dalveen, Upper Galdola and Ereporu Ganga falls in one day." },
  { title: "Lankagama Waterfall Walk", cat: "waterfall", place: "Lankagama", difficulty: "Easy", time: "Day", duration: "3 hrs", focus: ["landscape"], permit: true, family: true, months: [5,6,7,8,9,10,11,12], desc: "Several waterfalls packed into a short walk at the forest edge." },
  { title: "Bulutota Pass Sunrise Drive", cat: "mountain", place: "Bulutota", difficulty: "Easy", time: "Day", duration: "2 hrs", focus: ["landscape"], permit: false, family: true, months: [1,2,3,4,12], desc: "Hairpin bends, mist rolling over the ridges, and early birds." },
  { title: "Night Macro Photography Workshop", cat: "photo", place: "Morningside", difficulty: "Moderate", time: "Night", duration: "4 hrs", focus: ["herps","insects"], permit: true, family: false, months: [5,6,7,8,9,10,11], desc: "Light, focus and field ethics for frogs, lizards and insects." },
  { title: "Tea Estate & Village Walk", cat: "village", place: "Rakwana", difficulty: "Easy", time: "Day", duration: "3 hrs", focus: ["culture"], permit: false, family: true, months: [1,2,3,4,5,6,7,8,9,10,11,12], desc: "Walk the tea ridges, meet the people, and end with a home-cooked lunch." },
  { title: "East Coast Diving — Trincomalee", cat: "diving", place: "Trincomalee", difficulty: "Moderate", time: "Day", duration: "Multi-day", focus: ["marine"], permit: false, family: false, months: [5,6,7,8,9,10], desc: "Pigeon Island and Trinco reefs and wrecks in the calm east-coast season." },
  { title: "South & West Coast Diving", cat: "diving", place: "Hikkaduwa / Unawatuna", difficulty: "Moderate", time: "Day", duration: "Multi-day", focus: ["marine"], permit: false, family: false, months: [11,12,1,2,3,4], desc: "Reefs, turtles and wrecks while the south-west sea is calm." },
  { title: "University Field Course", cat: "education", place: "Rakwana & Sinharaja", difficulty: "Moderate", time: "Day", duration: "Custom", focus: ["herps","birds","insects"], permit: true, family: false, months: [1,2,3,4,5,6,7,8,9,10,11,12], desc: "[ Details to add ] — fieldwork support for student and research groups." }
];

/* ---------- Rakwana zones ---------- */
const ZONES = [
  { name: "Zone A — Rakwana Hills & Eastern Sinharaja", places: ["Morningside","Sooriyakanda","Handapan Ella Falls & Plains","Dalveen Falls","Upper Galdola Ella","Ereporu Ganga Falls","Kudumiriya Forest","Delgoda Forest","Bulutota Pass"] },
  { name: "Zone B — Sinharaja North-West (Kudawa)", places: ["Sinhagala Trail","Mulawella Trail"] },
  { name: "Zone C — Southern Sinharaja & Deniyaya", places: ["Gongala","Pitadeniya","Kurulugala","Lankagama"] },
  { name: "Zone D — Dry Zone East & South", places: ["Udawalawe National Park","Elephant Transit Home","Waulpane Cave","Kalthota Duwili Ella","Bambarabotuwa Forest"] }
];

/* ---------- Map pins (approximate — verify before launch) ---------- */
const PINS = [
  { name: "Rakwana (base)", lat: 6.467, lng: 80.607, type: "base" },
  { name: "Morningside", lat: 6.40, lng: 80.63, type: "home" },
  { name: "Sinharaja — Kudawa", lat: 6.43, lng: 80.42, type: "home" },
  { name: "Gongala", lat: 6.37, lng: 80.65, type: "home" },
  { name: "Lankagama", lat: 6.37, lng: 80.47, type: "home" },
  { name: "Waulpane Cave", lat: 6.425, lng: 80.733, type: "home" },
  { name: "Udawalawe", lat: 6.47, lng: 80.89, type: "home" },
  { name: "Kithulgala", lat: 6.99, lng: 80.41, type: "island" },
  { name: "Horton Plains", lat: 6.80, lng: 80.80, type: "island" },
  { name: "Yala", lat: 6.37, lng: 81.52, type: "island" },
  { name: "Wilpattu", lat: 8.45, lng: 80.05, type: "island" },
  { name: "Wasgamuwa", lat: 7.72, lng: 80.93, type: "island" },
  { name: "Sigiriya & Minneriya", lat: 7.96, lng: 80.76, type: "island" },
  { name: "Mannar", lat: 8.98, lng: 79.90, type: "island" },
  { name: "Riverston", lat: 7.53, lng: 80.73, type: "island" },
  { name: "Knuckles", lat: 7.45, lng: 80.80, type: "island" },
  { name: "Runakanda", lat: 6.25, lng: 80.40, type: "island" },
  { name: "Trincomalee (diving)", lat: 8.65, lng: 81.21, type: "marine" },
  { name: "Hikkaduwa (diving)", lat: 6.14, lng: 80.10, type: "marine" }
];

/* ---------- All-island destinations ---------- */
const DESTINATIONS = [
  { name: "Kithulgala", type: "Lowland rainforest & river", best: "[ ___ ]", text: "Rainforest birding, river adventure and forest walks." },
  { name: "Horton Plains", type: "Cloud forest & grassland", best: "[ ___ ]", text: "World's End, highland endemics and cool misty mornings." },
  { name: "Yala", type: "Dry-zone national park", best: "Feb – Jul", text: "Leopard, sloth bear, elephant and birds. Some blocks can close in very dry spells — check our notice board." },
  { name: "Wilpattu", type: "Lakes & dry forest", best: "Feb – Oct", text: "The island's largest park: leopards and sloth bears among quiet forest lakes." },
  { name: "Wasgamuwa", type: "Dry-zone park", best: "[ ___ ]", text: "Elephants, sloth bears and birds away from the crowds." },
  { name: "Sigiriya & Minneriya", type: "Culture + wildlife", best: "Jul – Sep (Gathering)", text: "The rock fortress, plus the great elephant Gathering on the Minneriya tank." },
  { name: "Mannar", type: "Coastal wetlands", best: "[ ___ ]", text: "Wetland and migratory birds. [ details to verify ]" },
  { name: "Riverston", type: "Montane forest", best: "[ ___ ]", text: "Short hikes and big views on the Knuckles' western flank." },
  { name: "Knuckles", type: "Mountain range", best: "[ ___ ]", text: "Multi-day treks, endemic reptiles and cloud forest." },
  { name: "Runakanda", type: "Lowland rainforest", best: "[ ___ ]", text: "A quiet rainforest for birding and herping." },
  { name: "Diving coasts", type: "Marine", best: "West: Nov–Apr · East: May–Oct", text: "We follow the calm sea around the island. Led by Ayumi." }
];

/* ---------- Team ---------- */
const TEAM = [
  { name: "Uvin Pitigala",       role: "Naturalist", speciality: "[ speciality ]", languages: "[ languages ]", bio: "[ Short bio to add ]", fav: "[ favourite species ]", photo: "" },
  { name: "Janith Madushan",     role: "Naturalist", speciality: "[ speciality ]", languages: "[ languages ]", bio: "[ Short bio to add ]", fav: "[ favourite species ]", photo: "" },
  { name: "Waruni Thisera",      role: "Naturalist", speciality: "[ speciality ]", languages: "[ languages ]", bio: "[ Short bio to add ]", fav: "[ favourite species ]", photo: "" },
  { name: "Ayumi Wikramasinghe", role: "Naturalist — Diving & Marine", speciality: "Diving & marine life", languages: "[ languages ]", bio: "[ Short bio to add ] · Dive certification: [ level ]", fav: "[ favourite species ]", photo: "" }
];

/* ---------- Wildlife calendar (1 = Jan) ---------- */
const CALENDAR = {
  1:  { mood: "Peak dry season", items: ["Leopards in Yala & Wilpattu", "South & west coast diving", "Hill-country hikes: Horton Plains, Knuckles", "Drier Sinharaja trails, endemic bird flocks"] },
  2:  { mood: "Clear skies", items: ["Prime leopard month", "South-coast diving & whales", "Gongala and Sinhagala summit days", "Migratory birds still here"] },
  3:  { mood: "Hot and dry", items: ["Thin bush = great safari visibility", "Last strong weeks for west-coast diving", "Morningside dawn birding", "Handapan Ella plains expeditions (permit)"] },
  4:  { mood: "Inter-monsoon", items: ["Dive seasons switch coasts", "Leopards still strong", "Sinharaja before the rains", "Festival season [ add dates ]"] },
  5:  { mood: "Green season begins", items: ["Sloth bear season starts (palu fruit)", "East-coast diving opens at Trincomalee", "Rainforest Frog Season in Rakwana", "Waterfalls start to roar"] },
  6:  { mood: "Bears & frogs", items: ["Peak sloth bear sightings", "Good leopards, fewer crowds", "Night herping at its best", "Udawalawe elephants year-round"] },
  7:  { mood: "Gathering begins", items: ["Elephant Gathering at Minneriya", "Last of the palu fruit for bears", "Trincomalee diving & dolphins", "Waterfalls at full power"] },
  8:  { mood: "Big herds", items: ["Gathering at its height", "East-coast diving", "Frog & macro photography", "Cultural festivals [ add Esala Perahera dates ]"] },
  9:  { mood: "Late dry season", items: ["Gathering continues", "Calm east-coast seas", "Rainforest night walks", "Check park notices (drought closures possible)"] },
  10: { mood: "Shoulder season", items: ["Migratory birds arrive", "Post-monsoon waterfalls", "Quiet parks", "Last east-coast dives"] },
  11: { mood: "Birds on the move", items: ["Migrant birds everywhere", "West-coast diving returns", "Lush forests, fewer visitors", "Sooriyakanda herping"] },
  12: { mood: "Festive peak", items: ["Start of the main season", "Whales off the south coast", "Hill-country treks", "Book early for Christmas"] }
};

/* ---------- Seasonal collections ---------- */
const COLLECTIONS = [
  { name: "Rainforest Frog Season", months: "May – Sep", text: "Night herping in Morningside and Sooriyakanda when the rain brings the forest alive." },
  { name: "Bears & Leopards",       months: "May – Jul", text: "Wilpattu and Yala during palu-fruit season." },
  { name: "The Gathering",          months: "Jul – Sep", text: "Minneriya's elephant herds plus Sigiriya." },
  { name: "East Coast Blue",        months: "May – Oct", text: "Diving with Ayumi around Trincomalee." },
  { name: "Waterfalls at Full Power",months: "Jun – Nov", text: "The Rakwana circuit and Lankagama falls in flood." },
  { name: "Birds on the Move",      months: "Oct – Nov", text: "Migrants arriving across wetlands and forests." }
];

/* ---------- Site notices (park / weather status) ---------- */
const NOTICES = [
  // { text: "Yala Blocks 1 & 2 closed until [date] due to drought.", updated: "2026-09-14" }
];
