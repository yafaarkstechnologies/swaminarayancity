"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { type Frame, WalkTag } from "./shared";

/**
 * A reel of photographs that runs sideways as you scroll down. The section is exactly as tall
 * as the reel is long, so the last frame arrives as the page moves on.
 */
export default function FilmStrip({ id, no, title, line, frames, tone = "red" }: { id?: string; no: string; title: string; line?: string; frames: Frame[]; tone?: "red" | "dark" }) {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const measure = () => {
      const travel = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.setProperty("--travel", travel + "px");
      section.style.height = travel + window.innerHeight + "px";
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

  useScrollProgress(ref, "pin");

  return (
    <section ref={ref} id={id} className={"wk-film is-" + tone} aria-label={title}>
      <div className="wk-stage">
        <WalkTag no={no} title={title} line={line} />
        <div ref={trackRef} className="wk-film-track">
          {frames.map((frame) => (
            <figure key={frame.photo.src} className="wk-film-frame" style={{ aspectRatio: frame.photo.w + " / " + frame.photo.h }}>
              <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes="(max-width: 900px) 80vw, 60vw" quality={80} />
              {frame.caption && <figcaption>{frame.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <div className="wk-film-bar" aria-hidden="true" />
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
