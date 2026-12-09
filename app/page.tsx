import { AboutUs } from "./components/mag/AboutUs";
import { Duo, Wall } from "./components/mag/Immersive";
import { Doors, Opening } from "./components/mag/Scenes";
import { Evening } from "./components/mag/Evening";
import { Footer, Visit } from "./components/mag/Parts";
import { Ground, Intro, Numbers } from "./components/mag/Story";
import { CITY, CLUB, EAST, HOMES } from "./lib/site";
import "./pages-group.css";

/**
 * The Swaminarayan Group home page, told as one walk: the group, the group's S, through which the clubhouse shows and
 * whose dot opens as you scroll, a sentence about what it builds, who we are (the story lighting up as it is read), the clubhouse doors swinging open, a wall of the rooms to wander, the group in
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
              <i>Trusted</i> <i>homes</i>
            </span>,
            <em key="b">
              <i>in</i> <i>Dombivli.</i>
            </em>,
          ]}
          line="Swaminarayan Group has been building homes in Kalyan–Dombivli since 2006. More than 3,600 families live in our homes today."
          facts={[
            ["20", "Years"],
            ["3,600+", "Families"],
            ["100+", "Acres"],
          ]}
          caption={
            <>
              The clubhouse at Swaminarayan City. <em>Ready and open.</em>
            </>
          }
          cta={{ href: "/contact", label: "Book a site visit" }}
        />
      </div>

      <Intro />

      <AboutUs href="/about" />

      <Doors door="181944d" doorTall="181944dt" inside="182526" href={CLUB} />

      <Wall />

      <Numbers
        items={[
          { to: 20, label: "Years of building in Kalyan–Dombivli" },
          { to: 3600, suffix: "+", label: "Families living in our homes" },
          { to: 100, suffix: "+", label: "Acres at Swaminarayan City" },
          { to: 6, label: "Phases registered with MahaRERA" },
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
          copy="Tell us which project you are interested in. Our team will call you, fix your site visit and share the latest prices and offers."
        />
        <Footer />
      </div>
    </main>
  );
}
