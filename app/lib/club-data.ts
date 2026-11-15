// Actual photographs of the clubhouse at Swaminarayan City (shoot: 28 October 2026).
// Files live in /public/club and were exported at 2400px on the long edge.

export type ClubPhoto = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** object-position when the photo is cropped into a frame */
  pos?: string;
};

const p = (slug: string, alt: string, w: number, h: number, pos?: string): ClubPhoto => ({
  src: "/club/" + slug + ".webp",
  alt,
  w,
  h,
  pos,
});

const L = [2400, 1351] as const; // 16:9 landscape
const L43 = [2400, 1800] as const; // 4:3 landscape
const P34 = [1800, 2400] as const; // 3:4 portrait

export const photos = {
  palaceDusk: p("palace-dusk", "The clubhouse lit at dusk, with its fountain and Swaminarayan City signage", ...L, "50% 60%"),
  palaceDuskTall: p("palace-dusk-tall", "The palace-style clubhouse and fountain at dusk", ...P34, "50% 55%"),
  palaceFountain: p("palace-fountain", "Lion fountain in front of the illuminated clubhouse", ...L43),
  palaceFacade: p("palace-facade", "Colonnaded clubhouse facade washed in warm light", ...L),
  palaceDoors: p("palace-doors", "Grand glass entrance doors beneath the Swaminarayan City name", ...L),
  palaceDay: p("palace-day", "The clubhouse seen from a tower above, by day", ...L),
  lobbyRotunda: p("lobby-rotunda", "Rotunda with a gold-leaf dome, crystal chandelier and brass lattice seating", ...L43),
  lobbyHall: p("lobby-hall", "Marble lobby with inlaid floor and chandelier", ...P34),
  lobbyBrass: p("lobby-brass", "Detail of the brass lattice around the rotunda seating", ...P34),
  lobbyLounge: p("lobby-lounge", "Lobby lounge with leather sofas and palms", ...L),
  lobbyChandelier: p("lobby-chandelier", "Looking up into a chandelier set in a gold-leaf dome", ...P34),
  cinemaRed: p("cinema-red", "The cinema in red cove lighting, rows of recliners", ...L43),
  cinemaRecliners: p("cinema-recliners", "Leather recliners in the cinema", ...P34),
  cinemaScreen: p("cinema-screen", "View to the cinema screen between recliners", ...L),
  spaJacuzzi: p("spa-jacuzzi", "Jacuzzi glowing in a dimly lit spa room", ...L43),
  spaJacuzziWarm: p("spa-jacuzzi-warm", "Second jacuzzi room in warm light", ...L43),
  spaSauna: p("spa-sauna", "Timber-lined steam room with bench seating", ...L43),
  spaBuddha: p("spa-buddha", "Buddha sculpture in a mosaic-tiled spa niche", ...L),
  spaNiche: p("spa-niche", "Arched mosaic niche at the spa entrance", 1351, 2400),
  gymCardio: p("gym-cardio", "Cardio floor with treadmills beside tall windows", ...L43),
  gymStrength: p("gym-strength", "Strength zone with racks and a boxing bag", ...L),
  gymFloor: p("gym-floor", "The full fitness floor, strength and cardio", ...L),
  gymReception: p("gym-reception", "Fitness reception with a book-matched marble wall", ...L43),
  gymDoors: p("gym-doors", "Arched fluted-glass doors into the fitness club", ...P34),
  billiards: p("billiards", "Billiards room with three tables under halo lights", ...L),
  billiardsClose: p("billiards-close", "Racked balls on a billiards table", ...L43),
  tableTennis: p("table-tennis", "Table tennis beneath arched windows", ...L),
  gamesLounge: p("games-lounge", "Games lounge with card tables and foosball", ...L43),
  kidsZone: p("kids-zone", "Children’s play zone with ball pool and slides", ...L),
  kidsZone2: p("kids-zone-2", "Ball pool and slides in the children’s play zone", ...L43),
  musicStudio: p("music-studio", "Music room stage with drums, keys and guitars", ...L),
  library: p("library", "Library shelves behind arched glass doors", ...L),
  workLounge: p("work-lounge", "Work lounge with shared desks", ...L),
  hall: p("hall", "Multipurpose hall with arched windows and stage lighting", ...P34),
  hiddenOak: p("hidden-oak", "Hidden Oak dining room with rattan pendants and arched windows", ...L43),
  hiddenOakEntry: p("hidden-oak-entry", "Entrance to Hidden Oak riverview dining", ...P34),
  gardenSunset: p("garden-sunset", "Garden seating under canopies at sunset", ...P34),
  garden: p("garden", "Stepping-stone path through the garden lawn", ...L),
  riverSunset: p("river-sunset", "Sunset over the river and hills, seen from a tower", ...L),
  riverSunset2: p("river-sunset-2", "The sun setting over the river wetlands", ...L43),
  detailGarden: p("detail-garden", "Living moss wall marking the landscape garden", ...P34),
  detailCraft: p("detail-craft", "Hand-sculpted wall with water feature and seating signage", ...P34),
};

