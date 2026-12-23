import manifest from "./shoot-manifest.json";

/**
 * Every photograph on the site, from the shoot at Swaminarayan City on 28 October 2026.
 * A photo's id is the time it was taken (HHMMSS), read from the camera, so the files sort in the order they were shot.
 */
/** `ai` marks a photograph that was digitally enhanced after the shoot (relit, or cleaned up). */
export type Shot = { id: string; src: string; w: number; h: number; c: string; time: string; alt: string; cap: string; ai: boolean };

/** id: [caption, alt] */
const words: Record<string, [string, string]> = {
  "160905": ["A table at Hidden Oak", "A laid table in the restaurant under wicker lamps and hanging greenery"],
  "161735": ["The banquet hall", "A banquet hall with a black and white marble floor, arched windows and three crystal chandeliers"],
  "180027": ["The view from a home, evening", "An unfinished room in the towers with a wide window onto the river and hills at dusk"],
  "180027n": ["The same view at night", "The same unfinished room at night, the window filled with city lights along the river"],
  "181107n": ["The clubhouse after dark", "The clubhouse seen from the towers at night, its windows lit gold"],
  "155742": ["The way to Hidden Oak", "A long corridor with a timber floor and arched windows, leading to the restaurant"],
  "160738": ["Inside Hidden Oak", "Curved green booths under wicker lamps, arched windows and lit alcoves in the restaurant"],
  "160744": ["A table by the window", "Tables and a green booth in the restaurant, an arched window behind"],
  "160930": ["Hidden Oak dining area", "The restaurant seen from a laid table: wicker lamps, hanging greenery and a row of arched windows"],
  "160934": ["A table set for dinner", "A plate, a fork and glasses on a dark table, the dining room behind"],
  "161059": ["The menu and the bar", "The Hidden Oak menu on a counter in front of lit glass shelves"],
  "162128": ["The dance studio", "A long curved studio with a wall of arched frosted windows and a mirror at the far end"],
  "162221": ["The dance studio, with stage lights", "The dance studio with the group's mark glowing blue on the ceiling and coloured light on the floor"],
  "162255": ["Down the studio", "The dance studio seen along its length, the ceiling light glowing blue"],
  "162622": ["The Mini Theatre, lights down", "The mini theatre in red cove light, tiered recliners in rows"],
  "162750": ["The Mini Theatre, lights on", "Tiered rows of maroon leather recliners in the mini theatre with the lights up"],
  "162916": ["The Mini Theatre, from the back row", "The mini theatre screen seen over the recliners from the back row, in red light"],
  "163443": ["Drums and guitar", "A drum kit, a bass guitar and an amplifier on the music room stage"],
  "164302": ["The front garden from above", "The fountain and the forecourt garden seen from an upper floor of the clubhouse"],
  "164332": ["Table tennis", "A table tennis table in a room with tall arched windows"],
  "164551": ["The ball pool", "The ball pool in the children's room with a slide and climbing frame behind"],
  "164727": ["The kids’ play room", "A soft-play frame with a duckling painted on it, a tube slide and a ball pool"],
  "164737": ["Slide and ball pool", "A blue tube slide above a pool of coloured balls"],
  "165351": ["A billiards table", "A billiards table with balls and a cue on red baize, arched windows behind"],
  "171046": ["The cardio floor", "Treadmills and cross-trainers along the gym windows in evening light"],
  "171048": ["The gym in the evening", "Treadmills by the gym windows, sunlight on the timber floor"],
  "171137": ["The gym", "The gym seen over a row of cross-trainers towards the strength area"],
  "171412": ["A jacuzzi with a window", "A jacuzzi room with a window looking onto trees"],
  "172038": ["Treadmills in the evening", "Treadmills and cross-trainers by the windows as the light fades"],
  "172127": ["The weights area", "Red power racks, benches and weight plates on the strength floor"],
  "172156": ["Gym machines", "A row of red strength machines running the length of the gym"],
  "172213": ["Gym benches and treadmills", "Red benches on the strength floor with the treadmills beyond"],
  "173217": ["The gym door", "A steel-framed arched glass door at the fitness club reception"],
  "173536": ["Green fields and hills", "Green wetlands and distant hills seen from a terrace in the towers"],
  "173952": ["The garden at sunset", "A lawn with canopies, café chairs and a stepping-stone path under an orange sky"],
  "175505": ["Sunset over the river", "The sun setting over the river and an elevated road, seen from a balcony in the towers"],
  "180141": ["The clubhouse and the river", "The clubhouse seen from high in the towers, with wetlands and the river beyond"],
  "181944": ["Swaminarayan City", "The lit Swaminarayan City sign above the glass entrance doors at night"],
  "181944d": ["The clubhouse doors", "The clubhouse's tall glass front doors with wrought-iron panels, lit from inside at night"],
  "181944dt": ["The clubhouse doors", "The clubhouse's tall glass front doors with wrought-iron panels, lit from inside at night"],
  "182327": ["The lobby doors", "Tall ornate glass doors opening onto the lobby's inlaid marble floor"],
  "183122": ["The lobby chandelier", "The lobby chandelier seen from directly below against the gold dome"],
  "155745": ["The way to Hidden Oak", "A long corridor with a timber floor and arched frosted-glass windows on both sides"],
  "155832": ["Hidden Oak restaurant", "The backlit brass Hidden Oak Riverview Dining sign on a white wall"],
  "160057": ["Hidden Oak restaurant", "The Hidden Oak sign seen along the corridor, with arched niches and a console table"],
  "162230": ["The dance studio, warm lights", "The dance studio with a timber floor, a ring of arched windows and an amber ceiling light carrying the group's mark"],
  "162411": ["The dance studio windows", "Arched frosted windows running down one wall of the dance studio, stage lights overhead"],
  "162623": ["Mini Theatre seats", "Tiered red recliners in the mini theatre under red cove lighting"],
  "162851": ["The group logo on every seat", "Leather recliners in the mini theatre with the Swaminarayan mark stitched into each headrest"],
  "162929": ["The Mini Theatre", "The whole mini theatre in red light: tiered recliners facing the screen wall"],
  "163814": ["The music room", "A small stage with a drum kit, keyboard and guitars in a dark, acoustically panelled room"],
  "163837": ["Keyboard and drums", "A keyboard and a chair in front of the drum kit"],
  "163842": ["The keyboard", "Close view along the keys of the keyboard, the drum kit behind"],
  "163849": ["The keyboard", "A view straight down the keyboard towards the cymbals"],
  "163904": ["The music room stage", "The music room stage lit by spotlights: drums, keyboard, two guitars and an amplifier"],
  "163941": ["The library and work area", "People working at a shared desk in front of glass-fronted bookcases"],
  "163945": ["Desks to work at", "The shared desk in the work lounge, seen from the side"],
  "164257": ["Table tennis and air hockey", "A games room with a table tennis table and an air hockey table"],
  "164739": ["The kids’ play room", "The children's play room: a ball pool, slides and a climbing frame with a duckling painted on it"],
  "164755": ["Slide into the ball pool", "A blue tube slide ending in a pool of coloured balls"],
  "164920": ["Billiards tables", "Three billiards tables with red baize under ring lights"],
  "164927": ["Three tables", "The billiards room, three red tables in a row on a timber floor"],
  "164935": ["The billiards room", "The billiards room wide: three red-baize tables, arched windows and wall lights"],
  "165223": ["A billiards table", "A billiards table with a cue laid across it, arched windows behind"],
  "165456": ["Chess and foosball", "A chess table in the foreground, a foosball table and card tables behind"],
  "165639": ["The games room", "The games lounge with chess tables, a foosball table and chairs upholstered in a chess-piece print"],
  "165736": ["Card tables", "The games lounge from the corner: card tables, sofa and foosball"],
  "170006": ["The way to the Mini Theatre", "The corridor to the mini theatre, lined with backlit film posters"],
  "170014": ["Movie posters on the way to the Mini Theatre", "Backlit film posters along a grey brick corridor leading to the mini theatre"],
  "171041": ["The gym in the evening sun", "Treadmills and cross-trainers by the windows, low sun across the timber floor"],
  "171058": ["Residents working out", "People training on red strength machines in the fitness club"],
  "171226": ["The sauna", "A timber-lined sauna with corner benches"],
  "171258": ["The Buddha statue in the spa", "A stone Buddha on a lotus pedestal against black and white mosaic tile"],
  "171600": ["The jacuzzi", "A jacuzzi with the water churning"],
  "171716": ["The jacuzzi, lights low", "A jacuzzi lit from within in a dim room"],
  "171811": ["One of the jacuzzi rooms", "A jacuzzi room with a raised timber deck and patterned stone wall"],
  "171944": ["The Buddha statue in the spa", "A dark arch framing a Buddha in a niche of black and white mosaic"],
  "171959": ["The Buddha statue", "The stone Buddha against mosaic tile, seen slightly from the left"],
  "172015": ["Treadmills by the windows", "Treadmills and cross-trainers lined up at the gym windows"],
  "172036": ["Treadmills and cycles", "The cardio floor of the fitness club with a hexagonal ceiling light"],
  "172041": ["The gym floor", "The gym floor seen along its length"],
  "172101": ["Cycles and treadmills", "Exercise bikes and treadmills on the gym floor"],
  "172120": ["The gym", "The fitness club: treadmills, bikes and cross-trainers along a wall of windows"],
  "172133": ["The gym", "The gym floor from behind the exercise bikes"],
  "172200": ["The weights area", "The strength area with red racks, weight plates and a tractor tyre"],
  "172216": ["The gym", "The gym seen from the strength area towards the windows"],
  "172218": ["A treadmill", "A treadmill in the foreground with the strength area beyond"],
  "172920": ["Gym reception", "The fitness club reception with pendant lamps, sofas and a chequered floor"],
  "172923": ["Gym reception and sitting area", "Sofas, arched panels and steel-framed glass doors at the fitness club reception"],
  "173058": ["Gym reception", "The reception lounge seen along its black and white triangle-tiled floor"],
  "173219": ["The door to the gym", "A steel-framed arched glass door at the end of a tiled lobby"],
  "173534": ["Sunset over the green fields", "The sun low and orange over wetlands and a distant skyline"],
  "173544": ["The towers being built", "A residential tower under construction beside the clubhouse roof"],
  "174005": ["The garden outside Hidden Oak", "A lawn with a stepping-stone path, canopies and café chairs, the sun setting behind palms"],
  "174014": ["The garden at sunset", "The garden path and canopies at sunset"],
  "175555": ["Sunset over the river", "The red sun over the river with an elevated road curving below"],
  "175605": ["The river from the towers", "The river and hills at sunset, seen from high in the towers"],
  "175606": ["Sunset over the hills", "A red sun above the hills and the river"],
  "175608": ["Sunset over the hills", "A red sun above the hills and the river"],
  "175613": ["The river, next to the township", "A wide view of the river bending past the township at sunset"],
  "175632": ["Towers being built", "A tower crane above a tower under construction, the city beyond"],
  "175954": ["The river in the evening", "The river and the elevated road in fading light"],
  "180007": ["Evening over the river", "Dusk over the river from an unfinished balcony"],
  "180018": ["The river after sunset", "The river at dusk from an unfinished floor of the towers"],
  "180056": ["A living room, still being built", "An unfinished concrete room with a wide window opening onto the river and hills"],
  "180150": ["The entrance from above", "The clubhouse porch and fountain seen from directly above"],
  "181107": ["The clubhouse", "The white and gold clubhouse with blue roofs, seen from the towers"],
  "181126": ["The clubhouse in the evening", "The clubhouse below a pink evening sky"],
  "181129": ["Clubhouse and tower", "The clubhouse beside the foot of a residential tower"],
  "181948": ["The front doors", "The Swaminarayan City sign lit above ornate glass doors at night"],
  "182100": ["The clubhouse, lit up in the evening", "The clubhouse facade and lion fountain lit at dusk"],
  "182156": ["The lion fountain", "The lion fountain lit at dusk in front of the clubhouse"],
  "182157": ["The entrance at night", "The lit entrance and fountain seen at night"],
  "182200": ["The fountain at night", "The fountain and entrance at night"],
  "182431": ["Sofas in the lobby", "Red leather sofas and palms on an inlaid marble floor in the lobby"],
  "182526": ["The lobby", "The lobby: a chandelier under a gold dome and an inlaid marble floor"],
  "182645": ["The round sitting area", "A round room with a chandelier under a gold dome and circular brass-screened seating"],
  "182939": ["Brass work, up close", "Close view of the brass lattice screen around the rotunda seating"],
};

