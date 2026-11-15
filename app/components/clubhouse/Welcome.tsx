import Link from "next/link";
import { amenityCount } from "../../lib/clubhouse-data";

/** The welcome panel: an ornament, a centred serif statement, three figures and two calls to action. */
export default function Welcome() {
  return (
    <section className="cb-welcome" aria-labelledby="cb-welcome-title">
      <div className="cb-shell cb-welcome-inner">
        <svg className="cb-ornament" viewBox="0 0 160 64" aria-hidden="true">
          <path d="M8 60h144M14 60V30h132v30M10 30h140M22 30l58-22 58 22M80 8v-4M34 60V36M50 60V36M66 60V36M94 60V36M110 60V36M126 60V36M72 60V44a8 8 0 0 1 16 0v16M68 22h24" />
        </svg>
        <h2 id="cb-welcome-title" data-reveal>
          Welcome to <em>the Clubhouse,</em>
          <span>the heart of a 100-acre township</span>
        </h2>
        <p className="cb-welcome-copy" data-reveal>
          A palace-style clubhouse at the centre of Swaminarayan City: lobby, cinema, spa, fitness club, games rooms,
          children’s play, music, library and riverview dining, built and open for the families who live here.
        </p>
        <dl className="cb-stats" data-reveal>
          <div>
            <dt>100+</dt>
            <dd>Acre township</dd>
          </div>
          <div>
            <dt>{amenityCount}</dt>
            <dd>Clubhouse spaces</dd>
          </div>
          <div>
            <dt>3,600+</dt>
            <dd>Families</dd>
          </div>
        </dl>
        <div className="cb-actions" data-reveal>
          <a className="cb-btn" href="#visit">
            Book a site visit
          </a>
          <Link className="cb-btn" href="/projects/swaminarayan-city#residences">
            View residences
          </Link>
        </div>
      </div>
    </section>
  );
}