const P916 = [1351, 2400] as const; // 9:16 portrait

/** The rest of the shoot, added for the clubhouse walkthrough and the full gallery. */
export const more = {
  entrance: p("a-entrance", "The clubhouse entrance and fountain lit at dusk", ...L),
  portico: p("a-portico", "The lit portico and carriage porch at dusk", ...L),
  side: p("a-side", "A lit corner of the clubhouse against the evening sky", ...P916),
  fountainTall: p("a-fountain-tall", "The lion fountain before the clubhouse at dusk", ...P34),
  fromWindow: p("a-from-window", "The forecourt fountain seen from an upper window", ...P34),
  above: p("a-above", "The clubhouse and a residential tower seen from above", ...L),
  aboveTall: p("a-above-tall", "The clubhouse beside the river, seen from a tower", ...P916),
  dayTall: p("a-day-tall", "The clubhouse facade by day", ...P34),
  towers: p("t-towers", "Residential towers at Swaminarayan City", ...P916),
  roof: p("t-roof", "The clubhouse roof and the river wetlands beyond", ...P34),
  doorsOut: p("l-doors-out", "The clubhouse doors beneath the Swaminarayan City name", ...P34),
  reception: p("l-reception", "The marble reception in the lobby", ...L),
  rotunda2: p("l-rotunda-2", "The rotunda, its gold-leaf dome and brass lattice seating", ...L43),
  innerDoors: p("l-inner-doors", "Leaded-glass doors off the lobby", ...P916),
  sofa: p("l-sofa", "Leather sofas in the lobby lounge", ...P916),
  cinemaWide: p("c-red-wide", "Tiered cinema seating in red light", ...L43),
  cinemaRedScreen: p("c-red-screen", "The cinema screen glowing red between recliners", ...P34),
  cinemaHouse: p("c-house", "The cinema with house lights up", ...L43),
  cinemaFront: p("c-front", "Recliners facing the cinema screen", ...L),
  cinemaLogo: p("c-logo", "Recliners embroidered with the Swaminarayan City mark", ...L),
  cinemaGlow: p("c-red-glow", "Red cove lighting framing the cinema screen", ...L),
  cinemaPosters: p("c-posters", "Film posters lining the corridor to the cinema", ...P34),
  spaWarm2: p("s-warm-2", "A jacuzzi room in warm light", ...L43),
  spaGreen: p("s-green", "Jacuzzi water glowing green", ...L43),
  spaJets: p("s-jets", "Detail of a jacuzzi and its jets", ...L43),
  spaMassage: p("s-massage", "A treatment room lined in grey stone", ...L),
  spaSwirl: p("s-swirl", "Water swirling in a jacuzzi", ...P34),
  gymCardio2: p("f-cardio-2", "Treadmills along the windows of the fitness club", ...L43),
  gymFloor2: p("f-floor-2", "The strength floor under linear lights", ...L),
  gymAisle: p("f-aisle", "A long aisle of strength machines", ...L),
  gymBag: p("f-bag", "A boxing bag in the strength zone", ...L),
  gymArchDoor: p("f-arch-door", "An arched glass door into the fitness club", ...P916),
  gymLounge: p("f-lounge", "The fitness club lounge and reception", ...L43),
  gymWindows: p("f-windows", "Cardio machines in afternoon light", ...L),
  cue: p("g-cue", "A cue resting on a billiards table", ...P34),
  cues: p("g-cues", "Two cues crossed on red baize", ...P916),
  tt: p("g-tt", "Table tennis beneath arched windows", ...L),
  foosball: p("g-foosball", "A foosball table in the games lounge", ...P34),
  chess: p("g-chess", "A chessboard in the games lounge", ...P916),
  ballpool: p("k-ballpool", "Slides tumbling into the ball pool", ...L43),
  duck: p("k-duck", "The children’s play zone with its ball pool and slides", ...L),
  stage2: p("m-stage-2", "The music room stage, lit blue", ...L),
  drummer: p("m-drummer", "A drummer at the kit in the music room", ...L),
  keys: p("m-keys", "Keyboard and drums in the music room", ...L),
  library2: p("lib-2", "Library shelves and reading desks", ...P34),
  work2: p("work-2", "Shared desks in the work lounge", ...P34),
  hall2: p("hall-2", "The hall under coloured stage light", ...P34),
  hallArches: p("hall-arches", "The hall’s wall of arched windows", ...L),
  oakCorridor: p("h-corridor", "The arched corridor to Hidden Oak", ...P34),
  oakSign: p("h-sign", "The Hidden Oak sign, lit in gold", ...P34),
  gardenSunset2: p("gs-2", "Garden canopies at sunset", ...P34),
  umbrellas: p("gs-umbrellas", "Canopies silhouetted against the setting sun", ...P34),
  horse: p("g-horse", "A white horse sculpture in the garden", ...P34),
  signLibrary: p("sign-library", "Hand-sculpted library signage", ...P34),
  signWater: p("sign-water", "Hand-sculpted water feature", ...P34),
  signCafe: p("sign-cafe", "Hand-sculpted cafeteria signage", ...P34),
  signWork: p("sign-work", "Hand-sculpted work lounge signage", ...P34),
  signCarrom: p("sign-carrom", "Carrom signage with inset carrom pieces", ...P34),
  signMusic: p("sign-music", "Music room signage with a sculpted projector", ...P34),
  signGym: p("sign-gym", "Sculpted signage for the gym, jogging track and steam room", ...P34),
  river1: p("r-1", "The sun low over the river and hills", ...L),
  river2: p("r-2", "A red sun sinking towards the hills", ...L),
  river3: p("r-3", "The last of the sun over the river", ...L),
  river5: p("r-5", "Sunset over the wetlands", ...P34),
  river7: p("r-7", "The river bridge at sunset", ...P34),
};

