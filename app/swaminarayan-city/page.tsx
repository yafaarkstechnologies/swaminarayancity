import type { Metadata } from "next";
import Link from "next/link";
import Dusk from "../components/mag/Dusk";
import { Figures, Footer, Visit } from "../components/mag/Parts";
import Pin, { Words } from "../components/mag/Pin";
import CityMap from "../components/mag/CityMap";
import Spaces from "../components/mag/Spaces";
import { Blind, CityHero, HomeChoice, Outside } from "../components/mag/Scenes";
import { Aerial } from "../components/mag/Story";
import { cityFigures, CLUB, coming, HOMES, homeTypes, insideTownship } from "../lib/site";

export const metadata: Metadata = {
  title: "Swaminarayan City, Dombivli West",
  description:
    "Swaminarayan City: a 100+ acre township next to the river in Dombivli West, with its own railway station, school, temple, shops and a ready clubhouse. 1, 2 & 3 BHK from ₹44.99 Lacs*.",
};

export default function CityPage() {
  return (
    <main id="main">
      <CityHero
        line="A 100+ acre township next to the river in Dombivli West, with its own railway station, temple, school and a ready clubhouse."
        facts={[
          ["100+", "Acres"],
          ["₹44.99 L*", "Homes from"],
          ["On site", "Railway station"],
        ]}
        cta={{ href: "#visit", label: "Book a site visit" }}
        more={{ href: HOMES, label: "See the homes" }}
      />

      <div className="over" data-ground="light">
        <Pin className="say" label="About Swaminarayan City">
          <div className="say-stage">
            <Words text="A railway station, a school, a temple, shops and a big clubhouse, all on more than 100 acres next to the river. This is not just one building. It is a complete township, and you can come and see it today." />
          </div>
        </Pin>

        <Dusk
          day="181107"
          night="181107n"
          label="The clubhouse, from day to night"
          before={
            <>
              <h2>Built. Ready. Open.</h2>
              <p>The clubhouse is complete and already in use. Come and see it for yourself.</p>
            </>
          }
          after={
            <>
              <h2>Beautiful at night too.</h2>
              <p>Watch a movie, have dinner at Hidden Oak, and be home in minutes.</p>
              <Link className="pill" href={CLUB}>
                See the clubhouse
              </Link>
            </>
          }
        />

        <section className="facts" aria-label="The township in figures">
          <Figures items={cityFigures} />
          <div className="facts-grid">
            <h2>
              All inside
              <br />
              the township
            </h2>
            <ul>
              {insideTownship.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <Aerial film />

        <Spaces />

        <Outside />

        <Blind day="180027" night="180027n" />

        <HomeChoice homes={homeTypes} href={HOMES} />

        <CityMap coming={coming} />

        <Visit
          title={
            <>
              Come and see
              <br />
              Swaminarayan City.
            </>
          }
          copy="See the clubhouse and the homes at Tower Calista, and stay to watch the sunset over the river. Our team will plan your visit and share the latest prices and offers."
          project="Swaminarayan City"
        />
        <Footer />
      </div>
    </main>
  );
}
