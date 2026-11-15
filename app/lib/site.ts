/** Site structure and marketing copy shared between pages. */

export const CITY = "/swaminarayan-city";
export const CLUB = CITY + "/clubhouse";
export const HOMES = CITY + "/homes";
export const EAST = "/dombivli-east";

export const nav = [
  { href: "/", label: "Swaminarayan Group" },
  { href: CITY, label: "Swaminarayan City" },
  { href: CLUB, label: "The clubhouse" },
  { href: HOMES, label: "Homes & prices" },
  { href: EAST, label: "Dombivli East" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Book a visit" },
];

export const projectNames = ["Swaminarayan City", "Dombivli East"];

/** What each place offers, and the line that sells it. Keyed by the ids in shoot.ts. */
export const rooms: Record<string, { pitch: string; inside: string[] }> = {
  arrival: {
    pitch: "You come home past a lion fountain, under a carriage porch, to a facade lit in gold. This is what your guests see first.",
    inside: ["Lion fountain forecourt", "Carriage porch", "Colonnaded facade, lit at night", "Glass entrance doors"],
  },
  lobby: {
    pitch: "An inlaid marble floor, a chandelier under a gold dome and leather lounges to wait in. A hotel-lobby welcome, every single day.",
    inside: ["Inlaid marble floor", "Chandelier under a gold dome", "Leather lounges", "The rotunda, ringed in brass lattice"],
  },
  cinema: {
    pitch: "Your own cinema, a lift ride from your sofa. Tiered leather recliners, the lights down, and nobody talking in the row behind.",
    inside: ["Tiered leather recliners", "Red cove lighting", "A poster-lined corridor"],
  },
  fitness: {
    pitch: "A full fitness club with a wall of windows. Cardio in the evening sun, a serious strength floor, and all of it downstairs.",
    inside: ["Cardio along the windows", "Strength floor with racks and plates", "Reception lounge"],
  },
  spa: {
    pitch: "The week ends here. Jacuzzi rooms, a timber-lined sauna and a quiet corridor that ends at a stone Buddha.",
    inside: ["Jacuzzi rooms", "Sauna", "Mosaic Buddha niche"],
  },
  games: {
    pitch: "Three billiards tables under a pressed ceiling, then table tennis, air hockey, foosball and chess. Evenings sort themselves out.",
    inside: ["Three billiards tables", "Table tennis and air hockey", "Foosball, chess and card tables"],
  },
  music: {
    pitch: "A real stage with a drum kit, keys and guitars, in a room built to hold the sound. For the band, or the child who wants to be one.",
    inside: ["Stage", "Drum kit", "Keyboard and guitars", "Acoustic panelling"],
  },
  kids: {
    pitch: "An indoor play room with a ball pool, slides and a climbing frame. Air conditioned, colourful and close to home.",
    inside: ["Ball pool", "Slides", "Climbing frame"],
  },
  library: {
    pitch: "Work from home without working at home. Shared desks and glass-fronted bookcases, a short walk from your front door.",
    inside: ["Glass-fronted bookcases", "Shared desks"],
  },
  dance: {
    pitch: "A long, curved studio with a mirror at one end, a wall of arches down the side and stage lighting overhead. For a dance class in the morning and sangeet rehearsals at night.",
    inside: ["Mirror wall", "Wall of arched windows", "Stage and effect lighting", "Open floor"],
  },
  banquet: {
    pitch: "A black and white marble floor, a wall of arched windows and three crystal chandeliers. The room for the days your family will talk about for years.",
    inside: ["Marble floor", "Crystal chandeliers", "Arched windows"],
  },
  oak: {
    pitch: "Hidden Oak is the clubhouse’s own restaurant: curved booths, wicker lamps and arched windows, with a bar of lit glass shelves. Outside, a lawn with canopies faces the sunset.",
    inside: ["Booths and tables by arched windows", "Bar counter", "Arched corridor", "Lawn with canopies"],
  },
};

export const cityFigures = [
  ["100+", "Acres"],
  ["₹44.99 L*", "Homes from"],
  ["6", "MahaRERA phases"],
  ["0 min", "To the railway station"],
];

export const groupFigures = [
  ["20", "Years building in Kalyan–Dombivli"],
  ["3,600+", "Families at home with us"],
  ["100+", "Acres at Swaminarayan City"],
  ["6", "MahaRERA phases registered"],
];

export const insideTownship = [
  "Nav Dombivli station within the premises",
  "Maharashtra’s biggest Swaminarayan temple",
  "Singhania International School",
  "A high street: Zudio, Reliance Smart, MR DIY, Lenskart, KFC",
  "A palace-style clubhouse, built and open",
  "Gardens and promenades beside the river",
];

export const homeTypes = [
  { bhk: "1 BHK", name: "The Essential", copy: "A smart first home, shaped around light and easy upkeep." },
  { bhk: "2 BHK", name: "The Signature", copy: "Room to grow, with separate living and private spaces." },
  { bhk: "3 BHK", name: "The Grand", copy: "The most expansive layout, for larger families." },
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
  ["2006", "Swaminarayan Group is founded, to build in Kalyan–Dombivli."],
  ["2018", "The first phase of Swaminarayan City is registered."],
  ["2021", "Recognised at the Times Real Estate Conclave Awards."],
  ["2023", "Recognised at the TV9 Sweet Home Real Estate Excellence Awards."],
  ["Today", "More than 3,600 families live in homes the group has built."],
];

export const awards = ["TV9 Sweet Home Real Estate Excellence Awards, 2023", "Times Real Estate Conclave Awards, 2021", "City Beautification & Cleanliness Award"];

export const reasons = [
  {
    title: "See it before you buy",
    copy: "The clubhouse at Swaminarayan City is built and open. On your site visit you walk through the cinema, the gym and the spa yourself. Every photograph on this site was taken there.",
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
    a: "In Neo Thane, Dombivli West, beside the river. Nav Dombivli station is within the premises; Kopar station is about three minutes away and Dombivli station about five (indicative, by road).",
  },
  {
    q: "What homes are available?",
    a: "1, 2 and 3 BHK residences at Tower Calista, from ₹44.99 Lacs*. A relationship manager will share floor plans, current prices and availability.",
  },
  {
    q: "Is the clubhouse ready?",
    a: "Yes. The clubhouse is built and open: lobby, rotunda, cinema, spa, fitness club, games, children’s play room, music room, library and work lounge, dance studio, banquet hall and the Hidden Oak restaurant. Every photograph on this site was taken there.",
  },
  {
    q: "What else is inside the township?",
    a: "Maharashtra’s biggest Swaminarayan temple, Singhania International School, a high street with Zudio, Reliance Smart, MR DIY, Lenskart and KFC, a railway station, and gardens and promenades along the river.",
  },
  {
    q: "Is the project registered with MahaRERA?",
    a: "Yes, in six phases: P51700018305, P51700019326, P51700031749, P51700049570, P51700055644 and PR1331012601194.",
  },
  {
    q: "How do I visit?",
    a: "Book a site visit with the form or call the sales team. A relationship manager will plan your visit, walk you through the clubhouse and show you the homes.",
  },
];