/** The best of the shoot, chosen in a second pass over all 328 originals. */
export const best = {
  forecourt: p("x-forecourt", "The lion fountain and the clubhouse entrance, lit at dusk", ...L),
  porch: p("x-porch", "The carriage porch and its carved columns, lit at dusk", ...L),
  fountainWide: p("x-fountain-wide", "The forecourt, its fountain and the clubhouse at dusk", ...L),
  aboveDusk: p("x-above-dusk", "The clubhouse seen from a tower at dusk", ...L),
  lobbyLounge: p("x-lobby-lounge", "Leather lounges and palms in the marble lobby", ...P916),
  cinemaSide: p("x-cinema-side", "The cinema screen framed in red cove light", ...L),
  spaWindow: p("x-spa-window", "A jacuzzi room beside a wall of frosted glass", ...L),
  gymStrength: p("x-gym-strength", "The strength floor of the fitness club", ...L),
  billiardsArch: p("x-billiards-arch", "A billiards table beneath a ring light and an arched window", ...P916),
  gamesLounge: p("x-games-lounge", "Card tables and foosball in the games lounge", ...L43),
  workWide: p("x-work-wide", "The work lounge, its shared desks and library shelves", ...L),
  riverWide: p("x-river-wide", "The sun setting over the river, seen from a tower", ...L),
};

export type Chapter = {
  id: string;
  no: string;
  name: string;
  /** Title; the part inside *asterisks* is set in italic gold. */
  title: string;
  copy: string;
  inside: string[];
  tone: "ivory" | "night" | "sand";
  hero: ClubPhoto;
  support: ClubPhoto[];
};

export const chapters: Chapter[] = [
  {
    id: "lobby",
    no: "I",
    name: "The Grand Lobby",
    title: "Arrive like *a guest.*",
    copy: "Inlaid marble underfoot, a gold-leaf dome overhead and a crystal chandelier at its centre. Every visit to the club begins here.",
    inside: ["Rotunda lounge", "Marble reception", "Chandelier hall"],
    tone: "ivory",
    hero: photos.lobbyRotunda,
    support: [photos.lobbyHall, photos.lobbyBrass],
  },
  {
    id: "cinema",
    no: "II",
    name: "The Cinema",
    title: "Your own *premiere night.*",
    copy: "Leather recliners in tiered rows and cove lights that dim to red. Friday-night films without the traffic.",
    inside: ["Tiered recliners", "Big-screen projection","Ambient cove lighting"],
    tone: "night",
    hero: photos.cinemaRed,
    support: [photos.cinemaRecliners, photos.cinemaScreen],
  },
  {
    id: "spa",
    no: "III",
    name: "Spa & Wellness",
    title: "Slow is the *new luxury.*",
    copy: "Warm jacuzzi rooms, a timber steam room and quiet treatment spaces. Somewhere to come down at the end of the day.",
    inside: ["Jacuzzi rooms", "Steam room", "Treatment rooms", "Meditation niche"],
    tone: "night",
    hero: photos.spaJacuzzi,
    support: [photos.spaBuddha, photos.spaSauna],
  },
  {
    id: "fitness",
    no: "IV",
    name: "The Fitness Club",
    title: "Train with *a view.*",
    copy: "A full floor of cardio and strength equipment along a wall of windows, entered through a marble-lined reception.",
    inside: ["Cardio floor", "Strength zone", "Boxing corner", "Fitness reception"],
    tone: "ivory",
    hero: photos.gymCardio,
    support: [photos.gymReception, photos.gymStrength],
  },
  {
    id: "games",
    no: "V",
    name: "The Games Club",
    title: "Evenings, *well spent.*",
    copy: "Billiards under halo lights, table tennis beneath arched windows, and a lounge for cards, carrom, chess and foosball.",
    inside: ["Billiards room", "Table tennis", "Air hockey", "Cards, carrom & chess", "Foosball"],
    tone: "sand",
    hero: photos.billiards,
    support: [photos.tableTennis, photos.gamesLounge],
  },
  {
    id: "kids",
    no: "VI",
    name: "Little Kingdom",
    title: "Where *children* rule.",
    copy: "A ball pool, slides, climbing frames and an interactive play wall, all indoors and in sight.",
    inside: ["Ball pool", "Slides & climbing", "Interactive play wall"],
    tone: "ivory",
    hero: photos.kidsZone,
    support: [photos.kidsZone2],
  },
  {
    id: "create",
    no: "VII",
    name: "Studio, Library & Hall",
    title: "Room to *create.*",
    copy: "A music room with a stage, a library behind arched glass, a work lounge for quiet hours and a hall for dance and celebrations.",
    inside: ["Music room", "Library", "Work lounge", "Multipurpose hall"],
    tone: "sand",
    hero: photos.musicStudio,
    support: [photos.hall, photos.library],
  },
  {
    id: "dine",
    no: "VIII",
    name: "Dining & Gardens",
    title: "Dinner, *by the river.*",
    copy: "Hidden Oak serves riverview dining under rattan lights. Outside, stepping stones lead to garden tables beneath canopies.",
    inside: ["Hidden Oak riverview dining", "Garden seating", "Landscape garden"],
    tone: "ivory",
    hero: photos.hiddenOak,
    support: [photos.gardenSunset, photos.hiddenOakEntry],
  },
];

