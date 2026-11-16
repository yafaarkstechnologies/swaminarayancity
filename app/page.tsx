import Link from "next/link";
import { Duo, Wall } from "./components/mag/Immersive";
import { Doors, Opening } from "./components/mag/Scenes";
import { Evening } from "./components/mag/Evening";
import { Footer, Visit } from "./components/mag/Parts";
import { Ground, Intro, Numbers } from "./components/mag/Story";
import { CITY, CLUB, EAST, HOMES } from "./lib/site";
import "./pages-group.css";

/**
 * The Swaminarayan Group home page, told as one walk: the group, the group's S, through which the clubhouse shows and
 * whose dot opens as you scroll, a sentence about what it builds, the clubhouse doors swinging open, a wall of the rooms to wander, the group in
 * numbers, the two projects, and an evening: dinner at Hidden Oak passing the bedrooms upstairs. Each section names its ground and the page fades between them.
 */

export default function HomePage() {
  return (
    <main id="main" className="hm-walk">
      <Ground />

      <div data-tone="ivory">
        <Opening
          id="181107n"
          tall="182156"
          title={[
            <span key="a">
              <i>Homes</i> <i>built</i>
            </span>,
            <em key="b">
              <i>to be</i> <i>lived in.</i>
            </em>,
          ]}
          line="Swaminarayan Group has built residences and townships in Kalyan–Dombivli since 2006."
          facts={[
            ["20", "Years"],
            ["3,600+", "Families"],
            ["100+", "Acres"],
          ]}
          caption={
            <>
              The clubhouse at Swaminarayan City. <em>Finished, and open.</em>
            </>
          }
          cta={{ href: "/contact", label: "Arrange a visit" }}
        />
      </div>

      <Intro>
        <p>
          For twenty years we have built in Kalyan–Dombivli, and more than 3,600 families now live in our homes. We don’t ask anyone to imagine the
          life. We build it first, then open the doors.
        </p>
        <Link className="pill is-solid" href="/about">
          About the group
        </Link>
      </Intro>

      <Doors door="181944d" doorTall="181944dt" inside="182526" href={CLUB} />

      <Wall />

      <Numbers
        items={[
          { to: 20, label: "Years building in Kalyan–Dombivli" },
          { to: 3600, suffix: "+", label: "Families at home with us" },
          { to: 100, suffix: "+", label: "Acres at Swaminarayan City" },
          { to: 6, label: "MahaRERA phases registered" },
        ]}
      />

      <div data-tone="night">
        <Duo city={CITY} east={EAST} />
        <Evening club={CLUB} homes={HOMES} />
        <Visit
          title={
            <>
              Come and see it
              <br />
              <em>for yourself.</em>
            </>
          }
          copy="Tell us which project interests you. A relationship manager will call, plan your site visit and share current prices and offers."
        />
        <Footer />
      </div>
    </main>
  );
}
