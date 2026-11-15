import Image from "next/image";
import Link from "next/link";
import { photos } from "../../lib/club-data";
import { groupProjects } from "../../lib/site-data";

const flagship = groupProjects.find((project) => project.slug === "swaminarayan-city")!;

/** The group's flagship, introduced on the group home and handed over to its own page. */
export default function Flagship() {
  return (
    <section className="fs" id="flagship" aria-labelledby="fs-title">
      <div className="fs-inner">
        <p className="cb-label">Our flagship · {flagship.status}</p>

        <article className="fs-card">
          <Link className="fs-photo" href={flagship.href} aria-label={"Explore " + flagship.name}>
            <Image src={photos.palaceDusk.src} alt={photos.palaceDusk.alt} fill sizes="(max-width: 900px) 100vw, 58vw" quality={85} style={{ objectPosition: photos.palaceDusk.pos }} />
            <span className="cb-shot">Shot at Swaminarayan City</span>
          </Link>

          <div className="fs-body">
            <p className="fs-loc">{flagship.location}</p>
            <h2 id="fs-title" data-reveal>
              Swaminarayan <em>City</em>
            </h2>
            <p className="fs-tagline">{flagship.tagline}</p>
            <p className="fs-copy">{flagship.description}</p>

            <dl className="fs-facts">
              {flagship.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="fs-list">
              {flagship.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="fs-actions">
              <Link className="cb-btn" href={flagship.href}>
                Explore Swaminarayan City
              </Link>
              <Link className="mn-link" href={flagship.href + "/clubhouse"}>
                Clubhouse tour <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
