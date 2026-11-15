import Image from "next/image";
import { photos } from "../../lib/club-data";
import { groupMilestones } from "../../lib/site-data";

const figures = [
  { value: "20", label: "Years" },
  { value: "3,600+", label: "Families" },
  { value: "100+", label: "Acre township" },
];

const awards = [
  { year: "2023", title: "TV9 Sweet Home Real Estate Excellence Awards" },
  { year: "2021", title: "Times Real Estate Conclave Awards" },
  { year: "Civic", title: "City Beautification & Cleanliness Award" },
];

/** The developer: the founding idea and twenty years, in brief. */
export default function Developer() {
  return (
    <section className="dv" id="developer" aria-labelledby="dv-title">
      <div className="dv-intro">
        <div className="dv-copy">
          <p className="cb-label">The developer · Since 2006</p>
          <h2 id="dv-title" data-reveal>
            Homes should elevate life, <em>not distance people from it</em>
          </h2>
          <p data-reveal>
            In 2006, under the leadership of Chief Managing Director Sachin Patel, Swaminarayan Group set out to transform lives as well as the
            Kalyan–Dombivli region: spacious homes, genuinely meaningful amenities, and an experience kept within reach of more families.
          </p>
          <dl className="dv-figures" data-reveal>
            {figures.map((figure) => (
              <div key={figure.label}>
                <dt>{figure.value}</dt>
                <dd>{figure.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="dv-photo">
          <Image src={photos.palaceDuskTall.src} alt={photos.palaceDuskTall.alt} fill sizes="(max-width: 900px) 100vw, 46vw" quality={85} />
          <span className="cb-shot">Shot at Swaminarayan City</span>
        </figure>
      </div>

      <div className="dv-lists">
        <div>
          <p className="cb-label">Milestones</p>
          <ol>
            {groupMilestones.map((milestone) => (
              <li key={milestone.year} data-reveal>
                <span>{milestone.year}</span>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="cb-label">Recognition</p>
          <ol>
            {awards.map((award) => (
              <li key={award.title} data-reveal>
                <span>{award.year}</span>
                <div>
                  <h3>{award.title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
