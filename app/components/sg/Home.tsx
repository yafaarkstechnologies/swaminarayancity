import Image from "next/image";
import Link from "next/link";
import { photos } from "../../lib/club-data";
import { CITY } from "../../lib/sections";
import { deliveredProjects, groupMilestones, groupProjects } from "../../lib/site-data";

const figures = [
  { value: "20", label: "Years building in Kalyan–Dombivli" },
  { value: "3,600+", label: "Families at home with us" },
  { value: "100+", label: "Acres at Swaminarayan City" },
];

const awards = [
  { year: "2023", title: "TV9 Sweet Home Real Estate Excellence Awards" },
  { year: "2021", title: "Times Real Estate Conclave Awards" },
  { year: "Civic", title: "City Beautification & Cleanliness Award" },
];

/** The developer in one sentence, three figures and a paragraph. */
export function Manifesto() {
  return (
    <section className="sg-man" id="developer" data-tone="light" aria-labelledby="sg-man-title">
      <div className="sg-shell">
        <p className="sg-label" data-rise>
          The developer · Since 2006
        </p>
        <h2 id="sg-man-title" className="sg-man-say" data-rise>
          Homes should elevate life, <span>not distance people from it.</span>
        </h2>

        <div className="sg-man-grid">
          <figure className="sg-man-photo" data-rise>
            <Image src={photos.palaceDuskTall.src} alt={photos.palaceDuskTall.alt} fill sizes="(max-width: 900px) 100vw, 38vw" quality={85} />
            <figcaption className="sg-tag">Shot at Swaminarayan City</figcaption>
          </figure>

          <div className="sg-man-body">
            <p data-rise>
              In 2006, under the leadership of Chief Managing Director Sachin Patel, Swaminarayan Group set out to transform lives as well as
              the Kalyan–Dombivli region: spacious homes, genuinely meaningful amenities, and an experience kept within reach of more
              families.
            </p>
            <dl className="sg-figs">
              {figures.map((figure, i) => (
                <div key={figure.label} data-rise style={{ "--d": i * 90 + "ms" } as React.CSSProperties}>
                  <dt>{figure.value}</dt>
                  <dd>{figure.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

const others = groupProjects.filter((project) => project.slug !== "swaminarayan-city");
const storeys: Record<string, { floors: number; label: string }> = {
  "sky-marina": { floors: 40, label: "40" },
  "sky-heights": { floors: 32, label: "G+31" },
};

/**
 * The group's other addresses. There are no photographs of these sites yet, so each tower is drawn
 * to scale instead: one line per floor, standing on the same ground.
 */
export function Towers() {
  return (
    <section className="sg-tw" id="projects" data-tone="dark" aria-labelledby="sg-tw-title">
      <div className="sg-shell">
        <div className="sg-tw-head">
          <p className="sg-label" data-rise>
            More from the group
          </p>
          <h2 id="sg-tw-title" className="sg-h2" data-rise>
            Other
            <br />
            addresses
          </h2>
          <p data-rise>Two towers under construction, drawn here floor for floor. One line is one storey.</p>
        </div>

        <ul className="sg-tw-list">
          {others.map((project) => {
            const scale = storeys[project.slug];
            return (
              <li key={project.slug} data-rise>
                <div className="sg-tw-draw" style={{ "--floors": scale.floors } as React.CSSProperties} aria-hidden="true">
                  <b>{scale.label}</b>
                  <i />
                </div>
                <div className="sg-tw-body">
                  <p className="sg-label">
                    {project.location} · {project.status}
                  </p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <dl>
                    {project.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a className="sg-link" href="#contact">
                    Enquire about {project.name}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="sg-tw-done" data-rise>
          <span className="sg-label">Also delivered</span>
          {deliveredProjects.join(" · ")}
        </p>
      </div>
    </section>
  );
}

/** Twenty years on one line. */
export function Timeline() {
  return (
    <section className="sg-tl" data-tone="dark" aria-labelledby="sg-tl-title">
      <div className="sg-shell">
        <h2 id="sg-tl-title" className="sg-label" data-rise>
          Twenty years, briefly
        </h2>
      </div>
      <ol className="sg-tl-row">
        {groupMilestones.map((milestone, i) => (
          <li key={milestone.year} data-rise style={{ "--d": i * 80 + "ms" } as React.CSSProperties}>
            <b>{milestone.year}</b>
            <h3>{milestone.title}</h3>
            <p>{milestone.copy}</p>
          </li>
        ))}
      </ol>
      <div className="sg-shell">
        <ul className="sg-tl-awards">
          {awards.map((award) => (
            <li key={award.title} data-rise>
              <span>{award.year}</span>
              {award.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A lost visitor still lands somewhere, one tap from the way back. */
export function Lost() {
  return (
    <main id="main-content" className="sg-lost" data-tone="dark">
      <Image src={photos.palaceDusk.src} alt="" fill sizes="100vw" quality={80} loading="eager" />
      <div>
        <p className="sg-label">Page not found</p>
        <h1 className="sg-h2">
          Not on
          <br />
          our map
        </h1>
        <div className="sg-lost-actions">
          <Link className="sg-btn sg-btn-light" href="/">
            Back to Swaminarayan Group
          </Link>
          <Link className="sg-link" href={CITY + "#master-plan"}>
            See the master plan
          </Link>
        </div>
      </div>
    </main>
  );
}
