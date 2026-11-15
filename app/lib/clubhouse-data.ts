// Content for /projects/swaminarayan-city/clubhouse. Photographs are actual (see club-data.ts);
// the only render is the "as envisioned" half of the comparison, and it is labelled as one.
import { best, photos, type ClubPhoto } from "./club-data";

export const heroSlides: { photo: ClubPhoto; name: string }[] = [
  { photo: best.forecourt, name: "The forecourt at dusk" },
  { photo: photos.lobbyRotunda, name: "The Rotunda" },
  { photo: best.cinemaSide, name: "The Cinema" },
  { photo: photos.hiddenOak, name: "Hidden Oak" },
  { photo: best.riverWide, name: "The river at sunset" },
];

/** Card titles are two lines: the second is set in italics. */
export const signatureSpaces: { photo: ClubPhoto; line1: string; line2: string }[] = [
  { photo: photos.lobbyHall, line1: "Grand", line2: "Lobby" },
  { photo: photos.lobbyRotunda, line1: "The", line2: "Rotunda" },
  { photo: photos.cinemaRed, line1: "The", line2: "Cinema" },
  { photo: photos.spaJacuzzi, line1: "Spa &", line2: "Wellness" },
  { photo: photos.gymCardio, line1: "Fitness", line2: "Club" },
  { photo: photos.billiards, line1: "Games", line2: "Club" },
  { photo: photos.kidsZone, line1: "Little", line2: "Kingdom" },
  { photo: photos.musicStudio, line1: "Music", line2: "Room" },
  { photo: photos.hiddenOak, line1: "Hidden", line2: "Oak" },
];

export type Story = { title: string; accent: string; copy: string; photo: ClubPhoto; inset: ClubPhoto };

export const stories: Story[] = [
  {
    title: "A lobby worthy of",
    accent: "a grand hotel",
    copy: "Inlaid marble, a gold-leaf dome and a crystal chandelier above a ring of brass lattice. Every visit to the clubhouse begins with a sense of occasion.",
    photo: photos.lobbyRotunda,
    inset: photos.lobbyBrass,
  },
  {
    title: "Wellness,",
    accent: "unhurried",
    copy: "Warm jacuzzi rooms, a timber-lined steam room and a quiet mosaic niche at the spa threshold. Somewhere to slow down at the end of the day.",
    photo: photos.spaJacuzzi,
    inset: photos.spaBuddha,
  },
  {
    title: "Fitness with",
    accent: "a view",
    copy: "A full floor of cardio and strength equipment along a wall of windows, entered through a marble-lined reception.",
    photo: photos.gymCardio,
    inset: photos.gymReception,
  },
  {
    title: "Evenings at",
    accent: "Hidden Oak",
    copy: "Riverview dining under rattan lanterns, and garden tables beneath canopies as the sun sets behind the palms.",
    photo: photos.hiddenOak,
    inset: photos.gardenSunset,
  },
];

export type IconName = "chandelier" | "dome" | "film" | "stage" | "water" | "steam" | "lotus" | "run" | "dumbbell" | "desk" | "cue" | "paddle" | "dice" | "kite" | "music" | "book" | "laptop" | "dine" | "leaf" | "fountain";

export type Amenity = { name: string; note: string; icon: IconName; photo: ClubPhoto };
export type AmenityGroup = { key: string; label: string; items: Amenity[] };

export const amenityGroups: AmenityGroup[] = [
  {
    key: "leisure",
    label: "Leisure",
    items: [
      { name: "Grand Lobby", note: "Marble reception, leather lounges and chandeliers", icon: "chandelier", photo: photos.lobbyHall },
      { name: "The Rotunda", note: "Curved seating beneath a gold-leaf dome", icon: "dome", photo: photos.lobbyRotunda },
      { name: "The Cinema", note: "Tiered leather recliners and cove lighting", icon: "film", photo: photos.cinemaRed },
      { name: "Multipurpose Hall", note: "Arched windows and stage lighting for celebrations", icon: "stage", photo: photos.hall },
    ],
  },
  {
    key: "wellness",
    label: "Wellness",
    items: [
      { name: "Jacuzzi Rooms", note: "Warm, softly lit hydrotherapy pools", icon: "water", photo: photos.spaJacuzzi },
      { name: "Steam Room", note: "Timber-lined, with a wraparound bench", icon: "steam", photo: photos.spaSauna },
      { name: "Meditation Niche", note: "Hand-set mosaic and a seated Buddha", icon: "lotus", photo: photos.spaBuddha },
    ],
  },
  {
    key: "fitness",
    label: "Fitness",
    items: [
      { name: "Cardio Floor", note: "Treadmills, cycles and cross-trainers by the windows", icon: "run", photo: photos.gymCardio },
      { name: "Strength Zone", note: "Racks, benches, free weights and a boxing bag", icon: "dumbbell", photo: photos.gymStrength },
      { name: "Fitness Reception", note: "Marble wall and pendant lights at the entrance", icon: "desk", photo: photos.gymReception },
    ],
  },
  {
    key: "play",
    label: "Games & Play",
    items: [
      { name: "Billiards Room", note: "Three tables beneath halo lights", icon: "cue", photo: photos.billiards },
      { name: "Table Tennis", note: "Tables under arched windows, with air hockey", icon: "paddle", photo: photos.tableTennis },
      { name: "Games Lounge", note: "Cards, carrom, chess and foosball", icon: "dice", photo: photos.gamesLounge },
      { name: "Little Kingdom", note: "Ball pool, slides and an interactive play wall", icon: "kite", photo: photos.kidsZone },
    ],
  },
  {
    key: "culture",
    label: "Culture & Work",
    items: [
      { name: "Music Room", note: "A stage with drums, keys and guitars", icon: "music", photo: photos.musicStudio },
      { name: "Library", note: "Shelves behind arched glass doors", icon: "book", photo: photos.library },
      { name: "Work Lounge", note: "Shared desks for quiet working hours", icon: "laptop", photo: photos.workLounge },
    ],
  },
  {
    key: "outdoors",
    label: "Dining & Outdoors",
    items: [
      { name: "Hidden Oak", note: "Riverview dining under rattan lanterns", icon: "dine", photo: photos.hiddenOak },
      { name: "Garden Seating", note: "Canopied tables along a stepping-stone lawn", icon: "leaf", photo: photos.garden },
      { name: "Palace Forecourt", note: "Lion fountain and lamplit arrival court", icon: "fountain", photo: photos.palaceFountain },
    ],
  },
];

export const amenityCount = amenityGroups.reduce((sum, group) => sum + group.items.length, 0);
