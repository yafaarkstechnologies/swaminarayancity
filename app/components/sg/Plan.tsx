"use client";

import Image from "next/image";
import { useState } from "react";

export type PlanPoint = { x: number; y: number; title: string; copy: string };

/** The master plan: the drawing, with the places that matter numbered on it and named beneath. */
export default function Plan({ src, alt, width, height, points }: { src: string; alt: string; width: number; height: number; points: PlanPoint[] }) {
  const [active, setActive] = useState(0);

  return (
    <section className="sg-plan" id="master-plan" data-tone="dark" aria-labelledby="sg-plan-title">
      <div className="sg-shell sg-plan-head">
        <p className="sg-label" data-rise>
          Master plan
        </p>
        <h2 id="sg-plan-title" className="sg-h2" data-rise>
          One hundred
          <br />
          acres, mapped
        </h2>
      </div>

      <div className="sg-plan-scroll">
        <figure className="sg-plan-map" style={{ aspectRatio: width + " / " + height }}>
          <Image src={src} alt={alt} fill sizes="(max-width: 900px) 1100px, 100vw" quality={85} />
          {points.map((point, i) => (
            <button
              key={point.title}
              type="button"
              className={i === active ? "is-active" : undefined}
              style={{ left: point.x + "%", top: point.y + "%" }}
              aria-label={point.title}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              {i + 1}
            </button>
          ))}
          <figcaption className="sg-tag">Artist’s impression</figcaption>
        </figure>
      </div>

      <ol className="sg-shell sg-plan-list">
        {points.map((point, i) => (
          <li key={point.title} className={i === active ? "is-active" : undefined} onPointerEnter={() => setActive(i)}>
            <b>{i + 1}</b>
            <h3>{point.title}</h3>
            <p>{point.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
