"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { chapters } from "../../lib/club-data";

/** Renders "Arrive like *a guest.*" with the starred part in italic gold. */
function Title({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, index) => (index % 2 ? <em key={index}>{part}</em> : <Fragment key={index}>{part}</Fragment>))}
    </>
  );
}

/**
 * A walk through the clubhouse, one space per chapter: a sticky story panel beside a
 * collage of actual photographs, with a chapter index pinned to the edge of the screen.
 */
export default function ClubJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionObserver = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "-45% 0px -45% 0px" });
    sectionObserver.observe(section);

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapterRefs.current.forEach((node) => node && chapterObserver.observe(node));
    return () => {
      sectionObserver.disconnect();
      chapterObserver.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="cl-journey" id="amenities" aria-labelledby="cl-journey-title">
      <header className="cl-journey-head sc-shell" id="club-journey">
        <h2 id="cl-journey-title" data-reveal>
          The Swaminarayan <em>experience.</em>
        </h2>
        <p className="cl-journey-intro" data-reveal>
          Eight worlds under one roof. Walk through them the way residents do: from the chandelier-lit lobby to the
          cinema, spa, fitness floor and games rooms, and on to dinner by the river.
        </p>
        <ol className="cl-journey-toc" data-reveal>
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a href={"#club-" + chapter.id}>
                <span>{chapter.no}</span>
                {chapter.name}
              </a>
            </li>
          ))}
        </ol>
      </header>

      {chapters.map((chapter, index) => (
        <article
          key={chapter.id}
          id={"club-" + chapter.id}
          ref={(node) => {
            chapterRefs.current[index] = node;
          }}
          data-index={index}
          className={"cl-chapter is-" + chapter.tone + (index % 2 ? " is-flip" : "") + (chapter.support.length < 2 ? " is-duo" : "")}
          aria-labelledby={"club-" + chapter.id + "-title"}
        >
          <div className="cl-chapter-inner sc-shell">
            <div className="cl-chapter-story">
              <div className="cl-chapter-sticky">
                <p className="cl-chapter-no" aria-hidden="true">{chapter.no}</p>
                <p className="cl-chapter-name">{chapter.name}</p>
                <h3 id={"club-" + chapter.id + "-title"}>
                  <Title text={chapter.title} />
                </h3>
                <p className="cl-chapter-copy">{chapter.copy}</p>
                <ul className="cl-chapter-inside" aria-label={"Inside " + chapter.name}>
                  {chapter.inside.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="cl-chapter-collage">
              <figure className="cl-shot cl-shot-hero" data-reveal>
                <div className="cl-shot-frame" style={{ aspectRatio: chapter.hero.w + " / " + chapter.hero.h }}>
                  <Image src={chapter.hero.src} alt={chapter.hero.alt} fill sizes="(max-width: 900px) 92vw, 58vw" quality={85} style={{ objectPosition: chapter.hero.pos ?? "50% 50%" }} />
                </div>
              </figure>
              {chapter.support.map((shot, k) => (
                <figure key={shot.src} className={"cl-shot cl-shot-" + (k + 1)} data-reveal>
                  <div className="cl-shot-frame" data-parallax style={{ aspectRatio: shot.w + " / " + shot.h }}>
                    <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 900px) 46vw, 26vw" quality={80} style={{ objectPosition: shot.pos ?? "50% 50%" }} />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </article>
      ))}

      {/* Portalled to <body>: the page-transition wrapper's transform would otherwise trap position: fixed. */}
      {inView &&
        createPortal(
          <nav className="cl-rail" aria-label="Clubhouse chapters">
            <ol>
              {chapters.map((chapter, index) => (
                <li key={chapter.id} className={index === active ? "is-active" : undefined}>
                  <a href={"#club-" + chapter.id} aria-current={index === active ? "true" : undefined}>
                    <span className="cl-rail-no">{chapter.no}</span>
                    <span className="cl-rail-name">{chapter.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>,
          document.body,
        )}
    </section>
  );
}
