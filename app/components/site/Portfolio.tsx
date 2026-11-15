import { deliveredProjects, groupProjects } from "../../lib/site-data";

/** The group’s other addresses, set in type: there are no photographs of these sites yet. */
export default function Portfolio() {
  const others = groupProjects.filter((project) => project.slug !== "swaminarayan-city");
  return (
    <section className="pf" id="projects" aria-labelledby="pf-title">
      <div className="pf-inner">
        <p className="cb-label">More from the group</p>
        <h2 id="pf-title" data-reveal>
          Other <em>addresses</em>
        </h2>

        <ul className="pf-list">
          {others.map((project) => (
            <li key={project.slug} data-reveal>
              <div className="pf-name">
                <h3>{project.name}</h3>
                <p>
                  {project.location} · {project.status}
                </p>
              </div>
              <div className="pf-body">
                <p>{project.description}</p>
                <p className="pf-facts">{project.facts.map((fact) => fact.value).join(" · ")}</p>
                <a className="mn-link" href="#contact">
                  Enquire <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>

        <p className="pf-delivered">
          <span className="cb-label">Also delivered</span>
          {deliveredProjects.join(" · ")}
        </p>
      </div>
    </section>
  );
}
