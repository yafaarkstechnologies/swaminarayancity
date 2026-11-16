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
    "Swaminarayan City: a 100+ acre township beside the river in Dombivli West with its own railway station, school, temple, high street and a clubhouse that is built and open. 1, 2 & 3 BHK from ₹44.99 Lacs*.",
};

export default function CityPage() {
  return (
    <main id="main">
      <CityHero
        line="A township of more than 100 acres beside the river, with its own railway station, temple, school and a clubhouse that is already open."
        facts={[
          ["100+", "Acres"],
          ["₹44.99 L*", "Homes from"],
          ["0 min", "To the station"],
        ]}
        cta={{ href: "#visit", label: "Book a site visit" }}
        more={{ href: HOMES, label: "See the homes" }}
      />

      <div className="over" data-ground="light">
        <Pin className="say" label="About Swaminarayan City">
          <div className="say-stage">
            <Words text="A railway station, a school, a temple, a high street and a palace of a clubhouse, on more than 100 acres beside the river. This is not another building. It is a city within the city, and it is already here." />
          </div>
        </Pin>

        <Dusk
          day="181107"
          night="181107n"
          label="The clubhouse, from day to night"
          before={
            <>
              <h2>Built. Open. Yours.</h2>
              <p>The clubhouse is finished and in use. Nothing here is a promise.</p>
            </>
          }
          after={
            <>
              <h2>Then the lights come on.</h2>
              <p>Cinema at eight. Dinner at Hidden Oak. Home is a lift ride away.</p>
              <Link className="pill" href={CLUB}>
                Tour the clubhouse
              </Link>
            </>
          }
        />

        <section className="facts" aria-label="The township in figures">
          <Figures items={cityFigures} />
          <div className="facts-grid">
            <h2>
              Everything
              <br />
              inside the gates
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
              Come at four.
              <br />
              Stay for the sunset.
            </>
          }
          copy="Walk the clubhouse, see a home at Tower Calista, then watch the river as the light goes. A relationship manager will plan your visit and share current prices and offers."
          project="Swaminarayan City"
        />
        <Footer />
      </div>
    </main>
  );
}
