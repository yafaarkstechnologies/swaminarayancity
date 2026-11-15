// Content shared by several pages in the site-wide design. Every image carries an honest tag:
// actual photographs say where they were shot; renders and stock say what they are.
import type { RailCard } from "../components/cb/CardRail";
import type { HeroSlide } from "../components/cb/DepthHero";
import type { PullPoint } from "../components/cb/PullBack";
import type { Scene } from "../components/cb/StackedScenes";
import { photos } from "./club-data";
import { signatureSpaces } from "./clubhouse-data";

export const SHOT = "Shot at Swaminarayan City";
export const RENDER = "Artist’s impression";
export const STOCK = "Representative image";

const CLUBHOUSE = "/projects/swaminarayan-city/clubhouse";

export const shot = (photo: { src: string; alt: string; pos?: string }, name: string): HeroSlide => ({
  src: photo.src,
  alt: photo.alt,
  pos: photo.pos,
  name,
  tag: SHOT,
});

export const render = (src: string, alt: string, name: string, pos?: string): HeroSlide => ({ src, alt, name, tag: RENDER, pos });

/** The clubhouse rooms as dark-band cards, each leading to the clubhouse page. */
export const clubCards: RailCard[] = signatureSpaces.map((space) => ({
  src: space.photo.src,
  alt: space.photo.alt,
  pos: space.photo.pos,
  line1: space.line1,
  line2: space.line2,
  tag: SHOT,
  href: CLUBHOUSE,
}));

/** The group’s three addresses as full-screen scenes. */
export const projectScenes: Scene[] = [
  {
    src: photos.palaceDusk.src,
    alt: photos.palaceDusk.alt,
    pos: photos.palaceDusk.pos,
    tag: SHOT,
    kicker: "Flagship · Neo Thane, Dombivli West",
    title: "Swaminarayan",
    accent: "City",
    copy: "A 100+ acre township with a palace-style clubhouse already built, a railway station within the premises and Maharashtra’s biggest Swaminarayan temple at its heart.",
    facts: ["100+ acres", "1, 2 & 3 BHK", "From ₹44.99 Lacs*"],
    link: { href: "/projects/swaminarayan-city", label: "Explore the township" },
  },
  {
    src: "/stock/tower-balconies.webp",
    alt: "A residential tower with balconies rising into the sky",
    tag: STOCK,
    kicker: "High-rise residences · Dombivli East",
    title: "Sky",
    accent: "Marina",
    copy: "A 40-storey tower in the heart of Dombivli East, with 1 & 2 BHK homes, open skies and the whole city at your feet.",
    facts: ["40 storeys", "1 & 2 BHK", "Under construction"],
    link: { href: "/projects/sky-marina", label: "Discover Sky Marina" },
    pos: "50% 30%",
  },
  {
    src: "/stock/tower-glass.webp",
    alt: "A glass tower against the sky",
    tag: STOCK,
    kicker: "Residences + commercial · Kalyan West",
    title: "Sky",
    accent: "Heights",
    copy: "A G+31 landmark beside Kalyan station: homes above, offices and shops below, and an open-sky amenity deck in between.",
    facts: ["G+31", "1 & 2 BHK", "Offices & shops"],
    link: { href: "/projects/sky-heights", label: "Discover Sky Heights" },
  },
];

/** Places on the master-plan render (/renders/master-layout.webp, 2400 × 821), in percent. */
export const masterPlan = {
  src: "/renders/master-layout.webp",
  alt: "Aerial render of the Swaminarayan City master plan beside the river",
  width: 2400,
  height: 821,
  focus: { x: 47.5, y: 64 },
  points: [
    { x: 57, y: 30, title: "The residences", copy: "Towers set around a central avenue, Tower Calista among them." },
    { x: 47.6, y: 63, title: "The clubhouse", copy: "Palace-style, built and open." },
    { x: 44.5, y: 79, title: "The temple", copy: "Maharashtra’s biggest Swaminarayan temple." },
    { x: 34, y: 42, title: "Riverfront", copy: "Gardens and promenades along the water." },
    { x: 78.5, y: 44, title: "Nav Dombivli station", copy: "Rail within the premises." },
  ] satisfies PullPoint[],
};

/** Why the township works, as stacked full-screen scenes. */
export const townshipScenes: Scene[] = [
  {
    src: "/renders/aerial-day.webp",
    alt: "Aerial render of the township and its railway station",
    tag: RENDER,
    kicker: "Connected",
    title: "A station",
    accent: "within the premises",
    copy: "Nav Dombivli station inside the township, with Kopar three minutes and Dombivli five minutes away.",
  },
  {
    src: "/renders/aerial-evening.webp",
    alt: "The temple lit at dusk at the centre of the township",
    tag: RENDER,
    kicker: "Sacred",
    title: "Maharashtra’s biggest",
    accent: "Swaminarayan temple",
    copy: "A landmark at the heart of the plan, and the reason the township gathers for every festival.",
    pos: "22% 45%",
  },
  {
    src: "/renders/kids-garden.webp",
    alt: "Children playing in a landscaped garden",
    tag: RENDER,
    kicker: "Learning",
    title: "Singhania International",
    accent: "School",
    copy: "A renowned school within the premises, a short walk from home.",
  },
  {
    src: "/renders/street-retail.webp",
    alt: "High-street retail along a township avenue",
    tag: RENDER,
    kicker: "Everyday",
    title: "The high street,",
    accent: "at your door",
    copy: "Zudio, Reliance Smart, MR DIY, Lenskart and KFC are already inside the township.",
    pos: "62% 60%",
  },
];
