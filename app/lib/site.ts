/** Site structure and marketing copy shared between pages. */

export const CITY = "/swaminarayan-city";
export const CLUB = CITY + "/clubhouse";
export const HOMES = CITY + "/homes";
export const EAST = "/dombivli-east";

/** The menu: the group's pages only. The clubhouse and the homes are reached from the Swaminarayan City page and the footer. */
export const nav = [
  { href: "/", label: "Swaminarayan Group" },
  { href: CITY, label: "Swaminarayan City" },
  { href: EAST, label: "Dombivli East" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Book a visit" },
];

/** Every project by the group, and how far along it is. */
export const completed = ["Skylon", "Sky Avenue"];
export const beingBuilt = ["Swaminarayan City", "Sky Marina", "Sky Heights"];

/** Shops, food, bank and school inside the township. */
export const inTownship = ["KFC", "Pizza Hut", "Domino’s", "Belgian Waffle", "Zudio", "Reliance Smart", "MR DIY", "Red Tape", "Lookwell", "Clove Dental", "TJSB Bank", "Singhania School"];

export const projectNames = ["Swaminarayan City", "Dombivli East"];

/** What each place offers, and the line that sells it. Keyed by the ids in shoot.ts. */
export const rooms: Record<string, { pitch: string; inside: string[] }> = {
  arrival: {
    pitch: "The clubhouse entrance has a lion fountain, a covered porch and a front that lights up at night. It is the first thing your guests see.",
    inside: ["Lion fountain", "Covered porch", "Front lit up at night", "Glass entrance doors"],
  },
  lobby: {
    pitch: "A marble floor, a big chandelier under a golden dome and leather sofas. It feels like a hotel lobby, every day.",
    inside: ["Marble floor", "Chandelier under a golden dome", "Leather sofas", "Round sitting area"],
  },
  cinema: {
    pitch: "Your own mini theatre, close to home. Big leather recliner seats, set in rows like a real movie hall.",
    inside: ["Leather recliner seats", "Movie hall lighting", "Movie poster corridor"],
  },
  fitness: {
    pitch: "A full gym with big windows. Treadmills, cycles, weights and machines, all close to home.",
    inside: ["Treadmills and cycles by the windows", "Weights and machines", "Reception and sitting area"],
  },
  spa: {
    pitch: "Relax at the end of the week. Jacuzzi rooms, a sauna and a calm, quiet space.",
    inside: ["Jacuzzi rooms", "Sauna", "Buddha statue"],
  },
  games: {
    pitch: "Three billiards tables, plus table tennis, air hockey, foosball and chess. A fun place to spend the evening.",
    inside: ["Three billiards tables", "Table tennis and air hockey", "Foosball, chess and card tables"],
  },
  music: {
    pitch: "A real stage with drums, a keyboard and guitars, in a room with sound panels on the walls. For music lovers of every age.",
    inside: ["Stage", "Drums", "Keyboard and guitars", "Sound panels on the walls"],
  },
  kids: {
    pitch: "An indoor play room with a ball pool, slides and a climbing frame. Air conditioned, colourful and close to home.",
    inside: ["Ball pool", "Slides", "Climbing frame"],
  },
  library: {
    pitch: "A quiet place to read, study or work, close to home. Desks and shelves full of books.",
    inside: ["Book shelves", "Desks to work at"],
  },
  dance: {
    pitch: "A big studio with a mirror wall and stage lights. For a dance class in the morning and sangeet practice at night.",
    inside: ["Mirror wall", "Tall windows", "Stage lights", "Open floor"],
  },
  banquet: {
    pitch: "A big hall with a marble floor, tall windows and three crystal chandeliers. Book it for weddings, birthdays and your family’s special days.",
    inside: ["Marble floor", "Crystal chandeliers", "Tall windows"],
  },
  oak: {
    pitch: "Hidden Oak is the restaurant inside the clubhouse, with comfortable seating and a bar counter. Outside, there is a garden facing the sunset.",
    inside: ["Tables and seating by the windows", "Bar counter", "Corridor to the restaurant", "Garden with sit-outs"],
  },
};

export const cityFigures = [
  ["100+", "Acres"],
  ["₹44.99 L*", "Homes from"],
  ["6", "MahaRERA phases"],
  ["On site", "Railway station"],
];

export const groupFigures = [
  ["20", "Years building in Kalyan–Dombivli"],
  ["3,600+", "Families at home with us"],
  ["100+", "Acres at Swaminarayan City"],
  ["6", "MahaRERA phases registered"],
];

export const insideTownship = [
  "Nav Dombivli railway station, inside the township",
  "Maharashtra’s biggest Swaminarayan temple",
  "Singhania International School",
  "Shops: Zudio, Reliance Smart, MR DIY, Lenskart, KFC",
  "A big clubhouse, ready and open",
  "Gardens and walking paths by the river",
];

export const homeTypes = [
  { bhk: "1 BHK", name: "First home", copy: "A good first home. Bright, airy and easy to look after." },
  { bhk: "2 BHK", name: "Family home", copy: "More space for a growing family, with a separate living room and two bedrooms." },
  { bhk: "3 BHK", name: "Big family home", copy: "Our biggest home, with three bedrooms for large families." },
];

export const minutes = [
  ["0", "Nav Dombivli station, on site"],
  ["3", "Kopar station"],
  ["5", "Dombivli station"],
  ["15", "Thane and Viviana Mall"],
];

export const coming = [
  "Ring road from Kalyan and Shilphata to the Airoli freeway",
  "Ferry from Dombivli to Mira-Bhayandar and Vasai",
  "Metro Line 5: Thane, Bhiwandi and Kalyan",
  "Metro Line 4: Kasarvadavali to Wadala",
  "Balkum–Saket–Nashik highway link",
  "Kurla–Thane elevated rail corridor",
];

export const years = [
  ["2006", "Swaminarayan Group starts building homes in Kalyan–Dombivli."],
  ["2018", "The first phase of Swaminarayan City is registered."],
  ["2021", "Award at the Times Real Estate Conclave Awards."],
  ["2023", "Award at the TV9 Sweet Home Real Estate Excellence Awards."],
  ["Today", "More than 3,600 families live in homes we have built."],
];

export const awards = ["TV9 Sweet Home Real Estate Excellence Awards, 2023", "Times Real Estate Conclave Awards, 2021", "City Beautification & Cleanliness Award"];

export const reasons = [
  {
    title: "See it before you buy",
    copy: "The clubhouse at Swaminarayan City is built and open. On your site visit you walk through the mini theatre, the gym and the spa yourself. Every photograph on this site was taken there.",
    photo: "182526",
  },
  {
    title: "Everything inside the gates",
    copy: "A railway station, Singhania International School, Maharashtra’s biggest Swaminarayan temple and a high street with Zudio, Reliance Smart and KFC. Daily life stays within the township.",
    photo: "181129",
  },
  {
    title: "A river at your window",
    copy: "The towers look across the river to the hills, and the sun sets over the water every evening. It is the view people stay late on a site visit to see.",
    photo: "175605",
  },
  {
    title: "Within reach",
    copy: "1, 2 and 3 BHK homes from ₹44.99 Lacs*, with all-inclusive offers available. A relationship manager will take you through plans and current prices.",
    photo: "173544",
  },
];

export const faqs = [
  {
    q: "Where is Swaminarayan City?",
    a: "In Neo Thane, Dombivli West, next to the river. Nav Dombivli railway station is inside the township. Kopar station is about 3 minutes away and Dombivli station about 5 minutes away by road.",
  },
  {
    q: "What homes are available?",
    a: "1, 2 and 3 BHK homes at Tower Calista, starting from ₹44.99 Lacs*. Our team will share floor plans, the latest prices and which homes are available.",
  },
  {
    q: "Is the clubhouse ready?",
    a: "Yes. The clubhouse is ready and open. It has a lobby, a mini theatre, a spa, a gym, a games room, a kids’ play room, a music room, a library, a dance studio, a banquet hall and the Hidden Oak restaurant. The clubhouse photos on this website are real photos, taken there.",
  },
  {
    q: "What else is inside the township?",
    a: "Maharashtra’s biggest Swaminarayan temple, Singhania International School, shops like Zudio, Reliance Smart, MR DIY, Lenskart and KFC, a railway station, and gardens and walking paths along the river.",
  },
  {
    q: "Is the project registered with MahaRERA?",
    a: "Yes, in six phases: P51700018305, P51700019326, P51700031749, P51700049570, P51700055644 and PR1331012601194.",
  },
  {
    q: "How do I book a site visit?",
    a: "Fill in the form or call our sales team. We will fix a time for you, show you around the clubhouse and show you the homes.",
  },
];
