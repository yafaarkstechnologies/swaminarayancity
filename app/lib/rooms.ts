import type { RoomSpec } from "../components/site/Rooms";
import { best as b, more as m, photos as ph, type ClubPhoto } from "./club-data";

// The clubhouse, space by space, with the best shots of each in order (chosen from all 328
// originals). The home page shows the first few of each; the clubhouse explorer shows them all.

export type Theme = "Arrive" | "Unwind" | "Play" | "Create";
export type Space = { id: string; name: string; line: string; theme: Theme; inside: string[]; views: ClubPhoto[] };

export const themes: { name: Theme; line: string }[] = [
  { name: "Arrive", line: "The forecourt, the lobby and the rotunda" },
  { name: "Unwind", line: "Cinema, spa, dining and the view" },
  { name: "Play", line: "Fitness, games and the children’s kingdom" },
  { name: "Create", line: "Music, quiet work and the hall" },
];

export const spaces: Space[] = [
  {
    id: "arrival",
    name: "Arrival",
    line: "The forecourt, the fountain and the porch, lit at dusk",
    theme: "Arrive",
    inside: ["Lion fountain forecourt", "Carriage porch", "Colonnaded facade, lit at night", "Glass entrance doors"],
    views: [b.forecourt, b.porch, ph.palaceFacade, b.fountainWide, ph.palaceFountain, ph.palaceDoors, b.aboveDusk],
  },
  {
    id: "lobby",
    name: "The Lobby",
    line: "Marble, chandeliers and leather lounges",
    theme: "Arrive",
    inside: ["Inlaid marble floor", "Crystal chandelier", "Reception", "Leather lounges"],
    views: [ph.lobbyHall, m.reception, b.lobbyLounge, ph.lobbyLounge, m.innerDoors],
  },
  {
    id: "rotunda",
    name: "The Rotunda",
    line: "A gold-leaf dome over brass lattice seating",
    theme: "Arrive",
    inside: ["Gold-leaf dome", "Crystal chandelier", "Brass lattice seating"],
    views: [ph.lobbyRotunda, m.rotunda2, ph.lobbyChandelier, ph.lobbyBrass],
  },
  {
    id: "cinema",
    name: "The Cinema",
    line: "Tiered recliners in red cove light",
    theme: "Unwind",
    inside: ["Tiered leather recliners", "Projection screen", "Red cove lighting", "Poster-lined corridor"],
    views: [ph.cinemaRed, b.cinemaSide, m.cinemaGlow, ph.cinemaScreen, m.cinemaHouse, m.cinemaLogo, m.cinemaPosters],
  },
  {
    id: "spa",
    name: "Spa & Wellness",
    line: "Jacuzzi rooms, a steam room and treatment rooms",
    theme: "Unwind",
    inside: ["Jacuzzi rooms", "Steam room", "Treatment room", "Mosaic Buddha niche"],
    views: [ph.spaJacuzzi, b.spaWindow, ph.spaNiche, ph.spaSauna, m.spaMassage, m.spaWarm2, ph.spaBuddha],
  },
  {
    id: "fitness",
    name: "The Fitness Club",
    line: "Cardio and strength along a wall of windows",
    theme: "Play",
    inside: ["Cardio along the windows", "Strength floor", "Reception and lounge"],
    views: [ph.gymReception, ph.gymFloor, b.gymStrength, m.gymWindows, m.gymCardio2, ph.gymDoors, m.gymLounge],
  },
  {
    id: "games",
    name: "Games Club",
    line: "Billiards, table tennis, cards and carrom",
    theme: "Play",
    inside: ["Billiards", "Table tennis and air hockey", "Cards, carrom and foosball"],
    views: [ph.billiards, b.billiardsArch, ph.tableTennis, ph.gamesLounge, b.gamesLounge, m.cues],
  },
  {
    id: "kids",
    name: "Little Kingdom",
    line: "Ball pool, slides and a play wall, indoors",
    theme: "Play",
    inside: ["Ball pool", "Slides", "Play wall", "Soft-play frame"],
    views: [ph.kidsZone, m.duck, ph.kidsZone2, m.ballpool],
  },
  {
    id: "music",
    name: "Music Room",
    line: "A stage, a kit and keys",
    theme: "Create",
    inside: ["Stage", "Drum kit", "Keyboards and guitars", "Acoustic panelling"],
    views: [ph.musicStudio, m.drummer, m.keys, m.stage2],
  },
  {
    id: "library",
    name: "Library & Work Lounge",
    line: "Quiet hours behind arched glass",
    theme: "Create",
    inside: ["Library shelves", "Shared desks", "Arched glass"],
    views: [b.workWide, ph.library, ph.workLounge, m.library2],
  },
  {
    id: "hall",
    name: "The Hall",
    line: "Arched windows and stage lighting",
    theme: "Create",
    inside: ["Wall of arched windows", "Stage lighting", "Open wood floor"],
    views: [m.hallArches, ph.hall, m.hall2],
  },
  {
    id: "hidden-oak",
    name: "Hidden Oak & the Gardens",
    line: "Riverview dining, then the lawns at sunset",
    theme: "Unwind",
    inside: ["Riverview dining", "Arched corridor", "Lawns and canopies"],
    views: [ph.hiddenOak, m.oakCorridor, m.oakSign, ph.garden, ph.gardenSunset, m.umbrellas],
  },
  {
    id: "river",
    name: "The River",
    line: "Every evening ends by the river",
    theme: "Unwind",
    inside: ["Sunsets from the towers", "The river and the hills"],
    views: [b.riverWide, m.river1, m.river2, m.above],
  },
];

const modes: RoomSpec["mode"][] = ["fade", "slide", "rise"];

/** The home page walk: the first three views of each space. */
export const homeRooms: RoomSpec[] = spaces.map((space, i) => ({ name: space.name, line: space.line, mode: modes[i % 3], views: space.views.slice(0, 3) }));
