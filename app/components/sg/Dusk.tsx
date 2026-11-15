"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { best } from "../../lib/club-data";
import { CITY } from "../../lib/sections";
import { groupProjects } from "../../lib/site-data";

const flagship = groupProjects.find((project) => project.slug === "swaminarayan-city")!;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (t: number) => t * t * (3 - 2 * t);

// The sun's path across the scene, in percent of the stage: a quadratic curve from high left to low right.
const A = { x: 10, y: 34 };
const B = { x: 56, y: 2 };
const C = { x: 86, y: 44 };
const along = (t: number) => ({
  x: (1 - t) * (1 - t) * A.x + 2 * (1 - t) * t * B.x + t * t * C.x,
  y: (1 - t) * (1 - t) * A.y + 2 * (1 - t) * t * B.y + t * t * C.y,
});

const clock = (t: number) => {
  const minutes = Math.round(16 * 60 + 20 + t * 170);
  return Math.floor(minutes / 60) - 12 + ":" + String(minutes % 60).padStart(2, "0");
};

/**
 * The flagship, told in one pinned scene. Scrolling moves the sun: the drawing of the clubhouse goes
 * from afternoon to night, and where the sun touches down it opens onto the photograph of the building
 * as it stands. Drawing first, then proof.
 */
export default function Dusk() {
  const root = useRef<HTMLElement>(null);
  const real = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = still ? 1 : travel > 0 ? clamp(-rect.top / travel) : 0;
      const day = clamp(p / 0.5);
      const open = smooth(clamp((p - 0.56) / 0.26));
      const at = along(day);
      el.style.setProperty("--night", smooth(clamp((day - 0.12) / 0.8)).toFixed(3));
      el.style.setProperty("--open", open.toFixed(3));
      el.style.setProperty("--sx", at.x.toFixed(2) + "%");
      el.style.setProperty("--sy", at.y.toFixed(2) + "%");
      el.dataset.stage = open > 0.5 ? "real" : "drawn";
      if (real.current) {
        const reach = Math.hypot(window.innerWidth, window.innerHeight);
        real.current.style.clipPath = "circle(" + (open * reach).toFixed(1) + "px at " + C.x + "% " + C.y + "%)";
      }
      if (time.current) time.current.textContent = clock(day);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={root} className="sg-dusk" id="flagship" data-tone="dark" data-stage="drawn" aria-labelledby="sg-dusk-title">
      <div className="sg-dusk-stick">
        <div className="sg-dusk-layer">
          <Image src="/renders/clubhouse-day.webp" alt="Artist’s impression of the Swaminarayan City clubhouse by day" fill sizes="100vw" quality={80} />
        </div>
        <div className="sg-dusk-layer is-night">
          <Image src="/renders/clubhouse-night.webp" alt="" fill sizes="100vw" quality={80} />
        </div>
        <div ref={real} className="sg-dusk-layer is-real">
          <Image src={best.fountainWide.src} alt={best.fountainWide.alt} fill sizes="100vw" quality={85} />
        </div>
        <div className="sg-dusk-shade" aria-hidden="true" />

        <svg className="sg-dusk-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={"M" + A.x + " " + A.y + " Q" + B.x + " " + B.y + " " + C.x + " " + C.y} />
        </svg>
        <i className="sg-dusk-sun" aria-hidden="true" />

        <p className="sg-dusk-clock" aria-hidden="true">
          <b ref={time}>4:20</b> pm
        </p>

        <div className="sg-dusk-copy is-drawn">
          <p className="sg-label">The flagship · {flagship.status}</p>
          <h2 id="sg-dusk-title" className="sg-h2">
            A city
            <br />
            within
            <br />
            the city
          </h2>
          <p>{flagship.description}</p>
        </div>

        <div className="sg-dusk-copy is-real">
          <p className="sg-label">Swaminarayan City · {flagship.location}</p>
          <p className="sg-h2">
            And it is
            <br />
            already
            <br />
            standing
          </p>
          <p>The palace-style clubhouse is built and open. This is a photograph of it, taken on site in October 2026.</p>
          <dl className="sg-dusk-facts">
            {flagship.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="sg-dusk-actions">
            <Link className="sg-btn sg-btn-light" href={CITY}>
              Explore Swaminarayan City
            </Link>
            <Link className="sg-link" href={CITY + "/clubhouse"}>
              Clubhouse tour
            </Link>
          </div>
        </div>

        <p className="sg-tag is-drawn">Artist’s impression</p>
        <p className="sg-tag is-real">Shot at Swaminarayan City</p>
      </div>
    </section>
  );
}