export type GalleryGroup = { key: string; label: string; items: ClubPhoto[] };

const m = more;

export const galleryGroups: GalleryGroup[] = [
  { key: "arrival", label: "Arrival", items: [best.forecourt, best.porch, best.fountainWide, best.aboveDusk, photos.palaceDusk, m.entrance, photos.palaceFountain, m.portico, photos.palaceDuskTall, m.fountainTall, photos.palaceFacade, m.side, photos.palaceDoors, m.doorsOut, m.fromWindow, photos.palaceDay, m.dayTall] },
  { key: "lobby", label: "Lobby", items: [best.lobbyLounge, photos.lobbyRotunda, photos.lobbyHall, m.rotunda2, m.reception, photos.lobbyLounge, photos.lobbyChandelier, m.innerDoors, photos.lobbyBrass, m.sofa] },
  { key: "cinema", label: "Cinema", items: [best.cinemaSide, photos.cinemaRed, m.cinemaRedScreen, m.cinemaWide, photos.cinemaRecliners, m.cinemaLogo, m.cinemaGlow, m.cinemaHouse, photos.cinemaScreen, m.cinemaFront, m.cinemaPosters] },
  { key: "wellness", label: "Wellness", items: [best.spaWindow, photos.spaJacuzzi, photos.spaNiche, m.spaGreen, photos.spaJacuzziWarm, m.spaSwirl, photos.spaSauna, m.spaWarm2, photos.spaBuddha, m.spaJets, m.spaMassage] },
  { key: "fitness", label: "Fitness", items: [best.gymStrength, photos.gymCardio, photos.gymDoors, m.gymAisle, photos.gymStrength, m.gymArchDoor, photos.gymReception, m.gymCardio2, photos.gymFloor, m.gymBag, m.gymLounge, m.gymFloor2, m.gymWindows] },
  { key: "play", label: "Play", items: [best.billiardsArch, best.gamesLounge, photos.billiards, m.cue, photos.billiardsClose, m.cues, photos.tableTennis, m.tt, photos.gamesLounge, m.foosball, m.chess, photos.kidsZone, m.ballpool, photos.kidsZone2, m.duck] },
  { key: "create", label: "Create", items: [best.workWide, photos.musicStudio, m.drummer, photos.hall, m.stage2, photos.library, m.library2, m.keys, photos.workLounge, m.work2, m.hall2, m.hallArches] },
  { key: "dine", label: "Dine & gardens", items: [photos.hiddenOak, m.oakCorridor, photos.hiddenOakEntry, m.oakSign, photos.garden, photos.gardenSunset, m.umbrellas, m.gardenSunset2, m.horse, photos.detailGarden, photos.detailCraft] },
  { key: "details", label: "Details", items: [m.signLibrary, m.signMusic, m.signCarrom, m.signGym, m.signWork, m.signCafe, m.signWater] },
  { key: "views", label: "Views", items: [best.riverWide, photos.riverSunset, m.river1, m.aboveTall, m.river2, m.above, m.river5, m.river3, m.roof, photos.riverSunset2, m.towers, m.river7] },
];
