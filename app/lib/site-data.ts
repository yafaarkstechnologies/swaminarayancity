export type Project = {
  slug: string;
  index: string;
  name: string;
  location: string;
  type: string;
  description: string;
  tagline: string;
  image: string;
  href: string;
  status: string;
  facts: { label: string; value: string }[];
  highlights: string[];
  lifestyle: { image: string; title: string; copy: string }[];
  /** For towers: the ride up, floor by floor. */
  rise?: { floors: number; stops: { floor: number; title: string; copy: string }[] };
  representative?: boolean;
};

export const groupProjects: Project[] = [
  {
    slug: "swaminarayan-city",
    index: "01",
    name: "Swaminarayan City",
    location: "Neo Thane · Dombivli West",
    type: "Flagship integrated township",
    tagline: "A city within the city.",
    description: "A 100+ acre township bringing residences, a landmark temple, learning, high-street retail, wellness and open landscapes into one connected address.",
    image: "/neew hero.png",
    href: "/projects/swaminarayan-city",
    status: "Now launching · Tower Calista",
    facts: [
      { label: "Township", value: "100+ acres" },
      { label: "Homes", value: "1, 2 & 3 BHK" },
      { label: "Starting", value: "₹44.99 Lacs*" },
      { label: "Station", value: "5 min" },
    ],
    highlights: ["Nav Dombivli station within the premises", "Singhania International School in the premises", "Maharashtra’s biggest Swaminarayan temple", "Zudio, Reliance Smart, MR DIY, Lenskart & KFC inside"],
    lifestyle: [],
  },
  {
    slug: "sky-marina",
    index: "02",
    name: "Sky Marina",
    location: "Dombivli East",
    type: "High-rise residences",
    tagline: "Live above it all.",
    description: "A soaring residential tower in the heart of Dombivli East, with elegantly planned 1 & 2 BHK homes, open skies and the whole city at your feet.",
    image: "/stock/tower-balconies.webp",
    href: "/projects/sky-marina",
    status: "Under construction",
    facts: [
      { label: "Tower", value: "40 storeys" },
      { label: "Homes", value: "1 & 2 BHK" },
      { label: "Land", value: "0.77 acres" },
      { label: "Location", value: "Dombivli (E)" },
    ],
    rise: {
      floors: 40,
      stops: [
        { floor: 0, title: "Arrival", copy: "A calm lobby at the heart of Dombivli East." },
        { floor: 12, title: "Homes in the light", copy: "1 & 2 BHK layouts planned around daylight and breeze." },
        { floor: 26, title: "Above the rooftops", copy: "The streets fall away; the horizon opens up." },
        { floor: 40, title: "The whole city at your feet", copy: "Skyline views from the upper floors." },
      ],
    },
    highlights: ["Among the tallest towers in Dombivli East", "Skyline views from upper floors", "Lifestyle amenities for every age", "Close to Dombivli station and market"],
    lifestyle: [
      { image: "/stock/living.webp", title: "Light-filled living", copy: "Layouts planned around daylight, cross-ventilation and generous windows." },
      { image: "/stock/gym.webp", title: "Fitness, a lift away", copy: "A fully equipped gym so the routine never depends on the weather." },
      { image: "/stock/friends.webp", title: "Neighbours who become friends", copy: "Shared spaces designed for conversation, celebration and play." },
    ],
    representative: true,
  },
  {
    slug: "sky-heights",
    index: "03",
    name: "Sky Heights",
    location: "Kalyan West",
    type: "Residences + commercial",
    tagline: "Where the city meets the sky.",
    description: "A G+31 landmark right beside Kalyan station — 1 & 2 BHK homes above, offices and shops below, and open-sky amenities in between.",
    image: "/stock/tower-glass.webp",
    href: "/projects/sky-heights",
    status: "Under construction",
    facts: [
      { label: "Tower", value: "G+31" },
      { label: "Homes", value: "1 & 2 BHK" },
      { label: "Commercial", value: "Offices & shops" },
      { label: "Station", value: "Beside Kalyan" },
    ],
    rise: {
      floors: 31,
      stops: [
        { floor: 0, title: "Shops & offices", copy: "Business and retail at street level, beside Kalyan station." },
        { floor: 7, title: "The open-sky deck", copy: "A landscaped amenity level to run, play and unwind." },
        { floor: 18, title: "Homes above", copy: "Efficient 1 & 2 BHK homes, lifted above the street." },
        { floor: 31, title: "Where the city meets the sky", copy: "Wide views across Kalyan from the top floors." },
      ],
    },
    highlights: ["Steps from Kalyan railway station", "Open-sky amenity deck on the 7th floor", "Offices and retail on the lower floors", "Gym, clubhouse, party lawn & kids’ play"],
    lifestyle: [
      { image: "/stock/kitchen.webp", title: "Homes that work hard", copy: "Efficient 1 & 2 BHK plans that make every square foot count." },
      { image: "/stock/run.webp", title: "An open-sky deck", copy: "A landscaped amenity level to run, play and unwind above the street." },
      { image: "/stock/retail.webp", title: "Business at your doorstep", copy: "Offices and shops on the lower floors, beside one of the region’s busiest stations." },
    ],
    representative: true,
  },
];

export const deliveredProjects = ["Skylon", "Sky Avenue"];

export const groupMilestones = [
  { year: "2006", title: "The beginning", copy: "Swaminarayan Group is established with a vision to reshape the Kalyan–Dombivli region." },
  { year: "2018", title: "City-scale ambition", copy: "The first phase of Swaminarayan City is registered, marking a new chapter in integrated living." },
  { year: "2021", title: "Industry recognition", copy: "The group is recognised at the Times Real Estate Conclave Awards." },
  { year: "2023", title: "Excellence celebrated", copy: "Swaminarayan Group receives recognition at the TV9 Sweet Home Real Estate Excellence Awards." },
  { year: "Today", title: "A growing community", copy: "More than 3,600 families and a landmark township continue the story." },
];

export const reraPhases = [
  "Phase I — P51700018305",
  "Phase 1A — P51700019326",
  "Phase 1B — P51700031749",
  "Phase 1C — P51700049570",
  "Phase 1D — P51700055644",
  "Phase II — PR1331012601194",
];