function clock(id: string) {
  const h = Number(id.slice(0, 2));
  return (h > 12 ? h - 12 : h) + ":" + id.slice(2, 4) + " pm";
}

// `v` counts re-edits of a photograph: each one gets a new file name, so no cache keeps showing the old edit.
const data = manifest as Record<string, { w: number; h: number; c: string; ai?: boolean; v?: number }>;

export const shots: Shot[] = Object.keys(data)
  .sort()
  .map((id) => ({
    id,
    src: "/shoot/" + id + (data[id].v ? "-" + data[id].v : "") + ".webp",
    w: data[id].w,
    h: data[id].h,
    c: data[id].c,
    time: clock(id),
    cap: words[id][0],
    alt: words[id][1],
    ai: Boolean(data[id].ai),
  }));

const byId = new Map(shots.map((shot) => [shot.id, shot]));

export function shot(id: string): Shot {
  const found = byId.get(id);
  if (!found) throw new Error("No photograph " + id);
  return found;
}

/** Facts carried over from the group's own published material. */
export const rera = ["P51700018305", "P51700019326", "P51700031749", "P51700049570", "P51700055644", "PR1331012601194"];
export const phone = { label: "+91 22 4890 0105", href: "tel:+912248900105" };
export const email = "sales@swaminarayancity.com";
export const mapUrl = "https://www.google.com/maps/search/?api=1&query=Swaminarayan%20City%20Dombivli";

