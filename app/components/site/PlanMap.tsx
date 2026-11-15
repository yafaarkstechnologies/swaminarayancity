"use client";

import Image from "next/image";
import { useState } from "react";

export type PlanPoint = { x: number; y: number; title: string; copy: string };

/**
 * The master plan with its places marked. Choose a place (on the plan or in the list below it)
 * and the plan glides in to it; choosing it again, or “Whole plan”, glides back out.
 */
export default function PlanMap({ src, alt, width, height, points }: { src: string; alt: string; width: number; height: number; points: PlanPoint[] }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : points[active];
  const toggle = (i: number) => setActive(i === active ? null : i);

  return (
    <section className="pm" id="master-plan" aria-labelledby="pm-title">
      <div className="pm-head">
        <div>
          <p className="cb-label">Master plan</p>
          <h2 id="pm-title" data-reveal>
            Where <em>everything is</em>
          </h2>
        </div>
        <p>Choose a place to see it on the plan.</p>
      </div>

      <div className="pm-frame" style={{ aspectRatio: width + " / " + height }}>
        <div
          className="pm-zoom"
          style={current ? { transform: "scale(2.2)", transformOrigin: current.x + "% " + current.y + "%" } : { transform: "scale(1)", transformOrigin: "50% 50%" }}
        >
          <Image src={src} alt={alt} fill sizes="(max-width: 900px) 240vw, 100vw" quality={85} />
          {points.map((point, i) => (
            <button
              key={point.title}
              type="button"
              className={"pm-pin" + (i === active ? " is-active" : "")}
              style={{ left: point.x + "%", top: point.y + "%" }}
              onClick={() => toggle(i)}
              aria-label={"Show " + point.title}
              aria-pressed={i === active}
            >
              {i + 1}
            </button>
          ))}
        </div>
        {current && (
          <div className="pm-card" role="status">
            <strong>{current.title}</strong>
            <p>{current.copy}</p>
            <button type="button" onClick={() => setActive(null)}>
              Whole plan
            </button>
          </div>
        )}
        <span className="pm-tag">Artist’s impression</span>
      </div>

      <ol className="pm-legend">
        {points.map((point, i) => (
          <li key={point.title}>
            <button type="button" className={i === active ? "is-active" : undefined} aria-pressed={i === active} onClick={() => toggle(i)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {point.title}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
