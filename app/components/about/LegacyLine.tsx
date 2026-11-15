"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { groupMilestones } from "../../lib/site-data";
import { useScrollProgress } from "../../lib/useScrollProgress";

const images = [
  "/renders/master-layout.webp",
  "/renders/aerial-day.webp",
  "/renders/clubhouse-day.webp",
  "/renders/towers-night.webp",
  "/renders/garden-lounge.webp",
];

/** The legacy line: vertical scroll carries you sideways through the group’s milestones. */
export default function LegacyLine() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const measure = () => {
      distance.current = Math.max(track.scrollWidth - window.innerWidth, 0);
      section.style.height = distance.current + window.innerHeight + "px";
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useScrollProgress(sectionRef, "pin", (progress, element) => {
    const track = trackRef.current;
    if (track) track.style.transform = "translate3d(" + (-progress * distance.current).toFixed(1) + "px,0,0)";
    element.style.setProperty("--line", progress.toFixed(4));
  });

  return (
    <section ref={sectionRef} className="ab-line" aria-labelledby="ab-line-title">
      <div className="ab-line-stage">
        <div ref={trackRef} className="ab-line-track">
          <header className="ab-line-intro">
            <h2 id="ab-line-title">A legacy, <em>year by year.</em></h2>
            <p>From a regional vision to a 100+ acre city within the city.</p>
            <span className="ab-line-arrow" aria-hidden="true">
              <svg viewBox="0 0 80 24"><path d="M0 12h76M66 2l10 10-10 10" /></svg>
            </span>
          </header>

          {groupMilestones.map((milestone, index) => (
            <article key={milestone.year} className={"ab-line-card" + (index % 2 ? " is-low" : "")}>
              <div className="ab-line-media">
                <Image src={images[index % images.length]} alt="" fill sizes="(max-width: 800px) 80vw, 40vw" quality={80} />
              </div>
              <span className="ab-line-year">{milestone.year}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.copy}</p>
            </article>
          ))}
        </div>
        <div className="ab-line-rule" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
