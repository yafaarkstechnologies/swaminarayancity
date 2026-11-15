"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";

type Chapter =
  | { kind: "image"; no: string; tag: string; title: string; copy: string; image: string; alt: string; position?: string }
  | { kind: "type"; no: string; tag: string; title: string; copy: string; words: string[] };

const chapters: Chapter[] = [
  {
    kind: "image",
    no: "01",
    tag: "Home",
    title: "Residences that feel like arriving.",
    copy: "Tower Calista rises beside a palatial clubhouse, with light-filled 1, 2 & 3 BHK homes.",
    image: "/hero.jpeg",
    alt: "Tower Calista beside the grand clubhouse at sunset",
  },
  {
    kind: "type",
    no: "02",
    tag: "High street",
    title: "Your errands, inside the gates.",
    copy: "Familiar names on a high street within the township.",
    words: ["Zudio", "Reliance Smart", "MR DIY", "Lenskart", "KFC"],
  },
  {
    kind: "image",
    no: "03",
    tag: "Faith",
    title: "A sacred landmark at the centre.",
    copy: "The township is planned around Maharashtra’s biggest Swaminarayan temple — a place of calm for every generation.",
    image: "/renders/aerial-evening.webp",
    alt: "The temple beside the towers of Swaminarayan City at dusk",
    position: "22% 50%",
  },
  {
    kind: "type",
    no: "04",
    tag: "Learning",
    title: "School, a short walk away.",
    copy: "Singhania International School is right here, within the premises.",
    words: ["Walk", "to", "school."],
  },
  {
    kind: "image",
    no: "05",
    tag: "Green",
    title: "Evenings in the gardens.",
    copy: "Stepping-stone paths, open lawns and canopied tables, made for slow evenings.",
    image: "/club/garden.webp",
    alt: "Stepping-stone path across the clubhouse garden lawn",
  },
];

export default function LifeChapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const measure = () => {
      distance.current = Math.max(track.scrollWidth - window.innerWidth, 0);
      section.style.height = String(distance.current + window.innerHeight) + "px";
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

  useScrollProgress(sectionRef, "pin", (progress) => {
    const track = trackRef.current;
    if (track) track.style.transform = "translate3d(" + String(-progress * distance.current) + "px,0,0)";
  });

  return (
    <section ref={sectionRef} className="sc-life" id="life" aria-labelledby="life-title">
      <div className="sc-life-stage">
        <div ref={trackRef} className="sc-life-track">
          <header className="sc-life-intro">
            <p className="sc-kicker">Life inside the gates</p>
            <h2 id="life-title">
              Everything <em>you need,</em> nothing you have to drive to.
            </h2>
            <p>Five everyday rituals, all within one township. Keep scrolling to walk through them.</p>
            <span className="sc-life-arrow" aria-hidden="true">
              <svg viewBox="0 0 80 24"><path d="M0 12h76M66 2l10 10-10 10" /></svg>
            </span>
          </header>

          {chapters.map((chapter) =>
            chapter.kind === "image" ? (
              <article key={chapter.no} className="sc-life-card is-image">
                <div className="sc-life-media">
                  <Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 800px) 86vw, 60vw" style={{ objectPosition: chapter.position ?? "50% 50%" }} />
                </div>
                <div className="sc-life-copy">
                  <span className="sc-life-no">{chapter.no} · {chapter.tag}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.copy}</p>
                </div>
              </article>
            ) : (
              <article key={chapter.no} className="sc-life-card is-type">
                <span className="sc-life-no">{chapter.no} · {chapter.tag}</span>
                <ul aria-label={chapter.tag}>
                  {chapter.words.map((word) => <li key={word}>{word}</li>)}
                </ul>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.copy}</p>
                </div>
              </article>
            ),
          )}

          <aside className="sc-life-end">
            <p>Life, simplified.</p>
            <a className="sc-btn sc-btn-dark" href="#residences">Choose your home <span aria-hidden="true">→</span></a>
          </aside>
        </div>
        <div className="sc-life-progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
