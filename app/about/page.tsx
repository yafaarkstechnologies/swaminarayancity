import type { Metadata } from "next";
import { Footer, Visit } from "../components/mag/Parts";
import { Addresses, Awards, Belief, Lights, Promises, Since } from "../components/pages/About";
import { awards, CITY, EAST, years } from "../lib/site";
import "../pages-about.css";

export const metadata: Metadata = {
  title: "About Swaminarayan Group",
  description:
    "Swaminarayan Group has built homes in Kalyan–Dombivli since 2006. More than 3,600 families live in them. Meet the builder behind Swaminarayan City.",
};

const story = [
  "In 2006, under the leadership of Chief Managing Director Sachin Patel, Swaminarayan Group set out to change how people live in Kalyan–Dombivli: spacious homes, amenities that mean something, and an experience kept within reach of more families.",
  "Twenty years later, more than 3,600 families live in homes we have built. Skylon and Sky Avenue are delivered. Swaminarayan City, our township of more than 100 acres beside the river, has its clubhouse open and its towers rising.",
];

const promises = [
  {
    title: "We build it before we sell it",
    copy: "Our clubhouse was photographed, not drawn. When we say an amenity exists, you can walk into it.",
    photo: "182526",
    note: "The lobby, photographed on site",
  },
  {
    title: "Space you can feel",
    copy: "Homes planned around light, air and room to grow, because a family changes and its home should keep up.",
    photo: "180056",
    note: "A living room in the towers, before its glass went in",
  },
  {
    title: "Amenities people actually use",
    copy: "A gym with real equipment, a cinema with real seats, a restaurant with real tables. Nothing built only for the brochure.",
    photo: "171058",
    note: "The fitness club, in use",
  },
  {
    title: "Within reach of more families",
    copy: "Township living should not be a luxury for a few. We price so that more families can say yes.",
    photo: "181129",
    note: "The clubhouse and the towers going up",
  },
];

/**
 * The group in five movements: 3,600 windows lighting up, twenty years sliding past, what it believes,
 * four promises stacked like cards, and its two addresses.
 */
export default function AboutPage() {
  return (
    <main id="main" className="pg-about">
      <Lights />
      <Since years={years} />
      <Belief story={story} />
      <Promises items={promises} />
      <Awards awards={awards} />
      <Addresses city={CITY} east={EAST} />
      <Visit
        title={
          <>
            Meet the people
            <br />
            <em>who build it.</em>
          </>
        }
        copy="Visit Swaminarayan City and see the work for yourself. A relationship manager will plan your visit and answer every question."
      />
      <Footer />
    </main>
  );
}