/**
 * A place in the township. `ids` holds one photograph per subject (no two of the same view), in the order
 * the gallery shows them. `phone` pairs a landscape photograph with a portrait one of the same subject,
 * which phones show instead.
 */
export type Space = { id: string; name: string; line: string; ids: string[]; phone?: Record<string, string> };

/** The township, place by place; the first photograph of each opens its gallery. */
export const spaces: Space[] = [
  {
    id: "arrival",
    name: "Entrance",
    line: "The lion fountain and the clubhouse entrance",
    ids: ["182100", "181107", "181107n", "180150", "181129", "181944"],
    phone: { "182100": "182156", "181107": "181126", "181944": "181944dt" },
  },
  {
    id: "lobby",
    name: "Lobby",
    line: "Marble floors, a golden dome and a big chandelier",
    ids: ["182645", "182526", "182431", "183122", "182327"],
  },
  {
    id: "cinema",
    name: "Mini Theatre",
    line: "Leather recliner seats, like a real movie hall",
    ids: ["162929", "162916", "162851", "170014"],
    phone: { "162929": "162623", "170014": "170006" },
  },
  {
    id: "fitness",
    name: "Gym",
    line: "Treadmills, cycles, weights and machines",
    ids: ["171041", "172127", "172923", "173217"],
    phone: { "171041": "171048", "172923": "172920" },
  },
  {
    id: "spa",
    name: "Spa",
    line: "Jacuzzi rooms and a sauna",
    ids: ["171811", "171258", "171226"],
    phone: { "171811": "171412", "171258": "171944" },
  },
  {
    id: "games",
    name: "Games Room",
    line: "Billiards, table tennis, foosball and chess",
    ids: ["164935", "164332", "165639"],
    phone: { "164935": "164920", "164332": "164257", "165639": "165456" },
  },
  {
    id: "music",
    name: "Music Room",
    line: "A stage with drums, keyboard and guitars",
    ids: ["163904", "163842", "163443"],
    phone: { "163904": "163814", "163842": "163849" },
  },
  {
    id: "kids",
    name: "Kids’ Play Room",
    line: "A ball pool, slides and a climbing frame",
    ids: ["164739", "164727"],
    phone: { "164739": "164551", "164727": "164737" },
  },
  { id: "library", name: "Library & Work Area", line: "Books and desks to read, study or work", ids: ["163941"], phone: { "163941": "163945" } },
  {
    id: "dance",
    name: "Dance Studio",
    line: "A big studio with a mirror wall and stage lights",
    ids: ["162221"],
    phone: { "162221": "162255" },
  },
  { id: "banquet", name: "Banquet Hall", line: "A big hall for weddings and family functions", ids: ["161735"] },
  {
    id: "oak",
    name: "Hidden Oak Restaurant",
    line: "A restaurant inside the clubhouse, with a garden outside",
    ids: ["160738", "160930", "161059", "160057", "173952"],
    phone: { "160738": "160744", "160930": "160905", "160057": "155832", "173952": "174005" },
  },
  {
    id: "river",
    name: "River View",
    line: "The view from the new towers",
    ids: ["175613", "175606", "173534", "180027", "180027n", "173544"],
    phone: { "175613": "175605", "175606": "175555", "180027": "180056", "173544": "175632" },
  },
];

// Portrait twins of photographs that are not in a gallery.
const moreTwins: Record<string, string> = { "182200": "182157", "175954": "175505", "162622": "162623" };

/** The portrait photograph of the same subject as a landscape one, for phones, if the shoot has one. */
export function twin(id: string): string | undefined {
  for (const space of spaces) if (space.phone?.[id]) return space.phone[id];
  return moreTwins[id];
}

/** The photograph a phone shows for one of a place's photographs: its portrait twin if it has one. */
export function forPhone(space: Space, id: string) {
  return space.phone?.[id] ?? id;
}

export function lead(space: Space) {
  const all = space.ids.map(shot);
  const wide = all.find((s) => s.w > s.h) ?? all[0];
  const pair = space.phone?.[wide.id];
  const tall = pair ? shot(pair) : (all.find((s) => s.h > s.w) ?? all[0]);
  return { wide, tall, rest: all.filter((s) => s !== wide && s !== tall) };
}
