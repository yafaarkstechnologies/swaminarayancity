import Image from "next/image";
import { stories } from "../../lib/clubhouse-data";

/** Editorial rows: a large photograph with a smaller detail laid over its corner, and a short story beside it. */
export default function Stories() {
  return (
    <section className="cb-stories" aria-labelledby="cb-stories-title">
      <header className="cb-shell cb-center-head">
        <p className="cb-label">Life at the clubhouse</p>
        <h2 id="cb-stories-title" data-reveal>
          Exceptional, <em>every day</em>
        </h2>
      </header>

      <div className="cb-shell">
        {stories.map((story, index) => (
          <article key={story.title} className={"cb-story" + (index % 2 ? " is-flip" : "")}>
            <div className="cb-story-media" data-reveal>
              <div className="cb-story-main">
                <Image src={story.photo.src} alt={story.photo.alt} fill sizes="(max-width: 900px) 92vw, 52vw" quality={85} />
              </div>
              <div className="cb-story-inset" data-parallax>
                <Image src={story.inset.src} alt={story.inset.alt} fill sizes="(max-width: 900px) 40vw, 18vw" quality={80} />
              </div>
              <span className="cb-shot">Shot at Swaminarayan City</span>
            </div>
            <div className="cb-story-copy" data-reveal>
              <span className="cb-story-no">{String(index + 1).padStart(2, "0")}</span>
              <h3>
                {story.title} <em>{story.accent}</em>
              </h3>
              <p>{story.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
