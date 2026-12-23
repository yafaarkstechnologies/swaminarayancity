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
  "Swaminarayan Group started in 2006 under Mr. Sachin Patel, our Chief Managing Director. The aim was simple: give families in Kalyan–Dombivli spacious homes and useful amenities, at a price more people can afford.",
  "20 years later, more than 3,600 families live in homes we have built. Our projects Skylon and Sky Avenue are complete. At Swaminarayan City, our 100+ acre township next to the river, the clubhouse is open and the towers are being built.",
];

const promises = [
  {
    title: "What you see is real",
    copy: "Our clubhouse photos are real photos, not drawings. If we say an amenity is there, you can walk in and use it.",
    photo: "182526",
    note: "The lobby, real photo",
  },
  {
    title: "More space",
    copy: "Homes with good light, fresh air and room to grow, because families grow and their homes should too.",
    photo: "180056",
    note: "A living room in the towers, while being built",
  },
  {
    title: "Amenities you will use",
    copy: "A gym with real machines, a mini theatre with real seats, a restaurant with real tables. Nothing is just for show.",
    photo: "171058",
    note: "The gym, in use",
  },
  {
    title: "Fair prices",
    copy: "Township living should not be only for a few. We keep our prices fair so that more families can buy a home.",
    photo: "181129",
    note: "The clubhouse, with the towers being built",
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
        copy="Visit Swaminarayan City and see our work for yourself. Our team will plan your visit and answer all your questions."
      />
      <Footer />
    </main>
  );
}
